'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Award, Maximize2, Pause, Play, X, Sparkles } from 'lucide-react';

interface AwardSlideItem {
  id: string;
  image: string;
  year: string;
  type: 'certificate' | 'trophy';
  titleEn: string;
  titleMr: string;
  issuerEn: string;
  issuerMr: string;
}

const AWARD_SLIDES: AwardSlideItem[] = [
  {
    id: 'award-top50-2025',
    image: '/uploads/about/awards/award-5.webp',
    year: '2025',
    type: 'certificate',
    titleEn: 'Top 50 Under 50 in Solar & Renewables',
    titleMr: 'सौर व नवीकरणीय क्षेत्रातील टॉप ५० नेते',
    issuerEn: 'EQ / C2Z Leadership Award — Mr. Rahul Nalawade',
    issuerMr: 'EQ / C2Z नेतृत्व सन्मान — श्री. राहुल नलावडे',
  },
  {
    id: 'award-maharashtra-2024',
    image: '/uploads/about/awards/award-8.webp',
    year: '2024',
    type: 'certificate',
    titleEn: 'Rising Star — Solar EPC Company (C&I)',
    titleMr: 'रायझिंग स्टार — सोलर ईपीसी कंपनी (C&I)',
    issuerEn: 'Maharashtra Annual Solar Awards · Pune Solar Expo',
    issuerMr: 'महाराष्ट्र वार्षिक सोलर अवॉर्ड्स · पुणे सोलर एक्स्पो',
  },
  {
    id: 'award-power100-2023',
    image: '/uploads/about/awards/award-3.webp',
    year: '2023',
    type: 'certificate',
    titleEn: 'SolarQuarter Power 100 India',
    titleMr: 'सोलरक्वार्टर पॉवर १०० भारत',
    issuerEn: 'Honoring India’s Most Impactful Solar Leaders',
    issuerMr: 'भारतातील प्रभावशाली सौर नेतृत्वाचा सन्मान',
  },
  {
    id: 'award-suryacon-2023',
    image: '/uploads/about/awards/award-7.webp',
    year: '2023',
    type: 'certificate',
    titleEn: 'Most Inspiring RE Professional (Social Impact)',
    titleMr: 'मोस्ट इन्स्पायरिंग आरई प्रोफेशनल (सामाजिक योगदान)',
    issuerEn: 'Suryacon Pune Conference · Business Excellence',
    issuerMr: 'सूर्यकॉन पुणे परिषद · बिझनेस एक्सलन्स',
  },
  {
    id: 'award-nova-2024',
    image: '/uploads/about/awards/award-4.webp',
    year: '2024',
    type: 'certificate',
    titleEn: 'Memento of Appreciation — Customer & Associates',
    titleMr: 'ग्राहक व सहयोगी सन्मानचिन्ह',
    issuerEn: 'NOVA Clean Energy Excellence Recognition',
    issuerMr: 'नोव्हा स्वच्छ ऊर्जा उत्कृष्टता सन्मान',
  },
  {
    id: 'award-service-2026',
    image: '/uploads/about/awards/award-10.webp',
    year: '2026',
    type: 'trophy',
    titleEn: 'Service & Project Excellence Award',
    titleMr: 'सेवा व प्रकल्प उत्कृष्टता पुरस्कार',
    issuerEn: 'Renewable Energy Industry Recognition',
    issuerMr: 'नवीकरणीय ऊर्जा उद्योग सन्मान',
  },
  {
    id: 'award-epc-2025',
    image: '/uploads/about/awards/award-6.webp',
    year: '2025',
    type: 'trophy',
    titleEn: 'Solar EPC Company of the Year (Residential)',
    titleMr: 'सोलर ईपीसी कंपनी ऑफ द इयर (निवासी)',
    issuerEn: 'National Solar Industry Awards',
    issuerMr: 'राष्ट्रीय सौर ऊर्जा उद्योग पुरस्कार',
  },
  {
    id: 'award-sustainability-2025',
    image: '/uploads/about/awards/award-9.webp',
    year: '2025',
    type: 'trophy',
    titleEn: 'Sustainability Team of the Year',
    titleMr: 'सस्टेनेबिलिटी टीम ऑफ द इयर',
    issuerEn: 'Customer Satisfaction & Clean Energy Forum',
    issuerMr: 'ग्राहक समाधान व स्वच्छ ऊर्जा मंच',
  },
  {
    id: 'award-advisory-2024',
    image: '/uploads/about/awards/award-1.webp',
    year: '2024',
    type: 'trophy',
    titleEn: 'Rising Star — Green Energy Advisory & Services',
    titleMr: 'रायझिंग स्टार — हरित ऊर्जा सल्लागार व सेवा',
    issuerEn: 'Solar Industry Excellence Awards',
    issuerMr: 'सौर उद्योग उत्कृष्टता सन्मान',
  },
  {
    id: 'award-startup-2024',
    image: '/uploads/about/awards/award-2.webp',
    year: '2024',
    type: 'trophy',
    titleEn: 'Best Green Energy Startup of the Year',
    titleMr: 'सर्वोत्कृष्ट हरित ऊर्जा स्टार्टअप ऑफ द इयर',
    issuerEn: 'National Renewable Startup Awards',
    issuerMr: 'राष्ट्रीय नवीकरणीय स्टार्टअप पुरस्कार',
  },
];

export const AwardsCarousel: React.FC = () => {
  const { language } = useLanguage();
  const isMr = language === 'mr';

  const [paused, setPaused] = useState(false);
  const [selectedAward, setSelectedAward] = useState<AwardSlideItem | null>(null);

  useEffect(() => {
    if (!selectedAward) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAward(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedAward]);

  // Duplicate list for seamless infinite scrolling marquee like ClientsSlider
  const marqueeSlides = [...AWARD_SLIDES, ...AWARD_SLIDES];

  return (
    <div className="space-y-4">
      {/* Top Status & Pause/Play Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-900 bg-amber-50 border border-amber-200/80 px-3 py-1.5 rounded-full">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>
            {isMr
              ? 'प्रमाणपत्र किंवा सन्मानचिन्ह मोठे पाहण्यासाठी क्लिक करा'
              : 'Hover to pause · Click any certificate or trophy to zoom'}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-full bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-300 text-xs font-bold text-slate-700 transition-colors cursor-pointer"
        >
          {paused ? (
            <>
              <Play className="w-3.5 h-3.5 text-emerald-700" />
              <span>{isMr ? 'स्लाईड सुरू करा' : 'Resume Slides'}</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 text-amber-600" />
              <span>{isMr ? 'थांबवा' : 'Pause Slides'}</span>
            </>
          )}
        </button>
      </div>

      {/* Infinite Scrolling Certificate & Trophy Showcase Marquee */}
      <div
        className="relative w-full overflow-hidden rounded-3xl bg-gradient-to-b from-amber-50/60 via-white to-emerald-50/40 border border-amber-200/80 py-6 shadow-sm [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]"
        aria-label={isMr ? 'पुरस्कार व प्रमाणपत्र स्लायडर' : 'Awards and certificates scrolling showcase'}
      >
        <div
          className="animate-marquee-awards flex w-max gap-5 sm:gap-6 items-stretch px-3 hover:[animation-play-state:paused]"
          style={paused ? { animationPlayState: 'paused' } : undefined}
        >
          {marqueeSlides.map((award, idx) => {
            const title = isMr ? award.titleMr : award.titleEn;
            const issuer = isMr ? award.issuerMr : award.issuerEn;
            const isCert = award.type === 'certificate';

            return (
              <button
                key={`${award.id}-${idx}`}
                type="button"
                onClick={() => setSelectedAward(award)}
                className="group flex-shrink-0 w-[235px] sm:w-[260px] text-left rounded-2xl bg-white border-2 border-amber-200/75 hover:border-amber-500 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                {/* Framed Certificate / Trophy Stage */}
                <div className="relative h-[220px] sm:h-[240px] w-full bg-gradient-to-b from-slate-50 via-white to-amber-50/40 p-4 flex items-center justify-center border-b border-amber-100">
                  {/* Subtle golden corner ornament */}
                  <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-amber-300/45" />

                  <img
                    src={award.image}
                    alt={title}
                    loading="lazy"
                    className="relative z-10 max-h-full max-w-full w-auto h-auto object-contain drop-shadow-md transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Year Pill */}
                  <span className="absolute top-3 left-3 z-20 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900/90 text-amber-300 text-[11px] font-extrabold font-['Outfit'] shadow-xs">
                    <Award className="w-3 h-3" />
                    <span>{award.year}</span>
                  </span>

                  {/* Type Tag */}
                  <span
                    className={`absolute top-3 right-3 z-20 px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                      isCert
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                        : 'bg-amber-50 text-amber-900 border-amber-200'
                    }`}
                  >
                    {isCert ? (isMr ? 'प्रमाणपत्र' : 'Certificate') : isMr ? 'सन्मानचिन्ह' : 'Trophy'}
                  </span>

                  {/* Zoom Affordance */}
                  <span className="absolute bottom-3 right-3 z-20 w-8 h-8 rounded-full bg-slate-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Award Caption Footer */}
                <div className="p-4 flex-1 flex flex-col justify-between gap-1.5 bg-white">
                  <h3 className="text-xs sm:text-[13px] font-extrabold text-slate-900 font-['Outfit'] leading-snug line-clamp-2 group-hover:text-emerald-800 transition-colors">
                    {title}
                  </h3>
                  <p className="text-[11px] text-slate-500 leading-snug line-clamp-2">
                    {issuer}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Certificate / Trophy Zoom Modal */}
      {selectedAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isMr ? selectedAward.titleMr : selectedAward.titleEn}
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSelectedAward(null)}
        >
          <div
            className="relative max-w-lg w-full bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-amber-300/60"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedAward(null)}
              aria-label={isMr ? 'बंद करा' : 'Close award preview'}
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-gradient-to-b from-amber-50/70 to-white p-8 flex items-center justify-center min-h-[320px] max-h-[60vh]">
              <img
                src={selectedAward.image}
                alt={isMr ? selectedAward.titleMr : selectedAward.titleEn}
                className="max-h-[48vh] w-auto object-contain drop-shadow-xl"
              />
            </div>

            <div className="p-5 bg-slate-900 text-white space-y-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-300 text-xs font-bold">
                <Award className="w-3.5 h-3.5" />
                <span>{selectedAward.year}</span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold font-['Outfit']">
                {isMr ? selectedAward.titleMr : selectedAward.titleEn}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                {isMr ? selectedAward.issuerMr : selectedAward.issuerEn}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
