/**
 * EgyStore — طبقة الترجمة القياسية (i18n)
 * قاموس مفتاح/قيمة + تبديل lang/dir + حفظ الاختيار في localStorage.
 * تُطبَّق الترجمة على العناصر ذات data-i18n / data-i18n-placeholder / data-i18n-aria.
 * عند التبديل يُطلق حدث egystore:langchange so that app.js re-renders dynamic content.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'egystore-lang';

  const DICTS = {
    ar: {
      'meta.title': 'إيجي ستور — متجر مصر للتطبيقات والألعاب',
      'meta.description': 'إيجي ستور — متجر مصر للتطبيقات والألعاب: أندرويد و iOS وويندوز وهواوي ولينكس، وقسم خاص بالتطبيقات المصرية والعربية.',

      'brand.name1': 'إيجي', 'brand.name2': 'ستور', 'brand.tagline': 'متجر مصر',
      'brand.aria': 'إيجي ستور — الرئيسية', 'brand.logoAlt': 'شعار إيجي ستور',

      'lang.label': 'اللغة', 'lang.ar': 'العربية', 'lang.en': 'English',

      'nav.home': 'الرئيسية', 'nav.android': 'أندرويد', 'nav.ios': 'iOS',
      'nav.windows': 'ويندوز', 'nav.huawei': 'هواوي', 'nav.linux': 'لينكس', 'nav.egy': 'إيجي ستور',
      'nav.aria': 'أقسام المتجر', 'filter.aria': 'فلترة سريعة',

      'hdr.searchPlaceholder': 'ابحث عن تطبيق أو لعبة...', 'hdr.searchAria': 'البحث في المتجر',
      'hdr.addApp': 'أضف تطبيقك',

      'hero.eyebrow': '🇪🇬 متجر مصر للتطبيقات والألعاب',
      'hero.title1': 'كل ما تحتاجه', 'hero.title2': 'من مصر وللعالم',
      'hero.desc': 'تطبيقات وألعاب موثّقة لأندرويد و iOS وويندوز وهواوي ولينكس، وقسم خاص يحتفي بإبداع المطورين المصريين والعرب.',
      'hero.searchPlaceholder': 'جرّب: خريطة القاهرة، واتساب، فرعون راش...', 'hero.searchAria': 'ابحث عن تطبيق',
      'hero.searchBtn': 'ابحث', 'hero.browse': 'استكشف التطبيقات ↓', 'hero.discover': '🇪🇬 اكتشف إيجي ستور',
      'hero.platform.android': 'أندرويد', 'hero.platform.ios': 'iOS', 'hero.platform.windows': 'ويندوز',
      'hero.platform.huawei': 'هواوي', 'hero.platform.linux': 'لينكس',
      'stat.apps': 'تطبيق ولعبة موثّقة', 'stat.egy': 'تطبيق مصري معتمد',
      'stat.platforms': 'منصات مدعومة', 'stat.downloads': 'تحميل شهري',

      'cat.title': 'تصفّح حسب المنصة', 'cat.sub': 'مساحة واحدة لكل أجهزتك.', 'cat.count': 'تطبيق متاح',

      'egy.pill': '🇪🇬 إيجي ستور — القسم الخاص',
      'egy.title1': 'إبداع مصري...', 'egy.title2': 'يصل إلى كل العالم',
      'egy.desc': 'نمنح التطبيقات والألعاب المصرية والعربية مساحة مميزة، ونراجعها ونعتمدها لنصل بالمنتج المحلي إلى مستوى المتاجر العالمية.',
      'egy.viewAll': 'شاهد كل التطبيقات المصرية ←', 'egy.submit': 'قدّم تطبيقك للاعتماد',

      'catalog.title': 'كل التطبيقات والألعاب', 'catalog.sub': 'مجموعة مختارة وموثّقة من كل المنصات.',
      'catalog.egyTitle': 'إيجي ستور — إبداع مصري',
      'catalog.egySub': 'تطبيقات وألعاب مصرية وعربية تمت مراجعتها واعتمادها.',
      'catalog.platformTitle': '{name} — {count} تطبيق',
      'catalog.platformSub': 'تطبيقات وألعاب موثّقة لمستخدمي {name}.',
      'catalog.results': '{count} نتيجة',

      'toolbar.egyOnly': 'تطبيقات مصرية فقط', 'toolbar.sort': 'ترتيب:', 'toolbar.sortAria': 'ترتيب النتائج',
      'sort.popular': 'الأكثر تحميلًا', 'sort.rating': 'الأعلى تقييمًا', 'sort.reviews': 'الأكثر مراجعة',
      'sort.newest': 'الأحدث تحديثًا', 'sort.name': 'الاسم',
      'empty.title': 'لا توجد نتائج مطابقة', 'empty.desc': 'جرّب كلمة أخرى أو ألغِ الفلاتر.', 'empty.reset': 'إعادة ضبط البحث',

      'cta.eyebrow': 'للمطورين المصريين والعرب', 'cta.title': 'تطبيقك يستحق مكانًا هنا',
      'cta.desc': 'انضم إلى إيجي ستور: قدّم تطبيقك للمراجعة والاعتماد، واستفد من دعم النشر والتسويق أمام جمهور يبحث عن منتج محلي موثوق.',
      'cta.button': 'قدّم تطبيقك الآن ＋',

      'footer.sections': 'الأقسام', 'footer.links': 'روابط', 'footer.brandKit': 'الهوية البصرية',
      'footer.egyStore': 'إيجي ستور', 'footer.addApp': 'أضف تطبيقك',
      'footer.desc': 'منصة عربية تجمع التطبيقات والألعاب الموثّقة لكل المنصات، مع قسم خاص يدعم الإبداع المحلي.',
      'footer.made': '© 2026 إيجي ستور — صُنع في مصر 🇪🇬', 'footer.version': 'الإصدار {version}',

      'badge.egy': '🇪🇬 إيجي ستور', 'badge.verified': '✓ موثّق',
      'modal.close': 'إغلاق', 'modal.install': 'تثبيت / فتح التطبيق', 'modal.fav': '☆ أضف للمفضلة',
      'modal.favAdded': '★ تمت الإضافة للمفضلة',
      'meta.version': 'الإصدار', 'meta.size': 'الحجم', 'meta.rating': 'التقييم',
      'meta.downloads': 'التحميلات', 'meta.updated': 'آخر تحديث', 'meta.developer': 'المطور',

      'submit.pill': '🇪🇬 إيجي ستور', 'submit.title': 'قدّم تطبيقك للاعتماد',
      'submit.desc': 'املأ البيانات الأساسية وسنراجع التطبيق وندعمه في قسم التطبيقات المصرية.',
      'submit.name': 'اسم التطبيق', 'submit.namePlaceholder': 'مثال: مصر ناو', 'submit.email': 'البريد الإلكتروني',
      'ver.title': 'التحقق التلقائي من التطبيق', 'ver.score': 'النتيجة: {score}/100', 'ver.cert': 'رقم الشهادة: {cert}',
      'ver.verified': '✓ مقبول تلقائيًا — سيُنشر بعد لحظات', 'ver.review': '⏳ قيد المراجعة اليدوية',
      'ver.rejected': '✗ مرفوض', 'ver.again': 'إرسال طلب آخر',
      'ver.check.name': 'اسم التطبيق صالح', 'ver.check.unique': 'الاسم غير مكرر', 'ver.check.developer': 'اسم المطور صالح',
      'ver.check.email': 'بريد تواصل صالح', 'ver.check.description': 'وصف كافٍ (30–500 حرف)',
      'ver.check.platform': 'منصة معروفة', 'ver.check.markup': 'الوصف خالٍ من الأكواد', 'ver.check.spam': 'خالٍ من المحتوى المشبوه',
      'ver.fail': 'غير مستوفي',
      'submit.platform': 'المنصة', 'submit.developer': 'اسم المطور',
      'submit.devPlaceholder': 'اسمك أو اسم فريقك', 'submit.description': 'وصف مختصر',
      'submit.descPlaceholder': 'ماذا يفعل تطبيقك؟', 'submit.send': 'إرسال الطلب',
      'toast.submit': 'تم استلام «{name}» — سنتواصل معك لمراجعة التطبيق',
      'toast.install': 'سيتم فتح «{name}» بعد ربط المتجر بمصدر التطبيق',
      'toast.fav': 'أُضيف «{name}» إلى المفضلة',

      'price.eyebrow': 'أسعار واضحة بلا مفاجآت', 'price.title': 'اشترك بـ {yearly}$ فقط في السنة',
      'price.desc': 'اشتراك سنوي واحد يفتح لك المتجر بالكامل على كل أجهزتك — دون رسوم مخفية.',
      'price.standard': 'الاشتراك السنوي', 'price.standardNote': 'لكل من يريد تجربة المتجر الكاملة',
      'price.perYear': '/ سنة', 'price.periodOnce': 'لأول {slots} مشترك',
      'price.feature1': 'كل المنصات الخمس', 'price.feature2': 'تطبيقات وألعاب موثّقة',
      'price.feature3': 'تحديثات ومحتوى جديد مستمر', 'price.feature4': 'دعم التطبيقات المصرية',
      'price.choose5': 'اشترك بـ {yearly}$ سنويًا', 'price.exclusive': 'عرض حصري — أول {slots} مشترك',
      'price.launch': 'اشتراك الإطلاق', 'price.launchNote': 'مقاعد محدودة لأول {slots} مشترك فقط',
      'price.only': 'فقط', 'price.choose1': 'احصل على العرض بـ {launch}$',
      'price.slots': 'أول {slots} مشترك',
      'price.footnote': 'الاشتراك سنوي ويجدد تلقائيًا. العرض لأول {slots} مشترك: 1$ للمراكز 1–100، 2$ لـ101–300، 3$ لـ301–600، 4$ لـ601–1000 — تثبت مدى الحياة ما دام التجديد مستمرًا ومتتاليًا، ثم يعود الجميع إلى {yearly}$ سنويًا خارج العرض.',
      'price.link': 'الأسعار', 'price.num5': '{yearly}', 'price.num1': '{launch}',

      'counter.title': 'عداد المشتركين', 'counter.of': '{count} / {slots}', 'counter.remaining': 'متبقٍ {n} مقعدًا بالعرض',
      'counter.full': 'اكتمل العرض — الاشتراك الآن {yearly}$ سنويًا',
      'counter.t1': 'المراكز 1–100 → 1$ سنويًا مدى الحياة', 'counter.t2': '101–300 → 2$ مدى الحياة',
      'counter.t3': '301–600 → 3$ مدى الحياة', 'counter.t4': '601–1000 → 4$ مدى الحياة',
      'counter.t5': 'بعد 1000 → {yearly}$ سنويًا', 'counter.taken': '{n} مشترك',
      'counter.view': 'شاهد العداد ←',

      'sub.title': 'تأكيد الاشتراك', 'sub.desc': 'أدخل بريدك الإلكتروني وسنحدد عرضك تلقائيًا حسب ترتيبك في العداد.',
      'sub.email': 'البريد الإلكتروني', 'sub.emailPlaceholder': 'name@example.com',
      'sub.rankNote': 'عرضك يُحدَّد تلقائيًا من ترتيبك: كلما اشتركت مبكرًا كان عرضك أفضل.',
      'sub.send': 'تأكيد الاشتراك', 'sub.toast': 'تم تسجيل بريدك — سنتواصل معك لتفعيل الاشتراك',

      'congrats.title': '🎉 مبروك! أنت مشترك الآن', 'congrats.rank': 'ترتيبك: #{rank}',
      'congrats.offer': 'عرضك: {price}$ سنويًا', 'congrats.life': 'مدى الحياة',
      'congrats.plain': 'اشتراك سنوي عادي',
      'congrats.next': 'التجديد السنوي القادم: {date}',
      'congrats.condition': 'العرض سارٍ ما دام التجديد مستمرًا ومتتاليًا. إذا توقف الاشتراك لسنة أو فترة واحدة يُفقد العرض فورًا ويعود للأسعار الأصلية بعد مهلة {grace} يومًا للتجديد — والاشتراك يبقى مجمّدًا خلالها.',
      'congrats.close': 'حسنًا، شكرًا', 'congrats.exists': 'هذا البريد مسجّل بالفعل — ترتيبك #{rank}',

      'type.food': 'طعام وتوصيل', 'type.payments': 'مدفوعات', 'type.banking': 'بنوك',
      'type.government': 'خدمات حكومية', 'type.news': 'أخبار', 'type.transport': 'نقل',
      'type.shopping': 'تسوق',
      'egy.filterType': 'النوع:', 'egy.filterOs': 'نظام التشغيل:',
      'egy.allTypes': 'كل الأنواع', 'egy.allOs': 'كل الأنظمة', 'egy.count': '{count} تطبيق مصري',

      'os.youAre': 'أنت تستخدم {os}',
      'os.show': 'عرض تطبيقات:',
      'os.all': 'كل الأنظمة',
      'os.devices': 'أجهزتك المسجّلة:',
      'os.thisDevice': 'هذا الجهاز',
      'os.noDevices': 'لا توجد أجهزة مسجّلة على {os} بعد.',
      'os.signIn': 'سجّل الدخول من جهازك لأول مرة',
      'os.email': 'البريد الإلكتروني أو اسم جهازك',
      'os.signInBtn': 'تسجيل الجهاز',
      'os.added': 'تم تسجيل «{name}» على {os}',
      'os.exists': '«{name}» مسجّل بالفعل',
      'os.filtered': '{count} تطبيقًا متاحًا لـ{os}',

      'admin.title': 'لوحة تحكم الاشتراك', 'admin.desc': 'عدّل الأسعار وعرض الإطلاق — تُحفظ التغييرات في هذا المتصفح وتظهر فورًا في المتجر.',
      'admin.standard': 'سعر الاشتراك السنوي ($)', 'admin.launch': 'سعر عرض الإطلاق ($)',
      'admin.slots': 'عدد مقاعد العرض الحصري', 'admin.grace': 'مهلة التجديد (أيام)',
      'admin.subs': 'المشتركون الحاليون: {count}', 'admin.clearSubs': 'تصفير عدّاد المشتركين',
      'admin.active': 'تفعيل عرض الإطلاق',
      'admin.save': 'حفظ التغييرات', 'admin.saved': 'تم الحفظ — حدّث صفحة المتجر لرؤية التغيير',
      'admin.reset': 'استعادة الإعدادات الافتراضية', 'admin.back': '← العودة إلى المتجر',
      'admin.preview': 'معاينة الأسعار', 'admin.apply': 'افتح المتجر بهذه الإعدادات →',
      'admin.note': 'ملاحظة: الإعدادات محفوظة محليًا في هذا المتصفح فقط. لتطبيقها على كل المستخدمين يلزم ربط الموقع بخادم/قاعدة بيانات.',
    },

    en: {
      'meta.title': 'EgyStore — Egypt\'s App & Games Store',
      'meta.description': 'EgyStore — Egypt\'s app and games store for Android, iOS, Windows, Huawei and Linux, with a dedicated section for Egyptian and Arabic apps.',

      'brand.name1': 'Egy', 'brand.name2': 'Store', 'brand.tagline': 'Egypt\'s Store',
      'brand.aria': 'EgyStore — Home', 'brand.logoAlt': 'EgyStore logo',

      'lang.label': 'Language', 'lang.ar': 'العربية', 'lang.en': 'English',

      'nav.home': 'Home', 'nav.android': 'Android', 'nav.ios': 'iOS',
      'nav.windows': 'Windows', 'nav.huawei': 'Huawei', 'nav.linux': 'Linux', 'nav.egy': 'Egy Store',
      'nav.aria': 'Store sections', 'filter.aria': 'Quick filters',

      'hdr.searchPlaceholder': 'Search for an app or game...', 'hdr.searchAria': 'Search the store',
      'hdr.addApp': 'Add your app',

      'hero.eyebrow': '🇪🇬 Egypt\'s App & Games Store',
      'hero.title1': 'Everything you need', 'hero.title2': 'from Egypt, for the world',
      'hero.desc': 'Verified apps and games for Android, iOS, Windows, Huawei and Linux, plus a dedicated section celebrating Egyptian and Arab developers.',
      'hero.searchPlaceholder': 'Try: Cairo Metro, WhatsApp, Pharaoh Rush...', 'hero.searchAria': 'Search for an app',
      'hero.searchBtn': 'Search', 'hero.browse': 'Explore apps ↓', 'hero.discover': '🇪🇬 Discover Egy Store',
      'hero.platform.android': 'Android', 'hero.platform.ios': 'iOS', 'hero.platform.windows': 'Windows',
      'hero.platform.huawei': 'Huawei', 'hero.platform.linux': 'Linux',
      'stat.apps': 'Verified apps & games', 'stat.egy': 'Certified Egyptian apps',
      'stat.platforms': 'Supported platforms', 'stat.downloads': 'Monthly downloads',

      'cat.title': 'Browse by platform', 'cat.sub': 'One place for all your devices.', 'cat.count': 'apps available',

      'egy.pill': '🇪🇬 Egy Store — dedicated section',
      'egy.title1': 'Egyptian creativity...', 'egy.title2': 'reaching the whole world',
      'egy.desc': 'We give Egyptian and Arabic apps a dedicated space, review and certify them, and bring local products up to global store standards.',
      'egy.viewAll': 'See all Egyptian apps ←', 'egy.submit': 'Submit your app for certification',

      'catalog.title': 'All apps & games', 'catalog.sub': 'A verified selection across every platform.',
      'catalog.egyTitle': 'Egy Store — Egyptian creativity',
      'catalog.egySub': 'Egyptian and Arabic apps reviewed and certified by our team.',
      'catalog.platformTitle': '{name} — {count} apps',
      'catalog.platformSub': 'Verified apps and games for {name} users.',
      'catalog.results': '{count} results',

      'toolbar.egyOnly': 'Egyptian apps only', 'toolbar.sort': 'Sort:', 'toolbar.sortAria': 'Sort results',
      'sort.popular': 'Most downloaded', 'sort.rating': 'Top rated', 'sort.reviews': 'Most reviewed',
      'sort.newest': 'Recently updated', 'sort.name': 'Name',
      'empty.title': 'No matching results', 'empty.desc': 'Try another keyword or clear the filters.', 'empty.reset': 'Reset search',

      'cta.eyebrow': 'For Egyptian & Arab developers', 'cta.title': 'Your app deserves a place here',
      'cta.desc': 'Join Egy Store: submit your app for review and certification, and benefit from publishing and marketing support to an audience looking for trusted local products.',
      'cta.button': 'Submit your app ＋',

      'footer.sections': 'Sections', 'footer.links': 'Links', 'footer.brandKit': 'Brand kit',
      'footer.egyStore': 'Egy Store', 'footer.addApp': 'Add your app',
      'footer.desc': 'An Arabic platform bringing verified apps and games across all platforms together, with a dedicated space supporting local creativity.',
      'footer.made': '© 2026 EgyStore — Made in Egypt 🇪🇬', 'footer.version': 'Version {version}',

      'badge.egy': '🇪🇬 Egy Store', 'badge.verified': '✓ Verified',
      'modal.close': 'Close', 'modal.install': 'Install / Open app', 'modal.fav': '☆ Add to favorites',
      'modal.favAdded': '★ Added to favorites',
      'meta.version': 'Version', 'meta.size': 'Size', 'meta.rating': 'Rating',
      'meta.downloads': 'Downloads', 'meta.updated': 'Last updated', 'meta.developer': 'Developer',

      'submit.pill': '🇪🇬 Egy Store', 'submit.title': 'Submit your app for certification',
      'submit.desc': 'Fill in the basics and we will review your app and feature it in our Egyptian apps section.',
      'submit.name': 'App name', 'submit.namePlaceholder': 'e.g. Misr Now', 'submit.email': 'Email address',
      'ver.title': 'Automatic app verification', 'ver.score': 'Score: {score}/100', 'ver.cert': 'Certificate ID: {cert}',
      'ver.verified': '✓ Auto-approved — publishing shortly', 'ver.review': '⏳ Under manual review',
      'ver.rejected': '✗ Rejected', 'ver.again': 'Submit another request',
      'ver.check.name': 'App name is valid', 'ver.check.unique': 'Name is not a duplicate', 'ver.check.developer': 'Developer name is valid',
      'ver.check.email': 'Valid contact email', 'ver.check.description': 'Sufficient description (30–500)',
      'ver.check.platform': 'Known platform', 'ver.check.markup': 'No code in description', 'ver.check.spam': 'No suspicious content',
      'ver.fail': 'not met',
      'submit.platform': 'Platform', 'submit.developer': 'Developer name',
      'submit.devPlaceholder': 'Your name or team name', 'submit.description': 'Short description',
      'submit.descPlaceholder': 'What does your app do?', 'submit.send': 'Send request',
      'toast.submit': 'Received «{name}» — we will contact you to review the app',
      'toast.install': '«{name}» will open once the store is linked to its source',
      'toast.fav': '«{name}» added to favorites',

      'price.eyebrow': 'Simple pricing, no surprises', 'price.title': 'Subscribe for just ${yearly} a year',
      'price.desc': 'One yearly subscription unlocks the entire store across all your devices — with no hidden fees.',
      'price.standard': 'Yearly plan', 'price.standardNote': 'For anyone who wants the full store experience',
      'price.perYear': '/ year', 'price.periodOnce': 'for the first {slots} subscribers',
      'price.feature1': 'All five platforms', 'price.feature2': 'Verified apps and games',
      'price.feature3': 'Continuous updates and new content', 'price.feature4': 'Support for Egyptian apps',
      'price.choose5': 'Subscribe for ${yearly}/year', 'price.exclusive': 'Exclusive — first {slots} subscribers',
      'price.launch': 'Launch offer', 'price.launchNote': 'Limited spots for the first {slots} subscribers only',
      'price.only': 'only', 'price.choose1': 'Get the ${launch} offer',
      'price.slots': 'First {slots} subscribers',
      'price.footnote': 'The subscription renews yearly. The offer covers the first {slots} subscribers: $1 for ranks 1–100, $2 for 101–300, $3 for 301–600, $4 for 601–1000 — locked for life while renewal stays continuous, otherwise everyone returns to ${yearly}/year outside the offer.',
      'price.link': 'Pricing', 'price.num5': '{yearly}', 'price.num1': '{launch}',

      'counter.title': 'Subscribers counter', 'counter.of': '{count} / {slots}', 'counter.remaining': '{n} offer seats left',
      'counter.full': 'Offer is full — subscription is now ${yearly}/year',
      'counter.t1': 'Ranks 1–100 → $1/year for life', 'counter.t2': '101–300 → $2 for life',
      'counter.t3': '301–600 → $3 for life', 'counter.t4': '601–1000 → $4 for life',
      'counter.t5': 'After 1000 → ${yearly}/year', 'counter.taken': '{n} subscribers',
      'counter.view': 'See the counter ←',

      'sub.title': 'Confirm subscription', 'sub.desc': 'Enter your email and your offer will be assigned automatically from your rank in the counter.',
      'sub.email': 'Email address', 'sub.emailPlaceholder': 'name@example.com',
      'sub.rankNote': 'Your offer is determined automatically by your rank: the earlier you join, the better it is.',
      'sub.send': 'Confirm subscription', 'sub.toast': 'Your email is registered — we will contact you to activate it',

      'congrats.title': '🎉 Congratulations! You are subscribed', 'congrats.rank': 'Your rank: #{rank}',
      'congrats.offer': 'Your offer: ${price}/year', 'congrats.life': 'for life',
      'congrats.plain': 'standard yearly subscription',
      'congrats.next': 'Next yearly renewal: {date}',
      'congrats.condition': 'The offer stays valid as long as renewals are continuous and consecutive. If the subscription stops for one year or one period the offer is lost immediately and prices return to the original ones after a {grace}-day renewal grace period — the subscription is frozen during it.',
      'congrats.close': 'Got it, thanks', 'congrats.exists': 'This email is already registered — your rank is #{rank}',

      'type.food': 'Food & delivery', 'type.payments': 'Payments', 'type.banking': 'Banking',
      'type.government': 'Government services', 'type.news': 'News', 'type.transport': 'Transport',
      'type.shopping': 'Shopping',
      'egy.filterType': 'Type:', 'egy.filterOs': 'Operating system:',
      'egy.allTypes': 'All types', 'egy.allOs': 'All systems', 'egy.count': '{count} Egyptian apps',

      'os.youAre': 'You are on {os}',
      'os.show': 'Show apps for:',
      'os.all': 'All systems',
      'os.devices': 'Your registered devices:',
      'os.thisDevice': 'This device',
      'os.noDevices': 'No devices registered on {os} yet.',
      'os.signIn': 'Sign in from your device for the first time',
      'os.email': 'Your email or device name',
      'os.signInBtn': 'Register device',
      'os.added': '«{name}» registered on {os}',
      'os.exists': '«{name}» is already registered',
      'os.filtered': '{count} apps available for {os}',

      'admin.title': 'Subscription dashboard', 'admin.desc': 'Edit prices and the launch offer — changes are saved in this browser and appear in the store.',
      'admin.standard': 'Yearly subscription price ($)', 'admin.launch': 'Launch offer price ($)',
      'admin.slots': 'Exclusive offer seats', 'admin.grace': 'Renewal grace period (days)',
      'admin.subs': 'Current subscribers: {count}', 'admin.clearSubs': 'Reset subscribers counter',
      'admin.active': 'Enable launch offer',
      'admin.save': 'Save changes', 'admin.saved': 'Saved — refresh the store page to see changes',
      'admin.reset': 'Restore defaults', 'admin.back': '← Back to store',
      'admin.preview': 'Price preview', 'admin.apply': 'Open store with these settings →',
      'admin.note': 'Note: settings are stored locally in this browser only. Applying them to all users requires a backend/database.',
    }
  };

  function readStoredLang() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storeLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* private mode */ }
  }
  function getLang() {
    const stored = readStoredLang();
    return stored === 'en' || stored === 'ar' ? stored : 'ar';
  }
  function t(key, vars) {
    const dict = DICTS[getLang()] || DICTS.ar;
    let text = dict[key] !== undefined ? dict[key] : (DICTS.ar[key] !== undefined ? DICTS.ar[key] : key);
    const merged = Object.assign({}, (typeof window !== 'undefined' && window.PRICING) || {}, vars || {});
    Object.keys(merged).forEach((k) => { text = text.replace(new RegExp('\\{' + k + '\\}', 'g'), String(merged[k])); });
    return text;
  }
  function applyText(el, attr, key) {
    const value = t(key);
    if (attr === 'text') el.textContent = value;
    else el.setAttribute(attr, value);
  }
  function apply() {
    const lang = getLang();
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => applyText(el, 'text', el.dataset.i18n));
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => applyText(el, 'placeholder', el.dataset.i18nPlaceholder));
    document.querySelectorAll('[data-i18n-aria]').forEach((el) => applyText(el, 'aria-label', el.dataset.i18nAria));

    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta.description'));

    const heroLogo = document.querySelector('.hero-logo');
    if (heroLogo) {
      const base = 'assets/logo/egy-store-logo' + (lang === 'ar' ? '-ar' : '') + '.svg';
      const version = (heroLogo.getAttribute('src').match(/\?v=([^&]+)/) || [])[1];
      heroLogo.src = base + (version ? '?v=' + version : '');
      heroLogo.alt = t('brand.logoAlt');
    }

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    window.dispatchEvent(new CustomEvent('egystore:langchange', { detail: { lang: lang } }));
  }
  function setLang(lang) {
    if (lang !== 'ar' && lang !== 'en') return;
    storeLang(lang);
    apply();
  }
  function toggle() { setLang(getLang() === 'ar' ? 'en' : 'ar'); }

  window.I18N = { getLang, setLang, toggle, t, apply, DICTS };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})();
