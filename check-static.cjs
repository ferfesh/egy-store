/**
 * EgyStore — بطارية الفحص الثابتة
 * التشغيل: node check-static.cjs
 */
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const read = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));

let pass = 0, fail = 0;
function check(label, condition, detail) {
  if (condition) { pass++; console.log('  ✅ ' + label); }
  else { fail++; console.log('  ❌ ' + label + (detail ? ' → ' + detail : '')); }
}

console.log('\n🔍 EgyStore — بطارية الفحص الثابتة\n');

/* 1) الملفات المطلوبة */
console.log('[1] الملفات المطلوبة');
const required = [
  'index.html', 'admin.html', 'server.cjs', 'PORT.md', 'css/style.css', 'js/data.js', 'js/pricing.js', 'js/devices.js', 'js/verify.js', 'js/i18n.js', 'js/app.js', 'version.json',
  'assets/logo/egy-store-logo.svg', 'assets/logo/egy-store-logo-ar.svg', 'assets/logo/egy-store-icon.svg',
  'assets/logo/logo-showcase.html',
  '_docs/SITE-MAP.md', '_docs/REQUESTS-ARCHIVE.md', 'AGENTS.md'
];
required.forEach((f) => check(f, exists(f)));

/* 2) الإصدار */
console.log('\n[2] توافق الإصدار');
const version = JSON.parse(read('version.json')).version;
const html = read('index.html');
const appjs = read('js/app.js');
const datajs = read('js/data.js');
const i18njs = read('js/i18n.js');
const pricingjs = read('js/pricing.js');
const adminhtml = read('admin.html');
const vRefs = Array.from(html.matchAll(/\?v=([0-9.]+)/g)).map((m) => m[1]);
check('version.json يحتوي رقم إصدار', /^\d+\.\d+\.\d+$/.test(version), version);
check('كل مراجع ?v= تطابق version.json (' + vRefs.length + ' مرجع)',
  vRefs.length >= 9 && vRefs.every((v) => v === version), vRefs.join(', '));
check('APP_VERSION في data.js يطابق version.json', datajs.includes("const APP_VERSION = '" + version + "'"));

/* 3) البيانات */
console.log('\n[3] سلامة قاعدة البيانات');
const { APPS, SECTIONS, APP_TRANSLATIONS, countBySection } = require(path.join(ROOT, 'js/data.js'));
check('عدد التطبيقات >= 40 (' + APPS.length + ')', APPS.length >= 40);
check('المعرفات فريدة', new Set(APPS.map((a) => a.id)).size === APPS.length);
const fields = ['id','name','ar','cat','dev','devAr','version','size','rating','reviews','downloads','updated','icon','color','desc','tags'];
const incomplete = APPS.filter((a) => fields.some((f) => a[f] === undefined || a[f] === ''));
check('كل التطبيقات كاملة الحقول', incomplete.length === 0, incomplete.map((a) => a.id).join(', '));
const cats = new Set(APPS.map((a) => a.cat));
check('كل المنصات الخمس موجودة', ['android','ios','windows','huawei','linux'].every((c) => cats.has(c)), Array.from(cats).join(', '));
check('قسم Egy Store populated (' + APPS.filter((a) => a.egy).length + ')', APPS.filter((a) => a.egy).length >= 10);
check('SECTIONS تحتوي الأقسام السبعة', SECTIONS.length === 7 && SECTIONS.some((s) => s.key === 'egy'));
check('ترتيب الأقسام: الكل ← إيجي ستور ← أندرويد', SECTIONS[0].key === 'home' && SECTIONS[1].key === 'egy' && SECTIONS[2].key === 'android');
check('countBySection تعمل', countBySection('home') === APPS.length && countBySection('egy') === APPS.filter((a) => a.egy).length);
check('تقييمات كل التطبيقات داخل 0–5', APPS.every((a) => a.rating >= 0 && a.rating <= 5));
const untranslated = APPS.filter((a) => !APP_TRANSLATIONS[a.id] || !APP_TRANSLATIONS[a.id].desc || !APP_TRANSLATIONS[a.id].tags);
check('ترجمة إنجليزية لكل التطبيقات (' + Object.keys(APP_TRANSLATIONS).length + ')', untranslated.length === 0, untranslated.map((a) => a.id).join(', '));

/* 4) الشعار */
console.log('\n[4] الهوية البصرية');
const logo = read('assets/logo/egy-store-logo.svg');
const logoAr = read('assets/logo/egy-store-logo-ar.svg');
const icon = read('assets/logo/egy-store-icon.svg');
const showcase = read('assets/logo/logo-showcase.html');
check('شعار SVG صالح', logo.includes('<svg') && logo.includes('</svg>') && logo.includes('viewBox'));
check('شعار عربي بالاسم «إيجي ستور»', logoAr.includes('إيجي') && logoAr.includes('ستور') && logoAr.includes('viewBox'));
check('أيقونة SVG صالحة', icon.includes('<svg') && icon.includes('</svg>') && icon.includes('viewBox'));
check('صفحة الهوية تستدعي الشعار والأيقونة', showcase.includes('egy-store-logo.svg') && showcase.includes('egy-store-icon.svg'));
check('الهيدر يعرض الأيقونة والشعار', html.includes('egy-store-icon.svg') && html.includes('egy-store-logo-ar.svg'));
const iconDir = path.join(ROOT, 'assets/icons');
const iconFiles = fs.existsSync(iconDir) ? fs.readdirSync(iconDir).filter((f) => f.endsWith('.png')) : [];
check('أيقونات تطبيقات حقيقية محفوظة محليًا (' + iconFiles.length + ')', iconFiles.length >= 30);
check('app.js يعرض الأيقونات مع بديل إيموجي', appjs.includes('assets/icons/') && appjs.includes('onerror="this.remove()"'));

/* 5) الربط بين HTML و JS */
console.log('\n[5] ربط الواجهة');
check('اتجاه RTL ولغة عربية', html.includes('lang="ar"') && html.includes('dir="rtl"'));
const htmlIds = new Set(Array.from(html.matchAll(/id="([^"]+)"/g)).map((m) => m[1]));
const usedIds = Array.from(appjs.matchAll(/\$\('#([^']+)'\)/g)).map((m) => m[1]);
const dynamicIds = ['os-select', 'os-signin']; // تُبنى من renderOsStrip
const missing = usedIds.filter((id) => !htmlIds.has(id) && !dynamicIds.includes(id));
check('كل عناصر $() موجودة في HTML (' + usedIds.length + ' مرجع)', missing.length === 0, missing.join(', '));
check('CSS يحتوي نظام الألوان', read('css/style.css').includes('--gold') && read('css/style.css').includes('--teal'));
check('شريط تنقّل واحد فقط (الفلترة في الكتالوج)', html.includes('id="filter-chips"') && !html.includes('id="main-nav"') && appjs.includes('renderChips'));
const setSectionBody = (appjs.split('function setSection')[1] || '').split('\n  function ')[0];
check('النتائج بلا قفز الصفحة', !appjs.includes('header-hidden') && !setSectionBody.includes('scrollIntoView'));
check('لا مراجع مفقودة للملفات', ['css/style.css','js/data.js','js/i18n.js','js/app.js'].every((f) => html.includes(f.split('/').pop())));

/* 6) الترجمة ثنائية اللغة */
console.log('\n[6] الترجمة (i18n)');
check('قاموسا العربية والإنجليزية موجودان', i18njs.includes('ar: {') && i18njs.includes('en: {'));
check('مفتاح الاسم العربي «إيجي ستور»', i18njs.includes("'brand.name1': 'إيجي'") && i18njs.includes("'brand.name2': 'ستور'"));
check('تبديل lang/dir وlocalStorage', i18njs.includes('root.dir') && i18njs.includes('localStorage') && i18njs.includes('egystore:langchange'));
check('زرّا تبديل اللغة في الهيدر', html.includes('data-lang="ar"') && html.includes('data-lang="en"'));
const usedI18nKeys = (html + adminhtml).match(/data-i18n(?:-aria|-placeholder)?="([^"]+)"/g).map((s) => s.split('"')[1]);
const missingKeys = Array.from(new Set(usedI18nKeys)).filter((k) => !i18njs.includes("'" + k + "':"));
check('كل مفاتيح data-i18n معرّفة (' + usedI18nKeys.length + ' استخدام)', missingKeys.length === 0, missingKeys.join(', '));
check('app.js يستخدم I18N.t', appjs.includes('I18N.t(') && appjs.includes("egystore:langchange"));

/* 7) الاشتراك والأسعار */
console.log('\n[7] الاشتراك والأسعار');
check('قسم الأسعار موجود', html.includes('id="pricing"'));
check('عنصرا السعرين مرتبطان بالإعدادات', html.includes('data-i18n="price.num5"') && html.includes('data-i18n="price.num1"'));
check('الاشتراك سنوي (لا شهري)', i18njs.includes("'price.perYear': '/ سنة'") && !i18njs.includes('/ شهر'));
check('نافذة الاشتراك مرتبطة بـ app.js', html.includes('subscribe-modal') && appjs.includes('openSubscribe'));
check('مفاتيح الأسعار مترجمة', i18njs.includes("'price.title':") && i18njs.includes("'sub.title':"));
check('لوحة تحكم الأسعار موجودة', adminhtml.includes('id="pricing-form"') && ['p-yearly','p-launch','p-slots','p-grace','p-active'].every((id) => adminhtml.includes(id)));
check('pricing.js يحفظ ويقرأ الإعدادات', pricingjs.includes('localStorage') && pricingjs.includes('window.Pricing'));
check('المتجر يقرأ الإعدادات قبل الترجمة', html.indexOf('pricing.js') < html.indexOf('i18n.js'));
check('الأسعار قابلة للتحكم (عناصر نائبة)', i18njs.includes('{yearly}') && i18njs.includes('{launch}') && i18njs.includes('{slots}'));

/* شرائح العرض والعداد والتهنئة (ضمن قسم الاشتراك) */
const tiers = [[1, 100, 1], [101, 300, 2], [301, 600, 3], [601, 1000, 4]];
check('شرائح مدى الحياة 1$/2$/3$/4$', tiers.every(([f, o, pr]) => pricingjs.includes('from: ' + f) && pricingjs.includes('to: ' + o) && pricingjs.includes('price: ' + pr)));
check('تحديد الشريحة تلقائيًا من الترتيب', pricingjs.includes('tierFor(rank)') || pricingjs.includes('function tierFor'));
check('مهلة التجديد 30 يومًا قابلة للضبط', pricingjs.includes('grace') && pricingjs.includes("grace: '30'"));
check('فقدان العرض عند التوقف', pricingjs.includes("'lapsed'") && pricingjs.includes('s.lifetime = false'));
check('تجميد الاشتراك خلال المهلة', pricingjs.includes("'frozen'"));
check('شاشة العداد بارزة للزوار', html.includes('id="subscribers"') && html.includes('id="subs-counter"') && appjs.includes('renderCounter'));
check('رسالة تهنئة بعد التسجيل', html.includes('id="congrats"') && appjs.includes('showCongrats') && i18njs.includes("'congrats.condition':"));
check('شرط استمرار التجديد واضح للمشترك', i18njs.includes('التجديد مستمرًا ومتتاليًا') || i18njs.includes('continuous and consecutive'));

/* 8) التطبيقات المصرية الحقيقية */
console.log('\n[8] التطبيقات المصرية والفلاتر');
const egyApps = APPS.filter((a) => a.egy);
check('تطبيقات مصرية حقيقية (' + egyApps.length + ')', egyApps.length >= 18);
check('كل تطبيق مصري له نوع وتصنيف', egyApps.every((a) => a.type && a.cat));
check('أيقونات التطبيقات المصرية محفوظة (' + egyApps.filter((a) => fs.existsSync(path.join(iconDir, a.id + '.png'))).length + ')',
  egyApps.every((a) => fs.existsSync(path.join(iconDir, a.id + '.png'))));
check('فلاتر النوع ونظام التشغيل موجودة', html.includes('id="egy-type-filter"') && html.includes('id="egy-os-filter"'));
check('أنواع التطبيقات مترجمة', egyApps.every((a) => i18njs.includes("'type." + a.type + "':")));
check('app.js يبني خيارات الفلاتر', appjs.includes('renderEgyOptions') && appjs.includes('state.egyType'));

/* 9) استشعار نظام التشغيل والأجهزة */
console.log('\n[9] استشعار نظام التشغيل والأجهزة');
const devicesjs = read('js/devices.js');
check('devices.js يستشعر نظام التشغيل', devicesjs.includes('detectOs') && devicesjs.includes('navigator.userAgent') && devicesjs.includes('userAgentData'));
check('سجل الأجهزة محفوظ محليًا', devicesjs.includes('localStorage') && devicesjs.includes('registerCurrent') && devicesjs.includes('addDevice'));
check('شريط النظام في الصفحة', html.includes('id="os-strip"') && html.includes('js/devices.js'));
check('app.js يفلتر بحسب النظام المختار', appjs.includes('state.os') && appjs.includes("a.cat === state.os"));
check('مفاتيح الأجهزة مترجمة', i18njs.includes("'os.youAre':") && i18njs.includes("'os.signIn':"));

/* 10) التحقق التلقائي من التطبيقات */
console.log('\n[10] التحقق التلقائي من التطبيقات');
const verifyjs = read('js/verify.js');
const checkCount = (verifyjs.match(/\{ id: '/g) || []).length;
check('verify.js موجود ويفحص (' + checkCount + ' فحوص)', verifyjs.includes('window.Verify') && checkCount >= 8);
check('قرارات التحقق الثلاثة', ['verified', 'review', 'rejected'].every((k) => verifyjs.includes("'" + k + "'")));
check('فحص التكرار والمحتوى المشبوه', verifyjs.includes("'unique'") && verifyjs.includes("'spam'") && verifyjs.includes("'markup'"));
check('نموذج التقديم فيه بريد ومخرجات تحقق', html.includes('name="email"') && html.includes('id="verify-result"'));
check('app.js يشغّل التحقق ويحفظ الطلب', appjs.includes('Verify.run') && verifyjs.includes("'egystore-submissions'"));
check('مفاتيح التحقق مترجمة', i18njs.includes("'ver.check.name':") && i18njs.includes("'ver.verified':"));

/* 9) قواعد الوثائق */
console.log('\n[11] قواعد التوثيق');
const docs = ['_docs/SITE-MAP.md','_docs/REQUESTS-ARCHIVE.md','AGENTS.md'].map(read).join('\n');
check('لا عنوان 127.0.0.1:9xxx في الوثائق', !/127\.0\.0\.1:9\d{3}/.test(docs));
check('الدومين المحلي موثّق في PORT.md', read('PORT.md').includes('http://egy-store.test'));
check('خادم node متوافق مع المُشغّل الموحّد', read('server.cjs').includes('createServer') && read('server.cjs').includes('process.argv[2]'));
check('R-001 مسجّل في الأرشيف', read('_docs/REQUESTS-ARCHIVE.md').includes('R-001'));
check('الخريطة تحتوي سجل تعديلات', read('_docs/SITE-MAP.md').includes('سجل التعديلات'));

/* 12) نظافة النصوص */
console.log('\n[12] نظافة النصوص');
const textFiles = ['index.html','admin.html','js/app.js','js/i18n.js','js/pricing.js','js/data.js','css/style.css','assets/logo/logo-showcase.html','assets/logo/egy-store-logo.svg','assets/logo/egy-store-logo-ar.svg','assets/logo/egy-store-icon.svg','_docs/SITE-MAP.md','_docs/REQUESTS-ARCHIVE.md','AGENTS.md'];
const dirty = textFiles.filter((f) => /[\u4e00-\u9fff]/.test(read(f)));
check('لا أحرف غريبة دخيلة في الملفات', dirty.length === 0, dirty.join(', '));

console.log('\n' + (fail === 0 ? '🎉 النتيجة: ' + pass + ' فحص أخضر، 0 أحمر' : '⚠️ النتيجة: ' + pass + ' أخضر / ' + fail + ' أحمر'));
process.exit(fail === 0 ? 0 : 1);
