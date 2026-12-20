export interface LanguageOption {
  code: string;
  label: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const WORLD_LANGUAGES: LanguageOption[] = [
  { code: 'en', label: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', label: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'es', label: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'de', label: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'tr', label: 'Turkish', nativeName: 'Türkçe', dir: 'ltr' },
  { code: 'zh', label: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ru', label: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'pt', label: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'it', label: 'Italian', nativeName: 'Italiano', dir: 'ltr' },
  { code: 'ja', label: 'Japanese', nativeName: '日本語', dir: 'ltr' },
  { code: 'ko', label: 'Korean', nativeName: '한국어', dir: 'ltr' },
  { code: 'id', label: 'Indonesian', nativeName: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'ur', label: 'Urdu', nativeName: 'اردو', dir: 'rtl' },
];

export interface UIStrings {
  nav: {
    home: string;
    about: string;
    products: string;
    offers: string;
    maintenance: string;
    clients: string;
    contacts: string;
    downloads: string;
    whatsapp: string;
    rate: string;
  };
  hero: {
    kicker: string;
    subtitle: string;
    exploreProducts: string;
    installApp: string;
    facebookPage: string;
    browseSections: string;
    openPage: string;
    hqLocation: string;
    rateHq: string;
    ratePrompt: string;
    metricWarrantyLabel: string;
    metricRangeLabel: string;
    metricHoursValue: string;
    metricHoursLabel: string;
    metricWhatsAppLabel: string;
  };
  about: {
    kicker: string;
    title: string;
    p1: string;
    p2: string;
    warrantyKicker: string;
    warrantyTitle: string;
    warrantySubtitle: string;
    askWarranty: string;
  };
  products: {
    kicker: string;
    title: string;
    subtitle: string;
    catAll: string;
    catMeta: string;
    catDelta: string;
    catStabilizer: string;
    catBattery: string;
    catSolar: string;
    allSubcategories: string;
    downloadCatalog: string;
    whatsInBoxLabel: string;
    searchPlaceholder: string;
    noMatchTitle: string;
    noMatchSubtitle: string;
    solarEmptyTitle: string;
    solarEmptySubtitle: string;
    showAll: string;
    whatsappInquiry: string;
    add: string;
    qtyLabel: string;
    cartSummaryTitle: string;
    clearCart: string;
    sendCartWhatsApp: string;
  };
  offers: {
    title: string;
    empty: string;
  };
  maintenance: {
    kicker: string;
    title: string;
    subtitle: string;
    bookWhatsApp: string;
    stageWord: string;
    linesTitle: string;
    linesSubtitle: string;
  };
  clients: {
    kicker: string;
    title: string;
    subtitle: string;
    discussFacility: string;
    deployedSystems: string;
  };
  contacts: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryLine: string;
    primaryDesc: string;
    chatWhatsApp: string;
    callDirect: string;
    copyNumber: string;
    copied: string;
    salesTitle: string;
    salesDesc: string;
    call: string;
    maintTitle: string;
    maintDesc: string;
    hoursTitle: string;
    hqTitle: string;
    addressLabel: string;
    locationLinkLabel: string;
    openMaps: string;
    rateBtn: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    phoneLabel: string;
    topicLabel: string;
    detailsLabel: string;
    prepareBtn: string;
    readyMsg: string;
    sendBtn: string;
    openLink: string;
    openLocation: string;
    saveQr: string;
    facebookTitle: string;
    openFacebook: string;
  };
  footer: {
    tagline: string;
    hq: string;
    facebook: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    welcome: string;
    placeholder: string;
    thinking: string;
    addedToCart: string;
    removedFromCart: string;
    cartCleared: string;
    stop: string;
    cartLabel: string;
    prompt1: string;
    prompt2: string;
    prompt3: string;
  };
  languageModal: {
    anyLanguageLabel: string;
    anyLanguagePlaceholder: string;
    applyBtn: string;
    translating: string;
  };
  bottomCart: {
    selectedLabel: string;
    unitsLabel: string;
    emptyLabel: string;
    viewCart: string;
    hideCart: string;
    browseProducts: string;
    drawerTitle: string;
  };
  downloads: {
    kicker: string;
    title: string;
    subtitle: string;
    androidTitle: string;
    androidDesc: string;
    androidFormat: string;
    windowsTitle: string;
    windowsDesc: string;
    windowsFormat: string;
    iosTitle: string;
    iosDesc: string;
    iosFormat: string;
    downloadNow: string;
    directLinkLabel: string;
  };
}

export const EN_STRINGS: UIStrings = {
  nav: {
    home: 'Home',
    about: 'About Youssef',
    products: 'Products',
    offers: 'Offers',
    maintenance: 'Maintenance',
    clients: 'Clients List',
    contacts: 'Contacts',
    downloads: 'Download',
    whatsapp: 'WhatsApp',
    rate: 'Rate',
  },
  hero: {
    kicker: 'ELYOSSIF Electronic Group · Since 1990 · Techno Power',
    subtitle:
      'Unexpected power problems can be very expensive and need to be secured very professionally. ELYOSSIF Electronic Group, one of the Egyptians leading power solution specialist, is established in 1990 with the aim of designing and building industrial electronic systems.',
    exploreProducts: 'Explore Products',
    installApp: 'Install App',
    facebookPage: 'Official Facebook',
    browseSections: 'Browse Site Sections',
    openPage: 'Open page',
    hqLocation: 'Al Haram, Giza · Egypt',
    rateHq: 'Rate on Maps',
    ratePrompt: 'Visited El Yousif HQ in Al Haram? Leave your rating & review directly on Google Maps.',
    metricWarrantyLabel: 'Real Written Warranty Coverage',
    metricRangeLabel: 'META, DELTA, Stabilizers & Batteries',
    metricHoursValue: 'Sat – Thu',
    metricHoursLabel: '9:00 AM – 5:00 PM · Fri Off',
    metricWhatsAppLabel: 'Direct Engineering & Sales WhatsApp',
  },
  about: {
    kicker: '01. About Youssef',
    title: 'ELYOSSIF Electronic Group (Techno Power)',
    p1: 'ELYOSSIF Electronic Group (Techno power brand name) is an official ISO certified company. The company has also Gost, Soncap, and CE certifications. All the ELYOSSIF Electronic Group (Techno power brand name) products are designed and produced with the worldwide quality understanding and ISO rules.',
    p2: 'Backed by our specialized Research & Development centre with DSP single-phase rewards (2000 & 2002) and 3-phase IGBT rectifier UPS reward (2005).',
    warrantyKicker: 'Real 3-Year Warranty',
    warrantyTitle: 'Three Years of Genuine, Documented Protection',
    warrantySubtitle:
      'Every qualifying El Yousif system and installation is backed by a real 3-year warranty covering genuine hardware, engineering workmanship, and direct technician dispatch.',
    askWarranty: 'Ask About Warranty Terms',
  },
  products: {
    kicker: '02. Products',
    title: 'META, DELTA, Stabilizers & Battery Systems',
    subtitle:
      'Explore our full lineup across META UPS systems, DELTA power solutions, Voltage Stabilizers (AVR), and Batteries with technical details and downloadable PDF datasheets.',
    catAll: 'All Products',
    catMeta: 'META',
    catDelta: 'DELTA',
    catStabilizer: 'STABILIZER',
    catBattery: 'BATTERY',
    catSolar: 'Solar Energy',
    allSubcategories: 'All Subcategories',
    downloadCatalog: 'Download PDF Catalog',
    whatsInBoxLabel: "What's in the box",
    searchPlaceholder: 'Search series, model, or kVA...',
    noMatchTitle: 'No products matched your search query.',
    noMatchSubtitle: 'Try clearing the search input or switching back to all product categories.',
    solarEmptyTitle: 'Solar Energy solutions are available on direct inquiry.',
    solarEmptySubtitle:
      'Contact our engineering team directly on WhatsApp for solar inverters, solar power systems, and deep-cycle batteries.',
    showAll: 'Show All Products',
    whatsappInquiry: 'WhatsApp Inquiry',
    add: 'Add',
    qtyLabel: 'Qty (up to 100,000)',
    cartSummaryTitle: 'Selected Products in Inquiry Cart',
    clearCart: 'Clear cart',
    sendCartWhatsApp: 'Send Cart on WhatsApp',
  },
  offers: {
    title: 'Offers',
    empty: 'No current offers available at the moment.',
  },
  maintenance: {
    kicker: '03. Maintenance',
    title: 'Structured 4-Stage Maintenance & Field Engineering',
    subtitle:
      'From diagnostic inspection to full execution and ongoing technical support, our maintenance workflow keeps your power protection operating at peak reliability.',
    bookWhatsApp: 'Book Maintenance via WhatsApp',
    stageWord: 'Stage',
    linesTitle: 'Direct Maintenance & Technical Support Lines',
    linesSubtitle: 'Call our dedicated maintenance engineers directly or message us on WhatsApp.',
  },
  clients: {
    kicker: '04. Clients List',
    title: 'Trusted Across Critical Industries & Facilities',
    subtitle:
      'El Yousif delivers uninterrupted power protection tailored to the operational demands of healthcare, industrial manufacturing, IT infrastructure, and commercial enterprises.',
    discussFacility: 'Discuss Your Facility',
    deployedSystems: 'Deployed Systems',
  },
  contacts: {
    kicker: '05. Contacts',
    title: 'Direct Channels, Headquarters & WhatsApp Support',
    subtitle:
      'Reach our Sales, Maintenance, or Engineering teams directly by phone, email, or via our primary WhatsApp line.',
    primaryLine: 'Primary WhatsApp & Direct Line',
    primaryDesc:
      'Message us directly on WhatsApp for product selection, technical specifications, 3-year warranty questions, or urgent site support.',
    chatWhatsApp: 'Chat on WhatsApp',
    callDirect: 'Call Direct',
    copyNumber: 'Copy Number',
    copied: 'Copied',
    salesTitle: 'Sales Department',
    salesDesc:
      'UPS sizing, quotations, Well / Easy / Power series, Ablerex, Delta, stabilizers, and batteries.',
    call: 'Call',
    maintTitle: 'Maintenance & Support',
    maintDesc:
      'Site inspections, spare parts supply, execution scheduling, and 3-year warranty service.',
    hoursTitle: 'Working Hours',
    hqTitle: 'Headquarters',
    addressLabel: 'Address',
    locationLinkLabel: 'Location Link',
    openMaps: 'Open Location on Google Maps',
    rateBtn: 'Rate Us on Google Maps',
    formTitle: 'Prepare a Direct WhatsApp Inquiry',
    formSubtitle: 'Fill in your requirements below to generate a structured message ready to send.',
    nameLabel: 'Name / Company',
    phoneLabel: 'Phone Number (Optional)',
    topicLabel: 'Inquiry Type',
    detailsLabel: 'Project / Load Details',
    prepareBtn: 'Prepare WhatsApp Message',
    readyMsg: 'Your message is ready. Click below to open WhatsApp and send directly:',
    sendBtn: 'Send on WhatsApp',
    openLink: 'Open Link',
    openLocation: 'Open Location',
    saveQr: 'Save QR',
    facebookTitle: 'Official Facebook Page',
    openFacebook: 'Visit Official Facebook',
  },
  footer: {
    tagline: 'Uninterruptible Energy',
    hq: 'Al Haram HQ',
    facebook: 'Facebook',
  },
  assistant: {
    title: 'El Yousif Assistant',
    subtitle: 'All World Languages · El Yousif App Only',
    welcome:
      'Welcome to El Yousif Smart Assistant! Ask me in ANY world language (Arabic, English, Hindi, French, Spanish, etc.) about META, DELTA, Stabilizer & Battery models, downloadable catalogs, adding up to 100,000 units to your cart, maintenance, 3-year warranty, or contacts.',
    placeholder: 'Ask in any language about El Yousif...',
    thinking: 'Thinking...',
    addedToCart: 'Added to cart',
    removedFromCart: 'Removed from cart',
    cartCleared: 'Cart cleared.',
    stop: 'Stop',
    cartLabel: 'Cart',
    prompt1: 'Compare META and DELTA UPS systems for a clinic?',
    prompt2: 'Add 5 META POWER DSP 10-40 kVA units to cart',
    prompt3: 'Company phone numbers, Facebook & location?',
  },
  languageModal: {
    anyLanguageLabel: 'Any other world language',
    anyLanguagePlaceholder: 'Type language (e.g. Hindi, Swahili, Thai...)',
    applyBtn: 'Apply',
    translating: 'Translating...',
  },
  bottomCart: {
    selectedLabel: 'Selected in Cart',
    unitsLabel: 'units',
    emptyLabel: 'No products selected in cart yet',
    viewCart: 'View Cart',
    hideCart: 'Hide Cart',
    browseProducts: 'Browse Products',
    drawerTitle: 'Selected Products in Inquiry Cart',
  },
  downloads: {
    kicker: 'App Downloads',
    title: 'Download the El Yousif App',
    subtitle:
      'Choose your platform below to download the official El Yousif application package directly for Android, Windows, or iOS.',
    androidTitle: 'Android Version',
    androidDesc: 'Direct installation package (APK) for Android smartphones and tablets.',
    androidFormat: 'Android (.apk)',
    windowsTitle: 'Windows Version',
    windowsDesc: 'Desktop application archive for Windows PCs and workstations.',
    windowsFormat: 'Windows (.zip)',
    iosTitle: 'iOS Version (iPhone)',
    iosDesc: 'Application package archive designed for iPhone and iPad devices.',
    iosFormat: 'iPhone / iOS (.zip)',
    downloadNow: 'Download Now',
    directLinkLabel: 'Direct Link',
  },
};

export const BUILTIN_TRANSLATIONS: Record<string, UIStrings> = {
  en: EN_STRINGS,
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'عن اليوسف',
      products: 'المنتجات',
      offers: 'العروض',
      maintenance: 'الصيانة',
      clients: 'قائمة العملاء',
      contacts: 'تواصل معنا',
      downloads: 'التحميل',
      whatsapp: 'واتساب',
      rate: 'ريت',
    },
    hero: {
      kicker: 'ELYOSSIF Electronic Group · Since 1990 · Techno Power',
      subtitle:
        'Unexpected power problems can be very expensive and need to be secured very professionally. ELYOSSIF Electronic Group, one of the Egyptians leading power solution specialist, is established in 1990.',
      exploreProducts: 'تصفح المنتجات',
      installApp: 'تثبيت التطبيق',
      facebookPage: 'صفحتنا على فيسبوك',
      browseSections: 'تصفح أقسام الموقع',
      openPage: 'فتح القسم',
      hqLocation: 'الهرم، الجيزة · مصر',
      rateHq: 'ريت · قيّمنا على الخريطة',
      ratePrompt: 'زرت مقر شركة اليوسف في الهرم؟ اضغط ريت لفتح خرائط جوجل على التقييمات والتعليقات فوراً.',
      metricWarrantyLabel: 'ضمان حقيقي موثق',
      metricRangeLabel: 'META و DELTA ومثبتات وبطاريات',
      metricHoursValue: 'السبت – الخميس',
      metricHoursLabel: '9:00 ص – 5:00 م · الجمعة إجازة',
      metricWhatsAppLabel: 'واتساب المبيعات والهندسة المباشر',
    },
    about: {
      kicker: '01. عن اليوسف',
      title: 'ELYOUSIF · مواصفات أجهزة مانع انقطاع التيار الكهربي UPS',
      p1: 'ELYOSSIF Electronic Group (Techno power) معتمدة رسمياً بشهادات الجودة العالمية ISO و Gost و Soncap و CE.',
      p2: 'فريق البحث والتطوير R&D طوّر أجيال الـ UPS بتقنية DSP والحاصلة على جوائز الابتكار التكنولوجي أعوام 2000 و 2002 و 2005.',
      warrantyKicker: 'ضمان حقيقي 3 سنوات',
      warrantyTitle: 'ثلاث سنوات من الحماية الحقيقية الموثقة',
      warrantySubtitle:
        'كل نظام وتركيب مؤهل من El Yousif مدعوم بضمان حقيقي لمدة 3 سنوات يشمل القطع الأصلية وجودة التركيب والدعم الميداني المباشر.',
      askWarranty: 'استفسر عن شروط الضمان',
    },
    products: {
      kicker: '02. المنتجات',
      title: 'META و DELTA ومثبتات الجهد والبطاريات',
      subtitle:
        'استعرض كل أقسام المنتجات: META و DELTA و STABILIZER و BATTERY بكامل الفئات الفرعية والمواصفات والصور والكتالوجات بصيغة PDF.',
      catAll: 'كل المنتجات',
      catMeta: 'META',
      catDelta: 'DELTA',
      catStabilizer: 'STABILIZER',
      catBattery: 'BATTERY',
      catSolar: 'Solar Energy',
      allSubcategories: 'كل الأقسام الفرعية',
      downloadCatalog: 'تحميل الكتالوج PDF',
      whatsInBoxLabel: 'محتويات العلبة',
      searchPlaceholder: 'ابحث باسم الجهاز أو القدرة...',
      noMatchTitle: 'لا توجد منتجات مطابقة لبحثك.',
      noMatchSubtitle: 'جرّب مسح نص البحث أو العودة إلى كل المنتجات.',
      solarEmptyTitle: 'قسم Solar Energy متاح للاستفسار الهندسي المباشر.',
      solarEmptySubtitle:
        'تواصل معنا مباشرة عبر واتساب لتحديد أنظمة الطاقة الشمسية والعاكسات والبطاريات المناسبة لمشروعك.',
      showAll: 'عرض كل المنتجات',
      whatsappInquiry: 'استفسار واتساب',
      add: 'إضافة',
      qtyLabel: 'الكمية (حتى 100,000)',
      cartSummaryTitle: 'المنتجات المختارة في السلة',
      clearCart: 'إفراغ السلة',
      sendCartWhatsApp: 'إرسال السلة عبر واتساب',
    },
    offers: {
      title: 'العروض',
      empty: 'لا توجد عروض متاحة في الوقت الحالي.',
    },
    maintenance: {
      kicker: '03. الصيانة',
      title: 'منظومة الصيانة الهندسية في 4 مراحل',
      subtitle:
        'من المعاينة والتشخيص إلى التوريد والتنفيذ والدعم الفني المستمر للحفاظ على كفاءة أنظمة الطاقة لديك.',
      bookWhatsApp: 'حجز صيانة عبر واتساب',
      stageWord: 'مرحلة',
      linesTitle: 'أرقام الصيانة والدعم الفني المباشر',
      linesSubtitle: 'اتصل بمهندسي الصيانة مباشرة أو تواصل معنا عبر واتساب.',
    },
    clients: {
      kicker: '04. قائمة العملاء',
      title: 'ثقة كبرى القطاعات والمؤسسات الحيوية',
      subtitle:
        'تقدم El Yousif حلول حماية الطاقة للمستشفيات والمصانع ومراكز البيانات والشركات في مختلف القطاعات.',
      discussFacility: 'ناقش احتياج منشأتك',
      deployedSystems: 'الأنظمة المستخدمة',
    },
    contacts: {
      kicker: '05. تواصل معنا',
      title: 'قنوات التواصل المباشر، المقر الرئيسي ودعم واتساب',
      subtitle: 'تواصل مباشرة مع فريق المبيعات أو الصيانة أو الهندسة عبر الهاتف أو البريد أو واتساب.',
      primaryLine: 'رقم الواتساب والخط المباشر الرئيسي',
      primaryDesc:
        'راسلنا مباشرة على واتساب لاختيار الأجهزة، المواصفات الفنية، استفسارات الضمان أو الدعم العاجل.',
      chatWhatsApp: 'محادثة واتساب',
      callDirect: 'اتصال مباشر',
      copyNumber: 'نسخ الرقم',
      copied: 'تم النسخ',
      salesTitle: 'قسم المبيعات',
      salesDesc: 'تحديد السعات وعروض الأسعار لجميع أنظمة UPS والمثبتات والبطاريات.',
      call: 'اتصال',
      maintTitle: 'الصيانة والدعم الفني',
      maintDesc: 'المعاينات الميدانية، قطع الغيار الأصلية، التركيب وخدمة ضمان 3 سنوات.',
      hoursTitle: 'مواعيد العمل',
      hqTitle: 'المقر الرئيسي',
      addressLabel: 'العنوان',
      locationLinkLabel: 'رابط الموقع',
      openMaps: 'فتح الموقع على خرائط جوجل',
      rateBtn: 'ريت — قيّم المقر على جوجل مابس',
      formTitle: 'تجهيز رسالة واتساب مباشرة',
      formSubtitle: 'أدخل بيانات طلبك لتجهيز رسالة جاهزة للإرسال مباشرة.',
      nameLabel: 'الاسم / الشركة',
      phoneLabel: 'رقم الهاتف (اختياري)',
      topicLabel: 'نوع الاستفسار',
      detailsLabel: 'تفاصيل المشروع أو الأحمال',
      prepareBtn: 'تجهيز رسالة واتساب',
      readyMsg: 'رسالتك جاهزة، اضغط أدناه لفتح واتساب والإرسال:',
      sendBtn: 'إرسال عبر واتساب',
      openLink: 'فتح الرابط',
      openLocation: 'فتح الموقع',
      saveQr: 'حفظ QR',
      facebookTitle: 'الصفحة الرسمية على فيسبوك',
      openFacebook: 'فتح صفحة فيسبوك الرسمية',
    },
    footer: {
      tagline: 'طاقة مستمرة بلا انقطاع',
      hq: 'مقر الهرم الرئيسي',
      facebook: 'فيسبوك',
    },
    assistant: {
      title: 'مساعد El Yousif الذكي',
      subtitle: 'يدعم كل لغات العالم · تطبيق El Yousif فقط',
      welcome:
        'أهلاً بك في مساعد El Yousif الذكي! تقدر تكلمني بأي لغة في العالم (عربي، إنجليزي، هندي، فرنسي...) عن أجهزة META و DELTA و STABILIZER و BATTERY والكتالوجات، أو إضافة حتى 100,000 جهاز للسلة، الصيانة، الضمان، أو الأرقام والفيسبوك.',
      placeholder: 'اكتب بأي لغة عن تطبيق El Yousif...',
      thinking: 'جاري التفكير...',
      addedToCart: 'تمت الإضافة للسلة',
      removedFromCart: 'تمت الإزالة من السلة',
      cartCleared: 'تم إفراغ السلة.',
      stop: 'إيقاف',
      cartLabel: 'السلة',
      prompt1: 'إيه الفرق بين أجهزة META و DELTA للعيادات؟',
      prompt2: 'أضف 5 أجهزة META POWER DSP للسلة',
      prompt3: 'أرقام الشركة وصفحة الفيسبوك والموقع فين؟',
    },
    languageModal: {
      anyLanguageLabel: 'أي لغة أخرى في العالم',
      anyLanguagePlaceholder: 'اكتب اسم اللغة (مثل: الهندية، الصينية...)',
      applyBtn: 'تطبيق',
      translating: 'جاري الترجمة...',
    },
    bottomCart: {
      selectedLabel: 'في السلة',
      unitsLabel: 'وحدة',
      emptyLabel: 'لم يتم اختيار منتجات في السلة بعد',
      viewCart: 'عرض السلة',
      hideCart: 'إخفاء السلة',
      browseProducts: 'تصفح المنتجات',
      drawerTitle: 'المنتجات المختارة في السلة',
    },
    downloads: {
      kicker: 'التحميل والتثبيت',
      title: 'تحميل تطبيق اليوسف على جهازك',
      subtitle:
        'اختر نظام التشغيل المناسب لجهازك لتحميل النسخة الرسمية من تطبيق شركة اليوسف مباشرةً للأندرويد أو الويندوز أو الآيفون.',
      androidTitle: 'نسخة الأندرويد (Android)',
      androidDesc: 'ملف التثبيت المباشر APK لهواتف وأجهزة الأندرويد.',
      androidFormat: 'Android (.apk)',
      windowsTitle: 'نسخة الويندوز (Windows)',
      windowsDesc: 'نسخة سطح المكتب المضغوطة لأجهزة الكمبيوتر واللاب توب بنظام ويندوز.',
      windowsFormat: 'Windows (.zip)',
      iosTitle: 'نسخة الآيفون (iOS)',
      iosDesc: 'حزمة التطبيق المخصصة لهواتف الآيفون وأجهزة iOS.',
      iosFormat: 'iPhone / iOS (.zip)',
      downloadNow: 'تحميل الآن',
      directLinkLabel: 'الرابط المباشر',
    },
  },
  hi: {
    nav: {
      home: 'होम',
      about: 'हमारे बारे में',
      products: 'उत्पाद',
      offers: 'ऑफ़र',
      maintenance: 'मेंटेनेंस',
      clients: 'ग्राहक सूची',
      contacts: 'संपर्क',
      downloads: 'डाउनलोड',
      whatsapp: 'व्हाट्सएप',
      rate: 'रेट',
    },
    hero: {
      kicker: 'ELYOSSIF Electronic Group · Since 1990 · Techno Power',
      subtitle:
        'ELYOSSIF Electronic Group, 1990 में स्थापित मिस्र की अग्रणी औद्योगिक पावर समाधान कंपनी है, जो UPS, वोल्टेज रेगुलेटर, बैटरी चार्जर और 19-इंच रैक सिस्टम बनाती है।',
      exploreProducts: 'उत्पाद देखें',
      installApp: 'ऐप इंस्टॉल करें',
      facebookPage: 'आधिकारिक फेसबुक',
      browseSections: 'साइट अनुभाग देखें',
      openPage: 'पेज खोलें',
      hqLocation: 'अल हरम, गीज़ा · मिस्र',
      rateHq: 'मैप्स पर रेट करें',
      ratePrompt: 'अल हरम में El Yousif मुख्यालय गए हैं? गूगल मैप्स पर अपनी रेटिंग और कमेंट दें।',
      metricWarrantyLabel: '3 साल की वास्तविक लिखित वारंटी',
      metricRangeLabel: 'META, DELTA, स्टेबलाइज़र और बैटरी',
      metricHoursValue: 'शनि – गुरु',
      metricHoursLabel: 'सुबह 9:00 – शाम 5:00 · शुक्र बंद',
      metricWhatsAppLabel: 'सीधा इंजीनियरिंग और सेल्स व्हाट्सएप',
    },
    about: {
      kicker: '01. हमारे बारे में',
      title: 'ELYOSSIF Electronic Group (Techno Power)',
      p1: 'ELYOSSIF Electronic Group आधिकारिक रूप से ISO, Gost, Soncap और CE प्रमाणित कंपनी है।',
      p2: 'हमारे अनुसंधान और विकास (R&D) केंद्र ने DSP सिंगल-फेज़ UPS (2000 और 2002 पुरस्कार) तथा 3-फेज़ IGBT रेक्टिफायर UPS (2005 पुरस्कार) विकसित किए हैं।',
      warrantyKicker: 'वास्तविक 3-वर्षीय वारंटी',
      warrantyTitle: 'तीन साल की वास्तविक और लिखित सुरक्षा',
      warrantySubtitle:
        'El Yousif का हर सिस्टम असली OEM पार्ट्स और सीधी इंजीनियरिंग सहायता के साथ 3 साल की वारंटी से सुरक्षित है।',
      askWarranty: 'वारंटी शर्तें पूछें',
    },
    products: {
      kicker: '02. उत्पाद',
      title: 'META, DELTA, स्टेबलाइज़र और बैटरी सिस्टम',
      subtitle:
        'META, DELTA, STABILIZER और BATTERY श्रेणियों के सभी मॉडल, चित्र, तकनीकी विवरण और PDF कैटलॉग देखें।',
      catAll: 'सभी उत्पाद',
      catMeta: 'META',
      catDelta: 'DELTA',
      catStabilizer: 'STABILIZER',
      catBattery: 'BATTERY',
      catSolar: 'Solar Energy',
      allSubcategories: 'सभी उप-श्रेणियाँ',
      downloadCatalog: 'PDF कैटलॉग डाउनलोड करें',
      whatsInBoxLabel: 'बॉक्स में शामिल',
      searchPlaceholder: 'सीरीज़, ब्रांड या kVA खोजें...',
      noMatchTitle: 'कोई उत्पाद नहीं मिला।',
      noMatchSubtitle: 'खोज साफ़ करें या सभी उत्पाद चुनें।',
      solarEmptyTitle: 'Solar Energy समाधान सीधी पूछताछ के लिए उपलब्ध हैं।',
      solarEmptySubtitle:
        'सोलर इन्वर्टर, सोलर पावर सिस्टम और बैटरी समाधानों के लिए सीधे WhatsApp पर संपर्क करें।',
      showAll: 'सभी उत्पाद दिखाएं',
      whatsappInquiry: 'व्हाट्सएप पूछताछ',
      add: 'जोड़ें',
      qtyLabel: 'मात्रा (100,000 तक)',
      cartSummaryTitle: 'कार्ट में चुने गए उत्पाद',
      clearCart: 'कार्ट खाली करें',
      sendCartWhatsApp: 'व्हाट्सएप पर कार्ट भेजें',
    },
    offers: {
      title: 'ऑफ़र',
      empty: 'फिलहाल कोई ऑफ़र उपलब्ध नहीं है।',
    },
    maintenance: {
      kicker: '03. मेंटेनेंस',
      title: '4-चरणीय मेंटेनेंस और फील्ड इंजीनियरिंग',
      subtitle: 'निरीक्षण, आपूर्ति, इंस्टॉलेशन और निरंतर तकनीकी सहायता।',
      bookWhatsApp: 'व्हाट्सएप से मेंटेनेंस बुक करें',
      stageWord: 'चरण',
      linesTitle: 'सीधी मेंटेनेंस और सहायता लाइनें',
      linesSubtitle: 'हमारे मेंटेनेंस इंजीनियरों से सीधे कॉल या व्हाट्सएप करें।',
    },
    clients: {
      kicker: '04. ग्राहक सूची',
      title: 'प्रमुख उद्योगों और संस्थानों का भरोसा',
      subtitle: 'स्वास्थ्य सेवा, उद्योग, डेटा सेंटर और वाणिज्यिक प्रतिष्ठानों के लिए विश्वसनीय पावर सुरक्षा।',
      discussFacility: 'अपनी सुविधा पर चर्चा करें',
      deployedSystems: 'लगाए गए सिस्टम',
    },
    contacts: {
      kicker: '05. संपर्क',
      title: 'सीधे संपर्क चैनल, मुख्यालय और व्हाट्सएप सहायता',
      subtitle: 'सेल्स, मेंटेनेंस या इंजीनियरिंग टीम से सीधे फोन, ईमेल या व्हाट्सएप से जुड़ें।',
      primaryLine: 'मुख्य व्हाट्सएप और सीधी लाइन',
      primaryDesc: 'उत्पाद चयन, तकनीकी जानकारी और 3-वर्षीय वारंटी सहायता के लिए सीधे मैसेज करें।',
      chatWhatsApp: 'व्हाट्सएप पर चैट करें',
      callDirect: 'सीधे कॉल करें',
      copyNumber: 'नंबर कॉपी करें',
      copied: 'कॉपी हो गया',
      salesTitle: 'सेल्स विभाग',
      salesDesc: 'UPS साइज़िंग, कोटेशन और सभी उत्पाद श्रृंखलाएं।',
      call: 'कॉल',
      maintTitle: 'मेंटेनेंस और सहायता',
      maintDesc: 'साइट निरीक्षण, स्पेयर पार्ट्स और 3-वर्षीय वारंटी सेवा।',
      hoursTitle: 'कार्य समय',
      hqTitle: 'मुख्यालय',
      addressLabel: 'पता',
      locationLinkLabel: 'लोकेशन लिंक',
      openMaps: 'गूगल मैप्स पर खोलें',
      rateBtn: 'गूगल मैप्स पर रेट करें',
      formTitle: 'व्हाट्सएप संदेश तैयार करें',
      formSubtitle: 'अपनी आवश्यकता भरें और सीधे व्हाट्सएप पर भेजें।',
      nameLabel: 'नाम / कंपनी',
      phoneLabel: 'फ़ोन नंबर (वैकल्पिक)',
      topicLabel: 'पूछताछ का प्रकार',
      detailsLabel: 'प्रोजेक्ट / लोड विवरण',
      prepareBtn: 'व्हाट्सएप संदेश तैयार करें',
      readyMsg: 'आपका संदेश तैयार है, भेजने के लिए नीचे क्लिक करें:',
      sendBtn: 'व्हाट्सएप पर भेजें',
      openLink: 'लिंक खोलें',
      openLocation: 'लोकेशन खोलें',
      saveQr: 'QR सहेजें',
      facebookTitle: 'आधिकारिक फेसबुक पेज',
      openFacebook: 'फेसबुक पेज खोलें',
    },
    footer: {
      tagline: 'निर्बाध ऊर्जा',
      hq: 'अल हरम मुख्यालय',
      facebook: 'फेसबुक',
    },
    assistant: {
      title: 'El Yousif सहायक',
      subtitle: 'दुनिया की सभी भाषाएँ · केवल El Yousif ऐप',
      welcome:
        'El Yousif स्मार्ट असिस्टेंट में आपका स्वागत है! आप हिंदी या दुनिया की किसी भी भाषा में META, DELTA, STABILIZER, BATTERY, PDF कैटलॉग, कार्ट (100,000 तक), मेंटेनेंस, वारंटी या संपर्क जानकारी पूछ सकते हैं।',
      placeholder: 'El Yousif के बारे में किसी भी भाषा में पूछें...',
      thinking: 'सोच रहा है...',
      addedToCart: 'कार्ट में जोड़ा गया',
      removedFromCart: 'कार्ट से हटाया गया',
      cartCleared: 'कार्ट खाली हो गया।',
      stop: 'रोकें',
      cartLabel: 'कार्ट',
      prompt1: 'क्लिनिक या सर्वर के लिए सबसे अच्छा META या DELTA UPS?',
      prompt2: 'कार्ट में 5 META POWER DSP जोड़ें',
      prompt3: 'कंपनी के फ़ोन नंबर, फेसबुक और पता क्या है?',
    },
    languageModal: {
      anyLanguageLabel: 'कोई अन्य भाषा',
      anyLanguagePlaceholder: 'भाषा का नाम लिखें (जैसे: French, Tamil...)',
      applyBtn: 'लागू करें',
      translating: 'अनुवाद हो रहा है...',
    },
    bottomCart: {
      selectedLabel: 'कार्ट में चुने गए',
      unitsLabel: 'यूनिट',
      emptyLabel: 'अभी कार्ट में कोई उत्पाद नहीं चुना गया है',
      viewCart: 'कार्ट देखें',
      hideCart: 'कार्ट छिपाएँ',
      browseProducts: 'उत्पाद देखें',
      drawerTitle: 'कार्ट में चुने गए उत्पाद',
    },
    downloads: {
      kicker: 'ऐप डाउनलोड',
      title: 'El Yousif ऐप डाउनलोड करें',
      subtitle:
        'Android, Windows या iOS के लिए आधिकारिक El Yousif ऐप पैकेज डाउनलोड करने हेतु अपना प्लेटफ़ॉर्म चुनें।',
      androidTitle: 'Android संस्करण',
      androidDesc: 'Android स्मार्टफ़ोन और टैबलेट के लिए सीधा APK पैकेज।',
      androidFormat: 'Android (.apk)',
      windowsTitle: 'Windows संस्करण',
      windowsDesc: 'Windows पीसी और लैपटॉप के लिए डेस्कटॉप पैकेज (.zip)।',
      windowsFormat: 'Windows (.zip)',
      iosTitle: 'iOS / iPhone संस्करण',
      iosDesc: 'iPhone और iPad उपकरणों के लिए ऐप पैकेज (.zip)।',
      iosFormat: 'iPhone / iOS (.zip)',
      downloadNow: 'अभी डाउनलोड करें',
      directLinkLabel: 'सीधा लिंक',
    },
  },
};
