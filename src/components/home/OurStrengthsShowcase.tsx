'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

interface StrengthBadgeItem {
  id: string;
  labelEn: string;
  labelMr: string;
  detailEn: string;
  detailMr: string;
  icon: React.ReactNode;
}

/** 20-point scalloped starburst seal SVG matching SwayamUrja's official graphic */
function StarburstSealSvg({ className = '' }: { className?: string }) {
  // Generate 20-point starburst polygon points around (50,50)
  const points: string[] = [];
  const totalPoints = 40;
  for (let i = 0; i < totalPoints; i++) {
    const angle = (i * Math.PI * 2) / totalPoints - Math.PI / 2;
    const r = i % 2 === 0 ? 47 : 40;
    const x = 50 + r * Math.cos(angle);
    const y = 50 + r * Math.sin(angle);
    points.push(`${x.toFixed(2)},${y.toFixed(2)}`);
  }

  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="strengthSealGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#90c256" />
          <stop offset="100%" stopColor="#6ea13c" />
        </linearGradient>
      </defs>
      <polygon
        points={points.join(' ')}
        fill="url(#strengthSealGrad)"
        stroke="#1e3a16"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const STRENGTH_BADGES: StrengthBadgeItem[] = [
  {
    id: 'domain-expertise',
    labelEn: '25 Years of Domain Expertise',
    labelMr: '२५ वर्षांचा क्षेत्रातील अनुभव',
    detailEn: '2,400+ MW career renewable leadership across Wind & Solar',
    detailMr: 'पवन व सौर ऊर्जा क्षेत्रातील २,४००+ MW नेतृत्वाचा अनुभव',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-slate-950" fill="currentColor" aria-hidden="true">
        <circle cx="19" cy="14" r="6" />
        <path d="M8 33c0-5.5 4.8-9.5 11-9.5 2.4 0 4.6.6 6.4 1.7a8.5 8.5 0 0 0-1.9 5.3c0 1.4.3 2.7.9 3.8H8v-1.3z" />
        <circle cx="33" cy="30" r="6.5" fill="none" stroke="currentColor" strokeWidth="3" />
        <path d="M30 35.8 28.5 43l4.5-2.4 4.5 2.4-1.5-7.2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M35 8l1.2 2.8L39 12l-2.8 1.2L35 16l-1.2-2.8L31 12l2.8-1.2L35 8z" />
      </svg>
    ),
  },
  {
    id: 'on-time',
    labelEn: 'On Time Execution',
    labelMr: 'वेळेवर प्रकल्प पूर्णत्व',
    detailEn: 'Disciplined project scheduling from concept to commissioning',
    detailMr: 'संकल्पनेपासून कार्यान्वित होईपर्यंत अचूक वेळापत्रक पालन',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-slate-950" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="13" y1="8" x2="35" y2="8" />
        <line x1="13" y1="40" x2="35" y2="40" />
        <path d="M16 8v6c0 4.5 8 7.5 8 10s-8 5.5-8 10v6" />
        <path d="M32 8v6c0 4.5-8 7.5-8 10s8 5.5 8 10v6" />
        <path d="M19 36h10l-5-5-5 5z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'quality-safety',
    labelEn: 'Best Quality & Safety',
    labelMr: 'सर्वोत्तम गुणवत्ता व सुरक्षा',
    detailEn: 'ISO 9001:2015 (TÜV SÜD) certified with ZERO-accident record',
    detailMr: 'ISO 9001:2015 प्रमाणित व शून्य-अपघात सुरक्षा प्रणाली',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-slate-950" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 18a10 10 0 0 1 20 0H12z" fill="currentColor" />
        <line x1="10" y1="18" x2="34" y2="18" strokeWidth="3" />
        <path d="M22 22l9 3.5v6.5c0 5-3.8 8.8-9 10.5-5.2-1.7-9-5.5-9-10.5v-6.5L22 22z" fill="currentColor" />
        <path d="M18.5 31.5l2.5 2.5 5-5.5" stroke="#85b84c" strokeWidth="2.8" />
        <rect x="33" y="22" width="8" height="14" rx="1.5" />
        <line x1="35.5" y1="26" x2="38.5" y2="26" strokeWidth="2" />
        <line x1="35.5" y1="30" x2="38.5" y2="30" strokeWidth="2" />
      </svg>
    ),
  },
  {
    id: 'prompt-om',
    labelEn: 'Prompt O&M Services',
    labelMr: 'तत्पर O&M देखभाल सेवा',
    detailEn: '70+ MW active O&M, SCADA monitoring & rapid field support',
    detailMr: '७०+ MW सक्रिय O&M, SCADA मॉनिटरिंग व त्वरित तांत्रिक सेवा',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-slate-950" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="28" cy="18" r="5.5" />
        <circle cx="28" cy="18" r="2" fill="currentColor" />
        <circle cx="17" cy="15" r="3.5" />
        <path d="M28 9.5v2M28 24.5v2M19.5 18h2M34.5 18h2M22 12l1.5 1.5M32.5 22.5 34 24M34 12l-1.5 1.5M23.5 22.5 22 24" strokeWidth="2.4" />
        <path d="M9 32h9l4 2.5h11a2.5 2.5 0 0 1 0 5H20l-6-2.5H9v-5z" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'competent-team',
    labelEn: 'Competent Team',
    labelMr: 'सक्षम व तज्ज्ञ टीम',
    detailEn: '70+ SwayamUrja-MITRA engineers, designers & EPC specialists',
    detailMr: '७०+ स्वयम्ऊर्जा-मित्र अभियंते, डिझायनर्स व EPC तज्ज्ञ',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-slate-950" fill="currentColor" aria-hidden="true">
        <circle cx="24" cy="15" r="4.2" />
        <circle cx="14.5" cy="17.5" r="3.4" />
        <circle cx="33.5" cy="17.5" r="3.4" />
        <path d="M18.5 35v-8.5c0-2.8 2.4-5 5.5-5s5.5 2.2 5.5 5V35h-11z" />
        <path d="M10 34v-6.5c0-2.3 1.9-4 4.3-4 1.3 0 2.5.5 3.3 1.4-.4 1-.6 2.1-.6 3.2V34H10z" />
        <path d="M38 34v-6.5c0-2.3-1.9-4-4.3-4-1.3 0-2.5.5-3.3 1.4.4 1 .6 2.1.6 3.2V34H38z" />
      </svg>
    ),
  },
  {
    id: 'industry-network',
    labelEn: 'Strong Industry Network',
    labelMr: 'भक्कम औद्योगिक नेटवर्क',
    detailEn: 'Pan-India presence across 7+ states with OEMs, IPPs & utilities',
    detailMr: '७+ राज्यांमध्ये OEM, IPP आणि शासकीय संस्थांसोबत मजबूत नेटवर्क',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10 text-slate-950" fill="currentColor" aria-hidden="true">
        {/* Stylized India map silhouette matching the official graphic */}
        <path d="M22.5 7.5c1.5-.3 3.4.6 4.4 1.9l1.2 2.2-1.8 1.8 2 2.6 3.6 1.5 2.9-.8 2.8 1.4-1.5 2.5-2.6.8-1.5 2.1-3.2.4-2.1 2.4-1.2 3.8-2.4 4.7-1.6 4.9c-.6 1.1-1.9 1.2-2.6.1l-2.3-4.6-1.7-5.5-1.5-2.5-2.8-1.4-1.6-2.4 2.2-2.3 2.7-.2 1.2-2.3-1.1-2.4 2.5-2.8 2.9-1.7 1.7-2.8 2.4-1.4z" />
      </svg>
    ),
  },
];

export const OurStrengthsShowcase: React.FC = () => {
  const { language } = useLanguage();
  const isMr = language === 'mr';

  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="about-our-strengths"
      ref={sectionRef}
      className="scroll-mt-24 rounded-3xl border-2 border-[#0e4d82]/25 bg-gradient-to-br from-[#eaf6f8] via-[#f4fbf9] to-[#eaf6ee] p-6 sm:p-10 lg:p-12 shadow-lg relative overflow-hidden"
    >
      {/* Top brand accent stripe */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#0e4d82] via-[#7fb04d] to-[#d97330]" />

      {/* Subtle corner glow accents */}
      <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-emerald-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-sky-300/20 blur-3xl" />

      <div className="relative z-10 space-y-8 sm:space-y-10">
        {/* Heading & Statement */}
        <div
          className={`text-center max-w-4xl mx-auto space-y-3 transition-all duration-700 motion-reduce:transition-none ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 motion-reduce:opacity-100 motion-reduce:translate-y-0'
          }`}
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold font-['Outfit'] tracking-tight leading-tight">
            {isMr ? (
              <>
                <span className="text-[#0e4d82]">आमचे सामर्थ्य</span>{' '}
                <span className="text-[#d97330]">– एकात्मिक ऊर्जा उपाय</span>
              </>
            ) : (
              <>
                <span className="text-[#0e4d82]">Our Strengths</span>{' '}
                <span className="text-[#d97330]">– Integrated Energy Solutions</span>
              </>
            )}
          </h2>

          <p className="text-sm sm:text-lg lg:text-xl font-bold text-slate-900 leading-snug max-w-3xl mx-auto">
            {isMr
              ? '“आम्ही पवन, सौर पीव्ही आणि BESS प्रकल्पांसाठी संकल्पनेपासून कार्यान्वित करण्यापर्यंत सर्व उपाय व सेवा प्रदान करतो.”'
              : '“We provide all the Solutions & Services from the Concept to Commissioning of Wind, Solar PV & BESS Projects”'}
          </p>
        </div>

        {/* 6 Animated Starburst Strength Badges */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {STRENGTH_BADGES.map((item, idx) => (
            <div
              key={item.id}
              style={{
                transitionDelay: visible ? `${idx * 90}ms` : '0ms',
              }}
              className={`group flex flex-col items-center text-center rounded-2xl bg-white/85 hover:bg-white border border-emerald-900/10 hover:border-emerald-500/50 p-4 sm:p-5 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 motion-reduce:transition-none ${
                visible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-6 scale-95 motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100'
              }`}
            >
              {/* Starburst Seal + Centered Icon */}
              <div className="relative w-22 h-22 sm:w-24 sm:h-24 flex items-center justify-center mb-3.5">
                <StarburstSealSvg className="w-full h-full drop-shadow-sm transition-transform duration-700 ease-out group-hover:rotate-[28deg] group-hover:scale-105" />
                <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {item.icon}
                </div>
              </div>

              {/* Bold Title */}
              <h3 className="text-xs sm:text-sm font-extrabold text-[#0e4d82] font-['Outfit'] leading-snug group-hover:text-emerald-800 transition-colors">
                {isMr ? item.labelMr : item.labelEn}
              </h3>

              {/* Micro-caption revealed subtly */}
              <p className="text-[11px] text-slate-600 leading-relaxed mt-1.5">
                {isMr ? item.detailMr : item.detailEn}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
