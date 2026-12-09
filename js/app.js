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
  const state = { section: 'home', query: '', sort: 'popular', egyOnly: false, egyType: 'all', egyOs: 'all' };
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
  function hideHeader() { $('.site-header').classList.add('header-hidden'); }
  function bindHeaderScroll() {
    const header = $('.site-header');
    let lastY = window.scrollY;
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y > 90 && y > lastY) header.classList.add('header-hidden');
      else if (y < lastY || y <= 90) header.classList.remove('header-hidden');
      lastY = y;
    }, { passive: true });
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
    $('#main-nav').innerHTML = SECTIONS.map((s) =>
      `<button class="nav-btn${s.key === state.section ? ' active' : ''}" data-section="${s.key}">
        <span class="ico">${s.icon}</span>${esc(t('nav.' + s.key))}
      </button>`
    ).join('');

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
    renderNav();
    renderCategories();
    renderStats();
    renderEgySpotlight();
    renderApps();
    updateVersion();
  }

  /* ---------- interactions ---------- */
  function setSection(key, scroll) {
    state.section = key;
    state.egyOnly = key === 'egy';
    renderApps();
    if (scroll !== false) {
      hideHeader();
      $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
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
    $('#submit-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function openSubscribe(plan) {
    $('#subscribe-form').elements.plan.value = plan;
    $('#subscribe-modal').hidden = false;
    document.body.style.overflow = 'hidden';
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
      renderApps();
    });
    $('#reset-filters').addEventListener('click', () => {
      state.query = ''; state.egyOnly = false; state.section = 'home'; state.sort = 'popular';
      $('#site-search').value = ''; $('#hero-search').value = '';
      $('#sort-select').value = 'popular';
      renderApps();
    });

    ['#open-submit', '#open-submit-2', '#open-submit-3', '#open-submit-4'].forEach((sel) =>
      $(sel).addEventListener('click', openSubmit)
    );
    $('#submit-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = e.target.elements.appname.value.trim();
      closeModal('#submit-modal');
      e.target.reset();
      toast(t('toast.submit', { name: name }));
    });

    document.querySelectorAll('.price-btn').forEach((btn) =>
      btn.addEventListener('click', () => openSubscribe(btn.dataset.plan))
    );
    $('#subscribe-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const plan = e.target.elements.plan.value;
      closeModal('#subscribe-modal');
      e.target.reset();
      toast(t('sub.toast') + (plan === '1' ? ' ($1)' : ' ($5)'));
    });
  }

  /* ---------- init ---------- */
  renderAll();
  bindEvents();
  bindHeaderScroll();
})();
