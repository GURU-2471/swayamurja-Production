'use client';

import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { CMSGalleryCategory, CMSGalleryItem } from '@/lib/types';
import { DEFAULT_GALLERY_ITEMS, GALLERY_CATEGORIES } from '@/lib/gallery-defaults';
import {
  Camera,
  MapPin,
  Calendar,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Sparkles,
  Image as ImageIcon,
} from 'lucide-react';

export default function GalleryPage() {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';

  const [activeCategory, setActiveCategory] = useState<'all' | CMSGalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const allItems: CMSGalleryItem[] = useMemo(() => {
    const source =
      content?.gallery && content.gallery.length > 0 ? content.gallery : DEFAULT_GALLERY_ITEMS;
    return source.filter((item) => item.visible !== false);
  }, [content?.gallery]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return allItems;
    return allItems.filter((item) => item.category === activeCategory);
  }, [allItems, activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allItems.length };
    for (const item of allItems) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    }
    return counts;
  }, [allItems]);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev - 1 + filteredItems.length) % filteredItems.length;
    });
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredItems.length === 0) return null;
      return (prev + 1) % filteredItems.length;
    });
  }, [filteredItems.length]);

  // Keyboard navigation & body scroll lock for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const getCategoryLabel = (cat: CMSGalleryCategory) => {
    const found = GALLERY_CATEGORIES.find((c) => c.id === cat);
    if (!found) return cat;
    return isMr ? found.labelMr : found.labelEn;
  };

  return (
    <main className="min-h-screen bg-[#f8faf9] text-slate-900">
      <Navbar />

      {/* ── Executive Dark-Emerald Hero Header ── */}
      <section className="relative bg-slate-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(16,185,129,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom_left,_rgba(245,158,11,0.12),_transparent_50%)] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-20">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              <Camera className="w-3.5 h-3.5" />
              <span>{isMr ? 'स्वयम्ऊर्जा फोटो गॅलरी' : 'SWAYAMURJA PHOTO GALLERY'}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-['Outfit'] leading-tight">
              {isMr
                ? 'स्वच्छ ऊर्जेचा प्रवास — प्रत्यक्ष प्रकल्प, पुरस्कार आणि आमची टीम'
                : 'Clean Energy in Action — Projects, Milestones & Our Team'}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl">
              {isMr
                ? 'महाराष्ट्र आणि भारतातील ६१०+ पूर्ण झालेले सोलर प्रकल्प, युटिलिटी पार्क, ड्रोन व BESS अभियांत्रिकी, राष्ट्रीय पुरस्कार आणि स्वयम्ऊर्जा-मित्र टीमची झलक.'
                : 'Explore commissioned rooftop and utility-scale solar plants, BESS & Drone-GIS engineering, national awards, and our 70+ SwayamUrja-MITRA specialists.'}
            </p>
          </div>

          {/* Quick Stats Strip */}
          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl">
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400 font-['Outfit']">
                {allItems.length}
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                {isMr ? 'निवडक छायाचित्रे' : 'Curated Photos'}
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-['Outfit']">
                610+
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                {isMr ? 'पूर्ण झालेले प्रकल्प' : 'Completed Projects'}
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-['Outfit']">
                1,750+ MW
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                {isMr ? 'पवन व सौर सल्लागार' : 'Wind & Solar Advisory'}
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl px-4 py-3">
              <p className="text-xl sm:text-2xl font-extrabold text-amber-400 font-['Outfit']">
                70+
              </p>
              <p className="text-xs text-slate-300 mt-0.5">
                {isMr ? 'स्वयम्ऊर्जा-मित्र टीम' : 'SwayamUrja-MITRA'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filter Bar & Photo Grid ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-8">
        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label={isMr ? 'गॅलरी श्रेण्या' : 'Gallery categories'}
          className="flex flex-wrap items-center gap-2.5"
        >
          {GALLERY_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat.id] || 0;
            if (cat.id !== 'all' && count === 0) return null;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer border ${
                  isActive
                    ? 'bg-emerald-800 text-white border-emerald-800 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-emerald-300 hover:text-emerald-800'
                }`}
              >
                <span>{isMr ? cat.labelMr : cat.labelEn}</span>
                <span
                  className={`text-[11px] px-2 py-0.5 rounded-full font-extrabold ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
            <ImageIcon className="w-10 h-10 text-slate-300 mx-auto" />
            <p className="text-slate-600 font-semibold">
              {isMr
                ? 'या श्रेणीमध्ये सध्या कोणतेही फोटो उपलब्ध नाहीत.'
                : 'No photos are currently available in this category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => {
              const title = isMr ? item.titleMr || item.titleEn : item.titleEn;
              const caption = isMr ? item.captionMr || item.captionEn : item.captionEn;
              const location = isMr ? item.locationMr || item.locationEn : item.locationEn;
              const isContain = item.fitMode === 'contain';

              return (
                <article
                  key={item.id}
                  className="group bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:border-emerald-300/80 transition-all duration-300 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`${isMr ? 'मोठा फोटो पहा' : 'View full image'}: ${title}`}
                    className={`relative w-full aspect-[16/10] overflow-hidden cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                      isContain ? 'bg-white p-3 border-b border-slate-100' : 'bg-slate-900'
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={title}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-500 ${
                        isContain
                          ? 'object-contain group-hover:scale-[1.03]'
                          : 'object-cover group-hover:scale-105'
                      }`}
                    />

                    {/* Top Category Pill */}
                    <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-slate-950/75 text-white backdrop-blur-sm">
                      {getCategoryLabel(item.category)}
                    </span>

                    {/* Hover Zoom Affordance */}
                    <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-slate-950/70 text-white flex items-center justify-center opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                    <div className="space-y-1.5">
                      <h2 className="text-base font-extrabold text-slate-900 font-['Outfit'] leading-snug group-hover:text-emerald-800 transition-colors">
                        {title}
                      </h2>
                      {caption && (
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-2">
                          {caption}
                        </p>
                      )}
                    </div>

                    {(location || item.dateLabel) && (
                      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 font-medium">
                        {location && (
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{location}</span>
                          </span>
                        )}
                        {item.dateLabel && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold text-[11px]">
                            <Calendar className="w-3 h-3" />
                            <span>{item.dateLabel}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="mt-12 bg-gradient-to-r from-emerald-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-emerald-800/40 shadow-lg">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isMr ? 'तुमचा प्रकल्प पुढचा असू शकतो' : 'READY FOR CLEAN ENERGY?'}</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold font-['Outfit']">
              {isMr
                ? 'तुमच्या घर, सोसायटी किंवा उद्योगासाठी मोफत साईट सर्वेक्षण बुक करा'
                : 'Schedule a Free Solar Site Survey for Your Home, Society or Factory'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              {isMr
                ? 'PM सूर्य घर अनुदान (₹७८,००० पर्यंत), हौसिंग सोसायटी ₹१८,०००/kW अनुदान आणि C&I टर्नकी सोलर EPC.'
                : 'PM Surya Ghar subsidy (up to ₹78,000), Housing Society ₹18,000/kW subsidy & turnkey C&I solar EPC.'}
            </p>
          </div>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm transition-colors shrink-0 shadow-md"
          >
            <span>{isMr ? 'मोफत सल्ला घ्या' : 'Request Free Site Survey'}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Accessible Fullscreen Lightbox Modal ── */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isMr ? activeLightboxItem.titleMr || activeLightboxItem.titleEn : activeLightboxItem.titleEn}
          className="fixed inset-0 z-[100] bg-slate-950/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
          onClick={closeLightbox}
        >
          {/* Top Bar */}
          <div
            className="max-w-6xl w-full mx-auto flex items-center justify-between gap-4 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold">
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
                {getCategoryLabel(activeLightboxItem.category)}
              </span>
            </div>

            <button
              type="button"
              onClick={closeLightbox}
              aria-label={isMr ? 'बंद करा' : 'Close gallery lightbox'}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Center Image + Prev/Next */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label={isMr ? 'मागील फोटो' : 'Previous photo'}
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-slate-900/80 hover:bg-emerald-700 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="px-12 sm:px-16 max-h-full flex items-center justify-center">
              <img
                src={activeLightboxItem.image}
                alt={isMr ? activeLightboxItem.titleMr || activeLightboxItem.titleEn : activeLightboxItem.titleEn}
                className={`max-h-[68vh] sm:max-h-[74vh] max-w-full w-auto object-contain rounded-xl shadow-2xl ${
                  activeLightboxItem.fitMode === 'contain' ? 'bg-white p-3' : ''
                }`}
              />
            </div>

            {filteredItems.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label={isMr ? 'पुढील फोटो' : 'Next photo'}
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-slate-900/80 hover:bg-emerald-700 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer shadow-lg"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Bottom Caption Bar */}
          <div
            className="max-w-4xl w-full mx-auto bg-white/10 border border-white/15 rounded-2xl px-4 sm:px-6 py-3.5 text-white backdrop-blur-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
              <h3 className="text-sm sm:text-base font-extrabold font-['Outfit']">
                {isMr
                  ? activeLightboxItem.titleMr || activeLightboxItem.titleEn
                  : activeLightboxItem.titleEn}
              </h3>
              {(activeLightboxItem.locationEn || activeLightboxItem.dateLabel) && (
                <div className="flex items-center gap-3 text-xs text-emerald-300 font-semibold shrink-0">
                  {(activeLightboxItem.locationMr || activeLightboxItem.locationEn) && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>
                        {isMr
                          ? activeLightboxItem.locationMr || activeLightboxItem.locationEn
                          : activeLightboxItem.locationEn}
                      </span>
                    </span>
                  )}
                  {activeLightboxItem.dateLabel && (
                    <span className="px-2 py-0.5 rounded-full bg-white/10 text-amber-300">
                      {activeLightboxItem.dateLabel}
                    </span>
                  )}
                </div>
              )}
            </div>
            {(activeLightboxItem.captionEn || activeLightboxItem.captionMr) && (
              <p className="text-xs sm:text-sm text-slate-200 mt-1 leading-relaxed">
                {isMr
                  ? activeLightboxItem.captionMr || activeLightboxItem.captionEn
                  : activeLightboxItem.captionEn}
              </p>
            )}
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
