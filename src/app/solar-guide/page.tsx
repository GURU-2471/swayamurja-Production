'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import {
  GUIDE_CATEGORIES,
  SOLAR_GUIDES,
  GuideCategoryId,
  SolarGuideArticle,
} from '@/lib/solar-guide-data';
import {
  BookOpen,
  ChevronRight,
  Clock,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Search,
  PhoneCall,
  List,
} from 'lucide-react';

export default function SolarGuidePage() {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';

  const [activeCategory, setActiveCategory] = useState<GuideCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<SolarGuideArticle | null>(null);

  const linkedInUrl =
    content?.blogLinkedInUrl ||
    'https://www.linkedin.com/company/swayamurja-renewable-energy-pvt-ltd/';

  // Merge CMS-managed articles from Admin Blog CRUD into /solar-guide seamlessly
  const mapCmsCategory = (raw: string): Exclude<GuideCategoryId, 'all'> => {
    const c = (raw || '').toLowerCase();
    if (c.includes('subsidy') || c.includes('surya')) return 'pm-surya-ghar';
    if (c.includes('meter') || c.includes('msedcl') || c.includes('policy')) return 'net-metering';
    if (c.includes('commercial') || c.includes('industrial') || c.includes('c&i')) return 'ci-solar';
    if (c.includes('bess') || c.includes('battery') || c.includes('hybrid')) return 'bess-hybrid';
    if (c.includes('o&m') || c.includes('audit') || c.includes('maint')) return 'om-audits';
    return 'pricing-roi';
  };

  const cmsGuides: SolarGuideArticle[] = (content?.articles || []).map((art) => ({
    slug: `cms-${art.id}`,
    category: mapCmsCategory(art.category),
    readTimeEn: art.readTime || '4 min read',
    readTimeMr: art.readTime || '४ मिनिटे वाचन',
    updatedEn: art.publishDate || '2026',
    updatedMr: art.publishDate || '२०२६',
    coverImage: art.image || '/uploads/projects/24k-kolte-patil-pune-60kw.jpg',
    titleEn: art.titleEn,
    titleMr: art.titleMr || art.titleEn,
    summaryEn: art.excerptEn,
    summaryMr: art.excerptMr || art.excerptEn,
    takeawaysEn: [art.excerptEn],
    takeawaysMr: [art.excerptMr || art.excerptEn],
    sections: [
      {
        id: 'overview',
        headingEn: 'Detailed Overview',
        headingMr: 'सविस्तर माहिती',
        bodyEn: art.contentEn || art.excerptEn,
        bodyMr: art.contentMr || art.contentEn || art.excerptMr,
      },
    ],
  }));

  const allGuides: SolarGuideArticle[] = [...SOLAR_GUIDES, ...cmsGuides];

  const filteredGuides = allGuides.filter((guide) => {
    const matchesCat = activeCategory === 'all' || guide.category === activeCategory;
    if (!matchesCat) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      guide.titleEn.toLowerCase().includes(q) ||
      guide.titleMr.toLowerCase().includes(q) ||
      guide.summaryEn.toLowerCase().includes(q) ||
      guide.summaryMr.toLowerCase().includes(q)
    );
  });

  const getCategoryLabel = (catId: GuideCategoryId) => {
    const found = GUIDE_CATEGORIES.find((c) => c.id === catId);
    if (!found) return '';
    return isMr ? found.labelMr : found.labelEn;
  };

  return (
    <main className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* ── Executive Banner ── */}
      <section className="bg-slate-900 text-white pt-10 pb-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            className="flex items-center gap-2 text-xs font-medium text-emerald-400/90 mb-5"
            aria-label="Breadcrumb"
          >
            <Link href="/" className="hover:text-emerald-300 transition-colors">
              {isMr ? 'मुख्यपृष्ठ' : 'Home'}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-white">{isMr ? 'सोलर गाईड' : 'Solar Guide'}</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 text-xs font-medium">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isMr ? 'स्वयम्ऊर्जा ज्ञान केंद्र' : 'SwayamUrja Clean Energy Knowledge Hub'}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold font-['Outfit'] leading-tight">
              {isMr ? (
                <>
                  सोलर ऊर्जा, अनुदान व <span className="text-emerald-400">परतावा मार्गदर्शक</span>
                </>
              ) : (
                <>
                  Solar Energy, Subsidy &amp; <span className="text-emerald-400">ROI Guides</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {isMr
                ? 'पीएम सूर्य घर ₹७८,००० अनुदान, महावितरण नेट मीटरिंग, औद्योगिक C&I कर बचत, BESS आणि प्रकल्प देखभालीबद्दल सविस्तर, अचूक माहिती.'
                : 'Actionable engineering & policy guides covering PM Surya Ghar ₹78,000 subsidy, MSEDCL net metering, rooftop pricing tables, C&I solar, BESS, and O&M audits.'}
            </p>
          </div>
        </div>
      </section>

      {/* ── Main Content: Either Full Structured Article Reader OR Filterable Guide Grid ── */}
      <section className="py-12 sm:py-16 flex-1 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {selectedGuide ? (
            /* ══ STRUCTURED ARTICLE READER (SolarSquare-Inspired Layout) ══ */
            <div className="space-y-8">
              <button
                type="button"
                onClick={() => setSelectedGuide(null)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 text-slate-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 text-emerald-700" />
                <span>{isMr ? 'सर्व सोलर गाईड्सकडे परत जा' : 'Back to All Solar Guides'}</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Sticky Desktop Table of Contents */}
                <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5 order-2 lg:order-1">
                  <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-900 uppercase tracking-wide">
                      <List className="w-4 h-4 text-emerald-700" />
                      <span>{isMr ? 'अनुक्रमणिका' : 'Table of Contents'}</span>
                    </div>
                    <ul className="space-y-2 text-xs sm:text-sm">
                      <li>
                        <a
                          href="#key-takeaways"
                          className="text-slate-600 hover:text-emerald-700 font-medium block py-1"
                        >
                          {isMr ? '• मुख्य सारांश (Key Takeaways)' : '• Key Takeaways'}
                        </a>
                      </li>
                      {selectedGuide.sections.map((sec) => (
                        <li key={sec.id}>
                          <a
                            href={`#${sec.id}`}
                            className="text-slate-600 hover:text-emerald-700 font-medium block py-1"
                          >
                            • {isMr ? sec.headingMr : sec.headingEn}
                          </a>
                        </li>
                      ))}
                      {selectedGuide.table && (
                        <li>
                          <a
                            href="#comparison-table"
                            className="text-slate-600 hover:text-emerald-700 font-medium block py-1"
                          >
                            • {isMr ? selectedGuide.table.captionMr : selectedGuide.table.captionEn}
                          </a>
                        </li>
                      )}
                    </ul>
                  </div>

                  {/* Inline Free Site Survey CTA Card */}
                  <div className="bg-slate-900 text-white rounded-2xl p-6 space-y-3 border border-slate-800">
                    <span className="inline-block px-2.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-300 text-[11px] font-semibold">
                      {isMr ? 'मोफत साईट सर्वेक्षण' : 'Free Site Survey'}
                    </span>
                    <h3 className="text-lg font-bold font-['Outfit']">
                      {isMr
                        ? 'तुमच्या छतासाठी अचूक बचत अहवाल मिळवा'
                        : 'Get a Custom Roof Savings Report'}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {isMr
                        ? 'आमचे अभियंते सावली विश्लेषण, अनुदान गणना आणि महावितरण नेट मीटरिंग नियोजन मोफत करून देतात.'
                        : 'Our engineers provide shadow analysis, PM Surya Ghar subsidy math, and MSEDCL net-metering planning at zero cost.'}
                    </p>
                    <Link
                      href="/#contact"
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>{isMr ? 'मोफत सल्ला बुक करा' : 'Book Free Site Survey'}</span>
                    </Link>
                  </div>
                </aside>

                {/* Main Article Body */}
                <article className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 overflow-hidden order-1 lg:order-2">
                  <div className="relative w-full aspect-[16/8] bg-slate-900">
                    <Image
                      src={selectedGuide.coverImage}
                      alt={isMr ? selectedGuide.titleMr : selectedGuide.titleEn}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>

                  <div className="p-6 sm:p-8 space-y-7">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs">
                        <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold">
                          {getCategoryLabel(selectedGuide.category)}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500">
                          <Clock className="w-3.5 h-3.5" />
                          {isMr ? selectedGuide.readTimeMr : selectedGuide.readTimeEn}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-500">
                          {isMr ? selectedGuide.updatedMr : selectedGuide.updatedEn}
                        </span>
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-['Outfit'] leading-snug">
                        {isMr ? selectedGuide.titleMr : selectedGuide.titleEn}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {isMr ? selectedGuide.summaryMr : selectedGuide.summaryEn}
                      </p>
                    </div>

                    {/* Key Takeaways (TL;DR) Box */}
                    <div
                      id="key-takeaways"
                      className="scroll-mt-24 rounded-xl bg-emerald-50/70 border border-emerald-200 p-5 space-y-3"
                    >
                      <h3 className="text-sm font-bold text-emerald-950 font-['Outfit']">
                        {isMr ? 'मुख्य सारांश (Key Takeaways)' : 'Key Takeaways (Quick Summary)'}
                      </h3>
                      <ul className="space-y-2">
                        {(isMr ? selectedGuide.takeawaysMr : selectedGuide.takeawaysEn).map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Structured Sections */}
                    <div className="space-y-6">
                      {selectedGuide.sections.map((sec) => (
                        <div key={sec.id} id={sec.id} className="scroll-mt-24 space-y-2">
                          <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Outfit']">
                            {isMr ? sec.headingMr : sec.headingEn}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                            {isMr ? sec.bodyMr : sec.bodyEn}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Cost / Subsidy Comparison Table */}
                    {selectedGuide.table && (
                      <div id="comparison-table" className="scroll-mt-24 space-y-3">
                        <h3 className="text-lg font-bold text-slate-900 font-['Outfit']">
                          {isMr ? selectedGuide.table.captionMr : selectedGuide.table.captionEn}
                        </h3>
                        <div className="overflow-x-auto rounded-xl border border-slate-200">
                          <table className="w-full text-left text-xs sm:text-sm tabular-nums">
                            <thead className="bg-slate-900 text-white">
                              <tr>
                                {(isMr
                                  ? selectedGuide.table.headersMr
                                  : selectedGuide.table.headersEn
                                ).map((h) => (
                                  <th key={h} className="px-4 py-3 font-semibold whitespace-nowrap">
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-200 bg-white">
                              {(isMr
                                ? selectedGuide.table.rowsMr
                                : selectedGuide.table.rowsEn
                              ).map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-emerald-50/40">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className={`px-4 py-3 ${
                                        cIdx === 0
                                          ? 'font-semibold text-slate-900'
                                          : 'text-slate-700'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Bottom Article CTA Strip */}
                    <div className="rounded-xl bg-slate-100 border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="text-sm font-bold text-slate-900 font-['Outfit']">
                          {isMr
                            ? 'तुमच्या प्रकल्पासाठी तांत्रिक सल्ला हवा आहे का?'
                            : 'Need tailored sizing for your home or factory?'}
                        </div>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {isMr
                            ? 'आमचा मोफत सोलर कॅल्क्युलेटर वापरा किंवा साईट सर्वेक्षण बुक करा.'
                            : 'Try our interactive Solar ROI Calculator or schedule a free engineering survey.'}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2 shrink-0">
                        <Link
                          href="/#calculator"
                          className="px-4 py-2 rounded-lg bg-white border border-slate-300 hover:border-emerald-500 text-slate-800 text-xs font-semibold transition-colors"
                        >
                          {isMr ? 'बचत कॅल्क्युलेटर' : 'Solar Calculator'}
                        </Link>
                        <Link
                          href="/#contact"
                          className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                        >
                          {isMr ? 'मोफत सल्ला घ्या' : 'Request Quote'}
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          ) : (
            /* ══ FILTERABLE SOLAR GUIDE HUB ══ */
            <div className="space-y-8">
              {/* Category Filter Pills + Search */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {GUIDE_CATEGORIES.map((cat) => {
                    const active = cat.id === activeCategory;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveCategory(cat.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                          active
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-400 hover:text-emerald-800'
                        }`}
                      >
                        {isMr ? cat.labelMr : cat.labelEn}
                      </button>
                    );
                  })}
                </div>

                <div className="relative w-full lg:w-72 shrink-0">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isMr ? 'गाईड शोधा...' : 'Search solar guides...'}
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-600"
                  />
                </div>
              </div>

              {/* Guides Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGuides.map((guide) => (
                  <article
                    key={guide.slug}
                    onClick={() => {
                      setSelectedGuide(guide);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-white rounded-2xl border border-slate-200 hover:border-emerald-400 shadow-xs hover:shadow-md transition-[box-shadow,border-color] overflow-hidden flex flex-col cursor-pointer group"
                  >
                    <div className="relative w-full aspect-[16/9] bg-slate-900 overflow-hidden">
                      <Image
                        src={guide.coverImage}
                        alt={isMr ? guide.titleMr : guide.titleEn}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 text-emerald-300 text-[11px] font-semibold border border-white/15">
                        {getCategoryLabel(guide.category)}
                      </span>
                    </div>

                    <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-[11px] text-slate-500">
                          <Clock className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{isMr ? guide.readTimeMr : guide.readTimeEn}</span>
                          <span>•</span>
                          <span>{isMr ? guide.updatedMr : guide.updatedEn}</span>
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-emerald-800 transition-colors font-['Outfit'] leading-snug">
                          {isMr ? guide.titleMr : guide.titleEn}
                        </h2>
                        <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                          {isMr ? guide.summaryMr : guide.summaryEn}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-emerald-700 group-hover:text-emerald-900">
                        <span>{isMr ? 'संपूर्ण गाईड वाचा' : 'Read Full Guide'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {/* Follow SwayamUrja on LinkedIn Banner */}
              <div className="rounded-2xl bg-slate-900 text-white p-6 sm:p-8 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-sky-500/20 text-sky-300 text-[11px] font-semibold border border-sky-400/30">
                    {isMr ? 'लिंक्डइन समुदाय' : 'SwayamUrja on LinkedIn'}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-['Outfit']">
                    {isMr
                      ? 'नवीन प्रकल्प अपडेट्स व ऊर्जा लेखांसाठी आमच्या लिंक्डइन पेजला फॉलो करा'
                      : 'Follow SwayamUrja on LinkedIn for Live Project Updates & Policy Insights'}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {isMr
                      ? 'आम्ही आमचे ताजे सोलर प्रकल्प, पुरस्कार, आणि नवीकरणीय ऊर्जा क्षेत्रातील घडामोडी नियमितपणे लिंक्डइनवर शेअर करतो.'
                      : 'Stay connected with our latest commissioned solar parks, BESS milestones, industry awards, and leadership articles.'}
                  </p>
                </div>
                <a
                  href={linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>{isMr ? 'लिंक्डइनवर ब्लॉग पहा' : 'Follow on LinkedIn'}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
