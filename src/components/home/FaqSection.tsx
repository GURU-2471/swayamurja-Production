'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { DEFAULT_FAQS } from '@/lib/cms-extended-defaults';
import { HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';
import Link from 'next/link';

type FaqCategory = 'residential' | 'ci' | 'netmetering' | 'bess_om';

const FAQ_TABS: { id: FaqCategory; labelEn: string; labelMr: string }[] = [
  { id: 'residential', labelEn: 'Residential & PM Surya Ghar', labelMr: 'निवासी व पीएम सूर्य घर' },
  { id: 'ci', labelEn: 'Commercial & Industrial', labelMr: 'व्यावसायिक व औद्योगिक' },
  { id: 'netmetering', labelEn: 'MSEDCL Net Metering', labelMr: 'महावितरण नेट मीटरिंग' },
  { id: 'bess_om', labelEn: 'BESS, Audits & O&M', labelMr: 'BESS, ऑडिट व देखभाल' },
];

export const FaqSection: React.FC = () => {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';
  const [activeCat, setActiveCat] = useState<FaqCategory>('residential');
  const [openIdx, setOpenIdx] = useState<number>(0);

  const allFaqs = content?.faqs && content.faqs.length > 0 ? content.faqs : DEFAULT_FAQS;
  const filtered = allFaqs.filter((item) => item.category === activeCat);

  const handleCatChange = (cat: FaqCategory) => {
    setActiveCat(cat);
    setOpenIdx(0);
  };

  return (
    <section id="faq" className="py-16 bg-white border-t border-slate-100 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isMr ? 'नेहमी विचारले जाणारे प्रश्न' : 'Frequently Asked Questions'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-['Outfit']">
            {isMr ? 'सौर ऊर्जेबद्दल तुमच्या सर्व शंकांचे निरसन' : 'Common Questions About Going Solar'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {isMr
              ? 'पीएम सूर्य घर अनुदान, महावितरण नेट मीटरिंग, C&I परतावा आणि देखभालीबद्दल स्पष्ट उत्तरे.'
              : 'Clear answers on PM Surya Ghar subsidy, MSEDCL net metering, C&I ROI, and maintenance.'}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={isMr ? 'प्रश्न श्रेणी' : 'FAQ Categories'}
          className="flex flex-wrap justify-center gap-2 mb-7"
        >
          {FAQ_TABS.map((tab) => {
            const active = tab.id === activeCat;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCatChange(tab.id)}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                }`}
              >
                {isMr ? tab.labelMr : tab.labelEn}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.qEn}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-emerald-300 bg-emerald-50/30'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 font-['Outfit'] leading-snug">
                    {isMr ? item.qMr : item.qEn}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-emerald-700 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-emerald-100/80">
                    <p className="pt-3">{isMr ? item.aMr : item.aEn}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Link to Dedicated Solar Guide */}
        <div className="mt-8 text-center">
          <Link
            href="/solar-guide"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>
              {isMr
                ? 'सविस्तर सोलर गाईड आणि तुलनात्मक तक्ते पहा'
                : 'Explore Detailed Solar Guide & Cost Tables'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
