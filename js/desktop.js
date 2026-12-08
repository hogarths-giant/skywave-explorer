/* Tablet / large-screen mode: the browser becomes a window on an XP-style desktop,
   with a taskbar, Start menu, clock and site shortcuts. Only active when the
   CSS media query in shell.css (".tablet" sizes) matches. */
(function () {
  const $ = s => document.querySelector(s);
  const mq = matchMedia('(min-width: 1000px) and (min-height: 680px)');
  const sorted = () => Object.values(Web.sites).filter(s => !s.hidden).sort((a, b) => (a.bookmark?.order ?? 99) - (b.bookmark?.order ?? 99));

  function setup() {
    const browser = $('#browser'), desk = $('#desktop'), icons = $('#dkIcons'), quick = $('#tkQuick');
    const startBtn = $('#startBtn'), menu = $('#startMenu'), taskWin = $('#taskWin');

    const openSite = (url) => { restore(); Web.go(url); };
    const label = s => (s.bookmark && s.bookmark.label) || s.title;

    function paintIcons() {
      const list = sorted();
      icons.innerHTML = list.map(s => `<button class="dk-icon" data-url="${s.domain}/"><span>${s.favicon || '🌐'}</span><small>${label(s)}</small></button>`).join('') +
        `<button class="dk-icon" data-act="stickers"><span>📒</span><small>Sticker Book</small></button>`;
      quick.innerHTML = list.slice(0, 5).map(s => `<button data-url="${s.domain}/" title="${label(s)}">${s.favicon}</button>`).join('');
    }
    icons.onclick = quick.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return;
      Sfx.click();
      if (b.dataset.act === 'stickers') { restore(); $('#btnStickers').click(); return; }
      openSite(b.dataset.url);
    };

    // window buttons
    function minimize() { browser.classList.add('minimized'); taskWin.classList.remove('active'); }
    function restore() { browser.classList.remove('minimized'); taskWin.classList.add('active'); }
    $('.tb-min').onclick = () => { Sfx.whoosh(); minimize(); };
    $('.tb-max').onclick = () => { Sfx.click(); browser.classList.toggle('maxed'); };
    $('#titlebar').ondblclick = () => browser.classList.toggle('maxed');
    $('.tb-close').onclick = disconnect;
    taskWin.onclick = () => { Sfx.click(); browser.classList.contains('minimized') ? restore() : minimize(); };

    function disconnect() {
      Web.dialog({ title: 'SkyWave Online', msg: 'Do you want to disconnect from the Internet?<br><small>Your sticker book and saves will be kept.</small>', buttons: ['Disconnect', 'Stay Online'] })
        .then(b => { if (b === 'Disconnect') { sessionStorage.removeItem('sw.booted'); location.href = location.pathname; } });
    }

    // start menu
    function toggleMenu(force) {
      const open = force != null ? force : menu.classList.contains('hidden');
      if (!open) { menu.classList.add('hidden'); startBtn.classList.remove('on'); return; }
      Sfx.click();
      const sn = localStorage.getItem('sw.screenname') || 'NewSurfer2003';
      menu.innerHTML = `
        <div class="sm-head"><span>😎</span>${sn}</div>
        <div class="sm-cols">
          <div class="sm-left">${sorted().map(s => `<div class="sm-i" data-url="${s.domain}/"><span>${s.favicon}</span><div><b>${label(s)}</b><small>${s.blurb || ''}</small></div></div>`).join('')}</div>
          <div class="sm-right">
            <div class="sm-i" data-act="stickers"><span>📒</span><b>My Sticker Book</b></div>
            <div class="sm-i" data-act="buddy"><span>👥</span><b>Buddy List</b></div>
            <div class="sm-i" data-act="sound"><span>${Sfx.muted ? '🔇' : '🔊'}</span><b>Sound ${Sfx.muted ? 'Off' : 'On'}</b></div>
            <div class="sm-i" data-act="max"><span>🗖</span><b>Maximize Window</b></div>
          </div>
        </div>
        <div class="sm-foot"><button class="sm-off" data-act="off"><span>⏻</span> Disconnect</button></div>`;
      menu.classList.remove('hidden'); startBtn.classList.add('on');
    }
    startBtn.onclick = () => toggleMenu();
    menu.onclick = (e) => {
      const i = e.target.closest('[data-url],[data-act]'); if (!i) return;
      toggleMenu(false);
      const a = i.dataset.act;
      if (i.dataset.url) openSite(i.dataset.url);
      else if (a === 'stickers') { restore(); $('#btnStickers').click(); }
      else if (a === 'buddy') { restore(); $('#btnBuddy').click(); }
      else if (a === 'sound') $('#btnMute').click();
      else if (a === 'max') { restore(); browser.classList.add('maxed'); }
      else if (a === 'off') disconnect();
    };
    document.addEventListener('pointerdown', e => { if (!e.target.closest('#startMenu') && !e.target.closest('#startBtn')) toggleMenu(false); });

    // tray
    $('#trayBuddy').onclick = () => { restore(); $('#btnBuddy').click(); };
    const vol = $('#trayVol');
    const paintVol = () => vol.innerHTML = Sfx.muted ? '&#128263;' : '&#128266;';
    vol.onclick = () => { $('#btnMute').click(); paintVol(); };
    $('#btnMute').addEventListener('click', paintVol);
    paintVol();
    const clock = $('#clock');
    const tick = () => clock.textContent = new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    tick(); setInterval(tick, 15000);

    paintIcons();
    // sites register before start, but repaint in case any arrive later
    setTimeout(paintIcons, 500);
    // relayout the page when the window size changes via max/restore
    browser.addEventListener('transitionend', () => window.dispatchEvent(new Event('resize')));
    mq.addEventListener && mq.addEventListener('change', () => window.dispatchEvent(new Event('resize')));
  }

  const start = Web.start;
  Web.start = function () { start.apply(this, arguments); setup(); };
})();
