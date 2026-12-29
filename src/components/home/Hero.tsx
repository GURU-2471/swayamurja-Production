'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { DEFAULT_THEME, SiteTheme } from '@/lib/theme-presets';
import { Zap, Factory, Building2, ArrowRight, CheckCircle, ShieldCheck, Award } from 'lucide-react';

/* ─── Real Solar Engineering Showcase (Authentic Photography + Verified EPC Credentials) ─── */
interface RealSolarShowcaseProps {
  themeType?: string;
  primaryColor?: string;
  secondaryColor?: string;
  isMr?: boolean;
}

const RealSolarEngineeringShowcase: React.FC<RealSolarShowcaseProps> = ({
  themeType = 'midnight-slate',
  primaryColor = '#f59e0b',
  isMr = false,
}) => {
  const isLight = themeType === 'clean-light';

  const current = {
    title: isMr ? 'व्यावसायिक व निवासी रूफटॉप सोलर' : 'Commercial & Turnkey Rooftop Solar',
    location: isMr ? 'पुणे, कराड व पश्चिम महाराष्ट्र' : 'Pune, Karad & Western Maharashtra',
    image: '/uploads/projects/the-fern-residency-karad-350kw.webp',
    badge: isMr ? '१००% नेट-मीटरिंग हमी' : '100% Net-Metering Approved',
    spec: isMr ? 'शून्य वीजबिल + ४०% प्राप्तिकर घसारा' : 'Zero Electricity Bill + 40% Tax Write-off',
    efficiency: 'Tier-1 Mono PERC High-Yield',
  };

  return (
    <div className="relative w-full max-w-[560px] mx-auto select-none">
      {/* ── Main Frame Card ── */}
      <div
        className={`relative rounded-3xl overflow-hidden border shadow-2xl transition-colors duration-300 ${
          isLight ? 'border-slate-200/90 bg-white shadow-slate-300/50' : 'border-slate-800 bg-slate-950/90 shadow-black/70'
        }`}
      >
        {/* Top Control Bar: Rooftop Solar Only */}
        <div className="p-3 sm:p-3.5 flex items-center justify-between border-b border-white/10 bg-slate-900/80">
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950/90 border border-slate-800">
            <span
              style={{ backgroundColor: primaryColor, color: '#ffffff' }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold shadow-xs"
            >
              <Building2 className="w-3.5 h-3.5 shrink-0" />
              <span>{isMr ? 'रूफटॉप सोलर' : 'Rooftop Solar'}</span>
            </span>
          </div>

          {/* Official Verification Badge */}
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-[11px] font-bold text-emerald-300">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>MNRE EPC</span>
          </div>
        </div>

        {/* Real Installation Image Showcase */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 group">
          <img
            src={current.image}
            alt={current.title}
            width={800}
            height={500}
            decoding="async"
            onError={(e) => {
              e.currentTarget.src = '/uploads/projects/krishna-vishwa-vidyapeeth-1000kw.jpg';
            }}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-"
          />

          {/* Subtle gradient vignette for readable caption contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/35 pointer-events-none" />

          {/* ── Top-Left Verified Quality Certification Badge ── */}
          <div className="absolute top-3 left-3 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-950/90 backdrop-blur-sm border border-white/15 text-white shadow-lg">
            <Award className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="text-left leading-tight">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">
                {isMr ? 'गुणवत्ता प्रमाणित EPC' : 'ISO 9001:2015 Certified'}
              </span>
              <span className="text-xs font-extrabold font-['Outfit']" style={{ color: primaryColor }}>
                TÜV SÜD · 1,750+ MW
              </span>
            </div>
          </div>

          {/* ── Bottom-Right Engineering Spec Badge ── */}
          <div className="absolute bottom-3 right-3 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-950/90 backdrop-blur-sm border border-white/15 text-white shadow-xl">
            <Zap className="w-4 h-4 text-amber-400 shrink-0" />
            <div className="text-right leading-tight">
              <span className="text-xs font-extrabold block text-white font-['Outfit']">
                {current.efficiency}
              </span>
              <span className="text-[10px] font-semibold text-slate-300 block">
                {isMr ? '२५ वर्षे वॉरंटी' : '25-Yr Performance Warranty'}
              </span>
            </div>
          </div>

          {/* ── Bottom-Left Caption ── */}
          <div className="absolute bottom-3 left-3 max-w-[240px] text-left leading-tight">
            <span className="text-xs font-bold text-white block drop-shadow-md">
              {current.location}
            </span>
            <span className="text-[11px] text-slate-300 block drop-shadow-md font-medium">
              {current.badge}
            </span>
          </div>
        </div>

        {/* Bottom Technical Spec Bar */}
        <div className="px-4 py-3 bg-slate-950/95 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="font-semibold">{current.spec}</span>
          </div>
          <div className="flex items-center gap-1 font-bold text-[11px]" style={{ color: primaryColor }}>
            <span>99.4% Availability</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── Animated counter ─── */
const Counter: React.FC<{ end: number; suffix?: string; duration?: number }> = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = React.useState(0);
  React.useEffect(() => {
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [end, duration]);
  return (
    <span>
      {count.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
};

/* ─── Main Hero Component (Clean Logo Colors & Multi-Theme) ─── */
export const Hero: React.FC = () => {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => {
    setMounted(true);
  }, []);

  const theme: SiteTheme = content?.theme || DEFAULT_THEME;
  const announcement = content?.announcement;

  // Background styling based on active theme
  const getThemeBg = () => {
    switch (theme.heroBackground) {
      case 'clean-light':
        return 'bg-gradient-to-br from-slate-50 via-amber-50/40 to-white text-slate-900';
      case 'dark-navy':
        return 'bg-gradient-to-br from-[#060e20] via-[#091530] to-[#060d1b] text-white';
      case 'emerald-green':
        return 'bg-gradient-to-br from-[#021f12] via-[#083825] to-[#042016] text-white';
      case 'midnight-slate':
      default:
        // Default Official SwayamUrja Logo Theme: Deep Sapphire Slate with Warm Amber & Clean Blue glows!
        return 'bg-gradient-to-br from-[#0b1329] via-[#0f172a] to-[#0a1528] text-white';
    }
  };

  const isLight = theme.heroBackground === 'clean-light';

  // 3 Logo-Inspired Badges: Sky Blue (Water/Clean), Amber (Sun), Emerald (Leaf)
  const badges = [
    { label: isMr ? 'MNRE नोंदणीकृत' : 'MNRE Registered', color: theme.secondaryColor || '#0284c7' },
    { label: isMr ? '२५ वर्षे वॉरंटी' : '25-Yr Yield Warranty', color: theme.primaryColor || '#f59e0b' },
    { label: isMr ? 'MSEDCL नेट-मीटर' : 'Net Metering Ready', color: theme.accentColor || '#16a34a' },
  ];

  return (
    <section className={`relative overflow-hidden py-12 lg:py-16 flex flex-col transition-colors duration-300 ${getThemeBg()}`}>
      {/* ── Top Announcement Banner (CMS driven) ── */}
      {announcement?.enabled && (
        <div
          className="relative z-10 -mt-12 lg:-mt-16 mb-10 text-white"
          style={{
            backgroundColor: theme.primaryColor || '#d97706',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center justify-center gap-3 text-xs sm:text-sm font-medium">
            <Zap className="w-4 h-4 shrink-0 text-white" />
            <span>{isMr ? announcement.textMr : announcement.textEn}</span>
            <a href="#contact" className="underline underline-offset-2 hover:no-underline font-semibold text-white">
              {isMr ? 'आता संपर्क करा →' : 'Contact Now →'}
            </a>
          </div>
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 w-full py-6 lg:py-10 items-center">
          {/* ── LEFT: Text content ── */}
          <div className="space-y-6 order-2 lg:order-1">
            {/* Logo-Colored Badges (quiet sentence case, zero pulsing dots) */}
            <div className="flex flex-wrap gap-2">
              {badges.map((b, i) => (
                <span
                  key={i}
                  style={{
                    backgroundColor: `${b.color}18`,
                    borderColor: `${b.color}45`,
                    color: b.color,
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium border"
                >
                  <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ backgroundColor: b.color }} />
                  {b.label}
                </span>
              ))}
            </div>

            {/* Headline (H2 to preserve single semantic H1 above-the-fold in VideoHero) */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-['Outfit'] leading-[1.12]">
                {isMr ? (
                  <>
                    स्वच्छ ऊर्जेने <span style={{ color: theme.primaryColor }}>भविष्य</span> घडवा
                  </>
                ) : (
                  <>
                    Power Your Future
                    <br />
                    with <span style={{ color: theme.primaryColor }}>Clean Energy</span>
                  </>
                )}
              </h2>
              <p className={`text-base sm:text-lg leading-relaxed max-w-lg ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
                {isMr
                  ? 'स्वयम्ऊर्जा – एक अग्रगण्य एकात्मिक ऊर्जा सेवा कंपनी'
                  : 'SwayamUrja – A Leading Integrated Energy Services Company'}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="#calculator"
                style={{
                  backgroundColor: theme.primaryColor || '#f59e0b',
                  color: '#ffffff',
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl
                           hover:opacity-90 text-white font-semibold text-[15px]
                           transition-[opacity,transform] duration-150 active:scale-[0.98] cursor-pointer"
              >
                <Zap className="w-4 h-4 text-white" />
                <span>{isMr ? 'सोलर कॅल्क्युलेटर' : 'Calculate Savings'}</span>
              </Link>

              <Link
                href="#contact"
                style={{
                  borderColor: `${theme.secondaryColor || '#0284c7'}80`,
                  color: theme.secondaryColor || '#38bdf8',
                }}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-[15px] transition-colors duration-150 border cursor-pointer ${
                  isLight
                    ? 'border-slate-300 text-slate-800 hover:bg-slate-100'
                    : 'hover:bg-white/5'
                }`}
              >
                <Factory className="w-4 h-4" style={{ color: theme.primaryColor || '#f59e0b' }} />
                <span>{isMr ? 'मोफत साइट सर्वे' : 'Book Free Survey'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Social proof strip (CMS-driven from content.stats with tabular-nums) */}
            <div
              className={`flex flex-wrap items-center gap-8 pt-4 border-t ${
                isLight ? 'border-slate-200' : 'border-slate-800/80'
              }`}
            >
              {[
                {
                  val: content?.stats?.totalMw || '1,750+ MW',
                  l: isMr
                    ? content?.stats?.totalMwLabel?.mr || 'पवन व सौर सल्लागार'
                    : content?.stats?.totalMwLabel?.en || 'Wind & Solar Advisory',
                },
                {
                  val: content?.stats?.clients || '610+',
                  l: isMr
                    ? content?.stats?.clientsLabel?.mr || 'पूर्ण प्रकल्प'
                    : content?.stats?.clientsLabel?.en || 'Clean Energy Projects',
                },
                {
                  val: content?.stats?.uptime || '99.4%',
                  l: isMr
                    ? content?.stats?.uptimeLabel?.mr || 'अपटाइम गुणवत्ता हमी'
                    : content?.stats?.uptimeLabel?.en || 'SCADA Plant Availability',
                },
              ].map((stat, i) => {
                const match = String(stat.val).match(/^([0-9,]+)(.*)$/);
                const parsedNum = match ? parseInt(match[1].replace(/,/g, ''), 10) : NaN;
                const suffix = match ? match[2] : '';
                return (
                  <div key={i} className="text-left min-w-[70px]">
                    <div
                      className="text-2xl font-bold font-['Outfit'] leading-none tabular-nums"
                      style={{ color: theme.primaryColor || '#f59e0b' }}
                    >
                      {mounted && !isNaN(parsedNum) && !stat.val.includes('.') ? (
                        <Counter end={parsedNum} suffix={suffix} duration={2000} />
                      ) : (
                        stat.val
                      )}
                    </div>
                    <div className={`text-xs font-medium mt-1 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{stat.l}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ── RIGHT: Real Solar Engineering Showcase ── */}
          <div className="order-1 lg:order-2 flex justify-center items-center w-full">
            <RealSolarEngineeringShowcase
              themeType={theme.heroBackground}
              primaryColor={theme.primaryColor}
              secondaryColor={theme.secondaryColor}
              isMr={isMr}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
