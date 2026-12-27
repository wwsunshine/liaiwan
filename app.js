(() => {
  'use strict';

  const STORAGE_KEY = 'wanhuier.games.v1';
  const MAX_NAME = 20;
  const MAX_INTRO = 100;
  const DAY = 24 * 60 * 60 * 1000;
  const FIELD_KEYS = ['name', 'intro', 'url'];
  const TONES = ['tone-peach', 'tone-blue', 'tone-lime', 'tone-yellow', 'tone-sky', 'tone-pink'];

  const UI_ICON = {
    link: '<svg class="ico" aria-hidden="true"><use href="#i-link"></use></svg>',
    arrowUpRight: '<svg class="ico" aria-hidden="true"><use href="#i-arrow-up-right"></use></svg>',
    monitor: '<svg class="ico" aria-hidden="true"><use href="#i-monitor"></use></svg>',
    copy: '<svg class="ico" aria-hidden="true"><use href="#i-copy"></use></svg>',
    check: '<svg class="ico" aria-hidden="true"><use href="#i-check"></use></svg>',
    arrowRight: '<svg class="ico" aria-hidden="true"><use href="#i-arrow-right"></use></svg>',
    refresh: '<svg class="ico" aria-hidden="true"><use href="#i-refresh"></use></svg>',
    trash: '<svg class="ico" aria-hidden="true"><use href="#i-trash"></use></svg>'
  };

  const ICONS = {
    '2048': '<svg viewBox="0 0 36 36" aria-hidden="true"><g stroke="#1B1814" stroke-width="2"><rect x="3" y="3" width="14" height="14" rx="4" fill="#FFFCF5"/><rect x="19" y="3" width="14" height="14" rx="4" fill="#FF5A2F"/><rect x="3" y="19" width="14" height="14" rx="4" fill="#FF5A2F"/><rect x="19" y="19" width="14" height="14" rx="4" fill="#1B1814"/></g><g font-family="Arial, sans-serif" font-weight="900" font-size="8" text-anchor="middle" fill="#1B1814"><text x="10" y="13.2">2</text><text x="26" y="13.2">4</text><text x="10" y="29.2">8</text></g><text x="26" y="28.5" font-family="Arial, sans-serif" font-weight="900" font-size="6.2" text-anchor="middle" fill="#FFFCF5">16</text></svg>',
    hextris: '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M18 3.6 30.6 10.8v14.4L18 32.4 5.4 25.2V10.8Z" fill="#FFFCF5" stroke="#1B1814" stroke-width="2.4" stroke-linejoin="round"/><rect x="14.8" y="6.8" width="6.4" height="6.4" rx="1.2" fill="#FF5A2F" stroke="#1B1814" stroke-width="1.8" transform="rotate(45 18 10)"/><rect x="8.3" y="17.3" width="6.4" height="6.4" rx="1.2" fill="#FFD34E" stroke="#1B1814" stroke-width="1.8" transform="rotate(45 11.5 20.5)"/><rect x="21.3" y="17.3" width="6.4" height="6.4" rx="1.2" fill="#4A78FF" stroke="#1B1814" stroke-width="1.8" transform="rotate(45 24.5 20.5)"/></svg>',
    mine: '<svg viewBox="0 0 36 36" aria-hidden="true"><path d="M9 29.5h17" fill="none" stroke="#1B1814" stroke-width="2.6" stroke-linecap="round"/><path d="M15.5 29.5V8.5" fill="none" stroke="#1B1814" stroke-width="2.8" stroke-linecap="round"/><path d="M15.5 9.2 28 14.8 15.5 20.4Z" fill="#FF5A2F" stroke="#1B1814" stroke-width="2.2" stroke-linejoin="round"/><circle cx="28" cy="25.6" r="2.2" fill="#1B1814"/></svg>',
    dino: '<svg viewBox="0 0 36 36" fill="#1B1814" aria-hidden="true"><rect x="20" y="5" width="11" height="8" rx="1.6"/><rect x="25" y="11" width="7" height="5" rx="1.2"/><rect x="24" y="7.3" width="1.9" height="1.9" rx=".5" fill="#FFFCF5"/><rect x="14" y="12" width="8" height="6" rx="1.8"/><rect x="10" y="16" width="15" height="9" rx="2.2"/><path d="M12 18 4 14.5l3.6 6.2 4.6.8Z"/><rect x="21" y="18" width="6.5" height="3.2" rx="1.6"/><rect x="19" y="24" width="5" height="7" rx="1.2"/><rect x="20.5" y="28.5" width="7" height="3" rx="1.2"/><rect x="11" y="24" width="5" height="5" rx="1.2"/><rect x="9" y="27" width="7" height="3" rx="1.2"/></svg>',
    slither: '<svg viewBox="0 0 36 36" fill="none" aria-hidden="true"><path d="M7 26c0-5.5 5.2-7.6 10-6.6 4.8 1 6-1 6-3.9 0-3.1 2-4.7 5-4.7" stroke="#1B1814" stroke-width="9" stroke-linecap="round"/><path d="M7 26c0-5.5 5.2-7.6 10-6.6 4.8 1 6-1 6-3.9 0-3.1 2-4.7 5-4.7" stroke="#FF5A2F" stroke-width="4.8" stroke-linecap="round"/><circle cx="28" cy="9.6" r="6.4" fill="#FFD34E" stroke="#1B1814" stroke-width="2.3"/><circle cx="25.8" cy="8.6" r="1.15" fill="#1B1814"/><circle cx="30.2" cy="8.6" r="1.15" fill="#1B1814"/></svg>',
    handle: '<svg viewBox="0 0 36 36" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="3.5" fill="#1B1814"/><rect x="19" y="3" width="14" height="14" rx="3.5" fill="#FFFCF5" stroke="#1B1814" stroke-width="2.2"/><rect x="3" y="19" width="14" height="14" rx="3.5" fill="#FFFCF5" stroke="#1B1814" stroke-width="2.2"/><rect x="19" y="19" width="14" height="14" rx="3.5" fill="#FF5A2F" stroke="#1B1814" stroke-width="2.2"/><text x="10" y="14" font-family="Microsoft YaHei, sans-serif" font-weight="900" font-size="9.5" text-anchor="middle" fill="#FFFCF5">汉</text><text x="26" y="14" font-family="Arial, sans-serif" font-weight="900" font-size="10" text-anchor="middle" fill="#FF5A2F">?</text><text x="10" y="30" font-family="Arial, sans-serif" font-weight="900" font-size="10" text-anchor="middle" fill="#1B1814">?</text><text x="26" y="30" font-family="Arial, sans-serif" font-weight="900" font-size="10" text-anchor="middle" fill="#FFFCF5">?</text></svg>',
    generic: '<svg viewBox="0 0 36 36" aria-hidden="true"><rect x="4" y="9.5" width="28" height="17" rx="8.5" fill="#FFFCF5" stroke="#1B1814" stroke-width="2.4"/><path d="M11.5 14.5v7M8 18h7" fill="none" stroke="#1B1814" stroke-width="2.4" stroke-linecap="round"/><circle cx="23.5" cy="16.2" r="2.1" fill="#FF5A2F" stroke="#1B1814" stroke-width="1.6"/><circle cx="27.5" cy="20.4" r="2.1" fill="#FFD34E" stroke="#1B1814" stroke-width="1.6"/></svg>'
  };

  const GITHUB_CONFIG = {
    owner: 'wwsunshine',
    repo: 'liaiwan',
    branch: 'main',
    gamesPath: 'data/games.json'
  };
  const GITHUB_API = 'https://api.github.com';
  const REPO_URL = 'https://github.com/' + GITHUB_CONFIG.owner + '/' + GITHUB_CONFIG.repo;
  const ISSUE_NEW_URL = REPO_URL + '/issues/new';
  const SITE_URL = 'https://wwsunshine.github.io/liaiwan/';

  const state = {
    games: [],
    loading: true,
    loadError: false,
    filter: 'all',
    query: ''
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  const els = {
    grid: $('#gameGrid'),
    empty: $('#emptyState'),
    emptyTitle: $('#emptyTitle'),
    emptyDesc: $('#emptyDesc'),
    emptyAction: $('#emptyAction'),
    resultCount: $('#resultCount'),
    filterAllCount: $('#filterAllCount'),
    filterPlatformCount: $('#filterPlatformCount'),
    filterBigCount: $('#filterBigCount'),
    heroCount: $('#heroCount'),
    heroBigCount: $('#heroBigCount'),
    filterButtons: $$('.chip[data-filter]'),
    search: $('#searchInput'),
    searchClear: $('#searchClear'),
    modal: $('#submitModal'),
    sheet: $('#submitModal .sheet'),
    form: $('#submitForm'),
    name: $('#gameName'),
    intro: $('#gameIntro'),
    url: $('#gameUrl'),
    bigScreen: $('#bigScreen'),
    checkCard: $('#bigScreenCard'),
    nameCount: $('#gameNameCount'),
    introCount: $('#gameIntroCount'),
    submitBtn: $('#submitBtn'),
    submitLabel: $('#submitLabel'),
    toast: $('#toast'),
    toastText: $('#toastText'),
    shareBtn: $('#shareSiteBtn')
  };

  const PAD_TIP_KEY = 'wanhuier.padTip.v1';
  const padEls = {
    modal: $('#padModal'),
    sheet: $('#padModal .sheet'),
    banner: $('#padBanner')
  };
  let padLastFocused = null;

  const adminEls = {
    modal: $('#adminModal'),
    sheet: $('#adminModal .admin-sheet'),
    heading: $('#adminHeading'),
    subtitle: $('#adminSubtitle'),
    footNote: $('#adminFootNote'),
    body: $('#adminModal .admin-body'),
    loginView: $('#adminLoginView'),
    loginForm: $('#adminLoginForm'),
    passField: $('#adminPassField'),
    passInput: $('#adminPasscode'),
    passToggle: $('#adminPassToggle'),
    loginError: $('#adminLoginError'),
    loginBtn: $('#adminLoginBtn'),
    loginLabel: $('#adminLoginLabel'),
    panelView: $('#adminPanelView'),
    statTotal: $('#adminStatTotal'),
    statPublished: $('#adminStatPublished'),
    statHidden: $('#adminStatHidden'),
    statUser: $('#adminStatUser'),
    list: $('#adminGameList'),
    listEmpty: $('#adminListEmpty'),
    lockBtn: $('#adminLockBtn'),
    doneBtn: $('#adminDoneBtn')
  };

  function esc(value) {
    const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
    return String(value).replace(/[&<>"']/g, (ch) => map[ch]);
  }

  function normalizeUrl(raw) {
    let value = String(raw == null ? '' : raw).trim();
    if (!value) return { ok: false, reason: 'empty' };
    if (/\s/.test(value)) return { ok: false, reason: 'format' };

    if (value.startsWith('//')) value = 'https:' + value;
    if (/^localhost(:\d+)?(\/|$)/i.test(value)) value = 'https://' + value;

    const scheme = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(value);
    if (scheme) {
      const name = scheme[1].toLowerCase();
      if (name !== 'http' && name !== 'https') return { ok: false, reason: 'protocol' };
      const rest = value.slice(scheme[0].length);
      if (!rest.startsWith('//')) value = name + '://' + rest;
    } else {
      value = 'https://' + value;
    }

    let parsed;
    try {
      parsed = new URL(value);
    } catch (err) {
      return { ok: false, reason: 'format' };
    }

    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { ok: false, reason: 'protocol' };
    }
    if (parsed.username || parsed.password) return { ok: false, reason: 'format' };

    const host = parsed.hostname;
    if (!host || host.length > 253) return { ok: false, reason: 'format' };

    const labels = host.split('.');
    const isLocalhost = host === 'localhost';
    const isIPv4 = labels.length === 4 && labels.every((part) => /^\d{1,3}$/.test(part) && Number(part) <= 255);
    const isDomain = labels.length >= 2 && labels.every((part) => (
      part.length > 0 && part.length <= 63 && !part.startsWith('-') && !part.endsWith('-')
    ));

    if (!isLocalhost && !isIPv4 && !isDomain) return { ok: false, reason: 'format' };
    if (!isLocalhost && !isIPv4 && !/^[a-z0-9-]+$/.test(labels[labels.length - 1])) {
      return { ok: false, reason: 'format' };
    }

    return { ok: true, url: parsed.href };
  }

  function prettyUrl(raw) {
    try {
      const parsed = new URL(raw);
      const host = parsed.host.replace(/^www\./i, '');
      const path = parsed.pathname === '/' ? '' : parsed.pathname.replace(/\/+$/, '');
      const text = host + path + parsed.search;
      return text.length > 29 ? text.slice(0, 28) + '…' : text;
    } catch (err) {
      return String(raw);
    }
  }

  function mapGameRow(row) {
    const checked = normalizeUrl(row.url);
    return {
      id: String(row.id),
      dbId: Number(row.id),
      name: String(row.name || '').trim(),
      intro: String(row.intro || '').trim(),
      url: checked.ok ? checked.url : '',
      bigScreen: Boolean(row.big_screen),
      category: row.category === 'platform' ? 'platform' : '',
      icon: Object.prototype.hasOwnProperty.call(ICONS, row.icon) ? row.icon : 'generic',
      tone: TONES.includes(row.tone) ? row.tone : TONES[0],
      source: row.source === 'seed' ? 'seed' : 'user',
      status: row.status === 'hidden' ? 'hidden' : 'published',
      createdAt: Date.parse(row.created_at) || Date.now()
    };
  }

  async function fetchGamesJson(src) {
    const res = await fetch(src + (src.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) throw new Error('GAMES_HTTP_' + res.status);
    const rows = await res.json();
    if (!Array.isArray(rows)) throw new Error('GAMES_BAD_DATA');
    return rows;
  }

  async function fetchPublishedGames() {
    const sources = [
      GITHUB_CONFIG.gamesPath,
      'https://raw.githubusercontent.com/' + GITHUB_CONFIG.owner + '/' + GITHUB_CONFIG.repo + '/' + GITHUB_CONFIG.branch + '/data/games.json',
      'https://cdn.jsdelivr.net/gh/' + GITHUB_CONFIG.owner + '/' + GITHUB_CONFIG.repo + '@' + GITHUB_CONFIG.branch + '/data/games.json'
    ];
    let lastErr = null;
    let rows = null;
    for (const src of sources) {
      for (let attempt = 0; attempt < 2 && !rows; attempt += 1) {
        try {
          rows = await fetchGamesJson(src);
        } catch (err) {
          lastErr = err;
        }
      }
      if (rows) break;
    }
    if (!rows) throw lastErr || new Error('GAMES_LOAD_FAILED');
    return rows
      .map(mapGameRow)
      .filter((game) => game.status === 'published' && game.name && game.intro && normalizeUrl(game.url).ok);
  }

  async function loadGames() {
    if (!state.games.length) {
      state.loading = true;
      state.loadError = false;
      render();
    }
    try {
      state.games = await fetchPublishedGames();
      state.loading = false;
      state.loadError = false;
      render();
    } catch (err) {
      console.warn('[wanhuier] load games failed:', err && err.message ? err.message : err);
      state.loading = false;
      state.loadError = true;
      render();
    }
  }

  function isFreshGame(game) {
    return game.source === 'user' && Date.now() - game.createdAt < 14 * DAY;
  }

  function getVisibleGames() {
    const query = state.query.trim().toLowerCase();
    return state.games
      .slice()
      .sort((a, b) => b.createdAt - a.createdAt)
      .filter((game) => {
        if (game.status !== 'published') return false;
        if (state.filter === 'bigscreen' && !game.bigScreen) return false;
        if (state.filter === 'platform' && game.category !== 'platform') return false;
        if (!query) return true;
        const haystack = [game.name, game.intro, prettyUrl(game.url), game.url].join('\n').toLowerCase();
        return haystack.includes(query);
      });
  }

  function cardTemplate(game) {
    const checked = normalizeUrl(game.url);
    const href = esc(checked.ok ? checked.url : '#');
    const name = esc(game.name);
    const icon = ICONS[game.icon] || ICONS.generic;
    const tone = TONES.includes(game.tone) ? game.tone : TONES[0];
    const flags = [];

    if (game.category === 'platform') {
      flags.push('<span class="badge badge-platform">平台</span>');
    }
    if (game.bigScreen) {
      flags.push('<span class="badge badge-big">' + UI_ICON.monitor + '支持大连屏</span>');
    }
    if (isFreshGame(game)) {
      flags.push('<span class="badge badge-new">新上架</span>');
    }

    return [
      '<article class="game-card" data-id="' + esc(game.id) + '">',
      '  <div class="card-head">',
      '    <div class="game-icon ' + tone + '" aria-hidden="true">' + icon + '</div>',
      '    <div class="card-titles">',
      '      <h3 class="game-title"><a href="' + href + '" target="_blank" rel="noopener noreferrer">' + name + '</a></h3>',
      '      <a class="game-link" href="' + href + '" target="_blank" rel="noopener noreferrer" title="打开 ' + name + '">',
      '        ' + UI_ICON.link + '<span class="url-text">' + esc(prettyUrl(game.url)) + '</span>' + UI_ICON.arrowUpRight,
      '      </a>',
      '    </div>',
      '  </div>',
      '  <p class="game-intro">' + esc(game.intro) + '</p>',
      '  <div class="card-foot">',
      '    <div class="card-flags">' + flags.join('') + '</div>',
      '    <div class="card-actions">',
      '      <button class="copy-btn" type="button" data-copy-id="' + esc(game.id) + '" aria-label="复制「' + name + '」的链接" title="复制游戏链接">' + UI_ICON.copy + '</button>',
      '      <a class="play-btn" href="' + href + '" target="_blank" rel="noopener noreferrer">开玩' + UI_ICON.arrowRight + '</a>',
      '    </div>',
      '  </div>',
      '</article>'
    ].join('');
  }

  function skeletonTemplate() {
    const card = '<div class="game-card skeleton-card" aria-hidden="true">' +
      '<div class="card-head"><span class="sk sk-icon"></span><div class="card-titles"><span class="sk sk-line sk-title"></span><span class="sk sk-line sk-short"></span></div></div>' +
      '<span class="sk sk-line"></span><span class="sk sk-line sk-mid"></span>' +
      '<div class="card-foot"><span class="sk sk-pill"></span><span class="sk sk-pill"></span></div></div>';
    return card + card + card;
  }

  function loadErrorTemplate() {
    return '<div class="load-error" role="alert">' +
      '<svg class="load-error-art" viewBox="0 0 96 92" aria-hidden="true">' +
      '<rect x="14" y="20" width="68" height="46" rx="12" fill="#FFF8E8" stroke="#1B1814" stroke-width="4"/>' +
      '<path d="M32 42h32M32 52h20" fill="none" stroke="#1B1814" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M48 66v12M36 80h24" fill="none" stroke="#1B1814" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="72" cy="24" r="13" fill="#FFD34E" stroke="#1B1814" stroke-width="4"/>' +
      '<path d="M72 17v8M72 30v1" fill="none" stroke="#1B1814" stroke-width="4" stroke-linecap="round"/>' +
      '</svg>' +
      '<h3>游戏厅暂时没连上云端</h3>' +
      '<p>可能是网络开小差了。检查一下连接，再重新加载一次。</p>' +
      '<button class="btn btn-primary" type="button" data-retry-load>' + UI_ICON.refresh + '重新加载</button>' +
      '</div>';
  }

  function render() {
    const total = state.games.length;
    const bigCount = state.games.filter((game) => game.bigScreen && game.status === 'published').length;
    const platformCount = state.games.filter((game) => game.category === 'platform' && game.status === 'published').length;
    const cold = (state.loading || state.loadError) && !total;

    els.heroCount.textContent = cold ? '—' : total;
    els.heroBigCount.textContent = cold ? '—' : bigCount;
    els.filterAllCount.textContent = cold ? '…' : total;
    els.filterPlatformCount.textContent = cold ? '…' : platformCount;
    els.filterBigCount.textContent = cold ? '…' : bigCount;

    els.filterButtons.forEach((button) => {
      const active = button.dataset.filter === state.filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    els.searchClear.hidden = state.query.length === 0;

    if (state.loading) {
      els.resultCount.textContent = '加载中';
      els.grid.innerHTML = skeletonTemplate();
      els.empty.hidden = true;
      return;
    }

    if (state.loadError) {
      els.resultCount.textContent = '暂未营业';
      els.grid.innerHTML = loadErrorTemplate();
      els.empty.hidden = true;
      return;
    }

    const visible = getVisibleGames();
    els.resultCount.textContent = visible.length + ' 款';
    els.grid.innerHTML = visible.map(cardTemplate).join('');
    els.empty.hidden = visible.length > 0;

    if (visible.length === 0) {
      const filtered = Boolean(state.query.trim()) || state.filter !== 'all';
      els.emptyTitle.textContent = filtered ? '没找到符合条件的游戏' : '游戏厅还空着';
      els.emptyDesc.textContent = filtered
        ? '换个关键词，或者看看全部游戏。也可以把你的游戏放上来，让它成为这里的第一个。'
        : '还没有人上架游戏。把你的网页小游戏放上来，成为游戏厅的第一位店主吧。';
      els.emptyAction.textContent = filtered ? '查看全部游戏' : '投稿我的游戏';
      els.emptyAction.dataset.action = filtered ? 'reset' : 'submit';
    }
  }

  const fields = {
    name: { input: els.name, error: $('#gameNameError'), wrap: els.name.closest('.field') },
    intro: { input: els.intro, error: $('#gameIntroError'), wrap: els.intro.closest('.field') },
    url: { input: els.url, error: $('#gameUrlError'), wrap: els.url.closest('.field') }
  };

  function setFieldError(key, message) {
    const field = fields[key];
    field.wrap.classList.add('has-error');
    field.error.querySelector('span').textContent = message;
    field.input.setAttribute('aria-invalid', 'true');
  }

  function clearFieldError(key) {
    const field = fields[key];
    field.wrap.classList.remove('has-error');
    field.error.querySelector('span').textContent = '';
    field.input.removeAttribute('aria-invalid');
  }

  function updateCounters() {
    els.nameCount.textContent = els.name.value.length + ' / ' + MAX_NAME;
    els.introCount.textContent = els.intro.value.length + ' / ' + MAX_INTRO;
  }

  function clearAllErrors() {
    FIELD_KEYS.forEach(clearFieldError);
  }

  function urlErrorMessage(reason) {
    return reason === 'protocol'
      ? '仅支持 http:// 或 https:// 开头的网址'
      : '网址格式不正确，试试 https://example.com';
  }

  function validateForm() {
    const name = els.name.value.trim();
    const intro = els.intro.value.trim();
    const rawUrl = els.url.value.trim();
    let urlResult = null;

    if (!name) setFieldError('name', '请填写游戏名称'); else clearFieldError('name');
    if (!intro) setFieldError('intro', '请填写简单介绍，让大家知道怎么玩'); else clearFieldError('intro');

    if (!rawUrl) {
      setFieldError('url', '请填写游戏网址');
    } else {
      urlResult = normalizeUrl(rawUrl);
      if (urlResult.ok) clearFieldError('url');
      else setFieldError('url', urlErrorMessage(urlResult.reason));
    }

    const firstInvalid = FIELD_KEYS
      .map((key) => fields[key])
      .find((field) => field.wrap.classList.contains('has-error'));

    if (firstInvalid) {
      firstInvalid.input.focus();
      return null;
    }

    return { name, intro, url: urlResult.url, bigScreen: els.bigScreen.checked };
  }

  function resetForm() {
    els.form.reset();
    clearAllErrors();
    els.checkCard.classList.remove('is-checked');
    updateCounters();
  }

  let lastFocused = null;
  let toastTimer = 0;

  function openModal() {
    window.clearTimeout(toastTimer);
    els.toast.classList.remove('is-show');
    lastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    els.modal.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(() => els.name.focus({ preventScroll: true }));
  }

  function closeModal() {
    if (els.modal.hidden) return;
    els.modal.hidden = true;
    if (adminEls.modal.hidden && padEls.modal.hidden) document.body.classList.remove('modal-open');
    const target = lastFocused;
    lastFocused = null;
    if (target && document.contains(target)) target.focus({ preventScroll: true });
  }

  function openPad() {
    if (!padEls.modal || !padEls.modal.hidden) return;
    if (!els.modal.hidden) closeModal();
    if (!adminEls.modal.hidden) closeAdmin();
    window.clearTimeout(toastTimer);
    els.toast.classList.remove('is-show');
    padLastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    padEls.modal.hidden = false;
    document.body.classList.add('modal-open');
    const closeBtn = padEls.modal.querySelector('.icon-btn[data-close-pad]') || padEls.modal.querySelector('[data-close-pad]');
    window.requestAnimationFrame(() => {
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    });
  }

  function closePad() {
    if (!padEls.modal || padEls.modal.hidden) return;
    padEls.modal.hidden = true;
    if (els.modal.hidden && adminEls.modal.hidden) document.body.classList.remove('modal-open');
    const target = padLastFocused;
    padLastFocused = null;
    if (target && document.contains(target)) target.focus({ preventScroll: true });
  }

  function dismissPadBanner() {
    if (!padEls.banner) return;
    padEls.banner.hidden = true;
    try {
      window.localStorage.setItem(PAD_TIP_KEY, '1');
    } catch (err) {
      /* 隐私模式下忽略 */
    }
  }

  function initPadTip() {
    if (!padEls.banner) return;
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(PAD_TIP_KEY) === '1';
    } catch (err) {
      dismissed = false;
    }
    padEls.banner.hidden = dismissed;
  }

  function showToast(message, type) {
    window.clearTimeout(toastTimer);
    els.toastText.textContent = message;
    els.toast.classList.remove('toast--error', 'is-show');
    if (type === 'error') els.toast.classList.add('toast--error');
    void els.toast.offsetWidth;
    els.toast.classList.add('is-show');
    toastTimer = window.setTimeout(() => els.toast.classList.remove('is-show'), 3200);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (err) {
      /* Fall through to the selection-based approach. */
    }
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.left = '0';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.focus({ preventScroll: true });
      area.select();
      area.setSelectionRange(0, area.value.length);
      const ok = document.execCommand('copy');
      area.remove();
      return ok;
    } catch (err) {
      return false;
    }
  }

  async function shareSite() {
    const url = SITE_URL;
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: '理爱玩 · 网页游戏分享站',
          text: '好玩的网页小游戏都在这儿，点开就能玩。',
          url
        });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    const copied = await copyText(url);
    if (copied) showToast('链接已复制，快分享给朋友吧');
    else showToast('复制失败，请手动复制：wwsunshine.github.io/liaiwan', 'error');
  }

  function buildIssueUrl(data) {
    const body = [
      '### 游戏名称',
      data.name,
      '',
      '### 简单介绍',
      data.intro,
      '',
      '### 游戏网址',
      data.url,
      '',
      '### 是否支持大连屏',
      data.bigScreen ? '是' : '否',
      '',
      '---',
      '由「理爱玩」GitHub 镜像站的投稿表单生成，请站长确认后加入 data/games.json。'
    ].join('\n');
    return ISSUE_NEW_URL + '?title=' + encodeURIComponent('[投稿] ' + data.name) + '&body=' + encodeURIComponent(body);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const data = validateForm();
    if (!data) return;
    const url = buildIssueUrl(data);
    const win = window.open(url, '_blank');
    if (!win) window.location.href = url;
    closeModal();
    showToast('已打开 GitHub 投稿页，提交后会由站长审核上架');
  }

  let adminToken = '';
  let adminFileSha = '';
  let adminGames = [];
  let pendingDeleteId = null;
  let adminLastFocused = null;
  let adminBusy = false;

  const GITHUB_CONTENTS_URL = '/repos/' + GITHUB_CONFIG.owner + '/' + GITHUB_CONFIG.repo + '/contents/' + GITHUB_CONFIG.gamesPath;

  function openAdmin() {
    if (!els.modal.hidden) closeModal();
    window.clearTimeout(toastTimer);
    els.toast.classList.remove('is-show');
    adminLastFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    adminToken = '';
    adminFileSha = '';
    adminGames = [];
    pendingDeleteId = null;
    adminBusy = false;
    showAdminLogin();
    adminEls.modal.hidden = false;
    document.body.classList.add('modal-open', 'admin-open');
    window.requestAnimationFrame(() => adminEls.passInput.focus({ preventScroll: true }));
  }

  function closeAdmin() {
    if (adminEls.modal.hidden) return;
    adminEls.modal.hidden = true;
    adminToken = '';
    adminFileSha = '';
    adminGames = [];
    pendingDeleteId = null;
    adminBusy = false;
    document.body.classList.remove('admin-open');
    if (els.modal.hidden && padEls.modal.hidden) document.body.classList.remove('modal-open');
    const target = adminLastFocused;
    adminLastFocused = null;
    if (target && document.contains(target)) target.focus({ preventScroll: true });
  }

  function setAdminLoginError(message) {
    adminEls.passField.classList.toggle('has-error', Boolean(message));
    adminEls.loginError.querySelector('span').textContent = message || '';
    if (message) adminEls.passInput.setAttribute('aria-invalid', 'true');
    else adminEls.passInput.removeAttribute('aria-invalid');
  }

  function resetPasswordToggle() {
    adminEls.passInput.type = 'password';
    adminEls.passToggle.setAttribute('aria-pressed', 'false');
    adminEls.passToggle.setAttribute('aria-label', '显示令牌');
    adminEls.passToggle.querySelector('use').setAttribute('href', '#i-eye');
  }

  function showAdminLogin() {
    adminEls.loginView.hidden = false;
    adminEls.panelView.hidden = true;
    adminEls.heading.textContent = '店主，欢迎回来。';
    adminEls.subtitle.textContent = '输入 GitHub 管理令牌，管理游戏厅里的全部投稿。';
    adminEls.footNote.textContent = '只有持有本仓库写权限令牌的人，才能下架或删除游戏。';
    adminEls.lockBtn.hidden = true;
    adminEls.passInput.value = '';
    setAdminLoginError('');
    resetPasswordToggle();
    adminEls.body.scrollTop = 0;
  }

  function showAdminPanel() {
    adminEls.loginView.hidden = true;
    adminEls.panelView.hidden = false;
    adminEls.heading.textContent = '管理游戏厅。';
    adminEls.footNote.textContent = '令牌只保存在本页内存中，关闭后台会自动退出；所有改动会直接提交到 GitHub 仓库。';
    adminEls.lockBtn.hidden = false;
    adminEls.body.scrollTop = 0;
    renderAdminList();
    window.requestAnimationFrame(() => adminEls.panelView.focus({ preventScroll: true }));
  }

  function adminItemTemplate(game) {
    const checked = normalizeUrl(game.url);
    const href = esc(checked.ok ? checked.url : '#');
    const name = esc(game.name);
    const icon = ICONS[game.icon] || ICONS.generic;
    const tone = TONES.includes(game.tone) ? game.tone : TONES[0];
    const live = game.status === 'published';
    const confirming = pendingDeleteId === game.id;
    const pills = '<span class="admin-pill ' + (live ? 'is-live' : 'is-off') + '">' + (live ? '已上架' : '已下架') + '</span>' +
      (game.category === 'platform' ? '<span class="badge badge-platform">平台</span>' : '') +
      (game.bigScreen ? '<span class="badge badge-big">支持大连屏</span>' : '') +
      '<span class="admin-source">' + (game.source === 'seed' ? '示例游戏' : '玩家投稿') + '</span>';
    const actions = confirming
      ? '<div class="admin-confirm"><p>确定永久删除「' + name + '」？删除后无法恢复。</p><div class="admin-confirm-actions"><button class="btn btn-ghost btn-xs" type="button" data-admin-cancel-delete>取消</button><button class="btn btn-danger btn-xs" type="button" data-admin-confirm-delete="' + esc(game.id) + '">确认删除</button></div></div>'
      : '<div class="admin-item-actions"><button class="btn btn-ghost btn-xs" type="button" data-admin-toggle="' + esc(game.id) + '">' + (live ? '下架' : '重新上架') + '</button><button class="btn btn-danger-ghost btn-xs" type="button" data-admin-delete="' + esc(game.id) + '">' + UI_ICON.trash + '删除</button></div>';
    return [
      '<article class="admin-item' + (live ? '' : ' is-hidden') + '" data-admin-id="' + esc(game.id) + '">',
      '  <div class="admin-item-top">',
      '    <div class="game-icon admin-item-icon ' + tone + '" aria-hidden="true">' + icon + '</div>',
      '    <div class="admin-item-main">',
      '      <div class="admin-item-title-row"><h3>' + name + '</h3>' + pills + '</div>',
      '      <p class="admin-item-intro">' + esc(game.intro) + '</p>',
      '      <a class="game-link admin-item-link" href="' + href + '" target="_blank" rel="noopener noreferrer">' + UI_ICON.link + '<span class="url-text">' + esc(prettyUrl(game.url)) + '</span>' + UI_ICON.arrowUpRight + '</a>',
      '    </div>',
      '  </div>',
      actions,
      '</article>'
    ].join('');
  }

  function renderAdminList() {
    const total = adminGames.length;
    const published = adminGames.filter((game) => game.status === 'published').length;
    const hidden = total - published;
    const userCount = adminGames.filter((game) => game.source === 'user').length;
    adminEls.statTotal.textContent = total;
    adminEls.statPublished.textContent = published;
    adminEls.statHidden.textContent = hidden;
    adminEls.statUser.textContent = userCount;
    adminEls.subtitle.textContent = '共 ' + total + ' 款游戏，其中 ' + hidden + ' 款已下架。下架和删除会提交到 GitHub 仓库，稍等片刻全站生效。';
    adminEls.list.innerHTML = adminGames.map(adminItemTemplate).join('');
    adminEls.listEmpty.hidden = total > 0;
  }

  function b64ToUtf8(b64) {
    const bin = atob(String(b64 || '').replace(/\s+/g, ''));
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder('utf-8').decode(bytes);
  }

  function utf8ToB64(text) {
    const bytes = new TextEncoder().encode(text);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function gameToRow(game) {
    return {
      id: Number(game.id) || game.id,
      name: game.name,
      intro: game.intro,
      url: game.url,
      big_screen: Boolean(game.bigScreen),
      category: game.category === 'platform' ? 'platform' : '',
      icon: game.icon,
      tone: game.tone,
      source: game.source === 'seed' ? 'seed' : 'user',
      status: game.status === 'hidden' ? 'hidden' : 'published',
      created_at: new Date(game.createdAt).toISOString()
    };
  }

  async function githubApi(path, options = {}) {
    const headers = Object.assign({
      Accept: 'application/vnd.github+json',
      Authorization: 'Bearer ' + adminToken,
      'X-GitHub-Api-Version': '2022-11-28'
    }, options.headers || {});
    const res = await fetch(GITHUB_API + path, Object.assign({ cache: 'no-store' }, options, { headers }));
    if (!res.ok) {
      let message = '';
      try { message = (await res.json()).message || ''; } catch (err) { /* ignore body parse errors */ }
      const error = new Error(message || ('GitHub API ' + res.status));
      error.status = res.status;
      throw error;
    }
    return res.json();
  }

  function githubErrorMessage(err, fallback) {
    const status = err && err.status;
    if (status === 401) return '令牌无效或已过期，请重新登录。';
    if (status === 403) return '这个令牌没有本仓库的写权限，请检查令牌权限。';
    if (status === 404) return '读取或写入 data/games.json 失败，请确认仓库和分支。';
    if (status === 409) return '仓库文件刚被改过，请退出后台重新登录后再试。';
    if (err instanceof TypeError) return '连不上 GitHub，请检查网络后再试。';
    return fallback;
  }

  async function commitAdminGames(message) {
    const rows = adminGames
      .map(gameToRow)
      .sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));
    const payload = {
      message: message,
      content: utf8ToB64(JSON.stringify(rows, null, 2) + '\n'),
      branch: GITHUB_CONFIG.branch,
      sha: adminFileSha
    };
    const result = await githubApi(GITHUB_CONTENTS_URL, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (result && result.content && result.content.sha) adminFileSha = result.content.sha;
  }

  function lockAdmin(message) {
    adminToken = '';
    adminFileSha = '';
    adminGames = [];
    pendingDeleteId = null;
    adminBusy = false;
    showAdminLogin();
    if (message) setAdminLoginError(message);
    window.requestAnimationFrame(() => adminEls.passInput.focus({ preventScroll: true }));
  }

  async function handleAdminLogin(event) {
    event.preventDefault();
    if (adminEls.loginBtn.disabled) return;
    const token = adminEls.passInput.value.trim();
    if (!token) {
      setAdminLoginError('请输入 GitHub 管理令牌');
      adminEls.passInput.focus();
      return;
    }
    adminEls.loginBtn.disabled = true;
    adminEls.loginLabel.textContent = '正在验证…';
    try {
      adminToken = token;
      const meta = await githubApi(GITHUB_CONTENTS_URL + '?ref=' + encodeURIComponent(GITHUB_CONFIG.branch));
      if (!meta || typeof meta.content !== 'string') throw new Error('BAD_CONTENT');
      const rows = JSON.parse(b64ToUtf8(meta.content));
      adminFileSha = meta.sha || '';
      adminGames = (Array.isArray(rows) ? rows : []).map(mapGameRow);
      adminGames.sort((a, b) => b.createdAt - a.createdAt);
      setAdminLoginError('');
      showAdminPanel();
    } catch (err) {
      adminToken = '';
      adminFileSha = '';
      console.warn('[wanhuier] admin login failed:', err && (err.message || err));
      if (err && err.status === 401) setAdminLoginError('令牌无效或已过期，请检查后重试。');
      else if (err && (err.status === 403 || err.status === 404)) setAdminLoginError('这个令牌没有本仓库的读写权限，请确认已授权 ' + GITHUB_CONFIG.owner + '/' + GITHUB_CONFIG.repo + ' 的 Contents 读写。');
      else setAdminLoginError('连接 GitHub 失败，请检查网络后再试。');
    } finally {
      adminEls.loginBtn.disabled = false;
      adminEls.loginLabel.textContent = '进入管理后台';
    }
  }

  function applyPublicStatus(game, status) {
    if (status === 'hidden') {
      state.games = state.games.filter((item) => item.id !== game.id);
    } else {
      const restored = Object.assign({}, game, { status: 'published' });
      state.games = [restored, ...state.games.filter((item) => item.id !== game.id)];
      state.games.sort((a, b) => b.createdAt - a.createdAt);
    }
    if (!state.loading && !state.loadError) render();
  }

  function applyPublicRemove(gameId) {
    state.games = state.games.filter((item) => item.id !== gameId);
    if (!state.loading && !state.loadError) render();
  }

  async function adminSetStatus(id) {
    if (adminBusy) return;
    const game = adminGames.find((item) => item.id === id);
    if (!game) return;
    const next = game.status === 'published' ? 'hidden' : 'published';
    const prev = game.status;
    adminBusy = true;
    try {
      game.status = next;
      await commitAdminGames((next === 'published' ? '重新上架：' : '下架：') + game.name);
      pendingDeleteId = null;
      applyPublicStatus(game, next);
      renderAdminList();
      showToast(next === 'published' ? '「' + game.name + '」已重新上架，稍等片刻全站生效' : '「' + game.name + '」已下架，稍等片刻全站生效');
    } catch (err) {
      game.status = prev;
      console.warn('[wanhuier] admin status failed:', err && (err.message || err));
      showToast(githubErrorMessage(err, '操作失败，请稍后再试。'), 'error');
    } finally {
      adminBusy = false;
    }
  }

  async function adminDeleteGame(id) {
    if (adminBusy) return;
    const game = adminGames.find((item) => item.id === id);
    if (!game) return;
    const snapshot = adminGames.slice();
    adminBusy = true;
    try {
      adminGames = adminGames.filter((item) => item.id !== id);
      await commitAdminGames('删除游戏：' + game.name);
      pendingDeleteId = null;
      applyPublicRemove(id);
      renderAdminList();
      showToast('已永久删除「' + game.name + '」，稍等片刻全站生效');
    } catch (err) {
      adminGames = snapshot;
      pendingDeleteId = null;
      renderAdminList();
      console.warn('[wanhuier] admin delete failed:', err && (err.message || err));
      showToast(githubErrorMessage(err, '删除失败，请稍后再试。'), 'error');
    } finally {
      adminBusy = false;
    }
  }

  function bindAdminEvents() {
    adminEls.loginForm.addEventListener('submit', handleAdminLogin);

    adminEls.passInput.addEventListener('input', () => {
      if (adminEls.passField.classList.contains('has-error')) setAdminLoginError('');
    });

    adminEls.passToggle.addEventListener('click', () => {
      const show = adminEls.passInput.type === 'password';
      adminEls.passInput.type = show ? 'text' : 'password';
      adminEls.passToggle.setAttribute('aria-pressed', String(show));
      adminEls.passToggle.setAttribute('aria-label', show ? '隐藏令牌' : '显示令牌');
      adminEls.passToggle.querySelector('use').setAttribute('href', show ? '#i-eye-off' : '#i-eye');
      adminEls.passInput.focus({ preventScroll: true });
    });

    adminEls.lockBtn.addEventListener('click', () => lockAdmin(''));

    adminEls.modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-admin-close]')) {
        closeAdmin();
        return;
      }

      const toggle = event.target.closest('[data-admin-toggle]');
      if (toggle) {
        adminSetStatus(toggle.dataset.adminToggle);
        return;
      }

      const removeBtn = event.target.closest('[data-admin-delete]');
      if (removeBtn) {
        pendingDeleteId = removeBtn.dataset.adminDelete;
        renderAdminList();
        const confirmBtn = adminEls.list.querySelector('[data-admin-confirm-delete]');
        if (confirmBtn) confirmBtn.focus({ preventScroll: true });
        return;
      }

      const cancelBtn = event.target.closest('[data-admin-cancel-delete]');
      if (cancelBtn) {
        const id = pendingDeleteId;
        pendingDeleteId = null;
        renderAdminList();
        const again = id ? adminEls.list.querySelector('[data-admin-delete="' + id + '"]') : null;
        if (again) again.focus({ preventScroll: true });
        return;
      }

      const confirmBtn = event.target.closest('[data-admin-confirm-delete]');
      if (confirmBtn) adminDeleteGame(confirmBtn.dataset.adminConfirmDelete);
    });
  }

  async function handleCopy(button) {
    const game = state.games.find((item) => item.id === button.dataset.copyId);
    if (!game) return;
    const checked = normalizeUrl(game.url);
    if (!checked.ok) return;

    const copied = await copyText(checked.url);
    if (!copied) {
      showToast('复制失败，请长按或右键复制网址', 'error');
      return;
    }

    button.classList.add('is-copied');
    button.innerHTML = UI_ICON.check;
    showToast('「' + game.name + '」的链接已复制，去分享给朋友吧');

    window.setTimeout(() => {
      button.classList.remove('is-copied');
      button.innerHTML = UI_ICON.copy;
    }, 1600);
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      if (event.target.closest('[data-open-pad]')) {
        openPad();
        return;
      }

      if (event.target.closest('[data-close-pad]')) {
        closePad();
        return;
      }

      if (event.target.closest('[data-dismiss-pad]')) {
        dismissPadBanner();
        return;
      }

      const opener = event.target.closest('[data-open-submit]');
      if (opener) {
        openModal();
        return;
      }

      if (event.target.closest('#openAdminBtn')) {
        openAdmin();
        return;
      }

      if (event.target.closest('[data-retry-load]')) {
        loadGames();
        return;
      }

      const copyButton = event.target.closest('[data-copy-id]');
      if (copyButton) {
        handleCopy(copyButton);
        return;
      }

      const filterButton = event.target.closest('[data-filter]');
      if (filterButton) {
        const next = filterButton.dataset.filter;
        if (next === 'all' || next === 'platform' || next === 'bigscreen') {
          state.filter = next;
          render();
        }
      }
    });

    els.modal.addEventListener('click', (event) => {
      if (event.target.closest('[data-close-modal]')) closeModal();
    });

    els.form.addEventListener('submit', handleSubmit);
    els.shareBtn.addEventListener('click', shareSite);
    bindAdminEvents();

    els.bigScreen.addEventListener('change', () => {
      els.checkCard.classList.toggle('is-checked', els.bigScreen.checked);
    });

    FIELD_KEYS.forEach((key) => {
      const field = fields[key];
      field.input.addEventListener('input', () => {
        clearFieldError(key);
        updateCounters();
      });
    });

    els.url.addEventListener('blur', () => {
      const raw = els.url.value.trim();
      if (!raw) return;
      const result = normalizeUrl(raw);
      if (result.ok) {
        els.url.value = result.url;
        clearFieldError('url');
      } else {
        setFieldError('url', urlErrorMessage(result.reason));
      }
    });

    els.search.addEventListener('input', () => {
      state.query = els.search.value;
      render();
    });

    els.searchClear.addEventListener('click', () => {
      state.query = '';
      els.search.value = '';
      render();
      els.search.focus({ preventScroll: true });
    });

    els.emptyAction.addEventListener('click', () => {
      if (els.emptyAction.dataset.action === 'submit') {
        openModal();
        return;
      }
      state.query = '';
      state.filter = 'all';
      els.search.value = '';
      render();
      els.search.focus({ preventScroll: true });
    });

  }

  function getOpenDialog() {
    if (padEls.modal && !padEls.modal.hidden) return { sheet: padEls.sheet, close: closePad };
    if (!adminEls.modal.hidden) return { sheet: adminEls.sheet, close: closeAdmin };
    if (!els.modal.hidden) return { sheet: els.sheet, close: closeModal };
    return null;
  }

  document.addEventListener('keydown', (event) => {
    const dialog = getOpenDialog();
    if (!dialog) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusable = $$(
      'button:not([disabled]), a[href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
      dialog.sheet
    ).filter((node) => node.offsetParent !== null || node === document.activeElement);

    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && (document.activeElement === first || !dialog.sheet.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  function init() {
    bindEvents();
    updateCounters();
    initPadTip();
    loadGames();
    if (window.location.hash === '#admin') openAdmin();
  }

  init();
})();
