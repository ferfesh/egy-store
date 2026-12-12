/**
 * EgyStore — إعدادات الاشتراك السنوي + سجل المشتركين والشرائح
 * الأسعار: 5$/سنة · عرض الإطلاق 1$/سنة لأول 1000 مشترك بشرائح مدى الحياة.
 * يُحفظ محليًا في localStorage (لا يوجد خادم بعد).
 */
(function () {
  'use strict';
  const KEY = 'egystore-pricing';
  const SUBS = 'egystore-subs';
  const DEFAULT = { yearly: '5', launch: '1', slots: '1000', grace: '30', active: true };

  const TIERS = [
    { from: 1, to: 100, price: 1 },
    { from: 101, to: 300, price: 2 },
    { from: 301, to: 600, price: 3 },
    { from: 601, to: 1000, price: 4 }
  ];

  function get() {
    let p;
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      if (raw.standard !== undefined && raw.yearly === undefined) raw.yearly = raw.standard;
      p = Object.assign({}, DEFAULT, raw);
    } catch (e) { p = Object.assign({}, DEFAULT); }
    if (typeof location !== 'undefined') {
      const q = new URLSearchParams(location.search);
      ['yearly', 'launch', 'slots', 'grace'].forEach((k) => { if (q.has(k)) p[k] = q.get(k); });
      if (q.has('standard') && !q.has('yearly')) p.yearly = q.get('standard');
      if (q.has('active')) p.active = q.get('active') !== '0';
    }
    return p;
  }
  function save(values) {
    try { localStorage.setItem(KEY, JSON.stringify(Object.assign(get(), values))); } catch (e) { /* private mode */ }
  }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) { /* private mode */ } }

  /** سعر الشريحة مدى الحياة لترتيب معيّن (null = السعر السنوي العادي) */
  function tierFor(rank) {
    const p = get();
    if (!p.active || rank > +p.slots) return null;
    const tier = TIERS.find((x) => rank >= x.from && rank <= x.to);
    return tier ? tier.price : +p.launch;
  }

  function loadSubs() {
    try { return JSON.parse(localStorage.getItem(SUBS) || '[]'); } catch (e) { return []; }
  }
  function saveSubs(list) { try { localStorage.setItem(SUBS, JSON.stringify(list)); } catch (e) { /* private mode */ } }

  function daysLeft(sub) {
    const due = new Date(sub.due);
    return Math.ceil((due.getTime() - Date.now()) / 864e5);
  }
  function statusOf(sub) {
    const p = get();
    const due = new Date(sub.due);
    const graceEnd = new Date(due.getTime() + (+p.grace) * 864e5);
    if (Date.now() <= due.getTime()) return 'active';
    if (Date.now() <= graceEnd.getTime()) return 'frozen';
    return 'lapsed';
  }

  /** تسجيل مشترك جديد — الترتيب يحدد العرض تلقائيًا */
  function subscribe(email) {
    const list = loadSubs();
    if (list.some((s) => s.email === email)) return { ok: false, reason: 'exists', sub: list.find((s) => s.email === email) };
    const rank = list.length + 1;
    const tier = tierFor(rank);
    const p = get();
    const now = new Date();
    const due = new Date(now);
    due.setFullYear(due.getFullYear() + 1);
    const sub = {
      email: email, rank: rank, price: tier === null ? +p.yearly : tier,
      lifetime: tier !== null, joined: now.toISOString().slice(0, 10),
      due: due.toISOString().slice(0, 10), status: 'active'
    };
    list.push(sub);
    saveSubs(list);
    return { ok: true, sub: sub };
  }

  /** تجديد سنوي: خلال المهلة يحافظ على الشريحة؛ بعدها يفقد العرض */
  function renew(email) {
    const list = loadSubs();
    const s = list.find((x) => x.email === email);
    if (!s) return { ok: false, reason: 'missing' };
    const p = get();
    const st = statusOf(s);
    const due = new Date(s.due);
    if (st === 'lapsed') { s.lifetime = false; s.price = +p.yearly; }
    const next = new Date(due);
    next.setFullYear(next.getFullYear() + 1);
    s.due = next.toISOString().slice(0, 10);
    s.status = 'active';
    s.lastRenew = new Date().toISOString().slice(0, 10);
    saveSubs(list);
    return { ok: true, sub: s, kept: st !== 'lapsed' };
  }

  function clearSubs() { try { localStorage.removeItem(SUBS); } catch (e) { /* private mode */ } }

  function stats() {
    const p = get();
    const list = loadSubs();
    return {
      count: list.length, slots: +p.slots,
      remaining: Math.max(0, +p.slots - list.length),
      tiers: TIERS.map((x) => ({ from: x.from, to: x.to, price: x.price,
        taken: list.filter((s) => s.rank >= x.from && s.rank <= x.to).length }))
    };
  }

  window.PRICING = get();
  window.Pricing = { get, save, reset, tierFor, subscribe, renew, statusOf, daysLeft, stats, loadSubs, clearSubs, TIERS, KEY, SUBS, DEFAULT };
})();
