'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { useContent } from '@/context/ContentContext';
import { DEFAULT_CONSULTATION_POPUP } from '@/lib/cms-extended-defaults';
import { X, CheckCircle2, ShieldCheck, PhoneCall, Loader2 } from 'lucide-react';

const BILL_RANGES = [
  { value: 'Less than ₹1,500', labelEn: 'Less than ₹1,500 / month', labelMr: '₹१,५०० पेक्षा कमी / महिना' },
  { value: '₹1,500 – ₹3,000', labelEn: '₹1,500 – ₹3,000 / month', labelMr: '₹१,५०० – ₹३,००० / महिना' },
  { value: '₹3,000 – ₹6,000', labelEn: '₹3,000 – ₹6,000 / month', labelMr: '₹३,००० – ₹६,००० / महिना' },
  { value: '₹6,000 – ₹15,000', labelEn: '₹6,000 – ₹15,000 / month', labelMr: '₹६,००० – ₹१५,००० / महिना' },
  { value: 'Above ₹15,000 (Commercial / Society)', labelEn: 'Above ₹15,000 (Commercial / Society)', labelMr: '₹१५,००० पेक्षा जास्त (व्यावसायिक / सोसायटी)' },
];

export const ConsultationPopup: React.FC = () => {
  const { language } = useLanguage();
  const { content } = useContent();
  const isMr = language === 'mr';

  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [phone, setPhone] = useState('');
  const [monthlyBill, setMonthlyBill] = useState('');
  const [dpdpConsent, setDpdpConsent] = useState(false);
  const [websiteHp, setWebsiteHp] = useState(''); // anti-bot honeypot
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const popupCfg = content?.consultationPopup || DEFAULT_CONSULTATION_POPUP;

  // Show once per homepage load after configured delay (default 30 seconds)
  useEffect(() => {
    if (popupCfg.enabled === false) return;
    const ms = Math.max(3, Number(popupCfg.delaySeconds) || 30) * 1000;
    const timer = setTimeout(() => {
      setOpen(true);
    }, ms);
    return () => clearTimeout(timer);
  }, [popupCfg.enabled, popupCfg.delaySeconds]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!open) return null;

  const whatsappDigits =
    (content?.companyContact?.whatsapp || content?.companyContact?.phone || '919272100623').replace(/[^0-9]/g, '') ||
    '919272100623';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const rawDigits = phone.replace(/[^0-9]/g, '');
    const cleanPhone =
      rawDigits.length === 12 && rawDigits.startsWith('91')
        ? rawDigits.slice(2)
        : rawDigits.length === 11 && rawDigits.startsWith('0')
        ? rawDigits.slice(1)
        : rawDigits;
    if (name.trim().length < 2) {
      setErrorMsg(isMr ? 'कृपया पूर्ण नाव प्रविष्ट करा.' : 'Please enter your full name.');
      return;
    }
    if (!/^[1-9][0-9]{5}$/.test(pinCode.trim())) {
      setErrorMsg(isMr ? 'कृपया वैध ६-अंकी पिन कोड प्रविष्ट करा.' : 'Please enter a valid 6-digit PIN code.');
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMsg(isMr ? 'कृपया वैध १०-अंकी भारतीय व्हॉट्सअ‍ॅप नंबर प्रविष्ट करा.' : 'Please enter a valid 10-digit Indian WhatsApp number.');
      return;
    }
    if (!monthlyBill) {
      setErrorMsg(isMr ? 'कृपया मासिक वीज बिल निवडा.' : 'Please select your monthly electricity bill.');
      return;
    }
    if (!dpdpConsent) {
      setErrorMsg(isMr ? 'कृपया गोपनीयता धोरणास संमती द्या.' : 'Please accept the Privacy Policy consent to proceed.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: cleanPhone,
          city: `PIN ${pinCode.trim()}`,
          service: 'Free Solar Consultation (Homepage Popup)',
          monthlyBill,
          dpdpConsent: true,
          privacyPolicyVersion: 'DPDP-2023-v1.0',
          notes: `30s Consultation Popup Lead | PIN: ${pinCode.trim()} | Monthly Bill: ${monthlyBill}`,
          website: websiteHp,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        // Fallback for static GitHub Pages demo where /api/leads is unavailable
        const msg = encodeURIComponent(
          `Hello SwayamUrja Team, I would like a Free Solar Consultation.\nName: ${name.trim()}\nPIN Code: ${pinCode.trim()}\nWhatsApp: ${cleanPhone}\nMonthly Bill: ${monthlyBill}`
        );
        window.open(`https://wa.me/${whatsappDigits}?text=${msg}`, '_blank', 'noopener,noreferrer');
        setSubmitted(true);
      }
    } catch {
      const msg = encodeURIComponent(
        `Hello SwayamUrja Team, I would like a Free Solar Consultation.\nName: ${name.trim()}\nPIN Code: ${pinCode.trim()}\nWhatsApp: ${cleanPhone}\nMonthly Bill: ${monthlyBill}`
      );
      window.open(`https://wa.me/${whatsappDigits}?text=${msg}`, '_blank', 'noopener,noreferrer');
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-slate-200 grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button (>=44px tap target) */}
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label={isMr ? 'बंद करा' : 'Close consultation popup'}
          className="absolute top-3 right-3 z-20 w-11 h-11 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 hover:text-slate-900 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Visual Column */}
        <div className="hidden md:flex md:col-span-5 relative bg-slate-900 text-white flex-col justify-between p-6">
          <Image
            src="/uploads/projects/24k-kolte-patil-pune-60kw.jpg"
            alt="SwayamUrja Rooftop Solar Installation"
            fill
            className="object-cover object-center opacity-55"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-900/40 pointer-events-none" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>ISO 9001:2015 · MNRE Empaneled</span>
            </span>
          </div>

          <div className="relative z-10 space-y-2.5">
            <div className="text-xs font-semibold text-amber-300">
              {isMr ? '॥ स्वयम्ऊर्जा – शाश्वत ऊर्जा ॥' : 'SwayamUrja Renewable Energy'}
            </div>
            <p className="text-lg font-bold leading-snug font-['Outfit']">
              {isMr
                ? 'घर, सोसायटी व व्यवसायासाठी मोफत साईट सर्वेक्षण व अचूक बचत अहवाल'
                : 'Free Site Survey & Custom Savings Plan for Homes, Societies & Businesses'}
            </p>
            <div className="flex flex-wrap gap-2 pt-1 text-[11px] text-slate-200 tabular-nums">
              <span className="px-2 py-0.5 rounded bg-white/10 border border-white/15">
                {isMr ? '६१०+ समाधानी ग्राहक' : '610+ Happy Customers'}
              </span>
              <span className="px-2 py-0.5 rounded bg-white/10 border border-white/15">
                {isMr ? '२५+ वर्षे अनुभव' : '25+ Yrs Leadership'}
              </span>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 p-6 sm:p-8">
          {submitted ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 font-['Outfit']">
                {isMr ? 'विनंती यशस्वीरित्या नोंदवली गेली!' : 'Free Consultation Booked!'}
              </h3>
              <p className="text-sm text-slate-600 max-w-sm mx-auto leading-relaxed">
                {isMr
                  ? 'धन्यवाद! आमचे सौर अभियांत्रिकी तज्ज्ञ लवकरच तुमच्याशी संपर्क साधून मोफत साईट सर्वेक्षण व अनुदानाची माहिती देतील.'
                  : 'Thank you! Our solar engineering specialist will reach out shortly with your custom savings estimate and subsidy guidance.'}
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {isMr ? 'वेबसाईट पाहणे सुरू ठेवा' : 'Continue Exploring'}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="pr-12 space-y-1">
                <h2
                  id="consultation-popup-title"
                  className="text-xl sm:text-2xl font-bold text-slate-900 font-['Outfit'] leading-tight"
                >
                  {isMr ? popupCfg.titleMr : popupCfg.titleEn}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600">
                  {isMr ? popupCfg.subtitleMr : popupCfg.subtitleEn}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                {/* Hidden anti-bot honeypot */}
                <div aria-hidden="true" className="hidden">
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={websiteHp}
                    onChange={(e) => setWebsiteHp(e.target.value)}
                  />
                </div>

                <div>
                  <label htmlFor="popup-name" className="sr-only">
                    {isMr ? 'पूर्ण नाव' : 'Full Name'}
                  </label>
                  <input
                    id="popup-name"
                    type="text"
                    required
                    placeholder={isMr ? 'पूर्ण नाव *' : 'Full Name *'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="popup-pin" className="sr-only">
                      {isMr ? 'पिन कोड' : 'PIN Code'}
                    </label>
                    <input
                      id="popup-pin"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      required
                      placeholder={isMr ? 'पिन कोड *' : 'PIN Code *'}
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/[^0-9]/g, ''))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-600 tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="popup-phone" className="sr-only">
                      {isMr ? 'व्हॉट्सअ‍ॅप नंबर' : 'WhatsApp Number'}
                    </label>
                    <input
                      id="popup-phone"
                      type="tel"
                      inputMode="tel"
                      maxLength={12}
                      required
                      placeholder={isMr ? 'व्हॉट्सअ‍ॅप नंबर *' : 'WhatsApp Number *'}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^0-9+]/g, ''))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-hidden focus:border-emerald-600 tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="popup-bill" className="sr-only">
                    {isMr ? 'मासिक वीज बिल' : 'Monthly Electricity Bill'}
                  </label>
                  <select
                    id="popup-bill"
                    required
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 bg-white focus:outline-hidden focus:border-emerald-600"
                  >
                    <option value="">
                      {isMr ? 'मासिक वीज बिल निवडा *' : 'Monthly Electricity Bill *'}
                    </option>
                    {BILL_RANGES.map((b) => (
                      <option key={b.value} value={b.value}>
                        {isMr ? b.labelMr : b.labelEn}
                      </option>
                    ))}
                  </select>
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 hover:bg-emerald-800 text-white font-semibold text-sm transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <PhoneCall className="w-4 h-4 text-amber-400" />
                  )}
                  <span>
                    {submitting
                      ? isMr
                        ? 'पाठवत आहे...'
                        : 'Submitting...'
                      : isMr
                      ? 'मोफत सल्ला बुक करा'
                      : 'Book a FREE Consultation'}
                  </span>
                </button>

                <label className="flex items-start gap-2 text-[11px] text-slate-600 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={dpdpConsent}
                    onChange={(e) => setDpdpConsent(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-emerald-700 focus:ring-emerald-600"
                  />
                  <span>
                    {isMr ? (
                      <>
                        मी{' '}
                        <Link href="/privacy-policy" className="underline hover:text-emerald-700 font-medium">
                          गोपनीयता धोरणास (DPDP Act 2023)
                        </Link>{' '}
                        सहमती देतो/देते.
                      </>
                    ) : (
                      <>
                        I consent to SwayamUrja contacting me per the{' '}
                        <Link href="/privacy-policy" className="underline hover:text-emerald-700 font-medium">
                          Privacy Policy (DPDP Act 2023)
                        </Link>
                        .
                      </>
                    )}
                  </span>
                </label>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
