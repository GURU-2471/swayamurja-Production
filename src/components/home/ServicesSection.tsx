'use client';

import React from 'react';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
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

interface ServiceItem {
  id: string;
  enabled: boolean;
  icon: React.ComponentType<{ className?: string }>;
  titleEn: string;
  titleMr: string;
  descEn: string;
  descMr: string;
  highlightEn: string;
  highlightMr: string;
  bgImage: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: 'residential',
    enabled: true,
    icon: Home,
    titleEn: 'Residential Rooftop Solar',
    titleMr: 'घरगुती रूफटॉप सोलर',
    descEn:
      'On-grid rooftop solar for homes and housing societies with PM Surya Ghar subsidy, MSEDCL net-metering, and complete turnkey execution.',
    descMr:
      'घरे व गृहनिर्माण संस्थांसाठी ऑन-ग्रिड सोलर. PM सूर्य घर सबसिडी व MSEDCL नेट-मीटरिंग मदतीसह संपूर्ण टर्नकी उभारणी.',
    highlightEn: 'Up to ₹78,000 Subsidy',
    highlightMr: '₹७८,००० पर्यंत अनुदान',
    bgImage: '/uploads/projects/24k-kolte-patil-pune-60kw.jpg',
  },
  {
    id: 'ci',
    enabled: true,
    icon: Factory,
    titleEn: 'Commercial & Industrial (C&I)',
    titleMr: 'व्यावसायिक व औद्योगिक (C&I)',
    descEn:
      'High-yield C&I solar across RCC, GI Conical Truss, Curved & Saw-Tooth roofs for factories, hotels, schools, and MIDC units.',
    descMr:
      'कारखाने, हॉटेल्स, शाळा व MIDC युनिट्ससाठी RCC, GI व सर्व प्रकारच्या छतांवर उच्च-कार्यक्षम सोलर प्रकल्प.',
    highlightEn: '40% Tax Depreciation',
    highlightMr: '४०% कर घसारा लाभ',
    bgImage: '/uploads/projects/prd-foods-industrial-sunset.webp',
  },
  {
    id: 'ground-mounted',
    enabled: true,
    icon: Zap,
    titleEn: 'Ground-Mounted Solar Parks',
    titleMr: 'जमिनीवरील सोलर पार्क',
    descEn:
      'Concept-to-commissioning utility-scale and MSKVY ground-mounted solar parks including land, statutory approvals, civil & HT/LT infrastructure.',
    descMr:
      'जमीन संपादन, शासकीय परवानग्या, सिव्हिल व HT/LT पायाभूत सुविधांसह संकल्पनेपासून कार्यान्वित करण्यापर्यंत ग्राउंड-माउंटेड सोलर पार्क.',
    highlightEn: 'Turnkey Utility EPC',
    highlightMr: 'टर्नकी युटिलिटी EPC',
    bgImage: '/uploads/video/13mw-solar-plant-poster.webp',
  },
  {
    id: 'hybrid',
    enabled: true,
    icon: Wind,
    titleEn: 'Solar-Wind Hybrid & Advisory',
    titleMr: 'सोलर-विंड हायब्रिड व सल्लागार',
    descEn:
      'Combined solar + wind hybrid systems, repowering, Green Open Access advisory, and bankable Detailed Project Reports (DPRs).',
    descMr:
      'सोलर + पवन हायब्रिड प्रकल्प, रिपॉवरिंग, ग्रीन ओपन अ‍ॅक्सेस सल्लागार आणि बँकेबल सविस्तर प्रकल्प अहवाल (DPR).',
    highlightEn: '1,750+ MW Advisory',
    highlightMr: '१,७५०+ MW सल्लागार',
    bgImage: '/uploads/projects/krishna-vishwa-vidyapeeth-1000kw.jpg',
  },
  {
    id: 'bess',
    enabled: true,
    icon: BatteryCharging,
    titleEn: 'Battery Energy Storage (BESS)',
    titleMr: 'बॅटरी एनर्जी स्टोरेज (BESS)',
    descEn:
      'Grid-scale and C&I Lithium-ion BESS for peak shaving, grid stability, and backup power — 60+ MWh executed & 300 MWh PMC expertise.',
    descMr:
      'पीक शेव्हिंग, ग्रीड स्थैर्य आणि अखंड बॅकअपसाठी लिथियम-आयन BESS प्रणाली — ६०+ MWh पूर्ण व ३०० MWh PMC अनुभव.',
    highlightEn: '60+ MWh Executed',
    highlightMr: '६०+ MWh कार्यान्वित',
    bgImage: '/uploads/projects/elpro-school-hinjewadi.webp',
  },
  {
    id: 'om',
    enabled: true,
    icon: Wrench,
    titleEn: 'O&M & Asset Management',
    titleMr: 'O&M व प्रकल्प देखभाल',
    descEn:
      'Cloud SCADA telemetry, preventive maintenance, robotic/manual cleaning schedules, and guaranteed uptime across 65+ MW active portfolio.',
    descMr:
      'क्लाउड SCADA मॉनिटरिंग, नियमित देखभाल व स्वच्छता वेळापत्रक — ६५+ मेगावॅट सक्रिय O&M पोर्टफोलिओ.',
    highlightEn: '65+ MW Active O&M',
    highlightMr: '६५+ MW सक्रिय O&M',
    bgImage: '/uploads/projects/the-fern-residency-karad-350kw.webp',
  },
  {
    id: 'drone-gis',
    enabled: true,
    icon: Radar,
    titleEn: 'Drone & GIS Services (Wind, Solar & Agriculture)',
    titleMr: 'ड्रोन व GIS सेवा (पवन, सौर व कृषी प्रकल्प)',
    descEn:
      'High-precision aerial topography, thermal hotspot detection, shadow mapping, and GIS land surveys for wind, solar, and precision agriculture.',
    descMr:
      'पवन, सौर आणि कृषी प्रकल्पांसाठी अचूक हवाई सर्वेक्षण, थर्मल हॉटस्पॉट तपासणी, सावली विश्लेषण आणि GIS मॅपिंग.',
    highlightEn: 'Aerial & Thermal GIS',
    highlightMr: 'हवाई व थर्मल GIS',
    bgImage: '/uploads/video/13mw-solar-plant-poster.webp',
  },
  {
    id: 'energy-audits',
    enabled: true,
    icon: Activity,
    titleEn: 'Energy Audits & Power Quality',
    titleMr: 'एनर्जी ऑडिट व पॉवर क्वालिटी',
    descEn:
      'Comprehensive industrial energy audits, harmonics & power-factor diagnostics, Root Cause Analysis (RCA), and CAPA efficiency plans.',
    descMr:
      'औद्योगिक एनर्जी ऑडिट, हार्मोनिक्स व पॉवर-फॅक्टर तपासणी, रूट कॉज अ‍ॅनालिसिस (RCA) आणि CAPA सुधारणा योजना.',
    highlightEn: 'RCA & CAPA Audits',
    highlightMr: 'RCA व CAPA ऑडिट',
    bgImage: '/uploads/projects/prd-foods-manikchand-990kw.webp',
  },
  {
    id: 'saur-gram',
    enabled: true,
    icon: Sun,
    titleEn: 'Saur Gram Implementation Services',
    titleMr: 'सौर ग्राम अंमलबजावणी सेवा',
    descEn:
      'End-to-end Model Solar Village (Saur Gram) execution under PM Surya Ghar — empowering rural gram panchayats with 100% solar self-reliance.',
    descMr:
      'पीएम सूर्य घर अंतर्गत मॉडेल सोलर व्हिलेज (सौर ग्राम) प्रकल्पांची संपूर्ण अंमलबजावणी — ग्रामपंचायतींना १००% सौर स्वयंपूर्णता.',
    highlightEn: 'Model Solar Village',
    highlightMr: 'मॉडेल सोलर व्हिलेज',
    bgImage: '/uploads/projects/jhulelal-temple-pune-30kw.jpg',
  },
  {
    // Hidden for now per client instruction — flip `enabled: true` when ready to launch
    id: 'ev-charging',
    enabled: false,
    icon: PlugZap,
    titleEn: 'EV Charging Stations',
    titleMr: 'ईव्ही चार्जिंग स्टेशन्स (EV Charging)',
    descEn:
      'Solar-integrated AC & DC fast EV charging infrastructure for housing societies, highways, commercial complexes, and fleet depots.',
    descMr:
      'गृहनिर्माण संस्था, महामार्ग व व्यावसायिक संकुलांसाठी सौरऊर्जा-संलग्न AC व DC फास्ट EV चार्जिंग स्टेशन्स.',
    highlightEn: 'Solar + EV Ready',
    highlightMr: 'सोलर + EV सुविधा',
    bgImage: '/uploads/projects/elpro-school-hinjewadi.webp',
  },
];

export const ServicesSection: React.FC = () => {
  const { language } = useLanguage();
  const isMr = language === 'mr';
  const visibleServices = SERVICES.filter((s) => s.enabled);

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
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden border border-slate-200 hover:border-emerald-400 shadow-sm hover:shadow-xl transition-[box-shadow,border-color] duration-200 flex flex-col min-h-[280px] bg-slate-900"
              >
                {/* Background Portfolio Image + Balanced Scrim */}
                <Image
                  src={item.bgImage}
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
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed flex-1 mb-5">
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
