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
  'index.html', 'css/style.css', 'js/data.js', 'js/app.js', 'version.json',
  'assets/logo/egy-store-logo.svg', 'assets/logo/egy-store-icon.svg',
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
const vRefs = Array.from(html.matchAll(/\?v=([0-9.]+)/g)).map((m) => m[1]);
check('version.json يحتوي رقم إصدار', /^\d+\.\d+\.\d+$/.test(version), version);
check('كل مراجع ?v= تطابق version.json (' + vRefs.length + ' مرجع)',
  vRefs.length >= 5 && vRefs.every((v) => v === version), vRefs.join(', '));
check('APP_VERSION في data.js يطابق version.json', datajs.includes("const APP_VERSION = '" + version + "'"));

/* 3) البيانات */
console.log('\n[3] سلامة قاعدة البيانات');
const { APPS, SECTIONS, countBySection } = require(path.join(ROOT, 'js/data.js'));
check('عدد التطبيقات >= 40 (' + APPS.length + ')', APPS.length >= 40);
check('المعرفات فريدة', new Set(APPS.map((a) => a.id)).size === APPS.length);
const fields = ['id','name','ar','cat','dev','devAr','version','size','rating','reviews','downloads','updated','icon','color','desc','tags'];
const incomplete = APPS.filter((a) => fields.some((f) => a[f] === undefined || a[f] === ''));
check('كل التطبيقات كاملة الحقول', incomplete.length === 0, incomplete.map((a) => a.id).join(', '));
const cats = new Set(APPS.map((a) => a.cat));
check('كل المنصات الخمس موجودة', ['android','ios','windows','huawei','linux'].every((c) => cats.has(c)), Array.from(cats).join(', '));
check('قسم Egy Store populated (' + APPS.filter((a) => a.egy).length + ')', APPS.filter((a) => a.egy).length >= 10);
check('SECTIONS تحتوي الأقسام السبعة', SECTIONS.length === 7 && SECTIONS.some((s) => s.key === 'egy'));
check('countBySection تعمل', countBySection('home') === APPS.length && countBySection('egy') === APPS.filter((a) => a.egy).length);
check('تقييمات كل التطبيقات داخل 0–5', APPS.every((a) => a.rating >= 0 && a.rating <= 5));

/* 4) الشعار */
console.log('\n[4] الهوية البصرية');
const logo = read('assets/logo/egy-store-logo.svg');
const icon = read('assets/logo/egy-store-icon.svg');
const showcase = read('assets/logo/logo-showcase.html');
check('شعار SVG صالح', logo.includes('<svg') && logo.includes('</svg>') && logo.includes('viewBox'));
check('أيقونة SVG صالحة', icon.includes('<svg') && icon.includes('</svg>') && icon.includes('viewBox'));
check('صفحة الهوية تستدعي الشعار والأيقونة', showcase.includes('egy-store-logo.svg') && showcase.includes('egy-store-icon.svg'));
check('الهيدر يعرض الأيقونة والشعار', html.includes('egy-store-icon.svg') && html.includes('egy-store-logo.svg'));

/* 5) الربط بين HTML و JS */
console.log('\n[5] ربط الواجهة');
check('اتجاه RTL ولغة عربية', html.includes('lang="ar"') && html.includes('dir="rtl"'));
const htmlIds = new Set(Array.from(html.matchAll(/id="([^"]+)"/g)).map((m) => m[1]));
const usedIds = Array.from(appjs.matchAll(/\$\('#([^']+)'\)/g)).map((m) => m[1]);
const missing = usedIds.filter((id) => !htmlIds.has(id));
check('كل عناصر $() موجودة في HTML (' + usedIds.length + ' مرجع)', missing.length === 0, missing.join(', '));
check('CSS يحتوي نظام الألوان', read('css/style.css').includes('--gold') && read('css/style.css').includes('--teal'));
check('لا مراجع مفقودة للملفات', ['css/style.css','js/data.js','js/app.js'].every((f) => html.includes(f.split('/').pop())));

/* 6) قواعد الوثائق */
console.log('\n[6] قواعد التوثيق');
const docs = ['_docs/SITE-MAP.md','_docs/REQUESTS-ARCHIVE.md','AGENTS.md'].map(read).join('\n');
check('لا عنوان 127.0.0.1:9xxx في الوثائق', !/127\.0\.0\.1:9\d{3}/.test(docs));
check('R-001 مسجّل في الأرشيف', read('_docs/REQUESTS-ARCHIVE.md').includes('R-001'));
check('الخريطة تحتوي سجل تعديلات', read('_docs/SITE-MAP.md').includes('سجل التعديلات'));

/* 7) نظافة النصوص */
console.log('\n[7] نظافة النصوص');
const textFiles = ['index.html','js/app.js','js/data.js','css/style.css','assets/logo/logo-showcase.html','assets/logo/egy-store-logo.svg','assets/logo/egy-store-icon.svg','_docs/SITE-MAP.md','_docs/REQUESTS-ARCHIVE.md','AGENTS.md'];
const dirty = textFiles.filter((f) => /[\u4e00-\u9fff]/.test(read(f)));
check('لا أحرف غريبة دخيلة في الملفات', dirty.length === 0, dirty.join(', '));

console.log('\n' + (fail === 0 ? '🎉 النتيجة: ' + pass + ' فحص أخضر، 0 أحمر' : '⚠️ النتيجة: ' + pass + ' أخضر / ' + fail + ' أحمر'));
process.exit(fail === 0 ? 0 : 1);
