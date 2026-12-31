'use client';

import React, { useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import {
  Calculator,
  RotateCcw,
  Copy,
  Check,
  ArrowRight,
} from 'lucide-react';

type CalcSegment = 'individual' | 'society' | 'commercial';
type InputMode = 'units' | 'bill';

const fmtINR = (n: number) => '₹' + Math.round(n).toLocaleString('en-IN');

/* --------------------------------------------------------------------------
   MSEDCL FY 2026-27 SLAB TARIFF ESTIMATOR (Units <-> Bill ₹)
   -------------------------------------------------------------------------- */
function estimateMsedclBill(units: number, category: CalcSegment): number {
  const u = Math.max(0, units);
  if (category === 'commercial') {
    // MSEDCL LT-II Commercial benchmark (Fixed + Energy ~12.80 + Wheeling 1.60 + FAC 0.55 + 21% Duty)
    const fixed = u > 3000 ? 1850 : 520;
    const energyAndCharges = u * (12.8 + 1.6 + 0.55);
    const duty = (fixed + energyAndCharges) * 0.21;
    return Math.round(fixed + energyAndCharges + duty);
  }

  // MSEDCL LT-I Residential (Three-Phase / Housing Society Common Meter)
  const fixed = category === 'society' ? 445 : u > 300 ? 445 : 130;
  let energy = 0;
  let fac = 0;

  if (u > 0) {
    const s1 = Math.min(u, 100);
    energy += s1 * 3.96;
    fac += s1 * 0.25;
  }
  if (u > 100) {
    const s2 = Math.min(u - 100, 200);
    energy += s2 * 10.8;
    fac += s2 * 0.45;
  }
  if (u > 300) {
    const s3 = Math.min(u - 300, 200);
    energy += s3 * 15.03;
    fac += s3 * 0.65;
  }
  if (u > 500) {
    const s4 = u - 500;
    energy += s4 * 17.53;
    fac += s4 * 0.7;
  }

  const wheeling = u * 1.6;
  const subtotal = fixed + energy + wheeling + fac;
  const duty = subtotal * 0.16;
  return Math.round(subtotal + duty);
}

function estimateUnitsFromBill(targetBill: number, category: CalcSegment): number {
  const bill = Math.max(150, Number(targetBill) || 0);
  let low = 1;
  let high = 250000;
  for (let i = 0; i < 32; i++) {
    const mid = (low + high) / 2;
    const est = estimateMsedclBill(mid, category);
    if (est < bill) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return Math.max(1, Math.round((low + high) / 2));
}

/* --------------------------------------------------------------------------
   SUBSIDY CALCULATION FORMULAS
   -------------------------------------------------------------------------- */
function calcIndividualSubsidy(kw: number): number {
  if (kw <= 0) return 0;
  if (kw <= 2) return kw * 30000;
  if (kw < 3) return 60000 + (kw - 2) * 18000;
  return 78000;
}

function calcSocietySubsidy(kw: number): number {
  if (kw <= 0) return 0;
  return Math.min(kw, 500) * 18000;
}

export const SolarCalculator: React.FC = () => {
  const { language } = useLanguage();
  const isMr = language === 'mr';

  const [category, setCategory] = useState<CalcSegment>('individual');
  const [inputMode, setInputMode] = useState<InputMode>('units');
  const [monthlyUnits, setMonthlyUnits] = useState<number>(300);
  const [monthlyBill, setMonthlyBill] = useState<number>(4485);
  const [specGen, setSpecGen] = useState<number>(1450);
  const [factor, setFactor] = useState<number>(1.2);
  const [areaFactor, setAreaFactor] = useState<number>(90);
  const [toastMsg, setToastMsg] = useState<string>('');
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2600);
  };

  const handleSegmentChange = (cat: CalcSegment) => {
    setCategory(cat);
    if (inputMode === 'bill') {
      setMonthlyUnits(estimateUnitsFromBill(monthlyBill, cat));
    } else {
      setMonthlyBill(estimateMsedclBill(monthlyUnits, cat));
    }
  };

  const handleModeChange = (mode: InputMode) => {
    setInputMode(mode);
    if (mode === 'bill') {
      setMonthlyBill(estimateMsedclBill(monthlyUnits, category));
    }
  };

  const handleUnitsChange = (val: string | number) => {
    const units = Math.max(0, Number(val) || 0);
    setMonthlyUnits(units);
    setMonthlyBill(estimateMsedclBill(units, category));
  };

  const handleBillChange = (val: string | number) => {
    const bill = Math.max(0, Number(val) || 0);
    setMonthlyBill(bill);
    setMonthlyUnits(estimateUnitsFromBill(bill, category));
  };

  const handleReset = () => {
    setCategory('individual');
    setInputMode('units');
    setMonthlyUnits(300);
    setMonthlyBill(estimateMsedclBill(300, 'individual'));
    setSpecGen(1450);
    setFactor(1.2);
    setAreaFactor(90);
    showToast(isMr ? '३०० kWh मूळ मूल्यांवर रीसेट केले' : 'Reset to default 300 kWh baseline');
  };

  const metrics = useMemo(() => {
    const units = Math.max(0, monthlyUnits);
    const safeSpecGen = Math.max(100, specGen || 1450);
    const safeFactor = Math.max(0.1, factor || 1.2);
    const safeAreaFactor = Math.max(10, areaFactor || 90);

    const annualUnits = Math.round(units * 12);
    const exactKw = (units * 12 * safeFactor) / safeSpecGen;
    const displayKw = Number(exactKw.toFixed(2));
    const exactWatts = Math.round(exactKw * 1000);
    const annualGen = Math.round(exactKw * safeSpecGen);

    const areaSqFt = Math.round(exactKw * safeAreaFactor);
    const areaSqM = (areaSqFt * 0.092903).toFixed(1);

    // 25-Year CO2 Offset (0.7%/yr module degradation at 0.82 kg CO2/kWh)
    let cumulative25YrKwh = 0;
    for (let yr = 1; yr <= 25; yr++) {
      cumulative25YrKwh += annualGen * Math.pow(1 - 0.007, yr - 1);
    }
    const yr1Co2Tons = (annualGen * 0.82) / 1000;
    const co2MetricTons = (cumulative25YrKwh * 0.82) / 1000;

    const treesStandard = Math.round(co2MetricTons * 45);
    const treesLinearBenchmark = Math.round(co2MetricTons * (185 / 133));

    const indSub = calcIndividualSubsidy(displayKw);
    const socSub = calcSocietySubsidy(displayKw);

    const estBill = estimateMsedclBill(units, category);

    const activeLine =
      category === 'individual'
        ? `Individual Residential Subsidy (PM Surya Ghar): ${fmtINR(indSub)}`
        : category === 'society'
        ? `Housing Society Subsidy (@ ₹18,000/kW up to 500 kW): ${fmtINR(socSub)}`
        : `Commercial & Industrial Tax Benefit: 40% Accelerated Depreciation (Sec. 32 WDV)`;

    const summaryText = [
      `SwayamUrja Renewable Energy Pvt. Ltd. — Solar Sizing & Benefit Estimate`,
      `Segment: ${
        category === 'individual'
          ? 'Individual Residential'
          : category === 'society'
          ? 'Housing Society'
          : 'Commercial & Industrial'
      }`,
      `Monthly Consumption: ${Math.round(units).toLocaleString('en-IN')} kWh (${annualUnits.toLocaleString('en-IN')} kWh/yr)`,
      `Required Solar Capacity: ${displayKw.toFixed(2)} kWp (${exactWatts.toLocaleString('en-IN')} Wp DC) | Est. Annual Generation: ${annualGen.toLocaleString('en-IN')} kWh/yr`,
      `Shadow-Free Area Required: ${areaSqFt.toLocaleString('en-IN')} sq.ft. (${areaSqM} sq.m @ ${safeAreaFactor} sq.ft./kWp)`,
      `25-Year CO2 Offset: ${co2MetricTons.toFixed(1)} Metric Tons | Trees Saved: ~${treesStandard.toLocaleString('en-IN')} trees (~${treesLinearBenchmark} linear benchmark)`,
      activeLine,
      `Contact: +91 92721 00623 | crm@swayamurja.com | www.swayamurja.com`,
    ].join('\n');

    return {
      units,
      safeSpecGen,
      safeFactor,
      safeAreaFactor,
      annualUnits,
      exactKw,
      displayKw,
      exactWatts,
      annualGen,
      areaSqFt,
      areaSqM,
      cumulative25YrKwh,
      yr1Co2Tons,
      co2MetricTons,
      treesStandard,
      treesLinearBenchmark,
      indSub,
      socSub,
      estBill,
      summaryText,
    };
  }, [monthlyUnits, specGen, factor, areaFactor, category]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(metrics.summaryText);
      showToast(isMr ? 'सोलर अंदाज सारांश कॉपी झाला!' : 'Solar sizing & benefit summary copied!');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = metrics.summaryText;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(isMr ? 'सोलर अंदाज सारांश कॉपी झाला!' : 'Solar sizing & benefit summary copied!');
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleClaimSurvey = () => {
    const mappedService =
      category === 'commercial'
        ? 'Commercial & Industrial (C&I)'
        : category === 'society'
        ? 'Housing Society Solar'
        : 'Residential Rooftop Solar';
    const subsidyLabel =
      category === 'individual'
        ? fmtINR(metrics.indSub)
        : category === 'society'
        ? fmtINR(metrics.socSub)
        : '40% Accelerated Tax Depreciation';
    const billToPrefill = inputMode === 'bill' && monthlyBill > 0 ? monthlyBill : metrics.estBill;

    window.dispatchEvent(
      new CustomEvent('swayamurja:prefill-contact', {
        detail: {
          monthlyBill: `₹ ${Math.round(billToPrefill).toLocaleString('en-IN')}`,
          service: mappedService,
          notes: `Calculated Estimate: ${metrics.displayKw.toFixed(2)} kWp solar system for ${Math.round(metrics.units).toLocaleString('en-IN')} kWh/mo (~₹${Math.round(billToPrefill).toLocaleString('en-IN')}/mo). Roof area: ${metrics.areaSqFt.toLocaleString('en-IN')} sq.ft. Benefit: ${subsidyLabel}.`,
        },
      })
    );
  };

  const isInd = category === 'individual';
  const isSoc = category === 'society';
  const isCom = category === 'commercial';

  return (
    <section
      id="calculator"
      className="py-20 sm:py-24 bg-gradient-to-b from-emerald-950 via-[#0a4a32] to-emerald-950 relative overflow-hidden scroll-mt-24"
    >
      {/* Subtle Decorative Green Radial Depth */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(52,211,153,0.16),_transparent_55%),radial-gradient(ellipse_at_bottom_right,_rgba(245,158,11,0.12),_transparent_50%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Header Card with Official SwayamUrja Logo */}
        <div className="bg-white/95 backdrop-blur-sm border border-emerald-200/80 rounded-2xl p-5 sm:p-7 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0 shadow-xs p-2">
              <Image
                src="/assets/logo-emblem.webp"
                alt="SwayamUrja Renewable Energy Logo"
                width={52}
                height={52}
                priority
                loading="eager"
                className="w-full h-full object-contain"
                unoptimized
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200 text-[11px] font-bold mb-1">
                <Calculator className="w-3 h-3 text-emerald-700" />
                <span>{isMr ? 'सोलर ऊर्जा व लाभ कॅल्क्युलेटर' : 'INSTANT SIZING & BENEFIT ENGINE'}</span>
              </div>
              <h2 className="text-xl sm:text-3xl font-extrabold text-[#083825] font-['Outfit'] tracking-tight leading-tight">
                {isMr ? 'सोलर ऊर्जा व बचत कॅल्क्युलेटर' : 'Solar Energy & Benefit Calculator'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {isMr
                  ? 'अचूक सिस्टीम क्षमता, छताची जागा, कार्बन बचत आणि शासकीय अनुदान अंदाज — स्वयम्ऊर्जा रिन्यूएबल एनर्जी प्रा. लि.'
                  : 'Instant Sizing, Roof Area, Carbon Impact & Government Subsidy Estimator • SwayamUrja Renewable Energy Pvt. Ltd.'}
              </p>
            </div>
          </div>
        </div>

        {/* Two-Column Engineering Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: INPUTS CARD */}
          <div className="lg:col-span-5 xl:col-span-4 bg-white border border-emerald-200/80 rounded-2xl p-5 sm:p-6 shadow-xl space-y-5">
            {/* 1. Consumer Segment */}
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                {isMr ? '१. ग्राहक प्रकार' : '1. Consumer Segment'}
              </div>
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-1.5 bg-emerald-50/80 p-1.5 rounded-xl border border-emerald-200/70"
                role="tablist"
              >
                {[
                  { id: 'individual' as const, en: 'Individual Residential', mr: 'वैयक्तिक निवासी' },
                  { id: 'society' as const, en: 'Housing Society', mr: 'गृहनिर्माण संस्था' },
                  { id: 'commercial' as const, en: 'Commercial & Industrial', mr: 'व्यावसायिक व औद्योगिक' },
                ].map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    role="tab"
                    aria-selected={category === seg.id}
                    onClick={() => handleSegmentChange(seg.id)}
                    className={`min-h-[44px] px-2.5 py-2 rounded-lg text-xs font-bold leading-snug text-center transition-all cursor-pointer ${
                      category === seg.id
                        ? 'bg-[#0e5a3c] text-white shadow-sm'
                        : 'text-slate-700 hover:text-emerald-900 hover:bg-white/70'
                    }`}
                  >
                    {isMr ? seg.mr : seg.en}
                  </button>
                ))}
              </div>
            </div>

            {/* 2. Consumption Input Mode */}
            <div className="space-y-2">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                {isMr ? '२. वीज वापर इनपुट पद्धत' : '2. Consumption Input Mode'}
              </div>
              <div className="grid grid-cols-2 gap-1.5 bg-emerald-50/60 p-1 rounded-xl border border-emerald-200/70">
                <button
                  type="button"
                  onClick={() => handleModeChange('units')}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    inputMode === 'units'
                      ? 'bg-white text-[#083825] shadow-xs border border-emerald-300'
                      : 'text-slate-600 hover:text-emerald-900'
                  }`}
                >
                  {isMr ? 'मासिक युनिट्स (kWh)' : 'Monthly Units (kWh)'}
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange('bill')}
                  className={`min-h-[44px] px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    inputMode === 'bill'
                      ? 'bg-white text-[#083825] shadow-xs border border-emerald-300'
                      : 'text-slate-600 hover:text-emerald-900'
                  }`}
                >
                  {isMr ? 'मासिक बिल (₹)' : 'Monthly Bill (₹)'}
                </button>
              </div>
            </div>

            {/* 3. Average Monthly Consumption / Bill Input + Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold uppercase tracking-wider text-emerald-800">
                <span>
                  {inputMode === 'units'
                    ? isMr
                      ? '३. सरासरी मासिक वापर'
                      : '3. Average Monthly Consumption'
                    : isMr
                    ? '३. सरासरी मासिक वीज बिल'
                    : '3. Average Monthly Electricity Bill'}
                </span>
                <span className="text-[#083825] font-extrabold tabular-nums normal-case">
                  {metrics.annualUnits.toLocaleString('en-IN')} kWh / yr
                </span>
              </div>

              {inputMode === 'units' ? (
                <div>
                  <div className="relative flex items-center">
                    <input
                      type="number"
                      aria-label={isMr ? 'मासिक युनिट्स' : 'Average Monthly Units'}
                      value={monthlyUnits}
                      min={1}
                      max={200000}
                      step={10}
                      onChange={(e) => handleUnitsChange(e.target.value)}
                      className="w-full min-h-[46px] pl-3.5 pr-14 py-2.5 text-base font-extrabold text-[#083825] bg-emerald-50/40 border border-emerald-300 rounded-xl focus:border-emerald-600 focus:bg-white focus:outline-hidden tabular-nums"
                    />
                    <span className="absolute right-3.5 text-xs font-bold text-emerald-800 pointer-events-none">
                      kWh
                    </span>
                  </div>
                  <div className="py-2.5">
                    <input
                      type="range"
                      aria-label={isMr ? 'युनिट्स स्लायडर' : 'Monthly Units Slider'}
                      min={50}
                      max={50000}
                      step={10}
                      value={Math.min(Math.max(monthlyUnits, 50), 50000)}
                      onChange={(e) => handleUnitsChange(e.target.value)}
                      className="w-full h-2.5 bg-emerald-100 rounded-lg accent-emerald-700 cursor-pointer"
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
                    <span>50 kWh</span>
                    <span>10,000 kWh</span>
                    <span>25,000 kWh</span>
                    <span>50,000 kWh</span>
                  </div>
                </div>
              ) : (
                <div>
                  <div className="relative flex items-center">
                    <span className="absolute left-3.5 text-sm font-bold text-emerald-800 pointer-events-none">
                      ₹
                    </span>
                    <input
                      type="number"
                      aria-label={isMr ? 'मासिक वीज बिल' : 'Average Monthly Bill'}
                      value={monthlyBill}
                      min={200}
                      max={5000000}
                      step={100}
                      onChange={(e) => handleBillChange(e.target.value)}
                      className="w-full min-h-[46px] pl-8 pr-14 py-2.5 text-base font-extrabold text-[#083825] bg-emerald-50/40 border border-emerald-300 rounded-xl focus:border-emerald-600 focus:bg-white focus:outline-hidden tabular-nums"
                    />
                    <span className="absolute right-3.5 text-xs font-bold text-emerald-800 pointer-events-none">
                      / mo
                    </span>
                  </div>
                  <div className="py-2.5">
                    <input
                      type="range"
                      aria-label={isMr ? 'बिल स्लायडर' : 'Monthly Bill Slider'}
                      min={500}
                      max={750000}
                      step={250}
                      value={Math.min(Math.max(monthlyBill, 500), 750000)}
                      onChange={(e) => handleBillChange(e.target.value)}
                      className="w-full h-2.5 bg-emerald-100 rounded-lg accent-emerald-700 cursor-pointer"
                    />
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500 tabular-nums">
                    <span>₹500</span>
                    <span>₹1.5L</span>
                    <span>₹4.0L</span>
                    <span>₹7.5L</span>
                  </div>
                  <div className="mt-2.5 text-xs text-emerald-900 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
                    {isMr ? 'अंदाजित MSEDCL FY 2026-27 वापर: ' : 'Est. MSEDCL FY 2026-27 Consumption: '}
                    <strong>{Math.round(metrics.units).toLocaleString('en-IN')} kWh / {isMr ? 'महिना' : 'month'}</strong>
                  </div>
                </div>
              )}
            </div>

            {/* 4, 5, 6. Engineering & Sizing Parameters */}
            <div className="pt-4 border-t border-emerald-100 space-y-3">
              <div className="space-y-1">
                <label htmlFor="specGenInput" className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>{isMr ? '४. वार्षिक वीज निर्मिती दर' : '4. Specific Annual Generation'}</span>
                  <span className="text-[11px] font-medium text-slate-500">kWh / kWp / yr</span>
                </label>
                <input
                  id="specGenInput"
                  type="number"
                  value={specGen}
                  min={800}
                  max={2200}
                  step={10}
                  onChange={(e) => setSpecGen(e.target.value === '' ? 0 : Number(e.target.value))}
                  onBlur={() => { if (!specGen || specGen < 100) setSpecGen(1450); }}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-bold text-slate-900 bg-emerald-50/40 border border-emerald-200 rounded-lg focus:border-emerald-600 focus:bg-white focus:outline-hidden tabular-nums"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="factorInput" className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>{isMr ? '५. सायझिंग / ओव्हरसायझिंग गुणांक' : '5. Sizing / Oversizing Factor'}</span>
                  <span className="text-[11px] font-medium text-slate-500">{isMr ? 'मूळ: 1.20' : 'Default: 1.20'}</span>
                </label>
                <input
                  id="factorInput"
                  type="number"
                  value={factor}
                  min={0.8}
                  max={2.0}
                  step={0.05}
                  onChange={(e) => setFactor(e.target.value === '' ? 0 : Number(e.target.value))}
                  onBlur={() => { if (!factor || factor < 0.1) setFactor(1.2); }}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-bold text-slate-900 bg-emerald-50/40 border border-emerald-200 rounded-lg focus:border-emerald-600 focus:bg-white focus:outline-hidden tabular-nums"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="areaFactorInput" className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <span>{isMr ? '६. सावलीमुक्त छताचे क्षेत्रफळ' : '6. Shadow-Free Area Benchmark'}</span>
                  <span className="text-[11px] font-medium text-slate-500">sq.ft. / kWp</span>
                </label>
                <input
                  id="areaFactorInput"
                  type="number"
                  value={areaFactor}
                  min={50}
                  max={160}
                  step={5}
                  onChange={(e) => setAreaFactor(e.target.value === '' ? 0 : Number(e.target.value))}
                  onBlur={() => { if (!areaFactor || areaFactor < 10) setAreaFactor(90); }}
                  className="w-full min-h-[42px] px-3 py-2 text-sm font-bold text-slate-900 bg-emerald-50/40 border border-emerald-200 rounded-lg focus:border-emerald-600 focus:bg-white focus:outline-hidden tabular-nums"
                />
              </div>
            </div>

            {/* 7. Reset Button */}
            <button
              type="button"
              onClick={handleReset}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#083825] border border-emerald-200 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isMr ? 'मूळ मूल्यांवर रीसेट करा (३०० kWh)' : 'Reset to Default (300 kWh)'}</span>
            </button>
          </div>

          {/* RIGHT COLUMN: RESULTS */}
          <div className="lg:col-span-7 xl:col-span-8 space-y-5">
            {/* 4-Card KPI Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 tabular-nums">
              {/* Card 1: Required Solar Capacity (Deep Emerald Forest Card) */}
              <div className="rounded-2xl p-5 bg-gradient-to-br from-[#064e3b] via-[#0e5a3c] to-[#083825] text-white border border-emerald-500/40 shadow-lg flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-200">
                    {isMr ? 'आवश्यक सोलर क्षमता' : 'Required Solar Capacity'}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-amber-300 border border-white/20">
                    {metrics.exactWatts.toLocaleString('en-IN')} Wp DC
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] tracking-tight text-amber-400">
                  {metrics.displayKw.toFixed(2)} kWp
                </div>
                <div className="space-y-1.5 text-xs text-emerald-100">
                  <div>
                    {isMr ? 'अंदाजित वार्षिक निर्मिती: ' : 'Est. Annual Generation: '}
                    <strong className="text-white">{metrics.annualGen.toLocaleString('en-IN')} kWh/yr</strong>
                  </div>
                  <div className="inline-block font-mono text-[11px] px-2.5 py-1 rounded-md bg-black/30 text-emerald-300 border border-white/10">
                    ({Math.round(metrics.units).toLocaleString('en-IN')} × 12 × {metrics.safeFactor.toFixed(2)}) ÷{' '}
                    {metrics.safeSpecGen.toLocaleString('en-IN')} = {metrics.exactKw.toFixed(3)} kWp
                  </div>
                </div>
              </div>

              {/* Card 2: Shadow-Free Area Required */}
              <div className="rounded-2xl p-5 bg-white border border-emerald-200/80 shadow-md flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                    {isMr ? 'सावलीमुक्त जागा' : 'Shadow-Free Area Required'}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                    @ {metrics.safeAreaFactor} sq.ft./kWp
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-[#083825]">
                  {metrics.areaSqFt.toLocaleString('en-IN')} sq.ft.
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {isMr ? 'समान क्षेत्रफळ: ' : 'Equivalent to '}
                  <strong className="text-slate-900">{metrics.areaSqM} sq.m</strong>{' '}
                  {isMr ? 'दक्षिणाभिमुख सावलीमुक्त छत' : 'south-facing shadow-free roof area'}
                </div>
              </div>

              {/* Card 3: 25-Year CO2 Offset */}
              <div className="rounded-2xl p-5 bg-white border border-emerald-200/80 shadow-md flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                    {isMr ? '२५ वर्षे CO₂ उत्सर्जन कपात' : '25-Year CO₂ Offset'}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    0.82 kg CO₂/kWh
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-emerald-700">
                  {metrics.co2MetricTons.toFixed(1)} {isMr ? 'मेट्रिक टन' : 'Metric Tons'}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {isMr ? 'वर्ष-१ कपात: ' : 'Year-1 Offset: '}
                  <strong className="text-slate-900">{metrics.yr1Co2Tons.toFixed(2)} MT CO₂</strong> &bull;{' '}
                  {isMr ? '२५-वर्षीय निर्मिती: ' : '25-Yr Yield: '}
                  <strong className="text-slate-900">{Math.round(metrics.cumulative25YrKwh).toLocaleString('en-IN')} kWh</strong> (0.7%/yr deg.)
                </div>
              </div>

              {/* Card 4: No. of Trees Saved */}
              <div className="rounded-2xl p-5 bg-white border border-emerald-200/80 shadow-md flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-emerald-800">
                    {isMr ? 'वाचवलेली झाडे (२५ वर्षे)' : 'No. of Trees Saved (25 Yrs)'}
                  </span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                    {isMr ? 'पर्यावरण प्रभाव' : 'Ecological Impact'}
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold font-['Outfit'] text-[#083825]">
                  ~{metrics.treesStandard.toLocaleString('en-IN')} {isMr ? 'झाडे' : 'Trees'}
                </div>
                <div className="text-xs text-slate-600 leading-relaxed">
                  {isMr ? '४५ झाडे/मेट्रिक टन CO₂ नुसार (' : 'At 45 trees/MT CO₂ equivalent ('}
                  <strong className="text-slate-900">~{metrics.treesLinearBenchmark.toLocaleString('en-IN')} {isMr ? 'झाडे' : 'trees'}</strong>{' '}
                  {isMr ? 'रेषीय EPC मानक)' : 'linear EPC benchmark)'}
                </div>
              </div>
            </div>

            {/* Government Subsidy & Tax Depreciation Eligibility Card */}
            <div className="bg-white border border-emerald-200/80 rounded-2xl p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-extrabold text-[#083825] font-['Outfit']">
                  {isMr ? 'शासकीय अनुदान आणि कर घसारा पात्रता' : 'Government Subsidy & Tax Depreciation Eligibility'}
                </h3>
                <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200">
                  {isMr ? 'सक्रिय विभाग: ' : 'Active Segment: '}
                  {isInd
                    ? isMr
                      ? 'वैयक्तिक निवासी'
                      : 'Individual Residential'
                    : isSoc
                    ? isMr
                      ? 'गृहनिर्माण संस्था'
                      : 'Housing Society'
                    : isMr
                    ? 'व्यावसायिक व औद्योगिक'
                    : 'Commercial & Industrial'}
                </span>
              </div>

              {/* Dynamic Segment Spotlight */}
              <div
                className={`rounded-xl p-4 sm:p-5 border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                  isCom
                    ? 'bg-amber-50/90 border-amber-300 text-amber-950'
                    : 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
                }`}
              >
                <div className="space-y-1">
                  <h4 className="text-sm sm:text-base font-extrabold font-['Outfit']">
                    {isInd
                      ? isMr
                        ? 'पीएम सूर्य घर केंद्रीय अनुदान (वैयक्तिक)'
                        : 'PM Surya Ghar Central Financial Assistance (Individual)'
                      : isSoc
                      ? isMr
                        ? 'गृहनिर्माण संस्था रूफटॉप सोलर अनुदान (₹१८,०००/kW)'
                        : 'Housing Society Rooftop Solar Subsidy (@ ₹18,000/kW)'
                      : isMr
                      ? 'अ‍ॅक्सिलरेटेड टॅक्स डेप्रिसिएशन लाभ (कलम ३२)'
                      : 'Accelerated Tax Depreciation Benefit (Section 32)'}
                  </h4>
                  <p className="text-xs opacity-90 leading-relaxed">
                    {isInd
                      ? metrics.displayKw >= 3
                        ? isMr
                          ? '३.०० kW किंवा अधिक क्षमतेच्या निवासी सोलर प्रकल्पासाठी कमाल ₹७८,००० थेट अनुदान लागू'
                          : 'Maximum fixed CFA subsidy unlocked for rooftop solar plants ≥ 3.00 kW (DCR modules)'
                        : isMr
                        ? 'पहिल्या २ kW साठी ₹३०,०००/kW + ३ऱ्या kW साठी ₹१८,०००/kW (कमाल ₹७८,०००)'
                        : '₹30,000/kW for first 2 kW + ₹18,000/kW for 3rd kW (capped at ₹78,000 above 3 kW)'
                      : isSoc
                      ? metrics.displayKw > 500
                        ? isMr
                          ? 'कमाल ५०० kW अनुदान मर्यादा लागू (₹९०,००,००० / ₹९० लाख कमाल)'
                          : 'Maximum 500 kW subsidy ceiling applied (₹90,00,000 / ₹90.00 Lakhs cap)'
                        : isMr
                        ? `₹१८,०००/kW × ${metrics.displayKw.toFixed(2)} kWp (कमाल ५०० kW / ₹९० लाखांपर्यंत)`
                        : `Calculated at ₹18,000/kW × ${metrics.displayKw.toFixed(2)} kWp (capped at 500 kW / ₹90.00 Lakhs)`
                      : isMr
                      ? 'निवासी अनुदान लागू नाही; आयकर कलम ३२ अंतर्गत ४०% अ‍ॅक्सिलरेटेड डेप्रिसिएशन कर लाभ पात्र'
                      : 'Not eligible for residential CFA subsidy; qualifies for 40% Accelerated Depreciation (WDV method)'}
                  </p>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-['Outfit'] shrink-0 tabular-nums">
                  {isInd
                    ? fmtINR(metrics.indSub)
                    : isSoc
                    ? fmtINR(metrics.socSub)
                    : isMr
                    ? '४०% कर घसारा लाभ'
                    : '40% Tax Depreciation'}
                </div>
              </div>

              {/* Complete 3-Tier Reference Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 tabular-nums">
                <div
                  className={`rounded-xl p-4 border transition-colors ${
                    isInd ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-500/30' : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-slate-800">
                      {isMr ? 'वैयक्तिक निवासी' : 'Individual Residential'}
                    </span>
                    {isInd && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-700 text-white">
                        {isMr ? 'निवडलेले' : 'Selected'}
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-extrabold text-[#083825] font-['Outfit'] mb-1.5">
                    {fmtINR(metrics.indSub)}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {isMr ? (
                      <>
                        <strong>पीएम सूर्य घर योजना</strong> — पहिल्या २ kW साठी ₹३०,०००/kW + ३ऱ्या kW साठी ₹१८,०००/kW, ३ kW वरील कमाल मर्यादा <strong>₹७८,०००</strong>.
                      </>
                    ) : (
                      <>
                        <strong>PM Surya Ghar: Muft Bijli Yojana</strong> — ₹30,000/kW (first 2 kW) + ₹18,000/kW (3rd kW), fixed cap of <strong>₹78,000</strong> above 3 kW.
                      </>
                    )}
                  </p>
                </div>

                <div
                  className={`rounded-xl p-4 border transition-colors ${
                    isSoc ? 'border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-500/30' : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-slate-800">
                      {isMr ? 'गृहनिर्माण संस्था' : 'Housing Societies'}
                    </span>
                    {isSoc && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-700 text-white">
                        {isMr ? 'निवडलेले' : 'Selected'}
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-extrabold text-[#083825] font-['Outfit'] mb-1.5">
                    {fmtINR(metrics.socSub)}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {isMr ? (
                      <>
                        <strong>₹१८,००० / kW (५०० kW पर्यंत)</strong> — कॉमन एरिया व EV चार्जिंगसाठी कमाल <strong>₹९०,००,०००</strong> (₹९० लाख) अनुदान.
                      </>
                    ) : (
                      <>
                        <strong>₹18,000 / kW up to 500 kW</strong> — Common area / EV charging solar capped at <strong>₹90,00,000</strong> (₹90.00 Lakhs max).
                      </>
                    )}
                  </p>
                </div>

                <div
                  className={`rounded-xl p-4 border transition-colors ${
                    isCom ? 'border-amber-500 bg-amber-50/50 ring-1 ring-amber-500/30' : 'border-slate-200 bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-xs font-bold text-slate-800">
                      {isMr ? 'व्यावसायिक व औद्योगिक' : 'Commercial & Industrial'}
                    </span>
                    {isCom && (
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-600 text-white">
                        {isMr ? 'निवडलेले' : 'Selected'}
                      </span>
                    )}
                  </div>
                  <div className="text-xl font-extrabold text-amber-700 font-['Outfit'] mb-1.5">
                    {isMr ? '४०% कर घसारा लाभ' : '40% Tax Depreciation'}
                  </div>
                  <p className="text-[11px] text-slate-600 leading-relaxed">
                    {isMr ? (
                      <>
                        <strong>अ‍ॅक्सिलरेटेड डेप्रिसिएशन (कलम ३२)</strong> — थेट अनुदान नाही; आयकर WDV अंतर्गत <strong>४०% कर घसारा</strong> लाभ पात्र.
                      </>
                    ) : (
                      <>
                        <strong>Accelerated Depreciation (Sec. 32)</strong> — No direct CFA subsidy; eligible for <strong>40% Accelerated Depreciation</strong> (Income Tax WDV).
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Bar: Claim Free Site Survey + Copy Summary (Download PDF removed per client request) */}
            <div className="bg-white border border-emerald-200/80 rounded-2xl p-4 sm:p-5 shadow-md flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3">
              <a
                href="#contact"
                onClick={handleClaimSurvey}
                className="min-h-[46px] px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-sm transition-colors flex-1 sm:flex-initial"
              >
                <span>{isMr ? 'मोफत साईट सर्वेक्षण व सबसिडी मिळवा' : 'Claim Free Site Survey & Subsidy'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleCopySummary}
                className="min-h-[46px] px-5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#083825] border border-emerald-200 font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {toastMsg ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                <span>{isMr ? 'सारांश कॉपी करा' : 'Copy Summary'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Non-blocking Toast Notification */}
      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#083825] text-white px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold shadow-xl border border-emerald-400/30"
        >
          {toastMsg}
        </div>
      )}
    </section>
  );
};
