/** إعدادات الاشتراك — تُقرأ من localStorage وتُستخدم في المتجر ولوحة التحكم */
(function () {
  'use strict';
  const KEY = 'egystore-pricing';
  const DEFAULT = { standard: '5', launch: '1', slots: '1000', active: true };

  function get() {
    let p;
    try { p = Object.assign({}, DEFAULT, JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch (e) { p = Object.assign({}, DEFAULT); }
    if (typeof location !== 'undefined') {
      const q = new URLSearchParams(location.search);
      ['standard', 'launch', 'slots'].forEach((k) => { if (q.has(k)) p[k] = q.get(k); });
      if (q.has('active')) p.active = q.get('active') !== '0';
    }
    return p;
  }
  function save(values) {
    localStorage.setItem(KEY, JSON.stringify(Object.assign(get(), values)));
  }
  function reset() { localStorage.removeItem(KEY); }

  window.PRICING = get();
  window.Pricing = { get, save, reset, KEY, DEFAULT };
})();
