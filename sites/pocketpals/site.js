/* PocketPals.com — tiny clamshell compact playsets, Pocket Town, games and best-friend fun. (c) 2002 PocketPals Co. */
(function () {
  'use strict';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  let uid = 0;

  /* ---------- shared bits ---------- */
  // clip-art icons: flat fills, thick black outlines (viewBox 0 0 20 20)
  const K = 'stroke="#000" stroke-width="1.5" stroke-linejoin="round"';
  const ICONS = {
    town: `<path d="M2 10 L10 3 L18 10Z" fill="#ff3399" ${K}/><rect x="4" y="10" width="12" height="8" fill="#fff" ${K}/><rect x="8.5" y="12.5" width="3" height="5.5" fill="#9933cc"/>`,
    room: `<rect x="3.5" y="6" width="13" height="7" fill="#ff66cc" ${K}/><rect x="1.5" y="10" width="4" height="7" fill="#ff99dd" ${K}/><rect x="14.5" y="10" width="4" height="7" fill="#ff99dd" ${K}/><rect x="5.5" y="12" width="9" height="4" fill="#ffccee" ${K}/>`,
    games: `<rect x="1.5" y="6.5" width="17" height="9" rx="3" fill="#9933cc" ${K}/><path d="M4.5 11h4M6.5 9v4" stroke="#fff" stroke-width="1.8"/><circle cx="13" cy="10" r="1.4" fill="#ffff00" stroke="#000" stroke-width=".8"/><circle cx="15.5" cy="12.5" r="1.4" fill="#00ffcc" stroke="#000" stroke-width=".8"/>`,
    pals: `<path d="M1.5 19 C1.5 13 11.5 13 11.5 19Z" fill="#ff3399" ${K}/><circle cx="6.5" cy="8" r="4" fill="#ffcc99" ${K}/><path d="M8.5 19 C8.5 14 18.5 14 18.5 19Z" fill="#00cccc" ${K}/><circle cx="13.5" cy="9.5" r="4" fill="#cc8855" ${K}/>`,
    bracelet: `<ellipse cx="10" cy="10" rx="7.5" ry="6" fill="none" stroke="#000" stroke-width="1"/>${[[10, 4, '#ff3399'], [16, 7, '#ffff00'], [16, 13, '#00ccff'], [10, 16, '#9933cc'], [4, 13, '#00cc66'], [4, 7, '#ff6600']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${c}" stroke="#000" stroke-width="1"/>`).join('')}`,
    heart: `<path d="M10 17.5 C1.5 11.5 1.5 3.5 6 3.5 C8 3.5 10 5.5 10 7 C10 5.5 12 3.5 14 3.5 C18.5 3.5 18.5 11.5 10 17.5Z" fill="#ff3399" ${K}/><rect x="5" y="6" width="2.5" height="2.5" fill="#fff"/>`,
    star: `<path d="M10 1.5 L12.4 7.2 18.5 7.6 13.8 11.5 15.3 17.5 10 14.2 4.7 17.5 6.2 11.5 1.5 7.6 7.6 7.2Z" fill="#ffff00" ${K}/>`,
    trophy: `<path d="M5 3 H15 V8 C15 12 12 13 10 13 C8 13 5 12 5 8Z" fill="#ffcc00" ${K}/><path d="M5 5 H2.5 C2.5 9 4 10 5.5 10 M15 5 H17.5 C17.5 9 16 10 14.5 10" fill="none" stroke="#000" stroke-width="1.5"/><rect x="8.5" y="13" width="3" height="3" fill="#ffcc00" ${K}/><rect x="5.5" y="16" width="9" height="2.5" fill="#9933cc" ${K}/>`,
    mail: `<rect x="2" y="4.5" width="16" height="11" fill="#fff" ${K}/><path d="M2 4.5 L10 11 L18 4.5" fill="none" ${K}/><path d="M10 14 C7 12 7.5 10 9 10 C9.6 10 10 10.6 10 10.6 C10 10.6 10.4 10 11 10 C12.5 10 13 12 10 14Z" fill="#ff3399"/>`,
    shell: `<path d="M10 18 L3 9 C2 4 6 1.5 10 1.5 C14 1.5 18 4 17 9Z" fill="#ff99cc" ${K}/><path d="M10 17 L6 3.5 M10 17 L10 2 M10 17 L14 3.5" stroke="#cc3388" stroke-width="1.2"/>`,
    dress: `<path d="M7 2 H13 L12 7 L17 18 H3 L8 7Z" fill="#ff66cc" ${K}/><path d="M8 7 H12" stroke="#000" stroke-width="1.2"/>`,
    parent: `<rect x="3" y="5" width="14" height="12" rx="2" fill="#99ff66" ${K}/><path d="M3 9 H17" stroke="#000" stroke-width="1.5"/><path d="M7 3 V6 M13 3 V6" stroke="#000" stroke-width="2"/><path d="M10 15.5 C6.5 13.5 7 11 8.5 11 C9.3 11 10 11.8 10 11.8 C10 11.8 10.7 11 11.5 11 C13 11 13.5 13.5 10 15.5Z" fill="#ff3399"/>`,
    flower: `${[0, 72, 144, 216, 288].map(a => `<circle cx="${(10 + Math.cos(a * Math.PI / 180) * 5).toFixed(1)}" cy="${(10 + Math.sin(a * Math.PI / 180) * 5).toFixed(1)}" r="4" fill="#ff66cc" stroke="#cc0099" stroke-width="1.2"/>`).join('')}<circle cx="10" cy="10" r="3.2" fill="#ffff00" stroke="#cc0099" stroke-width="1.2"/>`,
    butterfly: `<path d="M10 9 C6 1 0 3 2 9 C3 12 7 11 10 10Z M10 9 C14 1 20 3 18 9 C17 12 13 11 10 10Z" fill="#33cccc" stroke="#6600cc" stroke-width="1.3"/><path d="M10 10 C7 12 3 14 5 17 C7 19 9 15 10 11Z M10 10 C13 12 17 14 15 17 C13 19 11 15 10 11Z" fill="#cc66ff" stroke="#6600cc" stroke-width="1.3"/><path d="M10 6 V15" stroke="#6600cc" stroke-width="2" stroke-linecap="round"/><circle cx="5" cy="7" r="1.3" fill="#fff"/><circle cx="15" cy="7" r="1.3" fill="#fff"/>`,
    sparkle: `<path d="M10 1 C11 8 12 9 19 10 C12 11 11 12 10 19 C9 12 8 11 1 10 C8 9 9 8 10 1Z" fill="#ffff66" stroke="#ff3399" stroke-width="1.2"/>`
  };
  const ic = (k, s = 18) => `<svg class="pp-ic" viewBox="0 0 20 20" width="${s}" height="${s}">${ICONS[k]}</svg>`;
  const NAV = [['/', 'heart', 'Pocket Town', 'pink'], ['/room', 'room', 'Room', 'aqua'], ['/games', 'games', 'Games', 'purple'], ['/pals', 'pals', 'Friends', 'lime'], ['/bracelet', 'bracelet', 'Bracelets', 'yellow'], ['/parents', 'parent', 'Parents', 'orange']];
  // chunky bubbly logo: white letters, thick magenta outline, purple drop, heart on the "i"-spot
  const LOGO = `<svg class="pp-logo-svg" viewBox="0 0 214 44" width="214" height="44">
    <g font-family="'Bubblegum Sans', 'Luckiest Guy', sans-serif" font-size="34" text-anchor="start">
      <text x="6" y="36" fill="#6600cc" stroke="#6600cc" stroke-width="9" stroke-linejoin="round">Pocket</text>
      <text x="3" y="33" fill="#fff" stroke="#cc0099" stroke-width="7" stroke-linejoin="round" paint-order="stroke">Pocket</text>
      <text x="111" y="36" fill="#6600cc" stroke="#6600cc" stroke-width="9" stroke-linejoin="round">Pals</text>
      <text x="108" y="33" fill="#fff" stroke="#00aaaa" stroke-width="7" stroke-linejoin="round" paint-order="stroke">Pals</text>
    </g>
    <g transform="translate(92 4) scale(1.05)">${ICONS.heart}</g>
    <g class="pp-tw" transform="translate(178 2) scale(.7)">${ICONS.sparkle}</g>
    <text x="172" y="40" font-family="Verdana" font-weight="700" font-size="10" fill="#fff" stroke="#cc0099" stroke-width="3" paint-order="stroke">.com</text>
  </svg>`;
  function header(active) {
    return `<div class="pp-head">
      <div class="pp-logo" data-go="/">${LOGO}</div>
      <nav class="pp-nav">${NAV.map(([p, i, l, c]) => `<button class="pp-navb ${c} ${active === p ? 'on' : ''}" data-go="${p}">${ic(i, 16)}${l}</button>`).join('')}</nav>
    </div>`;
  }
  // duplicated plain-text links at the bottom (image nav was unreliable!) + tiny legal print
  const legal = () => `<div class="pp-legal">
      [ <a class="pp-a" data-go="/">Pocket Town</a> | <a class="pp-a" data-go="/room">Room</a> | <a class="pp-a" data-go="/games">Games</a> | <a class="pp-a" data-go="/pals">Friends Club</a> | <a class="pp-a" data-go="/bracelet">Bracelets</a> | <a class="pp-a" data-go="/guestbook">Guestbook</a> | <a class="pp-a" data-go="/parents">Parents</a> | <a class="pp-a" data-go="/sitemap">Site Map</a> | <a class="pp-a" data-pop="help">Help</a> ]<br>
      <a class="pp-a" data-pop="privacy">Privacy Policy</a> | <a class="pp-a" data-pop="terms">Terms of Use</a> | <a class="pp-a" data-pop="send">Send this page to a friend!</a> | <a class="pp-a" data-pop="webmaster">E-mail the Webmaster</a><br>
      &copy; 2003 PocketPals Co. All Rights Reserved. PocketPals and associated trademarks are owned by PocketPals Co. Best viewed in 800x600 with FlashPlay 6.</div>`;
  const SECTIONS = { main: 'PocketPals.com', arcade: 'Pocket Arcade', club: 'the Friends Club' };
  function shell(active, inner) {
    return `<div class="pp-wrap">${header(active)}${inner}${legal()}</div>`;
  }
  // Pocket Arcade microsite: its own banner, icon-only game buttons, no global nav
  function arcadeShell(active, inner) {
    return `<div class="pp-wrap"><div class="pp-head pp-ahead">
        <div class="pp-alogo" data-go="/games" data-status="Pocket Arcade - Main Lobby">${ic('star', 22)}<b>POCKET</b><i>ARCADE</i>${ic('star', 22)}</div>
        <nav class="pp-anav">${Object.entries(GAMES).map(([k, G]) => `<button class="pp-aicon ${active === k ? 'on' : ''}" data-go="/games/${k}" data-status="Play ${G.title}!" aria-label="${G.title}">${gameArt[k]}</button>`).join('')}
          <a class="pp-back" data-go="/" data-status="Go back to PocketPals.com">&laquo; Back to Main Page</a></nav>
      </div>${inner}${legal()}</div>`;
  }
  // Friends Club microsite
  function clubShell(inner, ctx) {
    const who = ctx.store.get('member', '');
    return `<div class="pp-wrap"><div class="pp-head pp-chead">
        <div class="pp-clogo" data-go="/pals" data-status="Friends Club - Members Area">${ic('butterfly', 30)}<b>Friends Club</b>${ic('flower', 20)}</div>
        <div class="pp-cwho">${who ? `Welcome back, <b>${esc(who)}</b>! &#9829;` : 'Guest Pass'} <span class="pp-online">${3 + (new Date().getMinutes() % 9)} members online</span></div>
        <a class="pp-back" data-go="/" data-status="Go back to Pocket Town">&laquo; Back to Pocket Town</a>
      </div>${inner}${legal()}</div>`;
  }
  const POPS = {
    help: ['PocketPals Help', `<b>Need help?</b><ul><li>Click on the <b>heart compact</b> to open Pocket Town.</li><li>Click on a place in town to visit it.</li><li>Games need <b>FlashPlay 6</b>. If a game won't load, click Refresh!</li><li>Your rooms and scores are saved on this computer.</li></ul>Still stuck? Ask a grown-up!`],
    privacy: ['Privacy Policy', `<b>PocketPals.com Privacy Policy</b><br><small>Last updated: March 3, 2003</small><p>PocketPals Co. respects the privacy of the children who visit our site. We do not collect last names, addresses, phone numbers or e-mail addresses from children. Screen names, rooms and high scores are stored only on your own computer ("cookies").</p><p>Parents may contact Customer Service at any time. This policy may change. Please check back often!</p>`],
    terms: ['Terms of Use', `<b>Terms of Use</b><p>By using PocketPals.com you agree to have FUN, be nice to your friends and ask a grown-up before buying anything. All content &copy; 2003 PocketPals Co. All rights reserved. Do not copy our pictures to your own web page without permission (but you CAN link to us!).</p>`],
    send: ['Send This Page to a Friend!', `<p>Tell your BFF about PocketPals!</p><p>Your first name:<br><input class="pp-in" maxlength="12"></p><p>Friend's first name:<br><input class="pp-in" maxlength="12"></p><button class="pp-btn pp-pop-ok">Send! &#9993;</button><p><small>We never save e-mail addresses.</small></p>`],
    webmaster: ['E-mail the Webmaster', `<p>Found a broken link? Have an idea for a new game?</p><p><b>webmaster@pocketpals.com</b></p><p><small>Sorry, we can't answer every e-mail, but we read them all! &#9829;</small></p><button class="pp-btn pp-pop-ok">OK</button>`]
  };
  function popup(ctx, k, extra) {
    const [title, html] = POPS[k] || extra;
    ctx.sfx.pop();
    const w = ctx.window({ title: title + ' - PocketPals.com', html: `<div class="pp-pop-in">${html}</div>`, width: 300, cls: 'site-pocketpals pp-pop' });
    const ok = w.body.querySelector('.pp-pop-ok');
    if (ok) ok.onclick = () => { ctx.sfx.ding(); if (k === 'send') ctx.toast('Your message is on its way! &#9993;'); w.close(); };
    return w;
  }
  // per-page chrome wiring: section look, status-bar labels (mystery-meat nav), pop-up links, Loading... interstitial
  function chrome(page, ctx, sec) {
    page.classList.remove('pp-sec-main', 'pp-sec-arcade', 'pp-sec-club');
    page.classList.add('pp-sec-' + sec);
    ctx.on(page, 'pointerover', e => { const t = e.target.closest('[data-status]'); if (t) ctx.setStatus(t.dataset.status); });
    ctx.on(page, 'pointerdown', e => { const t = e.target.closest('[data-status]'); if (t) ctx.setStatus(t.dataset.status); });
    ctx.on(page, 'pointerout', e => { if (e.target.closest('[data-status]')) ctx.setStatus(''); });
    page.querySelectorAll('[data-pop]').forEach(a => a.onclick = () => popup(ctx, a.dataset.pop));
    const last = sessionStorage.getItem('pp.sec');
    sessionStorage.setItem('pp.sec', sec);
    if (last && last !== sec && sec !== 'main') {
      const il = document.createElement('div'); il.className = 'pp-inter';
      il.innerHTML = `<div><b>Loading ${SECTIONS[sec]}...</b><div class="pp-sbar"><div></div></div><small>Please wait. Tap to skip &raquo;</small></div>`;
      page.querySelector('.pp-wrap').appendChild(il);
      il.onclick = () => il.remove();
      ctx.timeout(() => il.remove(), 1100);
    }
  }
  const burstNew = (t = 'NEW!') => `<span class="pp-burst">${t}</span>`;
  // 88x31 "link to us" badges
  const BADGES = [
    ['PocketPals', 'CLUB', '#ff3399', '#ffff00'], ['GIRLS', 'RULE!', '#9933cc', '#00ffff'],
    ['Best viewed', '800 x 600', '#000080', '#ffffff'], ['Made w/', 'Notepad', '#ffffff', '#ff3399'], ['Pocket', 'WEBRING', '#00cccc', '#ffff00']
  ];
  const badges = () => `<div class="pp-badges">${BADGES.map(([a, b, bg, fg]) => `<span class="pp-88" style="background:${bg};color:${fg}"><i>${a}</i><b>${b}</b></span>`).join('')}</div>`;
  // DOM particle burst (sparkles, hearts...) inside a positioned container, coords in container px
  function burst(box, x, y, n = 14, chars = ['✦', '♥', '★', '✧'], colors = ['#ff6fb5', '#ffe14d', '#7fe8e0', '#c79bff', '#fff']) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('i');
      s.className = 'pp-spark';
      s.textContent = pick(chars);
      const a = Math.random() * Math.PI * 2, d = rnd(30, 90);
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.color = pick(colors);
      s.style.fontSize = rnd(10, 22) + 'px';
      s.style.setProperty('--dx', Math.cos(a) * d + 'px');
      s.style.setProperty('--dy', Math.sin(a) * d - 20 + 'px');
      s.style.animationDelay = rnd(0, .12) + 's';
      box.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  }
  const snapSfx = (ctx) => { ctx.sfx.tone(2200, 0.025, { type: 'square', vol: 0.08 }); ctx.sfx.tone(900, 0.06, { type: 'triangle', vol: 0.15, delay: 0.02 }); };
  const hi = (ctx, k) => ctx.store.get('hi.' + k, 0);
  const setHi = (ctx, k, v, lower) => { if (!(v > 0)) return false; const o = ctx.store.get('hi.' + k, 0); if (!o || (lower ? v < o : v > o)) { ctx.store.set('hi.' + k, v); return true; } return false; };

  /* ---------- The Pals ---------- */
  const PALS = [
    { id: 'pippa', name: 'Pippa Rose', short: 'Pippa', color: 'Bubblegum Pink', hex: '#ff6fb5', hobby: 'Singing into her hairbrush', pet: 'Duchess the bunny 🐰', bday: 'April 14', star: '♈', quote: 'Every day is a sparkle day!', skin: '#ffdcc4', hair: '#f6cf5d', hairDk: '#d9a92f', style: 'pigtails', eye: '#4a7bd1',
      outfit: { top: 0, bottom: 0, shoes: 0, extra: 1 } },
    { id: 'coco', name: 'Coco Tamura', short: 'Coco', color: 'Seafoam Teal', hex: '#36c9bd', hobby: 'Swimming & shell collecting', pet: 'Bubbles the goldfish 🐠', bday: 'July 2', star: '♋', quote: 'Last one in the pool is a soggy noodle!', skin: '#f7d6b5', hair: '#2b1d1a', hairDk: '#140c0a', style: 'bob', eye: '#2b1d1a',
      outfit: { top: 3, bottom: 2, shoes: 2, extra: 3 } },
    { id: 'mimi', name: 'Mimi Delgado', short: 'Mimi', color: 'Lilac Dream', hex: '#b48cff', hobby: 'Painting & sticker swapping', pet: 'Pancake the kitty 🐱', bday: 'November 22', star: '♐', quote: 'Art is just glitter with a plan.', skin: '#e0a882', hair: '#6e3b1e', hairDk: '#4a2510', style: 'long', eye: '#5a3418',
      outfit: { top: 1, bottom: 3, shoes: 1, extra: 4 } },
    { id: 'sunny', name: 'Sunny Okafor', short: 'Sunny', color: 'Lemon Yellow', hex: '#ffd23f', hobby: 'Roller skating & baking cookies', pet: 'Biscuit the puppy 🐶', bday: 'February 9', star: '♒', quote: 'Skate fast, bake faster!', skin: '#8f5a3a', hair: '#2a1a12', hairDk: '#120a06', style: 'puffs', eye: '#2a1a12',
      outfit: { top: 2, bottom: 1, shoes: 3, extra: 2 } }
  ];
  const WARD = {
    top: [
      { s: 'tee', c: '#ff7fbf', n: 'Pink Tee' }, { s: 'ruffle', c: '#b993ff', n: 'Ruffle Top' }, { s: 'jacket', c: '#ffd23f', n: 'Sunny Jacket' },
      { s: 'tube', c: '#3fd0c4', n: 'Heart Tube' }, { s: 'tee', c: '#ffffff', n: 'Snow Tee' }, { s: 'jacket', c: '#7ab8ff', n: 'Denim Jacket' }],
    bottom: [
      { s: 'skirt', c: '#7fe0ff', n: 'Sky Skirt' }, { s: 'pants', c: '#5c86e0', n: 'Flare Jeans' }, { s: 'shorts', c: '#ff9ccd', n: 'Pink Shorts' },
      { s: 'tutu', c: '#ffc4ec', n: 'Tutu' }, { s: 'skirt', c: '#ffe36b', n: 'Lemon Skirt' }, { s: 'pants', c: '#c79bff', n: 'Lilac Pants' }],
    shoes: [
      { s: 'sneaks', c: '#ffffff', n: 'Sneakers' }, { s: 'boots', c: '#ff5fa8', n: 'Go-Go Boots' }, { s: 'sandals', c: '#ffd23f', n: 'Jellies' }, { s: 'skates', c: '#7fe0ff', n: 'Roller Skates' }, { s: 'boots', c: '#9b6bff', n: 'Purple Boots' }],
    extra: [
      { s: 'none', c: '', n: 'Nothing' }, { s: 'bow', c: '#ff4f9a', n: 'Big Bow' }, { s: 'cap', c: '#ffd23f', n: 'Ball Cap' },
      { s: 'sunhat', c: '#fff1b8', n: 'Sun Hat' }, { s: 'tiara', c: '#cfe9ff', n: 'Tiara' }, { s: 'phones', c: '#9b6bff', n: 'Headphones' }]
  };
  const shade = (hex, amt) => {
    let h = hex.replace('#', ''); if (h.length === 3) h = h.split('').map(x => x + x).join('');
    const n = parseInt(h, 16); const f = v => clamp(Math.round(v + amt * 255), 0, 255);
    return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  };

  // Figurine SVG (viewBox 0 0 120 220). o = outfit indexes. head:true for portrait crop.
  function figure(p, o, opts = {}) {
    const id = 'pg' + (++uid);
    const top = WARD.top[o.top] || WARD.top[0], bot = WARD.bottom[o.bottom] || WARD.bottom[0], sh = WARD.shoes[o.shoes] || WARD.shoes[0], ex = WARD.extra[o.extra] || WARD.extra[0];
    const sk = p.skin, skd = shade(sk, -.12);
    const rub = (c) => `fill="${c}" stroke="${shade(c, -.25)}" stroke-width="2.2" stroke-linejoin="round"`;
    // hair back
    let hairBack = '', hairFront = '';
    const hc = p.hair, hd = p.hairDk;
    if (p.style === 'pigtails') {
      hairBack = `<ellipse cx="60" cy="48" rx="33" ry="32" fill="${hc}"/><ellipse cx="22" cy="66" rx="11" ry="18" fill="${hc}" stroke="${hd}" stroke-width="2"/><ellipse cx="98" cy="66" rx="11" ry="18" fill="${hc}" stroke="${hd}" stroke-width="2"/><circle cx="28" cy="48" r="5" fill="#ff5fa8"/><circle cx="92" cy="48" r="5" fill="#ff5fa8"/>`;
      hairFront = `<path d="M30 44 C32 18 88 18 90 44 C80 34 70 30 60 36 C50 30 40 34 30 44Z" fill="${hc}" stroke="${hd}" stroke-width="2"/>`;
    } else if (p.style === 'bob') {
      hairBack = `<path d="M24 54 C20 16 100 16 96 54 L98 78 C90 82 84 80 84 74 L36 74 C36 80 30 82 22 78Z" fill="${hc}"/>`;
      hairFront = `<path d="M28 50 C28 20 92 20 92 50 L88 40 C76 38 66 34 58 30 C54 38 40 42 28 50Z" fill="${hc}" stroke="${hd}" stroke-width="2"/>`;
    } else if (p.style === 'long') {
      hairBack = `<path d="M24 50 C18 10 102 10 96 50 C100 80 104 100 94 118 C86 110 80 100 80 90 L40 90 C40 100 34 110 26 118 C16 100 20 80 24 50Z" fill="${hc}" stroke="${hd}" stroke-width="2"/>`;
      hairFront = `<path d="M28 48 C30 16 90 16 92 48 C84 36 72 30 62 30 C58 40 44 44 28 48Z" fill="${hc}" stroke="${hd}" stroke-width="2"/>`;
    } else { // puffs
      hairBack = `<circle cx="30" cy="26" r="16" fill="${hc}" stroke="${hd}" stroke-width="2"/><circle cx="90" cy="26" r="16" fill="${hc}" stroke="${hd}" stroke-width="2"/><ellipse cx="60" cy="48" rx="32" ry="31" fill="${hc}"/>`;
      hairFront = `<path d="M30 46 C30 20 90 20 90 46 C82 38 72 34 60 34 C48 34 38 38 30 46Z" fill="${hc}" stroke="${hd}" stroke-width="2"/><rect x="38" y="24" width="44" height="5" rx="2.5" fill="${p.hex}"/>`;
    }
    const face = `<circle cx="60" cy="52" r="27" fill="${sk}" stroke="${skd}" stroke-width="1.5"/>
      <ellipse cx="49" cy="55" rx="5" ry="6.5" fill="${p.eye}"/><ellipse cx="71" cy="55" rx="5" ry="6.5" fill="${p.eye}"/>
      <circle cx="47.5" cy="52.5" r="2" fill="#fff"/><circle cx="69.5" cy="52.5" r="2" fill="#fff"/>
      <ellipse cx="42" cy="64" rx="5" ry="3" fill="#ff8fb0" opacity=".55"/><ellipse cx="78" cy="64" rx="5" ry="3" fill="#ff8fb0" opacity=".55"/>
      <path d="M53 66 Q60 72 67 66" stroke="#b5405f" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
    // extras (hats etc.)
    let extra = '';
    if (ex.s === 'bow') extra = `<g class="pp-part"><path d="M60 24 L40 12 L40 34Z M60 24 L80 12 L80 34Z" ${rub(ex.c)}/><circle cx="60" cy="24" r="6" ${rub(ex.c)}/></g>`;
    else if (ex.s === 'cap') extra = `<g class="pp-part"><path d="M30 38 C30 12 90 12 90 38Z" ${rub(ex.c)}/><path d="M60 36 L104 36 C104 42 92 44 60 42Z" ${rub(shade(ex.c, -.08))}/><circle cx="60" cy="16" r="3" fill="${shade(ex.c, -.3)}"/></g>`;
    else if (ex.s === 'sunhat') extra = `<g class="pp-part"><ellipse cx="60" cy="34" rx="46" ry="10" ${rub(ex.c)}/><path d="M38 33 C38 8 82 8 82 33Z" ${rub(ex.c)}/><rect x="38" y="26" width="44" height="6" fill="#ff6fb5"/><circle cx="80" cy="28" r="5" fill="#ff9ccd" stroke="#e05a9a"/></g>`;
    else if (ex.s === 'tiara') extra = `<g class="pp-part"><path d="M40 30 L44 16 L52 26 L60 10 L68 26 L76 16 L80 30Z" ${rub(ex.c)}/><circle cx="60" cy="20" r="3.5" fill="#ff4f9a"/><circle cx="46" cy="24" r="2.5" fill="#7fe0ff"/><circle cx="74" cy="24" r="2.5" fill="#7fe0ff"/></g>`;
    else if (ex.s === 'phones') extra = `<g class="pp-part"><path d="M30 52 C28 14 92 14 90 52" fill="none" stroke="${shade(ex.c, -.2)}" stroke-width="5"/><rect x="22" y="44" width="14" height="22" rx="6" ${rub(ex.c)}/><rect x="84" y="44" width="14" height="22" rx="6" ${rub(ex.c)}/></g>`;
    // top
    const tc = top.c;
    let topSvg = '';
    const arms = (long) => long
      ? `<path d="M38 88 C28 96 24 118 26 134" stroke="${shade(tc, -.25)}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M38 88 C28 96 24 118 26 134" stroke="${tc}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M82 88 C92 96 96 118 94 134" stroke="${shade(tc, -.25)}" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M82 88 C92 96 96 118 94 134" stroke="${tc}" stroke-width="9" stroke-linecap="round" fill="none"/>`
      : '';
    const skinArms = `<path d="M38 88 C28 96 24 118 26 134" stroke="${skd}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M38 88 C28 96 24 118 26 134" stroke="${sk}" stroke-width="7" stroke-linecap="round" fill="none"/><path d="M82 88 C92 96 96 118 94 134" stroke="${skd}" stroke-width="10" stroke-linecap="round" fill="none"/><path d="M82 88 C92 96 96 118 94 134" stroke="${sk}" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="26" cy="136" r="5" fill="${sk}" stroke="${skd}"/><circle cx="94" cy="136" r="5" fill="${sk}" stroke="${skd}"/>`;
    if (top.s === 'tee') topSvg = `<path d="M40 84 L30 96 L38 104 L42 100 L42 128 L78 128 L78 100 L82 104 L90 96 L80 84 C72 80 48 80 40 84Z" ${rub(tc)}/><path d="M54 84 Q60 90 66 84" stroke="${shade(tc, -.25)}" stroke-width="2" fill="none"/>`;
    else if (top.s === 'ruffle') topSvg = `<path d="M42 84 L42 122 L78 122 L78 84 C70 80 50 80 42 84Z" ${rub(tc)}/><path d="M40 122 q5 8 10 0 q5 8 10 0 q5 8 10 0 q5 8 10 0" ${rub(shade(tc, .08))}/><circle cx="60" cy="96" r="4" fill="#fff" opacity=".8"/>`;
    else if (top.s === 'jacket') topSvg = arms(true) + `<path d="M40 84 L42 128 L78 128 L80 84 C70 80 50 80 40 84Z" ${rub(tc)}/><path d="M60 86 L60 128" stroke="${shade(tc, -.3)}" stroke-width="2"/><path d="M48 82 L56 96 L60 86 L64 96 L72 82" ${rub(shade(tc, .1))}/>`;
    else topSvg = `<path d="M42 92 L42 126 L78 126 L78 92 C70 88 50 88 42 92Z" ${rub(tc)}/><path d="M60 116 C52 108 50 100 56 99 C59 99 60 102 60 103 C60 102 61 99 64 99 C70 100 68 108 60 116Z" fill="#fff" opacity=".85"/>`;
    // bottoms
    const bc = bot.c;
    let legs = '', botSvg = '';
    const legSkin = `<rect x="47" y="140" width="10" height="46" rx="5" fill="${sk}" stroke="${skd}"/><rect x="63" y="140" width="10" height="46" rx="5" fill="${sk}" stroke="${skd}"/>`;
    if (bot.s === 'skirt') { legs = legSkin; botSvg = `<path d="M42 124 L78 124 L90 156 C76 162 44 162 30 156Z" ${rub(bc)}/><path d="M48 130 L42 156 M60 130 L60 160 M72 130 L78 156" stroke="${shade(bc, -.15)}" stroke-width="1.5"/>`; }
    else if (bot.s === 'tutu') { legs = legSkin; botSvg = `<path d="M40 124 L80 124 C96 132 100 146 92 150 C84 156 76 148 70 154 C64 158 56 158 50 154 C44 148 36 156 28 150 C20 146 24 132 40 124Z" ${rub(bc)}/><path d="M36 134 C50 142 70 142 84 134" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>`; }
    else if (bot.s === 'shorts') { legs = legSkin; botSvg = `<path d="M42 124 L78 124 L80 152 L62 152 L60 138 L58 152 L40 152Z" ${rub(bc)}/>`; }
    else { botSvg = `<path d="M42 124 L78 124 L80 186 L64 186 L60 140 L56 186 L40 186Z" ${rub(bc)}/><path d="M60 128 L60 140" stroke="${shade(bc, -.3)}" stroke-width="2"/>`; }
    // shoes
    const scc = sh.c;
    let shoes = '';
    if (sh.s === 'sneaks') shoes = `<path d="M40 182 L56 182 L58 194 L34 194 C32 188 36 184 40 182Z" ${rub(scc)}/><path d="M64 182 L80 182 C84 184 88 188 86 194 L62 194Z" ${rub(scc)}/><path d="M34 194 L58 194 M62 194 L86 194" stroke="#ff5fa8" stroke-width="3"/>`;
    else if (sh.s === 'boots') shoes = `<path d="M44 166 L58 166 L58 194 L36 194 C34 188 38 184 44 182Z" ${rub(scc)}/><path d="M62 166 L76 166 L76 182 C82 184 86 188 84 194 L62 194Z" ${rub(scc)}/>`;
    else if (sh.s === 'sandals') shoes = `<path d="M40 184 L58 184 L58 194 L36 194 C34 190 36 186 40 184Z" ${rub(scc)} opacity=".85"/><path d="M62 184 L80 184 C84 186 86 190 84 194 L62 194Z" ${rub(scc)} opacity=".85"/><path d="M44 184 L50 192 M54 184 L48 192 M66 184 L72 192 M76 184 L70 192" stroke="#fff" stroke-width="1.6"/>`;
    else shoes = `<path d="M38 180 L58 180 L58 192 L34 192 C32 186 34 182 38 180Z" ${rub(scc)}/><path d="M62 180 L82 180 C86 182 88 186 86 192 L62 192Z" ${rub(scc)}/><circle cx="40" cy="198" r="4" fill="#ff5fa8"/><circle cx="54" cy="198" r="4" fill="#ff5fa8"/><circle cx="66" cy="198" r="4" fill="#ff5fa8"/><circle cx="80" cy="198" r="4" fill="#ff5fa8"/>`;
    const gloss = `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>`;
    const vb = opts.head ? '14 2 92 92' : '0 0 120 220';
    return `<svg class="pp-fig" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg"><defs>${gloss}</defs>
      ${opts.head ? '' : `<ellipse cx="60" cy="204" rx="38" ry="8" fill="rgba(80,40,120,.18)"/>`}
      ${hairBack}
      ${opts.head ? '' : `${top.s === 'jacket' ? '' : skinArms}<g class="pp-part pp-p-bottom">${legs}${botSvg}</g><g class="pp-part pp-p-shoes">${shoes}</g><g class="pp-part pp-p-top">${topSvg}</g>`}
      <rect x="54" y="74" width="12" height="10" fill="${sk}"/>
      ${opts.head ? `<path d="M34 96 C36 80 84 80 86 96Z" ${rub(tc)}/>` : ''}
      ${face}${hairFront}<g class="pp-p-extra">${extra}</g>
      ${opts.head ? '' : `<rect x="20" y="10" width="80" height="190" fill="url(#${id})" opacity=".0"/>`}
    </svg>`;
  }
  const palOutfit = (ctx, p) => Object.assign({}, p.outfit, ctx.store.get('outfit.' + p.id, {}));

  /* ---------- Shape SVGs for compacts ---------- */
  const HEART = 'M150 240 C 60 180, 6 130, 10 72 C 14 22, 70 2, 108 20 C 128 30, 142 44, 150 60 C 158 44, 172 30, 192 20 C 230 2, 286 22, 290 72 C 294 130, 240 180, 150 240 Z';
  function starPath(cx, cy, r1, r2, n = 5) {
    let d = '';
    for (let i = 0; i < n * 2; i++) { const r = i % 2 ? r2 : r1; const a = -Math.PI / 2 + i * Math.PI / n; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1) + ' '; }
    return d + 'Z';
  }
  function shellSvg(fill, stroke) {
    return `<path d="M50 90 L14 46 C10 20 30 6 50 6 C70 6 90 20 86 46Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M50 88 L30 14 M50 88 L42 8 M50 88 L58 8 M50 88 L70 14 M50 88 L20 30 M50 88 L80 30" stroke="${stroke}" stroke-width="3" opacity=".55"/>
      <path d="M40 90 L60 90 L56 98 L44 98Z" fill="${stroke}"/>`;
  }
  function emblem(shape, fill, stroke) {
    if (shape === 'heart') return `<svg viewBox="0 0 300 250"><path d="${HEART}" fill="${fill}" stroke="${stroke}" stroke-width="10"/></svg>`;
    if (shape === 'star') return `<svg viewBox="0 0 100 100"><path d="${starPath(50, 54, 48, 22)}" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/></svg>`;
    return `<svg viewBox="0 0 100 100">${shellSvg(fill, stroke)}</svg>`;
  }

  /* ============================================================
     HOME: the heart compact that opens into Pocket Town
     ============================================================ */
  const PLACES = [
    { k: 'party', name: 'Party House', go: '/room', x: 78, y: 80, svg: `<path d="M6 26 L30 6 L54 26Z" fill="#ff6fb5" stroke="#c43d84" stroke-width="2"/><rect x="10" y="24" width="40" height="24" rx="3" fill="#fff4fb" stroke="#e58ab9" stroke-width="2"/><rect x="25" y="33" width="10" height="15" rx="4" fill="#b48cff"/><path d="M18 31 c-3 -3 -6 1 0 5 c6 -4 3 -8 0 -5Z" fill="#ff4f9a"/><path d="M42 31 c-3 -3 -6 1 0 5 c6 -4 3 -8 0 -5Z" fill="#ff4f9a"/><circle cx="12" cy="10" r="4" fill="#ffe14d"/><path d="M12 14 L12 24" stroke="#999"/><circle cx="48" cy="8" r="4" fill="#7fe0ff"/><path d="M48 12 L48 22" stroke="#999"/>` },
    { k: 'mall', name: 'Mall', go: '/games/mall', x: 222, y: 80, svg: `<rect x="4" y="16" width="52" height="32" rx="3" fill="#e9ddff" stroke="#9b7ad8" stroke-width="2"/><path d="M4 16 L10 8 L50 8 L56 16Z" fill="#b48cff" stroke="#8a62d0" stroke-width="2"/><path d="M6 18 h48 v6 h-48z" fill="#ff9ccd"/><path d="M6 18 h8 v6 h-8z M22 18 h8 v6 h-8z M38 18 h8 v6 h-8z" fill="#fff"/><rect x="10" y="30" width="12" height="14" fill="#9fe6ff"/><rect x="38" y="30" width="12" height="14" fill="#9fe6ff"/><rect x="25" y="32" width="10" height="16" fill="#8a62d0"/><text x="30" y="15" font-size="7" font-family="Verdana" font-weight="700" text-anchor="middle" fill="#fff">MALL</text>` },
    { k: 'pool', name: 'Pool', go: '/games/pool', x: 90, y: 150, svg: `<rect x="4" y="12" width="52" height="34" rx="12" fill="#fff" stroke="#9adbd6" stroke-width="3"/><rect x="9" y="17" width="42" height="24" rx="9" fill="#5fd8e8"/><path d="M12 27 q5 -4 10 0 t10 0 t10 0 t8 0" stroke="#fff" stroke-width="2" fill="none"/><circle cx="20" cy="33" r="6" fill="none" stroke="#ff6fb5" stroke-width="4"/><circle cx="40" cy="22" r="4" fill="#ffe14d"/><path d="M50 6 L50 14" stroke="#8a5a2b" stroke-width="2"/><path d="M50 6 c-6 -2 -10 2 -12 4 M50 6 c6 -2 10 2 12 4" stroke="#4cc46b" stroke-width="3" fill="none"/>` },
    { k: 'icecream', name: 'Ice Cream', go: '/games/sundae', x: 210, y: 150, svg: `<rect x="8" y="22" width="44" height="26" rx="3" fill="#fff8d6" stroke="#e6c25a" stroke-width="2"/><path d="M6 22 h48 l-4 -8 h-40z" fill="#7fe0d8" stroke="#3fb5aa" stroke-width="2"/><path d="M10 14 h6 l-2 8 h-6z M22 14 h6 l-1 8 h-6z M34 14 h6 l1 8 h-6z M46 14 h4 l2 8 h-6z" fill="#fff"/><path d="M30 0 L24 10 L36 10Z" fill="#e9a956" transform="translate(0 0)"/><circle cx="30" cy="-1" r="6" fill="#ff9ccd"/><rect x="14" y="30" width="12" height="18" fill="#ffb3d9"/><rect x="32" y="28" width="14" height="10" fill="#bff3ff"/>` },
    { k: 'pals', name: 'Friends', go: '/pals', x: 150, y: 198, svg: `<rect x="10" y="20" width="40" height="28" rx="4" fill="#fff1b8" stroke="#e0b83a" stroke-width="2"/><path d="M6 22 L30 4 L54 22Z" fill="#ffd23f" stroke="#d9a92f" stroke-width="2"/><path d="${'M30 9 l2 4 4 .5 -3 3 1 4 -4 -2 -4 2 1 -4 -3 -3 4 -.5z'}" fill="#ff6fb5"/><rect x="25" y="32" width="10" height="16" rx="5" fill="#36c9bd"/><circle cx="17" cy="32" r="4" fill="#9fe6ff" stroke="#fff"/><circle cx="43" cy="32" r="4" fill="#9fe6ff" stroke="#fff"/>` },
    { k: 'beads', name: 'Bead Booth', go: '/bracelet', x: 150, y: 116, svg: `<path d="M10 22 h40 l-4 -10 h-32z" fill="#ff9ccd" stroke="#e05a9a" stroke-width="2"/><rect x="12" y="22" width="36" height="22" rx="3" fill="#fff" stroke="#e58ab9" stroke-width="2"/><circle cx="20" cy="33" r="4" fill="#ff6fb5"/><circle cx="30" cy="35" r="4" fill="#36c9bd"/><circle cx="40" cy="33" r="4" fill="#ffd23f"/><path d="M16 30 Q30 42 44 30" stroke="#b48cff" stroke-width="1.5" fill="none"/>` }
  ];
  function townMap() {
    const roads = 'M78 92 C110 100 120 110 150 120 C180 110 190 100 222 92 M150 120 L150 196 M90 160 C120 150 130 135 150 128 M210 160 C180 150 170 135 150 128';
    const trees = [[40, 120], [258, 116], [118, 54], [182, 54], [116, 210], [186, 210], [60, 140], [244, 140]];
    return `<svg class="pp-map" viewBox="0 0 300 250">
      <defs><clipPath id="ppHeartClip"><path d="${HEART}" transform="translate(150 125) scale(.88) translate(-150 -125)"/></clipPath>
      <pattern id="ppGrass" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#99ee66"/><path d="M2 4 l1 -2 1 2 M8 10 l1 -2 1 2" stroke="#55bb33" stroke-width="1" fill="none"/></pattern></defs>
      <path d="${HEART}" fill="url(#ppGrass)" stroke="#000" stroke-width="2" transform="translate(150 125) scale(.88) translate(-150 -125)"/>
      <g clip-path="url(#ppHeartClip)">
        <path d="M170 0 C150 40 260 60 300 40 L300 0Z" fill="#66ccff"/>
        <path d="${roads}" stroke="#000" stroke-width="15" fill="none" stroke-linecap="round"/><path d="${roads}" stroke="#ffeecc" stroke-width="12" fill="none" stroke-linecap="round"/>
        <path d="${roads}" stroke="#f0d79a" stroke-width="1.5" stroke-dasharray="4 5" fill="none"/>
        ${trees.map(([x, y]) => `<g><rect x="${x - 1.5}" y="${y}" width="3" height="8" fill="#a0723f"/><circle cx="${x}" cy="${y - 2}" r="7" fill="#33aa33" stroke="#000" stroke-width="1.5"/><rect x="${x - 4}" y="${y - 6}" width="3" height="3" fill="#99ff99"/></g>`).join('')}
        ${[[30, 96], [270, 96], [150, 230], [100, 186], [200, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#ff9ccd"/><circle cx="${x}" cy="${y}" r="1.2" fill="#ffe14d"/>`).join('')}
      </g>
    </svg>`;
  }
  // Flash intro / splash: once per browser session
  function intro(page, ctx) {
    page.innerHTML = `<div class="pp-intro">
      <div class="pp-intro-movie">
        <div class="pp-intro-logo">${LOGO}</div>
        <div class="pp-intro-heart">${emblem('heart', '#ff66cc', '#cc0099')}</div>
        <div class="pp-intro-tag">Tiny worlds... <b>BIG</b> fun!</div>
        <div class="pp-intro-load"><div class="pp-sbar"><div></div></div><small class="pp-intro-pct">Loading Pocket Town... 0%</small></div>
        <button class="pp-btn pp-enter hidden">Click here to ENTER &raquo;</button>
        ${[[60, 60], [700, 80], [120, 260], [660, 250], [400, 40]].map(([x, y], i) => `<span class="pp-intro-tw" style="left:${x}px;top:${y}px;animation-delay:${i * .2}s">${ic('sparkle', 26)}</span>`).join('')}
        <a class="pp-skip">Skip Intro &raquo;&raquo;</a>
      </div>
      <div class="pp-intro-foot">Requires <b>FlashPlay 6</b> or higher. <a class="pp-a pp-getflash">Get it here!</a> &nbsp;|&nbsp; <a class="pp-a" data-go="/sitemap">Low bandwidth version</a><br>&copy; 2003 PocketPals Co. All Rights Reserved.</div>
    </div>`;
    const enter = () => { sessionStorage.setItem('pp.intro', '1'); ctx.sfx.pop(); home(page, ctx); };
    let pct = 0;
    const bar = page.querySelector('.pp-intro-load .pp-sbar div'), lbl = page.querySelector('.pp-intro-pct');
    bar.style.animation = 'none';
    const iv = ctx.interval(() => {
      pct = Math.min(100, pct + 9 + Math.floor(Math.random() * 12));
      bar.style.width = pct + '%'; lbl.textContent = 'Loading Pocket Town... ' + pct + '%';
      if (pct >= 100) { clearInterval(iv); page.querySelector('.pp-intro-load').classList.add('hidden'); page.querySelector('.pp-enter').classList.remove('hidden'); }
    }, 160);
    page.querySelector('.pp-enter').onclick = enter;
    page.querySelector('.pp-skip').onclick = enter;
    page.querySelector('.pp-getflash').onclick = () => ctx.alert('Good news! You already have FlashPlay 6 installed. Enjoy PocketPals!');
    ctx.setStatus('Loading http://www.pocketpals.com/intro.swf ...');
  }
  function home(page, ctx) {
    if (sessionStorage.getItem('pp.intro') !== '1') { intro(page, ctx); return; }
    const opened = sessionStorage.getItem('pp.townOpen') === '1';
    const pal = PALS[new Date().getDate() % PALS.length];
    const news = [
      ['NEW!', 'Sundae Stack is open at the Ice Cream Shop! Can you fill 3 orders?'],
      ['HOT!', 'Decorate a Pocket Room and snap it shut to keep it forever.'],
      ['', 'Make a friendship bracelet and send it to your BFF!'],
      ['', 'Mall Dash: watch out for runaway shopping carts!']
    ];
    page.innerHTML = shell('/', `
      <div class="pp-hero ${opened ? 'open' : ''}">
        <div class="pp-side pp-side-l">
          <div class="pp-bubble">Hiii! I'm <b>${pal.short}</b>! Tap the <b>heart compact</b> to open <u>Pocket Town</u>!</div>
          <div class="pp-side-head">${figure(pal, pal.outfit, { head: true })}</div>
        </div>
        <div class="pp-compact">
          <div class="pp-base">
            <svg class="pp-base-shape" viewBox="0 0 300 250"><path d="${HEART}" fill="#33cccc" stroke="#000" stroke-width="5"/></svg>
            ${townMap()}
            <div class="pp-places">${PLACES.map((p, i) => `<button class="pp-place pp-pl-${p.k}" data-k="${p.k}" data-status="Visit the ${p.name}!" style="left:${p.x}px;top:${p.y}px;--d:${.25 + i * .09}s"><svg viewBox="0 -8 60 58">${p.svg}</svg><span>${p.name}</span></button>`).join('')}</div>
            <div class="pp-town-sign">Pocket Town</div>
          </div>
          <div class="pp-lid">
            <div class="pp-lid-front">
              <svg viewBox="0 0 300 250">
                <path d="${HEART}" fill="#ff66cc" stroke="#cc0099" stroke-width="6"/>
                <path d="${HEART}" fill="none" stroke="#ffccee" stroke-width="3" transform="translate(150 125) scale(.9) translate(-150 -125)" stroke-dasharray="3 6"/>
                <path d="M44 70 C48 46 74 28 104 30" stroke="#fff" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="36" cy="90" r="5" fill="#fff"/>
                <g class="pp-gem"><path d="M150 152 L126 128 L137 111 L163 111 L174 128Z" fill="#66ffff" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M126 128 L174 128 M137 111 L150 128 L163 111 M150 128 L150 152" stroke="#009999" stroke-width="1.5"/><path d="M139 116 L146 116 L141 124Z" fill="#fff"/></g>
                <text x="150" y="94" text-anchor="middle" font-family="Pacifico" font-size="28" fill="#fff" stroke="#000" stroke-width="6" stroke-linejoin="round" paint-order="stroke">PocketPals</text>
              </svg>
              <div class="pp-tapme">&#9733; Tap to open! &#9733;</div>
              <div class="pp-clasp"></div>
            </div>
            <div class="pp-lid-back">
              <svg viewBox="0 0 300 250">
                <path d="${HEART}" fill="#ff99cc" stroke="#000" stroke-width="5"/>
                <path d="${HEART}" fill="#ccf0ff" stroke="#000" stroke-width="2" transform="translate(150 125) scale(.84) translate(-150 -125)"/>
                <path d="M62 52 L104 30 L110 36 L68 58Z M58 76 L126 40 L130 46 L62 82Z" fill="#fff"/></svg>
              <div class="pp-mirror-txt">Welcome to<br><b>Pocket Town!</b><small>Where tiny is TERRIFIC</small></div>
              <button class="pp-btn pp-mirror-btn" data-go="/room">${ic('room', 16)} Decorate a Room</button>
            </div>
          </div>
        </div>
        <div class="pp-side pp-side-r">
          <div class="pp-box pp-new"><h3>${ic('star', 14)} What's New?</h3><div class="pp-boxin">${news.slice(0, 3).map(n => `<p>${n[0] ? `<em>${n[0]}</em> ` : '&raquo; '}${n[1]}</p>`).join('')}</div></div>
        </div>
        <button class="pp-btn pp-shut-btn">Snap<br>Shut!</button>
        <div class="pp-mapnote">${ic('sparkle', 14)} Click on a place in Pocket Town to visit it!</div>
        <div class="pp-fx"></div>
      </div>
      <div class="pp-friends pp-box pp-box-aqua">
        <h3>${ic('butterfly', 16)} Meet the Friends! ${burstNew()}</h3>
        <div class="pp-fstrip">${PALS.map(p => `<a class="pp-fcirc" data-go="/pals?pal=${p.id}" data-status="Meet ${p.name}!" style="--c:${p.hex}"><span>${figure(p, p.outfit, { head: true })}</span><b>${p.short}</b></a>`).join('')}
          <div class="pp-fblurb">Pippa, Coco, Mimi and Sunny are best friends who live in <b>Pocket Town</b>! <b>Click on a friend to learn more!</b> <a class="pp-a" data-go="/pals">Join the Friends Club &raquo;</a><br><a class="pp-a" data-go="/guestbook">Sign our Guestbook!</a> | <a class="pp-a" data-go="/contest">Bracelet Contest</a></div></div>
      </div>
      <div class="pp-below">
        <div class="pp-box pp-box-pink">
          <h3>${ic('mail', 14)} Pocket Post</h3>
          <div class="pp-boxin pp-scroll">${news.map(n => `<p>${n[0] ? `<em>${n[0]}</em> ` : '&hearts; '}${n[1]}</p>`).join('')}
          <p class="pp-signup"><b>Sign up for our newsletter!</b><br><span class="pp-fakein">your e-mail</span> <a class="pp-a pp-join">Join!</a></p></div>
        </div>
        <div class="pp-box pp-box-teal pp-potw">
          <h3>${ic('flower', 14)} Friend of the Week</h3>
          <div class="pp-boxin pp-potw-in"><div class="pp-potw-fig">${figure(pal, palOutfit(ctx, pal))}</div>
          <div><b class="pp-potw-name" style="color:${pal.hex}">${pal.name}</b><p>"${pal.quote}"</p><p><small>Fave color: ${pal.color}<br>Pet: ${pal.pet}</small></p><button class="pp-btn" data-go="/pals">Meet the Friends!</button></div></div>
        </div>
        <div class="pp-box pp-box-lilac">
          <h3>${ic('trophy', 14)} My Top Scores</h3>
          <div class="pp-boxin"><table class="pp-scores">
            <tr><th>Game</th><th>Best</th></tr>
            <tr><td><a class="pp-a" data-go="/games/mall">Mall Dash</a></td><td>${hi(ctx, 'mall') || '--'}</td></tr>
            <tr><td><a class="pp-a" data-go="/games/pool">Pool Puzzle 3x3</a></td><td>${hi(ctx, 'pool3') ? hi(ctx, 'pool3') + ' moves' : '--'}</td></tr>
            <tr><td><a class="pp-a" data-go="/games/pool">Pool Puzzle 4x4</a></td><td>${hi(ctx, 'pool4') ? hi(ctx, 'pool4') + ' moves' : '--'}</td></tr>
            <tr><td><a class="pp-a" data-go="/games/sundae">Sundae Stack</a></td><td>${hi(ctx, 'sundae') || '--'}</td></tr>
          </table>
          <button class="pp-btn green" data-go="/games">Play Games &#9658;</button></div>
        </div>
      </div>
      <div class="pp-foot">
        <marquee scrollamount="4">&hearts; Pocket Town is OPEN! &hearts; Collect all 8 PocketPals stickers! &hearts; Tell your BFFs about PocketPals.com &hearts; Snap it! Pack it! Take it everywhere! &hearts;</marquee>
        <div class="pp-foot-row"><span class="pp-ctr">You are visitor #<br>${ctx.counter(27154)}</span>${badges()}<span class="pp-uc" data-go="/contest"><span>&#9888; Bracelet Contest page<br><b>UNDER CONSTRUCTION</b></span></span></div>
      </div>`);

    const hero = page.querySelector('.pp-hero');
    const fx = page.querySelector('.pp-fx');
    const lid = page.querySelector('.pp-lid');
    let busy = false;
    const open = () => {
      if (busy || hero.classList.contains('open')) return;
      busy = true;
      ctx.sfx.unlock && ctx.sfx.unlock();
      snapSfx(ctx);
      hero.classList.add('unlatch');
      ctx.timeout(() => {
        hero.classList.remove('unlatch');
        hero.classList.add('open', 'opening');
        ctx.sfx.whoosh();
        ctx.sfx.play('E5 G5 B5 E6:2 D#6 E6:3', { tempo: 520, type: 'sine', vol: 0.13 });
        ctx.timeout(() => { ctx.sfx.sparkle(); burst(fx, 400, 120, 26); }, 450);
        ctx.timeout(() => { burst(fx, 260, 60, 10); burst(fx, 560, 180, 10); busy = false; }, 900);
        sessionStorage.setItem('pp.townOpen', '1');
        ctx.award('town', '💖', 'Opened Pocket Town');
      }, 320);
    };
    lid.addEventListener('click', (e) => { if (!hero.classList.contains('open')) { e.stopPropagation(); open(); } });
    page.querySelector('.pp-side-l').addEventListener('click', open);
    page.querySelector('.pp-shut-btn').onclick = () => {
      if (busy) return;
      hero.classList.remove('open', 'opening');
      sessionStorage.setItem('pp.townOpen', '0');
      ctx.sfx.whoosh(); ctx.timeout(() => snapSfx(ctx), 600);
    };
    page.querySelectorAll('.pp-place').forEach(b => b.onclick = () => {
      const p = PLACES.find(x => x.k === b.dataset.k);
      b.classList.remove('boing'); void b.offsetWidth; b.classList.add('boing');
      ctx.sfx.boing();
      const r = b.getBoundingClientRect(), hr = hero.getBoundingClientRect();
      const sc = hr.width / hero.offsetWidth;
      burst(fx, (r.left + r.width / 2 - hr.left) / sc, (r.top + r.height / 2 - hr.top) / sc, 10);
      ctx.timeout(() => ctx.go(p.go), 420);
    });
    chrome(page, ctx, 'main');
    page.querySelector('.pp-join').onclick = () => { ctx.sfx.ding(); ctx.alert('Thanks for signing up! The PocketPals Post comes out every Friday. (Remember to ask a grown-up first!)'); };
    ctx.sparkles(['#ff3399', '#fff', '#00cccc', '#ffff00', '#9933cc']);
  }

  /* ============================================================
     POCKET ROOM DESIGNER
     ============================================================ */
  // Sticker art, viewBox 0 0 60 60. s = default scale.
  const ITEMS = {
    furniture: [
      { k: 'bed', n: 'Bed', s: 1.7, svg: `<rect x="4" y="18" width="10" height="34" rx="4" fill="#ff9ccd" stroke="#d9649e" stroke-width="2"/><rect x="10" y="30" width="46" height="16" rx="4" fill="#fff" stroke="#cfa6c2" stroke-width="2"/><rect x="24" y="26" width="34" height="20" rx="5" fill="#b48cff" stroke="#8a62d0" stroke-width="2"/><path d="M30 34 c-3 -3 -6 1 0 5 c6 -4 3 -8 0 -5Z M44 34 c-3 -3 -6 1 0 5 c6 -4 3 -8 0 -5Z" fill="#ff6fb5"/><rect x="13" y="24" width="12" height="8" rx="4" fill="#fff" stroke="#cfa6c2" stroke-width="1.5"/><rect x="8" y="46" width="50" height="5" rx="2" fill="#e58ab9"/>` },
      { k: 'dresser', n: 'Dresser', s: 1.2, svg: `<rect x="8" y="16" width="44" height="38" rx="4" fill="#ffe7a3" stroke="#d9a92f" stroke-width="2"/><rect x="12" y="20" width="36" height="9" rx="2" fill="#fff6d6"/><rect x="12" y="32" width="36" height="9" rx="2" fill="#fff6d6"/><rect x="12" y="44" width="36" height="7" rx="2" fill="#fff6d6"/><circle cx="30" cy="24.5" r="1.8" fill="#ff6fb5"/><circle cx="30" cy="36.5" r="1.8" fill="#ff6fb5"/><circle cx="30" cy="47.5" r="1.8" fill="#ff6fb5"/><path d="M22 16 L24 8 L36 8 L38 16" fill="#9fe6ff" stroke="#59b6d6" stroke-width="1.5"/>` },
      { k: 'vanity', n: 'Vanity', s: 1.3, svg: `<ellipse cx="30" cy="18" rx="14" ry="14" fill="#c8f0ff" stroke="#ff9ccd" stroke-width="4"/><path d="M22 12 L28 8" stroke="#fff" stroke-width="2"/><rect x="8" y="32" width="44" height="8" rx="3" fill="#ff9ccd" stroke="#d9649e" stroke-width="2"/><path d="M12 40 L12 56 M48 40 L48 56" stroke="#d9649e" stroke-width="3"/><path d="M8 40 q22 10 44 0" fill="#fff" stroke="#ffc2e4" stroke-width="2"/><circle cx="20" cy="29" r="2.5" fill="#b48cff"/><rect x="36" y="26" width="4" height="6" fill="#36c9bd"/>` },
      { k: 'beanbag', n: 'Beanbag', s: 1.1, svg: `<path d="M10 50 C4 30 18 14 32 14 C46 14 58 30 50 50 C40 56 20 56 10 50Z" fill="#7fe0d8" stroke="#36a99f" stroke-width="2"/><path d="M18 26 C24 20 32 20 36 22" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7" fill="none"/><path d="M16 46 Q30 38 46 46" stroke="#36a99f" stroke-width="2" fill="none"/>` },
      { k: 'sofa', n: 'Loveseat', s: 1.6, svg: `<path d="M8 22 C8 14 52 14 52 22 L52 34 L8 34Z" fill="#ff6fb5" stroke="#c43d84" stroke-width="2"/><rect x="4" y="30" width="10" height="18" rx="4" fill="#ff8fc8" stroke="#c43d84" stroke-width="2"/><rect x="46" y="30" width="10" height="18" rx="4" fill="#ff8fc8" stroke="#c43d84" stroke-width="2"/><rect x="12" y="32" width="36" height="12" rx="3" fill="#ffc2e4" stroke="#c43d84" stroke-width="2"/><path d="M10 48 L10 54 M50 48 L50 54" stroke="#8a5a2b" stroke-width="3"/><path d="M30 26 c-3 -3 -6 1 0 5 c6 -4 3 -8 0 -5Z" fill="#fff"/>` },
      { k: 'chair', n: 'Café Chair', s: 1, svg: `<path d="M18 8 C18 2 42 2 42 8 L40 30 L20 30Z" fill="none" stroke="#c43d84" stroke-width="3"/><path d="M22 10 C26 18 34 18 38 10" stroke="#c43d84" stroke-width="2" fill="none"/><ellipse cx="30" cy="32" rx="14" ry="5" fill="#ff9ccd" stroke="#c43d84" stroke-width="2"/><path d="M20 34 L16 56 M40 34 L44 56 M24 36 L26 56 M36 36 L34 56" stroke="#c43d84" stroke-width="2.5"/>` },
      { k: 'table', n: 'Café Table', s: 1.1, svg: `<ellipse cx="30" cy="22" rx="24" ry="7" fill="#fff" stroke="#bba" stroke-width="2"/><path d="M6 22 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0 q4 6 8 0" fill="#ff9ccd" stroke="#d9649e" stroke-width="1"/><rect x="28" y="28" width="4" height="22" fill="#c43d84"/><ellipse cx="30" cy="52" rx="12" ry="3.5" fill="#c43d84"/><path d="M26 14 L27 20 L33 20 L34 14Z" fill="#7fe0ff"/><circle cx="30" cy="11" r="3" fill="#ff4f9a"/>` },
      { k: 'lamp', n: 'Lava Lamp', s: .9, svg: `<path d="M22 54 L38 54 L34 44 L26 44Z" fill="#9b6bff" stroke="#6b3fd0" stroke-width="2"/><path d="M26 44 L22 16 C22 10 38 10 38 16 L34 44Z" fill="#ffe14d" stroke="#d9a92f" stroke-width="2"/><ellipse cx="29" cy="22" rx="3.5" ry="5" fill="#ff6fb5"/><ellipse cx="32" cy="34" rx="3" ry="4" fill="#ff6fb5"/><circle cx="28" cy="40" r="2" fill="#ff6fb5"/><path d="M24 8 L36 8 L34 12 L26 12Z" fill="#9b6bff"/>` }
    ],
    decor: [
      { k: 'window', n: 'Window', s: 1.4, svg: `<rect x="8" y="8" width="44" height="40" rx="20" fill="#bff1ff" stroke="#fff" stroke-width="5"/><rect x="8" y="8" width="44" height="40" rx="20" fill="none" stroke="#b48cff" stroke-width="2"/><path d="M30 8 L30 48 M8 30 L52 30" stroke="#fff" stroke-width="3"/><circle cx="20" cy="20" r="5" fill="#ffe14d"/><path d="M34 40 q4 -6 8 0 q4 -4 6 2" fill="#fff"/><path d="M4 8 q8 26 0 46" stroke="#ff9ccd" stroke-width="6" fill="none"/><path d="M56 8 q-8 26 0 46" stroke="#ff9ccd" stroke-width="6" fill="none"/>` },
      { k: 'poster', n: 'Heart Poster', s: 1, svg: `<rect x="10" y="8" width="40" height="46" rx="2" fill="#fff" stroke="#b48cff" stroke-width="2" transform="rotate(-4 30 30)"/><path d="M30 42 C14 32 14 18 24 18 C28 18 30 22 30 22 C30 22 32 18 36 18 C46 18 46 32 30 42Z" fill="#ff6fb5"/><circle cx="30" cy="8" r="3" fill="#36c9bd"/><text x="30" y="52" font-size="7" font-family="Comic Neue" text-anchor="middle" fill="#8a62d0" font-weight="700">BFF 4EVA</text>` },
      { k: 'rug', n: 'Shag Rug', s: 1.8, svg: `<ellipse cx="30" cy="34" rx="28" ry="12" fill="#c79bff" stroke="#9b6bff" stroke-width="2" stroke-dasharray="2 2"/><ellipse cx="30" cy="34" rx="18" ry="7" fill="#e4d1ff"/><ellipse cx="30" cy="34" rx="8" ry="3" fill="#ff9ccd"/>` },
      { k: 'plant', n: 'Plant', s: 1, svg: `<path d="M20 40 L40 40 L37 56 L23 56Z" fill="#ff9ccd" stroke="#d9649e" stroke-width="2"/><path d="M30 40 C26 30 16 26 10 28 C14 34 22 36 30 40Z M30 40 C34 28 44 22 50 24 C46 32 38 36 30 40Z M30 40 C28 26 30 14 34 8 C38 18 36 30 30 40Z" fill="#4cc46b" stroke="#2c9e4a" stroke-width="1.5"/>` },
      { k: 'flowers', n: 'Flowers', s: .9, svg: `<path d="M24 38 L36 38 L34 56 L26 56Z" fill="#bff1ff" stroke="#59b6d6" stroke-width="2" opacity=".9"/><path d="M30 38 L22 20 M30 38 L30 14 M30 38 L40 20" stroke="#2c9e4a" stroke-width="2"/>${[[22, 18, '#ff6fb5'], [30, 12, '#ffe14d'], [40, 18, '#b48cff']].map(([x, y, c]) => `<g>${[0, 72, 144, 216, 288].map(a => `<circle cx="${x + Math.cos(a * Math.PI / 180) * 4}" cy="${y + Math.sin(a * Math.PI / 180) * 4}" r="3.2" fill="${c}"/>`).join('')}<circle cx="${x}" cy="${y}" r="2.4" fill="#fff"/></g>`).join('')}` },
      { k: 'clock', n: 'Clock', s: .8, svg: `<circle cx="30" cy="30" r="22" fill="#fff" stroke="#36c9bd" stroke-width="5"/><path d="M30 30 L30 16 M30 30 L40 34" stroke="#c43d84" stroke-width="3" stroke-linecap="round"/>${[0, 90, 180, 270].map(a => `<circle cx="${30 + Math.cos(a * Math.PI / 180) * 16}" cy="${30 + Math.sin(a * Math.PI / 180) * 16}" r="2" fill="#b48cff"/>`).join('')}<circle cx="30" cy="30" r="2.5" fill="#c43d84"/>` },
      { k: 'disco', n: 'Disco Ball', s: .9, svg: `<path d="M30 0 L30 12" stroke="#999" stroke-width="2"/><circle cx="30" cy="32" r="20" fill="#d8e4f0" stroke="#8aa" stroke-width="2"/><path d="M10 32 H50 M14 22 H46 M14 42 H46 M30 12 V52 M20 15 C16 26 16 38 20 49 M40 15 C44 26 44 38 40 49" stroke="#9ab" stroke-width="1.2" fill="none"/><rect x="20" y="20" width="6" height="6" fill="#fff"/><rect x="34" y="34" width="5" height="5" fill="#ff9ccd"/><rect x="36" y="22" width="5" height="5" fill="#9fe6ff"/>` },
      { k: 'photo', n: 'BFF Photo', s: .9, svg: `<rect x="8" y="10" width="44" height="40" rx="6" fill="#ffe14d" stroke="#d9a92f" stroke-width="2"/><rect x="13" y="15" width="34" height="30" rx="3" fill="#bff1ff"/><circle cx="23" cy="28" r="6" fill="#ffdcc4"/><path d="M17 26 C17 18 29 18 29 26" fill="#f6cf5d"/><circle cx="37" cy="28" r="6" fill="#8f5a3a"/><circle cx="37" cy="20" r="4" fill="#2a1a12"/><path d="M14 44 C16 36 30 36 32 44Z" fill="#ff6fb5"/><path d="M28 44 C30 36 44 36 46 44Z" fill="#ffd23f"/>` }
    ],
    treats: [
      { k: 'cupcake', n: 'Cupcake', s: .9, svg: `<path d="M16 32 L44 32 L40 54 L20 54Z" fill="#7fe0d8" stroke="#36a99f" stroke-width="2"/><path d="M22 34 L24 52 M30 34 L30 52 M38 34 L36 52" stroke="#36a99f" stroke-width="1.5"/><path d="M14 32 C10 22 20 14 30 14 C40 14 50 22 46 32Z" fill="#ffc2e4" stroke="#e58ab9" stroke-width="2"/><circle cx="30" cy="10" r="5" fill="#ff3f6f"/><path d="M22 22 L24 24 M34 20 L36 22 M28 26 L30 28" stroke="#ffe14d" stroke-width="2"/>` },
      { k: 'sundae', n: 'Sundae', s: .9, svg: `<path d="M14 30 C14 44 46 44 46 30Z" fill="#bff1ff" stroke="#59b6d6" stroke-width="2" opacity=".9"/><path d="M30 42 L30 52 M22 54 L38 54" stroke="#59b6d6" stroke-width="3"/><circle cx="22" cy="28" r="8" fill="#ffc2e4"/><circle cx="38" cy="28" r="8" fill="#fff6d6"/><circle cx="30" cy="20" r="9" fill="#a0723f"/><circle cx="30" cy="9" r="4" fill="#ff3f6f"/>` },
      { k: 'shake', n: 'Milkshake', s: .9, svg: `<path d="M18 18 L42 18 L38 56 L22 56Z" fill="#ff9ccd" stroke="#d9649e" stroke-width="2"/><path d="M20 26 L40 26" stroke="#fff" stroke-width="3"/><path d="M16 18 C16 8 44 8 44 18Z" fill="#fff"/><path d="M34 12 L44 0" stroke="#36c9bd" stroke-width="3"/><circle cx="26" cy="8" r="4" fill="#ff3f6f"/>` },
      { k: 'donut', n: 'Donut', s: .8, svg: `<circle cx="30" cy="30" r="22" fill="#e9a956" stroke="#b37a35" stroke-width="2"/><path d="M10 28 C10 14 50 14 50 28 C52 36 44 34 40 40 C34 44 28 38 22 42 C16 44 8 38 10 28Z" fill="#ff9ccd"/><circle cx="30" cy="30" r="7" fill="#fff" stroke="#b37a35" stroke-width="2"/>${[[18, 22, '#ffe14d'], [26, 18, '#7fe0ff'], [38, 20, '#b48cff'], [42, 30, '#fff'], [18, 34, '#7fe0ff']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="5" height="2" rx="1" fill="${c}" transform="rotate(${x * 7} ${x} ${y})"/>`).join('')}` },
      { k: 'cake', n: 'Party Cake', s: 1.2, svg: `<rect x="10" y="30" width="40" height="22" rx="3" fill="#fff6d6" stroke="#d9a92f" stroke-width="2"/><path d="M10 34 q5 6 10 0 q5 6 10 0 q5 6 10 0 q5 6 10 0" fill="#ff9ccd" stroke="#e58ab9" stroke-width="1.5"/><rect x="16" y="18" width="28" height="12" rx="2" fill="#c79bff" stroke="#8a62d0" stroke-width="2"/><rect x="29" y="8" width="3" height="10" fill="#7fe0ff"/><path d="M30.5 2 C28 6 28 8 30.5 8 C33 8 33 6 30.5 2Z" fill="#ffb000"/><rect x="6" y="52" width="48" height="4" rx="2" fill="#bff1ff"/>` },
      { k: 'teapot', n: 'Teapot', s: .9, svg: `<ellipse cx="30" cy="36" rx="18" ry="15" fill="#fff" stroke="#36c9bd" stroke-width="2.5"/><path d="M48 32 C56 30 56 42 48 42" stroke="#36c9bd" stroke-width="3" fill="none"/><path d="M12 32 L2 24 L4 22 L14 28" fill="#fff" stroke="#36c9bd" stroke-width="2.5"/><ellipse cx="30" cy="22" rx="10" ry="3" fill="#ff9ccd"/><circle cx="30" cy="17" r="3" fill="#ff6fb5"/><path d="M30 40 c-3 -3 -6 1 0 5 c6 -4 3 -8 0 -5Z" fill="#ff6fb5"/>` },
      { k: 'menu', n: 'Menu Board', s: 1.2, svg: `<rect x="6" y="6" width="48" height="40" rx="4" fill="#3a3550" stroke="#a0723f" stroke-width="4"/><text x="30" y="18" font-size="8" font-family="Pacifico" text-anchor="middle" fill="#ff9ccd">Menu</text><path d="M12 24 H40 M12 31 H34 M12 38 H44" stroke="#fff" stroke-width="2" stroke-dasharray="3 2"/><path d="M20 46 L16 56 M40 46 L44 56" stroke="#a0723f" stroke-width="3"/>` },
      { k: 'cookies', n: 'Cookie Jar', s: .9, svg: `<rect x="14" y="16" width="32" height="38" rx="8" fill="#d8f4ff" stroke="#59b6d6" stroke-width="2" opacity=".95"/><rect x="18" y="10" width="24" height="7" rx="3" fill="#ff9ccd" stroke="#d9649e" stroke-width="2"/><circle cx="24" cy="40" r="6" fill="#e9a956"/><circle cx="36" cy="44" r="6" fill="#e9a956"/><circle cx="30" cy="30" r="6" fill="#e9a956"/><circle cx="23" cy="39" r="1.2" fill="#5a3418"/><circle cx="31" cy="29" r="1.2" fill="#5a3418"/><circle cx="37" cy="45" r="1.2" fill="#5a3418"/>` }
    ],
    fun: [
      { k: 'kitty', n: 'Kitty', s: .9, svg: `<ellipse cx="32" cy="44" rx="16" ry="11" fill="#ffd6a0" stroke="#d99a4e" stroke-width="2"/><circle cx="26" cy="28" r="13" fill="#ffd6a0" stroke="#d99a4e" stroke-width="2"/><path d="M15 22 L16 10 L24 17Z M37 22 L36 10 L28 17Z" fill="#ffd6a0" stroke="#d99a4e" stroke-width="2"/><circle cx="21" cy="28" r="2" fill="#333"/><circle cx="31" cy="28" r="2" fill="#333"/><path d="M24 33 q2 2 4 0" stroke="#333" fill="none"/><path d="M48 44 C56 40 54 30 50 30" stroke="#d99a4e" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20 16 L32 16" stroke="#ff6fb5" stroke-width="0"/><circle cx="34" cy="16" r="3" fill="#ff6fb5"/>` },
      { k: 'puppy', n: 'Puppy', s: .9, svg: `<ellipse cx="30" cy="46" rx="14" ry="10" fill="#fff" stroke="#bbb" stroke-width="2"/><circle cx="30" cy="28" r="14" fill="#fff" stroke="#bbb" stroke-width="2"/><ellipse cx="16" cy="28" rx="5" ry="10" fill="#a0723f"/><ellipse cx="44" cy="28" rx="5" ry="10" fill="#a0723f"/><circle cx="25" cy="27" r="2" fill="#333"/><circle cx="35" cy="27" r="2" fill="#333"/><ellipse cx="30" cy="33" rx="3" ry="2" fill="#333"/><circle cx="36" cy="22" r="4" fill="#a0723f" opacity=".6"/>` },
      { k: 'bunny', n: 'Bunny', s: .9, svg: `<ellipse cx="22" cy="14" rx="4" ry="12" fill="#fff" stroke="#e5b9cf" stroke-width="2"/><ellipse cx="34" cy="14" rx="4" ry="12" fill="#fff" stroke="#e5b9cf" stroke-width="2"/><ellipse cx="22" cy="14" rx="1.6" ry="8" fill="#ffc2e4"/><ellipse cx="34" cy="14" rx="1.6" ry="8" fill="#ffc2e4"/><ellipse cx="30" cy="46" rx="16" ry="11" fill="#fff" stroke="#e5b9cf" stroke-width="2"/><circle cx="28" cy="32" r="11" fill="#fff" stroke="#e5b9cf" stroke-width="2"/><circle cx="24" cy="31" r="1.8" fill="#333"/><circle cx="32" cy="31" r="1.8" fill="#333"/><circle cx="28" cy="35" r="1.5" fill="#ff6fb5"/><circle cx="46" cy="46" r="4" fill="#fff" stroke="#e5b9cf"/>` },
      { k: 'ball', n: 'Beach Ball', s: .8, svg: `<circle cx="30" cy="30" r="22" fill="#fff" stroke="#ccc" stroke-width="2"/><path d="M30 8 C18 18 18 42 30 52 C22 40 22 20 30 8Z" fill="#ff6fb5"/><path d="M30 8 C42 18 42 42 30 52 C38 40 38 20 30 8Z" fill="#36c9bd"/><path d="M8 30 C18 24 42 24 52 30 C42 36 18 36 8 30Z" fill="#ffe14d" opacity=".9"/><circle cx="30" cy="30" r="4" fill="#fff"/>` },
      { k: 'float', n: 'Float Ring', s: 1.1, svg: `<ellipse cx="30" cy="32" rx="25" ry="16" fill="#ff6fb5" stroke="#c43d84" stroke-width="2"/><ellipse cx="30" cy="32" rx="11" ry="6" fill="#5fd8e8" stroke="#c43d84" stroke-width="2"/><path d="M10 26 L16 22 M44 22 L50 26 M8 40 L14 44 M46 44 L52 40" stroke="#fff" stroke-width="5"/>` },
      { k: 'palm', n: 'Palm Tree', s: 1.7, svg: `<path d="M30 56 C28 44 30 30 32 22" stroke="#a0723f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M32 22 C22 12 10 16 6 24 C16 18 24 20 32 22Z M32 22 C42 12 54 16 58 24 C48 18 40 20 32 22Z M32 22 C26 12 30 4 36 2 C34 10 34 16 32 22Z M32 22 C20 22 14 30 14 36 C20 28 26 26 32 22Z M32 22 C44 22 50 30 50 36 C44 28 38 26 32 22Z" fill="#4cc46b" stroke="#2c9e4a" stroke-width="1.5"/><circle cx="30" cy="24" r="3" fill="#8a5a2b"/><circle cx="35" cy="25" r="3" fill="#8a5a2b"/>` },
      { k: 'umbrella', n: 'Beach Umbrella', s: 1.6, svg: `<path d="M4 26 C4 8 56 8 56 26 Z" fill="#ffe14d" stroke="#d9a92f" stroke-width="2"/><path d="M4 26 C8 14 16 10 22 10 C18 14 16 20 17 26Z M30 9 C26 14 25 20 30 26 C35 20 34 14 30 9Z M38 10 C44 10 52 14 56 26 L43 26 C44 20 42 14 38 10Z" fill="#ff6fb5"/><path d="M30 26 L30 56" stroke="#fff" stroke-width="3"/><path d="M30 26 L30 56" stroke="#bbb" stroke-width="1"/>` },
      { k: 'boombox', n: 'Boombox', s: 1, svg: `<path d="M18 16 C18 8 42 8 42 16" stroke="#9b6bff" stroke-width="3" fill="none"/><rect x="4" y="16" width="52" height="30" rx="6" fill="#c79bff" stroke="#8a62d0" stroke-width="2"/><circle cx="16" cy="32" r="9" fill="#3a3550"/><circle cx="44" cy="32" r="9" fill="#3a3550"/><circle cx="16" cy="32" r="4" fill="#7fe0ff"/><circle cx="44" cy="32" r="4" fill="#7fe0ff"/><rect x="24" y="22" width="12" height="7" rx="1" fill="#bff1ff"/><circle cx="27" cy="38" r="2" fill="#ff6fb5"/><circle cx="33" cy="38" r="2" fill="#ffe14d"/>` }
    ]
  };
  const CATS = [['furniture', 'bed', 'Furniture'], ['decor', 'poster', 'Decor'], ['treats', 'cupcake', 'Treats'], ['fun', 'kitty', 'Fun']];
  const ITEM_BY = {}; Object.values(ITEMS).flat().forEach(it => ITEM_BY[it.k] = it);
  const itemSvg = (it) => `<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">${it.svg}</svg>`;
  const WALLS = [
    'repeating-linear-gradient(90deg,#ffd6ec 0 14px,#fff0f8 14px 28px)',
    'radial-gradient(circle,#fff 3px,transparent 4px) 0 0/22px 22px,#c9b2ff',
    'radial-gradient(circle,#ff9ccd 3px,transparent 4px) 0 0/20px 20px,#fff6d6',
    'repeating-linear-gradient(45deg,#bff1ff 0 10px,#e4fbff 10px 20px)',
    'linear-gradient(#9fe6ff,#e8fbff)',
    'repeating-linear-gradient(90deg,#d8ffc9 0 10px,#f0fff0 10px 12px,#d8ffc9 12px 22px,#ffd6ec 22px 24px)',
    'radial-gradient(circle at 25% 25%,#ffe14d 2px,transparent 3px) 0 0/18px 18px,radial-gradient(circle at 75% 75%,#fff 2px,transparent 3px) 0 0/18px 18px,#6a5acd',
    'linear-gradient(135deg,#ffc2e4,#c9b2ff 50%,#9fe6ff)'
  ];
  const FLOORS = [
    'repeating-linear-gradient(90deg,#e9b97a 0 26px,#d9a362 26px 28px)',
    'repeating-conic-gradient(#fff 0 25%,#ff9ccd 0 50%) 0 0/24px 24px',
    'radial-gradient(circle,#ffd6ec 2px,transparent 3px) 0 0/8px 8px,#ff9ccd',
    'linear-gradient(90deg,#fff 1px,transparent 1px) 0 0/18px 18px,linear-gradient(#fff 1px,transparent 1px) 0 0/18px 18px,#7fd6e8'
  ];
  const ROOMS = {
    bedroom: { name: 'Bedroom', shape: 'heart', rim: '#ff8fc8', rimDk: '#d9558f', wall: 0, floor: 2, icon: '♥' },
    cafe: { name: 'Café', shape: 'star', rim: '#ffd84d', rimDk: '#d9a92f', wall: 2, floor: 1, icon: '★' },
    pool: { name: 'Pool Deck', shape: 'shell', rim: '#5fd8d0', rimDk: '#2ea89c', wall: 4, floor: 3, icon: '🐚' }
  };
  const RW = 380, RH = 228; // room interior size

  function room(page, ctx) {
    let cur = ctx.store.get('room.cur', 'bedroom');
    if (!ROOMS[cur]) cur = 'bedroom';
    let cat = 'furniture';
    let data, sel = null;
    const load = (k) => {
      const R = ROOMS[k];
      const d = ctx.store.get('room.' + k, null);
      return d && Array.isArray(d.items) ? d : { wall: R.wall, floor: R.floor, items: [] };
    };
    const save = () => ctx.store.set('room.' + cur, data);

    page.innerHTML = shell('/room', `
      <div class="pp-designer">
        <div class="pp-dl">
          <div class="pp-lbl">1. Pick a compact</div>
          <div class="pp-rooms">${Object.entries(ROOMS).map(([k, R]) => `<button class="pp-roombtn" data-r="${k}" style="--c:${R.rim};--d:${R.rimDk}"><span>${emblem(R.shape, R.rim, R.rimDk)}</span><small>${R.name}</small></button>`).join('')}</div>
          <div class="pp-lbl">2. Wallpaper</div>
          <div class="pp-sw pp-walls">${WALLS.map((w, i) => `<button data-w="${i}" style="background:${w}"></button>`).join('')}</div>
          <div class="pp-lbl">3. Floor</div>
          <div class="pp-sw pp-floors">${FLOORS.map((w, i) => `<button data-f="${i}" style="background:${w}"></button>`).join('')}</div>
        </div>
        <div class="pp-rcompact">
          <div class="pp-rroom"><div class="pp-rwall"></div><div class="pp-rfloor"></div><div class="pp-rbuilt"></div><div class="pp-ritems"></div></div>
          <div class="pp-rlid"><div class="pp-rlid-em"></div><div class="pp-rlid-txt"></div></div>
        </div>
        <div class="pp-dr">
          <div class="pp-tools">
            <button data-t="smaller" title="Smaller">&minus;</button><button data-t="bigger" title="Bigger">+</button>
            <button data-t="rotl" title="Rotate">&#8634;</button><button data-t="rotr" title="Rotate">&#8635;</button>
            <button data-t="flip" title="Flip">&#8660;</button><button data-t="del" title="Delete" class="pp-del">&#10006;</button>
          </div>
          <div class="pp-cats">${CATS.map(([k, i, n]) => `<button data-c="${k}">${itemSvg(ITEM_BY[i])}${n}</button>`).join('')}</div>
          <div class="pp-tray"></div>
          <div class="pp-dbtns"><button class="pp-btn pp-snapbtn">Snap Shut! &#9829;</button><button class="pp-btn orange pp-clearbtn">Clear</button></div>
        </div>
        <div class="pp-fx"></div>
      </div>
      <div class="pp-tip"><b class="pp-tag">TIP!</b> Drag stickers from the tray into your room. Tap one to pick it, then use <b>&minus; + &#8634; &#8635; &#8660;</b>. Drag it back out of the room to throw it away! Your rooms save automatically. <span class="pp-blink">&#9733; NEW: Pool Deck compact! &#9733;</span></div>`);

    chrome(page, ctx, 'main');
    const des = page.querySelector('.pp-designer');
    const comp = page.querySelector('.pp-rcompact');
    const roomEl = page.querySelector('.pp-rroom');
    const itemsEl = page.querySelector('.pp-ritems');
    const tray = page.querySelector('.pp-tray');
    const lid = page.querySelector('.pp-rlid');
    const fx = page.querySelector('.pp-fx');

    const fxAt = (e, n) => { const p = ctx.toLocal(des, e); burst(fx, p.x, p.y, n); };

    function paintRoom() {
      const R = ROOMS[cur];
      comp.style.setProperty('--rim', R.rim); comp.style.setProperty('--rimdk', R.rimDk);
      comp.dataset.shape = R.shape;
      page.querySelector('.pp-rwall').style.background = WALLS[data.wall];
      page.querySelector('.pp-rfloor').style.background = FLOORS[data.floor];
      page.querySelector('.pp-rbuilt').innerHTML = cur === 'pool'
        ? `<svg viewBox="0 0 380 228" preserveAspectRatio="none"><ellipse cx="200" cy="190" rx="120" ry="28" fill="#fff" opacity=".9"/><ellipse cx="200" cy="190" rx="110" ry="23" fill="#4fd0e6"/><path d="M110 188 q15 -6 30 0 t30 0 t30 0 t30 0 t30 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".8"/></svg>`
        : cur === 'cafe' ? `<svg viewBox="0 0 380 228" preserveAspectRatio="none"><path d="M0 0 H380 V22 Q370 34 360 22 Q350 34 340 22 Q330 34 320 22 Q310 34 300 22 Q290 34 280 22 Q270 34 260 22 Q250 34 240 22 Q230 34 220 22 Q210 34 200 22 Q190 34 180 22 Q170 34 160 22 Q150 34 140 22 Q130 34 120 22 Q110 34 100 22 Q90 34 80 22 Q70 34 60 22 Q50 34 40 22 Q30 34 20 22 Q10 34 0 22Z" fill="#ff9ccd"/><path d="M20 0 V26 M60 0 V26 M100 0 V26 M140 0 V26 M180 0 V26 M220 0 V26 M260 0 V26 M300 0 V26 M340 0 V26" stroke="#fff" stroke-width="10" opacity=".8"/></svg>`
        : `<svg viewBox="0 0 380 228" preserveAspectRatio="none"><path d="M0 128 H380" stroke="#fff" stroke-width="6" opacity=".9"/><path d="M0 132 H380" stroke="rgba(0,0,0,.08)" stroke-width="3"/></svg>`;
      page.querySelectorAll('.pp-roombtn').forEach(b => b.classList.toggle('on', b.dataset.r === cur));
      page.querySelectorAll('.pp-walls button').forEach(b => b.classList.toggle('on', +b.dataset.w === data.wall));
      page.querySelectorAll('.pp-floors button').forEach(b => b.classList.toggle('on', +b.dataset.f === data.floor));
      page.querySelector('.pp-rlid-em').innerHTML = emblem(R.shape, shade(R.rim, .14), R.rimDk);
      page.querySelector('.pp-rlid-txt').innerHTML = `<b>My ${R.name}</b><small>is snapped shut &amp; saved!</small><span>Tap to open &#9733;</span>`;
    }
    function placeEl(el, it) {
      const base = 60 * it.s;
      el.style.left = it.x + 'px'; el.style.top = it.y + 'px';
      el.style.width = base + 'px'; el.style.height = base + 'px';
      el.style.transform = `translate(-50%,-50%) rotate(${it.r}deg) scaleX(${it.f ? -1 : 1})`;
    }
    function renderItems() {
      itemsEl.innerHTML = '';
      data.items.forEach((it, i) => {
        const def = ITEM_BY[it.k]; if (!def) return;
        const el = document.createElement('div');
        el.className = 'pp-item' + (sel === it ? ' sel' : '');
        el.innerHTML = itemSvg(def);
        el._it = it;
        placeEl(el, it);
        itemsEl.appendChild(el);
      });
      page.querySelector('.pp-tools').classList.toggle('off', !sel);
    }
    function renderTray() {
      page.querySelectorAll('.pp-cats button').forEach(b => b.classList.toggle('on', b.dataset.c === cat));
      tray.innerHTML = ITEMS[cat].map(it => `<div class="pp-titem" data-k="${it.k}" title="${it.n}">${itemSvg(it)}<small>${it.n}</small></div>`).join('');
    }
    function switchRoom(k) {
      cur = k; ctx.store.set('room.cur', k); data = load(k); sel = null;
      comp.classList.remove('shut');
      paintRoom(); renderItems();
    }

    // dragging (from tray or within room)
    let drag = null;
    const startDrag = (e, it, el, isNew) => {
      e.preventDefault();
      const p = ctx.toLocal(roomEl, e);
      drag = { it, el, isNew, ox: isNew ? 0 : it.x - p.x, oy: isNew ? 0 : it.y - p.y, moved: isNew, sx: p.x, sy: p.y, id: e.pointerId };
      sel = it;
      // bring to front
      data.items = data.items.filter(x => x !== it); data.items.push(it);
      itemsEl.appendChild(el);
      itemsEl.querySelectorAll('.pp-item').forEach(x => x.classList.toggle('sel', x === el));
      el.classList.add('drag');
      comp.classList.add('dragging');
      page.querySelector('.pp-tools').classList.remove('off');
      try { des.setPointerCapture(e.pointerId); } catch (_) { }
    };
    tray.addEventListener('pointerdown', e => {
      const t = e.target.closest('.pp-titem'); if (!t || comp.classList.contains('shut')) { if (t) ctx.sfx.error(); return; }
      const def = ITEM_BY[t.dataset.k];
      const p = ctx.toLocal(roomEl, e);
      const it = { k: def.k, x: p.x, y: p.y, s: def.s, r: 0, f: 0 };
      data.items.push(it);
      const el = document.createElement('div');
      el.className = 'pp-item'; el.innerHTML = itemSvg(def); el._it = it;
      placeEl(el, it); itemsEl.appendChild(el);
      ctx.sfx.pop();
      startDrag(e, it, el, true);
    });
    itemsEl.addEventListener('pointerdown', e => {
      const el = e.target.closest('.pp-item'); if (!el) return;
      ctx.sfx.click();
      startDrag(e, el._it, el, false);
    });
    des.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const p = ctx.toLocal(roomEl, e);
      if (!drag.moved && Math.hypot(p.x - drag.sx, p.y - drag.sy) < 4) return;
      drag.moved = true;
      drag.it.x = p.x + drag.ox; drag.it.y = p.y + drag.oy;
      placeEl(drag.el, drag.it);
      const out = drag.it.x < -10 || drag.it.y < -10 || drag.it.x > RW + 10 || drag.it.y > RH + 10;
      drag.el.classList.toggle('bye', out);
    });
    const endDrag = (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const { it, el } = drag;
      el.classList.remove('drag');
      comp.classList.remove('dragging');
      const out = it.x < -10 || it.y < -10 || it.x > RW + 10 || it.y > RH + 10;
      if (out) {
        data.items = data.items.filter(x => x !== it); sel = null;
        fxAt(e, 8); ctx.sfx.whoosh();
        el.remove();
        page.querySelector('.pp-tools').classList.add('off');
      } else {
        it.x = clamp(it.x, 4, RW - 4); it.y = clamp(it.y, 4, RH - 4);
        placeEl(el, it);
        if (drag.moved) { snapSfx(ctx); el.classList.remove('plop'); void el.offsetWidth; el.classList.add('plop'); }
        if (drag.isNew) fxAt(e, 6);
      }
      drag = null;
      save();
    };
    des.addEventListener('pointerup', endDrag);
    des.addEventListener('pointercancel', endDrag);
    // tap empty room -> deselect
    roomEl.addEventListener('pointerdown', e => { if (!e.target.closest('.pp-item')) { sel = null; itemsEl.querySelectorAll('.pp-item').forEach(x => x.classList.remove('sel')); page.querySelector('.pp-tools').classList.add('off'); } });

    page.querySelector('.pp-tools').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      if (!sel) { ctx.sfx.error(); ctx.toast('Tap a sticker in your room first!'); return; }
      const t = b.dataset.t;
      if (t === 'bigger') sel.s = Math.min(3, +(sel.s * 1.15).toFixed(2));
      if (t === 'smaller') sel.s = Math.max(.4, +(sel.s / 1.15).toFixed(2));
      if (t === 'rotl') sel.r = (sel.r - 15) % 360;
      if (t === 'rotr') sel.r = (sel.r + 15) % 360;
      if (t === 'flip') sel.f = sel.f ? 0 : 1;
      if (t === 'del') { data.items = data.items.filter(x => x !== sel); sel = null; ctx.sfx.whoosh(); }
      else ctx.sfx.tone(t === 'bigger' ? 700 : t === 'smaller' ? 400 : 560, .08, { type: 'sine', vol: .15 });
      save(); renderItems();
    });
    page.querySelectorAll('.pp-cats button').forEach(b => b.onclick = () => { cat = b.dataset.c; ctx.sfx.click(); renderTray(); });
    page.querySelectorAll('.pp-roombtn').forEach(b => b.onclick = () => { if (b.dataset.r === cur && !comp.classList.contains('shut')) return; ctx.sfx.pop(); switchRoom(b.dataset.r); });
    page.querySelectorAll('.pp-walls button').forEach(b => b.onclick = () => { data.wall = +b.dataset.w; ctx.sfx.sparkle(); save(); paintRoom(); });
    page.querySelectorAll('.pp-floors button').forEach(b => b.onclick = () => { data.floor = +b.dataset.f; ctx.sfx.sparkle(); save(); paintRoom(); });
    page.querySelector('.pp-clearbtn').onclick = async () => {
      if (!data.items.length) return;
      if (await ctx.confirm('Clear everything out of your ' + ROOMS[cur].name + '?')) { data.items = []; sel = null; save(); renderItems(); ctx.sfx.whoosh(); }
    };
    page.querySelector('.pp-snapbtn').onclick = () => {
      if (comp.classList.contains('shut')) return;
      sel = null; renderItems(); save();
      ctx.sfx.whoosh();
      comp.classList.add('shut');
      ctx.timeout(() => {
        snapSfx(ctx); ctx.sfx.sparkle();
        const cr = comp.getBoundingClientRect(), dr = des.getBoundingClientRect(), sc = dr.width / des.offsetWidth;
        burst(fx, (cr.left - dr.left + cr.width / 2) / sc, (cr.top - dr.top + cr.height / 2) / sc, 22);
        if (data.items.length >= 5) ctx.award('decorator', '🛋️', 'Pocket Decorator');
        else ctx.toast('Psst! Put 5+ stickers in a room before snapping it shut to earn a sticker!');
      }, 650);
    };
    lid.onclick = () => { if (comp.classList.contains('shut')) { comp.classList.remove('shut'); ctx.sfx.pop(); ctx.sfx.play('C6 E6 G6', { tempo: 600, type: 'sine', vol: .1 }); } };

    data = load(cur);
    paintRoom(); renderItems(); renderTray();
  }

  /* ============================================================
     GAMES (Flash-style)
     ============================================================ */
  function mkCanvas(stage, W, H) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; c.className = 'pp-canvas'; c.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
    stage.appendChild(c); return [c, c.getContext('2d')];
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  const CF = "'Comic Neue', 'Comic Sans MS'";
  function txt(g, s, x, y, size, fill, stroke, align = 'center', font = CF) {
    g.font = `700 ${size}px ${font}, ${CF}, sans-serif`; g.textAlign = align; g.textBaseline = 'middle';
    if (stroke) { g.lineWidth = Math.max(3, size / 5); g.strokeStyle = stroke; g.lineJoin = 'round'; g.strokeText(s, x, y); }
    g.fillStyle = fill; g.fillText(s, x, y);
  }
  function emo(g, e, x, y, size) { g.font = `${size}px 'Apple Color Emoji','Segoe UI Emoji','Noto Color Emoji',sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(e, x, y); }
  // 2003-Flash pill button: thick white rim, hard-stop gloss, magenta outline, hard drop shadow
  function gbtn(g, x, y, w, h, label, c1, c2, size = 20) {
    x = Math.round(x); y = Math.round(y); const r = h / 2;
    g.fillStyle = '#660066'; rr(g, x + 3, y + 3, w, h, r); g.fill();
    g.fillStyle = '#fff'; rr(g, x, y, w, h, r); g.fill();
    g.save(); rr(g, x + 4, y + 4, w - 8, h - 8, r - 4); g.clip();
    g.fillStyle = c2; g.fillRect(x, y, w, h); g.fillStyle = c1; g.fillRect(x, y, w, h / 2);
    g.fillStyle = 'rgba(255,255,255,.6)'; rr(g, x + 12, y + 7, w - 24, 5, 2.5); g.fill(); g.restore();
    g.strokeStyle = '#cc0099'; g.lineWidth = 2; rr(g, x + 1, y + 1, w - 2, h - 2, r - 1); g.stroke();
    txt(g, label, x + w / 2, y + h / 2 + 1, size, '#fff', '#660066');
  }
  // promo/dialog panel: pastel fill + sparkles, thick white rounded rim, colored outline, hard shadow, (c) line
  function panel(g, x, y, w, h, col, foot = true) {
    g.fillStyle = '#660066'; rr(g, x + 6, y + 6, w, h, 22); g.fill();
    g.fillStyle = col; rr(g, x, y, w, h, 22); g.fill();
    g.fillStyle = '#fff'; rr(g, x + 3, y + 3, w - 6, h - 6, 19); g.fill();
    g.fillStyle = '#fff0fa'; rr(g, x + 10, y + 10, w - 20, h - 20, 13); g.fill();
    g.fillStyle = '#ffccee'; for (let yy = y + 20; yy < y + h - 16; yy += 18) for (let xx = x + 20 + ((yy / 18) % 2) * 9; xx < x + w - 16; xx += 18) { g.fillRect(xx - 1, yy - 3, 2, 6); g.fillRect(xx - 3, yy - 1, 6, 2); }
    g.strokeStyle = col; g.lineWidth = 2; rr(g, x + 10, y + 10, w - 20, h - 20, 13); g.stroke();
    if (foot) txt(g, '© 2003 PocketPals Co.  www.pocketpals.com', x + w / 2, y + h - 20, 10, '#cc66aa', null, 'center', 'Verdana');
  }
  function hudBox(g, x, y, w, h, fill = '#ffffff') {
    g.fillStyle = '#660066'; rr(g, x + 3, y + 3, w, h, 12); g.fill();
    g.fillStyle = '#fff'; rr(g, x, y, w, h, 12); g.fill();
    g.fillStyle = fill; rr(g, x + 3, y + 3, w - 6, h - 6, 9); g.fill();
    g.strokeStyle = '#cc0099'; g.lineWidth = 1.5; rr(g, x + .5, y + .5, w - 1, h - 1, 12); g.stroke();
  }
  const LG = "'Luckiest Guy'";
  const inR = (p, x, y, w, h) => p.x >= x && p.x <= x + w && p.y >= y && p.y <= y + h;
  // particles
  function Parts() {
    const a = [];
    return {
      add(x, y, n, cols, o = {}) { for (let i = 0; i < n; i++) { const an = Math.random() * Math.PI * 2, sp = rnd(o.min || 60, o.max || 220); a.push({ x, y, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - (o.up || 60), life: rnd(.5, 1), t: 0, c: pick(cols), s: rnd(3, o.size || 7), ch: o.ch ? pick(o.ch) : null, g: o.g == null ? 400 : o.g }); } },
      text(x, y, s, c) { a.push({ x, y, vx: 0, vy: -60, life: 1.1, t: 0, c, s: 0, txt: s, g: 0 }); },
      update(dt) { for (let i = a.length - 1; i >= 0; i--) { const p = a[i]; p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; if (p.t > p.life) a.splice(i, 1); } },
      draw(g) {
        for (const p of a) {
          const al = 1 - p.t / p.life; g.globalAlpha = Math.max(0, al);
          if (p.txt) txt(g, p.txt, p.x, p.y, 20, p.c, '#000');
          else if (p.ch) { g.fillStyle = p.c; g.font = `700 ${p.s * 2.4}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(p.ch, p.x, p.y); }
          else { g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.s, 0, 7); g.fill(); }
        }
        g.globalAlpha = 1;
      },
      clear() { a.length = 0; }
    };
  }
  const PASTELS = ['#ff6fb5', '#ffe14d', '#7fe8e0', '#c79bff', '#fff', '#9fe6ff'];

  /* ---------------- MALL DASH ---------------- */
  const MALL_MAPS = [
    ['#################',
      '#P......#......C#',
      '#.##.##.#.##.##.#',
      '#.##.........##.#',
      '#....##.#.##....#',
      '##.#....#....#.##',
      '#..#.##...##.#..#',
      '#.##..#.#.#..##.#',
      '#C.....#.#.....C#',
      '#################'],
    ['#################',
      '#P.....#.#......#',
      '#.###.##.##.###.#',
      '#...#.......#...#',
      '###.#.##.##.#.###',
      '#.......C.......#',
      '#.#.###.#.###.#.#',
      '#.#...#.#.#...#.#',
      '#C..#.......#..C#',
      '#################'],
    ['#################',
      '#P..#.......#..C#',
      '#.#.#.##.##.#.#.#',
      '#.#...#...#...#.#',
      '#.###.#.#.#.###.#',
      '#.......#.......#',
      '#.##.##.C.##.##.#',
      '#....#.....#....#',
      '#C##...#.#...##C#',
      '#################']
  ];
  const LOOT = ['👗', '👠', '👜', '💄', '🕶️', '🎀', '💍', '🧸', '📀', '🎧', '👛', '🧴'];
  const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const STORE_COLS = ['#ffc2e4', '#c9b2ff', '#9fe6ff', '#fff1a8', '#b8f5d0', '#ffd0b0'];

  function mallDash(stage, ctx) {
    // 760x400 stage: maze on the left (612x360), side panel on the right with the d-pad (never covers the maze)
    const W = 760, H = 400, T = 36, COLS = 17, ROWS = 10, OX = 4, OY = 36, PX = 622;
    const [cv, g] = mkCanvas(stage, W, H);
    const pad = document.createElement('div'); pad.className = 'pp-dpad';
    pad.innerHTML = '<button data-d="0,-1" class="u">&#9650;</button><button data-d="-1,0" class="l">&#9664;</button><button data-d="1,0" class="r">&#9654;</button><button data-d="0,1" class="d">&#9660;</button>';
    stage.appendChild(pad);
    const P = Parts();
    let state = 'title', level = 1, score = 0, lives = 3, time = 60, map, player, carts = [], items = [], total = 0, invuln = 0, msgT = 0, best = hi(ctx, 'mall'), want = [0, 0], tick = 0, shake = 0, lastSec = 99, newBest = false;
    const open = (x, y) => y >= 0 && y < ROWS && x >= 0 && x < COLS && map[y][x] !== '#';
    const mover = (x, y) => ({ x, y, tx: x, ty: y, dx: 0, dy: 0 });
    function loadLevel() {
      const src = MALL_MAPS[(level - 1) % MALL_MAPS.length].map(r => r.padEnd(COLS, '#').slice(0, COLS));
      map = src.map(r => r.split(''));
      let ps = [1, 1]; const cs = [];
      map.forEach((row, y) => row.forEach((c, x) => { if (c === 'P') { ps = [x, y]; row[x] = '.'; } if (c === 'C') { cs.push([x, y]); row[x] = '.'; } }));
      player = mover(ps[0], ps[1]);
      const seen = new Set([ps.join()]); const q = [ps];
      while (q.length) { const [x, y] = q.shift(); for (const [dx, dy] of DIRS) { const nx = x + dx, ny = y + dy, k = nx + ',' + ny; if (open(nx, ny) && !seen.has(k)) { seen.add(k); q.push([nx, ny]); } } }
      const cells = [...seen].map(s => s.split(',').map(Number)).filter(([x, y]) => Math.abs(x - ps[0]) + Math.abs(y - ps[1]) > 2);
      for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
      total = Math.min(4 + level * 2, 15);
      items = cells.slice(0, total).map(([x, y]) => ({ x, y, e: pick(LOOT), bob: Math.random() * 6 }));
      const nCarts = Math.min(level, 5); // level 1: a single lazy cart
      const spots = cs.concat(cells.filter(([x, y]) => Math.abs(x - ps[0]) + Math.abs(y - ps[1]) > 9));
      carts = spots.slice(0, nCarts).map(([x, y]) => { const m = mover(x, y); m.sx = x; m.sy = y; m.spd = (level === 1 ? 1.7 : 2.0 + level * 0.3) + Math.random() * .3; m.wait = 2.5; return m; });
      time = level === 1 ? 75 : 60; want = [0, 0]; invuln = 1.2; lastSec = 99;
    }
    function step(m, dist, decide) {
      let guard = 0;
      while (dist > 1e-6 && guard++ < 12) {
        if (m.dx === 0 && m.dy === 0) { const d = decide(m); if (!d || (d[0] === 0 && d[1] === 0)) return; m.dx = d[0]; m.dy = d[1]; }
        const nx = m.tx + m.dx, ny = m.ty + m.dy;
        const rem = Math.abs(nx - m.x) + Math.abs(ny - m.y);
        if (dist < rem) { m.x += m.dx * dist; m.y += m.dy * dist; return; }
        m.x = nx; m.y = ny; m.tx = nx; m.ty = ny; dist -= rem;
        const d = decide(m); m.dx = d[0]; m.dy = d[1];
      }
    }
    const decideP = m => {
      if ((want[0] || want[1]) && open(m.tx + want[0], m.ty + want[1])) return want.slice();
      if ((m.dx || m.dy) && open(m.tx + m.dx, m.ty + m.dy)) return [m.dx, m.dy];
      return [0, 0];
    };
    const decideC = m => {
      const opts = DIRS.filter(([dx, dy]) => open(m.tx + dx, m.ty + dy) && !((m.dx || m.dy) && dx === -m.dx && dy === -m.dy));
      if (!opts.length) return [-m.dx, -m.dy];
      if (Math.random() < (level === 1 ? 0.05 : level * 0.07)) { opts.sort((a, b) => Math.hypot(m.tx + a[0] - player.x, m.ty + a[1] - player.y) - Math.hypot(m.tx + b[0] - player.x, m.ty + b[1] - player.y)); return opts[0]; }
      return pick(opts);
    };
    function setWant(d) {
      want = d;
      if (state !== 'play') return;
      // instant reverse
      if ((player.dx || player.dy) && d[0] === -player.dx && d[1] === -player.dy) {
        player.tx += player.dx; player.ty += player.dy; player.dx = d[0]; player.dy = d[1];
      }
    }
    function start() { level = 1; score = 0; lives = 3; newBest = false; loadLevel(); state = 'ready'; msgT = 1.4; ctx.sfx.play('C5 E5 G5 C6', { tempo: 480, type: 'square', vol: .08 }); }
    function over(reason) {
      state = 'over'; msgT = 0; over.reason = reason;
      newBest = setHi(ctx, 'mall', score); best = hi(ctx, 'mall');
      ctx.sfx.lose();
    }
    // input
    let sw = null;
    cv.addEventListener('pointerdown', e => {
      e.preventDefault();
      const p = ctx.toLocal(cv, e);
      if (state === 'title' || (state === 'over' && msgT > .8)) { start(); return; }
      sw = { x: p.x, y: p.y, used: false };
    });
    cv.addEventListener('pointermove', e => {
      if (!sw) return; const p = ctx.toLocal(cv, e);
      const dx = p.x - sw.x, dy = p.y - sw.y;
      if (Math.hypot(dx, dy) > 18) { setWant(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]); sw.x = p.x; sw.y = p.y; sw.used = true; }
    });
    const up = e => {
      if (!sw) return; const used = sw.used; sw = null;
      if (used || state !== 'play') return;
      const p = ctx.toLocal(cv, e);
      const dx = p.x - (OX + player.x * T + T / 2), dy = p.y - (OY + player.y * T + T / 2);
      if (p.x < PX && Math.hypot(dx, dy) > 10) setWant(Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]);
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', () => sw = null);
    pad.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      const b = e.target.closest('button'); if (!b) return;
      if (state === 'title' || (state === 'over' && msgT > .8)) { start(); return; }
      setWant(b.dataset.d.split(',').map(Number)); ctx.sfx.click();
    });
    ctx.on(window, 'keydown', e => {
      const k = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] }[e.key];
      if (k) { e.preventDefault(); if (state === 'title') start(); else setWant(k); }
    });

    function update(dt) {
      tick += dt; P.update(dt); shake = Math.max(0, shake - dt * 20);
      if (state === 'ready') { msgT -= dt; if (msgT <= 0) { state = 'play'; ctx.sfx.ding(); } return; }
      if (state === 'clear') { msgT -= dt; if (msgT <= 0) { level++; loadLevel(); state = 'ready'; msgT = 1.4; } return; }
      if (state === 'over') { msgT += dt; return; }
      if (state !== 'play') return;
      time -= dt;
      const sec = Math.ceil(time);
      if (sec <= 10 && sec !== lastSec && sec > 0) { lastSec = sec; ctx.sfx.tone(sec <= 3 ? 1200 : 900, .06, { type: 'square', vol: .06 }); }
      if (time <= 0) { time = 0; over("Time's up! The mall is closing!"); return; }
      step(player, 4.6 * dt, decideP);
      carts.forEach(c => { if (c.wait > 0) { c.wait -= dt; return; } step(c, c.spd * dt, decideC); });
      invuln -= dt;
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        if (Math.abs(it.x - player.x) + Math.abs(it.y - player.y) < .55) {
          items.splice(i, 1);
          const pts = 10 * level;
          score += pts;
          const px = OX + it.x * T + T / 2, py = OY + it.y * T + T / 2;
          P.add(px, py, 12, PASTELS, { ch: ['✦', '♥', '★'], size: 6 }); P.text(px, py - 10, '+' + pts, '#ff4f9a');
          ctx.sfx.coin();
        }
      }
      if (invuln <= 0) {
        for (const c of carts) {
          if (Math.hypot(c.x - player.x, c.y - player.y) < .55) { // forgiving hitbox
            c.wait = 1.5;
            lives--; invuln = 2.5; shake = 8; ctx.sfx.hit();
            Object.assign(c, { x: c.sx, y: c.sy, tx: c.sx, ty: c.sy, dx: 0, dy: 0, wait: 2 }); // cart rolls back to its corner
            const px = OX + player.x * T + T / 2, py = OY + player.y * T + T / 2;
            P.add(px, py, 16, ['#ff4f4f', '#ffb000', '#fff'], { ch: ['✶', '💥'] }); P.text(px, py - 16, 'Bonk!', '#e0218a');
            if (lives <= 0) { over('Oh no! You got bumped by too many carts!'); return; }
            break;
          }
        }
      }
      if (!items.length) {
        const bonus = Math.ceil(time) * 5;
        score += bonus; P.text(W / 2, H / 2 + 50, 'Time bonus +' + bonus, '#36c9bd');
        state = 'clear'; msgT = 2.4; ctx.sfx.win(); ctx.confetti(40);
        if (level >= 2) ctx.award('mall', '🛍️', 'Mall Dash Shopping Star');
      }
    }
    function drawMap() {
      // floor
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        const px = OX + x * T, py = OY + y * T;
        if (map[y][x] === '#') continue;
        g.fillStyle = (x + y) % 2 ? '#fff' : '#f3eaff'; g.fillRect(px, py, T, T);
      }
      for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
        if (map[y][x] !== '#') continue;
        const px = OX + x * T, py = OY + y * T;
        const edge = x === 0 || y === 0 || x === COLS - 1 || y === ROWS - 1;
        const col = edge ? '#b48cff' : STORE_COLS[(x * 7 + y * 3 + level) % STORE_COLS.length];
        g.fillStyle = col; g.fillRect(px + 1, py + 1, T - 2, T - 2);
        g.strokeStyle = '#000'; g.lineWidth = 2; g.strokeRect(px + 2, py + 2, T - 4, T - 4);
        g.fillStyle = '#fff'; g.fillRect(px + 5, py + 5, T - 14, 4);
        if (!edge && open(x, y + 1)) { // storefront awning
          for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#fff' : '#ff6fb5'; g.fillRect(px + 2 + i * (T - 4) / 4, py + T - 11, (T - 4) / 4, 6); }
          g.fillStyle = '#000'; g.fillRect(px + 3, py + T - 5, T - 6, 2);
        } else if (edge) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(px + 6, py + 14, 6, 6); g.fillRect(px + T - 12, py + 14, 6, 6); }
      }
    }
    function drawPlayer() {
      const px = OX + player.x * T + T / 2, py = OY + player.y * T + T / 2;
      if (invuln > 0 && state === 'play' && Math.floor(tick * 12) % 2) return;
      const bob = (player.dx || player.dy) ? Math.sin(tick * 18) * 2 : 0;
      g.fillStyle = 'rgba(80,40,120,.25)'; g.beginPath(); g.ellipse(px, py + 13, 11, 4, 0, 0, 7); g.fill();
      g.fillStyle = '#ff6fb5'; g.strokeStyle = '#c43d84'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(px - 10, py + 12 + bob * .3); g.lineTo(px + 10, py + 12 + bob * .3); g.lineTo(px + 6, py - 2); g.lineTo(px - 6, py - 2); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#f6cf5d'; g.beginPath(); g.arc(px - 10, py - 6 + bob, 5, 0, 7); g.arc(px + 10, py - 6 + bob, 5, 0, 7); g.fill();
      g.fillStyle = '#ffdcc4'; g.beginPath(); g.arc(px, py - 7 + bob, 9, 0, 7); g.fill(); g.strokeStyle = '#e0b89a'; g.lineWidth = 1; g.stroke();
      g.fillStyle = '#f6cf5d'; g.beginPath(); g.arc(px, py - 10 + bob, 9, Math.PI, 0); g.fill();
      const ex = player.dx * 2, ey = player.dy * 2;
      g.fillStyle = '#333'; g.beginPath(); g.arc(px - 3 + ex, py - 6 + bob + ey, 1.6, 0, 7); g.arc(px + 3 + ex, py - 6 + bob + ey, 1.6, 0, 7); g.fill();
    }
    function draw() {
      g.save();
      if (shake) g.translate(rnd(-shake, shake), rnd(-shake, shake));
      g.fillStyle = '#cc99ff'; g.fillRect(-10, -10, W + 20, H + 20);
      g.fillStyle = '#bb88ee'; for (let y = 0; y < H; y += 16) for (let x = (y / 16) % 2 * 8; x < W; x += 16) g.fillRect(x, y, 8, 8);
      if (map) {
        drawMap();
        for (const it of items) {
          const px = OX + it.x * T + T / 2, py = OY + it.y * T + T / 2 + (Math.floor(tick * 4 + it.bob) % 2) * 2;
          g.fillStyle = '#ffff66'; g.beginPath(); g.arc(px, py, 13, 0, 7); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 1.5; g.stroke();
          emo(g, it.e, px, py + 1, 19);
        }
        for (const c of carts) {
          const px = OX + c.x * T + T / 2, py = OY + c.y * T + T / 2;
          g.save(); g.translate(px, py); if (c.dx > 0) g.scale(-1, 1);
          if (c.wait > 0) g.globalAlpha = Math.floor(tick * 6) % 2 ? .55 : 1;
          g.rotate(Math.sin(tick * 20 + c.spd) * .08);
          emo(g, '🛒', 0, 0, 26); g.restore();
        }
        drawPlayer();
      }
      P.draw(g);
      // HUD bar over the maze
      hudBox(g, OX, 3, COLS * T, 29, '#ffccee');
      txt(g, `Goodies ${total - items.length}/${total}`, OX + 12, 18, 16, '#660099', null, 'left');
      txt(g, `Time ${Math.ceil(time)}`, OX + 190, 18, 16, time < 10 && Math.floor(tick * 4) % 2 ? '#ff0000' : '#006666', null, 'left');
      txt(g, 'Level ' + level, OX + 330, 18, 16, '#cc0066', null, 'left');
      txt(g, '\u2665'.repeat(Math.max(0, lives)) + '\u2661'.repeat(Math.max(0, 3 - lives)), OX + COLS * T - 12, 18, 20, '#ff0066', null, 'right');
      // side panel
      hudBox(g, PX, 3, W - PX - 5, H - 9, '#ffffcc');
      g.fillStyle = '#ff66cc'; rr(g, PX + 4, 6, W - PX - 13, 52, 9); g.fill();
      txt(g, 'MALL', PX + 66, 20, 22, '#ffff00', '#000', 'center', LG);
      txt(g, 'DASH!', PX + 66, 43, 22, '#fff', '#000', 'center', LG);
      txt(g, 'SCORE', PX + 66, 74, 12, '#660099', null, 'center', 'Verdana');
      hudBox(g, PX + 12, 84, 108, 28, '#000');
      txt(g, String(score).padStart(5, '0'), PX + 66, 99, 20, '#33ff33', null, 'center', "'VT323', monospace");
      txt(g, 'BEST ' + best, PX + 66, 126, 12, '#660099', null, 'center', 'Verdana');
      txt(g, 'Swipe the maze', PX + 66, 156, 13, '#333');
      txt(g, 'or use the', PX + 66, 172, 13, '#333');
      txt(g, 'arrows!', PX + 66, 188, 13, '#333');
      txt(g, '\u25BC', PX + 66, 212 + Math.floor(tick * 3) % 2 * 3, 14, '#ff3399');
      g.restore();
      // overlays
      if (state === 'title' || state === 'over' || state === 'ready' || state === 'clear') {
        const cx = OX + COLS * T / 2;
        if (state !== 'ready' && state !== 'clear') { g.fillStyle = '#330066'; for (let y = 0; y < H; y += 2) for (let x = (y / 2) % 2 * 2; x < PX - 2; x += 4) g.fillRect(x, y, 2, 2); }
        if (state === 'title') {
          panel(g, cx - 210, 48, 420, 310, '#ff3399');
          txt(g, 'Mall Dash!', cx, 92, 46, '#ff3399', '#000', 'center', LG);
          emo(g, '🛍️', cx - 100, 146, 36); emo(g, '👠', cx, 146, 36); emo(g, '🛒', cx + 100, 146, 36);
          txt(g, 'Grab every goodie before the mall closes!', cx, 188, 17, '#660099');
          txt(g, 'Swipe, tap a direction, or use the arrow pad.', cx, 210, 15, '#660099');
          txt(g, 'Dodge the runaway shopping carts!', cx, 231, 15, '#cc0066');
          gbtn(g, cx - 90, 252, 180, 50, '\u25B6 START', '#ff99dd', '#ff3399', 24);
          txt(g, 'Best: ' + best, cx, 320, 13, '#666', null, 'center', 'Verdana');
        } else if (state === 'ready') {
          txt(g, 'Level ' + level, cx, H / 2 - 20, 54, '#ffff00', '#000', 'center', LG);
          txt(g, msgT > .5 ? 'Get Ready...' : 'SHOP!', cx, H / 2 + 30, 30, '#fff', '#000');
        } else if (state === 'clear') {
          txt(g, 'All Bagged Up!', cx, H / 2 - 10, 50, '#00ffcc', '#000', 'center', LG);
        } else {
          panel(g, cx - 190, 58, 380, 290, '#9933cc');
          txt(g, 'GAME OVER', cx, 100, 44, '#9933cc', '#000', 'center', LG);
          txt(g, over.reason || '', cx, 140, 15, '#cc0066');
          txt(g, 'Score: ' + score, cx, 180, 32, '#ff3399', '#000');
          txt(g, newBest ? '\u2605 NEW HIGH SCORE! \u2605' : 'Best: ' + best, cx, 214, 18, newBest ? '#ff9900' : '#666');
          if (msgT > .8) gbtn(g, cx - 100, 240, 200, 50, '\u21BB Play Again', '#66ffee', '#00aaaa', 22);
        }
      }
    }
    ctx.raf(dt => { update(dt); draw(); });
    loadLevel();
  }

  /* ---------------- POOL PARTY PUZZLE ---------------- */
  function drawPoolPic(g, S) {
    // sky
    const sky = g.createLinearGradient(0, 0, 0, 90); sky.addColorStop(0, '#7fd3ff'); sky.addColorStop(1, '#d6f4ff');
    g.fillStyle = sky; g.fillRect(0, 0, S, 90);
    g.fillStyle = '#fff'; [[60, 30, 14], [78, 26, 18], [98, 32, 12], [200, 22, 10], [214, 18, 13]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); });
    // sun with shades
    g.fillStyle = '#ffe14d'; g.beginPath(); g.arc(312, 40, 26, 0, 7); g.fill();
    g.strokeStyle = '#ffb000'; g.lineWidth = 4; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; g.beginPath(); g.moveTo(312 + Math.cos(a) * 31, 40 + Math.sin(a) * 31); g.lineTo(312 + Math.cos(a) * 40, 40 + Math.sin(a) * 40); g.stroke(); }
    g.fillStyle = '#3a3550'; rr(g, 296, 32, 14, 9, 4); g.fill(); rr(g, 314, 32, 14, 9, 4); g.fill(); g.fillRect(308, 34, 8, 2);
    g.strokeStyle = '#c43d84'; g.lineWidth = 3; g.beginPath(); g.arc(312, 48, 8, .2, Math.PI - .2); g.stroke();
    // deck tiles
    for (let y = 90; y < S; y += 24) for (let x = 0; x < S; x += 24) { g.fillStyle = ((x + y) / 24) % 2 ? '#fff4e0' : '#ffd6ec'; g.fillRect(x, y, 24, 24); }
    // pool
    g.fillStyle = '#fff'; rr(g, 28, 112, 304, 220, 40); g.fill();
    const wat = g.createLinearGradient(0, 120, 0, 330); wat.addColorStop(0, '#5fe0f0'); wat.addColorStop(1, '#2aa8d8');
    g.fillStyle = wat; rr(g, 38, 122, 284, 200, 32); g.fill();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3;
    for (let y = 140; y < 320; y += 26) { g.beginPath(); for (let x = 46; x < 316; x += 4) g.lineTo(x, y + Math.sin(x / 14 + y) * 4); g.stroke(); }
    // ladder
    g.strokeStyle = '#c8d0d8'; g.lineWidth = 5; g.beginPath(); g.moveTo(290, 104); g.lineTo(290, 150); g.moveTo(306, 104); g.lineTo(306, 150); g.stroke();
    g.lineWidth = 3; [118, 132, 146].forEach(y => { g.beginPath(); g.moveTo(290, y); g.lineTo(306, y); g.stroke(); });
    // pink float ring with a pal (Coco)
    g.fillStyle = '#ff6fb5'; g.beginPath(); g.ellipse(112, 200, 42, 26, 0, 0, 7); g.fill();
    g.fillStyle = '#fff'; [[-30, -14], [28, -14], [-30, 14], [28, 14]].forEach(([dx, dy]) => { g.save(); g.translate(112 + dx, 200 + dy); g.rotate(dx * dy > 0 ? .6 : -.6); g.fillRect(-4, -8, 8, 16); g.restore(); });
    g.fillStyle = '#3fbfe0'; g.beginPath(); g.ellipse(112, 200, 18, 10, 0, 0, 7); g.fill();
    g.fillStyle = '#2b1d1a'; g.beginPath(); g.arc(112, 176, 17, Math.PI, 0); g.fill(); g.fillRect(95, 176, 34, 10);
    g.fillStyle = '#f7d6b5'; g.beginPath(); g.arc(112, 182, 14, 0, 7); g.fill();
    g.fillStyle = '#2b1d1a'; g.beginPath(); g.arc(112, 172, 14, Math.PI * 1.05, Math.PI * 1.95); g.fill();
    g.fillStyle = '#333'; g.beginPath(); g.arc(107, 183, 2, 0, 7); g.arc(117, 183, 2, 0, 7); g.fill();
    g.strokeStyle = '#b5405f'; g.lineWidth = 2; g.beginPath(); g.arc(112, 187, 4, .2, Math.PI - .2); g.stroke();
    g.fillStyle = '#f7d6b5'; g.beginPath(); g.arc(92, 196, 5, 0, 7); g.arc(132, 196, 5, 0, 7); g.fill();
    // ducky float
    g.fillStyle = '#ffe14d'; g.beginPath(); g.ellipse(240, 262, 36, 22, 0, 0, 7); g.fill();
    g.beginPath(); g.arc(266, 236, 15, 0, 7); g.fill();
    g.fillStyle = '#ff8a00'; g.beginPath(); g.moveTo(278, 236); g.lineTo(292, 240); g.lineTo(278, 244); g.fill();
    g.fillStyle = '#333'; g.beginPath(); g.arc(270, 232, 2.5, 0, 7); g.fill();
    g.fillStyle = '#ffd000'; g.beginPath(); g.ellipse(232, 256, 14, 8, -.3, 0, 7); g.fill();
    // beach ball
    const bx = 220, by = 160;
    [['#ff6fb5', 0], ['#fff', 1], ['#36c9bd', 2], ['#fff', 3], ['#ffe14d', 4], ['#fff', 5]].forEach(([c, i]) => { g.fillStyle = c; g.beginPath(); g.moveTo(bx, by); g.arc(bx, by, 18, i * Math.PI / 3, (i + 1) * Math.PI / 3); g.fill(); });
    // palm left
    g.strokeStyle = '#a0723f'; g.lineWidth = 9; g.lineCap = 'round'; g.beginPath(); g.moveTo(22, 140); g.quadraticCurveTo(10, 90, 30, 52); g.stroke();
    g.fillStyle = '#4cc46b';
    [[-1.0], [-0.3], [0.4], [1.1], [2.2], [2.9]].forEach(([a]) => { g.save(); g.translate(30, 52); g.rotate(a); g.beginPath(); g.ellipse(26, 0, 28, 8, 0, 0, 7); g.fill(); g.restore(); });
    g.fillStyle = '#8a5a2b'; g.beginPath(); g.arc(26, 58, 5, 0, 7); g.arc(36, 58, 5, 0, 7); g.fill();
    // lounge chair bottom
    g.fillStyle = '#b48cff'; rr(g, 120, 336, 120, 14, 6); g.fill();
    g.fillStyle = '#fff'; for (let x = 126; x < 236; x += 16) g.fillRect(x, 338, 8, 10);
    g.fillStyle = '#ff9ccd'; g.beginPath(); g.ellipse(40, 346, 26, 9, 0, 0, 7); g.fill(); g.fillStyle = '#ffd6ec'; g.fillRect(28, 340, 24, 4);
    emo(g, '🍉', 300, 346, 22); emo(g, '🕶️', 336, 300, 20);
    // sign
    g.fillStyle = '#ff6fb5'; rr(g, 128, 64, 116, 34, 12); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; rr(g, 128, 64, 116, 34, 12); g.stroke();
    txt(g, 'Pocket Pool', 186, 82, 17, '#fff', '#c43d84', 'center', 'Pacifico');
  }

  function poolPuzzle(stage, ctx) {
    const W = 640, H = 400, S = 360, BX = 20, BY = 20;
    const [cv, g] = mkCanvas(stage, W, H);
    const pic = document.createElement('canvas'); pic.width = pic.height = S; drawPoolPic(pic.getContext('2d'), S);
    const P = Parts();
    let N = 3, board = [], ax = [], ay = [], moves = 0, time = 0, solved = false, running = false, peekT = 0, nums = false, winT = 0, tick = 0, intro = true;
    const ts = () => S / N;
    function emptyPos() { return board.indexOf(N * N - 1); }
    function newGame(n) {
      N = n; board = [...Array(N * N).keys()];
      let e = N * N - 1, prev = -1;
      for (let i = 0; i < (N === 3 ? 36 : 300); i++) { // 3x3 = a gentle mix-up for little fingers
        const ex = e % N, ey = Math.floor(e / N);
        const nb = [[ex - 1, ey], [ex + 1, ey], [ex, ey - 1], [ex, ey + 1]].filter(([x, y]) => x >= 0 && y >= 0 && x < N && y < N).map(([x, y]) => y * N + x).filter(p => p !== prev);
        const p = pick(nb); [board[e], board[p]] = [board[p], board[e]]; prev = e; e = p;
      }
      if (board.every((t, i) => t === i)) return newGame(n);
      ax = []; ay = [];
      board.forEach((t, i) => { ax[t] = (i % N) * ts(); ay[t] = Math.floor(i / N) * ts(); });
      moves = 0; time = 0; solved = false; running = true; winT = 0;
      ctx.sfx.whoosh();
    }
    function tapBoard(p) {
      if (solved) return;
      const c = Math.floor((p.x - BX) / ts()), r = Math.floor((p.y - BY) / ts());
      if (c < 0 || r < 0 || c >= N || r >= N) return;
      const e = emptyPos(), ec = e % N, er = Math.floor(e / N);
      if (c !== ec && r !== er) { ctx.sfx.tone(200, .08, { type: 'square', vol: .06 }); return; }
      if (c === ec && r === er) return;
      const dc = Math.sign(c - ec), dr = Math.sign(r - er);
      let cc = ec, cr = er;
      while (cc !== c || cr !== r) {
        const nc = cc + dc, nr = cr + dr;
        const a = cr * N + cc, b = nr * N + nc;
        [board[a], board[b]] = [board[b], board[a]];
        cc = nc; cr = nr; moves++;
      }
      ctx.sfx.tone(520 + Math.random() * 80, .07, { type: 'sine', vol: .2, slide: 300 });
      ctx.sfx.tone(260, .05, { type: 'triangle', vol: .1, delay: .03 });
      if (board.every((t, i) => t === i)) win();
    }
    function win() {
      solved = true; running = false; winT = 0;
      ctx.sfx.win(); ctx.confetti(60);
      P.add(BX + S / 2, BY + S / 2, 40, PASTELS, { ch: ['✦', '♥', '★'], max: 320 });
      const nb = setHi(ctx, 'pool' + N, moves, true);
      win.newBest = nb;
      ctx.award(N === 3 ? 'pool' : 'pool4', N === 3 ? '🏊' : '🏆', N === 3 ? 'Pool Puzzle Solved!' : 'Puzzle Pro (4x4)');
    }
    const BTN = {
      m3: [414, 168, 98, 42], m4: [522, 168, 98, 42], shuffle: [414, 282, 206, 44], peek: [414, 336, 98, 44], nums: [522, 336, 98, 44]
    };
    cv.addEventListener('pointerdown', e => {
      e.preventDefault();
      const p = ctx.toLocal(cv, e);
      if (intro) { intro = false; newGame(3); return; }
      if (inR(p, ...BTN.m3)) { ctx.sfx.pop(); newGame(3); return; }
      if (inR(p, ...BTN.m4)) { ctx.sfx.pop(); newGame(4); return; }
      if (inR(p, ...BTN.shuffle)) { ctx.sfx.pop(); newGame(N); return; }
      if (inR(p, ...BTN.peek)) { ctx.sfx.sparkle(); peekT = 1.6; return; }
      if (inR(p, ...BTN.nums)) { ctx.sfx.click(); nums = !nums; return; }
      if (solved && inR(p, BX, BY, S, S) && winT > 1) { newGame(N); return; }
      tapBoard(p);
    });
    function draw(dt) {
      tick += dt; P.update(dt);
      if (running) time += dt;
      if (solved) winT += dt;
      peekT = Math.max(0, peekT - dt);
      g.fillStyle = '#99ffee'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#66eedd'; for (let y = 0; y < H; y += 20) for (let x = (y / 20) % 2 * 10; x < W; x += 20) { g.beginPath(); g.arc(x + 5, y + 5, 3, 0, 7); g.fill(); }
      // board frame (shell compact rim)
      g.fillStyle = '#000'; g.fillRect(BX - 7, BY - 7, S + 24, S + 24);
      g.fillStyle = '#33cccc'; g.fillRect(BX - 12, BY - 12, S + 24, S + 24);
      g.fillStyle = '#99ffff'; g.fillRect(BX - 10, BY - 10, S + 20, 3); g.fillRect(BX - 10, BY - 10, 3, S + 20);
      g.strokeStyle = '#000'; g.lineWidth = 2; g.strokeRect(BX - 11, BY - 11, S + 22, S + 22); g.strokeRect(BX - 1, BY - 1, S + 2, S + 2);
      g.fillStyle = '#006666'; g.fillRect(BX, BY, S, S);
      if (intro || solved || peekT > 0) {
        g.drawImage(pic, BX, BY);
        if (peekT > 0 && !solved && !intro) txt(g, 'Peeking!', BX + S / 2, BY + S - 24, 22, '#fff', '#000');
      } else {
        const t = ts(), k = Math.min(1, dt * 18);
        board.forEach((id, i) => {
          if (id === N * N - 1) return;
          const tx = (i % N) * t, ty = Math.floor(i / N) * t;
          ax[id] += (tx - ax[id]) * k; ay[id] += (ty - ay[id]) * k;
          const sx = (id % N) * t, sy = Math.floor(id / N) * t;
          const x = BX + ax[id], y = BY + ay[id];
          g.drawImage(pic, sx, sy, t, t, x + 1.5, y + 1.5, t - 3, t - 3);
          g.strokeStyle = '#fff'; g.lineWidth = 2; g.strokeRect(x + 3, y + 3, t - 6, t - 6);
          g.strokeStyle = '#000'; g.lineWidth = 2; g.strokeRect(x + 1, y + 1, t - 2, t - 2);
          if (nums) { g.fillStyle = '#000'; g.fillRect(x + 7, y + 7, 22, 22); g.fillStyle = '#ff3399'; g.fillRect(x + 5, y + 5, 22, 22); txt(g, String(id + 1), x + 16, y + 17, 15, '#fff'); }
        });
      }
      if (intro) {
        panel(g, BX + 24, BY + 110, S - 48, 140, '#ff3399', false);
        txt(g, 'Tap to mix it up!', BX + S / 2, BY + 152, 26, '#ff3399', '#000', 'center', LG);
        txt(g, 'Slide the tiles to fix', BX + S / 2, BY + 190, 16, '#006666');
        txt(g, 'the pool picture!', BX + S / 2, BY + 210, 16, '#006666');
      }
      // side panel
      hudBox(g, 404, 6, 226, 386, '#ffffcc');
      g.fillStyle = '#ff66cc'; rr(g, 408, 10, 218, 72, 9); g.fill();
      txt(g, 'Pool Party', 517, 30, 32, '#ffff00', '#000', 'center', LG);
      txt(g, 'PUZZLE', 517, 61, 26, '#fff', '#000', 'center', LG);
      g.save(); g.translate(517, 122); g.rotate(Math.floor(tick * 2) % 2 ? .05 : -.05);
      g.fillStyle = '#000'; g.fillRect(-40, -30, 88, 68); g.fillStyle = '#fff'; g.fillRect(-44, -34, 88, 68);
      g.drawImage(pic, -40, -30, 80, 60); g.strokeStyle = '#000'; g.lineWidth = 1.5; g.strokeRect(-44, -34, 88, 68); g.restore();
      const sel = (k, on) => { const [x, y, w, h] = BTN[k]; gbtn(g, x, y, w, h, k === 'm3' ? '3 x 3' : '4 x 4', on ? '#ff99dd' : '#eeeeee', on ? '#ff3399' : '#999999', 19); };
      sel('m3', N === 3); sel('m4', N === 4);
      const b = hi(ctx, 'pool' + N);
      txt(g, `Moves: ${moves}`, 414, 238, 18, '#660099', null, 'left');
      txt(g, `Time: ${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`, 522, 238, 18, '#660099', null, 'left');
      txt(g, `Best ${N}x${N}: ${b ? b + ' moves' : '--'}`, 517, 264, 15, '#cc0066');
      gbtn(g, ...BTN.shuffle, '↻ New Shuffle', '#66ffee', '#00aaaa', 19);
      gbtn(g, ...BTN.peek, 'Peek', '#ffff66', '#ffaa00', 18);
      gbtn(g, ...BTN.nums, nums ? '123 ✓' : '123', '#cc99ff', '#7733cc', 18);
      if (solved) {
        const s = Math.min(1, Math.floor(winT * 12) / 4);
        g.save(); g.translate(BX + S / 2, BY + S / 2); g.scale(s, s);
        panel(g, -150, -74, 300, 148, '#ff3399', false);
        txt(g, 'Splash-tastic!', 0, -34, 34, '#ff3399', '#000', 'center', LG);
        txt(g, `Solved in ${moves} moves`, 0, 6, 20, '#006666');
        txt(g, win.newBest ? '★ New best! ★' : 'Tap to play again', 0, 40, 16, win.newBest ? '#ff9900' : '#660099');
        g.restore();
      }
      P.draw(g);
    }
    ctx.raf(dt => { draw(dt); });
  }

  /* ---------------- SUNDAE STACK ---------------- */
  const FLAV = [
    { n: 'Strawberry', c: '#ff9ccd', d: '#e0679f' }, { n: 'Mint Chip', c: '#a8f0cc', d: '#4cc48a', chips: '#5a3418' },
    { n: 'Vanilla', c: '#fff3cf', d: '#e5cf8a' }, { n: 'Chocolate', c: '#9a5b34', d: '#6b3b1e' },
    { n: 'Blueberry', c: '#c0adff', d: '#8068e0' }, { n: 'Lemon', c: '#ffe66b', d: '#e0b72a' }];
  function drawScoop(g, f, x, y, r, rot = 0) {
    const F = FLAV[f];
    g.save(); g.translate(x, y); g.rotate(rot);
    g.fillStyle = F.c; g.strokeStyle = F.d; g.lineWidth = 2.5;
    g.beginPath(); g.arc(0, -2, r, Math.PI * .95, Math.PI * .05);
    for (let i = 0; i <= 6; i++) { const xx = r - i * (2 * r / 6); g.quadraticCurveTo(xx + r / 6, r * .55 + (i % 2) * 4, xx, r * .4); }
    g.closePath(); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(-r * .35, -r * .45, r * .3, r * .18, -.5, 0, 7); g.fill();
    if (F.chips) { g.fillStyle = F.chips; [[-6, 0], [5, -8], [8, 4], [-2, -10]].forEach(([a, b]) => g.fillRect(a, b, 3, 3)); }
    g.restore();
  }
  function sundaeStack(stage, ctx) {
    const W = 640, H = 400, CY = 322, SH = 21, R = 21;
    const [cv, g] = mkCanvas(stage, W, H);
    const P = Parts();
    let state = 'title', cone, stack = [], theta = 0, omega = 0, falling = [], order, served = 0, lives = 3, score = 0, spawnT, elapsed = 0, fly = [], best = hi(ctx, 'sundae'), msgT = 0, newBest = false, tick = 0, keys = {}, warnT = 0, flash = '';
    function newOrder() {
      const len = Math.min(3 + Math.floor(served / 2), 6);
      const pool = served < 2 ? 4 : 6;
      order = { list: Array.from({ length: len }, () => Math.floor(Math.random() * pool)), next: 0, wrong: 0 };
    }
    function start() {
      cone = { x: W / 2, tx: W / 2, vx: 0, acc: 0 }; stack = []; theta = 0; omega = 0; falling = []; served = 0; lives = 3; score = 0; spawnT = .6; elapsed = 0; fly = []; newBest = false;
      newOrder(); state = 'play'; ctx.sfx.play('G5 C6 E6 G6:2', { tempo: 520, type: 'square', vol: .07 });
    }
    function spawn() {
      const r = Math.random();
      let it;
      if (r < .1) it = { t: 'cherry' };
      else if (r < .2 && elapsed > 30) it = { t: 'pickle' }; // no pickles in the first 30s
      else {
        const need = order.list[order.next];
        const pool = served < 2 ? 4 : 6;
        it = { t: 'scoop', f: Math.random() < (elapsed < 30 ? .65 : .5) ? need : Math.floor(Math.random() * pool) };
      }
      // gentle start: slow scoops that land near the cone, speeding up after ~30s
      const near = elapsed < 30 && Math.random() < .6;
      it.x = near ? clamp(cone.x + rnd(-170, 170), 40, W - 40) : rnd(40, W - 40); it.y = -24;
      it.vy = (elapsed < 30 ? 85 + elapsed * 1.2 : Math.min(120 + (elapsed - 30) * 2, 230)) + rnd(0, 30); it.rot = rnd(-1, 1); it.vr = rnd(-2, 2);
      falling.push(it);
    }
    function topple(why) {
      lives--; ctx.sfx.splat(); ctx.sfx.lose();
      stack.forEach((f, i) => { const h = (i + 1) * SH; fly.push({ f, x: cone.x + Math.sin(theta) * h, y: CY - Math.cos(theta) * h, vx: Math.sign(theta || 1) * rnd(80, 260), vy: rnd(-200, -60), r: 0, vr: rnd(-6, 6) }); });
      stack = []; theta = 0; omega = 0; order.next = 0; order.wrong = 0;
      P.text(cone.x, CY - 80, why, '#e0218a');
      if (lives <= 0) { state = 'over'; msgT = 0; newBest = setHi(ctx, 'sundae', score); best = hi(ctx, 'sundae'); }
    }
    function serve() {
      const pts = 40 * order.list.length + (order.wrong ? 0 : 50);
      score += pts; served++;
      ctx.sfx.win(); P.add(cone.x, CY - stack.length * SH, 30, PASTELS, { ch: ['✦', '♥', '★'] });
      P.text(cone.x, CY - stack.length * SH - 30, 'Order Up! +' + pts, '#ff4f9a');
      if (!order.wrong) P.text(cone.x, CY - stack.length * SH - 6, 'Perfect!', '#36a99f');
      fly.push({ serve: true, stack: stack.slice(), x: cone.x, y: CY, vx: 520, vy: -360, r: 0, vr: 3 });
      stack = []; theta = 0; omega = 0;
      if (served >= 3) ctx.award('sundae', '🍨', 'Sundae Chef (3 orders)');
      newOrder();
    }
    // relative drag: put your finger anywhere (e.g. high up) and slide, so it never hides the cone
    let down = null;
    cv.addEventListener('pointerdown', e => {
      e.preventDefault();
      if (state === 'title' || (state === 'over' && msgT > .8)) { start(); return; }
      if (state === 'play') { const p = ctx.toLocal(cv, e); down = { x: p.x, tx: cone.tx }; }
    });
    cv.addEventListener('pointermove', e => {
      if (state !== 'play' || !down) return;
      const p = ctx.toLocal(cv, e); cone.tx = clamp(down.tx + (p.x - down.x) * 1.15, 30, W - 30);
    });
    cv.addEventListener('pointerup', () => down = null); cv.addEventListener('pointercancel', () => down = null);
    ctx.on(window, 'keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { keys[e.key] = 1; e.preventDefault(); } });
    ctx.on(window, 'keyup', e => { keys[e.key] = 0; });

    function update(dt) {
      tick += dt; P.update(dt);
      for (let i = fly.length - 1; i >= 0; i--) { const f = fly[i]; f.x += f.vx * dt; f.y += f.vy * dt; f.vy += (f.serve ? 300 : 900) * dt; f.r += f.vr * dt; if (f.y > H + 80 || f.x > W + 120 || f.x < -120) fly.splice(i, 1); }
      if (state === 'over') { msgT += dt; return; }
      if (state !== 'play') return;
      elapsed += dt;
      if (keys.ArrowLeft) cone.tx = clamp(cone.tx - 520 * dt, 30, W - 30);
      if (keys.ArrowRight) cone.tx = clamp(cone.tx + 520 * dt, 30, W - 30);
      const want = clamp((cone.tx - cone.x) * 12, -900, 900);
      const dv = clamp(want - cone.vx, -3200 * dt, 3200 * dt);
      cone.vx += dv; cone.acc = dv / Math.max(dt, 1e-3);
      cone.x = clamp(cone.x + cone.vx * dt, 24, W - 24);
      const n = stack.length;
      if (n) {
        const easy = elapsed < 30 ? .6 : 1;
        const alpha = -(24 - 1.2 * n) * theta - (elapsed < 30 ? 2.4 : 1.5) * omega - cone.acc * 0.0008 * (0.6 + n * 0.14) * easy + Math.sin(tick * 3.1) * 0.05 * n * easy;
        omega += alpha * dt; theta += omega * dt;
        if (Math.abs(theta) > .62) { topple('Toppled! Oh no!'); return; }
        if (n >= 10) { topple('Too tall! Timber!'); return; }
        if (Math.abs(theta) > .38) { warnT -= dt; if (warnT <= 0) { warnT = .25; ctx.sfx.tone(300 + Math.abs(theta) * 400, .06, { type: 'triangle', vol: .08 }); } }
      } else { theta *= .9; omega = 0; }
      spawnT -= dt;
      if (spawnT <= 0) { spawn(); spawnT = (elapsed < 30 ? 1.3 : Math.max(.6, 1.2 - (elapsed - 30) * .008)) * rnd(.85, 1.15); }
      const h = n * SH + 4;
      const topX = cone.x + Math.sin(theta) * h, topY = CY - Math.cos(theta) * h;
      for (let i = falling.length - 1; i >= 0; i--) {
        const it = falling[i];
        it.y += it.vy * dt; it.rot += it.vr * dt;
        const reach = elapsed < 30 ? 40 : 32; // forgiving catch width
        if (it.y >= topY - 26 && it.y <= topY + 14 && Math.abs(it.x - topX) < reach) {
          falling.splice(i, 1);
          const off = (it.x - topX) / reach;
          if (it.t === 'cherry') { score += 25; omega *= .3; theta *= .5; ctx.sfx.coin(); P.text(topX, topY - 30, 'Steady! +25', '#ff3f6f'); P.add(topX, topY, 10, ['#ff3f6f', '#fff']); continue; }
          if (it.t === 'pickle') { omega += (off || .5) * 2.2 + Math.sign(off || 1) * .6; ctx.sfx.error(); P.text(topX, topY - 30, 'EWW! Pickle!', '#3a9a3a'); lives--; flash = 'pickle'; msgT = .4; if (lives <= 0) { lives = 1; topple('Pickled!'); return; } continue; }
          stack.push(it.f);
          omega += off * (elapsed < 30 ? .5 : .9);
          if (it.f === order.list[order.next]) {
            order.next++; score += 5; ctx.sfx.pop(); ctx.sfx.tone(600 + order.next * 120, .1, { type: 'sine', vol: .12 });
            P.add(topX, topY - 10, 8, [FLAV[it.f].c, '#fff'], { ch: ['✦', '♥'] });
            if (order.next >= order.list.length) { serve(); return; }
          } else {
            order.wrong++; omega += Math.sign(off || (Math.random() - .5)) * .35; ctx.sfx.boing(); P.text(topX, topY - 30, 'Wrong flavor!', '#8068e0');
          }
          continue;
        }
        if (it.y > H + 20) {
          falling.splice(i, 1);
          if (it.t === 'scoop') { P.add(it.x, H - 14, 10, [FLAV[it.f].c, FLAV[it.f].d], { up: 40, max: 120 }); ctx.sfx.tone(120, .1, { type: 'sine', vol: .12, slide: 60 }); }
        }
      }
      if (flash) { msgT -= dt; if (msgT <= 0) flash = ''; }
    }
    function drawCone(x, y) {
      g.fillStyle = '#e9a956'; g.strokeStyle = '#b37a35'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(x - 24, y); g.lineTo(x + 24, y); g.lineTo(x, y + 58); g.closePath(); g.fill(); g.stroke();
      g.save(); g.clip(); g.strokeStyle = 'rgba(150,90,30,.6)'; g.lineWidth = 1.5;
      for (let i = -60; i < 60; i += 9) { g.beginPath(); g.moveTo(x + i, y); g.lineTo(x + i + 40, y + 60); g.stroke(); g.beginPath(); g.moveTo(x + i, y); g.lineTo(x + i - 40, y + 60); g.stroke(); }
      g.restore();
      g.fillStyle = '#f5c27a'; g.fillRect(x - 26, y - 4, 52, 8); g.strokeStyle = '#000'; g.lineWidth = 1.5; g.strokeRect(x - 26, y - 4, 52, 8);
    }
    function draw() {
      // parlor
      for (let x = 0; x < W; x += 40) { g.fillStyle = (x / 40) % 2 ? '#ffccee' : '#ffffff'; g.fillRect(x, 0, 40, H); }
      g.fillStyle = '#ff3399'; g.strokeStyle = '#000'; g.lineWidth = 2; for (let x = 0; x < W; x += 40) { g.beginPath(); g.arc(x + 20, 0, 22, 0, Math.PI); g.fill(); g.stroke(); }
      g.fillStyle = '#000'; g.fillRect(0, 370, W, 2); g.fillStyle = '#33cccc'; g.fillRect(0, 372, W, 28); g.fillStyle = '#99ffff'; g.fillRect(0, 372, W, 5);
      g.fillStyle = '#fff'; for (let x = 10; x < W; x += 60) g.fillRect(x, 384, 30, 4);
      // fly-offs
      for (const f of fly) {
        if (f.serve) { g.save(); g.translate(f.x, f.y); g.rotate(f.r * .2); drawCone(0, 0); f.stack.forEach((s, i) => drawScoop(g, s, 0, -(i + 1) * SH, R)); g.restore(); }
        else drawScoop(g, f.f, f.x, f.y, R, f.r);
      }
      if (state !== 'title') {
        // stack
        if (cone) {
          drawCone(cone.x, CY);
          stack.forEach((f, i) => { const h = (i + 1) * SH; drawScoop(g, f, cone.x + Math.sin(theta) * h, CY - Math.cos(theta) * h + 6, R, theta * (1 + i * .05)); });
          if (state === 'play' && stack.length === order.next && order.next === 0) txt(g, '▼', cone.x, CY - 30 - (Math.floor(tick * 4) % 2) * 4, 16, '#ff3399', '#000');
        }
        for (const it of falling) {
          if (it.t === 'scoop') drawScoop(g, it.f, it.x, it.y, R, it.rot * .3);
          else { g.save(); g.translate(it.x, it.y); g.rotate(it.rot); emo(g, it.t === 'cherry' ? '🍒' : '🥒', 0, 0, 30); g.restore(); }
        }
        P.draw(g);
        // order card
        const ow = 70 + order.list.length * 40;
        hudBox(g, 8, 8, ow, 64, '#ffffff');
        g.fillStyle = '#ff66cc'; rr(g, 11, 11, 60, 58, 9); g.fill();
        txt(g, 'ORDER', 41, 27, 14, '#fff', '#000', 'center', 'Verdana');
        txt(g, '#' + (served + 1), 41, 50, 20, '#ffff00', '#000');
        order.list.forEach((f, i) => {
          drawScoop(g, f, 92 + i * 40, 44, 14);
          if (i < order.next) txt(g, '✔', 100 + i * 40, 30, 20, '#00cc33', '#000');
          else if (i === order.next && Math.floor(tick * 4) % 2) { g.strokeStyle = '#ff0000'; g.lineWidth = 3; g.strokeRect(74 + i * 40, 24, 36, 40); }
        });
        // hud
        hudBox(g, W - 168, 8, 160, 56, '#ffffcc');
        txt(g, 'SCORE', W - 158, 23, 11, '#660099', null, 'left', 'Verdana');
        txt(g, String(score).padStart(5, '0'), W - 16, 24, 20, '#ff3399', null, 'right', "'VT323', monospace");
        txt(g, '♥'.repeat(Math.max(0, lives)) + '♡'.repeat(Math.max(0, 3 - lives)), W - 16, 47, 20, '#ff0066', null, 'right');
        // wobble meter: chunky GIF-style blocks
        const wv = Math.min(1, Math.abs(theta) / .62);
        hudBox(g, 10, 328, 124, 38, '#ffffff');
        txt(g, 'WOBBLE-O-METER', 72, 338, 9, '#660099', null, 'center', 'Verdana');
        for (let i = 0; i < 10; i++) { g.fillStyle = i < Math.round(wv * 10) ? (i > 6 ? '#ff0000' : i > 3 ? '#ffaa00' : '#00cc33') : '#dddddd'; g.fillRect(16 + i * 11, 346, 9, 13); }
        if (flash === 'pickle') { g.fillStyle = 'rgba(80,200,80,.25)'; g.fillRect(0, 0, W, H); }
      }
      if (state === 'title' || state === 'over') {
        g.fillStyle = '#ff3399'; for (let y = 0; y < H; y += 2) for (let x = (y / 2) % 2 * 2; x < W; x += 4) g.fillRect(x, y, 2, 2);
        panel(g, 120, 34, 400, 334, '#33cccc');
        if (state === 'title') {
          txt(g, 'Sundae Stack', W / 2, 80, 46, '#ff3399', '#000', 'center', LG);
          drawCone(W / 2, 196); [0, 2, 3].forEach((f, i) => drawScoop(g, f, W / 2 + (Math.floor(tick * 3) % 2 ? i * 2 : -i * 2), 190 - (i + 1) * SH + 6, R));
          txt(g, 'Slide your finger anywhere to move the cone.', W / 2, 270, 15, '#660099');
          txt(g, 'Catch the flavors on the ORDER card, in order!', W / 2, 290, 15, '#660099');
          gbtn(g, 240, 302, 160, 42, '▶ SCOOP!', '#66ffee', '#00aaaa', 22);
          txt(g, 'Best: ' + best, 462, 323, 13, '#666', null, 'center', 'Verdana');
        } else {
          txt(g, 'Shop Closed!', W / 2, 90, 46, '#9933cc', '#000', 'center', LG);
          txt(g, 'Orders served: ' + served, W / 2, 144, 20, '#006666');
          txt(g, 'Score: ' + score, W / 2, 184, 34, '#ff3399', '#000');
          txt(g, newBest ? '★ NEW HIGH SCORE! ★' : 'Best: ' + best, W / 2, 224, 18, newBest ? '#ff9900' : '#666');
          if (msgT > .8) gbtn(g, 220, 258, 200, 50, '↻ Play Again', '#ff99dd', '#ff3399', 22);
        }
      }
    }
    ctx.raf(dt => { update(dt); draw(); });
  }

  const GAMES = {
    mall: { fn: mallDash, w: 760, title: 'Mall Dash', icon: '&#9829;', bg: '#9933cc', color: '#fff', desc: 'Race through the Pocket Mall grabbing goodies before closing time. Dodge runaway carts!', how: 'Swipe on the maze, tap where you want to go, or use the arrow pad on the right. Clear the level to move up!', hk: 'mall', fmt: v => v || '--' },
    pool: { fn: poolPuzzle, title: 'Pool Party Puzzle', icon: '&#9733;', bg: '#00aaaa', color: '#fff', desc: 'Oh no! The Pocket Pool picture got all mixed up. Slide the tiles to fix it!', how: 'Tap a tile next to (or in line with) the empty space to slide it. Try 4x4 if you dare!', hk: 'pool3', fmt: v => v ? v + ' moves (3x3)' : '--' },
    sundae: { fn: sundaeStack, title: 'Sundae Stack', icon: '&#10047;', bg: '#ff3399', color: '#fff', desc: 'Catch falling scoops on your cone to fill customer orders. Don\'t let it wobble over!', how: 'Put your finger anywhere and slide left or right to move the cone. Move smooth to keep the stack steady!', hk: 'sundae', fmt: v => v || '--' }
  };
  const gameArt = {
    mall: `<svg viewBox="0 0 120 80"><rect x="6" y="20" width="108" height="56" rx="8" fill="#e9ddff" stroke="#8a62d0" stroke-width="3"/><path d="M6 20 L16 6 H104 L114 20Z" fill="#b48cff"/><path d="M10 22 h100 v10 h-100z" fill="#ff9ccd"/><path d="M10 22 h12 v10 h-12z M34 22 h12 v10 h-12z M58 22 h12 v10 h-12z M82 22 h12 v10 h-12z" fill="#fff"/><text x="60" y="18" font-family="Luckiest Guy" font-size="12" fill="#fff" text-anchor="middle">POCKET MALL</text><text x="30" y="64" font-size="22" text-anchor="middle">👜</text><text x="60" y="64" font-size="22" text-anchor="middle">👠</text><text x="90" y="64" font-size="22" text-anchor="middle">🛒</text></svg>`,
    pool: `<svg viewBox="0 0 120 80"><rect x="4" y="4" width="112" height="72" rx="16" fill="#fff" stroke="#2ea89c" stroke-width="3"/><rect x="12" y="12" width="96" height="56" rx="12" fill="#5fe0f0"/><path d="M12 30 h96 M12 50 h96 M44 12 v56 M76 12 v56" stroke="#fff" stroke-width="3"/><ellipse cx="30" cy="40" rx="12" ry="8" fill="none" stroke="#ff6fb5" stroke-width="6"/><circle cx="92" cy="58" r="8" fill="#ffe14d"/><rect x="76" y="50" width="32" height="18" fill="#3a8a90" opacity=".7"/></svg>`,
    sundae: `<svg viewBox="0 0 120 80"><path d="M48 46 L72 46 L60 78Z" fill="#e9a956" stroke="#b37a35" stroke-width="2"/><circle cx="60" cy="40" r="12" fill="#ff9ccd" stroke="#e0679f" stroke-width="2"/><circle cx="62" cy="24" r="12" fill="#a8f0cc" stroke="#4cc48a" stroke-width="2"/><circle cx="58" cy="9" r="11" fill="#9a5b34" stroke="#6b3b1e" stroke-width="2"/><text x="24" y="40" font-size="20" text-anchor="middle">🍒</text><circle cx="96" cy="30" r="9" fill="#fff3cf" stroke="#e5cf8a" stroke-width="2"/><path d="M96 44 v8 M92 48 l4 4 4 -4" stroke="#ff6fb5" stroke-width="2" fill="none"/></svg>`
  };
  function gamesIndex(page, ctx) {
    ctx.setTitle('Pocket Arcade - PocketPals.com');
    page.innerHTML = arcadeShell('', `
      <div class="pp-alobby">
        <div class="pp-amarq"><marquee scrollamount="5">&#9733; WELCOME TO THE POCKET ARCADE &#9733; Win stickers for your Sticker Book! &#9733; NEW GAME: Sundae Stack! &#9733; High scores are saved on YOUR computer &#9733;</marquee></div>
        <div class="pp-games">${Object.entries(GAMES).map(([k, G]) => `
          <div class="pp-gcard" style="--c:${G.bg}" data-go="/games/${k}" data-status="Play ${G.title}!">
            <div class="pp-gart">${gameArt[k]}</div>
            <b class="pp-gname">${G.title}</b>
            <p>${G.desc}</p>
            <div class="pp-gfoot"><span class="pp-gbest">HI-SCORE <b>${G.fmt(hi(ctx, G.hk))}</b></span><button class="pp-btn">&#9658; PLAY!</button></div>
          </div>`).join('')}</div>
        <div class="pp-gnote">Click on a game to play! &nbsp;Games need the <b>FlashPlay 6</b> plug-in. <a class="pp-a" data-pop="help">Having trouble?</a></div>
      </div>`);
    chrome(page, ctx, 'arcade');
  }
  function gamePage(page, ctx) {
    const key = ctx.path.split('/')[2];
    const G = GAMES[key];
    if (!G) { gamesIndex(page, ctx); return; }
    ctx.setTitle(G.title + ' - Pocket Arcade');
    page.innerHTML = arcadeShell(key, `
      <div class="pp-gamebox"><div class="pp-flash"></div></div>
      <div class="pp-gameinfo">
        <div class="pp-box pp-box-pink"><h3>${G.icon} How to Play</h3><div class="pp-boxin"><p>${G.how}</p><p>${ic('trophy', 13)} Your best: <b>${G.fmt(hi(ctx, G.hk))}</b></p></div></div>
        <div class="pp-box pp-box-teal"><h3>&raquo; Game Tips</h3><div class="pp-boxin"><p><a class="pp-a pp-tips">Printable instructions (opens in a new window)</a></p><p><a class="pp-a" data-go="/games">&laquo; Back to the Arcade Lobby</a></p></div></div>
      </div>`);
    chrome(page, ctx, 'arcade');
    page.querySelector('.pp-tips').onclick = () => popup(ctx, null, [G.title + ' Instructions', `<div class="pp-print"><b>${G.title}</b><p>${G.desc}</p><p><b>HOW TO PLAY:</b> ${G.how}</p><p><small>Print this page and keep it next to your computer!</small></p><button class="pp-btn pp-pop-ok">&#9113; Print</button></div>`]);
    const W = G.w || 640;
    ctx.flash(page.querySelector('.pp-flash'), { width: W, height: 400, title: G.icon + ' ' + G.title, bg: `repeating-conic-gradient(${shade(G.bg, .1)} 0 25%, ${G.bg} 0 50%) 0 0/24px 24px`, color: '#fff' })
      .then(stage => G.fn(stage, ctx));
  }

  /* ============================================================
     MEET THE PALS + snap-on fashion
     ============================================================ */
  function wardIcon(slot, o) {
    const c = o.c || '#ddd', d = o.c ? shade(o.c, -.25) : '#bbb';
    const st = `fill="${c}" stroke="${d}" stroke-width="1.6" stroke-linejoin="round"`;
    let s = '';
    if (slot === 'top') {
      if (o.s === 'tube') s = `<path d="M8 9 L22 9 L22 24 L8 24Z" ${st}/><path d="M15 20 c-3 -3 -5 0 0 3 c5 -3 3 -6 0 -3Z" fill="#fff"/>`;
      else if (o.s === 'ruffle') s = `<path d="M9 6 L21 6 L21 20 L9 20Z" ${st}/><path d="M7 20 q2 4 4 0 q2 4 4 0 q2 4 4 0 q2 4 4 0" ${st}/>`;
      else s = `<path d="M9 5 L3 10 L6 14 L9 12 L9 25 L21 25 L21 12 L24 14 L27 10 L21 5 Q15 8 9 5Z" ${st}/>${o.s === 'jacket' ? `<path d="M15 7 L15 25" stroke="${d}" stroke-width="1.5"/>` : ''}`;
    } else if (slot === 'bottom') {
      if (o.s === 'pants') s = `<path d="M9 4 L21 4 L23 27 L17 27 L15 12 L13 27 L7 27Z" ${st}/>`;
      else if (o.s === 'shorts') s = `<path d="M8 8 L22 8 L23 20 L16 20 L15 14 L14 20 L7 20Z" ${st}/>`;
      else if (o.s === 'tutu') s = `<path d="M10 8 L20 8 C28 12 28 20 22 20 C18 23 12 23 8 20 C2 20 2 12 10 8Z" ${st}/>`;
      else s = `<path d="M10 6 L20 6 L26 24 L4 24Z" ${st}/>`;
    } else if (slot === 'shoes') {
      if (o.s === 'boots') s = `<path d="M8 4 L16 4 L16 18 C22 18 26 21 26 25 L8 25Z" ${st}/>`;
      else if (o.s === 'skates') s = `<path d="M7 8 L16 8 L16 15 C22 15 25 17 25 21 L7 21Z" ${st}/><circle cx="10" cy="25" r="2.6" fill="#ff5fa8"/><circle cx="21" cy="25" r="2.6" fill="#ff5fa8"/>`;
      else s = `<path d="M6 14 L16 14 C22 14 26 17 26 22 L5 22 C4 18 4 16 6 14Z" ${st}/>${o.s === 'sandals' ? `<path d="M9 14 L13 21 M16 14 L12 21" stroke="#fff" stroke-width="1.4"/>` : ''}`;
    } else {
      if (o.s === 'none') s = `<path d="M9 9 L21 21 M21 9 L9 21" stroke="#c9b6d8" stroke-width="3" stroke-linecap="round"/>`;
      else if (o.s === 'bow') s = `<path d="M15 15 L4 8 L4 22Z M15 15 L26 8 L26 22Z" ${st}/><circle cx="15" cy="15" r="3.5" ${st}/>`;
      else if (o.s === 'cap') s = `<path d="M5 18 C5 6 22 6 22 18Z" ${st}/><path d="M18 17 L28 17 C28 20 24 21 18 20Z" ${st}/>`;
      else if (o.s === 'sunhat') s = `<ellipse cx="15" cy="19" rx="13" ry="4" ${st}/><path d="M8 18 C8 7 22 7 22 18Z" ${st}/><rect x="8" y="15" width="14" height="3" fill="#ff6fb5"/>`;
      else if (o.s === 'tiara') s = `<path d="M5 21 L7 9 L11 16 L15 6 L19 16 L23 9 L25 21Z" ${st}/><circle cx="15" cy="13" r="2" fill="#ff4f9a"/>`;
      else s = `<path d="M6 18 C6 4 24 4 24 18" fill="none" stroke="${d}" stroke-width="2.5"/><rect x="3" y="15" width="7" height="10" rx="3" ${st}/><rect x="20" y="15" width="7" height="10" rx="3" ${st}/>`;
    }
    return `<svg viewBox="0 0 30 30">${s}</svg>`;
  }
  const SLOTS = [['top', 'Tops'], ['bottom', 'Bottoms'], ['shoes', 'Shoes'], ['extra', 'Extras']];

  // members-only gate for the Friends Club ("Sign Up Now! It's FREE!")
  function clubGate(page, ctx) {
    ctx.setTitle('Friends Club - Members Only!');
    page.innerHTML = clubShell(`
      <div class="pp-gate">
        <div class="pp-box pp-box-aqua pp-gate-box">
          <h3>${ic('heart', 14)} MEMBERS ONLY!</h3>
          <div class="pp-boxin">
            <div class="pp-gate-row"><div class="pp-gate-pics">${PALS.map(p => `<span style="--c:${p.hex}">${figure(p, p.outfit, { head: true })}</span>`).join('')}</div>
            <div><p><b>The Friends Club is just for PocketPals members.</b> Members can dress up the friends in snap-on fashions, read their secret profiles and more!</p>
            <p class="pp-gate-free">Sign Up Now! It's <b>FREE!</b> ${burstNew('FREE!')}</p>
            <button class="pp-btn green pp-signup-btn">Sign Up! &#9829;</button> <button class="pp-btn teal pp-guest-btn">Enter as a Guest</button>
            <p><small>Ask your parents before signing up. Only pick a pretend <u>screen name</u> - never use your real name! <a class="pp-a" data-pop="privacy">Privacy Policy</a></small></p></div></div>
          </div>
        </div>
      </div>`, ctx);
    chrome(page, ctx, 'club');
    page.querySelector('.pp-signup-btn').onclick = async () => {
      const n = await ctx.prompt('Pick a pretend screen name for the Friends Club (no real names!):', 'SparkleGirl' + (10 + Math.floor(Math.random() * 89)));
      if (!n) return;
      ctx.store.set('member', n.replace(/[^A-Za-z0-9 _-]/g, '').slice(0, 16) || 'PocketFriend');
      ctx.sfx.win(); ctx.confetti(30);
      await ctx.alert('Welcome to the Friends Club! Your membership card is ready.');
      pals(page, ctx);
    };
    page.querySelector('.pp-guest-btn').onclick = () => { sessionStorage.setItem('pp.guest', '1'); ctx.sfx.pop(); pals(page, ctx); };
  }
  function pals(page, ctx) {
    if (!ctx.store.get('member', '') && sessionStorage.getItem('pp.guest') !== '1') { clubGate(page, ctx); return; }
    ctx.setTitle('Friends Club - Meet the Friends!');
    let cur = Math.max(0, PALS.findIndex(p => p.id === (ctx.params.pal || ctx.store.get('pal.cur', 'pippa'))));
    page.innerHTML = clubShell(`
      <div class="pp-pals">
        <div class="pp-paltabs">${PALS.map((p, i) => `<button class="pp-paltab" data-i="${i}" data-status="${p.name}" style="--c:${p.hex}">${figure(p, p.outfit, { head: true })}<small>${p.short}</small></button>`).join('')}</div>
        <div class="pp-palstage"><div class="pp-pedestal"></div><div class="pp-figwrap"></div><div class="pp-fx"></div>
          <button class="pp-btn orange pp-surprise">&#9733; Surprise Me!</button></div>
        <div class="pp-ward pp-box">
          <h3>${ic('dress', 14)} Snap-On Fashion! <small>tap to snap on rubbery clothes</small></h3>
          ${SLOTS.map(([k, n]) => `<div class="pp-wrow"><span>${n}</span><div class="pp-wopts" data-slot="${k}">${WARD[k].map((o, i) => `<button data-i="${i}" title="${o.n}">${wardIcon(k, o)}</button>`).join('')}</div></div>`).join('')}
        </div>
        <div class="pp-profile"></div>
      </div>
      <div class="pp-tip"><b class="pp-tag">CLUB TIP!</b> Click on a friend's picture to learn more about her. Tap the clothes to snap them on!</div>`, ctx);
    chrome(page, ctx, 'club');
    const figWrap = page.querySelector('.pp-figwrap');
    const fx = page.querySelector('.pp-fx');
    const prof = page.querySelector('.pp-profile');
    function draw(slot) {
      const p = PALS[cur], o = palOutfit(ctx, p);
      figWrap.innerHTML = figure(p, o);
      page.querySelector('.pp-palstage').style.setProperty('--c', p.hex);
      if (slot) {
        const el = figWrap.querySelector(slot === 'extra' ? '.pp-p-extra' : '.pp-p-' + slot);
        if (el) el.classList.add('snapin');
        figWrap.classList.remove('wiggle'); void figWrap.offsetWidth; figWrap.classList.add('wiggle');
      }
      page.querySelectorAll('.pp-wopts').forEach(row => row.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.i === o[row.dataset.slot])));
      page.querySelectorAll('.pp-paltab').forEach(b => b.classList.toggle('on', +b.dataset.i === cur));
    }
    function drawProfile() {
      const p = PALS[cur];
      prof.style.setProperty('--c', p.hex);
      prof.innerHTML = `<div class="pp-prof-bar">${ic('sparkle', 13)} FRIEND PROFILE</div><div class="pp-prof-name">${p.name}</div>
        <div class="pp-prof-q">"${esc(p.quote)}"</div>
        <dl>
          <dt>Fave Color</dt><dd><i style="background:${p.hex}"></i>${p.color}</dd>
          <dt>Hobby</dt><dd>${p.hobby}</dd>
          <dt>Pet</dt><dd>${p.pet}</dd>
          <dt>Birthday</dt><dd>${p.star} ${p.bday}</dd>
        </dl>
        <button class="pp-btn pp-hi">Say Hi! &#9993;</button>
        <a class="pp-a pp-facts">${p.short}'s Fun Facts! (opens in a new window)</a>`;
      prof.querySelector('.pp-facts').onclick = () => {
        const F = { pippa: ['Favorite food: strawberry pancakes', 'Can sing 47 songs by heart', 'Has 3 hairbrushes (one is a microphone)'], coco: ['Favorite food: sushi rolls', 'Can hold her breath for 30 seconds!', 'Owns 112 seashells'], mimi: ['Favorite food: mango smoothies', 'Has painted every wall in her room', 'Trades stickers on Saturdays'], sunny: ['Favorite food: chocolate chip cookies', 'Can skate backwards', 'Wants to be a baker AND an astronaut'] }[p.id];
        popup(ctx, null, [p.name + "'s Fun Facts", `<div class="pp-facts-pop" style="--c:${p.hex}"><div class="pp-facts-fig">${figure(p, palOutfit(ctx, p))}</div><div><b>${p.name}</b><ul>${F.map(f => `<li>${f}</li>`).join('')}<li>Birthday: ${p.bday}</li></ul><button class="pp-btn pp-pop-ok">Close Window</button></div></div>`]);
      };
      prof.querySelector('.pp-hi').onclick = () => {
        const lines = { pippa: ['OMG hiii!! Wanna sing karaoke? 🎤', 'Duchess says hi too! 🐰', 'Sparkle power!! ✨'], coco: ['Cannonball!!! 💦', 'I found a purple shell today!', 'Race you to the pool!'], mimi: ['I painted you a rainbow 🌈', 'Wanna swap stickers?', 'Pancake is napping on my sketchbook lol'], sunny: ['I just baked choc chip cookies!! 🍪', 'Skate party at 3!', 'Biscuit ate my homework. For real!'] }[p.id];
        ctx.sfx.imMsg(); ctx.toast(`<b style="color:${p.hex}">${p.short}:</b> ${pick(lines)}`);
        figWrap.classList.remove('hop'); void figWrap.offsetWidth; figWrap.classList.add('hop');
      };
    }
    const snapCount = () => { const n = ctx.store.get('snaps', 0) + 1; ctx.store.set('snaps', n); if (n >= 10) ctx.award('stylist', '👗', 'Snap-On Stylist'); };
    page.querySelectorAll('.pp-wopts').forEach(row => row.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const slot = row.dataset.slot, p = PALS[cur];
      const o = palOutfit(ctx, p); o[slot] = +b.dataset.i;
      ctx.store.set('outfit.' + p.id, o);
      snapSfx(ctx); ctx.timeout(() => ctx.sfx.pop(), 40);
      draw(slot);
      burst(fx, 90, slot === 'extra' ? 40 : slot === 'top' ? 110 : slot === 'bottom' ? 150 : 210, 9);
      snapCount();
    }));
    page.querySelectorAll('.pp-paltab').forEach(b => b.onclick = () => {
      cur = +b.dataset.i; ctx.store.set('pal.cur', PALS[cur].id);
      ctx.sfx.boing(); draw(); drawProfile();
      figWrap.classList.remove('hop'); void figWrap.offsetWidth; figWrap.classList.add('hop');
    });
    page.querySelector('.pp-surprise').onclick = () => {
      const p = PALS[cur];
      const o = { top: Math.floor(Math.random() * WARD.top.length), bottom: Math.floor(Math.random() * WARD.bottom.length), shoes: Math.floor(Math.random() * WARD.shoes.length), extra: Math.floor(Math.random() * WARD.extra.length) };
      ctx.store.set('outfit.' + p.id, o);
      ctx.sfx.sparkle(); snapSfx(ctx);
      draw('top'); ['top', 'bottom', 'shoes', 'extra'].forEach(s => { const el = figWrap.querySelector(s === 'extra' ? '.pp-p-extra' : '.pp-p-' + s); if (el) el.classList.add('snapin'); });
      burst(fx, 90, 120, 18); snapCount();
    };
    draw(); drawProfile();
  }

  /* ============================================================
     FRIENDSHIP BRACELET MAKER
     ============================================================ */
  const STRINGS = ['#ff6fb5', '#36c9bd', '#b48cff', '#ffd23f', '#ffffff', '#5c86e0'];
  const BEADC = ['#ff6fb5', '#ff2f8f', '#7fe0d8', '#2ea8d8', '#c79bff', '#8a62d0', '#ffe14d', '#ff9a3c', '#ffffff', '#4cc46b'];
  const BSHAPES = [['round', '●'], ['heart', '♥'], ['star', '★'], ['flower', '✿'], ['cube', '◆'], ['letter', 'ABC']];
  function beadSvg(b, x, y, rot) {
    const c = b.c;
    const st = `fill="${c}" stroke="#000" stroke-width="1.5"`;
    const hl = `<rect x="-6" y="-7" width="4" height="3" fill="#fff"/>`;
    let s;
    if (b.s === 'heart') s = `<path d="M0 11 C-14 2 -13 -10 -6 -10 C-3 -10 0 -7 0 -5 C0 -7 3 -10 6 -10 C13 -10 14 2 0 11Z" ${st}/>${hl}`;
    else if (b.s === 'star') s = `<path d="${starPath(0, 1, 14, 6.5)}" ${st} stroke-linejoin="round"/>${hl}`;
    else if (b.s === 'flower') s = `${[0, 72, 144, 216, 288].map(a => `<circle cx="${(Math.cos(a * Math.PI / 180) * 7).toFixed(1)}" cy="${(Math.sin(a * Math.PI / 180) * 7).toFixed(1)}" r="5.5" ${st}/>`).join('')}<circle r="4.5" fill="#ffe14d" stroke="#000" stroke-width="1.2"/>`;
    else if (b.s === 'cube') s = `<rect x="-9" y="-9" width="18" height="18" rx="3" ${st} transform="rotate(45)"/>${hl}`;
    else if (b.s === 'letter') { s = `<rect x="-11" y="-11" width="22" height="22" rx="2" fill="#fff" stroke="#000" stroke-width="1.5"/><text y="1" text-anchor="middle" dominant-baseline="central" font-family="Verdana" font-weight="700" font-size="14" fill="${c === '#ffffff' ? '#ff4f9a' : c}">${esc(b.l)}</text>`; rot = 0; }
    else s = `<circle r="11" ${st}/>${hl}`;
    return `<g class="pp-bead" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})"><g>${s}</g></g>`;
  }
  // arc-length sampled ellipse
  const ELL = (() => {
    const cx = 190, cy = 120, rx = 152, ry = 86, N = 720, pts = [];
    let L = 0, px, py;
    for (let i = 0; i <= N; i++) { // start at bottom (90deg), going clockwise in screen coords = increasing angle
      const a = Math.PI / 2 + i / N * Math.PI * 2;
      const x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry;
      if (i) L += Math.hypot(x - px, y - py);
      pts.push({ x, y, a, L }); px = x; py = y;
    }
    return { pts, L, cx, cy, rx, ry };
  })();
  function ellAt(s) { // s: arc length from bottom, may be negative
    const L = ELL.L; s = ((s % L) + L) % L;
    let lo = 0, hi2 = ELL.pts.length - 1;
    while (lo < hi2) { const m = (lo + hi2) >> 1; if (ELL.pts[m].L < s) lo = m + 1; else hi2 = m; }
    const p = ELL.pts[lo];
    const tang = Math.atan2(Math.cos(p.a) * ELL.ry, -Math.sin(p.a) * ELL.rx) * 180 / Math.PI;
    return { x: p.x, y: p.y, rot: tang };
  }
  const MAXB = 18, BSP = 27;
  function braceletSvg(d, big = true) {
    const n = d.beads.length;
    const sc = d.str, dk = shade(sc === '#ffffff' ? '#dddddd' : sc, -.2);
    const beads = d.beads.map((b, i) => { const p = ellAt((i - (n - 1) / 2) * BSP); return beadSvg(b, p.x, p.y, p.rot); }).join('');
    return `<svg class="pp-bsvg" viewBox="0 0 380 240">
      <ellipse cx="${ELL.cx}" cy="${ELL.cy}" rx="${ELL.rx}" ry="${ELL.ry}" fill="none" stroke="${dk}" stroke-width="7"/>
      <ellipse cx="${ELL.cx}" cy="${ELL.cy}" rx="${ELL.rx}" ry="${ELL.ry}" fill="none" stroke="${sc}" stroke-width="4" stroke-dasharray="5 3"/>
      <g transform="translate(${ELL.cx} ${ELL.cy - ELL.ry})"><circle r="9" fill="#ffe7a3" stroke="#d9a92f" stroke-width="2.5"/><circle r="4" fill="#fff"/>
      <path d="M-4 8 C-10 22 -18 26 -14 32 M4 8 C10 22 18 26 14 32" stroke="${sc}" stroke-width="3" fill="none" stroke-linecap="round"/></g>
      ${beads}
      ${big && !n ? `<text x="190" y="128" text-anchor="middle" font-family="Comic Neue" font-weight="700" font-size="17" fill="#9933cc">Tap a bead color to start stringing!</text>` : ''}
    </svg>`;
  }
  function bracelet(page, ctx) {
    ctx.setTitle('PocketPals.com - Friendship Bracelet Maker');
    const d = ctx.store.get('bracelet', { str: STRINGS[0], beads: [] });
    let shape = 'round';
    page.innerHTML = shell('/bracelet', `
      <div class="pp-brace">
        <div class="pp-bstage"><div class="pp-btitle">Friendship Bracelet Maker</div><div class="pp-bview"></div><div class="pp-bcount"></div><div class="pp-fx"></div></div>
        <div class="pp-bctl">
          <div class="pp-lbl">1. Pick your string</div>
          <div class="pp-bstrings">${STRINGS.map(c => `<button data-c="${c}" style="--c:${c}"></button>`).join('')}</div>
          <div class="pp-lbl">2. Pick a bead shape</div>
          <div class="pp-bshapes">${BSHAPES.map(([k, g]) => `<button data-s="${k}">${g}</button>`).join('')}</div>
          <div class="pp-lbl">3. Tap a color to add a bead!</div>
          <div class="pp-bcolors">${BEADC.map(c => `<button data-c="${c}" style="--c:${c}"></button>`).join('')}</div>
          <div class="pp-bacts"><button class="pp-btn orange pp-undo">&#8630; Undo</button><button class="pp-btn purple pp-clear">&#10006; Clear</button><button class="pp-btn big pp-send">${ic('mail', 18)} Send to a Pal!</button></div>
        </div>
        <div class="pp-modal hidden"></div>
      </div>`);
    chrome(page, ctx, 'main');
    const view = page.querySelector('.pp-bview'), fx = page.querySelector('.pp-fx'), modal = page.querySelector('.pp-modal');
    const save = () => ctx.store.set('bracelet', d);
    function draw(popLast) {
      view.innerHTML = braceletSvg(d);
      page.querySelector('.pp-bcount').textContent = `${d.beads.length} / ${MAXB} beads`;
      page.querySelectorAll('.pp-bstrings button').forEach(b => b.classList.toggle('on', b.dataset.c === d.str));
      page.querySelectorAll('.pp-bshapes button').forEach(b => b.classList.toggle('on', b.dataset.s === shape));
      page.querySelectorAll('.pp-bcolors button').forEach(b => b.dataset.shape = shape);
      if (popLast) { const bs = view.querySelectorAll('.pp-bead'); const last = bs[bs.length - 1]; if (last) last.classList.add('pop'); }
    }
    function addBead(b) {
      if (d.beads.length >= MAXB) { ctx.sfx.error(); ctx.toast('Your bracelet is full! Send it to a pal 💌'); return false; }
      d.beads.push(b); save(); draw(true);
      const n = d.beads.length;
      const p = ellAt(((n - 1) - (n - 1) / 2) * BSP);
      const vr = view.getBoundingClientRect(), sr = fx.parentNode.getBoundingClientRect(), sc = sr.width / fx.parentNode.offsetWidth;
      const vw = view.offsetWidth, vh = view.offsetHeight, k = Math.min(vw / 380, vh / 240);
      const vx = (vr.left - sr.left) / sc + (vw - 380 * k) / 2, vy = (vr.top - sr.top) / sc + (vh - 240 * k) / 2;
      burst(fx, vx + p.x * k, vy + p.y * k, 6);
      ctx.sfx.tone(700 + n * 40, .06, { type: 'sine', vol: .15 }); ctx.sfx.tone(1400 + n * 60, .05, { type: 'triangle', vol: .08, delay: .04 });
      return true;
    }
    page.querySelectorAll('.pp-bstrings button').forEach(b => b.onclick = () => { d.str = b.dataset.c; save(); ctx.sfx.click(); draw(); });
    page.querySelectorAll('.pp-bshapes button').forEach(b => b.onclick = async () => {
      shape = b.dataset.s; ctx.sfx.click(); draw();
      if (shape === 'letter') {
        const w = await ctx.prompt('Type a name or word for your letter beads! (up to 8 letters)', 'BFF');
        if (w) { const col = pick(BEADC.slice(0, 8)); w.toUpperCase().replace(/[^A-Z0-9♥]/g, '').slice(0, 8).split('').forEach(l => addBead({ s: 'letter', c: col, l })); }
        shape = 'round'; draw();
      }
    });
    page.querySelectorAll('.pp-bcolors button').forEach(b => b.onclick = () => {
      if (shape === 'letter') shape = 'round';
      addBead({ s: shape, c: b.dataset.c });
    });
    page.querySelector('.pp-undo').onclick = () => { if (d.beads.pop()) { save(); draw(); ctx.sfx.tone(300, .08, { type: 'sine', vol: .15, slide: 150 }); } };
    page.querySelector('.pp-clear').onclick = async () => { if (d.beads.length && await ctx.confirm('Slide all the beads off your bracelet?')) { d.beads = []; save(); draw(); ctx.sfx.whoosh(); } };
    page.querySelector('.pp-send').onclick = () => {
      if (d.beads.length < 3) { ctx.sfx.error(); ctx.alert('Add at least 3 beads before you send your bracelet!'); return; }
      ctx.sfx.pop();
      let to = 0, msg = 0;
      const MSGS = ['BFFs 4-Ever! ♥', 'You\'re the coolest!', 'Happy Birthday!!', 'Thanks for being my pal!', 'Sparkle on, girl!'];
      modal.classList.remove('hidden');
      modal.innerHTML = `<div class="pp-ecard">
        <div class="pp-ecard-h"><span>${ic('mail', 16)} Send a Bracelet E-Card!</span><b class="pp-x">&#10006;</b></div>
        <div class="pp-ecard-b">
          <div class="pp-ecard-prev">${braceletSvg(d, false)}</div>
          <div class="pp-ecard-f">
            <div class="pp-lbl">To:</div>
            <div class="pp-eto">${PALS.map((p, i) => `<button data-i="${i}" style="--c:${p.hex}">${figure(p, palOutfit(ctx, p), { head: true })}<small>${p.short}</small></button>`).join('')}</div>
            <div class="pp-lbl">Message:</div>
            <div class="pp-emsg">${MSGS.map((m, i) => `<button data-i="${i}">${m}</button>`).join('')}</div>
            <button class="pp-btn green pp-go">Send it! &#9993;</button>
          </div>
        </div></div>`;
      const sync = () => { modal.querySelectorAll('.pp-eto button').forEach(b => b.classList.toggle('on', +b.dataset.i === to)); modal.querySelectorAll('.pp-emsg button').forEach(b => b.classList.toggle('on', +b.dataset.i === msg)); };
      sync();
      modal.querySelector('.pp-x').onclick = () => { modal.classList.add('hidden'); ctx.sfx.click(); };
      modal.querySelectorAll('.pp-eto button').forEach(b => b.onclick = () => { to = +b.dataset.i; ctx.sfx.click(); sync(); });
      modal.querySelectorAll('.pp-emsg button').forEach(b => b.onclick = () => { msg = +b.dataset.i; ctx.sfx.click(); sync(); });
      modal.querySelector('.pp-go').onclick = () => {
        const p = PALS[to];
        const card = modal.querySelector('.pp-ecard');
        card.innerHTML = `<div class="pp-sending"><div class="pp-env">${ic('mail', 60)}</div><div class="pp-sbar"><div></div></div><p>Sending to <b>${p.short}</b>'s PocketPals mailbox...</p></div>`;
        ctx.sfx.whoosh();
        ctx.timeout(() => ctx.sfx.modem ? ctx.sfx.tone(1200, .3, { type: 'sine', vol: .05 }) : 0, 300);
        ctx.timeout(() => {
          const replies = { pippa: 'OMG it\'s SO cute!!! I\'m wearing it RIGHT NOW!! ♥♥♥', coco: 'Whoa!! It matches my swimsuit! Thanks bestie!! 🐚', mimi: 'It\'s like a tiny rainbow painting!! I love love LOVE it!', sunny: 'This is sweeter than my cookies!! Making you one back!! ☀️' };
          card.innerHTML = `<div class="pp-sent">
            <div class="pp-sent-h">&#10004; Bracelet Sent!</div>
            <div class="pp-sent-b"><div class="pp-sent-fig">${figure(p, palOutfit(ctx, p))}</div>
            <div><p>Your bracelet e-card <i>"${esc(MSGS[msg])}"</i> was delivered to <b style="color:${p.hex}">${p.name}</b>!</p>
            <div class="pp-reply"><b>${p.short} says:</b> ${replies[p.id]}</div>
            <button class="pp-btn pp-ok">Yay! &#9829;</button></div></div></div>`;
          ctx.sfx.imMsg(); ctx.sfx.win(); ctx.confetti(50);
          const n = ctx.store.get('sent', 0) + 1; ctx.store.set('sent', n);
          ctx.award('bracelet', '📿', 'Friendship Bracelet Sent');
          card.querySelector('.pp-ok').onclick = () => { modal.classList.add('hidden'); ctx.sfx.click(); };
        }, 1900);
      };
    };
    draw();
  }

  /* ============================================================
     PARENTS + COLLECT THE TOYS
     ============================================================ */
  function parents(page, ctx) {
    ctx.setTitle('PocketPals.com - Parents & Toys');
    const toys = [
      ['heart', '#ff8fc8', '#cc0099', 'Heart Bedroom Compact', 'Pippa\'s room with a snap-shut heart lid, tiny vanity and loveseat!', 'Ages 4+'],
      ['star', '#ffd84d', '#cc9900', 'Starlight Cafe Compact', 'Serve sundaes at the cutest cafe in Pocket Town. Includes Sunny!', 'Ages 4+'],
      ['shell', '#5fd8d0', '#009999', 'Seashell Pool Deck', 'A shell that opens to a sparkly pool with a real water slide*!', 'Ages 4+']
    ];
    page.innerHTML = shell('/parents', `
      <div class="pp-par">
        <div class="pp-box pp-box-lilac pp-par-note">
          <h3>${ic('parent', 14)} A Note for Parents</h3>
          <div class="pp-boxin">
            <p><b>Welcome, Moms &amp; Dads!</b> PocketPals.com is a safe, fun place for girls ages 4-10 to play games, decorate rooms and make friendship bracelets.</p>
            <p>&raquo; We never ask kids for their last name, address or phone number.</p>
            <p>&raquo; Bracelet e-cards are only sent to the PocketPals friends &mdash; never to real e-mail addresses.</p>
            <p>&raquo; Game scores are saved only on <i>your</i> computer.</p>
            <p><a class="pp-a pp-print">Print a Pocket Town coloring page!</a></p>
          </div>
        </div>
        <div class="pp-box pp-box-pink pp-par-toys">
          <h3>${ic('star', 14)} Collect Them All! ${burstNew()}</h3>
          <div class="pp-toys">${toys.map(([sh, c, d, n, t, a]) => `<div class="pp-toy"><span class="pp-toy-art">${emblem(sh, c, d)}</span><b>${n}</b><p>${t}</p><small>${a} &middot; <a class="pp-a pp-buy">Where to buy</a></small></div>`).join('')}</div>
          <div class="pp-fine">*Water slide is pretend. Dolls and accessories sold separately. Small parts &mdash; not for children under 3. Batteries not included.</div>
        </div>
      </div>`);
    chrome(page, ctx, 'main');
    page.querySelectorAll('.pp-buy').forEach(b => b.onclick = () => { ctx.sfx.ding(); ctx.alert('Look for PocketPals compacts in the toy aisle at your favorite store!'); });
    page.querySelector('.pp-print').onclick = () => { ctx.sfx.click(); ctx.alert('Your printer is warming up... (Pretend! Ask a grown-up to help you print.)'); };
  }

  /* ---------- Site Map, Guestbook, Under Construction ---------- */
  function sitemap(page, ctx) {
    ctx.setTitle('PocketPals.com - Site Map');
    const L = (go, t) => `<a class="pp-a" data-go="${go}">${t}</a>`;
    page.innerHTML = shell('/sitemap', `
      <div class="pp-box pp-box-lilac pp-plain"><h3>${ic('star', 14)} Site Map</h3><div class="pp-boxin">
        <p>Can't find what you're looking for? Here is <b>everything</b> on PocketPals.com!</p>
        <ul class="pp-tree">
          <li>${L('/', 'PocketPals Home (Pocket Town)')}<ul>
            <li>${L('/room', 'Pocket Room Designer')}</li>
            <li>${L('/bracelet', 'Friendship Bracelet Maker')}<ul><li>Bracelet E-Cards</li><li>${L('/contest', 'Bracelet Contest')} <i>(coming soon!)</i></li></ul></li>
            <li>${L('/guestbook', 'Guestbook')}</li></ul></li>
          <li>${L('/games', 'Pocket Arcade')}<ul>${Object.entries(GAMES).map(([k, G]) => `<li>${L('/games/' + k, G.title)}</li>`).join('')}</ul></li>
          <li>${L('/pals', 'Friends Club')} <i>(members only)</i><ul>${PALS.map(p => `<li>${L('/pals?pal=' + p.id, p.name)}</li>`).join('')}</ul></li>
          <li>${L('/parents', 'Parents &amp; Toys')}<ul><li>A Note for Parents</li><li>Collect Them All!</li><li><a class="pp-a" data-pop="privacy">Privacy Policy</a></li></ul></li>
        </ul></div></div>`);
    chrome(page, ctx, 'main');
  }
  const GB_SEED = [
    ['Kayla_Rox', 'Rhode Island', 'i LOVE this site!!!! pippa is my fav!!! &hearts;&hearts;&hearts;', '03/14/2003'],
    ['BFF_Jess', 'Ohio', 'mall dash is sooo hard but fun. I got to level 3!!', '03/11/2003'],
    ['princess_em', 'Texas', 'can u make a horse compact?? plz plz plz', '03/09/2003'],
    ['SunnyFan88', 'Ontario', 'Hi from Canada!! cool site :)', '03/02/2003'],
    ['lil_mermaid', 'Florida', 'coco is the best swimmer ever. i made her a bracelet!', '02/27/2003']
  ];
  function guestbook(page, ctx) {
    ctx.setTitle('PocketPals.com - Sign our Guestbook!');
    const mine = ctx.store.get('gb', []);
    const MSG = ['I LOVE PocketPals!!!', 'This site is SO cute!', 'Please make more games!', 'Pippa is my favorite!', 'Coco rules!', 'Mimi is the coolest!', 'Sunny is my BFF!', 'Hi everybody!!'];
    page.innerHTML = shell('/guestbook', `
      <div class="pp-gb">
        <div class="pp-box pp-box-pink pp-gb-form"><h3>${ic('mail', 14)} Sign our Guestbook!</h3><div class="pp-boxin">
          <p>Screen name:<br><input class="pp-in pp-gb-name" maxlength="14" value="${esc(ctx.store.get('member', ''))}"></p>
          <p>Where are you from?<br><select class="pp-in pp-gb-from">${['Pocket Town', 'USA', 'Canada', 'UK', 'Australia', 'Somewhere else!'].map(x => `<option>${x}</option>`).join('')}</select></p>
          <p>Message:<br><select class="pp-in pp-gb-msg">${MSG.map(m => `<option>${m}</option>`).join('')}</select></p>
          <button class="pp-btn pp-gb-sign">Sign it! &#9998;</button>
          <p><small>Please don't put your real name or address! Messages are checked by the webmaster.</small></p></div></div>
        <div class="pp-box pp-box-teal pp-gb-list"><h3>${ic('heart', 14)} Guestbook Entries <small>(<span class="pp-gb-n">${GB_SEED.length + mine.length}</span> signatures!)</small></h3>
          <div class="pp-boxin pp-scroll pp-gb-entries"></div></div>
      </div>`);
    chrome(page, ctx, 'main');
    const list = page.querySelector('.pp-gb-entries');
    const draw = () => { page.querySelector('.pp-gb-n').textContent = GB_SEED.length + mine.length; list.innerHTML = mine.concat(GB_SEED.map(e => ({ n: e[0], f: e[1], m: e[2], d: e[3] }))).map((e, i) => `<div class="pp-gb-e"><b>${esc(e.n)}</b> <small>from ${esc(e.f)} - ${e.d}</small><br>${i < mine.length ? esc(e.m) : e.m}</div><hr>`).join(''); };
    draw();
    page.querySelector('.pp-gb-sign').onclick = () => {
      const n = page.querySelector('.pp-gb-name').value.replace(/[^A-Za-z0-9 _-]/g, '').trim();
      if (!n) { ctx.sfx.error(); ctx.alert('Please type a screen name!'); return; }
      const d = new Date(); const ds = `${String(d.getMonth() + 1).padStart(2, '0')}/${String(d.getDate()).padStart(2, '0')}/2003`;
      mine.unshift({ n, f: page.querySelector('.pp-gb-from').value, m: page.querySelector('.pp-gb-msg').value, d: ds });
      ctx.store.set('gb', mine.slice(0, 20)); ctx.sfx.ding(); draw(); list.scrollTop = 0;
      ctx.toast('Thanks for signing our guestbook! &#9829;');
    };
  }
  function contest(page, ctx) {
    ctx.setTitle('PocketPals.com - Bracelet Contest');
    page.innerHTML = shell('/contest', `
      <div class="pp-box pp-box-lilac pp-plain pp-uc-page"><h3>${ic('bracelet', 14)} Bracelet Contest</h3><div class="pp-boxin">
        <div class="pp-uc-sign"><span>&#9888;</span><b>UNDER CONSTRUCTION</b><span>&#9888;</span></div>
        <p><b>This section is coming soon!</b> Our elves are busy stringing beads. Check back in April 2003 for the BIG Friendship Bracelet Contest!</p>
        <p>In the meantime, <a class="pp-a" data-go="/bracelet">practice making bracelets</a> or <a class="pp-a" data-go="/guestbook">sign our guestbook</a>.</p>
        <p><a class="pp-a" data-go="/">&laquo; Back to the Main Page</a></p></div></div>`);
    chrome(page, ctx, 'main');
  }

  /* ============================================================ */
  Web.registerSite({
    id: 'pocketpals',
    domain: 'pocketpals.com',
    title: 'PocketPals.com - Tiny Worlds, BIG Fun!',
    favicon: '🐚',
    bookmark: { label: 'PocketPals', order: 3 },
    width: 800,
    stickerCount: 8,
    blurb: 'Pop open the heart compact and play in Pocket Town!',
    keywords: 'pocket,pals,compact,tiny,dolls,playset,dress up,fashion,room,decorate,design,mall,pool,puzzle,ice cream,sundae,bracelet,friendship,bff,girls,games',
    pages: {
      '/': home,
      '/room': room,
      '/games': gamesIndex,
      '/games/*': gamePage,
      '/pals': pals,
      '/bracelet': bracelet,
      '/parents': parents,
      '/sitemap': sitemap,
      '/guestbook': guestbook,
      '/contest': contest
    }
  });
})();
