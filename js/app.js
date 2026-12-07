/**
 * EgyStore — منطق الواجهة
 * يعتمد بالكامل على js/data.js كمصدر للبيانات.
 */
(function () {
  'use strict';

  const $  = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const state = { section: 'home', query: '', sort: 'popular', egyOnly: false };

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
  function sectionLabel(key) {
    const s = SECTIONS.find((x) => x.key === key);
    return s ? s.label : 'الكل';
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
        <span class="ico">${s.icon}</span>${esc(s.label)}
      </button>`
    ).join('');

    $('#footer-links').innerHTML = SECTIONS.filter((s) => s.key !== 'home').map((s) =>
      `<button class="link-btn" data-section="${s.key}">${esc(s.label)}</button>`
    ).join('');
  }

  function renderCategories() {
    const keys = SECTIONS.filter((s) => s.key !== 'home');
    $('#category-grid').innerHTML = keys.map((s) => {
      const count = countBySection(s.key);
      return `<button class="cat-card${s.key === 'egy' ? ' egy' : ''}" data-section="${s.key}">
        <span class="ci">${s.icon}</span>
        <b>${esc(s.label)}</b>
        <small>${count} تطبيق متاح</small>
      </button>`;
    }).join('');
  }

  function renderStats() {
    const totalDownloads = APPS.reduce((sum, a) => sum + parseDownloads(a.downloads), 0);
    const stats = [
      [APPS.length + '+', 'تطبيق ولعبة موثّقة'],
      [countBySection('egy') + '+', 'تطبيق مصري معتمد'],
      ['5', 'منصات مدعومة'],
      [formatMillions(totalDownloads) + '+', 'تحميل شهري']
    ];
    $('#hero-stats').innerHTML = stats.map(([n, l]) =>
      `<div class="stat"><b>${n}</b><span>${l}</span></div>`
    ).join('');
  }

  function renderEgySpotlight() {
    const picked = APPS.filter((a) => a.egy).sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 4);
    $('#egy-grid').innerHTML = picked.map(appCard).join('');
  }

  function renderChips() {
    const chips = [{ key: 'home', label: 'الكل' }].concat(SECTIONS.filter((s) => s.key !== 'home'));
    $('#filter-chips').innerHTML = chips.map((s) =>
      `<button class="chip${s.key === state.section ? ' active' : ''}" data-section="${s.key}">${esc(s.label)}</button>`
    ).join('');
  }

  function appCard(a) {
    return `<article class="app-card" data-id="${esc(a.id)}" style="--app-color:${esc(a.color)}">
      <div class="app-top">
        <div class="app-icon">${esc(a.icon)}</div>
        <div class="app-title">
          <h3 class="app-name">${esc(a.ar)} <span style="font-size:11px;color:var(--mut);font-weight:600">${esc(a.name)}</span></h3>
          <p class="app-dev">${esc(a.devAr)} · ${esc(a.version)}</p>
          <div class="app-badges">
            <span class="badge platform">${esc(PLATFORM_LABELS[a.cat])}</span>
            ${a.egy ? '<span class="badge egy-badge">🇪🇬 Egy Store</span>' : ''}
            ${a.verified ? '<span class="badge verified">✓ موثّق</span>' : ''}
          </div>
        </div>
      </div>
      <p class="app-desc">${esc(a.desc)}</p>
      <div class="app-foot">
        <span class="rating">★ ${a.rating.toFixed(1)} <span style="color:var(--mut);font-weight:400">(${a.reviews.toLocaleString('en-US')})</span></span>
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
      list = list.filter((a) => [a.name, a.ar, a.dev, a.devAr, a.desc, ...a.tags]
        .join(' ').toLowerCase().includes(q));
    }

    const sorters = {
      popular: (a, b) => parseDownloads(b.downloads) - parseDownloads(a.downloads),
      rating:  (a, b) => b.rating - a.rating,
      reviews: (a, b) => b.reviews - a.reviews,
      newest:  (a, b) => String(b.updated).localeCompare(String(a.updated)),
      name:    (a, b) => a.ar.localeCompare(b.ar, 'ar')
    };
    list.sort(sorters[state.sort] || sorters.popular);
    return list;
  }

  function updateCatalogHeader(list) {
    const title = $('#catalog-title');
    const sub = $('#catalog-sub');
    const count = $('#result-count');

    if (state.section === 'egy' || state.egyOnly) {
      title.textContent = 'Egy Store — إبداع مصري';
      sub.textContent = 'تطبيقات وألعاب مصرية وعربية تمت مراجعتها واعتمادها.';
    } else if (state.section === 'home') {
      title.textContent = 'كل التطبيقات والألعاب';
      sub.textContent = 'مجموعة مختارة وموثّقة من كل المنصات.';
    } else {
      title.textContent = sectionLabel(state.section) + ' — ' + countBySection(state.section) + ' تطبيق';
      sub.textContent = 'تطبيقات وألعاب موثّقة لمستخدمي ' + sectionLabel(state.section) + '.';
    }
    count.textContent = list.length + ' نتيجة';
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

  /* ---------- interactions ---------- */
  function setSection(key, scroll) {
    state.section = key;
    state.egyOnly = key === 'egy';
    renderChips();
    renderApps();
    if (scroll !== false) $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openApp(id) {
    const a = APPS.find((x) => x.id === id);
    if (!a) return;

    const icon = $('#modal-icon');
    icon.textContent = a.icon;
    icon.style.setProperty('--app-color', a.color);
    $('#modal-title').textContent = a.ar;
    $('#modal-sub').textContent = a.name + ' — ' + a.devAr;
    $('#modal-badges').innerHTML =
      `<span class="badge platform">${esc(PLATFORM_LABELS[a.cat])}</span>` +
      (a.egy ? '<span class="badge egy-badge">🇪🇬 Egy Store</span>' : '') +
      (a.verified ? '<span class="badge verified">✓ موثّق</span>' : '');
    $('#modal-desc').textContent = a.desc;

    const meta = [
      ['الإصدار', a.version], ['الحجم', a.size], ['التقييم', '★ ' + a.rating.toFixed(1)],
      ['التحميلات', a.downloads], ['آخر تحديث', a.updated], ['المطور', a.devAr]
    ];
    $('#modal-meta').innerHTML = meta.map(([k, v]) =>
      `<div class="meta"><small>${esc(k)}</small><b>${esc(v)}</b></div>`
    ).join('');
    $('#modal-tags').innerHTML = a.tags.map((t) => `<span class="tag">#${esc(t)}</span>`).join('');

    $('#fav-btn').textContent = '☆ أضف للمفضلة';
    $('#modal').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#install-btn').onclick = () => toast('سيتم فتح «' + a.ar + '» بعد ربط المتجر بمصدر التطبيق');
    $('#fav-btn').onclick = (e) => {
      e.target.textContent = '★ تمت الإضافة للمفضلة';
      toast('أُضيف «' + a.ar + '» إلى المفضلة');
    };
  }

  function closeModal(selector) {
    $(selector).hidden = true;
    document.body.style.overflow = '';
  }

  function openSubmit() {
    $('#submit-modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function bindEvents() {
    document.addEventListener('click', (e) => {
      const sectionBtn = e.target.closest('[data-section]');
      if (sectionBtn) { setSection(sectionBtn.dataset.section); return; }

      const card = e.target.closest('.app-card');
      if (card) { openApp(card.dataset.id); return; }

      if (e.target.closest('[data-close]')) { closeModal('#modal'); return; }
      if (e.target.closest('[data-close-submit]')) { closeModal('#submit-modal'); return; }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { closeModal('#modal'); closeModal('#submit-modal'); }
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
      const name = e.target.elements.appname.value.trim();
      closeModal('#submit-modal');
      e.target.reset();
      toast('تم استلام «' + name + '» — سنتواصل معك لمراجعة التطبيق');
    });

    $('#version').textContent = 'الإصدار ' + (window.APP_VERSION || '1.0.0');
  }

  /* ---------- init ---------- */
  renderNav();
  renderCategories();
  renderStats();
  renderEgySpotlight();
  renderChips();
  renderApps();
  bindEvents();
})();
