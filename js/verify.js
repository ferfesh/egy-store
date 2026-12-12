/**
 * EgyStore — التحقق التلقائي من التطبيقات المقدَّمة (فكرة المتاجر الكبرى مبسّطة).
 * يفحص البيانات فورًا ويعطي قرارًا: مقبول تلقائيًا / مراجعة يدوية / مرفوض.
 */
(function () {
  'use strict';
  const KEY = 'egystore-submissions';
  const PLATFORMS = ['android', 'ios', 'windows', 'huawei', 'linux'];
  const BANNED = /\b(hack|crack|keygen|warez|serial|pirat|فيروس|كراك)\b/i;

  // كل فحص: مفتاح الترجمة + وزن الخصم عند الفشل + حرج؟
  const CHECKS = [
    { id: 'name', weight: 25, critical: true, run: (s) => {
        const n = String(s.appname || '').trim();
        return n.length >= 2 && n.length <= 40 ? null : { ok: false, detail: n.length ? '2–40' : '' };
      } },
    { id: 'unique', weight: 25, critical: true, run: (s, catalog) => {
        const n = String(s.appname || '').trim().toLowerCase();
        return catalog.some((a) => a.name.toLowerCase() === n || a.ar === String(s.appname || '').trim()) ? { ok: false } : null;
      } },
    { id: 'developer', weight: 10, critical: false, run: (s) => {
        return String(s.developer || '').trim().length >= 2 ? null : { ok: false };
      } },
    { id: 'email', weight: 10, critical: false, run: (s) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s.email || '').trim()) ? null : { ok: false };
      } },
    { id: 'description', weight: 15, critical: false, run: (s) => {
        const d = String(s.description || '').trim();
        return d.length >= 30 && d.length <= 500 ? null : { ok: false, detail: d.length + ' / 30–500' };
      } },
    { id: 'platform', weight: 10, critical: true, run: (s) => {
        return PLATFORMS.includes(String(s.platform)) ? null : { ok: false };
      } },
    { id: 'markup', weight: 15, critical: true, run: (s) => {
        return /<\s*(script|iframe|style)\b/i.test(String(s.description || '')) ? { ok: false } : null;
      } },
    { id: 'spam', weight: 20, critical: true, run: (s) => {
        return BANNED.test(String(s.appname || '') + ' ' + String(s.description || '')) ? { ok: false } : null;
      } }
  ];

  function run(s, catalog) {
    let score = 100;
    let rejected = false;
    const results = CHECKS.map((c) => {
      const fail = c.run(s, catalog || []);
      const ok = !fail;
      if (!ok) { score -= c.weight; if (c.critical) rejected = true; }
      return { id: c.id, ok: ok, detail: (fail && fail.detail) || '' };
    });
    score = Math.max(0, score);
    const level = rejected ? 'rejected' : (results.every((r) => r.ok) ? 'verified' : (score >= 60 ? 'review' : 'rejected'));
    const cert = 'EG-' + Math.abs(hash(JSON.stringify(s))).toString(36).toUpperCase().slice(0, 8);
    const record = {
      cert: cert, level: level, score: score, at: new Date().toISOString(),
      appname: s.appname, platform: s.platform, developer: s.developer, email: s.email, description: s.description,
      results: results
    };
    save(record);
    return record;
  }

  function hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) { h = ((h << 5) - h + str.charCodeAt(i)) | 0; }
    return h;
  }

  function save(record) {
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || '[]');
      list.push(record);
      localStorage.setItem(KEY, JSON.stringify(list));
    } catch (e) { /* private mode */ }
  }
  function list() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }

  window.Verify = { run, list, CHECKS, PLATFORMS, KEY };
})();
