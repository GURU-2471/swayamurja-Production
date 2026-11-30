'use client';

import React, { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import {
  Star,
  Quote,
  ShieldCheck,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  User,
} from 'lucide-react';

const DefaultProfileAvatar: React.FC<{ name: string }> = ({ name }) => {
  const honorifics = new Set(['mr', 'mr.', 'mrs', 'mrs.', 'ms', 'ms.', 'dr', 'dr.', 'shri', 'smt', 'smt.']);
  const initials = name
    .split(/\s+/)
    .filter((p) => p && !honorifics.has(p.toLowerCase()))
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('');

  return (
    <div
      className="w-11 h-11 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-800 flex items-center justify-center shrink-0 relative overflow-hidden"
      aria-hidden="true"
    >
      {initials ? (
        <span className="text-xs font-bold font-['Outfit'] tracking-wide">{initials}</span>
      ) : (
        <User className="w-5 h-5 text-emerald-700" />
      )}
    </div>
  );
};

export const TestimonialsSection: React.FC = () => {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';

  const testimonials = content?.testimonials || [];
  const [slideIdx, setSlideIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // Pair testimonials into slides of 2 for compact desktop display
  const slides: (typeof testimonials)[] = [];
  for (let i = 0; i < testimonials.length; i += 2) {
    slides.push(testimonials.slice(i, i + 2));
  }

  const totalSlides = Math.max(1, slides.length);

  useEffect(() => {
    if (paused || totalSlides <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, totalSlides]);

  const prevSlide = () => setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setSlideIdx((prev) => (prev + 1) % totalSlides);
  const currentPair = slides[slideIdx] || [];

  return (
    <section
      id="testimonials"
      className="py-16 bg-[#f4f8f6] relative scroll-mt-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Compact Header + 600+ Happy Customers Counter & Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-semibold border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
              <span>{isMr ? '६००+ समाधानी ग्राहक' : '600+ Happy Customers'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-['Outfit']">
              {isMr
                ? '६००+ समाधानी ग्राहकांचा स्वयम्ऊर्जेवरील विश्वास'
                : 'Trusted by 600+ Happy Customers Across Maharashtra'}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              {isMr
                ? 'घरे, सोसायट्या, शैक्षणिक संस्था आणि कारखान्यांतील ग्राहकांचे प्रत्यक्ष अनुभव व वीजबिल बचत.'
                : 'Verified reviews and real electricity bill savings from homes, housing societies, institutions, and factories.'}
            </p>
          </div>

          {/* Carousel Controls */}
          {totalSlides > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-slate-500 mr-1 tabular-nums">
                {slideIdx + 1} / {totalSlides}
              </span>
              <button
                type="button"
                onClick={prevSlide}
                aria-label={isMr ? 'मागील अभिप्राय' : 'Previous reviews'}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:text-emerald-700 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label={isMr ? 'पुढील अभिप्राय' : 'Next reviews'}
                className="w-10 h-10 rounded-xl bg-white border border-slate-200 hover:border-emerald-400 hover:text-emerald-700 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        {/* Compact 2-Column Slide View */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {currentPair.map((item) => {
            const avatarUrl = (item as { avatar?: string; photo?: string }).avatar ||
              (item as { avatar?: string; photo?: string }).photo;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-xs hover:border-emerald-300 transition-colors flex flex-col justify-between relative overflow-hidden"
              >
                <Quote className="w-8 h-8 text-emerald-100/70 absolute bottom-20 right-5 pointer-events-none" />

                <div className="space-y-3.5 relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1 tabular-nums">
                      {[...Array(Math.min(5, Math.max(1, item.rating || 5)))].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                      <span className="text-xs font-medium text-slate-500 ml-1.5">
                        {(item.rating || 5).toFixed(1)} / 5.0
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-medium border border-emerald-200 tabular-nums">
                      <IndianRupee className="w-3 h-3 text-emerald-700" />
                      <span>{item.savingsText}</span>
                    </div>
                  </div>

                  <p className="text-slate-700 text-sm leading-relaxed">
                    &ldquo;{isMr ? item.commentMr : item.commentEn}&rdquo;
                  </p>
                </div>

                {/* Client Info Strip with Default Profile Picture Fallback */}
                <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {avatarUrl ? (
                      <img
                        src={avatarUrl}
                        alt={item.clientName}
                        className="w-11 h-11 rounded-full object-cover border border-slate-200 shrink-0"
                      />
                    ) : (
                      <DefaultProfileAvatar name={item.clientName} />
                    )}
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-sm sm:text-base font-['Outfit'] truncate">
                        {item.clientName}
                      </h3>
                      <p className="text-xs text-slate-500 truncate">
                        {item.roleOrg} •{' '}
                        <span className="font-semibold text-emerald-700">{item.city}</span>
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 tabular-nums">
                    {item.systemSize}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Slide Dots */}
        {totalSlides > 1 && (
          <div className="mt-6 flex items-center justify-center gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`View customer review slide ${i + 1}`}
                aria-current={i === slideIdx ? 'true' : undefined}
                className={`h-2 rounded-full transition-colors cursor-pointer ${
                  i === slideIdx ? 'w-7 bg-emerald-700' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
