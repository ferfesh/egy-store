/**
 * EgyStore — استشعار نظام التشغيل وسجل الأجهزة المحلي
 * يُخزَّن سجل الأجهزة في localStorage (لا يوجد خادم بعد).
 */
(function () {
  'use strict';
  const KEY = 'egystore-devices';
  const OSES = ['android', 'ios', 'windows', 'huawei', 'linux'];

  function detectOs() {
    const ua = (navigator.userAgent || '').toLowerCase();
    const plat = (((navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform) || '').toLowerCase();
    if (/android/.test(ua)) return /huawei|harmony/.test(ua) ? 'huawei' : 'android';
    if (/iphone|ipad|ipod/.test(ua)) return 'ios';
    if (/win/.test(plat) || /windows/.test(ua)) return 'windows';
    if (/mac/.test(plat) || /macintosh/.test(ua)) return 'ios'; // متاجر آبل على macOS
    if (/linux/.test(plat) || /linux/.test(ua)) return 'linux';
    return 'all';
  }

  function browserName() {
    const ua = navigator.userAgent || '';
    if (/Edg\//.test(ua)) return 'Edge';
    if (/OPR\//.test(ua)) return 'Opera';
    if (/Chrome\//.test(ua)) return 'Chrome';
    if (/Firefox\//.test(ua)) return 'Firefox';
    if (/Safari\//.test(ua)) return 'Safari';
    return 'Browser';
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }
  function save(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* private mode */ }
  }

  /** تسجيل المتصفح الحالي جهازًا على نظام تشغيله (عند أول زيارة) */
  function registerCurrent() {
    const os = detectOs();
    if (os === 'all') return null;
    const id = os + '-' + browserName().toLowerCase();
    const list = load();
    if (!list.some((d) => d.id === id)) {
      const device = { id: id, os: os, name: browserName(), current: true, added: new Date().toISOString().slice(0, 10) };
      list.push(device);
      save(list);
      return device;
    }
    return list.find((d) => d.id === id);
  }

  function forOs(os) { return load().filter((d) => d.os === os); }

  /** إضافة جهاز "اتصال من جهاز آخر" — بريد أو اسم الجهاز (واجهة محلية بدون خادم) */
  function addDevice(os, label) {
    const name = String(label || '').trim() || 'Device';
    const id = os + '-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const list = load();
    if (list.some((d) => d.id === id)) return { ok: false, name: name };
    list.push({ id: id, os: os, name: name, current: false, added: new Date().toISOString().slice(0, 10) });
    save(list);
    return { ok: true, name: name };
  }

  function reset() {
    try { localStorage.removeItem(KEY); } catch (e) { /* private mode */ }
  }

  window.Devices = { OSES, detectOs, registerCurrent, forOs, addDevice, reset, load };
})();
