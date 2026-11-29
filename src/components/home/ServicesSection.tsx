'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { DEFAULT_SERVICES } from '@/lib/cms-extended-defaults';
import {
  Home,
  Factory,
  Zap,
  Wind,
  BatteryCharging,
  Wrench,
  ArrowRight,
  Radar,
  Activity,
  Sun,
  PlugZap,
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Home,
  Factory,
  Zap,
  Wind,
  BatteryCharging,
  Wrench,
  Radar,
  Activity,
  Sun,
  PlugZap,
};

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
          <p className="text-slate-600 text-base sm:text-lg">
            {isMr
              ? 'घरांपासून ग्राउंड-माउंटेड सोलर पार्क, ड्रोन-GIS, एनर्जी ऑडिट आणि सौर ग्रामपर्यंत — एकाच छताखाली सर्व स्वच्छ ऊर्जा सेवा.'
              : 'From residential rooftops and ground-mounted parks to Drone & GIS, Energy Audits, and Saur Gram — all clean energy solutions under one roof.'}
          </p>
        </div>

        {/* Portfolio-Backed Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleServices.map((item) => {
            const Icon = ICON_MAP[item.iconKey] || Zap;
            return (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-400 shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-200 flex flex-col min-h-[280px] bg-slate-900"
              >
                {/* Background Portfolio Image + Balanced Scrim */}
                <Image
                  src={item.bgImage || '/uploads/video/13mw-solar-plant-poster.webp'}
                  alt={isMr ? item.titleMr : item.titleEn}
                  fill
                  className="object-cover object-center opacity-80 group-hover:opacity-90 transition-opacity duration-300"
                  unoptimized
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/55 to-slate-900/30 pointer-events-none" />

                {/* Card Content */}
                <div className="relative z-10 p-6 flex flex-col flex-1 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-11 h-11 rounded-xl bg-emerald-600/90 text-white flex items-center justify-center shrink-0 border border-emerald-400/30">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-amber-300 border border-white/15 tabular-nums">
                      {isMr ? item.highlightMr : item.highlightEn}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-['Outfit'] mb-2 leading-snug">
                    {isMr ? item.titleMr : item.titleEn}
                  </h3>
                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed flex-1 mb-5">
                    {isMr ? item.descMr : item.descEn}
                  </p>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold pt-3.5 border-t border-white/15 text-emerald-300 hover:text-amber-300 transition-colors"
                  >
                    <span>{isMr ? 'कोटेशन मिळवा' : 'Request Proposal'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Row */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 tabular-nums">
          {[
            { n: '1,750+ MW', l: isMr ? 'पवन व सौर सल्लागार' : 'Wind & Solar Advisory' },
            { n: '610+', l: isMr ? 'पूर्ण झालेले प्रकल्प' : 'Completed Projects' },
            { n: '100%', l: isMr ? 'MSEDCL मान्यता' : 'MSEDCL Approvals' },
            { n: '25 Yrs', l: isMr ? 'पॅनेल वॉरंटी' : 'Panel Warranty' },
          ].map((s, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-4 text-center border border-slate-200/80 shadow-xs"
            >
              <div className="text-2xl font-bold text-emerald-700 font-['Outfit']">{s.n}</div>
              <div className="text-xs text-slate-600 font-medium mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
