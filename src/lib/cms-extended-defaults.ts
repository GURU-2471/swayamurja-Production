import {
  CMSServiceItem,
  CMSFaqItem,
  CMSDownloadDoc,
  ConsultationPopupSettings,
} from '@/lib/types';

export const DEFAULT_SERVICES: CMSServiceItem[] = [
  {
    id: 'residential',
    enabled: true,
    iconKey: 'Home',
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
    iconKey: 'Factory',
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
    iconKey: 'Zap',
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
    iconKey: 'Wind',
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
    iconKey: 'BatteryCharging',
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
    iconKey: 'Wrench',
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
    iconKey: 'Radar',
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
    iconKey: 'Activity',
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
    iconKey: 'Sun',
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
    id: 'ev-charging',
    enabled: false,
    iconKey: 'PlugZap',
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

export const DEFAULT_FAQS: CMSFaqItem[] = [
  {
    id: 'faq-1',
    category: 'residential',
    qEn: 'How much government subsidy is available under PM Surya Ghar Muft Bijli Yojana?',
    qMr: 'पीएम सूर्य घर मोफत वीज योजनेअंतर्गत किती शासकीय अनुदान मिळते?',
    aEn: 'Homeowners receive ₹30,000 for 1 kW, ₹60,000 for 2 kW, and ₹78,000 for 3 kW and above directly into their bank account. Group Housing Societies (GHS/RWA) also qualify for ₹18,000 per kW for common amenities up to 500 kW.',
    aMr: 'घरगुती ग्राहकांना १ kW साठी ₹३०,०००, २ kW साठी ₹६०,००० आणि ३ kW किंवा त्यापेक्षा मोठ्या प्रकल्पासाठी ₹७८,००० थेट बँक खात्यात अनुदान मिळते. गृहनिर्माण संस्थांना (RWA) सामाईक वापरासाठी प्रति kW ₹१८,००० अनुदान मिळते.',
  },
  {
    id: 'faq-2',
    category: 'residential',
    qEn: 'How much roof area and electricity generation can I expect per kW in Pune & Maharashtra?',
    qMr: 'पुणे व महाराष्ट्रात प्रति १ kW सोलरसाठी किती जागा लागते आणि किती वीज तयार होते?',
    aEn: 'A 1 kW rooftop solar plant requires roughly 80–100 sq. ft. of shadow-free roof area and generates an average of 4 to 4.5 units (kWh) per day — approximately 120–135 units per month.',
    aMr: '१ kW रूफटॉप सोलरसाठी सुमारे ८० ते १०० चौ. फूट सावलीमुक्त छताची जागा लागते आणि दररोज सरासरी ४ ते ४.५ युनिट्स (महिन्याला १२०–१३५ युनिट्स) वीज निर्मिती होते.',
  },
  {
    id: 'faq-3',
    category: 'residential',
    qEn: 'Will solar installation damage or cause leakage on my RCC or metal roof?',
    qMr: 'सोलर पॅनेल बसवल्यामुळे माझ्या आरसीसी किंवा पत्र्याच्या छताला गळती लागेल का?',
    aEn: 'No. SwayamUrja uses non-penetrating / chemical-anchored waterproof mounting structures engineered for high wind speeds across RCC, GI Conical Truss, Curved, and Saw-Tooth roofs with 100% safety compliance.',
    aMr: 'नाही. स्वयम्ऊर्जा उच्च-दर्जाचे वॉटरप्रूफ केमिकल अँकरिंग व मजबूत स्ट्रक्चर वापरते. RCC, GI कोनिकल ट्रस, कर्व्ह्ड आणि सॉ-टूथ अशा सर्व छतांवर १००% गळतीमुक्त उभारणी केली जाते.',
  },
  {
    id: 'faq-4',
    category: 'ci',
    qEn: 'What is the typical payback period and tax benefit for Commercial & Industrial solar?',
    qMr: 'व्यावसायिक आणि औद्योगिक (C&I) सोलरचा परतावा कालावधी व कर लाभ किती असतो?',
    aEn: 'Most C&I plants in Maharashtra achieve full payback in 2.5 to 3.5 years, followed by 20+ years of near-free daytime power. Businesses can also claim 40% Accelerated Depreciation under the Income Tax Act.',
    aMr: 'महाराष्ट्रातील बहुतांश C&I प्रकल्पांची गुंतवणूक २.५ ते ३.५ वर्षांत वसूल होते आणि पुढे २०+ वर्षे जवळपास मोफत वीज मिळते. तसेच प्राप्तिकर कायद्यान्वये ४०% अ‍ॅक्सिलरेटेड डेप्रिसिएशनचा कर लाभ मिळतो.',
  },
  {
    id: 'faq-5',
    category: 'ci',
    qEn: 'Do you execute Ground-Mounted Solar Parks and Green Open Access projects?',
    qMr: 'तुम्ही ग्राउंड-माउंटेड सोलर पार्क आणि ग्रीन ओपन अ‍ॅक्सेस प्रकल्प करता का?',
    aEn: 'Yes. SwayamUrja delivers concept-to-commissioning Ground-Mounted Solar Parks (including MSKVY), land & regulatory approvals, HT/LT evacuation, and Green Open Access advisory backed by 1,750+ MW of Wind & Solar advisory experience.',
    aMr: 'होय. स्वयम्ऊर्जा जमीन संपादन, शासकीय परवानग्या, HT/LT पायाभूत सुविधांसह संपूर्ण ग्राउंड-माउंटेड सोलर पार्क (MSKVY सह) आणि ग्रीन ओपन अ‍ॅक्सेस सल्लागार सेवा देते.',
  },
  {
    id: 'faq-6',
    category: 'netmetering',
    qEn: 'How does MSEDCL Net Metering work and how long does approval take?',
    qMr: 'महावितरण (MSEDCL) नेट मीटरिंग कसे कार्य करते आणि मंजुरीला किती वेळ लागतो?',
    aEn: 'Excess daytime solar energy is exported to the MSEDCL grid and credited to your monthly electricity bill. SwayamUrja handles the entire national portal registration, technical feasibility, CEIG/MSEDCL inspection, and net meter sync — typically completed within 3 to 5 weeks.',
    aMr: 'दिवसा तयार झालेली अतिरिक्त सौर वीज महावितरणच्या ग्रीडमध्ये जाते आणि तुमच्या मासिक वीज बिलातून वजा होते. पोर्टल नोंदणीपासून नेट मीटर बसवण्यापर्यंत सर्व प्रक्रिया स्वयम्ऊर्जा ३ ते ५ आठवड्यांत पूर्ण करते.',
  },
  {
    id: 'faq-7',
    category: 'netmetering',
    qEn: 'What happens to my solar plant during a power cut?',
    qMr: 'वीज गेल्यावर (लोडशेडिंग दरम्यान) माझा सोलर प्लांट कसा काम करतो?',
    aEn: 'Standard on-grid solar inverters shut down during grid failure for anti-islanding safety. If you need uninterrupted backup during power cuts, SwayamUrja designs Hybrid Solar + Lithium-ion Battery Energy Storage Systems (BESS).',
    aMr: 'मानक ऑन-ग्रिड इन्व्हर्टर सुरक्षेसाठी वीज गेल्यावर बंद होतात. तुम्हाला वीज गेल्यावरही अखंड बॅकअप हवा असल्यास, स्वयम्ऊर्जा हायब्रिड सोलर + लिथियम-आयन BESS प्रणाली बसवून देते.',
  },
  {
    id: 'faq-8',
    category: 'bess_om',
    qEn: 'What maintenance and warranties are included after installation?',
    qMr: 'सोलर बसवल्यानंतर कोणती देखभाल (O&M) आणि वॉरंटी मिळते?',
    aEn: 'Tier-1 solar modules carry a 25-year performance warranty and inverters carry 5–10 years warranty. SwayamUrja also offers dedicated O&M / AMC contracts with cloud SCADA monitoring, panel cleaning schedules, and preventive health checks.',
    aMr: 'टियर-१ सोलर पॅनेल्सवर २५ वर्षांची कार्यक्षमता वॉरंटी आणि इन्व्हर्टरवर ५–१० वर्षांची वॉरंटी मिळते. स्वयम्ऊर्जा SCADA मॉनिटरिंग आणि नियमित स्वच्छतेसह संपूर्ण O&M / AMC सेवा देते.',
  },
  {
    id: 'faq-9',
    category: 'bess_om',
    qEn: 'How do Drone & GIS inspections and Energy Audits help existing factories or solar plants?',
    qMr: 'ड्रोन व GIS तपासणी आणि एनर्जी ऑडिटचा कारखाने व सोलर प्लांटना काय फायदा होतो?',
    aEn: 'Thermal drone imaging detects micro-cracks, hot spots, and underperforming strings across large roofs or solar parks in minutes. Our Energy Audits & Power Quality (RCA & CAPA) studies reduce harmonics, improve power factor, and cut industrial energy waste.',
    aMr: 'थर्मल ड्रोन तपासणीमुळे मोठ्या सोलर प्लांटमधील हॉटस्पॉट्स व बिघाड त्वरित ओळखता येतात. तसेच आमचे एनर्जी ऑडिट व पॉवर क्वालिटी (RCA व CAPA) अभ्यास उद्योगातील विजेचा अपव्यय व दंड कमी करतात.',
  },
];

export const DEFAULT_DOWNLOADS: CMSDownloadDoc[] = [
  {
    id: 'doc-profile',
    titleEn: 'Company Profile',
    titleMr: 'कंपनी प्रोफाइल (२८ पाने)',
    descEn:
      'Complete 28-page corporate profile covering EPC, Wind & Solar Advisory, BESS, empanelments & 610+ project portfolio.',
    descMr:
      'EPC, पवन व सौर सल्लागार, BESS, शासकीय मान्यता आणि ६१०+ प्रकल्पांचा संपूर्ण २८-पानी अहवाल.',
    meta: 'PDF · 28 Pages',
    href: '/downloads/SwayamUrja-Company-Profile.pdf',
    fileName: 'SwayamUrja-Company-Profile.pdf',
  },
  {
    id: 'doc-brochure',
    titleEn: 'Company Brochure',
    titleMr: 'कंपनी ब्रोशर (माहितीपुस्तिका)',
    descEn:
      'Quick-reference corporate brochure highlighting MITRA values, core solar EPC services, and key industrial clients.',
    descMr:
      'MITRA मूल्ये, प्रमुख सोलर EPC सेवा आणि नामवंत औद्योगिक ग्राहकांची संक्षिप्त माहितीपुस्तिका.',
    meta: 'PDF · 2 Pages',
    href: '/downloads/SwayamUrja-Brochure.pdf',
    fileName: 'SwayamUrja-Brochure.pdf',
  },
];

export const DEFAULT_CONSULTATION_POPUP: ConsultationPopupSettings = {
  enabled: true,
  delaySeconds: 30,
  titleEn: 'Save up to ₹78,000 with PM Surya Ghar',
  titleMr: 'मोफत सोलर सल्ला व ₹७८,००० पर्यंत अनुदान',
  subtitleEn:
    'Book a free solar consultation & site survey for Residential, Society & Commercial roofs.',
  subtitleMr:
    'घरे, गृहनिर्माण संस्था व व्यावसायिक प्रकल्पांसाठी मोफत साईट सर्वेक्षण बुक करा.',
};
