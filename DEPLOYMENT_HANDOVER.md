# SwayamUrja Renewable Energy — Production Server Handover & Deployment Guide

> **Application:** SwayamUrja Corporate Website, Bilingual CMS (EN + Marathi), Photo Gallery, Leads CRM, Admin & Super Admin Portals  
> **Stack:** Next.js `16.4.5` (React 19, TypeScript) · Prisma ORM `6.4.1` · PostgreSQL `16+ / 17+` · Nodemailer (SMTP)  
> **Repository:** `https://github.com/sksoftech02-hub/Swayamurja-Production.git`  
> **Production Branch:** `main` *(Do NOT deploy `gh-pages` — that branch is a static-only preview without backend APIs or PostgreSQL.)*

---

## 1. Server Prerequisites

| Component | Recommended Version / Specification |
|---|---|
| **Operating System** | Ubuntu 22.04 LTS or 24.04 LTS (Linux VPS / Cloud VM) |
| **CPU / RAM** | Minimum 2 vCPU, 2–4 GB RAM, 20+ GB SSD |
| **Node.js & npm** | Node.js `v20 LTS` or `v22 LTS` (`npm` included) |
| **Database** | PostgreSQL `16+` or `17+` (local or managed cloud e.g. Neon / AWS RDS) |
| **Process Manager** | `pm2` (`npm install -g pm2`) |
| **Reverse Proxy & SSL** | `Nginx` + Let's Encrypt (`certbot`) for `swayamurja.com` & `www.swayamurja.com` |

---

## 2. Production Environment Variables (`.env`)

Create `/var/www/swayamurja/.env` with `chmod 600 .env` (never commit `.env` to Git):

```env
NODE_ENV=production
PORT=3001

# 1. PostgreSQL Database Connection (use a strong DB password; add ?sslmode=require for cloud DB)
DATABASE_URL="postgresql://swayamurja_user:STRONG_DB_PASSWORD@localhost:5432/swayamurja_db?schema=public"

# 2. HMAC Session Signing Secret (REQUIRED — generate fresh 64-char hex: `openssl rand -hex 32`)
SESSION_SECRET="REPLACE_WITH_64_CHAR_RANDOM_HEX_SECRET"

# 3. Public Production Domain (used in password-reset emails, sitemaps & SEO)
APP_BASE_URL="https://swayamurja.com"
NEXT_PUBLIC_SITE_URL="https://swayamurja.com"

# 4. SMTP Email Configuration (for Forgot Password verification links & Security Alerts)
SMTP_HOST="smtp.yourmailprovider.com"
SMTP_PORT="587"
SMTP_SECURE="false"
SMTP_USER="crm@swayamurja.com"
SMTP_PASS="REPLACE_WITH_SMTP_APP_PASSWORD"
SMTP_FROM="SwayamUrja Security <crm@swayamurja.com>"
```

> **Security Note:** If `SESSION_SECRET` is missing or shorter than 16 characters, the app intentionally fails closed on authentication. Always generate a fresh 64-character hex secret with `openssl rand -hex 32`.

---

## 3. PostgreSQL Database Setup

```bash
# 1. Create database user and database
sudo -u postgres psql << 'EOF'
CREATE USER swayamurja_user WITH PASSWORD 'STRONG_DB_PASSWORD';
CREATE DATABASE swayamurja_db OWNER swayamurja_user;
GRANT ALL PRIVILEGES ON DATABASE swayamurja_db TO swayamurja_user;
EOF
```

- **Option A (Fresh Schema Sync):** Run `npx prisma db push` during Step 4 below, then seed roles (`SUPER_ADMIN`, `ADMIN`) and create your initial Super Admin & Admin users.
- **Option B (Restore From SQL Backup):**
  ```bash
  psql -U swayamurja_user -h localhost -d swayamurja_db -f swayamurja_backup.sql
  npx prisma db push   # ensures latest columns (password_reset_tokens, token_valid_after) exist
  ```

---

## 4. Application Installation, Build & PM2 Startup

```bash
# 1. Clone production branch
sudo mkdir -p /var/www
cd /var/www
git clone -b main https://github.com/sksoftech02-hub/Swayamurja-Production.git swayamurja
cd swayamurja

# 2. Place your production .env file here and lock permissions
chmod 600 .env

# 3. Install dependencies & sync Prisma schema
npm ci
npx prisma generate
npx prisma db push

# 4. Build optimized Next.js production bundle
npm run build

# 5. Ensure Node.js user owns writable CMS/upload directories
mkdir -p public/uploads/gallery public/uploads/projects public/uploads/about public/uploads/team public/uploads/services public/uploads/clients public/uploads/downloads public/uploads/video data
chmod -R 755 public/uploads data

# 6. Start with PM2 on port 3001 & enable auto-start on server reboot
pm2 start npm --name "swayamurja" -- start -- -p 3001
pm2 save
pm2 startup
```

---

## 5. Nginx Reverse Proxy Configuration (HTTPS)

Create `/etc/nginx/sites-available/swayamurja.com`:

```nginx
server {
    listen 80;
    server_name swayamurja.com www.swayamurja.com;

    # Certbot will automatically add HTTPS 301 redirect here
    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;

        # Required for rate limiting, audit logs, and Origin CSRF checks
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;

        # WebSocket / Next.js support
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # Required so Admin CMS video (50MB) and PDF (20MB) uploads succeed
    client_max_body_size 55M;
}
```

Enable the site and issue an SSL certificate:

```bash
sudo ln -s /etc/nginx/sites-available/swayamurja.com /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d swayamurja.com -d www.swayamurja.com
```

---

## 6. Persistent Storage & Daily Backups

This application stores uploaded media and CMS JSON on the local filesystem alongside PostgreSQL:
- **`public/uploads/`** — All CMS-uploaded images, gallery photos, PDFs, and videos.
- **`data/site-content.json`** — Bilingual CMS configuration state.
- **PostgreSQL `swayamurja_db`** — Users, Roles, Leads CRM, Audit Logs, Projects, and Password Reset Tokens.

> **Docker / Container Note:** If deploying via Docker, mount `/app/public/uploads` and `/app/data` as **persistent volumes** so uploads are not wiped on container rebuilds.

### Recommended Daily Backup Cron (`crontab -e`)
```bash
# Daily at 02:30 AM — backup PostgreSQL + uploads + CMS JSON (keep 14 days)
30 2 * * * mkdir -p /var/backups/swayamurja && pg_dump -U swayamurja_user -h localhost swayamurja_db | gzip > /var/backups/swayamurja/db_$(date +\%F).sql.gz && tar -czf /var/backups/swayamurja/media_$(date +\%F).tar.gz -C /var/www/swayamurja public/uploads data/site-content.json && find /var/backups/swayamurja -type f -mtime +14 -delete
```

---

## 7. Firewall & Security Requirements

- **Open ONLY:** Ports `80` (HTTP → HTTPS redirect), `443` (HTTPS), and `22` (SSH, key-only recommended).
- **Block from Public Internet:**
  - Port `3001` (Next.js — reachable only by local Nginx `127.0.0.1:3001`).
  - Port `5432` (PostgreSQL — localhost/VPC only).
  - Port `5555` (Prisma Studio — **never** run Prisma Studio on a public production server).
- **Mandatory First-Login Password Rotation:**
  - Immediately after launch, sign in to **`https://swayamurja.com/super-admin`** and **`https://swayamurja.com/admin`**, open **My Profile & Security**, update the recovery emails to live company inboxes, and set strong **12+ character passwords** (uppercase, lowercase, number, symbol).

---

## 8. Routine Redeployment Steps (Future Updates)

```bash
cd /var/www/swayamurja
git pull --ff-only origin main
npm ci
npx prisma generate
npx prisma db push
npm run build
pm2 restart swayamurja
```

---

## 9. Post-Deployment Verification Checklist

- [ ] **Public Pages (HTTPS):** `/`, `/about-us`, `/gallery`, `/solar-guide`, `/privacy-policy`, `/terms-and-conditions` return HTTP `200` with 0 console errors.
- [ ] **Security Headers:** Confirm `Strict-Transport-Security`, `Content-Security-Policy`, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff` are present, and **`X-Powered-By` is absent**.
- [ ] **Search Indexing Guard:** `https://swayamurja.com/robots.txt` disallows `/admin`, `/super-admin`, `/reset-password`, and `/api`.
- [ ] **Leads CRM:** Submitting a test inquiry on `/#contact` saves in PostgreSQL and appears in `/admin` → **Leads**.
- [ ] **Media Upload:** Uploading a test photo in `/admin` → **Photo Gallery CRUD** succeeds and renders on `/gallery`.
- [ ] **Email Password Reset:** Clicking **Forgot Password?** on `/admin` delivers a reset email within seconds and `/reset-password?token=...` completes cleanly.
- [ ] **RBAC & CSRF:** Unauthenticated `GET /api/leads` returns `401`; cross-origin `PUT /api/content` returns `403`.
