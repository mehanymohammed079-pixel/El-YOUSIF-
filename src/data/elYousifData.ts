export type ProductCategory = 'meta' | 'delta' | 'stabilizer' | 'battery' | 'solar';

export interface ProductPdf {
  url: string;
  label: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  subcategory: string;
  topology: string;
  capacityRange: string;
  summary: string;
  highlights: string[];
  whatsInBox?: string;
  images: string[];
  pdfs: ProductPdf[];
  sourceUrl: string;
}

export interface MaintenanceStage {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface WarrantyPillar {
  code: string;
  title: string;
  description: string;
}

export interface ClientSector {
  id: string;
  sector: string;
  clients: string[];
  systemsDeployed: string;
}

export interface OfferItem {
  id: string;
  code: string;
  category: string;
  title: string;
  eligibility: string;
  summary: string;
  includes: string[];
}

export const LOGO_PATH = '/assets/aistudio/images_163a6ca8.jpeg';
export const QR_CODE_IMAGE_PATH = '/assets/aistudio/chrome_qrcode_1797365137241_b8c9cab2.png';
export const QR_CODE_TARGET_URL = 'https://el-yousif.ai.studio/';
export const MAP_QR_CODE_IMAGE_PATH = '/assets/aistudio/chrome_qrcode_1797367090648_b604e4af.png';
export const MAP_QR_CODE_TARGET_URL = 'https://share.google/Od6pyv6hHiIjjd6bn';

export const WHATSAPP_NUMBER_LOCAL = '01000084124';
export const WHATSAPP_NUMBER_INTL = '+20 100 008 4124';
export const WHATSAPP_BASE_URL = 'https://wa.me/201000084124';

export const FACEBOOK_URL = 'https://www.facebook.com/share/1Ed3j14Qht/';

export const WEBSITE_URL = 'https://www.elyousif.com';
export const WEBSITE_DISPLAY = 'www.elyousif.com';

export const GOOGLE_MAPS_URL = 'https://maps.app.goo.gl/ibDgRvP9iX4tPhrt8';
export const GOOGLE_MAPS_REVIEW_URL =
  'https://www.google.com/maps/place/%D8%B4%D8%B1%D9%83%D8%A9+%D8%A7%D9%84%D9%8A%D9%88%D8%B3%D9%81+%D9%84%D9%84%D8%AA%D9%83%D9%86%D9%88%D9%84%D9%88%D8%AC%D9%8A%D8%A7+%D9%88+%D8%A7%D9%84%D8%B7%D8%A7%D9%82%D8%A9+%D8%A7%D9%84%D9%85%D8%AA%D8%B7%D9%88%D8%B1%D8%A9%D8%8C+%D8%B0%D9%83%D9%8A+%D8%A7%D9%84%D8%A8%D8%B7%D8%B1%D8%A7%D9%86,+El+Lebeny+Axis,+Nazlet+Al+Batran,+Al+Haram,+Giza+Governorate/data=!4m4!3m1!1s0x145845f9750cc791:0x9462c900eb635553!9m1!1b1';
export interface HeroSlide {
  src: string;
  alt: string;
}

export const HERO_SLIDESHOW_IMAGES: HeroSlide[] = [
  {
    src: '/assets/aistudio/1797524744617_5a4ee0b9.jpg',
    alt: 'El Yousif Power & Emergency Solutions — Online UPS Systems, Industrial Batteries, Solar & Load Bank Testing',
  },
  {
    src: '/assets/aistudio/1797524816407_d13fc9a4.jpg',
    alt: 'El Yousif Engineer performing AC & DC Load Bank Testing and VRLA battery inspection',
  },
  {
    src: '/assets/aistudio/IMG-20261217-WA5827_e257868a.jpg',
    alt: 'El Yousif for Advanced Technology and Energy — Meta Power Protection & Data Center Solutions',
  },
  {
    src: '/assets/aistudio/IMG-20261217-WA1020_7ad279ca.jpg',
    alt: 'Meta Power Plus Series 40–200kVA — Online Double Conversion & Smart Battery Management',
  },
  {
    src: '/assets/aistudio/IMG-20261217-WA1437_115f363e.jpg',
    alt: 'El Yousif Online UPS Systems 1kVA–10kVA and 3-Phase Modular UPS 10kVA–200kVA',
  },
  {
    src: '/assets/aistudio/IMG-20261217-WA8425_a1c6d3b3.jpg',
    alt: 'El Yousif Engineering Solutions — Load Bank Testing, Solar Systems & Medical Facilities',
  },
  {
    src: '/assets/aistudio/IMG-20261217-WA6633_8ad7b343.jpg',
    alt: 'El Yousif Technology & Advanced Energy (ETAE) Official Emblem',
  },
  {
    src: '/assets/aistudio/IMG-20261217-WA0380_2771cccd.jpg',
    alt: 'El Yousif Mobile Field Service & Load Bank Capacity Testing Fleet',
  },
  {
    src: '/assets/aistudio/IMG-20261217-WA5511_24aaf26d.jpg',
    alt: 'Meta VRLA Deep-Cycle Batteries & Industrial Solar and Hospital Installations',
  },
  {
    src: '/assets/aistudio/Screenshot_20261217_182127_75dc5897.jpg',
    alt: 'El Yousif — Uninterruptible Energy Official Logo',
  },
];

export const APK_DOWNLOAD_URL =
  'https://www.mediafire.com/file/au72aku0rr279gg/el_yousif+(3).apk/file';
export const WINDOWS_DOWNLOAD_URL =
  'https://www.mediafire.com/file/e8olvfkcnodd3h3/El+Yousif+(1).zip/file';
export const IOS_DOWNLOAD_URL =
  'https://www.mediafire.com/file/3ja8d76s4n5167m/El_Yousif_%283%29.zip/file';
export const HQ_CITY = 'Al Haram, Giza, Egypt';
export const HQ_ADDRESS_SLOT = 'Al Haram District, Giza — [Insert Street / Building Details]';

export const WORKING_HOURS = {
  days: 'Saturday – Thursday',
  hours: '9:00 AM – 5:00 PM',
  offDay: 'Friday: Closed',
};

export const SALES_PHONES = [
  { display: '01222563471', href: 'tel:+201222563471' },
  { display: '01273333119', href: 'tel:+201273333119' },
  { display: '01097771848', href: 'tel:+201097771848' },
];

export const MAINTENANCE_PHONES = [
  { display: '01099747704', href: 'tel:+201099747704' },
  { display: '01114440100', href: 'tel:+201114440100' },
];

export const CONTACT_EMAILS = [
  { label: 'Sales & Quotations', address: 'sales@elyousif.com' },
  { label: 'Technical Support', address: 'support@elyousif.com' },
  { label: 'General Inquiries', address: 'info@elyousif.com' },
];

export function buildWhatsAppUrl(message: string): string {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const HOME_COMPANY_PARAGRAPHS = [
  'Unexpected power problems can be very expensive and need to be secured very professionally. ELYOSSIF Electronic Group, one of the Egyptians leading power solution specialist, is established in 1990 with the aim of designing and building industrial electronic systems. Soon after, it diversified into the production, marketing of standard professional electronic equipment, and special projects.',
  "The company always combines its experience with its innovative identity and is recognized by its worldwide technology leading character. Right business understanding of ELYOSSIF Electronic Group (Techno power brand name) makes the company one of the most wanted brands in the world. The Company has 11,500 m² closed production area, committed to the manufacturing of electrical products and electronic equipment.",
  "Analyzing infrastructural conditions and customer needs, the company decided to provide complete solutions. ELYOSSIF Electronic Group (Techno power brand name) product range varies from Uninterruptible Power Supply UPS Systems, Voltage Regulators to DC Power Supply, Telecom Equipment's, Battery chargers, Invertors, 19' rack cabinets and other electrical products and electronic equipment.",
];

export const HOME_STRATEGY_INTRO =
  'Since its foundation, ELYOSSIF Electronic Group (Techno power brand name) has based its strategy on three main policies:';

export const HOME_STRATEGY_POLICIES = [
  'Total Quality of its products and services.',
  'Tailored Solutions to specific customer needs.',
  'Customer satisfaction and happiness.',
];

export const ABOUT_ELYOUSIF_SECTION = {
  heading: 'ELYOUSIF',
  paragraphs: [
    'ELYOSSIF Electronic Group (Techno power brand name) is an official ISO certified company. The company has also Gost, Soncap, and CE certifications. All the ELYOSSIF Electronic Group (Techno power brand name) products are designed and produced with the worldwide quality understanding and ISO rules.',
    "(Techno power) believes that only the companies developing new products, and investing on new technologies may survive and grow. (Techno power) product range is backed up by research and development centre, and is changing to suit the customer's needs for today and tomorrow. (Techno power) is always developing and designing new products to meet the future challenge by rapidly integrating advanced technologies. (Techno power) research and development team is built with experienced engineers and technicians specialist on their job. The company R&D team developed new generation of several UPS types controlled by Digital Signal processor DSP. The new generation, DSP controlled single phase UPS gained two rewards; `Technology Innovation and Creativity Reward 2000` and `Biggest Technology Contribution Reward 2002` and three phase IGBT rectifier UPS gained `Technology Innovation and Creativity Reward 2005`.",
  ],
};

export const ABOUT_UPS_GUIDE_AR = {
  heading: 'مواصفات أجهزة مانع انقطاع التيار الكهربي UPS',
  outageIntro:
    'تقابلنا الآن مشكلة انقطاع الكهرباء يومياً لمدة تصل لأكثر من ساعتين، ومن المتوقع أن تصل إلى أربع أو خمس ساعات في الصيف حيث تزيد الأحمال وأيضاً تقل كفاءة الشبكة الكهربية بسبب زيادة الحرارة. كل هذه الأسباب تجعلنا نتجه لحلول بديلة لتوفير الطاقة الكهربية اللازمة للمعيشة، وأول طريقة يفكر البعض فيها هي استخدام مولد ديزل خاص ليعمل عند انقطاع الكهرباء ولكن نواجه العديد من المشاكل مثل:',
  generatorProblems: [
    'الصوت العالي والمزعج الذي يسببه المولد، وإذا قمنا بشراء مولد كاتم للصوت سوف يكون السعر عالياً جداً.',
    'العوادم الضارة التي تخرج من المولد لذلك نحتاج إلى مكان خاص بالمولد ويجب أن يكون جيد التهوية.',
    'الأعطال المتكررة في المولد لذلك يحتاج إلى صيانة متكررة ودورية.',
    'إن المولد يحتاج إلى وقود ليعمل ويكون إما بنزين أو ديزل... مما يزيد من تكلفة التشغيل وأيضاً تواجهنا مشكلة النقص في الوقود.',
  ],
  whyUpsHeading: 'لماذا تستخدم مانع انقطاع التيار الكهربي UPS؟',
  whyUpsPoints: [
    'لا يحتاج إلى وقود.',
    'لا يخرج منه أي عوادم أو غازات.',
    'آمن حيث لا يحتوي على أجزاء دوارة.',
    'يعمل بسرعة بعد انقطاع الكهرباء (أي لا يحتاج إلى وقت انتظار حتى يعمل كما في المولد).',
  ],
  whatIsUpsHeading: 'ماهية جهاز الـ UPS :',
  whatIsUpsBody:
    'إن وحدة عدم انقطاع التيار الكهربائي (UPS) هي عبارة عن وحدة تغذية احتياطية تقوم بتوفير طاقة كهربائية فورية ومستقرة للأجهزة والأحمال الحساسة في حال عدم وجود تيار الشبكة الرئيسي أو عند حدوث انخفاض أو ارتفاع مفاجئ في الجهد، مما يحمي الأجهزة الإلكترونية والمعدات الطبية والصناعية والسيرفرات من التلف أو فقدان البيانات.',
  componentsHeading: 'مكونات جهاز الـ UPS :',
  componentsList: [
    {
      name: 'المقوم والشاحن (Rectifier / Charger)',
      detail: 'يحول التيار المتردد AC القادم من الشبكة إلى تيار مستمر DC لشحن البطاريات وتغذية العاكس.',
    },
    {
      name: 'بنك البطاريات (Battery Bank)',
      detail: 'يخزن الطاقة الكهربائية لتشغيل الأحمال خلال فترات انقطاع الكهرباء حسب السعة والزمن المطلوب.',
    },
    {
      name: 'العاكس (Inverter)',
      detail: 'يحول التيار المستمر DC إلى تيار متردد AC نقي (Pure Sine Wave) ومستقر لتشغيل الأجهزة.',
    },
    {
      name: 'المفتاح الساكن ومسار التحويل التلقائي (Static Switch / Bypass)',
      detail: 'يؤمن التبديل اللحظي بدون انقطاع بين مصدر الشبكة والبطاريات أو المسار الالتفافي عند الصيانة أو زيادة الحمل.',
    },
  ],
  typesHeading: 'أنواع وحدات UPS :',
  typesList: [
    {
      name: '1. Offline (Standby) UPS',
      detail:
        'يمر التيار مباشرة إلى الأحمال في الوضع الطبيعي، وعند انقطاع الكهرباء ينتقل الجهاز إلى العاكس والبطارية لحماية أجهزة الكمبيوتر ونقاط البيع والمعدات المكتبية البسيطة.',
    },
    {
      name: '2. Line Interactive UPS',
      detail:
        'مزود بمنظم جهد تلقائي (AVR) لمعالجة انخفاض وارتفاع الفولت دون استهلاك البطاريات، مع زمن تحويل سريع جداً ومناسب للشبكات، العيادات، والشركات الصغيرة.',
    },
    {
      name: '3. Online UPS (Double Conversion & Delta-conversion online UPS)',
      detail:
        'يعمل بتقنية التحويل المزدوج الدائم بزمن تحويل صفر (0ms) وعزل كامل للأحمال الحساسة عن تشوهات الشبكة؛ مناسب للسيرفرات، مراكز البيانات، المستشفيات، أجهزة الأشعة، والمصانع وخطوط الإنتاج.',
    },
  ],
};

export const PRODUCT_CATEGORIES: Array<{ id: 'all' | ProductCategory; label: string }> = [
  { id: 'all', label: 'All Products' },
  { id: 'meta', label: 'META' },
  { id: 'delta', label: 'DELTA' },
  { id: 'stabilizer', label: 'STABILIZER' },
  { id: 'battery', label: 'BATTERY' },
  { id: 'solar', label: 'Solar Energy' },
];

export const PRODUCTS: ProductItem[] = [
  // ==========================
  // META UPS (https://metaups.co.uk/Product.aspx?productID=2)
  // ==========================
  {
    id: 'meta-well-series',
    name: 'WELL Series',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'Line Interactive',
    topology: 'Line Interactive Technology UPS · Small Fit',
    capacityRange: '600VA – 3000VA',
    summary:
      'Compact Line Interactive UPS (600VA – 3000VA) with Small Fit footprint designed for workstations, POS terminals, office networks, and security electronics.',
    highlights: [
      'Technology: Line Interactive Technology UPS',
      'Small Fit compact enclosure for office & desktop setups',
      'Built-in AVR voltage stabilization and fast battery transfer',
    ],
    whatsInBox: 'Output Cable, User Manual',
    images: ['/assets/catalog/images/meta_img_1030.png', '/assets/catalog/images/meta_img_1031.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_18.pdf', label: 'WELL Series 600-3000VA' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1013',
  },
  {
    id: 'meta-easy-1-3kva',
    name: 'EASY Series (1000VA - 3000VA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line',
    topology: 'On Line Double Conversion · Rack-able · PF 1.0',
    capacityRange: '1000VA – 3000VA',
    summary:
      'Rack-able Double Conversion Online UPS with unity power factor (PF 1.0) protecting servers, workstations, and network racks with pure sine wave output.',
    highlights: [
      'True Online Double Conversion topology with PF 1.0',
      'Rack-able tower / rack installation flexibility',
      'Complete power management software included',
    ],
    whatsInBox: 'Input Power Cable, Output Power Cable, User Manual, Management Software',
    images: ['/assets/catalog/images/meta_img_1032.png', '/assets/catalog/images/meta_img_1033.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_2024.pdf', label: 'EASY Series 1000-3000VA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1014',
  },
  {
    id: 'meta-easy-rt-1-3kva',
    name: 'EASY RT Series (1000VA - 3000VA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line',
    topology: 'On Line Double Conversion Rackable · RT',
    capacityRange: '1000VA – 3000VA',
    summary:
      'Convertible Rack/Tower (RT) Online Double Conversion UPS (1000VA – 3000VA) engineered for enterprise server cabinets and telecom racks.',
    highlights: [
      'On Line Double Conversion Rackable architecture',
      'Rotatable rack/tower form factor for standard 19" cabinets',
      'Zero transfer time with microprocessor diagnostics',
    ],
    whatsInBox: 'User Manual, Cables, Management Software',
    images: ['/assets/catalog/images/meta_img_1034.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_2025.pdf', label: 'EASY RT Series 1000-3000VA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1015',
  },
  {
    id: 'meta-easy-6-10kva',
    name: 'EASY Series (6000VA - 10000VA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line',
    topology: 'On Line Double Conversion · High Capacity 1Ph',
    capacityRange: '6000VA – 10000VA (6 – 10 kVA)',
    summary:
      'High-capacity single-phase Online Double Conversion UPS (6–10 kVA) featuring terminal block wiring, EPO safety interface, and management software.',
    highlights: [
      'True Online Double Conversion for heavy single-phase loads',
      'Emergency Power Off (EPO) socket & terminal connection',
      'Continuous clean sine-wave regulation under unstable grids',
    ],
    whatsInBox: 'User Manual, Management Software, Terminal, EPO Socket',
    images: ['/assets/catalog/images/meta_img_1033.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_2026.pdf', label: 'EASY Series 6-10KVA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1016',
  },
  {
    id: 'meta-easy-rt-6-10kva',
    name: 'EASY RT Series (6000VA - 10000VA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line',
    topology: 'On Line Double Conversion Rack/Tower · 6–10 kVA',
    capacityRange: '6000VA – 10000VA (6 – 10 kVA)',
    summary:
      'Rack/Tower 6–10 kVA Online Double Conversion UPS crafted for server rooms, critical medical instrumentation, and core IT nodes.',
    highlights: [
      'True Online Double Conversion with EPO safety protection',
      'Flexible Rack/Tower mounting with high-efficiency conversion',
      'Includes management software & industrial terminal kit',
    ],
    whatsInBox: 'User Manual, Management Software, Terminal, EPO Socket',
    images: ['/assets/catalog/images/meta_img_1043.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_2027.pdf', label: 'EASY RT Series 6000-10000VA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1017',
  },
  {
    id: 'meta-easy-3-1-series',
    name: 'EASY 3/1 Series',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line',
    topology: 'On Line UPS · Three Phase In / Single Phase Out',
    capacityRange: '10 – 20 kVA',
    summary:
      'Three-phase input to single-phase output (3/1) Online Double Conversion UPS with DSP digital control, ECO mode, N+X redundancy, and generator compatibility.',
    highlights: [
      'N+X parallel redundancy & online double conversion with DSP control',
      'Wide input voltage range (120–276 Vac) & frequency tolerance; generator ready',
      'Output PF 0.9, ECO mode, Cold Start, & selectable battery group (16/18/20 pcs)',
      'Optional SNMP / Relay / Parallel cards and self-testing at startup',
    ],
    whatsInBox: 'User Manual, EPO Socket, USB Cable',
    images: ['/assets/catalog/images/meta_img_3053.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_4041.pdf', label: 'EASY 3/1 Series' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=3024',
  },
  {
    id: 'meta-easy-pro-eh5500',
    name: 'EASY PRO Series (EH5500)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line',
    topology: 'On Line Three-Level High Frequency · PF 1.0',
    capacityRange: '1 kVA – 10 kVA',
    summary:
      'High-frequency three-level DSP Online UPS with unity power factor (PF 1.0) and IGBT technology, neutralizing blackouts, sags, surges, and harmonics.',
    highlights: [
      'Rated power 1 kVA to 10 kVA with pure sine wave & 0ms transfer time',
      'Three-level IGBT DSP architecture with PF 1.0 & N+X parallel redundancy',
      'Compact lightweight chassis with LCD + LED dual status display',
    ],
    whatsInBox: 'User Manual, CD, USB Cable, RS232 Cable',
    images: ['/assets/catalog/images/meta_img_3045.png', '/assets/catalog/images/meta_img_3047.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_4039.pdf', label: 'EASY PRO 1KVA - 10KVA' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=4024',
  },
  {
    id: 'meta-power-dsp-10-40kva',
    name: 'POWER DSP Series (10 - 40 kVA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line Three Phase High Frequency',
    topology: 'On Line Three-Level DSP High Frequency · PF 1.0',
    capacityRange: '10 kVA – 40 kVA',
    summary:
      'Three-phase high-frequency three-level DSP Online Double Conversion UPS with unity power factor (PF 1.0) for medical labs, imaging, and commercial infrastructure.',
    highlights: [
      'Three-level IGBT high-frequency double conversion with PF 1.0',
      'DSP digital control for ultra-low input harmonic distortion',
      'Factory test sheet, management software & security door key included',
    ],
    whatsInBox: 'Installing & User Manual, Management Software, Test Sheet, Door Key',
    images: ['/assets/catalog/images/meta_img_1037.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_4034.pdf', label: 'POWER DSP Series 10-40KVA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1018',
  },
  {
    id: 'meta-power-dsp-50-200kva',
    name: 'POWER DSP Series (50 - 200 kVA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line Three Phase High Frequency',
    topology: 'On Line Three Phase High Frequency Double Conversion',
    capacityRange: '50 kVA – 200 kVA',
    summary:
      'Enterprise three-phase high-frequency DSP Online UPS (50–200 kVA) engineered for hospitals, automated factories, and central server rooms.',
    highlights: [
      'High-frequency 3-phase double conversion DSP power architecture',
      'Clean sinusoidal power delivery for MRI, CNC, and IT centers',
      'Includes installation manual, test sheet & management software',
    ],
    whatsInBox: 'Installing & User Manual, Management Software, Test Sheet, Door Key',
    images: ['/assets/catalog/images/meta_img_1038.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_2029.pdf', label: 'POWER DSP Series 50-200KVA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1023',
  },
  {
    id: 'meta-power-plus-10-200kva',
    name: 'POWER PLUS Series (10 - 200 kVA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line Three Phase Low Frequency',
    topology: 'On Line Three Phase Low Frequency Double Conversion',
    capacityRange: '10 – 200 kVA',
    summary:
      'Low-frequency transformer-based three-phase Online Double Conversion UPS (10–200 kVA) engineered for heavy industrial environments and high-inrush loads.',
    highlights: [
      'Low-frequency transformer isolation for industrial resilience',
      'Heavy-duty 3/3 Online Double Conversion architecture',
      'Supplied with OEM installation kit & factory test sheet',
    ],
    whatsInBox: 'Installing & User Manual, Management Software, Test Sheet, Door Key',
    images: ['/assets/catalog/images/meta_img_1035.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_3034.pdf', label: 'POWER PLUS Series 10-200KVA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1020',
  },
  {
    id: 'meta-power-plus-300-800kva',
    name: 'POWER PLUS Series (300 - 800 kVA)',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line Three Phase Low Frequency',
    topology: 'On Line Three Phase Low Frequency High Power',
    capacityRange: '300 – 800 kVA',
    summary:
      'Megawatt-class low-frequency three-phase Online Double Conversion UPS (300–800 kVA) built for large industrial plants, medical campuses, and utility substations.',
    highlights: [
      'High-capacity 300–800 kVA low-frequency industrial UPS frame',
      'Maximum short-circuit and overload ruggedness for factory lines',
      'Backed by factory test sheet & centralized software telemetry',
    ],
    whatsInBox: 'Installing & User Manual, Management Software, Test Sheet, Door Key',
    images: ['/assets/catalog/images/meta_img_1036.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_2031.pdf', label: 'POWER PLUS Series 300-800KVA' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1021',
  },
  {
    id: 'meta-power-mod-60-300kva',
    name: 'POWER MOD Series',
    category: 'meta',
    categoryLabel: 'META',
    subcategory: 'On Line Three Phase Modular',
    topology: 'On Line Three Phase Modular Double Conversion',
    capacityRange: '60 kVA – 300 kVA',
    summary:
      'Scalable modular three-phase Online Double Conversion UPS (60–300 kVA) allowing hot-swappable power expansion and minimal mean-time-to-repair.',
    highlights: [
      'Modular three-phase N+X scalable UPS frame (60–300 kVA)',
      'On Line Double Conversion for mission-critical IT & data centers',
      'Streamlined cabinet access with complete commissioning kit',
    ],
    whatsInBox: 'Installing & User Manual, Management Software, Test Sheet, Door Key',
    images: ['/assets/catalog/images/meta_img_1040.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/meta_pdf_2032.pdf', label: 'POWER MOD Series 60-300KVA ENG' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=1022',
  },

  // ==========================
  // DELTA (https://ecee-ups.com/brand.aspx?brandID=2)
  // ==========================
  {
    id: 'delta-micro-series',
    name: 'Delta Micro Series',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'UPS',
    topology: 'Line Interactive UPS',
    capacityRange: '600VA – 3000VA',
    summary:
      'Compact Delta Line Interactive UPS featuring Boost & Buck AVR, Cold Start, Modem/LAN surge protection, and USB/RS232 monitoring software.',
    highlights: [
      'AVR Boost and Buck voltage stabilization',
      'Cold start function & built-in self-diagnostic routine',
      'Smart RS232/USB management interface + Modem/LAN protection',
    ],
    whatsInBox: 'CD, Output Cable, User Manual',
    images: [
      '/assets/catalog/images/delta_img_11.png',
      '/assets/catalog/images/delta_img_12.png',
      '/assets/catalog/images/delta_img_13.png',
    ],
    pdfs: [{ url: '/assets/catalog/pdfs/delta_pdf_1011.pdf', label: 'Delta UPS Micro' }],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=20',
  },
  {
    id: 'delta-cl-series',
    name: 'Delta CL Series',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'UPS',
    topology: 'On Line Double Conversion · Tower, RT & Na+ Options',
    capacityRange: '1 kVA – 10 kVA',
    summary:
      'Versatile Delta Online Double Conversion family spanning 1–10 kVA in Tower, Rack/Tower (RT), and Na+ high-efficiency configurations with 6 technical datasheets.',
    highlights: [
      'True Online Double Conversion protection (1000VA – 10000VA)',
      'Available in Standard Tower, Rack-Tower (RT), and Na+ variants',
      'Pure sine-wave output tailored for IT servers, labs & clinics',
    ],
    images: [
      '/assets/catalog/images/delta_img_17.png',
      '/assets/catalog/images/delta_img_18.png',
      '/assets/catalog/images/delta_img_19.png',
      '/assets/catalog/images/delta_img_20.png',
    ],
    pdfs: [
      { url: '/assets/catalog/pdfs/delta_pdf_1023.pdf', label: 'Delta UPS CL1000-3000' },
      { url: '/assets/catalog/pdfs/delta_pdf_1024.pdf', label: 'Delta UPS CL6000-10000' },
      { url: '/assets/catalog/pdfs/delta_pdf_1025.pdf', label: 'Delta UPS CL1000-3000RT' },
      { url: '/assets/catalog/pdfs/delta_pdf_1026.pdf', label: 'Delta UPS CL6000-10000RT' },
      { url: '/assets/catalog/pdfs/delta_pdf_1028.pdf', label: 'CL1000-3000 Na+' },
      { url: '/assets/catalog/pdfs/delta_pdf_1029.pdf', label: 'CL6000-10000 Na+' },
    ],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=4',
  },
  {
    id: 'delta-superior-series',
    name: 'Delta Superior Series',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'UPS',
    topology: 'On Line High Frequency Three-Level Inverter',
    capacityRange: '10 kVA – 20 kVA (Catalog up to 40 kVA)',
    summary:
      'High-frequency three-level DSP Online Double Conversion UPS (0ms transfer, 3% THDi, PF 0.9) handling 100% unbalanced loads across 208–478 Vac input.',
    highlights: [
      '0ms transfer time, PFC technology, THDi ≤ 3%, & ECO energy saving',
      'Wide 208–478 Vac input (40–70 Hz), DC cold start & common battery bank',
      'USB / RS232 / RS485 / Parallel / Dry Contact ports + SNMP & EPO support',
    ],
    whatsInBox: 'User Manual, RS232 Cable, USB Cable',
    images: ['/assets/catalog/images/delta_cat_7.jpg'],
    pdfs: [{ url: '/assets/catalog/pdfs/delta_pdf_1027.pdf', label: 'Delta UPS Superior 10-40kVA' }],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=21',
  },
  {
    id: 'delta-ds-series',
    name: 'Delta DS Series',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'UPS',
    topology: 'On Line Double Conversion · Three Phase',
    capacityRange: '10 kVA – 800 kVA',
    summary:
      'Heavy-duty three-phase Delta Online Double Conversion lineup spanning DS Plus (10–200 kVA) and DSX (200–500 / 800 kVA) for large industrial & data sites.',
    highlights: [
      'Full 3-phase Double Conversion protection up to 800 kVA',
      'Dedicated DS Plus (10–200 kVA) and DSX (200–500 kVA) series',
      'High power density with intelligent battery & thermal management',
    ],
    images: ['/assets/catalog/images/delta_cat_7.jpg'],
    pdfs: [
      { url: '/assets/catalog/pdfs/delta_pdf_1033.pdf', label: 'Delta UPS DS Plus 10-200kVA' },
      { url: '/assets/catalog/pdfs/delta_pdf_1035.pdf', label: 'Delta UPS DSX 200-500kVA' },
    ],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=5',
  },
  {
    id: 'delta-dlt-series',
    name: 'Delta DLT Series',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'UPS',
    topology: 'On Line Double Conversion · 3Ph with Isolation Transformer',
    capacityRange: '10 kVA – 300 kVA',
    summary:
      'Three-phase Delta Online Double Conversion UPS with built-in galvanic isolation transformer protecting demanding industrial, medical, and motor loads.',
    highlights: [
      'Integrated galvanic isolation transformer on output',
      '3-phase Online Double Conversion (10–300 kVA)',
      'Clean noise immunity against harsh utility distortions',
    ],
    images: ['/assets/catalog/images/delta_cat_7.jpg'],
    pdfs: [{ url: '/assets/catalog/pdfs/delta_pdf_1036.pdf', label: 'Delta UPS DLT' }],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=6',
  },
  {
    id: 'delta-srv-stabilizer',
    name: 'Delta SRV Series Stabilizer',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'Stabilizer (AVR)',
    topology: 'Servo Motor AVR · Single & Three Phase',
    capacityRange: '1–50 kVA (1Ph) & 10–3000 kVA (3Ph)',
    summary:
      'Delta Servo Motor Automatic Voltage Regulator engineered for both single-phase (1–50 kVA) and mega three-phase industrial applications (up to 3000 kVA).',
    highlights: [
      'Precision servo-motor voltage regulation up to 3000 kVA (3Ph)',
      'Continuous duty protection for factory lines, HVAC & medical labs',
      'Overload and grid surge immunity',
    ],
    images: ['/assets/catalog/images/delta_cat_7.jpg'],
    pdfs: [{ url: '/assets/catalog/pdfs/delta_pdf_1030.pdf', label: 'Delta SRV Datasheet' }],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=8',
  },
  {
    id: 'delta-stk-stabilizer',
    name: 'Delta STK Series Stabilizer',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'Stabilizer (AVR)',
    topology: 'Static Electronic Voltage Regulator',
    capacityRange: '10 kVA – 2000 kVA',
    summary:
      'Solid-state Delta Static Voltage Regulator (10–2000 kVA) delivering ultra-fast wear-free voltage correction with zero moving mechanical parts.',
    highlights: [
      'High-speed static electronic SCR voltage regulation',
      'Zero moving parts for maintenance-free 24/7 operation',
      'Broad 10 kVA – 2000 kVA capacity coverage',
    ],
    images: ['/assets/catalog/images/delta_cat_7.jpg'],
    pdfs: [],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=9',
  },
  {
    id: 'delta-fc300-converter',
    name: 'Delta FC300 Series Frequency Converter',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'FC (Frequency Converter)',
    topology: 'Static Frequency Converter · 50Hz / 60Hz / 400Hz',
    capacityRange: '6 kVA – 600 kVA',
    summary:
      'Industrial Delta FC300 solid-state Frequency Converter (6–600 kVA) providing clean frequency & voltage conversion for specialized machinery and avionics/marine equipment.',
    highlights: [
      'Solid-state static frequency conversion (6 kVA – 600 kVA)',
      'Stable pure sine-wave output isolated from mains transients',
      'Engineered for imported machinery & precision testing benches',
    ],
    images: ['/assets/catalog/images/delta_cat_7.jpg'],
    pdfs: [],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=10',
  },
  {
    id: 'delta-sts-series',
    name: 'Delta STS Series Static Transfer Switch',
    category: 'delta',
    categoryLabel: 'DELTA',
    subcategory: 'STS (Static Transfer Switch)',
    topology: 'High-Speed Static Transfer Switch',
    capacityRange: '60 kVA – 300 kVA (16A – 120A)',
    summary:
      'Redundant Delta Static Transfer Switch (STS) providing sub-cycle seamless switching between two independent power sources for single-corded critical loads.',
    highlights: [
      'Automatic sub-cycle redundant power source transfer',
      'Covers rack-mount 16–25A and high-power 32–120A / 60–300 kVA',
      'Two dedicated technical datasheets for rack & industrial STS units',
    ],
    images: ['/assets/catalog/images/delta_cat_7.jpg'],
    pdfs: [
      { url: '/assets/catalog/pdfs/delta_pdf_1031.pdf', label: 'Delta STS 32-120A' },
      { url: '/assets/catalog/pdfs/delta_pdf_1032.pdf', label: 'Delta STS 16-25A' },
    ],
    sourceUrl: 'https://ecee-ups.com/Model.aspx?ModelID=11',
  },

  // ==========================
  // STABILIZER (https://metaups.co.uk/Product.aspx?productID=4)
  // ==========================
  {
    id: 'stab-rly-series',
    name: 'RLY Series Stabilizer',
    category: 'stabilizer',
    categoryLabel: 'STABILIZER',
    subcategory: 'RELAY TYPE',
    topology: 'Relay Technology Automatic Voltage Regulator',
    capacityRange: '1000VA – 10000VA',
    summary:
      'RLY Series Relay Type AVR (1000VA – 10000VA) with small footprint and high efficiency — ideal economical voltage protection for homes and small offices.',
    highlights: [
      'Relay Technology AVR with compact small footprint',
      'High efficiency operation against residential & office voltage swings',
      'Fast step voltage correction for appliances & office electronics',
    ],
    images: ['/assets/catalog/images/stab_img_35.png', '/assets/catalog/images/stab_img_36.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/stab_pdf_14.pdf', label: 'RLY Series Data Sheet' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=13',
  },
  {
    id: 'stab-srv-series',
    name: 'SRV Series Stabilizer',
    category: 'stabilizer',
    categoryLabel: 'STABILIZER',
    subcategory: 'SERVO MOTOR TYPE',
    topology: 'Servo Motor Technology AVR',
    capacityRange: '1 kVA – 2000 kVA',
    summary:
      'High-precision Servo Motor Technology Voltage Stabilizer (1–2000 kVA) engineered for medical diagnostic labs and heavy industrial machinery.',
    highlights: [
      'Servo Motor continuous smooth voltage regulation (1–2000 kVA)',
      'Perfect for sensitive medical imaging and industrial equipment',
      'High overload endurance with over/under-voltage protection',
    ],
    images: [
      '/assets/catalog/images/stab_img_31.png',
      '/assets/catalog/images/stab_img_37.png',
      '/assets/catalog/images/stab_img_38.png',
    ],
    pdfs: [{ url: '/assets/catalog/pdfs/stab_pdf_16.pdf', label: 'SERVO Series Data Sheet' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=14',
  },
  {
    id: 'stab-stc-series',
    name: 'STC Series Stabilizer',
    category: 'stabilizer',
    categoryLabel: 'STABILIZER',
    subcategory: 'STATIC TYPE',
    topology: 'Static Electronic Voltage Regulator',
    capacityRange: '1 kVA – 1000 kVA',
    summary:
      'Static Electronic Voltage Stabilizer (1–1000 kVA) engineered with zero mechanical wear for ultra-sensitive critical loads requiring rapid correction.',
    highlights: [
      'Static electronic topology with instant voltage response',
      'Zero carbon brushes or moving mechanical assemblies',
      'Tailored for critical medical, telecom & industrial automation loads',
    ],
    images: ['/assets/catalog/images/stab_img_33.png'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=15',
  },

  // ==========================
  // BATTERY (https://metaups.co.uk/Product.aspx?productID=1006)
  // ==========================
  {
    id: 'bat-12v-7ah',
    name: 'META Battery 12V 7Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (7Ah – 12Ah)',
    topology: 'SLA Sealed Lead Acid VRLA Battery',
    capacityRange: '12V 7Ah',
    summary:
      'Maintenance-free 12V 7Ah Sealed Lead Acid (SLA) battery for Line Interactive and compact Online UPS units.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 7Ah',
      'Valve-Regulated Sealed Lead Acid (VRLA / AGM) construction',
      'Leak-proof maintenance-free standby power performance',
    ],
    images: ['/assets/catalog/images/bat_card_2020.jpg'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/subProduct.aspx?subProductID=2020',
  },
  {
    id: 'bat-12v-9ah',
    name: 'META Battery 12V 9Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (7Ah – 12Ah)',
    topology: 'SLA Sealed Lead Acid VRLA Battery',
    capacityRange: '12V 9Ah',
    summary:
      'High-rate discharge 12V 9Ah Sealed Lead Acid (SLA) UPS battery delivering extended autonomy in standard 7Ah/9Ah rack footprints.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 9Ah',
      'Optimized for high-rate short-time UPS discharge',
      'Low self-discharge and long service float life',
    ],
    images: ['/assets/catalog/images/bat_card_2020.jpg'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/subProduct.aspx?subProductID=2021',
  },
  {
    id: 'bat-12v-12ah',
    name: 'META Battery 12V 12Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (7Ah – 12Ah)',
    topology: 'SLA Sealed Lead Acid VRLA Battery',
    capacityRange: '12V 12Ah',
    summary:
      'Heavy-duty 12V 12Ah Sealed Lead Acid (SLA) UPS battery designed for extended-runtime office and workstation UPS models.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 12Ah',
      'Maintenance-free AGM separator technology',
      'Consistent cyclic and standby UPS reliability',
    ],
    images: ['/assets/catalog/images/bat_card_2020.jpg'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/subProduct.aspx?subProductID=2022',
  },
  {
    id: 'bat-12v-18ah',
    name: 'META Battery 12V 18Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (18Ah – 65Ah)',
    topology: 'SLA Sealed Lead Acid VRLA Battery',
    capacityRange: '12V 18Ah',
    summary:
      'Medium-capacity 12V 18Ah Sealed Lead Acid (SLA) battery engineered for 3–10 kVA Online UPS cabinets and external battery banks.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 18Ah',
      'Factory technical datasheet included for runtime calculation',
      'Bolt-down terminal design for multi-cell UPS strings',
    ],
    whatsInBox: 'SLA Battery',
    images: ['/assets/catalog/images/bat_img_3051.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/bat_pdf_4042.pdf', label: 'Battery META 12V 18Ah' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=4029',
  },
  {
    id: 'bat-12v-28ah',
    name: 'META Battery 12V 28Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (18Ah – 65Ah)',
    topology: 'SLA Sealed Lead Acid VRLA Battery',
    capacityRange: '12V 28Ah',
    summary:
      'Industrial 12V 28Ah Sealed Lead Acid (SLA) battery crafted for three-phase Power DSP / Power Plus UPS cabinets and long-backup banks.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 28Ah',
      'High-rate discharge plate design with complete PDF datasheet',
      'Zero acid refill maintenance across service life',
    ],
    whatsInBox: 'SLA Battery',
    images: ['/assets/catalog/images/bat_img_3050.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/bat_pdf_4036.pdf', label: 'META BATTERY 12V 28Ah' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=4026',
  },
  {
    id: 'bat-12v-40ah',
    name: 'META Battery 12V 40Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (18Ah – 65Ah)',
    topology: 'SLA Sealed Lead Acid VRLA Battery',
    capacityRange: '12V 40Ah',
    summary:
      'High-endurance 12V 40Ah Sealed Lead Acid (SLA) battery for three-phase commercial and healthcare UPS battery banks.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 40Ah',
      'Reinforced ABS case and heavy copper terminals',
      'Downloadable official META 12V 40Ah specification sheet',
    ],
    whatsInBox: 'SLA Battery',
    images: ['/assets/catalog/images/bat_img_3049.png'],
    pdfs: [{ url: '/assets/catalog/pdfs/bat_pdf_4037.pdf', label: 'META BATTERY 12V 40Ah' }],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=4027',
  },
  {
    id: 'bat-12v-65ah',
    name: 'META Battery 12V 65Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (18Ah – 65Ah)',
    topology: 'SLA Sealed Lead Acid VRLA Battery',
    capacityRange: '12V 65Ah',
    summary:
      'Commercial-grade 12V 65Ah Sealed Lead Acid (SLA) battery delivering reliable extended backup autonomy for 10–120 kVA UPS installations.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 65Ah',
      'Dual official PDF specification sheets included',
      'Matched-batch cell consistency for parallel UPS strings',
    ],
    whatsInBox: 'SLA Battery',
    images: ['/assets/catalog/images/bat_img_3048.png'],
    pdfs: [
      { url: '/assets/catalog/pdfs/bat_pdf_4038.pdf', label: 'META BATTERY 12V 65Ah' },
    ],
    sourceUrl: 'https://metaups.co.uk/Model.aspx?ModelID=4028',
  },
  {
    id: 'bat-12v-100ah',
    name: 'META Battery 12V 100Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (100Ah – 200Ah)',
    topology: 'SLA Heavy-Duty Stationary Battery',
    capacityRange: '12V 100Ah',
    summary:
      'Heavy-duty 12V 100Ah Sealed Lead Acid (SLA) stationary battery engineered for high-power UPS banks, telecom shelters, and solar backup.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 100Ah',
      'Deep-discharge recovery and low internal resistance',
      'Designed for multi-string industrial UPS battery racks',
    ],
    images: ['/assets/catalog/images/bat_card_2020.jpg'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/subProduct.aspx?subProductID=2023',
  },
  {
    id: 'bat-12v-120ah',
    name: 'META Battery 12V 120Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (100Ah – 200Ah)',
    topology: 'SLA Heavy-Duty Stationary Battery',
    capacityRange: '12V 120Ah',
    summary:
      'High-capacity 12V 120Ah Sealed Lead Acid (SLA) battery providing sustained runtime for medium-to-large industrial UPS and DC power plants.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 120Ah',
      'Low self-discharge rate for reliable standby readiness',
      'Rugged housing with high-conductivity terminals',
    ],
    images: ['/assets/catalog/images/bat_card_2020.jpg'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/subProduct.aspx?subProductID=2024',
  },
  {
    id: 'bat-12v-150ah',
    name: 'META Battery 12V 150Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (100Ah – 200Ah)',
    topology: 'SLA Heavy-Duty Stationary Battery',
    capacityRange: '12V 150Ah',
    summary:
      'Industrial 12V 150Ah Sealed Lead Acid (SLA) battery built for data center UPS racks, surgical theaters, and continuous factory backup.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 150Ah',
      'Thick-grid alloy design for extended float design life',
      'Verified for high-current three-phase UPS discharge',
    ],
    images: ['/assets/catalog/images/bat_card_2020.jpg'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/subProduct.aspx?subProductID=2025',
  },
  {
    id: 'bat-12v-200ah',
    name: 'META Battery 12V 200Ah',
    category: 'battery',
    categoryLabel: 'BATTERY',
    subcategory: 'SLA Battery (100Ah – 200Ah)',
    topology: 'SLA Heavy-Duty Stationary Battery',
    capacityRange: '12V 200Ah',
    summary:
      'Maximum-capacity 12V 200Ah Sealed Lead Acid (SLA) battery delivering long-duration autonomy for 100–800 kVA industrial UPS systems.',
    highlights: [
      'Nominal Voltage & Capacity: 12V 200Ah',
      'Highest energy density 12V stationary block in the META range',
      'Maintenance-free VRLA design for critical energy storage',
    ],
    images: ['/assets/catalog/images/bat_card_2020.jpg'],
    pdfs: [],
    sourceUrl: 'https://metaups.co.uk/subProduct.aspx?subProductID=2026',
  },
];

export const MAINTENANCE_STAGES: MaintenanceStage[] = [
  {
    step: '01',
    title: 'Inspection',
    subtitle: 'Site Survey & Diagnostics',
    description:
      'Thorough on-site electrical and thermal assessment of your UPS units, battery banks, power quality, and connected load profiles.',
    deliverables: [
      'True-RMS load & harmonic measurement',
      'Battery internal resistance & capacity testing',
      'Detailed diagnostic report and risk assessment',
    ],
  },
  {
    step: '02',
    title: 'Supply',
    subtitle: 'Genuine Systems & Spare Parts',
    description:
      'Fast sourcing and delivery of certified UPS modules, IGBT power boards, cooling fans, stabilizers, and factory-fresh batteries.',
    deliverables: [
      '100% original OEM components and batteries',
      'Pre-delivery bench verification',
      'Compatibility matching for existing installations',
    ],
  },
  {
    step: '03',
    title: 'Execution',
    subtitle: 'Installation & Commissioning',
    description:
      'Clean mechanical and electrical execution by El Yousif field engineers—from cabling and earthing to full transfer load testing.',
    deliverables: [
      'Properly rated cabling, breakers, and battery racks',
      'Live mains-failure simulation & bypass verification',
      'On-site operator handover and safety briefing',
    ],
  },
  {
    step: '04',
    title: 'Technical Support',
    subtitle: 'Preventive Care & Rapid Response',
    description:
      'Ongoing scheduled preventive maintenance and direct engineering assistance to keep your critical operations running without interruption.',
    deliverables: [
      'Direct maintenance lines: 01099747704 / 01114440100',
      'Scheduled preventive cleaning & calibration visits',
      'Priority emergency troubleshooting across Egypt',
    ],
  },
];

export const WARRANTY_PILLARS: WarrantyPillar[] = [
  {
    code: '01',
    title: 'Full 3-Year Real Coverage',
    description:
      'Genuine 3-year warranty protection backing our UPS systems and engineered installations—written, documented, and honored without hidden exclusions.',
  },
  {
    code: '02',
    title: 'Genuine OEM Parts Only',
    description:
      'Every warranty replacement uses original factory-certified components, power boards, and fresh battery cells.',
  },
  {
    code: '03',
    title: 'Direct Field Engineering',
    description:
      'Support is handled directly by El Yousif technicians—not third-party subcontractors—ensuring accountable response times.',
  },
  {
    code: '04',
    title: 'Preventive Checkups Included',
    description:
      'Periodic diagnostic checks during the warranty period verify battery health, thermal margins, and clean firmware operation.',
  },
];

export const CLIENT_SECTORS: ClientSector[] = [
  {
    id: 'healthcare',
    sector: 'Healthcare & Medical Centers',
    clients: [
      'Diagnostic Radiology & MRI Centers',
      'Private Surgical Hospitals & ICU Units',
      'Clinical Pathology Laboratories',
    ],
    systemsDeployed: 'META Power DSP & Delta Online UPS (10 – 200 kVA)',
  },
  {
    id: 'industrial',
    sector: 'Manufacturing & Industrial Plants',
    clients: [
      'Automated Packaging & CNC Production Lines',
      'Food & Pharmaceutical Processing Facilities',
      'Plastic Injection & Textile Factories',
    ],
    systemsDeployed: 'META Power Plus, Delta DS/DLT UPS & Servo Voltage Stabilizers',
  },
  {
    id: 'it-finance',
    sector: 'Data Centers, Banking & Telecom',
    clients: [
      'Enterprise Server Rooms & Cloud Racks',
      'Financial Branch Networks & ATM Hubs',
      'ISP Core Routing & Switching Facilities',
    ],
    systemsDeployed: 'META Power Mod N+X Modular UPS, Delta STS & VRLA Banks',
  },
  {
    id: 'commercial',
    sector: 'Corporate Offices & Commercial Hubs',
    clients: [
      'Administrative Headquarters & Engineering Firms',
      'Retail Chains, POS Networks & Security Systems',
      'Educational Campuses & Research Institutes',
    ],
    systemsDeployed: 'META Well / Easy Series & Delta Micro / CL Series',
  },
];

export const OFFERS: OfferItem[] = [
  {
    id: 'offer-site-audit',
    code: 'Offer 01',
    category: 'Engineering & Inspection',
    title: 'Complimentary Site Survey & Load Assessment',
    eligibility: 'Factories · Hospitals · Server Rooms',
    summary:
      'On-site power quality check, True-RMS load measurement, and battery capacity diagnostics conducted by El Yousif field engineers before system sizing.',
    includes: [
      'Full electrical load profiling and backup runtime calculation',
      'Existing UPS and battery bank health evaluation',
      'Written engineering recommendation with zero obligation',
    ],
  },
  {
    id: 'offer-turnkey-bundle',
    code: 'Offer 02',
    category: 'UPS + Stabilizer + Battery',
    title: 'Turnkey Power Protection Bundle Package',
    eligibility: 'META · Delta · Stabilizers · Batteries',
    summary:
      'Integrated supply and execution package combining your matched UPS system, voltage stabilizer, and VRLA battery bank with complete commissioning.',
    includes: [
      'Matched cabling, DC protection breakers, and heavy-duty racks',
      'Professional installation and live mains-failure transfer testing',
      'Backed by our real 3-year written warranty coverage',
    ],
  },
  {
    id: 'offer-warranty-care',
    code: 'Offer 03',
    category: '3-Year Warranty & Preventive Care',
    title: 'Extended Preventive Checkups & Priority Support',
    eligibility: 'New & Existing Commercial Installations',
    summary:
      'Scheduled preventive maintenance visits paired with rapid field engineering response to eliminate unexpected downtime across your critical loads.',
    includes: [
      'Scheduled thermal, harmonic, and battery impedance checks',
      'Genuine OEM spare parts availability and priority dispatch',
      'Direct support via 01099747704 / 01114440100 & WhatsApp',
    ],
  },
  {
    id: 'offer-battery-upgrade',
    code: 'Offer 04',
    category: 'Battery Bank Renewal',
    title: 'Certified UPS Battery Bank Replacement Program',
    eligibility: 'All UPS Brands & Capacities',
    summary:
      'Refresh aging UPS battery banks with factory-fresh high-rate AGM/SLA cells (7Ah to 200Ah), complete with load-bank testing and safe old-cell disposal.',
    includes: [
      'Fresh matched-batch 12V / 2V industrial UPS batteries',
      'Charger voltage calibration and runtime verification test',
      'Rapid execution with minimal interruption to operations',
    ],
  },
];
