'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { ArrowRight } from 'lucide-react';
import { DEFAULT_VIDEO_SECTION } from '@/lib/types';

export const VideoHero: React.FC = () => {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';

  const videoConfig = content?.videoSection || DEFAULT_VIDEO_SECTION;

  if (videoConfig.enabled === false) {
    return null;
  }

  return (
    <section className="relative w-full bg-slate-950 border-b border-slate-900" id="video-showcase">
      <div className="relative w-full bg-slate-950">
        {/* 100% Natural Uncropped Video (1920x816 exact aspect ratio -> zero CLS, 100% unobstructed on mobile) */}
        <div className="relative w-full aspect-[1920/816] overflow-hidden bg-slate-950">
          <video
            src={videoConfig.videoUrl || '/uploads/video/13mw-solar-plant.mp4'}
            poster="/uploads/video/13mw-solar-plant-poster.webp"
            width={1920}
            height={816}
            preload="metadata"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover block"
          />

          {/* Bottom readability scrim ONLY on md+ desktop where text overlays the video */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent pointer-events-none" />
        </div>

        {/* Conditional responsive layout:
            - Mobile (< md): static dark-slate panel cleanly BELOW the video (zero overlap, 100% visible video)
            - Desktop (md+): absolute bottom-left overlay directly ON the video */}
        <div className="bg-slate-950 px-5 py-6 sm:px-8 sm:py-7 md:bg-transparent md:absolute md:inset-0 md:z-20 md:flex md:flex-col md:justify-end md:p-12">
          <div className="w-full max-w-7xl mx-auto">
            <div className="max-w-xl space-y-2.5">
              {/* Line 1: Headline */}
              <h1 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-white tracking-tight leading-snug md:drop-shadow-md">
                {isMr ? videoConfig.titleMr : videoConfig.titleEn}
              </h1>

              {/* Line 2: High-Contrast Subtitle */}
              <p className="text-xs sm:text-sm text-slate-100 leading-relaxed font-medium md:drop-shadow-sm">
                {isMr ? videoConfig.subtitleMr : videoConfig.subtitleEn}
              </p>

              {/* Touch-Friendly Call-to-Action Buttons (>=44px height) */}
              <div className="flex items-center gap-3 pt-2 flex-wrap">
                <a
                  href="#services"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 shadow-md shadow-black/40 transition-colors"
                >
                  <span>{isMr ? 'आमचे प्रकल्प व सेवा' : 'Explore Solar EPC'}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href="#contact"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white md:backdrop-blur-md border border-white/25 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>{isMr ? 'मोफत साईट सर्वेक्षण' : 'Request Site Survey'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
