'use client';

import React, { useState } from 'react';
import {
  SiteContent,
  CMSServiceItem,
  CMSFaqItem,
  CMSDownloadDoc,
  ConsultationPopupSettings,
} from '@/lib/types';
import {
  DEFAULT_SERVICES,
  DEFAULT_FAQS,
  DEFAULT_DOWNLOADS,
  DEFAULT_CONSULTATION_POPUP,
} from '@/lib/cms-extended-defaults';
import {
  Zap,
  HelpCircle,
  FileText,
  MessageSquare,
  Plus,
  Trash2,
  Save,
  Upload,
  Eye,
  EyeOff,
  Loader2,
  Edit3,
  X,
} from 'lucide-react';

interface CmsExtendedManagerProps {
  cmsContent: SiteContent;
  saveCmsChanges: (updated: SiteContent) => Promise<void> | void;
  variant?: 'light' | 'dark';
}

type SubTab = 'services' | 'faqs' | 'downloads' | 'popup';

const ICON_OPTIONS = [
  'Home',
  'Factory',
  'Zap',
  'Wind',
  'BatteryCharging',
  'Wrench',
  'Radar',
  'Activity',
  'Sun',
  'PlugZap',
];

const FAQ_CATS: { id: CMSFaqItem['category']; label: string }[] = [
  { id: 'residential', label: 'Residential & PM Surya Ghar' },
  { id: 'ci', label: 'Commercial & Industrial' },
  { id: 'netmetering', label: 'MSEDCL Net Metering' },
  { id: 'bess_om', label: 'BESS, Audits & O&M' },
];

export const CmsExtendedManager: React.FC<CmsExtendedManagerProps> = ({
  cmsContent,
  saveCmsChanges,
  variant = 'light',
}) => {
  const isDark = variant === 'dark';
  const [subTab, setSubTab] = useState<SubTab>('services');
  const [uploading, setUploading] = useState(false);

  const services: CMSServiceItem[] =
    cmsContent.services && cmsContent.services.length > 0 ? cmsContent.services : DEFAULT_SERVICES;
  const faqs: CMSFaqItem[] =
    cmsContent.faqs && cmsContent.faqs.length > 0 ? cmsContent.faqs : DEFAULT_FAQS;
  const downloads: CMSDownloadDoc[] =
    cmsContent.downloads && cmsContent.downloads.length > 0
      ? cmsContent.downloads
      : DEFAULT_DOWNLOADS;
  const popupSettings: ConsultationPopupSettings =
    cmsContent.consultationPopup || DEFAULT_CONSULTATION_POPUP;

  // Local editors
  const [editingService, setEditingService] = useState<CMSServiceItem | null>(null);
  const [editingFaq, setEditingFaq] = useState<CMSFaqItem | null>(null);
  const [editingDoc, setEditingDoc] = useState<CMSDownloadDoc | null>(null);
  const [popupDraft, setPopupDraft] = useState<ConsultationPopupSettings>(popupSettings);

  const uploadFile = async (file: File, folder: 'projects' | 'downloads'): Promise<string | null> => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder);
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (data.success && data.url) return data.url;
      alert(data.error || 'Upload failed');
      return null;
    } catch {
      alert('Upload request failed.');
      return null;
    } finally {
      setUploading(false);
    }
  };

  // ── Service Handlers ──
  const toggleService = async (id: string) => {
    const next = services.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s));
    await saveCmsChanges({ ...cmsContent, services: next });
  };

  const deleteService = async (id: string) => {
    if (!confirm('Delete this EPC service card?')) return;
    const next = services.filter((s) => s.id !== id);
    await saveCmsChanges({ ...cmsContent, services: next });
  };

  const saveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    const exists = services.some((s) => s.id === editingService.id);
    const next = exists
      ? services.map((s) => (s.id === editingService.id ? editingService : s))
      : [...services, editingService];
    await saveCmsChanges({ ...cmsContent, services: next });
    setEditingService(null);
  };

  // ── FAQ Handlers ──
  const deleteFaq = async (id: string) => {
    if (!confirm('Delete this FAQ item?')) return;
    const next = faqs.filter((f) => f.id !== id);
    await saveCmsChanges({ ...cmsContent, faqs: next });
  };

  const saveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFaq) return;
    const exists = faqs.some((f) => f.id === editingFaq.id);
    const next = exists
      ? faqs.map((f) => (f.id === editingFaq.id ? editingFaq : f))
      : [...faqs, editingFaq];
    await saveCmsChanges({ ...cmsContent, faqs: next });
    setEditingFaq(null);
  };

  // ── Downloads Handlers ──
  const deleteDoc = async (id: string) => {
    if (!confirm('Remove this PDF document from About Us Downloads?')) return;
    const next = downloads.filter((d) => d.id !== id);
    await saveCmsChanges({ ...cmsContent, downloads: next });
  };

  const saveDoc = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingDoc) return;
    const exists = downloads.some((d) => d.id === editingDoc.id);
    const next = exists
      ? downloads.map((d) => (d.id === editingDoc.id ? editingDoc : d))
      : [...downloads, editingDoc];
    await saveCmsChanges({ ...cmsContent, downloads: next });
    setEditingDoc(null);
  };

  // ── Popup Handler ──
  const savePopup = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveCmsChanges({ ...cmsContent, consultationPopup: popupDraft });
  };

  const cardCls = isDark
    ? 'bg-slate-900 border border-slate-800 text-slate-100'
    : 'bg-white border border-slate-200 text-slate-900';
  const inputCls = isDark
    ? 'w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-100 text-xs focus:outline-hidden focus:border-emerald-500'
    : 'w-full px-3 py-2 rounded-lg bg-white border border-slate-300 text-slate-900 text-xs focus:outline-hidden focus:border-emerald-600';
  const subTextCls = isDark ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="space-y-6">
      {/* Sub-navigation Pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'services' as SubTab, label: `EPC Services & EV Toggle (${services.length})`, icon: Zap },
          { id: 'faqs' as SubTab, label: `Homepage FAQs (${faqs.length})`, icon: HelpCircle },
          { id: 'downloads' as SubTab, label: `PDF Downloads (${downloads.length})`, icon: FileText },
          { id: 'popup' as SubTab, label: '30s Consultation Popup', icon: MessageSquare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                active
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : isDark
                  ? 'bg-slate-900 text-slate-300 border-slate-700 hover:border-emerald-500'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ══ 1. EPC SERVICES CRUD (with EV Charging Stations Toggle) ══ */}
      {subTab === 'services' && (
        <div className={`rounded-2xl p-5 sm:p-6 space-y-5 ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold font-['Outfit']">EPC Solutions &amp; EV Charging Toggle</h3>
              <p className={`text-xs ${subTextCls}`}>
                Toggle visibility (including EV Charging Stations), edit bilingual copy, or upload card background photos.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setEditingService({
                  id: `svc-${Date.now()}`,
                  enabled: true,
                  iconKey: 'Zap',
                  titleEn: '',
                  titleMr: '',
                  descEn: '',
                  descMr: '',
                  highlightEn: 'Turnkey EPC',
                  highlightMr: 'टर्नकी EPC',
                  bgImage: '/uploads/video/13mw-solar-plant-poster.webp',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add EPC Service</span>
            </button>
          </div>

          {editingService && (
            <form onSubmit={saveService} className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-950 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wide text-emerald-600">
                  Edit / Create EPC Service
                </span>
                <button type="button" onClick={() => setEditingService(null)} className="cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Title (English)"
                  value={editingService.titleEn}
                  onChange={(e) => setEditingService({ ...editingService, titleEn: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  placeholder="Title (Marathi)"
                  value={editingService.titleMr}
                  onChange={(e) => setEditingService({ ...editingService, titleMr: e.target.value })}
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Description (English)"
                  value={editingService.descEn}
                  onChange={(e) => setEditingService({ ...editingService, descEn: e.target.value })}
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Description (Marathi)"
                  value={editingService.descMr}
                  onChange={(e) => setEditingService({ ...editingService, descMr: e.target.value })}
                  className={inputCls}
                />
                <input
                  placeholder="Badge Highlight (EN)"
                  value={editingService.highlightEn}
                  onChange={(e) => setEditingService({ ...editingService, highlightEn: e.target.value })}
                  className={inputCls}
                />
                <input
                  placeholder="Badge Highlight (MR)"
                  value={editingService.highlightMr}
                  onChange={(e) => setEditingService({ ...editingService, highlightMr: e.target.value })}
                  className={inputCls}
                />
                <select
                  value={editingService.iconKey}
                  onChange={(e) => setEditingService({ ...editingService, iconKey: e.target.value })}
                  className={inputCls}
                >
                  {ICON_OPTIONS.map((ic) => (
                    <option key={ic} value={ic}>{ic}</option>
                  ))}
                </select>
                <div className="flex items-center gap-2">
                  <input
                    placeholder="Background Image Path"
                    value={editingService.bgImage}
                    onChange={(e) => setEditingService({ ...editingService, bgImage: e.target.value })}
                    className={inputCls}
                  />
                  <label className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer">
                    {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>Img</span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadFile(f, 'projects');
                        if (url) setEditingService({ ...editingService, bgImage: url });
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingService.enabled}
                    onChange={(e) => setEditingService({ ...editingService, enabled: e.target.checked })}
                  />
                  <span>Visible on public website</span>
                </label>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Service</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {services.map((svc) => (
              <div
                key={svc.id}
                className={`p-4 rounded-xl border flex items-start justify-between gap-3 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                } ${!svc.enabled ? 'opacity-65' : ''}`}
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold truncate">{svc.titleEn}</span>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        svc.enabled
                          ? 'bg-emerald-500/15 text-emerald-600'
                          : 'bg-amber-500/20 text-amber-600'
                      }`}
                    >
                      {svc.enabled ? 'LIVE' : 'HIDDEN'}
                    </span>
                  </div>
                  <p className={`text-xs line-clamp-2 ${subTextCls}`}>{svc.descEn}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => toggleService(svc.id)}
                    title={svc.enabled ? 'Hide from website' : 'Show on website'}
                    className="p-1.5 rounded-lg border border-slate-300/60 hover:border-emerald-500 cursor-pointer"
                  >
                    {svc.enabled ? <Eye className="w-3.5 h-3.5 text-emerald-600" /> : <EyeOff className="w-3.5 h-3.5 text-amber-500" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingService(svc)}
                    title="Edit"
                    className="p-1.5 rounded-lg border border-slate-300/60 hover:border-blue-500 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-blue-500" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteService(svc.id)}
                    title="Delete"
                    className="p-1.5 rounded-lg border border-slate-300/60 hover:border-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ 2. HOMEPAGE FAQs CRUD ══ */}
      {subTab === 'faqs' && (
        <div className={`rounded-2xl p-5 sm:p-6 space-y-5 ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold font-['Outfit']">Homepage Interactive FAQs</h3>
              <p className={`text-xs ${subTextCls}`}>
                Add, edit, or delete bilingual Frequently Asked Questions shown on the homepage.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setEditingFaq({
                  id: `faq-${Date.now()}`,
                  category: 'residential',
                  qEn: '',
                  qMr: '',
                  aEn: '',
                  aMr: '',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add FAQ</span>
            </button>
          </div>

          {editingFaq && (
            <form onSubmit={saveFaq} className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-950 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-emerald-600">Edit / Create FAQ</span>
                <button type="button" onClick={() => setEditingFaq(null)} className="cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <select
                value={editingFaq.category}
                onChange={(e) =>
                  setEditingFaq({ ...editingFaq, category: e.target.value as CMSFaqItem['category'] })
                }
                className={inputCls}
              >
                {FAQ_CATS.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Question (English)"
                  value={editingFaq.qEn}
                  onChange={(e) => setEditingFaq({ ...editingFaq, qEn: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  placeholder="Question (Marathi)"
                  value={editingFaq.qMr}
                  onChange={(e) => setEditingFaq({ ...editingFaq, qMr: e.target.value })}
                  className={inputCls}
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Answer (English)"
                  value={editingFaq.aEn}
                  onChange={(e) => setEditingFaq({ ...editingFaq, aEn: e.target.value })}
                  className={inputCls}
                />
                <textarea
                  rows={3}
                  required
                  placeholder="Answer (Marathi)"
                  value={editingFaq.aMr}
                  onChange={(e) => setEditingFaq({ ...editingFaq, aMr: e.target.value })}
                  className={inputCls}
                />
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save FAQ</span>
                </button>
              </div>
            </form>
          )}

          <div className="space-y-2.5">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-600">
                    {faq.category}
                  </span>
                  <div className="text-xs sm:text-sm font-bold">{faq.qEn}</div>
                  <p className={`text-xs line-clamp-2 ${subTextCls}`}>{faq.aEn}</p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingFaq(faq)}
                    className="p-1.5 rounded-lg border border-slate-300/60 hover:border-blue-500 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-blue-500" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteFaq(faq.id)}
                    className="p-1.5 rounded-lg border border-slate-300/60 hover:border-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ 3. PDF DOWNLOADS CRUD (Company Profile & Brochures) ══ */}
      {subTab === 'downloads' && (
        <div className={`rounded-2xl p-5 sm:p-6 space-y-5 ${cardCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold font-['Outfit']">Company Profile &amp; Brochure PDFs</h3>
              <p className={`text-xs ${subTextCls}`}>
                Upload new PDF brochures (up to 20 MB) or edit titles shown in /about-us#about-downloads.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setEditingDoc({
                  id: `doc-${Date.now()}`,
                  titleEn: '',
                  titleMr: '',
                  descEn: '',
                  descMr: '',
                  meta: 'PDF Document',
                  href: '',
                  fileName: 'SwayamUrja-Document.pdf',
                })
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add PDF Document</span>
            </button>
          </div>

          {editingDoc && (
            <form onSubmit={saveDoc} className={`p-4 rounded-xl border space-y-3 ${isDark ? 'bg-slate-950 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase text-emerald-600">Edit / Upload PDF Document</span>
                <button type="button" onClick={() => setEditingDoc(null)} className="cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <input
                  required
                  placeholder="Document Title (English)"
                  value={editingDoc.titleEn}
                  onChange={(e) => setEditingDoc({ ...editingDoc, titleEn: e.target.value })}
                  className={inputCls}
                />
                <input
                  required
                  placeholder="Document Title (Marathi)"
                  value={editingDoc.titleMr}
                  onChange={(e) => setEditingDoc({ ...editingDoc, titleMr: e.target.value })}
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Description (English)"
                  value={editingDoc.descEn}
                  onChange={(e) => setEditingDoc({ ...editingDoc, descEn: e.target.value })}
                  className={inputCls}
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Description (Marathi)"
                  value={editingDoc.descMr}
                  onChange={(e) => setEditingDoc({ ...editingDoc, descMr: e.target.value })}
                  className={inputCls}
                />
                <input
                  placeholder="Badge Meta (e.g. PDF · 28 Pages)"
                  value={editingDoc.meta}
                  onChange={(e) => setEditingDoc({ ...editingDoc, meta: e.target.value })}
                  className={inputCls}
                />
                <div className="flex items-center gap-2">
                  <input
                    required
                    placeholder="PDF URL (/downloads/...)"
                    value={editingDoc.href}
                    onChange={(e) => setEditingDoc({ ...editingDoc, href: e.target.value })}
                    className={inputCls}
                  />
                  <label className="shrink-0 inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold cursor-pointer">
                    {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Upload className="w-3.5 h-3.5" />}
                    <span>PDF</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        const url = await uploadFile(f, 'downloads');
                        if (url) {
                          setEditingDoc({
                            ...editingDoc,
                            href: url,
                            fileName: f.name,
                          });
                        }
                      }}
                    />
                  </label>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Document</span>
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {downloads.map((doc) => (
              <div
                key={doc.id}
                className={`p-4 rounded-xl border flex items-start justify-between gap-3 ${
                  isDark ? 'bg-slate-950/70 border-slate-800' : 'bg-slate-50/70 border-slate-200'
                }`}
              >
                <div className="space-y-1 min-w-0">
                  <div className="text-sm font-bold">{doc.titleEn}</div>
                  <div className={`text-xs ${subTextCls}`}>{doc.meta} · {doc.href}</div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => setEditingDoc(doc)}
                    className="p-1.5 rounded-lg border border-slate-300/60 hover:border-blue-500 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5 text-blue-500" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteDoc(doc.id)}
                    className="p-1.5 rounded-lg border border-slate-300/60 hover:border-red-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══ 4. 30-SECOND CONSULTATION POPUP CONTROLS ══ */}
      {subTab === 'popup' && (
        <form onSubmit={savePopup} className={`rounded-2xl p-5 sm:p-6 space-y-4 ${cardCls}`}>
          <div>
            <h3 className="text-base font-bold font-['Outfit']">Homepage Consultation Popup Settings</h3>
            <p className={`text-xs ${subTextCls}`}>
              Control whether the timed homepage consultation popup appears, its delay in seconds, and its bilingual headline.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="inline-flex items-center gap-2 text-xs font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={popupDraft.enabled}
                onChange={(e) => setPopupDraft({ ...popupDraft, enabled: e.target.checked })}
              />
              <span>Enable Consultation Popup on Homepage</span>
            </label>

            <div className="flex items-center gap-2">
              <label htmlFor="popup-delay" className="text-xs font-semibold">Delay (seconds):</label>
              <input
                id="popup-delay"
                type="number"
                min={5}
                max={180}
                value={popupDraft.delaySeconds}
                onChange={(e) =>
                  setPopupDraft({ ...popupDraft, delaySeconds: Math.max(5, Number(e.target.value) || 30) })
                }
                className={`${inputCls} w-24`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className={`block text-[11px] font-semibold mb-1 ${subTextCls}`}>Popup Title (English)</label>
              <input
                required
                value={popupDraft.titleEn}
                onChange={(e) => setPopupDraft({ ...popupDraft, titleEn: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={`block text-[11px] font-semibold mb-1 ${subTextCls}`}>Popup Title (Marathi)</label>
              <input
                required
                value={popupDraft.titleMr}
                onChange={(e) => setPopupDraft({ ...popupDraft, titleMr: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={`block text-[11px] font-semibold mb-1 ${subTextCls}`}>Subtitle (English)</label>
              <textarea
                rows={2}
                required
                value={popupDraft.subtitleEn}
                onChange={(e) => setPopupDraft({ ...popupDraft, subtitleEn: e.target.value })}
                className={inputCls}
              />
            </div>
            <div>
              <label className={`block text-[11px] font-semibold mb-1 ${subTextCls}`}>Subtitle (Marathi)</label>
              <textarea
                rows={2}
                required
                value={popupDraft.subtitleMr}
                onChange={(e) => setPopupDraft({ ...popupDraft, subtitleMr: e.target.value })}
                className={inputCls}
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Popup Settings</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
