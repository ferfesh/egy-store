/**
 * EgyStore — منطق الواجهة (ثنائي اللغة)
 * يعتمد على js/data.js كمصدر بيانات وjs/i18n.js للترجمة.
 */
(function () {
  'use strict';

  const $  = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const t  = (key, vars) => window.I18N.t(key, vars);
  const isAr = () => window.I18N.getLang() === 'ar';

  const ICON_IDS = new Set(['7zip','appgallery','apple-music','audacity','capcut','chrome','discord','duolingo','facebook','firefox','gmail','goodnotes','google-maps','huawei-health','huawei-music','huawei-video','instagram','krita','libreoffice','lightroom','netflix','office365','petals','photoshop','procreate','shazam','skype','spotify','telegram','terminal','tiktok','vlc','vscode','whatsapp','x','youtube']);
  const iconImg = (a) => ICON_IDS.has(a.id) ? '<img src="assets/icons/' + esc(a.id) + '.png" alt="" loading="lazy" onerror="this.remove()">' : '';
  const state = { section: 'home', query: '', sort: 'popular', egyOnly: false, egyType: 'all', egyOs: 'all',
    os: (window.Devices && window.Devices.detectOs()) || 'all' };
  let currentAppId = null;

  /* ---------- helpers ---------- */
  function esc(value) {
    return String(value).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[c]);
  }
  function parseDownloads(text) {
    const n = parseFloat(String(text).replace(/[^\d.]/g, '')) || 0;
    if (/B/i.test(text)) return n * 1e9;
    if (/M/i.test(text)) return n * 1e6;
    if (/K/i.test(text)) return n * 1e3;
    return n;
  }
  function formatMillions(n) {
    return n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : Math.round(n / 1e3) + 'K';
  }
  function appName(a) { return isAr() ? a.ar : a.name; }
  function appDev(a)  { return isAr() ? a.devAr : a.dev; }
  function appDesc(a) {
    const en = APP_TRANSLATIONS[a.id];
    return isAr() ? a.desc : (en && en.desc ? en.desc : a.desc);
  }
  function appTags(a) {
    const en = APP_TRANSLATIONS[a.id];
    return isAr() ? a.tags : (en && en.tags ? en.tags : a.tags);
  }
  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- rendering ---------- */
  function renderNav() {
    $('#footer-links').innerHTML = SECTIONS.filter((s) => s.key !== 'home').map((s) =>
      `<button class="link-btn" data-section="${s.key}">${esc(t('nav.' + s.key))}</button>`
    ).join('');
  }

  function renderCategories() {
    $('#category-grid').innerHTML = SECTIONS.filter((s) => s.key !== 'home').map((s) =>
      `<button class="cat-card${s.key === 'egy' ? ' egy' : ''}" data-section="${s.key}">
        <span class="ci">${s.icon}</span>
        <b>${esc(t('nav.' + s.key))}</b>
        <small>${countBySection(s.key)} ${esc(t('cat.count'))}</small>
      </button>`
    ).join('');
  }

  function renderStats() {
    const totalDownloads = APPS.reduce((sum, a) => sum + parseDownloads(a.downloads), 0);
    const stats = [
      [APPS.length + '+', t('stat.apps')],
      [countBySection('egy') + '+', t('stat.egy')],
      ['5', t('stat.platforms')],
      [formatMillions(totalDownloads) + '+', t('stat.downloads')]
    ];
    $('#hero-stats').innerHTML = stats.map(([n, l]) =>
      `<div class="stat"><b>${n}</b><span>${l}</span></div>`
    ).join('');
  }

  function renderEgyOptions() {
    const types = Array.from(new Set(APPS.filter((a) => a.egy).map((a) => a.type)));
    const systems = Array.from(new Set(APPS.filter((a) => a.egy).map((a) => a.cat)));
    $('#egy-type-filter').innerHTML = '<option value="all">' + esc(t('egy.allTypes')) + '</option>' +
      types.map((k) => '<option value="' + esc(k) + '">' + esc(t('type.' + k)) + '</option>').join('');
    $('#egy-os-filter').innerHTML = '<option value="all">' + esc(t('egy.allOs')) + '</option>' +
      systems.map((k) => '<option value="' + esc(k) + '">' + esc(t('nav.' + k)) + '</option>').join('');
    $('#egy-type-filter').value = state.egyType;
    $('#egy-os-filter').value = state.egyOs;
  }

  function renderEgySpotlight() {
    let picked = APPS.filter((a) => a.egy);
    if (state.egyType !== 'all') picked = picked.filter((a) => a.type === state.egyType);
    if (state.egyOs !== 'all') picked = picked.filter((a) => a.cat === state.egyOs);
    picked.sort((a, b) => Number(b.featured) - Number(a.featured));
    $('#egy-grid').innerHTML = picked.map(appCard).join('') || '<p class="egy-empty">' + esc(t('empty.title')) + '</p>';
    $('#egy-count').textContent = t('egy.count', { count: picked.length });
  }

  function osLabel(key) { return key === 'all' ? t('os.all') : t('nav.' + key); }

  function renderOsStrip() {
    const strip = $('#os-strip');
    if (!strip || !window.Devices) return;
    const os = state.os;
    const devices = os === 'all' ? [] : Devices.forOs(os);
    const options = [['all', t('os.all')]].concat(Devices.OSES.map((k) => [k, t('nav.' + k)]));

    let html = '<div class="os-row"><span class="os-now">💻 ' + esc(t('os.youAre', { os: osLabel(Devices.detectOs()) })) + '</span>' +
      '<label class="os-pick"><span>' + esc(t('os.show')) + '</span><select id="os-select">' +
      options.map(([k, l]) => '<option value="' + k + '"' + (k === os ? ' selected' : '') + '>' + esc(l) + '</option>').join('') +
      '</select></label></div>';

    if (os !== 'all') {
      html += '<div class="os-devices"><span>' + esc(t('os.devices')) + '</span>';
      if (devices.length) {
        html += devices.map((d) => '<b class="device-chip">' + esc(d.name) + (d.current ? ' · ' + esc(t('os.thisDevice')) : '') + '</b>').join('');
      } else {
        html += '<form class="os-signin" id="os-signin"><em>' + esc(t('os.noDevices', { os: osLabel(os) })) + ' ' + esc(t('os.signIn')) + '</em>' +
          '<input name="label" required data-i18n-placeholder="os.email" placeholder="' + esc(t('os.email')) + '">' +
          '<button class="btn-gold" type="submit">' + esc(t('os.signInBtn')) + '</button></form>';
      }
      html += '</div>';
    }
    strip.innerHTML = html;

    $('#os-select').addEventListener('change', (e) => {
      state.os = e.target.value;
      renderOsStrip();
      renderApps();
    });
    const signin = $('#os-signin');
    if (signin) signin.addEventListener('submit', (e) => {
      e.preventDefault();
      const res = Devices.addDevice(os, e.target.elements.label.value);
      toast(t(res.ok ? 'os.added' : 'os.exists', { name: res.name, os: osLabel(os) }));
      renderOsStrip();
      renderApps();
    });
  }

  function renderChips() {
    $('#filter-chips').innerHTML = SECTIONS.map((s) =>
      `<button class="chip${s.key === state.section ? ' active' : ''}" data-section="${s.key}">${esc(t('nav.' + s.key))}</button>`
    ).join('');
  }

  function appCard(a) {
    return `<article class="app-card" data-id="${esc(a.id)}" style="--app-color:${esc(a.color)}">
      <div class="app-top">
        <div class="app-icon">${esc(a.icon)}${iconImg(a)}</div>
        <div class="app-title">
          <h3 class="app-name">${esc(appName(a))} <span class="app-name-en">${esc(isAr() ? a.name : a.ar)}</span></h3>
          <p class="app-dev">${esc(appDev(a))} · ${esc(a.version)}</p>
          <div class="app-badges">
            <span class="badge platform">${esc(t('nav.' + a.cat))}</span>
            ${a.egy ? `<span class="badge egy-badge">${esc(t('badge.egy'))}</span><span class="badge type-badge">${esc(t('type.' + a.type))}</span>` : ''}
            ${a.verified ? `<span class="badge verified">${esc(t('badge.verified'))}</span>` : ''}
          </div>
        </div>
      </div>
      <p class="app-desc">${esc(appDesc(a))}</p>
      <div class="app-foot">
        <span class="rating">★ ${a.rating.toFixed(1)} <span class="reviews">(${a.reviews.toLocaleString('en-US')})</span></span>
        <span class="dl">⬇ ${esc(a.downloads)}</span>
      </div>
    </article>`;
  }

  function getFilteredApps() {
    let list = APPS.slice();

    if (state.section === 'egy') list = list.filter((a) => a.egy);
    else if (state.section !== 'home') list = list.filter((a) => a.cat === state.section);
    else if (state.os !== 'all') list = list.filter((a) => a.cat === state.os);
    if (state.egyOnly) list = list.filter((a) => a.egy);

    const q = state.query.trim().toLowerCase();
    if (q) {
      list = list.filter((a) => [
        a.name, a.ar, a.dev, a.devAr, a.desc,
        (APP_TRANSLATIONS[a.id] || {}).desc || '',
        ...a.tags, ...((APP_TRANSLATIONS[a.id] || {}).tags || [])
      ].join(' ').toLowerCase().includes(q));
    }

    const sorters = {
      popular: (a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads),
      rating:  (a, b) => b.rating - a.rating,
      reviews: (a, b) => b.reviews - a.reviews,
      newest:  (a, b) => String(b.updated).localeCompare(String(a.updated)),
      name:    (a, b) => appName(a).localeCompare(appName(b), isAr() ? 'ar' : 'en')
    };
    list.sort(sorters[state.sort] || sorters.popular);
    return list;
  }

  function updateCatalogHeader(list) {
    const title = $('#catalog-title');
    const sub = $('#catalog-sub');
    const count = $('#result-count');

    if (state.section === 'egy' || state.egyOnly) {
      title.textContent = t('catalog.egyTitle');
      sub.textContent = t('catalog.egySub');
    } else if (state.section === 'home') {
      title.textContent = t('catalog.title');
      sub.textContent = t('catalog.sub');
    } else {
      title.textContent = t('catalog.platformTitle', { name: t('nav.' + state.section), count: countBySection(state.section) });
      sub.textContent = t('catalog.platformSub', { name: t('nav.' + state.section) });
    }
    count.textContent = t('catalog.results', { count: list.length });
  }

  function renderApps() {
    const list = getFilteredApps();
    $('#app-grid').innerHTML = list.map(appCard).join('');
    $('#empty-state').hidden = list.length > 0;
    updateCatalogHeader(list);
    updateActiveControls();
  }

  function updateActiveControls() {
    $$('[data-section]').forEach((el) => {
      el.classList.toggle('active', el.dataset.section === state.section);
    });
    $('#egy-toggle').checked = state.egyOnly || state.section === 'egy';
  }

  function updateVersion() {
    $('#version').textContent = t('footer.version', { version: window.APP_VERSION || '1.0.0' });
  }

  function renderAll() {
    renderEgyOptions();
    renderOsStrip();
    renderNav();
    renderCategories();
    renderStats();
    renderEgySpotlight();
    renderChips();
    renderApps();
    renderCounter();
    updateVersion();
  }

  /* ---------- interactions ---------- */
  function setSection(key) {
    state.section = key;
    state.egyOnly = key === 'egy';
    renderChips();
    renderApps();
  }

  function openApp(id) {
    const a = APPS.find((x) => x.id === id);
    if (!a) return;
    currentAppId = id;

    const icon = $('#modal-icon');
    icon.innerHTML = esc(a.icon) + iconImg(a);
    icon.style.setProperty('--app-color', a.color);
    $('#modal-title').textContent = appName(a);
    $('#modal-sub').textContent = (isAr() ? a.name : a.ar) + ' — ' + appDev(a);
    $('#modal-badges').innerHTML =
      `<span class="badge platform">${esc(t('nav.' + a.cat))}</span>` +
      (a.egy ? `<span class="badge egy-badge">${esc(t('badge.egy'))}</span>` : '') +
      (a.verified ? `<span class="badge verified">${esc(t('badge.verified'))}</span>` : '');
    $('#modal-desc').textContent = appDesc(a);

    const meta = [
      [t('meta.version'), a.version], [t('meta.size'), a.size],
      [t('meta.rating'), '★ ' + a.rating.toFixed(1)], [t('meta.downloads'), a.downloads],
      [t('meta.updated'), a.updated], [t('meta.developer'), appDev(a)]
    ];
    $('#modal-meta').innerHTML = meta.map(([k, v]) =>
      `<div class="meta"><small>${esc(k)}</small><b>${esc(v)}</b></div>`
    ).join('');
    $('#modal-tags').innerHTML = appTags(a).map((tag) => `<span class="tag">#${esc(tag)}</span>`).join('');

    $('#fav-btn').textContent = t('modal.fav');
    $('#modal').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#install-btn').onclick = () => toast(t('toast.install', { name: appName(a) }));
    $('#fav-btn').onclick = (e) => {
      e.target.textContent = t('modal.favAdded');
      toast(t('toast.fav', { name: appName(a) }));
    };
  }

  function closeModal(selector) {
    $(selector).hidden = true;
    document.body.style.overflow = '';
    if (selector === '#modal') currentAppId = null;
  }

  function openSubmit() {
    $('#verify-result').hidden = true;
    $('#submit-form').hidden = false;
    $('#submit-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openSubscribe() {
    $('#subscribe-form').hidden = false;
    $('#congrats').hidden = true;
    $('#subscribe-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function renderCounter() {
    const s = Pricing.stats();
    const pct = Math.min(100, Math.round((s.count / s.slots) * 100));
    const num = s.count + ' / ' + s.slots;
    if ($('#counter-num')) {
      $('#counter-num').textContent = num;
      $('#counter-fill').style.width = pct + '%';
      $('#counter-remaining').textContent = s.count >= s.slots
        ? t('counter.full') : t('counter.remaining', { n: s.remaining });
      $('#counter-tiers').innerHTML = [1, 2, 3, 4, 5].map((i) => {
        const tier = s.tiers[i - 1];
        const taken = tier ? ' <span class="tier-taken">' + t('counter.taken', { n: tier.taken }) + '</span>' : '';
        return '<li class="tier-' + i + '">' + esc(t('counter.t' + i)) + taken + '</li>';
      }).join('');
    }
    if ($('#band-num')) {
      $('#band-num').textContent = num;
      $('#band-fill').style.width = pct + '%';
      $('#band-remaining').textContent = s.count >= s.slots
        ? t('counter.full') : t('counter.remaining', { n: s.remaining });
    }
  }

  function showCongrats(sub, exists) {
    $('#subscribe-form').hidden = true;
    const box = $('#congrats');
    box.hidden = false;
    $('#congrats-rank').textContent = exists ? t('congrats.exists', { rank: sub.rank }) : t('congrats.rank', { rank: sub.rank });
    const offer = sub.lifetime
      ? t('congrats.offer', { price: sub.price }) + ' · ' + t('congrats.life')
      : t('congrats.offer', { price: sub.price }) + ' · ' + t('congrats.plain');
    $('#congrats-offer').textContent = offer;
    $('#congrats-next').textContent = t('congrats.next', { date: sub.due });
    $('#congrats-condition').textContent = t('congrats.condition', { grace: Pricing.get().grace });
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const langBtn = e.target.closest('.lang-btn');
      if (langBtn) { window.I18N.setLang(langBtn.dataset.lang); return; }

      const sectionBtn = e.target.closest('[data-section]');
      if (sectionBtn) { setSection(sectionBtn.dataset.section); return; }

      const card = e.target.closest('.app-card');
      if (card) { openApp(card.dataset.id); return; }

      if (e.target.closest('[data-close]')) { closeModal('#modal'); return; }
      if (e.target.closest('[data-close-submit]')) { closeModal('#submit-modal'); return; }
      if (e.target.closest('[data-close-subscribe]')) { closeModal('#subscribe-modal'); return; }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal('#modal'); closeModal('#submit-modal'); closeModal('#subscribe-modal');
      }
    });

    window.addEventListener('egystore:langchange', () => {
      renderAll();
      if (currentAppId && !$('#modal').hidden) openApp(currentAppId);
    });

    ['#site-search', '#hero-search'].forEach((sel) => {
      $(sel).addEventListener('input', (e) => {
        state.query = e.target.value;
        ($(sel) === $('#site-search') ? $('#hero-search') : $('#site-search')).value = state.query;
        renderApps();
      });
      $(sel).addEventListener('keydown', (e) => {
        if (e.key === 'Enter') $('#catalog').scrollIntoView({ behavior: 'smooth' });
      });
    });
    $('#hero-search-btn').addEventListener('click', () => $('#catalog').scrollIntoView({ behavior: 'smooth' }));

    $('#egy-type-filter').addEventListener('change', (e) => { state.egyType = e.target.value; renderEgySpotlight(); });
    $('#egy-os-filter').addEventListener('change', (e) => { state.egyOs = e.target.value; renderEgySpotlight(); });

    $('#sort-select').addEventListener('change', (e) => { state.sort = e.target.value; renderApps(); });
    $('#egy-toggle').addEventListener('change', (e) => {
      state.egyOnly = e.target.checked;
      if (!e.target.checked && state.section === 'egy') state.section = 'home';
      renderChips();
      renderApps();
    });
    $('#reset-filters').addEventListener('click', () => {
      state.query = ''; state.egyOnly = false; state.section = 'home'; state.sort = 'popular';
      $('#site-search').value = ''; $('#hero-search').value = '';
      $('#sort-select').value = 'popular';
      renderChips(); renderApps();
    });

    ['#open-submit', '#open-submit-2', '#open-submit-3', '#open-submit-4'].forEach((sel) =>
      $(sel).addEventListener('click', openSubmit)
    );
    $('#submit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const f = e.target;
      const record = Verify.run({
        appname: f.elements.appname.value, platform: f.elements.platform.value,
        developer: f.elements.developer.value, email: f.elements.email.value,
        description: f.elements.description.value
      }, APPS);
      f.hidden = true;
      $('#verify-result').hidden = false;
      $('#verify-title').textContent = t('ver.title');
      $('#verify-title').className = 'verify-' + record.level;
      $('#verify-score').innerHTML = '<b>' + esc(t('ver.' + record.level)) + '</b> · ' + esc(t('ver.score', { score: record.score }));
      $('#verify-checks').innerHTML = record.results.map((r) =>
        '<li class="' + (r.ok ? 'ok' : 'bad') + '">' + (r.ok ? '✓' : '✗') + ' ' + esc(t('ver.check.' + r.id)) +
        (r.detail ? ' <small>' + esc(r.detail) + '</small>' : '') + '</li>'
      ).join('');
      $('#verify-cert').textContent = t('ver.cert', { cert: record.cert });
      f.reset();
      if (record.level === 'verified') toast(t('toast.submit', { name: record.appname }));
    });
    $('#verify-again').addEventListener('click', () => {
      $('#verify-result').hidden = true;
      $('#submit-form').hidden = false;
      $('#submit-form').elements.appname.focus();
    });

    document.querySelectorAll('.price-btn').forEach((btn) =>
      btn.addEventListener('click', () => openSubscribe())
    );
    $('#subscribe-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const res = Pricing.subscribe(e.target.elements.email.value.trim());
      if (res.ok || res.reason === 'exists') {
        showCongrats(res.sub, !res.ok);
        renderCounter();
        if (res.ok) toast(t('sub.toast'));
      }
      e.target.reset();
    });
    $('#congrats-close').addEventListener('click', () => closeModal('#subscribe-modal'));
  }

  /* ---------- init ---------- */
  if (window.Devices) Devices.registerCurrent();
  renderAll();
  bindEvents();
})();
