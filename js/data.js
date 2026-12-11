/**
 * EgyStore — مصدر الحقيقة للبيانات
 * كل تطبيق يحمل المواصفات الكاملة: الأقسام · المطور · الإصدار · الحجم ·
 * التقييم · التحميلات · التحديث · الوسوم · علامة Egy Store.
 * يُستخدم في المتصفح كمتغير عام، وفي Node عبر module.exports (بطارية الفحص).
 */

const APP_VERSION = '1.0.10';
if (typeof window !== 'undefined') window.APP_VERSION = APP_VERSION;

const SECTIONS = [
  { key: 'home',    label: 'الرئيسية',   icon: '🏠' },
  { key: 'egy',     label: 'Egy Store',  icon: '🇪🇬' },
  { key: 'android', label: 'أندرويد',    icon: '🤖' },
  { key: 'ios',     label: 'iOS',        icon: '🍎' },
  { key: 'windows', label: 'ويندوز',     icon: '🪟' },
  { key: 'huawei',  label: 'هواوي',      icon: '🌸' },
  { key: 'linux',   label: 'لينكس',      icon: '🐧' }
];

const PLATFORM_LABELS = {
  android: 'أندرويد', ios: 'iOS', windows: 'ويندوز', huawei: 'هواوي', linux: 'لينكس'
};

const APPS = [
  // ---------------- أندرويد ----------------
  { id:'whatsapp', name:'WhatsApp', ar:'واتساب', cat:'android', dev:'Meta', devAr:'ميتا', egy:false, verified:true, version:'25.12.4', size:'78 MB', rating:4.7, reviews:184230, downloads:'5.8M', updated:'2026-12-02', icon:'💬', color:'#25D366', desc:'مراسلة ومكالمات مجانية مع جهات اتصالك حول العالم مع دعم المجموعات والمكالمات المرئية.', tags:['مراسلة','تواصل','مجاني'], featured:true },
  { id:'youtube', name:'YouTube', ar:'يوتيوب', cat:'android', dev:'Google', devAr:'جوجل', egy:false, verified:true, version:'20.10.38', size:'124 MB', rating:4.6, reviews:221400, downloads:'6.2M', updated:'2026-11-28', icon:'▶️', color:'#FF0033', desc:'شاهد ملايين الفيديوهات واشترك في قنواتك المفضلة واكتشف المحتوى العربي والعالمي.', tags:['فيديو','ترفيه','تعليم'], featured:true },
  { id:'instagram', name:'Instagram', ar:'إنستغرام', cat:'android', dev:'Meta', devAr:'ميتا', egy:false, verified:true, version:'340.0.0', size:'96 MB', rating:4.5, reviews:156700, downloads:'4.9M', updated:'2026-11-30', icon:'📸', color:'#E1306C', desc:'شارك لحظاتك بالصور والفيديو، وتابع المبدعين العرب واستكشف Reels.', tags:['صور','تواصل اجتماعي'], featured:true },
  { id:'tiktok', name:'TikTok', ar:'تيك توك', cat:'android', dev:'ByteDance', devAr:'بايت دانس', egy:false, verified:true, version:'38.5.0', size:'148 MB', rating:4.4, reviews:198300, downloads:'5.1M', updated:'2026-12-01', icon:'🎵', color:'#111827', desc:'فيديوهات قصيرة وإبداعية من حول العالم مع تأثيرات وموسيقى ومقاطع عربية رائجة.', tags:['فيديو','ترفيه','موسيقى'], featured:false },
  { id:'google-maps', name:'Google Maps', ar:'خرائط جوجل', cat:'android', dev:'Google', devAr:'جوجل', egy:false, verified:true, version:'25.14.1', size:'88 MB', rating:4.8, reviews:142900, downloads:'4.3M', updated:'2026-11-26', icon:'🗺️', color:'#4285F4', desc:'ملاحة دقيقة وحركة مرور مباشرة وأماكن قريبة منك مع تقييمات المستخدمين.', tags:['خرائط','ملاحة','سفر'], featured:false },
  { id:'spotify', name:'Spotify', ar:'سبوتيفاي', cat:'android', dev:'Spotify AB', devAr:'سبوتيفاي', egy:false, verified:true, version:'9.0.62', size:'72 MB', rating:4.6, reviews:98300, downloads:'2.7M', updated:'2026-11-22', icon:'🎧', color:'#1DB954', desc:'استمع إلى ملايين الأغاني والبودكاست وقوائم التشغيل العربية والعالمية.', tags:['موسيقى','بودكاست'], featured:false },
  { id:'netflix', name:'Netflix', ar:'نتفليكس', cat:'android', dev:'Netflix Inc.', devAr:'نتفليكس', egy:false, verified:true, version:'9.12.0', size:'110 MB', rating:4.5, reviews:87500, downloads:'2.1M', updated:'2026-11-18', icon:'🎬', color:'#E50914', desc:'مسلسلات وأفلام وحلقات أصلية عربية وعالمية مع إمكانية التنزيل للمشاهدة دون اتصال.', tags:['أفلام','مسلسلات','ترفيه'], featured:false },
  { id:'gmail', name:'Gmail', ar:'جيميل', cat:'android', dev:'Google', devAr:'جوجل', egy:false, verified:true, version:'2026.11.14', size:'64 MB', rating:4.7, reviews:131200, downloads:'3.8M', updated:'2026-11-20', icon:'📧', color:'#EA4335', desc:'بريدك الإلكتروني مع بحث ذكي ومرفقات وتنظيم تلقائي للرسائل.', tags:['بريد','إنتاجية'], featured:false },
  { id:'facebook', name:'Facebook', ar:'فيسبوك', cat:'android', dev:'Meta', devAr:'ميتا', egy:false, verified:true, version:'498.0.0', size:'92 MB', rating:4.3, reviews:176400, downloads:'4.6M', updated:'2026-11-29', icon:'👥', color:'#1877F2', desc:'تواصل مع الأصدقاء والعائلات وتابع الصفحات والمجموعات والأخبار.', tags:['تواصل اجتماعي','أخبار'], featured:false },
  { id:'shazam', name:'Shazam', ar:'شازام', cat:'android', dev:'Apple', devAr:'أبل', egy:false, verified:true, version:'15.2.1', size:'34 MB', rating:4.8, reviews:64200, downloads:'1.9M', updated:'2026-11-12', icon:'🎶', color:'#0088FF', desc:'تعرف على اسم الأغنية التي تسمعها في ثوانٍ وأضفها إلى قائمتك مباشرة.', tags:['موسيقى','أدوات'], featured:false },
  { id:'duolingo', name:'Duolingo', ar:'دولينجو', cat:'android', dev:'Duolingo', devAr:'دولينجو', egy:false, verified:true, version:'6.18.2', size:'58 MB', rating:4.7, reviews:71200, downloads:'1.6M', updated:'2026-11-25', icon:'🦉', color:'#58CC02', desc:'تعلّم لغات جديدة بدروس قصيرة ممتعة وتحديات يومية ومكافآت.', tags:['تعليم','لغات'], featured:false },
  { id:'capcut', name:'CapCut', ar:'كاب كات', cat:'android', dev:'ByteDance', devAr:'بايت دانس', egy:false, verified:true, version:'14.2.0', size:'166 MB', rating:4.6, reviews:88900, downloads:'2.4M', updated:'2026-12-03', icon:'✂️', color:'#171717', desc:'محرر فيديو قوي بالتأثيرات والقصّ والنصوص والصوت مع قوالب جاهزة.', tags:['تحرير','فيديو','إبداع'], featured:true },

  // ---------------- iOS ----------------
  { id:'apple-music', name:'Apple Music', ar:'أبل ميوزك', cat:'ios', dev:'Apple', devAr:'أبل', egy:false, verified:true, version:'5.6.0', size:'84 MB', rating:4.7, reviews:92300, downloads:'2.2M', updated:'2026-11-27', icon:'🎼', color:'#FA243C', desc:'موسيقى بدون إعلانات مع قوائم من محررين وراديو وákتشف أسبوعي للفنانين.', tags:['موسيقى','اشتراك'], featured:false },
  { id:'x', name:'X', ar:'إكس (تويتر)', cat:'ios', dev:'X Corp.', devAr:'إكس', egy:false, verified:true, version:'12.4.1', size:'118 MB', rating:4.1, reviews:76500, downloads:'2.0M', updated:'2026-11-21', icon:'𝕏', color:'#111827', desc:'تابع الأخبار والمحادثات العامة واكتشف ما يحدث في مصر والعالم لحظة بلحظة.', tags:['أخبار','تواصل اجتماعي'], featured:false },
  { id:'telegram', name:'Telegram', ar:'تليجرام', cat:'ios', dev:'Telegram FZ-LLC', devAr:'تليجرام', egy:false, verified:true, version:'12.1.2', size:'96 MB', rating:4.8, reviews:118400, downloads:'3.1M', updated:'2026-12-04', icon:'✈️', color:'#229ED9', desc:'مراسلة سريعة وآمنة مع قنوات ومجموعات كبيرة وتخزين سحبي غير محدود.', tags:['مراسلة','خصوصية'], featured:true },
  { id:'discord', name:'Discord', ar:'ديسكورد', cat:'ios', dev:'Discord Inc.', devAr:'ديسكورد', egy:false, verified:true, version:'220.0', size:'132 MB', rating:4.6, reviews:68500, downloads:'1.7M', updated:'2026-11-19', icon:'🎮', color:'#5865F2', desc:'مساحات صوت ونص للمجتمعات والألعاب مع دردشة مرئية وسيرفرات مخصصة.', tags:['ألعاب','مجتمعات'], featured:false },
  { id:'lightroom', name:'Lightroom', ar:'لايت روم', cat:'ios', dev:'Adobe', devAr:'أدوبي', egy:false, verified:true, version:'11.2.1', size:'156 MB', rating:4.7, reviews:54900, downloads:'1.3M', updated:'2026-11-16', icon:'🎨', color:'#31A8FF', desc:'تحرير صور احترافي بالألوان والإضاءة والفلاتر مع مزامنة مع سطح المكتب.', tags:['تصوير','تحرير'], featured:false },
  { id:'skype', name:'Skype', ar:'سكايب', cat:'ios', dev:'Microsoft', devAr:'مايكروسوفت', egy:false, verified:true, version:'8.112.1', size:'102 MB', rating:4.3, reviews:43300, downloads:'1.1M', updated:'2026-11-10', icon:'📞', color:'#00AFF0', desc:'مكالمات صوتية ومرئية ورسائل مع رقم هاتف افتراضي وأسعار دولية منخفضة.', tags:['مكالمات','تواصل'], featured:false },
  { id:'procreate', name:'Procreate', ar:'بروكرييت', cat:'ios', dev:'Savage Interactive', devAr:'سافاج إنتراكتيف', egy:false, verified:true, version:'5.3.5', size:'248 MB', rating:4.9, reviews:61200, downloads:'0.9M', updated:'2026-10-30', icon:'🖌️', color:'#F2A03D', desc:'رسم رقمي احترافي على iPad بفرش احترافية وطبقات غير محدودة تقريبًا.', tags:['رسم','إبداع'], featured:false },
  { id:'goodnotes', name:'GoodNotes', ar:'جود نوتس', cat:'ios', dev:'GoodNotes Ltd.', devAr:'جود نوتس', egy:false, verified:true, version:'6.6.8', size:'142 MB', rating:4.8, reviews:47800, downloads:'0.8M', updated:'2026-11-14', icon:'📝', color:'#5B6EF5', desc:'ملاحظات مكتوبة بخط اليد وتنظيم المستندات والدفاتر معبحث داخل النصوص.', tags:['تعليم','إنتاجية'], featured:false },

  // ---------------- ويندوز ----------------
  { id:'vscode', name:'Visual Studio Code', ar:'فيجوال ستوديو كود', cat:'windows', dev:'Microsoft', devAr:'مايكروسوفت', egy:false, verified:true, version:'1.96.2', size:'98 MB', rating:4.8, reviews:94200, downloads:'2.8M', updated:'2026-12-05', icon:'</>', color:'#007ACC', desc:'محرر أكواد خفيف وقوي مع دعم واسع للغات والإضافات والتصحيح المدمج.', tags:['برمجة','إنتاجية','مجاني'], featured:true },
  { id:'office365', name:'Microsoft 365', ar:'مايكروسوفت 365', cat:'windows', dev:'Microsoft', devAr:'مايكروسوفت', egy:false, verified:true, version:'16.0.17', size:'1.2 GB', rating:4.7, reviews:81300, downloads:'2.3M', updated:'2026-11-23', icon:'📊', color:'#D83B01', desc:'Word وExcel وPowerPoint و Outlook مع تخزين سحبي وتعاون مباشر.', tags:['مكتب','إنتاجية','اشتراك'], featured:false },
  { id:'chrome', name:'Google Chrome', ar:'جوجل كروم', cat:'windows', dev:'Google', devAr:'جوجل', egy:false, verified:true, version:'141.0.73', size:'186 MB', rating:4.6, reviews:127600, downloads:'3.9M', updated:'2026-12-01', icon:'🌐', color:'#4285F4', desc:'متصفح سريع وآمن مع مزامنة الإشارات المرجعية والإضافات وحماية التصيد.', tags:['متصفح','إنترنت','مجاني'], featured:false },
  { id:'vlc', name:'VLC Media Player', ar:'فيلسيكر', cat:'windows', dev:'VideoLAN', devAr:'فيديو لان', egy:false, verified:true, version:'3.0.21', size:'42 MB', rating:4.8, reviews:73600, downloads:'2.6M', updated:'2026-10-18', icon:'🎥', color:'#FF8800', desc:'مشغّل وسائط مجاني يدعم كل الصيغ تقريبًا دون تثبيت إضافات ترميز.', tags:['فيديو','مشغّل','مجاني'], featured:false },
  { id:'photoshop', name:'Photoshop', ar:'فوتوشوب', cat:'windows', dev:'Adobe', devAr:'أدوبي', egy:false, verified:true, version:'26.4.0', size:'1.6 GB', rating:4.7, reviews:58700, downloads:'1.5M', updated:'2026-11-21', icon:'🖼️', color:'#31A8FF', desc:'تحرير الصور والجرافيك الاحترافي مع طبقات وأدوات ذكية بالذكاء الاصطناعي.', tags:['تصميم','تحرير','اشتراك'], featured:false },
  { id:'7zip', name:'7-Zip', ar:'7-zip', cat:'windows', dev:'Igor Pavlov', devAr:'إيجور بافلوف', egy:false, verified:true, version:'24.09', size:'2.4 MB', rating:4.9, reviews:41200, downloads:'1.8M', updated:'2026-09-15', icon:'📦', color:'#333333', desc:'ضغط واستخراج الملفات بنسبة عالية ودعم صيغ 7z و ZIP و RAR و ISO.', tags:['أدوات','ضغط','مجاني'], featured:false },
  { id:'terminal', name:'Windows Terminal', ar:'ويندوز تيرمينال', cat:'windows', dev:'Microsoft', devAr:'مايكروسوفت', egy:false, verified:true, version:'1.22.0', size:'24 MB', rating:4.7, reviews:28600, downloads:'0.9M', updated:'2026-11-08', icon:'⌨️', color:'#4B46B8', desc:'طرفية حديثة بتبويبات متعددة ودعم PowerShell و CMD و WSL مع تخصيص كامل.', tags:['برمجة','أدوات','مجاني'], featured:false },

  // ---------------- هواوي ----------------
  { id:'appgallery', name:'AppGallery', ar:'متجر هواوي', cat:'huawei', dev:'Huawei', devAr:'هواوي', egy:false, verified:true, version:'15.2.1', size:'62 MB', rating:4.5, reviews:54300, downloads:'2.2M', updated:'2026-11-29', icon:'🛍️', color:'#C8102E', desc:'متجر تطبيقات هواوي الرسمي مع تطبيقات موثّقة وتحديثات آمنة للأجهزة.', tags:['متجر','تطبيقات'], featured:false },
  { id:'petals', name:'Petals Search', ar:'بتالز', cat:'huawei', dev:'Huawei', devAr:'هواوي', egy:false, verified:true, version:'13.1.0', size:'48 MB', rating:4.4, reviews:32100, downloads:'1.4M', updated:'2026-11-11', icon:'🌺', color:'#E8427A', desc:'بحث ذكي ومتصفح سريع مع أقسام للأخبار والصور والفيديو والخرائط.', tags:['بحث','متصفح'], featured:false },
  { id:'huawei-music', name:'Huawei Music', ar:'موسيقى هواوي', cat:'huawei', dev:'Huawei', devAr:'هواوي', egy:false, verified:true, version:'12.11.4', size:'76 MB', rating:4.5, reviews:29700, downloads:'1.2M', updated:'2026-10-27', icon:'🎵', color:'#FF6B35', desc:'مكتبة موسيقى سحابية مع قوائم مقترحة وتشغيل دون اتصال وجودة صوت عالية.', tags:['موسيقى','سحابة'], featured:false },
  { id:'huawei-video', name:'Huawei Video', ar:'فيديو هواوي', cat:'huawei', dev:'Huawei', devAr:'هواوي', egy:false, verified:true, version:'11.9.2', size:'88 MB', rating:4.3, reviews:21400, downloads:'0.9M', updated:'2026-10-22', icon:'📺', color:'#7B2FF7', desc:'أفلام ومسلسلات ومحتوى حصري مع تنزيل ومشاهدة على شاشات متعددة.', tags:['فيديو','ترفيه'], featured:false },
  { id:'huawei-health', name:'Huawei Health', ar:'صحة هواوي', cat:'huawei', dev:'Huawei', devAr:'هواوي', egy:false, verified:true, version:'15.1.3', size:'112 MB', rating:4.6, reviews:36100, downloads:'1.1M', updated:'2026-11-17', icon:'❤️', color:'#E8442E', desc:'تتبّع الخطوات والنوم ومعدل الضربات مع تمرينات موجّهة وربط بالساعات.', tags:['صحة','رياضة'], featured:false },

  // ---------------- لينكس ----------------
  { id:'gimp', name:'GIMP', ar:'جيمب', cat:'linux', dev:'GIMP Team', devAr:'فريق جيمب', egy:false, verified:true, version:'3.0.4', size:'92 MB', rating:4.6, reviews:38700, downloads:'1.2M', updated:'2026-11-05', icon:'🖨️', color:'#652F90', desc:'محرر صور مفتوح المصدر بطبقات وفلاتر وأدوات رسم احترافية ومجانية تمامًا.', tags:['تصميم','مفتوح المصدر','مجاني'], featured:false },
  { id:'libreoffice', name:'LibreOffice', ar:'ليبر أوفيس', cat:'linux', dev:'The Document Foundation', devAr:'مؤسسة المستندات', egy:false, verified:true, version:'25.8.3', size:'340 MB', rating:4.7, reviews:44900, downloads:'1.6M', updated:'2026-10-31', icon:'📄', color:'#18A303', desc:'مجموعة مكتبية كاملة ومجانية متوافقة مع صيغ Microsoft Office.', tags:['مكتب','مفتوح المصدر','مجاني'], featured:true },
  { id:'firefox', name:'Firefox', ar:'فايرفوكس', cat:'linux', dev:'Mozilla', devAr:'موزيلا', egy:false, verified:true, version:'145.0.1', size:'78 MB', rating:4.7, reviews:59200, downloads:'2.0M', updated:'2026-12-02', icon:'🦊', color:'#FF7139', desc:'متصفح يركز على الخصوصية مع حماية تتبع مدمجة ومزامنة عبر الأجهزة.', tags:['متصفح','خصوصية','مجاني'], featured:false },
  { id:'krita', name:'Krita', ar:'كريتا', cat:'linux', dev:'Krita Foundation', devAr:'مؤسسة كريتا', egy:false, verified:true, version:'5.2.9', size:'118 MB', rating:4.8, reviews:26400, downloads:'0.7M', updated:'2026-10-12', icon:'🎨', color:'#1D5B8F', desc:'برنامج رسم رقمي مفتوح المصدر بفرش ومحاكاة ألوان مائية احترافية.', tags:['رسم','إبداع','مجاني'], featured:false },
  { id:'audacity', name:'Audacity', ar:'أوداسيتي', cat:'linux', dev:'Audacity Team', devAr:'فريق أوداسيتي', egy:false, verified:true, version:'3.7.1', size:'46 MB', rating:4.6, reviews:31800, downloads:'0.9M', updated:'2026-09-28', icon:'🎙️', color:'#3A7DBF', desc:'تسجيل وتحرير الصوت متعدد المسارات مع تأثيرات وتقليل الضوضاء.', tags:['صوت','تحرير','مجاني'], featured:false },

  // ---------------- Egy Store — تطبيقات مصرية حقيقية ----------------
  { id:'elmenus', name:'elmenus', ar:'المنوس', cat:'android', type:'food', dev:'elmenus', devAr:'المنوس', egy:true, verified:true, version:'7.4.0', size:'42 MB', rating:4.6, reviews:68400, downloads:'2.1M', updated:'2026-12-03', icon:'🍔', color:'#E23744', desc:'اكتشف المطاعم والمأكولات في مصر واطلب أكلتك المفضلة وتابع توصيل الطلب.', tags:['طعام','توصيل','مطاعم'], featured:true },
  { id:'otlob', name:'Otlob', ar:'أوتلوب', cat:'android', type:'food', dev:'Otlob', devAr:'أوتلوب', egy:true, verified:true, version:'6.1.2', size:'38 MB', rating:4.5, reviews:41200, downloads:'1.3M', updated:'2026-11-29', icon:'🛵', color:'#E8442E', desc:'منصة مصرية لطلب الطعام من المطاعم مع تتبع الطلب وعروض مستمرة.', tags:['طعام','توصيل'], featured:false },
  { id:'fawry', name:'Fawry', ar:'فوري', cat:'android', type:'payments', dev:'Fawry', devAr:'فوري', egy:true, verified:true, version:'8.2.1', size:'54 MB', rating:4.7, reviews:92300, downloads:'3.4M', updated:'2026-12-05', icon:'💳', color:'#E30613', desc:'ادفع فواتيرك وحوّل الأموال واشترِ منتجات البنوك والتأمين من محفظة واحدة.', tags:['مدفوعات','فواتير','مصر'], featured:true },
  { id:'instapay', name:'InstaPay', ar:'إنستاباي', cat:'android', type:'payments', dev:'Egyptian Banks Company', devAr:'شركة البنوك المصرية', egy:true, verified:true, version:'4.3.0', size:'36 MB', rating:4.6, reviews:58700, downloads:'2.6M', updated:'2026-12-01', icon:'⚡', color:'#0F9D58', desc:'حوّل الأموال فورًا بين البنوك المصرية عبر رقم الهاتف على مدار الساعة.', tags:['تحويل','مدفوعات','بنوك'], featured:true },
  { id:'nbe', name:'NBE Egypt', ar:'البنك الأهلي المصري', cat:'android', type:'banking', dev:'National Bank of Egypt', devAr:'البنك الأهلي المصري', egy:true, verified:true, version:'5.7.1', size:'68 MB', rating:4.5, reviews:47600, downloads:'2.0M', updated:'2026-11-27', icon:'🏦', color:'#0B6B3A', desc:'تطبيق البنك الأهلي المصري الرسمي لإدارة الحسابات والتحويلات والبطاقات.', tags:['بنوك','حسابات','مصر'], featured:false },
  { id:'cib', name:'CIB Egypt', ar:'سي آي بي مصر', cat:'android', type:'banking', dev:'CIB Egypt', devAr:'البنك التجاري الدولي', egy:true, verified:true, version:'9.1.0', size:'74 MB', rating:4.6, reviews:39400, downloads:'1.6M', updated:'2026-11-30', icon:'🏛️', color:'#0057A8', desc:'الخدمات المصرفية الرقمية لبنك CIB: تحويلات، إيداع، وإدارة بطاقاتك.', tags:['بنوك','تحويلات'], featured:false },
  { id:'baraka', name:'Al Baraka Egypt', ar:'بنك البركة مصر', cat:'android', type:'banking', dev:'Al Baraka Bank Egypt', devAr:'بنك البركة مصر', egy:true, verified:true, version:'3.9.2', size:'48 MB', rating:4.4, reviews:21800, downloads:'0.9M', updated:'2026-11-18', icon:'🕌', color:'#0E7C86', desc:'تطبيق بنك البركة مصر للخدمات المصرفية المتوافقة مع الشريعة الإسلامية.', tags:['بنوك','إسلامي'], featured:false },
  { id:'egyptpost', name:'Egypt Post', ar:'البريد المصري', cat:'android', type:'government', dev:'Egypt Post', devAr:'البريد المصري', egy:true, verified:true, version:'4.1.0', size:'52 MB', rating:4.5, reviews:26400, downloads:'1.2M', updated:'2026-11-22', icon:'📮', color:'#E8442E', desc:'تتبع shipments والطرود وتقديم خدمات البريد المصري من هاتفك.', tags:['بريد','حكومي','طرد'], featured:false },
  { id:'digitalegypt', name:'Digital Egypt', ar:'مصر الرقمية', cat:'android', type:'government', dev:'MCIT Egypt', devAr:'وزارة الاتصالات وتكنولوجيا المعلومات', egy:true, verified:true, version:'3.6.4', size:'58 MB', rating:4.6, reviews:31800, downloads:'1.8M', updated:'2026-12-02', icon:'🇪🇬', color:'#1E5AA8', desc:'البوابة الرقمية للخدمات الحكومية المصرية في مكان واحد للمواطنين.', tags:['حكومي','خدمات','مصر'], featured:true },
  { id:'egypass', name:'Egypass', ar:'إيجي باس', cat:'android', type:'government', dev:'MCIT Egypt', devAr:'وزارة الاتصالات وتكنولوجيا المعلومات', egy:true, verified:true, version:'2.8.0', size:'44 MB', rating:4.5, reviews:18700, downloads:'1.1M', updated:'2026-11-25', icon:'🪪', color:'#0E6E75', desc:'الهوية الرقمية المصرية للوصول الآمن للخدمات الحكومية والتطبيقات.', tags:['هوية رقمية','حكومي'], featured:false },
  { id:'cabinet', name:'Egypt Cabinet', ar:'مجلس الوزراء المصري', cat:'android', type:'government', dev:'Egyptian Cabinet', devAr:'مجلس الوزراء المصري', egy:true, verified:true, version:'2.3.1', size:'34 MB', rating:4.4, reviews:14200, downloads:'0.8M', updated:'2026-11-14', icon:'🏛️', color:'#C8102E', desc:'أخبار وقرارات مجلس الوزراء المصري والخدمات الحكومية الرسمية.', tags:['حكومي','أخبار'], featured:false },
  { id:'akhbar-egypt', name:'Akhbar Egypt', ar:'أخبار مصر', cat:'android', type:'news', dev:'Akhbar Al Youm', devAr:'أخبار اليوم', egy:true, verified:true, version:'5.2.0', size:'40 MB', rating:4.5, reviews:35600, downloads:'1.9M', updated:'2026-12-04', icon:'📰', color:'#D98E1B', desc:'أخبار مصر والعالم وتغطية مباشرة ومقالات رأي من صحافة مصرية.', tags:['أخبار','مصر'], featured:true },
  { id:'almasry', name:'Al Masry Al Youm', ar:'المصري اليوم', cat:'android', type:'news', dev:'Al Masry Al Youm', devAr:'المصري اليوم', egy:true, verified:true, version:'6.8.1', size:'46 MB', rating:4.6, reviews:42300, downloads:'2.2M', updated:'2026-12-03', icon:'📲', color:'#1B6FA8', desc:'جريدة مصرية يومية تغطي الأخبار والاقتصاد والرياضة والثقافة.', tags:['أخبار','جريدة'], featured:false },
  { id:'egypttoday', name:'Egypt Today', ar:'إيجبت توداي', cat:'android', type:'news', dev:'Egypt Today', devAr:'إيجبت توداي', egy:true, verified:true, version:'4.4.2', size:'38 MB', rating:4.4, reviews:19800, downloads:'1.0M', updated:'2026-11-20', icon:'📡', color:'#E23744', desc:'أخبار مصر بالعربية والإنجليزية مع تقارير عن الأعمال والسياحة.',
    tags:['أخبار','إنجليزي'], featured:false },
  { id:'opay', name:'OPay Egypt', ar:'أوباي مصر', cat:'android', type:'payments', dev:'OPay', devAr:'أوباي', egy:true, verified:true, version:'5.0.3', size:'62 MB', rating:4.5, reviews:34100, downloads:'1.7M', updated:'2026-11-28', icon:'💰', color:'#00A86B', desc:'محفظة رقمية للدفع والتحويل وشحن الهاتف ودفع الفواتير في مصر.', tags:['محفظة','مدفوعات'], featured:false },
  { id:'pinktaxi', name:'Pink Taxi Egypt', ar:'تاكسي وردي', cat:'android', type:'transport', dev:'Multibrains', devAr:'مالتيبرينز', egy:true, verified:true, version:'3.3.0', size:'36 MB', rating:4.4, reviews:16700, downloads:'0.9M', updated:'2026-11-16', icon:'🚕', color:'#E91E8C', desc:'خدمة تاكسي مصرية مع حجز سريع وتتبع الرحلة ودفع إلكتروني.', tags:['نقل','تاكسي','مصر'], featured:false },
  { id:'qnb', name:'QNB Egypt', ar:'كي إن بي مصر', cat:'android', type:'banking', dev:'QNB Finansbank Egypt', devAr:'كي إن بي فينانسبانك مصر', egy:true, verified:true, version:'7.1.4', size:'66 MB', rating:4.5, reviews:27500, downloads:'1.2M', updated:'2026-11-23', icon:'🏦', color:'#0F4C81', desc:'تطبيق بنك QNB مصر لإدارة الحساب والبطاقات والتحويلات المصرفية.', tags:['بنوك','بطاقات'], featured:false },
  { id:'egyshop', name:'Egypt Shopping', ar:'تسوق مصر', cat:'android', type:'shopping', dev:'Egypt Shopping', devAr:'تسوق مصر', egy:true, verified:true, version:'2.6.1', size:'32 MB', rating:4.3, reviews:12300, downloads:'0.7M', updated:'2026-11-12', icon:'🛍️', color:'#8B5E3C', desc:'تسق من متاجر مصرية مع عروض وتوصيل إلى كل المحافظات.', tags:['تسوق','متاجر','مصر'], featured:false }
];

/**_helper: عدد التطبيقات لكل قسم */
function countBySection(key) {
  if (key === 'home') return APPS.length;
  if (key === 'egy') return APPS.filter(a => a.egy).length;
  return APPS.filter(a => a.cat === key).length;
}

/** الترجمة الإنجليزية للتطبيقات: وصف + وسوم (الاسم والمطور بالإنجليزية موجودان بالفعل) */
const APP_TRANSLATIONS = {
  'whatsapp':      { desc: 'Free messaging and video calls with contacts worldwide, including groups and status updates.', tags: ['Messaging','Communication','Free'] },
  'youtube':       { desc: 'Watch millions of videos, subscribe to your favourite channels and discover Arabic and global content.', tags: ['Video','Entertainment','Education'] },
  'instagram':     { desc: 'Share moments through photos and videos, follow Arab creators and explore Reels.', tags: ['Photos','Social'] },
  'tiktok':        { desc: 'Short, creative videos with effects, music and trending Arabic clips.', tags: ['Video','Entertainment','Music'] },
  'google-maps':   { desc: 'Accurate navigation, live traffic and nearby places with user reviews.', tags: ['Maps','Navigation','Travel'] },
  'spotify':       { desc: 'Stream millions of songs, podcasts and Arabic and international playlists.', tags: ['Music','Podcasts'] },
  'netflix':       { desc: 'Series, films and originals in Arabic and worldwide, with offline downloads.', tags: ['Films','Series','Entertainment'] },
  'gmail':         { desc: 'Your email with smart search, attachments and automatic inbox organisation.', tags: ['Email','Productivity'] },
  'facebook':      { desc: 'Connect with friends and family, follow pages, groups and news.', tags: ['Social','News'] },
  'shazam':        { desc: 'Identify the song you are hearing in seconds and add it to your playlist.', tags: ['Music','Utilities'] },
  'duolingo':      { desc: 'Learn a new language with short, fun lessons and daily challenges.', tags: ['Education','Languages'] },
  'capcut':        { desc: 'Powerful video editor with effects, trimming, captions and ready-made templates.', tags: ['Editing','Video','Creative'] },
  'apple-music':   { desc: 'Ad-free music with editor-curated playlists, radio and weekly discoveries.', tags: ['Music','Subscription'] },
  'x':             { desc: 'Follow news and public conversations as they happen in Egypt and around the world.', tags: ['News','Social'] },
  'telegram':      { desc: 'Fast, secure messaging with large groups, channels and unlimited cloud storage.', tags: ['Messaging','Privacy'] },
  'discord':       { desc: 'Voice and text spaces for communities and gaming with custom servers.', tags: ['Gaming','Communities'] },
  'lightroom':     { desc: 'Professional photo editing with colour, lighting and presets synced across devices.', tags: ['Photography','Editing'] },
  'skype':         { desc: 'Voice and video calls and messages with low international rates.', tags: ['Calls','Communication'] },
  'procreate':     { desc: 'Professional digital painting for iPad with custom brushes and near-unlimited layers.', tags: ['Drawing','Creative'] },
  'goodnotes':     { desc: 'Handwritten notes and document organisation with searchable text.', tags: ['Education','Productivity'] },
  'vscode':        { desc: 'Lightweight yet powerful code editor with wide language support, extensions and built-in debugging.', tags: ['Coding','Productivity','Free'] },
  'office365':     { desc: 'Word, Excel, PowerPoint and Outlook with cloud storage and real-time collaboration.', tags: ['Office','Productivity','Subscription'] },
  'chrome':        { desc: 'Fast, secure browser with synced bookmarks, extensions and phishing protection.', tags: ['Browser','Internet','Free'] },
  'vlc':           { desc: 'Free media player that plays nearly every format without extra codecs.', tags: ['Video','Player','Free'] },
  'photoshop':     { desc: 'Professional image and graphic editing with layers and AI-powered tools.', tags: ['Design','Editing','Subscription'] },
  '7zip':          { desc: 'High-compression file archiving for 7z, ZIP, RAR and ISO formats.', tags: ['Utilities','Compression','Free'] },
  'terminal':      { desc: 'Modern terminal with tabs, PowerShell, CMD and WSL support plus full customisation.', tags: ['Coding','Utilities','Free'] },
  'appgallery':    { desc: 'Huawei’s official app store with verified apps and secure updates.', tags: ['Store','Apps'] },
  'petals':        { desc: 'Smart search and a fast browser with news, images, video and maps.', tags: ['Search','Browser'] },
  'huawei-music':  { desc: 'Cloud music library with recommended playlists, offline playback and high-quality audio.', tags: ['Music','Cloud'] },
  'huawei-video':  { desc: 'Films, series and exclusive content with downloads and multi-screen viewing.', tags: ['Video','Entertainment'] },
  'huawei-health': { desc: 'Track steps, sleep and heart rate with guided workouts and watch sync.', tags: ['Health','Fitness'] },
  'gimp':          { desc: 'Open-source image editor with layers, filters and professional drawing tools, completely free.', tags: ['Design','Open Source','Free'] },
  'libreoffice':   { desc: 'A complete, free office suite compatible with Microsoft Office formats.', tags: ['Office','Open Source','Free'] },
  'firefox':       { desc: 'Privacy-focused browser with built-in tracking protection and cross-device sync.', tags: ['Browser','Privacy','Free'] },
  'krita':         { desc: 'Open-source digital painting with custom brushes and natural media emulation.', tags: ['Drawing','Creative','Free'] },
  'audacity':      { desc: 'Multi-track audio recording and editing with effects and noise reduction.', tags: ['Audio','Editing','Free'] },
  'elmenus':       { desc: 'Discover restaurants and food across Egypt, order your favourite meal and track your delivery.', tags: ['Food','Delivery','Restaurants'] },
  'otlob':         { desc: 'An Egyptian food delivery platform with restaurant offers and live order tracking.', tags: ['Food','Delivery'] },
  'fawry':         { desc: 'Pay bills, transfer money and shop banking and insurance products from one wallet.', tags: ['Payments','Bills','Egypt'] },
  'instapay':      { desc: 'Transfer money instantly between Egyptian banks by phone number, around the clock.', tags: ['Transfers','Payments','Banks'] },
  'nbe':           { desc: 'Official National Bank of Egypt app for accounts, transfers and card management.', tags: ['Banking','Accounts','Egypt'] },
  'cib':           { desc: 'Digital banking services from CIB Egypt: transfers, deposits and card management.', tags: ['Banking','Transfers'] },
  'baraka':        { desc: 'Sharia-compliant digital banking services from Al Baraka Bank Egypt.', tags: ['Banking','Islamic'] },
  'egyptpost':     { desc: 'Track parcels and use Egypt Post services from your phone.', tags: ['Postal','Government','Tracking'] },
  'digitalegypt':  { desc: 'Egypt\'s digital gateway bringing government services together in one place for citizens.', tags: ['Government','Services','Egypt'] },
  'egypass':       { desc: 'Egyptian digital identity for secure access to government services and apps.', tags: ['Digital ID','Government'] },
  'cabinet':       { desc: 'Official news and decisions of the Egyptian Cabinet and government services.', tags: ['Government','News'] },
  'akhbar-egypt':  { desc: 'Egyptian news and live coverage with opinion articles from Akhbar Al Youm.', tags: ['News','Egypt'] },
  'almasry':       { desc: 'Daily Egyptian newspaper covering news, business, sports and culture.', tags: ['News','Newspaper'] },
  'egypttoday':    { desc: 'Egypt news in Arabic and English with reports on business and tourism.', tags: ['News','English'] },
  'opay':          { desc: 'Digital wallet for payments, transfers, mobile top-ups and bill payment in Egypt.', tags: ['Wallet','Payments'] },
  'pinktaxi':      { desc: 'An Egyptian ride-hailing service with fast booking, trip tracking and digital payment.', tags: ['Transport','Taxi','Egypt'] },
  'qnb':           { desc: 'QNB Egypt app for account, card and banking transactions management.', tags: ['Banking','Cards'] },
  'egyshop':       { desc: 'Shop from Egyptian stores with offers and delivery to every governorate.', tags: ['Shopping','Stores','Egypt'] }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { APP_VERSION, APPS, SECTIONS, PLATFORM_LABELS, APP_TRANSLATIONS, countBySection };
}
