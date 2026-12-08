/* SkyWave Explorer — the mock browser engine.
   Sites call Web.registerSite({...}). See SITE_API.md for the full contract. */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  const sites = {};          // id -> def
  const byDomain = {};       // 'dollydazzle.com' -> def
  let current = null;        // { site, path, url, cleanups: [] }
  let stack = [], idx = -1;  // our own view of history for button states
  let navToken = 0;
  let started = false;

  const HOME = 'askaroo.com/';

  /* ---------- URL helpers ---------- */
  function normalize(input) {
    let s = String(input || '').trim();
    s = s.replace(/^[a-z]+:\/\//i, '').replace(/^www\./i, '');
    if (!s) return HOME;
    if (!s.includes('/')) s += '/';
    const slash = s.indexOf('/');
    return s.slice(0, slash).toLowerCase() + s.slice(slash);
  }
  function splitUrl(url) {
    const slash = url.indexOf('/');
    const domain = url.slice(0, slash);
    let rest = url.slice(slash) || '/';
    let query = '';
    const q = rest.indexOf('?');
    if (q >= 0) { query = rest.slice(q + 1); rest = rest.slice(0, q); }
    const params = {};
    query.split('&').filter(Boolean).forEach(kv => { const [k, v = ''] = kv.split('='); params[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); });
    return { domain, path: rest || '/', params };
  }
  function displayUrl(url) { return 'http://www.' + url; }
  function looksLikeUrl(s) { return /^[a-z]+:\/\//i.test(s) || /^[\w-]+(\.[\w-]+)+(\/.*)?$/i.test(s.trim()); }

  /* ---------- DOM refs ---------- */
  let D = {};
  function refs() {
    D = {
      browser: $('#browser'), title: $('#winTitle'), addr: $('#addrInput'), addrIcon: $('#addrIcon'),
      back: $('#btnBack'), fwd: $('#btnFwd'), reload: $('#btnReload'), home: $('#btnHome'), go: $('#addrGo'),
      star: $('#btnStar'), stickers: $('#btnStickers'), stickerCount: $('#stickerCount'), buddy: $('#btnBuddy'), buddyDot: $('#buddyDot'),
      throbber: $('#throbber'), bm: $('#bmList'), viewport: $('#viewport'), sizer: $('#sizer'), page: $('#page'),
      overlay: $('#gameOverlay'), holder: $('#gameHolder'), overlayClose: $('#gameClose'),
      status: $('#statusText'), statusIcon: $('#statusIcon'), progress: $('#statusProgress'), progressFill: $('#statusProgress > div'),
      mute: $('#btnMute'), menu: $('#menuLayer'), dialogs: $('#dialogLayer'), toasts: $('#toastLayer')
    };
  }

  /* ---------- Layout / scaling ---------- */
  let scale = 1, pageRO = null;
  function layout() {
    if (!current || !D.viewport) return;
    const w = current.site.width || 800;
    const vw = D.viewport.clientWidth, vh = D.viewport.clientHeight;
    scale = Math.min(vw / w, 1.8);
    D.page.style.width = w + 'px';
    D.page.style.transform = `scale(${scale})`;
    D.page.style.minHeight = Math.ceil(vh / scale) + 'px';
    D.sizer.style.width = Math.floor(w * scale) + 'px';
    D.sizer.style.height = Math.ceil(D.page.offsetHeight * scale) + 'px';
    layoutOverlay();
  }

  /* ---------- Navigation ---------- */
  function go(input, opts = {}) {
    const url = normalize(input);
    if (opts.replace) {
      stack[idx] = url;
      history.replaceState(null, '', '#' + url);
      render(url);
      return;
    }
    stack = stack.slice(0, idx + 1); stack.push(url); idx = stack.length - 1;
    if (decodeURI(location.hash.slice(1)) === url) render(url);
    else location.hash = url; // hashchange -> render
  }
  function onHash() {
    const url = normalize(decodeURI(location.hash.slice(1)));
    if (stack[idx] === url) { render(url); return; }
    if (stack[idx - 1] === url) idx--;
    else if (stack[idx + 1] === url) idx++;
    else { stack = stack.slice(0, idx + 1); stack.push(url); idx = stack.length - 1; }
    render(url);
  }
  function back() { if (idx > 0) { Sfx.click(); history.back(); } }
  function forward() { if (idx < stack.length - 1) { Sfx.click(); history.forward(); } }
  function reload() { if (current) render(current.url, true); }

  function teardown() {
    if (!current) return;
    for (const fn of current.cleanups.splice(0)) { try { fn(); } catch (e) { console.error(e); } }
    closeOverlay(true);
    D.page.innerHTML = '';
    D.page.className = '';
    D.page.removeAttribute('style');
  }

  function render(url, isReload) {
    const token = ++navToken;
    const { domain, path, params } = splitUrl(url);
    const site = byDomain[domain];
    setAddress(url, site);
    updateButtons();
    closeMenus();
    startLoading(url);
    const delay = isReload ? 350 : 280 + Math.random() * 520;
    setTimeout(() => {
      if (token !== navToken) return;
      teardown();
      const page = D.page;
      const cleanups = [];
      if (!site) { current = { site: ERROR_SITE, path, url, cleanups }; mountError(page, url); finishLoading(); return; }
      current = { site, path, url, cleanups };
      page.className = 'page site-' + site.id;
      const fn = matchPage(site, path);
      const ctx = makeCtx(site, path, params, url, cleanups);
      setTitle(site.title);
      try {
        if (fn) fn(page, ctx);
        else if (site.notFound) site.notFound(page, ctx);
        else mountError(page, url, true);
      } catch (e) {
        console.error(e);
        page.innerHTML = `<div class="err-page"><h1>A Runtime Error has occurred.</h1><p>Do you wish to debug?</p><pre>${String(e && e.stack || e).replace(/</g, '&lt;')}</pre></div>`;
      }
      D.viewport.scrollTop = 0;
      layout();
      finishLoading();
      try { const h = JSON.parse(localStorage.getItem('sw.history') || '[]'); h.unshift({ url, t: site.title }); localStorage.setItem('sw.history', JSON.stringify(h.filter((x, i, a) => a.findIndex(y => y.url === x.url) === i).slice(0, 15))); } catch (e) { }
    }, delay);
  }

  function matchPage(site, path) {
    const pages = site.pages || {};
    if (pages[path]) return pages[path];
    const trimmed = path.replace(/\/+$/, '') || '/';
    if (pages[trimmed]) return pages[trimmed];
    if (pages[trimmed + '/']) return pages[trimmed + '/'];
    // prefix wildcard: '/games/*'
    const keys = Object.keys(pages).filter(k => k.endsWith('*')).sort((a, b) => b.length - a.length);
    for (const k of keys) if (path.startsWith(k.slice(0, -1))) return pages[k];
    return null;
  }

  /* ---------- Loading UI ---------- */
  let loadTimer = null;
  function startLoading(url) {
    D.throbber.classList.add('spin');
    D.progress.classList.add('on');
    D.status.textContent = 'Opening page ' + displayUrl(url) + '...';
    D.statusIcon.className = 'loading';
    let p = 0;
    clearInterval(loadTimer);
    D.progressFill.style.width = '0%';
    loadTimer = setInterval(() => { p = Math.min(92, p + Math.random() * 22); D.progressFill.style.width = p + '%'; }, 90);
  }
  function finishLoading() {
    clearInterval(loadTimer);
    D.progressFill.style.width = '100%';
    setTimeout(() => { D.progress.classList.remove('on'); D.throbber.classList.remove('spin'); D.status.textContent = 'Done'; D.statusIcon.className = 'done'; }, 180);
  }

  function setTitle(t) { D.title.textContent = t + ' - SkyWave Explorer'; document.title = t; }
  function setAddress(url, site) {
    D.addr.value = displayUrl(url);
    D.addrIcon.textContent = site ? (site.favicon || '🌐') : '🌐';
  }
  function updateButtons() {
    D.back.disabled = idx <= 0;
    D.fwd.disabled = idx >= stack.length - 1;
  }

  /* ---------- Error page ---------- */
  const ERROR_SITE = { id: 'error', width: 800, title: 'Cannot find server' };
  function mountError(page, url, notFound) {
    page.className = 'page site-error';
    setTitle(notFound ? 'The page cannot be found' : 'Cannot find server');
    page.innerHTML = `
      <div class="err-page">
        <div class="err-head"><span class="err-icon">i</span><h1>${notFound ? 'The page cannot be found' : 'The page cannot be displayed'}</h1></div>
        <p>${notFound ? 'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.' : 'The page you are looking for is currently unavailable. The Web site might be experiencing technical difficulties, or you may need to adjust your browser settings.'}</p>
        <hr>
        <p>Please try the following:</p>
        <ul>
          <li>Click the <a data-go="${url}">Refresh</a> button, or try again later.</li>
          <li>If you typed the page address in the Address bar, make sure that it is spelled correctly.</li>
          <li>Search for it on <a data-go="askaroo.com/search?q=${encodeURIComponent(url.replace(/\/$/, ''))}">Askaroo!</a></li>
          <li>Go back to the <a data-go="${HOME}">home page</a>.</li>
        </ul>
        <p class="err-code">${notFound ? 'HTTP 404 - File not found' : 'Cannot find server or DNS Error'}<br>SkyWave Explorer</p>
      </div>`;
  }

  /* ---------- Context given to every page ---------- */
  function makeCtx(site, path, params, url, cleanups) {
    const store = {
      get(k, d) { try { const v = localStorage.getItem('sw.' + site.id + '.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
      set(k, v) { localStorage.setItem('sw.' + site.id + '.' + k, JSON.stringify(v)); return v; },
      del(k) { localStorage.removeItem('sw.' + site.id + '.' + k); }
    };
    const ctx = {
      site, path, params, url, store, sfx: window.Sfx,
      get scale() { return scale; },
      go(target, opts) { Sfx.click(); go(target.startsWith('/') ? site.domain + target : target, opts); },
      cleanup(fn) { cleanups.push(fn); },
      interval(fn, ms) { const id = setInterval(fn, ms); cleanups.push(() => clearInterval(id)); return id; },
      timeout(fn, ms) { const id = setTimeout(fn, ms); cleanups.push(() => clearTimeout(id)); return id; },
      raf(fn) {
        let alive = true, last = performance.now(), id;
        const tick = (now) => { if (!alive) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; if (fn(dt, now) === false) { alive = false; return; } id = requestAnimationFrame(tick); };
        id = requestAnimationFrame(tick);
        const stop = () => { alive = false; cancelAnimationFrame(id); };
        cleanups.push(stop); return stop;
      },
      on(target, type, fn, o) { target.addEventListener(type, fn, o); cleanups.push(() => target.removeEventListener(type, fn, o)); },
      setTitle(t) { setTitle(t); },
      setStatus(t) { D.status.textContent = t || 'Done'; },
      relayout() { layout(); },
      toLocal(elm, e) {
        const r = elm.getBoundingClientRect();
        const pt = e.touches ? e.touches[0] || e.changedTouches[0] : e;
        return { x: (pt.clientX - r.left) * (elm.offsetWidth / r.width), y: (pt.clientY - r.top) * (elm.offsetHeight / r.height) };
      },
      alert: (msg, title) => dialog({ title: title || site.title, msg, buttons: ['OK'] }),
      confirm: (msg, title) => dialog({ title: title || site.title, msg, buttons: ['OK', 'Cancel'] }).then(b => b === 'OK'),
      prompt: (msg, def, title) => dialog({ title: title || site.title, msg, input: def || '', buttons: ['OK', 'Cancel'] }),
      window: (o) => miniWindow(o, cleanups),
      flash: (container, o) => flashEmbed(container, o || {}, cleanups, site),
      award: (id, emoji, label) => award(site, id, emoji, label),
      toast: (html, o) => toast(html, o),
      counter: (start) => hitCounter(site, start),
      sparkles: (colors) => sparkleTrail(colors, cleanups),
      confetti: (n) => confetti(n)
    };
    return ctx;
  }

  /* ---------- Dialogs (XP-ish) ---------- */
  function dialog({ title, msg, buttons, input }) {
    return new Promise(res => {
      Sfx.ding();
      const wrap = el('div', 'dlg-wrap');
      const box = el('div', 'dlg');
      box.innerHTML = `<div class="dlg-title"><span>${title}</span><b class="dlg-x">&#x2715;</b></div>
        <div class="dlg-body"><div class="dlg-icon">${input != null ? '?' : 'i'}</div><div class="dlg-msg">${msg}</div></div>
        ${input != null ? `<div class="dlg-input"><input type="text" maxlength="24"></div>` : ''}
        <div class="dlg-btns">${buttons.map(b => `<button class="xp-btn">${b}</button>`).join('')}</div>`;
      wrap.appendChild(box); D.dialogs.appendChild(wrap);
      const inp = box.querySelector('input');
      if (inp) { inp.value = input; setTimeout(() => inp.focus(), 50); }
      const done = (b) => { wrap.remove(); Sfx.click(); res(input != null ? (b === 'OK' ? inp.value : null) : b); };
      box.querySelectorAll('.dlg-btns button').forEach(btn => btn.onclick = () => done(btn.textContent));
      box.querySelector('.dlg-x').onclick = () => done(buttons[buttons.length - 1]);
      if (inp) inp.onkeydown = (e) => { if (e.key === 'Enter') done('OK'); };
    });
  }

  /* Mini pop-up window floating over the browser (for pop-ups, chat, ads) */
  function miniWindow(o = {}, cleanups) {
    const w = el('div', 'mini-win ' + (o.cls || ''));
    w.style.width = (o.width || 260) + 'px';
    w.innerHTML = `<div class="mini-title"><span>${o.title || ''}</span><b class="mini-x">&#x2715;</b></div><div class="mini-body"></div>`;
    const body = w.querySelector('.mini-body');
    if (o.html) body.innerHTML = o.html;
    D.menu.appendChild(w);
    const bw = D.browser.clientWidth, bh = D.browser.clientHeight;
    const ww = w.offsetWidth, wh = w.offsetHeight;
    w.style.left = Math.max(4, o.x != null ? o.x : (bw - ww) / 2 + (Math.random() * 80 - 40)) + 'px';
    w.style.top = Math.max(4, o.y != null ? o.y : Math.min(bh - wh - 10, (bh - wh) / 2 + (Math.random() * 40 - 20))) + 'px';
    const close = () => { w.remove(); o.onClose && o.onClose(); };
    w.querySelector('.mini-x').onclick = () => { Sfx.click(); close(); };
    dragify(w, w.querySelector('.mini-title'));
    if (cleanups) cleanups.push(() => w.remove());
    return { el: w, body, close };
  }
  function dragify(win, handle) {
    let sx, sy, ox, oy, on = false;
    handle.addEventListener('pointerdown', e => { if (e.target.closest('.mini-x')) return; on = true; sx = e.clientX; sy = e.clientY; ox = win.offsetLeft; oy = win.offsetTop; handle.setPointerCapture(e.pointerId); });
    handle.addEventListener('pointermove', e => { if (!on) return; win.style.left = ox + e.clientX - sx + 'px'; win.style.top = Math.max(0, oy + e.clientY - sy) + 'px'; });
    handle.addEventListener('pointerup', () => on = false);
  }

  /* ---------- Toasts / stickers ---------- */
  function toast(html, o = {}) {
    const t = el('div', 'toast ' + (o.cls || ''), html);
    D.toasts.appendChild(t);
    requestAnimationFrame(() => t.classList.add('in'));
    setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 400); }, o.ms || 2600);
  }
  function stickers() { try { return JSON.parse(localStorage.getItem('sw.stickers') || '{}'); } catch (e) { return {}; } }
  function award(site, id, emoji, label) {
    const all = stickers();
    const key = site.id + ':' + id;
    if (all[key]) return false;
    all[key] = { emoji, label, site: site.title, t: Date.now() };
    localStorage.setItem('sw.stickers', JSON.stringify(all));
    Sfx.sparkle();
    toast(`<div class="sticker-pop">${emoji}</div><div><b>New Sticker!</b><br>${label}</div>`, { cls: 'sticker-toast', ms: 3200 });
    refreshStickerCount(true);
    return true;
  }
  function refreshStickerCount(bump) {
    const n = Object.keys(stickers()).length;
    D.stickerCount.textContent = n;
    D.stickerCount.style.display = n ? '' : 'none';
    if (bump) { D.stickers.classList.remove('bump'); void D.stickers.offsetWidth; D.stickers.classList.add('bump'); }
  }
  function openStickerBook() {
    closeMenus();
    const all = stickers();
    const keys = Object.keys(all);
    const total = Object.values(sites).reduce((n, s) => n + (s.stickerCount || 0), 0);
    const w = miniWindow({ title: 'My Sticker Book', width: 420, cls: 'sticker-book' });
    w.body.innerHTML = `<div class="sb-head">You've collected <b>${keys.length}</b>${total ? ' of ' + total : ''} stickers! Play games on every site to fill your book.</div>
      <div class="sb-grid">${keys.length ? keys.map(k => `<div class="sb-item" title="${all[k].site}"><span>${all[k].emoji}</span><small>${all[k].label}</small></div>`).join('') : '<p class="sb-empty">No stickers yet... go play some games!</p>'}</div>`;
  }

  /* ---------- Hit counter ---------- */
  function hitCounter(site, start) {
    const k = 'sw.' + site.id + '.__hits';
    let n = parseInt(localStorage.getItem(k) || '0', 10);
    if (!n) n = start || (1000 + Math.floor(Math.random() * 90000));
    n += 1 + Math.floor(Math.random() * 3);
    localStorage.setItem(k, n);
    return `<span class="hit-counter">${String(n).padStart(7, '0').split('').map(d => `<i>${d}</i>`).join('')}</span>`;
  }

  /* ---------- Sparkle trail ---------- */
  function sparkleTrail(colors, cleanups) {
    colors = colors || ['#ff6ec7', '#fff', '#ffd700', '#7df9ff'];
    let last = 0;
    const h = (e) => {
      const now = performance.now(); if (now - last < 40) return; last = now;
      const r = D.page.getBoundingClientRect();
      const s = el('div', 'sparkle-dot', '&#10022;');
      s.style.left = (e.clientX - r.left) / scale + 'px';
      s.style.top = (e.clientY - r.top) / scale + 'px';
      s.style.color = colors[Math.floor(Math.random() * colors.length)];
      s.style.setProperty('--dx', (Math.random() * 30 - 15) + 'px');
      D.page.appendChild(s);
      setTimeout(() => s.remove(), 800);
    };
    D.page.addEventListener('pointermove', h);
    D.page.addEventListener('pointerdown', h);
    cleanups.push(() => { D.page.removeEventListener('pointermove', h); D.page.removeEventListener('pointerdown', h); });
  }
  function confetti(n = 60) {
    const box = el('div', 'confetti-box');
    D.toasts.appendChild(box);
    const cols = ['#ff4fa3', '#ffd400', '#3ad1ff', '#7cff4f', '#b06bff', '#ff7a1a'];
    for (let i = 0; i < n; i++) {
      const c = el('i');
      c.style.left = Math.random() * 100 + '%';
      c.style.background = cols[i % cols.length];
      c.style.animationDelay = Math.random() * 0.6 + 's';
      c.style.animationDuration = 1.6 + Math.random() * 1.4 + 's';
      c.style.setProperty('--r', (Math.random() * 720 - 360) + 'deg');
      box.appendChild(c);
    }
    setTimeout(() => box.remove(), 3800);
  }

  /* ---------- Flash-style game embed ---------- */
  function flashEmbed(container, o, cleanups, site) {
    const W = o.width || 640, H = o.height || 400;
    const wrap = el('div', 'flash-wrap');
    wrap.style.width = W + 'px';
    const embed = el('div', 'flash-embed');
    embed.style.width = W + 'px'; embed.style.height = H + 'px';
    embed.style.background = o.bg || '#000';
    const fg = o.color || '#fff';
    // outline in whichever of black/white contrasts with the text color
    const probe = document.createElement('i'); probe.style.color = fg; document.body.appendChild(probe);
    const rgb = (getComputedStyle(probe).color.match(/\d+/g) || [255, 255, 255]).map(Number); probe.remove();
    const ol = (rgb[0] * 299 + rgb[1] * 587 + rgb[2] * 114) / 1000 > 140 ? '#000' : '#fff';
    embed.innerHTML = `<div class="fl-pre" style="color:${fg};--fl-ol:${ol}">
        <div class="fl-title">${o.title || 'Loading'}</div>
        <div class="fl-bar"><div></div></div>
        <div class="fl-pct">Loading... 0%</div>
      </div>`;
    const bar = el('div', 'flash-bar', `<span class="fl-logo">&#9670; FlashPlay 6</span><button class="fl-full">&#x26F6; Full Screen</button>`);
    wrap.appendChild(embed); wrap.appendChild(bar);
    container.appendChild(wrap);
    const fill = embed.querySelector('.fl-bar > div'), pct = embed.querySelector('.fl-pct');
    let stage = null;
    bar.querySelector('.fl-full').onclick = () => { if (stage) { Sfx.click(); openOverlay(stage, W, H, wrap); } };
    return new Promise(res => {
      let p = 0;
      const iv = setInterval(() => {
        p = Math.min(100, p + 4 + Math.random() * 14);
        fill.style.width = p + '%'; pct.textContent = 'Loading... ' + Math.floor(p) + '%';
        if (p >= 100) {
          clearInterval(iv);
          const btn = el('button', 'fl-play', `<span>&#9654;</span> ${o.playLabel || 'Click to Play!'}`);
          embed.querySelector('.fl-pre').appendChild(btn);
          pct.textContent = 'Loaded!';
          btn.onclick = () => {
            Sfx.unlock(); Sfx.pop();
            embed.innerHTML = '';
            stage = el('div', 'flash-stage');
            stage.style.width = W + 'px'; stage.style.height = H + 'px';
            embed.appendChild(stage);
            const vh = D.viewport.clientHeight;
            if (o.autoFull !== false && H * scale > vh - 8) openOverlay(stage, W, H, wrap);
            else wrap.scrollIntoView({ block: 'center', behavior: 'smooth' });
            res(stage);
          };
        }
      }, 110);
      cleanups.push(() => clearInterval(iv));
    });
  }

  let ov = null; // { stage, W, H, home }
  function openOverlay(stage, W, H, wrap) {
    if (ov) return;
    ov = { stage, W, H, home: stage.parentNode };
    D.holder.style.width = W + 'px'; D.holder.style.height = H + 'px';
    // keep site-scoped CSS (.site-<id> ...) working while the stage lives in the overlay
    D.holder.className = current && current.site ? 'site-' + current.site.id : '';
    D.holder.appendChild(stage);
    D.overlay.classList.remove('hidden');
    layoutOverlay();
  }
  function layoutOverlay() {
    if (!ov) return;
    // On short (phone) screens the game takes over the whole browser, chrome included.
    const phone = D.browser.clientHeight < 560;
    D.overlay.classList.toggle('phone', phone);
    let vw, vh;
    if (phone) {
      vw = D.browser.clientWidth; vh = D.browser.clientHeight;
      Object.assign(D.overlay.style, { left: '0px', top: '0px', width: vw + 'px', height: vh + 'px' });
    } else {
      vw = D.viewport.clientWidth; vh = D.viewport.clientHeight - 30;
      Object.assign(D.overlay.style, { left: D.viewport.offsetLeft + 'px', top: D.viewport.offsetTop + 'px', width: D.viewport.offsetWidth + 'px', height: D.viewport.clientHeight + 'px' });
    }
    const s = Math.min(vw / ov.W, vh / ov.H);
    D.holder.style.top = phone ? Math.max(0, (vh - ov.H * s) / 2) + 'px' : '0px';
    D.holder.style.transform = `translate(-50%, 0) scale(${s})`;
  }
  function closeOverlay(silent) {
    if (!ov) return;
    if (!silent && ov.home && ov.home.isConnected) ov.home.appendChild(ov.stage);
    D.holder.innerHTML = '';
    D.holder.className = '';
    D.overlay.classList.add('hidden');
    ov = null;
  }

  /* ---------- Menus: favorites ---------- */
  function closeMenus() { D.menu.querySelectorAll('.drop').forEach(m => m.remove()); }
  function openFavorites() {
    if (D.menu.querySelector('.drop')) { closeMenus(); return; }
    Sfx.click();
    const list = sortedSites();
    let hist = [];
    try { hist = JSON.parse(localStorage.getItem('sw.history') || '[]'); } catch (e) { }
    const m = el('div', 'drop');
    m.innerHTML = `<div class="drop-h">&#9733; Favorites</div>` +
      list.map(s => `<div class="drop-i" data-url="${s.domain}/"><span class="favicon">${s.favicon || '🌐'}</span>${s.title}</div>`).join('') +
      (hist.length ? `<div class="drop-h">&#128339; History</div>` + hist.slice(0, 6).map(h => `<div class="drop-i small" data-url="${h.url}"><span class="favicon">&#128196;</span>${displayUrl(h.url)}</div>`).join('') : '');
    D.menu.appendChild(m);
    const r = D.star.getBoundingClientRect(), br = D.browser.getBoundingClientRect();
    m.style.right = Math.max(4, br.right - r.right) + 'px';
    m.style.top = (r.bottom - br.top + 2) + 'px';
    m.onclick = (e) => { const i = e.target.closest('[data-url]'); if (i) { closeMenus(); go(i.dataset.url); } };
  }
  function sortedSites() { return Object.values(sites).filter(s => !s.hidden).sort((a, b) => (a.bookmark?.order ?? 99) - (b.bookmark?.order ?? 99)); }

  function renderBookmarks() {
    D.bm.innerHTML = '';
    sortedSites().forEach(s => {
      const b = el('button', 'bm', `<span class="favicon">${s.favicon || '🌐'}</span>${(s.bookmark && s.bookmark.label) || s.title}`);
      b.onclick = () => { Sfx.click(); go(s.domain + '/'); };
      D.bm.appendChild(b);
    });
  }

  /* ---------- Buddy list (instant messenger) ---------- */
  const BUDDIES = [
    { sn: 'xXsparkleQTXx', icon: '🌸', away: 'at the mall w/ my mom!! txt me', lines: ['heyyy', 'omg did u see the new dress-up game on dollydazzle??', 'i made my doll a purple cowgirl lol', 'g2g my mom needs the phone line ttyl!!'] },
    { sn: 'sk8rboi2003', icon: '🛹', away: '', lines: ['sup', 'i got 4000 pts on toonzilla space thing', 'bet u cant beat it', 'brb pizza'] },
    { sn: 'PixieQueen88', icon: '🧚', away: '', lines: ['hiii :)', 'my pixiepet is SO hungry', 'u should adopt one, theyre free!', 'ok bye bye <3'] },
    { sn: 'snowball_ninja', icon: '🐧', away: '~*~ sledding on snowball island ~*~', lines: ['meet me at the snow fort!!', 'waddle waddle', 'lol'] },
    { sn: 'ur_cousin_kev', icon: '🎮', away: 'doing homework (not really)', lines: ['did u finish the slime game', 'i slimed the principal like 50 times', 'haha'] }
  ];
  let buddyWin = null;
  function openBuddyList() {
    closeMenus();
    D.buddyDot.classList.remove('on');
    if (buddyWin && buddyWin.el.isConnected) { buddyWin.close(); buddyWin = null; return; }
    Sfx.imIn();
    const sn = localStorage.getItem('sw.screenname') || 'NewSurfer2003';
    buddyWin = miniWindow({ title: 'SkyChat Buddy List', width: 210, cls: 'buddy-win', x: D.browser.clientWidth - 230, y: 60 });
    buddyWin.body.innerHTML = `<div class="bl-me"><span>😎</span><b contenteditable="true" spellcheck="false" class="bl-sn">${sn}</b></div>
      <div class="bl-group">&#9662; Buddies (${BUDDIES.filter(b => !b.away).length}/${BUDDIES.length})</div>
      ${BUDDIES.map((b, i) => `<div class="bl-buddy ${b.away ? 'away' : ''}" data-i="${i}"><span>${b.icon}</span>${b.sn}${b.away ? ' <em>(away)</em>' : ''}</div>`).join('')}
      <div class="bl-group">&#9656; Family (0/2)</div><div class="bl-group">&#9656; Co-Workers (0/0)</div>`;
    const snEl = buddyWin.body.querySelector('.bl-sn');
    snEl.onblur = () => localStorage.setItem('sw.screenname', snEl.textContent.trim().slice(0, 20) || 'NewSurfer2003');
    buddyWin.body.querySelectorAll('.bl-buddy').forEach(b => b.onclick = () => openChat(BUDDIES[+b.dataset.i]));
  }
  function openChat(b) {
    Sfx.click();
    const me = localStorage.getItem('sw.screenname') || 'NewSurfer2003';
    const w = miniWindow({ title: b.sn + ' - Instant Message', width: 290, cls: 'chat-win' });
    w.body.innerHTML = `<div class="chat-log"></div><div class="chat-replies"></div>`;
    const log = w.body.querySelector('.chat-log'), rep = w.body.querySelector('.chat-replies');
    const add = (who, txt, mine) => { const d = el('div', 'chat-line', `<b class="${mine ? 'me' : 'them'}">${who}:</b> ${txt}`); log.appendChild(d); log.scrollTop = 1e6; };
    if (b.away) { add(b.sn, `<i>Auto-response: ${b.away}</i>`); }
    let li = 0;
    const replies = ['hi!!', 'lol', 'omg yes', 'brb', 'cool!!', 'a/s/l? jk lol'];
    const theyTalk = () => {
      if (b.away || li >= b.lines.length) return;
      setTimeout(() => { if (!w.el.isConnected) return; Sfx.imMsg(); add(b.sn, b.lines[li++]); }, 700 + Math.random() * 900);
    };
    rep.innerHTML = replies.map(r => `<button class="xp-btn">${r}</button>`).join('');
    rep.onclick = (e) => { const btn = e.target.closest('button'); if (!btn) return; Sfx.type(); add(me, btn.textContent, true); theyTalk(); };
    theyTalk();
  }
  function buddyPing() {
    // A buddy signs on and pings you now and then
    const b = BUDDIES[Math.floor(Math.random() * BUDDIES.length)];
    if (b.away || (buddyWin && buddyWin.el.isConnected)) return;
    D.buddyDot.classList.add('on');
    Sfx.imIn();
    toast(`<span style="font-size:20px">${b.icon}</span> <b>${b.sn}</b> has signed on.`, { cls: 'im-toast' });
  }

  /* ---------- Wiring ---------- */
  function wire() {
    D.back.onclick = back; D.fwd.onclick = forward;
    D.reload.onclick = () => { Sfx.click(); reload(); };
    D.home.onclick = () => { Sfx.click(); go(HOME); };
    const submit = () => {
      const v = D.addr.value.trim(); D.addr.blur();
      if (!v) return;
      if (looksLikeUrl(v)) go(v); else go('askaroo.com/search?q=' + encodeURIComponent(v));
    };
    D.go.onclick = submit;
    D.addr.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
    D.addr.addEventListener('focus', () => setTimeout(() => D.addr.select(), 0));
    D.star.onclick = openFavorites;
    D.stickers.onclick = () => { Sfx.click(); openStickerBook(); };
    D.buddy.onclick = openBuddyList;
    D.overlayClose.onclick = () => { Sfx.click(); closeOverlay(); };
    D.mute.onclick = () => { Sfx.setMuted(!Sfx.muted); paintMute(); Sfx.click(); };
    paintMute();
    // in-page links
    D.page.addEventListener('click', e => {
      const a = e.target.closest('[data-go]');
      if (!a) return;
      e.preventDefault();
      const t = a.getAttribute('data-go');
      Sfx.click();
      go(t.startsWith('/') ? current.site.domain + t : t);
    });
    D.page.addEventListener('pointerover', e => {
      const a = e.target.closest('[data-go]');
      if (a) { const t = a.getAttribute('data-go'); D.status.textContent = displayUrl(t.startsWith('/') ? current.site.domain + t : normalize(t)); }
    });
    D.page.addEventListener('pointerout', e => { if (e.target.closest('[data-go]')) D.status.textContent = 'Done'; });
    document.addEventListener('pointerdown', e => { if (!e.target.closest('.drop') && !e.target.closest('#btnStar')) closeMenus(); });
    window.addEventListener('hashchange', onHash);
    window.addEventListener('resize', layout);
    new ResizeObserver(layout).observe(D.viewport);
    pageRO = new ResizeObserver(() => { if (current) D.sizer.style.height = Math.ceil(D.page.offsetHeight * scale) + 'px'; });
    pageRO.observe(D.page);
  }
  function paintMute() { D.mute.innerHTML = Sfx.muted ? '&#9835; Sound: Off' : '&#9835; Sound: On'; D.mute.classList.toggle('off', Sfx.muted); }

  function start() {
    if (started) return; started = true;
    refs(); wire(); renderBookmarks(); refreshStickerCount();
    D.browser.classList.remove('hidden');
    const initial = location.hash.length > 1 ? normalize(decodeURI(location.hash.slice(1))) : HOME;
    stack = [initial]; idx = 0;
    history.replaceState(null, '', '#' + initial);
    render(initial);
    setTimeout(buddyPing, 25000);
    setInterval(() => { if (Math.random() < 0.5) buddyPing(); }, 120000);
  }

  function registerSite(def) {
    def.domain = normalize(def.domain).replace(/\/.*$/, '');
    def.width = def.width || 800;
    sites[def.id] = def; byDomain[def.domain] = def;
    (def.aliases || []).forEach(a => byDomain[normalize(a).replace(/\/.*$/, '')] = def);
    if (started) renderBookmarks();
  }

  window.Web = { registerSite, go, back, forward, reload, start, sites, dialog, toast, normalize, get current() { return current; } };
})();
