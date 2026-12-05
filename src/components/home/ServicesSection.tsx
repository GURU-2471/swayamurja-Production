'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { DEFAULT_SERVICES } from '@/lib/cms-extended-defaults';
import { Zap } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';

  const allServices =
    content?.services && content.services.length > 0 ? content.services : DEFAULT_SERVICES;
  const visibleServices = allServices.filter((s) => s.enabled !== false);

  return (
    <section id="services" className="py-20 bg-[#f8faf9] relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200">
            <Zap className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isMr ? 'आमच्या सेवा' : 'Our EPC & Advisory Solutions'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold text-slate-900 font-['Outfit'] leading-tight">
            {isMr ? (
              <>
                संपूर्ण नवीकरणीय <span className="text-emerald-700">EPC उपाय</span>
              </>
            ) : (
              <>
                Complete Renewable <span className="text-emerald-700">EPC Solutions</span>
              </>
            )}
          </h2>
        </div>

        {/* Clean Title-Only Portfolio-Backed Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((item) => {
            const title = isMr ? item.titleMr : item.titleEn;
            return (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-400 shadow-sm hover:shadow-xl transition-[box-shadow,border-color,transform] duration-300 hover:-translate-y-1 flex flex-col justify-end min-h-[240px] sm:min-h-[260px] bg-slate-900"
              >
                {/* Background Portfolio Image + Clean Bottom Scrim */}
                <Image
                  src={item.bgImage || '/uploads/video/13mw-solar-plant-poster.webp'}
                  alt={title}
                  fill
                  className="object-cover object-center opacity-90 group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent pointer-events-none" />

                {/* Title Only */}
                <div className="relative z-10 p-6">
                  <div className="w-10 h-1 rounded-full bg-amber-400 mb-3 transition-all duration-300 group-hover:w-14" />
                  <h3 className="text-lg sm:text-xl font-bold text-white font-['Outfit'] leading-snug drop-shadow-[0_1px_2px_rgba(0,0,0,0.75)]">
                    {title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
