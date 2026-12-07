# EgyStore / إيجي ستور

**Egypt's App & Games Store — متجر مصر للتطبيقات والألعاب**

متجر مصري شامل للتطبيقات والألعاب على أندرويد و iOS وويندوز وهواوي ولينكس، مع قسم خاص **Egy Store** لدعم واعتماد التطبيقات المصرية والعربية.
A unified app & games store for Android, iOS, Windows, Huawei and Linux, with a dedicated **Egy Store** section for Egyptian and Arabic developers.

## Features / المميزات

- 49 verified apps with full metadata / 49 تطبيقًا موثّقًا ببيانات كاملة
- Bilingual Arabic (RTL) / English (LTR) with standard i18n / ثنائية اللغة بالترجمة القياسية
- Original scalable SVG logo + brand kit / شعار متجهي أصلي + دليل هوية بصرية
- Search, platform filters, sorting and app details / بحث وفلترة وترتيب ونافذة تفاصيل
- Subscription: **$5** per month, exclusive **$1** offer for the first 1,000 subscribers / اشتراك **5$** وعرض حصري **1$** لأول 1000 مشترك

## Run locally / التشغيل محليًا

Open `index.html` directly in a browser, or serve the folder:

```powershell
py -m http.server 8123 --bind 127.0.0.1 --directory "D:\000_My Programs\Egystore"
```

## Checks / الفحص

```powershell
node check-static.cjs
```

## Structure / الهيكل

| Path | Purpose |
|---|---|
| `index.html` | Storefront |
| `css/style.css` | Design system (navy / gold / teal) |
| `js/data.js` | App catalogue + English translations |
| `js/i18n.js` | Translation dictionary and language switching |
| `js/app.js` | UI logic |
| `assets/logo/` | SVG logo, icon and brand showcase |
| `_docs/SITE-MAP.md` | Architecture and changelog |
| `_docs/REQUESTS-ARCHIVE.md` | Request archive and release log |

© 2026 EgyStore — Made in Egypt 🇪🇬
