'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { HelpCircle, ChevronDown, ArrowRight } from 'lucide-react';
import Link from 'next/link';

type FaqCategory = 'residential' | 'ci' | 'netmetering' | 'bess_om';

interface FaqItem {
  category: FaqCategory;
  qEn: string;
  qMr: string;
  aEn: string;
  aMr: string;
}

const FAQ_TABS: { id: FaqCategory; labelEn: string; labelMr: string }[] = [
  { id: 'residential', labelEn: 'Residential & PM Surya Ghar', labelMr: 'निवासी व पीएम सूर्य घर' },
  { id: 'ci', labelEn: 'Commercial & Industrial', labelMr: 'व्यावसायिक व औद्योगिक' },
  { id: 'netmetering', labelEn: 'MSEDCL Net Metering', labelMr: 'महावितरण नेट मीटरिंग' },
  { id: 'bess_om', labelEn: 'BESS, Audits & O&M', labelMr: 'BESS, ऑडिट व देखभाल' },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'residential',
    qEn: 'How much government subsidy is available under PM Surya Ghar Muft Bijli Yojana?',
    qMr: 'पीएम सूर्य घर मोफत वीज योजनेअंतर्गत किती शासकीय अनुदान मिळते?',
    aEn: 'Homeowners receive ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW and above directly into their bank account. Group Housing Societies (GHS/RWA) also qualify for ₹18,000 per kW for common amenities up to 500 kW.',
    aMr: 'घरगुती ग्राहकांना १ kW साठी ₹३०,०००, २ kW साठी ₹६०,००० आणि ३ kW किंवा त्यापेक्षा मोठ्या प्रकल्पासाठी ₹७८,००० थेट बँक खात्यात अनुदान मिळते. गृहनिर्माण संस्थांना (RWA) सामाईक वापरासाठी प्रति kW ₹१८,००० अनुदान मिळते.',
  },
  {
    category: 'residential',
    qEn: 'How much roof area and electricity generation can I expect per kW in Pune & Maharashtra?',
    qMr: 'पुणे व महाराष्ट्रात प्रति १ kW सोलरसाठी किती जागा लागते आणि किती वीज तयार होते?',
    aEn: 'A 1 kW rooftop solar plant requires roughly 80–100 sq. ft. of shadow-free roof area and generates an average of 4 to 4.5 units (kWh) per day — approximately 120–135 units per month.',
    aMr: '१ kW रूफटॉप सोलरसाठी सुमारे ८० ते १०० चौ. फूट सावलीमुक्त छताची जागा लागते आणि दररोज सरासरी ४ ते ४.५ युनिट्स (महिन्याला १२०–१३५ युनिट्स) वीज निर्मिती होते.',
  },
  {
    category: 'residential',
    qEn: 'Will solar installation damage or cause leakage on my RCC or metal roof?',
    qMr: 'सोलर पॅनेल बसवल्यामुळे माझ्या आरसीसी किंवा पत्र्याच्या छताला गळती लागेल का?',
    aEn: 'No. SwayamUrja uses non-penetrating / chemical-anchored waterproof mounting structures engineered for high wind speeds across RCC, GI Conical Truss, Curved, and Saw-Tooth roofs with 100% safety compliance.',
    aMr: 'नाही. स्वयम्ऊर्जा उच्च-दर्जाचे वॉटरप्रूफ केमिकल अँकरिंग व मजबूत स्ट्रक्चर वापरते. RCC, GI कोनिकल ट्रस, कर्व्ह्ड आणि सॉ-टूथ अशा सर्व छतांवर १००% गळतीमुक्त उभारणी केली जाते.',
  },
  {
    category: 'ci',
    qEn: 'What is the typical payback period and tax benefit for Commercial & Industrial solar?',
    qMr: 'व्यावसायिक आणि औद्योगिक (C&I) सोलरचा परतावा कालावधी व कर लाभ किती असतो?',
    aEn: 'Most C&I plants in Maharashtra achieve full payback in 2.5 to 3.5 years, followed by 20+ years of near-free daytime power. Businesses can also claim 40% Accelerated Depreciation under the Income Tax Act.',
    aMr: 'महाराष्ट्रातील बहुतांश C&I प्रकल्पांची गुंतवणूक २.५ ते ३.५ वर्षांत वसूल होते आणि पुढे २०+ वर्षे जवळपास मोफत वीज मिळते. तसेच प्राप्तिकर कायद्यान्वये ४०% अ‍ॅक्सिलरेटेड डेप्रिसिएशनचा कर लाभ मिळतो.',
  },
  {
    category: 'ci',
    qEn: 'Do you execute Ground-Mounted Solar Parks and Green Open Access projects?',
    qMr: 'तुम्ही ग्राउंड-माउंटेड सोलर पार्क आणि ग्रीन ओपन अ‍ॅक्सेस प्रकल्प करता का?',
    aEn: 'Yes. SwayamUrja delivers concept-to-commissioning Ground-Mounted Solar Parks (including MSKVY), land & regulatory approvals, HT/LT evacuation, and Green Open Access advisory backed by 1,750+ MW of Wind & Solar advisory experience.',
    aMr: 'होय. स्वयम्ऊर्जा जमीन संपादन, शासकीय परवानग्या, HT/LT पायाभूत सुविधांसह संपूर्ण ग्राउंड-माउंटेड सोलर पार्क (MSKVY सह) आणि ग्रीन ओपन अ‍ॅक्सेस सल्लागार सेवा देते.',
  },
  {
    category: 'netmetering',
    qEn: 'How does MSEDCL Net Metering work and how long does approval take?',
    qMr: 'महावितरण (MSEDCL) नेट मीटरिंग कसे कार्य करते आणि मंजुरीला किती वेळ लागतो?',
    aEn: 'Excess daytime solar energy is exported to the MSEDCL grid and credited to your monthly electricity bill. SwayamUrja handles the entire national portal registration, technical feasibility, CEIG/MSEDCL inspection, and net meter sync — typically completed within 3 to 5 weeks.',
    aMr: 'दिवसा तयार झालेली अतिरिक्त सौर वीज महावितरणच्या ग्रीडमध्ये जाते आणि तुमच्या मासिक वीज बिलातून वजा होते. पोर्टल नोंदणीपासून नेट मीटर बसवण्यापर्यंत सर्व प्रक्रिया स्वयम्ऊर्जा ३ ते ५ आठवड्यांत पूर्ण करते.',
  },
  {
    category: 'netmetering',
    qEn: 'What happens to my solar plant during a power cut?',
    qMr: 'वीज गेल्यावर (लोडशेडिंग दरम्यान) माझा सोलर प्लांट कसा काम करतो?',
    aEn: 'Standard on-grid solar inverters shut down during grid failure for anti-islanding safety. If you need uninterrupted backup during power cuts, SwayamUrja designs Hybrid Solar + Lithium-ion Battery Energy Storage Systems (BESS).',
    aMr: 'मानक ऑन-ग्रिड इन्व्हर्टर सुरक्षेसाठी वीज गेल्यावर बंद होतात. तुम्हाला वीज गेल्यावरही अखंड बॅकअप हवा असल्यास, स्वयम्ऊर्जा हायब्रिड सोलर + लिथियम-आयन BESS प्रणाली बसवून देते.',
  },
  {
    category: 'bess_om',
    qEn: 'What maintenance and warranties are included after installation?',
    qMr: 'सोलर बसवल्यानंतर कोणती देखभाल (O&M) आणि वॉरंटी मिळते?',
    aEn: 'Tier-1 solar modules carry a 25-year performance warranty and inverters carry 5–10 years warranty. SwayamUrja also offers dedicated O&M / AMC contracts with cloud SCADA monitoring, panel cleaning schedules, and preventive health checks.',
    aMr: 'टियर-१ सोलर पॅनेल्सवर २५ वर्षांची कार्यक्षमता वॉरंटी आणि इन्व्हर्टरवर ५–१० वर्षांची वॉरंटी मिळते. स्वयम्ऊर्जा SCADA मॉनिटरिंग आणि नियमित स्वच्छतेसह संपूर्ण O&M / AMC सेवा देते.',
  },
  {
    category: 'bess_om',
    qEn: 'How do Drone & GIS inspections and Energy Audits help existing factories or solar plants?',
    qMr: 'ड्रोन व GIS तपासणी आणि एनर्जी ऑडिटचा कारखाने व सोलर प्लांटना काय फायदा होतो?',
    aEn: 'Thermal drone imaging detects micro-cracks, hot spots, and underperforming strings across large roofs or solar parks in minutes. Our Energy Audits & Power Quality (RCA & CAPA) studies reduce harmonics, improve power factor, and cut industrial energy waste.',
    aMr: 'थर्मल ड्रोन तपासणीमुळे मोठ्या सोलर प्लांटमधील हॉटस्पॉट्स व बिघाड त्वरित ओळखता येतात. तसेच आमचे एनर्जी ऑडिट व पॉवर क्वालिटी (RCA व CAPA) अभ्यास उद्योगातील विजेचा अपव्यय व दंड कमी करतात.',
  },
];

export const FaqSection: React.FC = () => {
  const { language } = useLanguage();
  const isMr = language === 'mr';
  const [activeCat, setActiveCat] = useState<FaqCategory>('residential');
  const [openIdx, setOpenIdx] = useState<number>(0);

  const filtered = FAQ_ITEMS.filter((item) => item.category === activeCat);

  const handleCatChange = (cat: FaqCategory) => {
    setActiveCat(cat);
    setOpenIdx(0);
  };

  return (
    <section id="faq" className="py-16 bg-white border-t border-slate-100 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 space-y-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
            <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>{isMr ? 'नेहमी विचारले जाणारे प्रश्न' : 'Frequently Asked Questions'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-['Outfit']">
            {isMr ? 'सौर ऊर्जेबद्दल तुमच्या सर्व शंकांचे निरसन' : 'Common Questions About Going Solar'}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            {isMr
              ? 'पीएम सूर्य घर अनुदान, महावितरण नेट मीटरिंग, C&I परतावा आणि देखभालीबद्दल स्पष्ट उत्तरे.'
              : 'Clear answers on PM Surya Ghar subsidy, MSEDCL net metering, C&I ROI, and maintenance.'}
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={isMr ? 'प्रश्न श्रेणी' : 'FAQ Categories'}
          className="flex flex-wrap justify-center gap-2 mb-7"
        >
          {FAQ_TABS.map((tab) => {
            const active = tab.id === activeCat;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCatChange(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50 hover:border-emerald-300'
                }`}
              >
                {isMr ? tab.labelMr : tab.labelEn}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filtered.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.qEn}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-emerald-300 bg-emerald-50/30'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900 font-['Outfit'] leading-snug">
                    {isMr ? item.qMr : item.qEn}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-emerald-700 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-emerald-100/80">
                    <p className="pt-3">{isMr ? item.aMr : item.aEn}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Link to Dedicated Solar Guide */}
        <div className="mt-8 text-center">
          <Link
            href="/solar-guide"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>
              {isMr
                ? 'सविस्तर सोलर गाईड आणि तुलनात्मक तक्ते पहा'
                : 'Explore Detailed Solar Guide & Cost Tables'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};
