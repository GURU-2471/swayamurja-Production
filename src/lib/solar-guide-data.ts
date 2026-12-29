export type GuideCategoryId =
  | 'all'
  | 'pm-surya-ghar'
  | 'net-metering'
  | 'ci-solar'
  | 'bess-hybrid'
  | 'pricing-roi'
  | 'om-audits';

export interface GuideCategory {
  id: GuideCategoryId;
  labelEn: string;
  labelMr: string;
}

export interface GuideTable {
  captionEn: string;
  captionMr: string;
  headersEn: string[];
  headersMr: string[];
  rowsEn: string[][];
  rowsMr: string[][];
}

export interface GuideSection {
  id: string;
  headingEn: string;
  headingMr: string;
  bodyEn: string;
  bodyMr: string;
}

export interface SolarGuideArticle {
  slug: string;
  category: Exclude<GuideCategoryId, 'all'>;
  readTimeEn: string;
  readTimeMr: string;
  updatedEn: string;
  updatedMr: string;
  coverImage: string;
  titleEn: string;
  titleMr: string;
  summaryEn: string;
  summaryMr: string;
  takeawaysEn: string[];
  takeawaysMr: string[];
  sections: GuideSection[];
  table?: GuideTable;
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  { id: 'all', labelEn: 'All Guides', labelMr: 'सर्व मार्गदर्शक' },
  { id: 'pm-surya-ghar', labelEn: 'PM Surya Ghar', labelMr: 'पीएम सूर्य घर' },
  { id: 'net-metering', labelEn: 'MSEDCL Net Metering', labelMr: 'महावितरण नेट मीटरिंग' },
  { id: 'ci-solar', labelEn: 'C&I & Industrial', labelMr: 'व्यावसायिक व औद्योगिक' },
  { id: 'bess-hybrid', labelEn: 'BESS & Hybrid', labelMr: 'BESS व हायब्रिड' },
  { id: 'pricing-roi', labelEn: 'Solar Pricing & ROI', labelMr: 'किंमत व परतावा (ROI)' },
  { id: 'om-audits', labelEn: 'O&M & Audits', labelMr: 'O&M व एनर्जी ऑडिट' },
];

export const SOLAR_GUIDES: SolarGuideArticle[] = [
  {
    slug: 'pm-surya-ghar-subsidy-guide-maharashtra',
    category: 'pm-surya-ghar',
    readTimeEn: '5 min read',
    readTimeMr: '५ मिनिटे वाचन',
    updatedEn: 'Updated 2026',
    updatedMr: 'अद्ययावत २०२६',
    coverImage: '/uploads/projects/24k-kolte-patil-pune-60kw.jpg',
    titleEn: 'PM Surya Ghar Muft Bijli Yojana: Complete Subsidy & Application Guide for Maharashtra',
    titleMr: 'पीएम सूर्य घर मोफत वीज योजना: महाराष्ट्रासाठी संपूर्ण अनुदान व अर्ज मार्गदर्शक',
    summaryEn:
      'Step-by-step breakdown of Central Government rooftop solar subsidies up to ₹78,000 for homeowners and ₹18,000/kW for housing societies.',
    summaryMr:
      'घरगुती ग्राहकांसाठी ₹७८,००० पर्यंत आणि गृहनिर्माण संस्थांसाठी ₹१८,०००/kW शासकीय अनुदानाची संपूर्ण टप्प्याटप्प्याने माहिती.',
    takeawaysEn: [
      'Direct bank transfer subsidy: ₹30,000 (1 kW), ₹60,000 (2 kW), and ₹78,000 (3 kW & above).',
      'Housing Societies (GHS / RWA) receive ₹18,000 per kW for common facilities up to 500 kW.',
      'Must use DCR (Domestic Content Requirement) panels installed by an MNRE-empaneled vendor like SwayamUrja.',
      'Subsidy is credited directly to your bank account within ~30 days of MSEDCL commissioning.',
    ],
    takeawaysMr: [
      'थेट बँक खात्यात अनुदान: १ kW साठी ₹३०,०००, २ kW साठी ₹६०,००० आणि ३ kW व त्यावरील प्रकल्पासाठी ₹७८,०००.',
      'गृहनिर्माण संस्थांना (RWA) सामाईक सुविधांसाठी ५०० kW पर्यंत प्रति kW ₹१८,००० अनुदान मिळते.',
      'स्वयम्ऊर्जा सारख्या MNRE अधिकृत पॅनेल व्हेंडरकडून DCR सोलर पॅनेल्स बसवणे आवश्यक आहे.',
      'महावितरण कार्यान्वित प्रमाणपत्रानंतर सुमारे ३० दिवसांत अनुदान थेट खात्यात जमा होते.',
    ],
    sections: [
      {
        id: 'eligibility',
        headingEn: '1. Who Is Eligible in Maharashtra?',
        headingMr: '१. महाराष्ट्रात कोण पात्र आहे?',
        bodyEn:
          'Any Indian residential electricity consumer with an active MSEDCL (Mahavitaran), Tata Power, Adani, or BEST connection and shadow-free roof ownership can apply. Both independent bungalows and Co-operative Housing Societies (CHS) are covered under separate subsidy tracks.',
        bodyMr:
          'महावितरण (MSEDCL) किंवा इतर वैध वीज जोडणी असलेले कोणतेही घरगुती ग्राहक आणि सावलीमुक्त छताचा मालकी हक्क असलेले नागरिक अर्ज करू शकतात. स्वतंत्र बंगले आणि सहकारी गृहनिर्माण संस्था (CHS) दोघांनाही अनुदानाचा लाभ मिळतो.',
      },
      {
        id: 'steps',
        headingEn: '2. 5-Step Registration & Subsidy Release Process',
        headingMr: '२. नोंदणी व अनुदान प्राप्तीचे ५ सोपे टप्पे',
        bodyEn:
          'Step 1: Register on pmsuryaghar.gov.in with your MSEDCL Consumer Number. Step 2: Receive online Technical Feasibility Approval (TFA). Step 3: SwayamUrja installs MNRE-compliant DCR panels & inverter. Step 4: MSEDCL installs the bi-directional Net Meter and issues the Commissioning Certificate. Step 5: Submit bank details on the portal for direct DBT subsidy credit.',
        bodyMr:
          'टप्पा १: pmsuryaghar.gov.in वर ग्राहक क्रमांकासह नोंदणी करा. टप्पा २: ऑनलाइन तांत्रिक व्यवहार्यता मंजुरी (TFA) मिळवा. टप्पा ३: स्वयम्ऊर्जा कडून DCR पॅनेल्सची उभारणी. टप्पा ४: महावितरण कडून नेट मीटर जोडणी व कार्यान्वित प्रमाणपत्र. टप्पा ५: पोर्टलवर बँक तपशील अपलोड केल्यानंतर थेट खात्यात अनुदान जमा होते.',
      },
    ],
    table: {
      captionEn: 'PM Surya Ghar Subsidy Slab Breakdown',
      captionMr: 'पीएम सूर्य घर अनुदान तक्ता',
      headersEn: ['System Capacity', 'Monthly Generation', 'Roof Area Needed', 'Central Subsidy'],
      headersMr: ['प्रकल्प क्षमता', 'मासिक वीज निर्मिती', 'आवश्यक छताची जागा', 'केंद्रीय अनुदान'],
      rowsEn: [
        ['1 kW Residential', '~120–135 Units', '~90 sq. ft.', '₹30,000'],
        ['2 kW Residential', '~240–270 Units', '~180 sq. ft.', '₹60,000'],
        ['3 kW Residential', '~360–400 Units', '~270 sq. ft.', '₹78,000'],
        ['5 kW Residential', '~600–675 Units', '~450 sq. ft.', '₹78,000'],
        ['Housing Society (RWA)', 'Common Area Load', 'Based on kW', '₹18,000 / kW (up to 500 kW)'],
      ],
      rowsMr: [
        ['१ kW निवासी', '~१२०–१३५ युनिट्स', '~९० चौ. फूट', '₹३०,०००'],
        ['२ kW निवासी', '~२४०–२७० युनिट्स', '~१८० चौ. फूट', '₹६०,०००'],
        ['३ kW निवासी', '~३६०–४०० युनिट्स', '~२७० चौ. फूट', '₹७८,०००'],
        ['५ kW निवासी', '~६००–६७५ युनिट्स', '~४५० चौ. फूट', '₹७८,०००'],
        ['गृहनिर्माण संस्था (RWA)', 'सामाईक वीज वापर', 'क्षमतेनुसार', '₹१८,००० / kW (५०० kW पर्यंत)'],
      ],
    },
  },
  {
    slug: 'msedcl-net-metering-process-pune-maharashtra',
    category: 'net-metering',
    readTimeEn: '4 min read',
    readTimeMr: '४ मिनिटे वाचन',
    updatedEn: 'Updated 2026',
    updatedMr: 'अद्ययावत २०२६',
    coverImage: '/uploads/solar-guide/solar-net-metering-home-flow.webp',
    titleEn: 'MSEDCL (Mahavitaran) Net Metering in Maharashtra: How Your Bill Drops to Zero',
    titleMr: 'महावितरण (MSEDCL) नेट मीटरिंग: तुमचे मासिक वीज बिल शून्यावर कसे येते?',
    summaryEn:
      'Understand how bi-directional net meters export daytime solar surplus, carry forward energy credits, and cut residential & C&I bills.',
    summaryMr:
      'बाय-डायरेक्शनल नेट मीटर दिवसाची अतिरिक्त सौर वीज ग्रीडला कशी देते आणि बिलातून युनिट्स कसे वजा होतात याची सविस्तर माहिती.',
    takeawaysEn: [
      'A single bi-directional Net Meter tracks both units imported from MSEDCL and solar units exported.',
      'Surplus daytime energy offsets your night-time consumption automatically at the end of the billing cycle.',
      'Typical end-to-end MSEDCL approval & meter testing takes 3 to 5 weeks when documentation is complete.',
      'SwayamUrja manages all MSEDCL portal filings, CEIG safety inspections, and meter synchronization.',
    ],
    takeawaysMr: [
      'एकच बाय-डायरेक्शनल नेट मीटर महावितरणकडून घेतलेली व ग्रीडला दिलेली दोन्ही वीज मोजते.',
      'दिवसाची अतिरिक्त सौर वीज रात्रीच्या वापराशी आपोआप समायोजित केली जाते.',
      'कागदपत्रे पूर्ण असल्यास महावितरण नेट मीटर प्रक्रिया साधारण ३ ते ५ आठवड्यांत पूर्ण होते.',
      'स्वयम्ऊर्जा सर्व पोर्टल अर्ज, CEIG तपासणी आणि मीटर जोडणीची जबाबदारी पूर्णपणे सांभाळते.',
    ],
    sections: [
      {
        id: 'how-it-works',
        headingEn: '1. How Net Metering Calculates Your Monthly Bill',
        headingMr: '१. नेट मीटरिंगद्वारे मासिक बिलाची गणना कशी होते?',
        bodyEn:
          'If your solar plant exports 420 units in a month and your home consumes 400 units from the grid, your net billed units are 0 — you only pay nominal fixed meter charges, and the remaining 20 surplus units carry forward to the next month.',
        bodyMr:
          'जर तुमच्या सोलर प्लांटने महिन्यात ४२० युनिट्स तयार केले आणि तुमचा वापर ४०० युनिट्स असेल, तर निव्वळ वीज वापर ० युनिट्स होतो. तुम्हाला केवळ नाममात्र स्थिर आकार भरावा लागतो आणि उरलेले २० युनिट्स पुढील महिन्यात जमा होतात.',
      },
      {
        id: 'documents',
        headingEn: '2. Required Documents for MSEDCL Approval',
        headingMr: '२. महावितरण मंजुरीसाठी आवश्यक कागदपत्रे',
        bodyEn:
          'Latest MSEDCL electricity bill, Aadhaar/identity proof, property tax receipt or Index-II, sanctioned load details, and signed Net Metering Agreement. SwayamUrja’s regulatory team prepares the complete technical dossier for seamless sanction.',
        bodyMr:
          'नवीनतम महावितरण वीज बिल, आधार कार्ड, प्रॉपर्टी टॅक्स पावती किंवा इंडेक्स-२, मंजूर भार तपशील आणि नेट मीटरिंग करारनामा. स्वयम्ऊर्जाची नियामक टीम संपूर्ण तांत्रिक फाईल तयार करते.',
      },
    ],
  },
  {
    slug: 'pune-rooftop-solar-pricing-roi-comparison',
    category: 'pricing-roi',
    readTimeEn: '5 min read',
    readTimeMr: '५ मिनिटे वाचन',
    updatedEn: 'Updated 2026',
    updatedMr: 'अद्ययावत २०२६',
    coverImage: '/uploads/solar-guide/pune-rooftop-pricing-roi.webp',
    titleEn: 'Pune & Maharashtra Rooftop Solar Pricing & 25-Year ROI Comparison (2 kW to 10 kW)',
    titleMr: 'पुणे व महाराष्ट्रातील रूफटॉप सोलर किंमत आणि २५ वर्षांचा परतावा तक्ता (२ kW ते १० kW)',
    summaryEn:
      'Compare system capacities, roof space requirements, PM Surya Ghar net cost after subsidy, payback period, and 25-year lifetime savings.',
    summaryMr:
      'प्रकल्प क्षमता, छताची जागा, अनुदानानंतरचा निव्वळ खर्च, परतावा कालावधी आणि २५ वर्षांच्या एकूण बचतीची तुलना.',
    takeawaysEn: [
      'Most Pune 3 kW – 5 kW residential systems pay back in 3 to 4 years after PM Surya Ghar subsidy.',
      'Tier-1 Mono PERC / TOPCon Bifacial panels deliver 25 years of performance warranty.',
      'Every 1 kW of solar saves approximately ₹1,100–₹1,400 per month at current Maharashtra residential slabs.',
    ],
    takeawaysMr: [
      'पुण्यातील ३ kW ते ५ kW निवासी प्रकल्पांची गुंतवणूक अनुदानानंतर ३ ते ४ वर्षांत वसूल होते.',
      'टियर-१ Mono PERC / TOPCon बायफेशियल पॅनेल्सवर २५ वर्षांची कार्यक्षमता वॉरंटी मिळते.',
      'सध्याच्या महाराष्ट्र वीज दरांनुसार प्रत्येक १ kW सोलरमुळे महिन्याला ₹१,१००–₹१,४०० बचत होते.',
    ],
    sections: [
      {
        id: 'sizing',
        headingEn: '1. How to Choose the Right System Size for Your Electricity Bill',
        headingMr: '१. तुमच्या वीज बिलानुसार योग्य प्रकल्प क्षमता कशी निवडावी?',
        bodyEn:
          'Divide your average monthly electricity units by 120 to get the ideal kW capacity. For example, a household consuming 350–400 units/month should install a 3 kW system to maximize both bill offset and the full ₹78,000 subsidy.',
        bodyMr:
          'तुमच्या सरासरी मासिक वीज युनिट्सना १२० ने भागल्यास योग्य kW क्षमता मिळते. उदाहरणार्थ, महिन्याला ३५०–४०० युनिट्स वापर असलेल्या घरासाठी ३ kW प्रकल्प सर्वोत्तम ठरतो आणि संपूर्ण ₹७८,००० अनुदान मिळते.',
      },
    ],
    table: {
      captionEn: 'Indicative Residential System Sizing & Savings (Pune / Maharashtra)',
      captionMr: 'निवासी सोलर क्षमता व अंदाजित बचत तक्ता (पुणे / महाराष्ट्र)',
      headersEn: ['Capacity', 'Ideal Monthly Bill', 'Annual Savings*', 'Typical Payback'],
      headersMr: ['क्षमता', 'योग्य मासिक बिल', 'वार्षिक बचत*', 'अंदाजित परतावा'],
      rowsEn: [
        ['2 kW', '₹2,000 – ₹3,000', '₹26,000 – ₹32,000', '~3.5 – 4 Years'],
        ['3 kW', '₹3,000 – ₹5,000', '₹40,000 – ₹48,000', '~3.0 – 3.5 Years'],
        ['5 kW', '₹5,000 – ₹8,500', '₹68,000 – ₹82,000', '~3.2 – 3.8 Years'],
        ['10 kW', '₹10,000 – ₹16,000', '₹1.35L – ₹1.65L', '~3.0 – 3.5 Years'],
      ],
      rowsMr: [
        ['२ kW', '₹२,००० – ₹३,०००', '₹२६,००० – ₹३२,०००', '~३.५ – ४ वर्षे'],
        ['३ kW', '₹३,००० – ₹५,०००', '₹४०,००० – ₹४८,०००', '~३.० – ३.५ वर्षे'],
        ['५ kW', '₹५,००० – ₹८,५००', '₹६८,००० – ₹८२,०००', '~३.२ – ३.८ वर्षे'],
        ['१० kW', '₹१०,००० – ₹१६,०००', '₹१.३५ लाख – ₹१.६५ लाख', '~३.० – ३.५ वर्षे'],
      ],
    },
  },
  {
    slug: 'commercial-industrial-solar-tax-depreciation-open-access',
    category: 'ci-solar',
    readTimeEn: '5 min read',
    readTimeMr: '५ मिनिटे वाचन',
    updatedEn: 'Updated 2026',
    updatedMr: 'अद्ययावत २०२६',
    coverImage: '/uploads/projects/prd-foods-industrial-sunset.webp',
    titleEn: 'Commercial & Industrial (C&I) Solar: 40% Tax Depreciation, Roof Engineering & Open Access',
    titleMr: 'व्यावसायिक व औद्योगिक (C&I) सोलर: ४०% कर घसारा, छत अभियांत्रिकी व ओपन अ‍ॅक्सेस',
    summaryEn:
      'How MIDC factories, hospitals, schools, and hotels cut power tariffs by 60–75% using rooftop solar and Green Open Access.',
    summaryMr:
      'MIDC कारखाने, रुग्णालये, शाळा व हॉटेल्स रूफटॉप सोलर आणि ग्रीन ओपन अ‍ॅक्सेसद्वारे वीज खर्च ६०–७५% कसा कमी करतात.',
    takeawaysEn: [
      '40% Accelerated Depreciation (Section 32) delivers substantial Year-1 corporate tax savings.',
      'Engineered for RCC, GI Conical Truss, Curved, and Saw-Tooth factory roofs with ZERO accidents.',
      'For high-load factories (>100 kW), Green Open Access & Ground-Mounted Solar Parks unlock even deeper tariff reductions.',
    ],
    takeawaysMr: [
      'प्राप्तिकर कलम ३२ नुसार पहिल्याच वर्षी ४०% अ‍ॅक्सिलरेटेड डेप्रिसिएशन कर बचत मिळते.',
      'RCC, GI कोनिकल ट्रस, कर्व्ह्ड व सॉ-टूथ कारखान्यांच्या छतांवर शून्य-अपघात सुरक्षित उभारणी.',
      '१०० kW पेक्षा जास्त भार असलेल्या उद्योगांसाठी ग्रीन ओपन अ‍ॅक्सेस आणि ग्राउंड-माउंटेड सोलर पार्क अधिक फायदेशीर ठरतात.',
    ],
    sections: [
      {
        id: 'capex-opex',
        headingEn: '1. CAPEX vs. Green Open Access for Industrial Units',
        headingMr: '१. औद्योगिक युनिट्ससाठी CAPEX विरुद्ध ग्रीन ओपन अ‍ॅक्सेस',
        bodyEn:
          'Under CAPEX, your business owns the solar plant, claims 40% accelerated depreciation, and achieves payback in 2.5–3.5 years. If roof space is limited relative to your factory load, SwayamUrja’s advisory division structures off-site Ground-Mounted Solar Park / Green Open Access procurement.',
        bodyMr:
          'CAPEX मॉडेलमध्ये प्रकल्पाची मालकी तुमच्या उद्योगाकडे असते, ४०% कर घसारा मिळतो आणि २.५–३.५ वर्षांत गुंतवणूक वसूल होते. छताची जागा मर्यादित असल्यास स्वयम्ऊर्जाची सल्लागार टीम ग्राउंड-माउंटेड सोलर पार्क व ग्रीन ओपन अ‍ॅक्सेस उपाय देते.',
      },
    ],
  },
  {
    slug: 'bess-battery-storage-wind-solar-hybrid-guide',
    category: 'bess-hybrid',
    readTimeEn: '4 min read',
    readTimeMr: '४ मिनिटे वाचन',
    updatedEn: 'Updated 2026',
    updatedMr: 'अद्ययावत २०२६',
    coverImage: '/uploads/solar-guide/bess-solar-wind-hybrid.webp',
    titleEn: 'Battery Energy Storage Systems (BESS) & Solar-Wind Hybrid: The Future of 24/7 Clean Power',
    titleMr: 'बॅटरी एनर्जी स्टोरेज (BESS) व सोलर-विंड हायब्रिड: २४/७ स्वच्छ ऊर्जेचे भविष्य',
    summaryEn:
      'How grid-scale and C&I Lithium-ion BESS eliminates peak tariff charges, diesel generator costs, and grid instability.',
    summaryMr:
      'युटिलिटी व औद्योगिक लिथियम-आयन BESS प्रणाली पीक-तासांतील वीज दर, डिझेल जनरेटर खर्च व वीज खंडित होणे कसे थांबवते.',
    takeawaysEn: [
      'BESS stores low-cost midday solar power and discharges during expensive evening peak hours (Peak Shaving).',
      'SwayamUrja & PEC Power have executed 60+ MWh of BESS with 300 MWh PMC capability.',
      'Wind + Solar + BESS hybrids maximize annual Capacity Utilization Factor (CUF) for round-the-clock power.',
    ],
    takeawaysMr: [
      'BESS दुपारची स्वस्त सौर ऊर्जा साठवून संध्याकाळच्या महागड्या पीक-तासांत वापरते (पीक शेव्हिंग).',
      'स्वयम्ऊर्जा व PEC पॉवरने ६०+ MWh BESS पूर्ण केले असून ३०० MWh PMC क्षमता उपलब्ध आहे.',
      'पवन + सौर + BESS हायब्रिडमुळे वर्षभर अखंड व उच्च कार्यक्षमतेचा वीज पुरवठा मिळतो.',
    ],
    sections: [
      {
        id: 'bess-use-cases',
        headingEn: '1. Top Industrial & Utility Applications of BESS',
        headingMr: '१. BESS चे प्रमुख औद्योगिक व युटिलिटी उपयोग',
        bodyEn:
          'From replacing noisy, expensive diesel generators in hospitals and data centers to stabilizing regional 33 kV / 132 kV substations under MSKVY, modern LFP (Lithium Iron Phosphate) BESS systems deliver 6,000+ cycles with rapid millisecond switchover.',
        bodyMr:
          'रुग्णालये व डेटा सेंटर्समधील महागडे डिझेल जनरेटर बंद करण्यापासून ते MSKVY अंतर्गत ३३ kV / १३२ kV उपकेंद्रे स्थिर ठेवण्यापर्यंत आधुनिक LFP बॅटरी स्टोरेज ६,०००+ सायकल्सची कार्यक्षमता देते.',
      },
    ],
  },
  {
    slug: 'solar-om-drone-thermal-energy-audits-guide',
    category: 'om-audits',
    readTimeEn: '4 min read',
    readTimeMr: '४ मिनिटे वाचन',
    updatedEn: 'Updated 2026',
    updatedMr: 'अद्ययावत २०२६',
    coverImage: '/uploads/projects/the-fern-residency-karad-350kw.webp',
    titleEn: 'Maximizing Plant Yield: Solar O&M, Drone Thermal Inspection & Power Quality Audits',
    titleMr: 'प्रकल्प उत्पादनक्षमता वाढवण्यासाठी सोलर O&M, ड्रोन थर्मल तपासणी व एनर्जी ऑडिट',
    summaryEn:
      'Why proactive SCADA monitoring, aerial thermal GIS, and RCA/CAPA power quality audits recover 8–18% lost energy every year.',
    summaryMr:
      'सक्रिय SCADA मॉनिटरिंग, ड्रोन थर्मल GIS आणि RCA/CAPA पॉवर क्वालिटी ऑडिटमुळे दरवर्षी ८–१८% अतिरिक्त ऊर्जा कशी वाचते.',
    takeawaysEn: [
      'Dust soiling and undetected hot spots can silently reduce solar plant output by 10–20%.',
      'Drone & GIS thermal imaging inspects megawatt-scale roofs and parks in hours instead of days.',
      'Power Quality Audits resolve harmonics, voltage sags, and power-factor penalties for industrial plants.',
    ],
    takeawaysMr: [
      'पॅनेलवरील धूळ आणि लपलेले हॉटस्पॉट्स सोलर उत्पादन १०–२०% ने कमी करू शकतात.',
      'ड्रोन व GIS थर्मल तपासणी मेगावॅट प्रकल्पांची काही तासांत अचूक तपासणी करते.',
      'पॉवर क्वालिटी ऑडिटमुळे उद्योगातील हार्मोनिक्स आणि पॉवर-फॅक्टर दंड टाळता येतात.',
    ],
    sections: [
      {
        id: 'preventive-om',
        headingEn: '1. What a Professional Solar O&M Checklist Covers',
        headingMr: '१. व्यावसायिक सोलर O&M मध्ये काय समाविष्ट असते?',
        bodyEn:
          'Structured cleaning cycles, inverter string-level SCADA health tracking, IV-curve & thermal drone diagnostics, earthing & lightning arrestor testing, and quarterly performance ratio (PR) reporting across SwayamUrja’s 65+ MW active O&M portfolio.',
        bodyMr:
          'नियमित स्वच्छता, इन्व्हर्टर स्ट्रिंग SCADA मॉनिटरिंग, थर्मल ड्रोन तपासणी, अर्थिंग व लाइटनिंग अरेस्टर टेस्टिंग आणि त्रैमासिक परफॉर्मन्स रेशो (PR) अहवाल — स्वयम्ऊर्जाच्या ६५+ मेगावॅट O&M पोर्टफोलिओची हमी.',
      },
    ],
  },
];
