/* PuddleKids.org — an original homage to early-2000s public-TV kids' sites.
   Cast: Pip the frog, Wanda Wombat, Captain Cloud, Glo the firefly and the Letter Bugs. */
(function () {
  'use strict';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ri = (a, b) => Math.floor(rnd(a, b + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const rd = () => (-Math.random() * 4).toFixed(2) + 's';
  const cap = s => s[0].toUpperCase() + s.slice(1);
  const CHEERS = ['Great job!', 'Super-duper!', 'You did it!', 'Ribbit-tastic!', 'Way to go!', 'Hoppy hooray!', 'Awesome!', 'Fantastic!', 'You\'re a star!'];
  const retrigger = (el, cls) => { el.classList.remove(cls); el.getBoundingClientRect(); el.classList.add(cls); };

  /* ================= THE CAST (SVG, centered at 0,0, about 100 units tall) ================= */
  function pip() {
    const G = '#5fd85f', D = '#1b5e20', d = rd();
    return `<g class="pk-c">
      <ellipse cx="-22" cy="47" rx="15" ry="6" fill="#3fae3f" stroke="${D}" stroke-width="3"/>
      <ellipse cx="22" cy="47" rx="15" ry="6" fill="#3fae3f" stroke="${D}" stroke-width="3"/>
      <ellipse cx="0" cy="28" rx="29" ry="21" fill="#4cc94c" stroke="${D}" stroke-width="3"/>
      <ellipse cx="0" cy="33" rx="17" ry="12" fill="#e2ffb8"/>
      <ellipse cx="0" cy="-2" rx="40" ry="23" fill="${G}" stroke="${D}" stroke-width="3"/>
      <circle cx="-19" cy="-20" r="14" fill="${G}" stroke="${D}" stroke-width="3"/>
      <circle cx="19" cy="-20" r="14" fill="${G}" stroke="${D}" stroke-width="3"/>
      <ellipse cx="0" cy="-1" rx="37" ry="20" fill="${G}"/>
      <circle cx="-19" cy="-21" r="9.5" fill="#fff"/><circle cx="19" cy="-21" r="9.5" fill="#fff"/>
      <circle cx="-17" cy="-20" r="5" fill="#111"/><circle cx="21" cy="-20" r="5" fill="#111"/>
      <circle cx="-15.5" cy="-22" r="1.7" fill="#fff"/><circle cx="22.5" cy="-22" r="1.7" fill="#fff"/>
      <ellipse class="pk-lid" style="animation-delay:${d}" cx="-19" cy="-21" rx="10.5" ry="10.5" fill="${G}"/>
      <ellipse class="pk-lid" style="animation-delay:${d}" cx="19" cy="-21" rx="10.5" ry="10.5" fill="${G}"/>
      <circle cx="-5" cy="-6" r="1.6" fill="${D}"/><circle cx="5" cy="-6" r="1.6" fill="${D}"/>
      <path d="M-22 2 Q0 19 22 2" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-28" cy="6" r="5" fill="#ff9ab8" opacity=".75"/><circle cx="28" cy="6" r="5" fill="#ff9ab8" opacity=".75"/>
      <path d="M-21 15 Q0 25 21 15 L18 23 Q0 31 -18 23Z" fill="#ff4b3a" stroke="#9c1b10" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M8 23 l11 13 l-13 -2Z" fill="#ff4b3a" stroke="#9c1b10" stroke-width="2.5" stroke-linejoin="round"/>
    </g>`;
  }
  function wanda() {
    const B = '#b07f5a', D = '#4a2c17', d = rd();
    return `<g class="pk-c">
      <ellipse cx="-15" cy="48" rx="13" ry="6" fill="#7a4e2e" stroke="${D}" stroke-width="3"/>
      <ellipse cx="15" cy="48" rx="13" ry="6" fill="#7a4e2e" stroke="${D}" stroke-width="3"/>
      <ellipse cx="0" cy="24" rx="31" ry="26" fill="#a0714f" stroke="${D}" stroke-width="3"/>
      <path d="M-28 22 Q0 30 28 22 L27 38 Q0 56 -27 38Z" fill="#8e5cf0" stroke="#3d1f8a" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M-18 22 L-14 7 M18 22 L14 7" stroke="#8e5cf0" stroke-width="6" stroke-linecap="round"/>
      <circle cx="-14" cy="9" r="3" fill="#ffd23f"/><circle cx="14" cy="9" r="3" fill="#ffd23f"/>
      <circle cx="-8" cy="38" r="3.5" fill="#ff4fa3"/><circle cx="6" cy="44" r="3" fill="#2fb8ff"/><circle cx="12" cy="34" r="2.5" fill="#ffd23f"/>
      <path d="M27 18 L47 0" stroke="#c98b4a" stroke-width="4" stroke-linecap="round"/>
      <path d="M47 0 l6 -8" stroke="#ff4fa3" stroke-width="8" stroke-linecap="round"/>
      <circle cx="28" cy="18" r="7" fill="#a0714f" stroke="${D}" stroke-width="2.5"/>
      <circle cx="-23" cy="-34" r="10" fill="${B}" stroke="${D}" stroke-width="3"/><circle cx="-23" cy="-34" r="5" fill="#e89a9a"/>
      <circle cx="23" cy="-34" r="10" fill="${B}" stroke="${D}" stroke-width="3"/><circle cx="23" cy="-34" r="5" fill="#e89a9a"/>
      <ellipse cx="0" cy="-14" rx="31" ry="26" fill="${B}" stroke="${D}" stroke-width="3"/>
      <ellipse cx="0" cy="-3" rx="17" ry="12" fill="#e7c9a5"/>
      <ellipse cx="0" cy="-9" rx="9" ry="6" fill="#3a2416"/><ellipse cx="-3" cy="-11" rx="3" ry="1.6" fill="#fff" opacity=".6"/>
      <circle cx="-12" cy="-21" r="5" fill="#111"/><circle cx="12" cy="-21" r="5" fill="#111"/>
      <circle cx="-10.5" cy="-23" r="1.6" fill="#fff"/><circle cx="13.5" cy="-23" r="1.6" fill="#fff"/>
      <circle class="pk-lid" style="animation-delay:${d}" cx="-12" cy="-21" r="6" fill="${B}"/><circle class="pk-lid" style="animation-delay:${d}" cx="12" cy="-21" r="6" fill="${B}"/>
      <path d="M-6 3 Q0 9 6 3" fill="none" stroke="${D}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="-20" cy="-6" r="4.5" fill="#ff9ab8" opacity=".7"/><circle cx="20" cy="-6" r="4.5" fill="#ff9ab8" opacity=".7"/>
      <path d="M-26 -33 Q-8 -56 25 -41 Q6 -31 -26 -33Z" fill="#ff3b30" stroke="#8a1410" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="3" cy="-48" r="3.5" fill="#ff3b30" stroke="#8a1410" stroke-width="2"/>
    </g>`;
  }
  function cloud() {
    const P = [[-28, 10, 18], [28, 10, 18], [-13, -6, 22], [14, -8, 22], [0, 16, 21], [-18, 22, 14], [18, 22, 14]], d = rd();
    return `<g class="pk-c">
      ${P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2] + 3}" fill="#4f86c9"/>`).join('')}
      ${P.map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#fff"/>`).join('')}
      <ellipse cx="-8" cy="-14" rx="10" ry="5" fill="#e6f4ff"/>
      <ellipse cx="-10" cy="5" rx="3.6" ry="5.5" fill="#1d2a55"/><ellipse cx="10" cy="5" rx="3.6" ry="5.5" fill="#1d2a55"/>
      <circle cx="-9" cy="3" r="1.3" fill="#fff"/><circle cx="11" cy="3" r="1.3" fill="#fff"/>
      <ellipse class="pk-lid" style="animation-delay:${d}" cx="-10" cy="5" rx="4.5" ry="6.5" fill="#fff"/><ellipse class="pk-lid" style="animation-delay:${d}" cx="10" cy="5" rx="4.5" ry="6.5" fill="#fff"/>
      <path d="M-10 15 Q0 23 10 15" fill="none" stroke="#1d2a55" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="-19" cy="13" r="4" fill="#ff9ab8" opacity=".75"/><circle cx="19" cy="13" r="4" fill="#ff9ab8" opacity=".75"/>
      <path d="M-20 -24 L20 -24 L24 -40 Q0 -52 -24 -40Z" fill="#1d3f8c" stroke="#0b1f4d" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M-27 -25 Q0 -17 27 -25 L25 -20 Q0 -12 -25 -20Z" fill="#111"/>
      <circle cx="0" cy="-35" r="5" fill="#ffd23f" stroke="#b88a00" stroke-width="1.5"/>
      <path d="M-22 -36 Q0 -44 22 -36" fill="none" stroke="#fff" stroke-width="2" opacity=".5"/>
    </g>`;
  }
  function glo() {
    const d = rd();
    return `<g class="pk-c">
      <g class="pk-glow"><circle cx="0" cy="24" r="27" fill="#fff59d" opacity=".35"/><circle cx="0" cy="24" r="18" fill="#ffee58" opacity=".55"/></g>
      <g class="pk-wing"><ellipse cx="-17" cy="-2" rx="17" ry="9" transform="rotate(-28 -17 -2)" fill="rgba(220,240,255,.85)" stroke="#7d9cd0" stroke-width="2"/></g>
      <g class="pk-wing"><ellipse cx="17" cy="-2" rx="17" ry="9" transform="rotate(28 17 -2)" fill="rgba(220,240,255,.85)" stroke="#7d9cd0" stroke-width="2"/></g>
      <ellipse cx="0" cy="23" rx="13" ry="15" fill="#ffe44d" stroke="#caa200" stroke-width="2.5"/>
      <path d="M-11 19 Q0 23 11 19 M-12 27 Q0 31 12 27" fill="none" stroke="#e0b400" stroke-width="2"/>
      <ellipse cx="0" cy="5" rx="12" ry="9" fill="#3d48a8" stroke="#1d2266" stroke-width="2.5"/>
      <path d="M-4 -24 Q-9 -38 -16 -41 M4 -24 Q9 -38 16 -41" fill="none" stroke="#1d2266" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="-16" cy="-41" r="3.6" fill="#ffe44d"/><circle cx="16" cy="-41" r="3.6" fill="#ffe44d"/>
      <circle cx="0" cy="-12" r="14" fill="#5562d6" stroke="#1d2266" stroke-width="2.5"/>
      <circle cx="-5.5" cy="-14" r="5" fill="#fff"/><circle cx="5.5" cy="-14" r="5" fill="#fff"/>
      <circle cx="-4.5" cy="-13.5" r="2.6" fill="#111"/><circle cx="6.5" cy="-13.5" r="2.6" fill="#111"/>
      <circle class="pk-lid" style="animation-delay:${d}" cx="-5.5" cy="-14" r="5.6" fill="#5562d6"/><circle class="pk-lid" style="animation-delay:${d}" cx="5.5" cy="-14" r="5.6" fill="#5562d6"/>
      <path d="M-5 -5 Q0 0 5 -5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
    </g>`;
  }
  function bug(letter, color) {
    const d = rd();
    return `<g class="pk-c">
      <g class="pk-wing"><ellipse cx="-20" cy="-16" rx="14" ry="9" transform="rotate(-30 -20 -16)" fill="rgba(255,255,255,.8)" stroke="#8a94b8" stroke-width="2"/></g>
      <g class="pk-wing"><ellipse cx="20" cy="-16" rx="14" ry="9" transform="rotate(30 20 -16)" fill="rgba(255,255,255,.8)" stroke="#8a94b8" stroke-width="2"/></g>
      <path d="M-26 8 l-11 5 M-26 22 l-10 9 M26 8 l11 5 M26 22 l10 9" stroke="#333" stroke-width="3" stroke-linecap="round"/>
      <circle cx="0" cy="12" r="29" fill="${color}" stroke="#222" stroke-width="3"/>
      <ellipse cx="-13" cy="0" rx="8" ry="4.5" transform="rotate(-30 -13 0)" fill="#fff" opacity=".45"/>
      <path d="M-5 -31 Q-10 -44 -17 -45 M5 -31 Q10 -44 17 -45" fill="none" stroke="#222" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="-17" cy="-45" r="3" fill="#222"/><circle cx="17" cy="-45" r="3" fill="#222"/>
      <circle cx="0" cy="-20" r="13" fill="#2b2b2b" stroke="#111" stroke-width="2"/>
      <circle cx="-5" cy="-22" r="4.5" fill="#fff"/><circle cx="5" cy="-22" r="4.5" fill="#fff"/>
      <circle cx="-4" cy="-21.5" r="2.2" fill="#111"/><circle cx="6" cy="-21.5" r="2.2" fill="#111"/>
      <circle class="pk-lid" style="animation-delay:${d}" cx="-5" cy="-22" r="5" fill="#2b2b2b"/><circle class="pk-lid" style="animation-delay:${d}" cx="5" cy="-22" r="5" fill="#2b2b2b"/>
      <path d="M-4 -14 Q0 -11 4 -14" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/>
      <text x="0" y="24" text-anchor="middle" class="pk-bugletter" fill="#fff" stroke="#222" stroke-width="1.6" paint-order="stroke">${letter}</text>
    </g>`;
  }
  function sun() {
    let rays = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; rays += `<path d="M${(Math.cos(a) * 35).toFixed(1)} ${(Math.sin(a) * 35).toFixed(1)} L${(Math.cos(a) * 48).toFixed(1)} ${(Math.sin(a) * 48).toFixed(1)}"/>`; }
    return `<g class="pk-c"><g class="pk-spin" stroke="#ffb300" stroke-width="6" stroke-linecap="round">${rays}</g>
      <circle r="30" fill="#ffd84a" stroke="#f29b00" stroke-width="3"/>
      <circle cx="-10" cy="-5" r="3.5" fill="#6b3b00"/><circle cx="10" cy="-5" r="3.5" fill="#6b3b00"/>
      <path d="M-12 7 Q0 18 12 7" fill="none" stroke="#6b3b00" stroke-width="3" stroke-linecap="round"/>
      <circle cx="-18" cy="5" r="4" fill="#ff8a65" opacity=".6"/><circle cx="18" cy="5" r="4" fill="#ff8a65" opacity=".6"/></g>`;
  }
  function rainbow() {
    const cols = ['#ff3b30', '#ff9500', '#ffd60a', '#34c759', '#1e88e5', '#8e44ec'];
    return `<g class="pk-c">${cols.map((c, i) => { const r = 44 - i * 6; return `<path d="M${-r} 18 A${r} ${r} 0 0 1 ${r} 18" fill="none" stroke="${c}" stroke-width="6.5"/>`; }).join('')}
      <g fill="#fff" stroke="#9cc7ec" stroke-width="2"><circle cx="-40" cy="22" r="11"/><circle cx="-28" cy="24" r="9"/><circle cx="40" cy="22" r="11"/><circle cx="28" cy="24" r="9"/></g></g>`;
  }
  const FACE = {
    pip, wanda, cloud, glo, sun, rainbow,
    bugR: () => bug('A', '#ff4b3a'), bugB: () => bug('B', '#1e88e5'), bugY: () => bug('C', '#ffb300')
  };
  const art = (inner, cls = '') => `<svg class="${cls}" viewBox="-60 -60 120 120">${inner}</svg>`;

  const VOICE = {
    pip: s => { s.tone(260, 0.09, { type: 'square', slide: 160, vol: 0.12 }); s.tone(300, 0.12, { type: 'square', slide: 180, vol: 0.12, delay: 0.13 }); },
    wanda: s => s.play('E5 G5 C6:2', { tempo: 560, type: 'triangle', vol: 0.16 }),
    cloud: s => { s.tone(200, 0.35, { type: 'sine', slide: 420, vol: 0.22 }); s.tone('G5', 0.25, { type: 'triangle', vol: 0.12, delay: 0.3 }); },
    glo: s => s.sparkle(),
    bugs: s => { s.tone(520, 0.22, { type: 'sawtooth', slide: 640, vol: 0.05 }); s.tone(700, 0.2, { type: 'sawtooth', slide: 480, vol: 0.05, delay: 0.2 }); }
  };

  /* ================= shared chrome ================= */
  /* little clip-art icons (flat fills, black outlines) for nav + headings */
  const ICO = {
    home: '<path d="M1.5 10 L10 2.5 L18.5 10Z" fill="#ff3333"/><rect x="4" y="10" width="12" height="8" fill="#ffcc00"/><rect x="8.5" y="12.5" width="3.5" height="5.5" fill="#0066cc"/>',
    tv: '<path d="M6.5 1.5 L10 5 L13.5 1.5" fill="none"/><rect x="1.5" y="5" width="17" height="12.5" fill="#ff9900"/><rect x="3.5" y="7" width="10" height="8.5" fill="#33ccff"/><circle cx="16" cy="9" r="1" fill="#000"/><circle cx="16" cy="13" r="1" fill="#000"/>',
    dice: '<rect x="2.5" y="2.5" width="15" height="15" fill="#fff"/><g fill="#ff0000" stroke="none"><circle cx="6.5" cy="6.5" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="13.5" cy="13.5" r="1.6"/></g>',
    note: '<path d="M7.5 15 V4 L16.5 2 V13" fill="none" stroke-width="2"/><circle cx="5.5" cy="15" r="3" fill="#cc33ff"/><circle cx="14.5" cy="13" r="3" fill="#cc33ff"/>',
    apple: '<path d="M10 6.5 V2.5" fill="none"/><path d="M10 4.5 Q13 1 16 3 Q13 6 10 4.5Z" fill="#00cc00"/><path d="M10 7 Q4 4 3 10 Q3.5 17 8 18 Q10 17.2 12 18 Q16.5 17 17 10 Q16 4 10 7Z" fill="#ff0000"/>',
    scissors: '<circle cx="5" cy="14.5" r="3" fill="#ffcc00"/><circle cx="15" cy="14.5" r="3" fill="#ffcc00"/><path d="M7 12.5 L15 2 M13 12.5 L5 2" fill="none" stroke-width="2"/>',
    printer: '<rect x="5" y="2" width="10" height="6" fill="#fff"/><rect x="1.5" y="7" width="17" height="8" fill="#999999"/><rect x="5" y="12" width="10" height="6" fill="#fff"/><circle cx="15.5" cy="9.5" r="1" fill="#00ff00" stroke="none"/>',
    star: '<path d="M10 1.5 L12.5 7.5 L18.5 7.8 L13.8 11.8 L15.4 18 L10 14.5 L4.6 18 L6.2 11.8 L1.5 7.8 L7.5 7.5Z" fill="#ffff00"/>'
  };
  const ico = (k, cls = '') => `<svg class="pk-ico ${cls}" viewBox="0 0 20 20" stroke="#000" stroke-width="1.4" stroke-linejoin="round">${ICO[k]}</svg>`;
  const NEW = '<b class="pk-new">NEW!</b>';

  // Pip's head only, for the round logo badge
  const pipHead = () => `<svg class="pk-logo-pip" viewBox="-46 -40 92 72">${pip()}</svg>`;
  function header(on) {
    const L = [['/', 'Home', 'home', '#ff3333'], ['/shows', 'Shows', 'shows', '#ff9900'], ['/games', 'Games', 'games', '#33bb33'], ['/singalong', 'Sing-Along', 'sing', '#3366ff']];
    const word = 'PuddleKids'.split('').map((c, i) => `<i style="--d:${(i * 0.1).toFixed(1)}s">${c}</i>`).join('');
    return `<div class="pk-top"><span>PuddleKids.org &middot; for kids ages 3-7</span>
        <span><a data-go="/parents" class="${on === 'parents' ? 'on' : ''}">Parents &amp; Teachers</a> | <a data-go="/shop" class="${on === 'shop' ? 'on' : ''}">Shop</a> | <a data-go="/shows">Program Schedule</a></span></div>
      <div class="pk-head">
      <div class="pk-logo" data-go="/"><span class="pk-logo-ring">${pipHead()}</span><span class="pk-word">${word}</span></div>
      <nav class="pk-nav">${L.map(l => `<a data-go="${l[0]}" class="${on === l[2] ? 'on' : ''}" style="--nc:${l[3]}">${l[1]}</a>`).join('')}</nav>
    </div>`;
  }
  function footer(ctx) {
    return `<div class="pk-foot">
      <div class="pk-fund"><b>PuddleKids is made possible by:</b>
        <span class="pk-spon s1">The Puddleton Foundation</span>
        <span class="pk-spon s2"><b>O</b>Oatie-O's Breakfast Rings</span>
        and <u>Viewers Like You.</u> Thank you!</div>
      <div class="pk-foot2">[ <a data-go="/">Home</a> | <a data-go="/shows">Shows</a> | <a data-go="/games">Games</a> | <a data-go="/singalong">Sing-Along</a> | <a data-go="/parents">Parents &amp; Teachers</a> | <a data-go="/shop">Shop</a> | <a data-go="/sitemap">Site Map</a> | <a data-go="/parents">Privacy Policy</a> ]<br>
        Questions? <a class="pk-webmaster">E-mail the Webmaster</a>.<br>
        &copy; 2002 Puddleton Public Media. All rights reserved. PuddleKids, Pip and the PuddleKids logo are trademarks of Puddleton Public Media.</div>
    </div>`;
  }
  function burst(host, x, y, o = {}) {
    const n = o.n || 12, items = o.items || ['★', '✦', '●'], cols = o.colors || ['#ffd23f', '#ff4fa3', '#3ad1ff', '#7cff4f', '#ff7a1a'];
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'pk-part';
      s.textContent = pick(items);
      const a = Math.random() * Math.PI * 2, d = rnd(30, o.spread || 80);
      s.style.cssText = `left:${x}px;top:${y}px;color:${pick(cols)};font-size:${rnd(10, o.size || 22)}px;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d - 20}px`;
      host.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  }
  function cheer(host, text, cls = '') {
    const d = document.createElement('div');
    d.className = 'pk-cheer ' + cls;
    d.textContent = text || pick(CHEERS);
    host.appendChild(d);
    setTimeout(() => d.remove(), 1500);
  }
  function panel(stage, html) {
    let p = stage.querySelector('.pk-ov');
    if (!p) { p = document.createElement('div'); p.className = 'pk-ov'; stage.appendChild(p); }
    p.innerHTML = `<div class="pk-ovbox">${html}<div class="pk-ovcopy">&copy; 2002 Puddleton Public Media &middot; FlashPlay 6</div></div>`;
    p.classList.remove('hidden');
    return p;
  }
  const stars = (n, of = 3) => `<div class="pk-stars">${Array.from({ length: of }, (_, i) => `<span class="${i < n ? 'on' : ''}" style="animation-delay:${0.3 + i * 0.25}s">★</span>`).join('')}</div>`;

  /* Mock Windows print dialog. body = element to fill; done(printed) */
  function printFlow(body, ctx, docName, done) {
    body.innerHTML = `<div class="pk-pdlg">
      <fieldset><legend>Printer</legend>
        <div class="pk-prow"><label>Name:</label><select><option>HP DeskJet 840C</option><option>Epson Stylus COLOR 600</option><option>Fax</option></select></div>
        <div class="pk-prow"><label>Status:</label>Ready</div><div class="pk-prow"><label>Where:</label>LPT1:</div></fieldset>
      <div class="pk-pcols"><fieldset><legend>Print range</legend><label><input type="radio" checked name="pr"> All</label><label><input type="radio" name="pr"> Pages 1 to 1</label></fieldset>
      <fieldset><legend>Copies</legend>Number of copies: <input class="pk-pcopies" type="text" value="1" size="2"></fieldset></div>
      <div class="pk-pbtns"><button class="xp-btn pk-pok">Print</button><button class="xp-btn pk-pcancel">Cancel</button></div></div>`;
    body.querySelector('.pk-pcancel').onclick = () => { ctx.sfx.click(); done(false); };
    body.querySelector('.pk-pok').onclick = () => {
      ctx.sfx.click();
      body.innerHTML = `<div class="pk-pdlg pk-printing"><div class="pk-ptxt">${ico('printer')} Printing <b>${docName}</b>...<br><small>Page 1 of 1 to HP DeskJet 840C on LPT1:</small></div><div class="pk-pbar"><div></div></div></div>`;
      const bar = body.querySelector('.pk-pbar > div');
      let p = 0;
      const iv = setInterval(() => {
        p += rnd(6, 16); bar.style.width = Math.min(100, p) + '%';
        ctx.sfx.noise(0.07, { freq: 2500 + Math.random() * 1500, vol: 0.05 });
        if (p >= 100) {
          clearInterval(iv);
          body.innerHTML = `<div class="pk-pdlg pk-printing"><div class="pk-ptxt">${ico('star')} <b>Done!</b> Your page is waiting at the printer.<br><small>(Ask a grown-up to help you get it. Low on cyan ink.)</small></div><div class="pk-pbtns"><button class="xp-btn pk-pdone">OK</button></div></div>`;
          ctx.sfx.ding();
          body.querySelector('.pk-pdone').onclick = () => { ctx.sfx.click(); done(true); };
        }
      }, 180);
      ctx.cleanup(() => clearInterval(iv));
    };
  }

  /* ================= HOME ================= */
  const CAST = {
    pip: { name: 'Pip', ax: 420, ay: 170, go: '/games/memory', btn: 'Memory Match', lines: ['Ribbit! Wanna play Memory Match at my pond?', 'Hop, hop, hooray! Puddles are the BEST!', 'Did you know frogs drink water through their skin? Ribbit!'] },
    wanda: { name: 'Wanda Wombat', ax: 272, ay: 150, go: '/games/paint', btn: 'Paint Party', lines: ['Hiya! Let\'s get messy at the Art Barn!', 'Red and yellow make ORANGE! Isn\'t that neat?', 'There are no mistakes in art. Only happy splats!'] },
    cloud: { name: 'Captain Cloud', ax: 505, ay: 92, below: true, go: '/singalong', btn: 'Sing-Along', lines: ['Ahoy, mateys! Today\'s forecast: 100% chance of SINGING!', 'Shiver me raindrops! Let\'s sing the theme song!', 'Clouds are made of teeny tiny water drops. Arr!'] },
    glo: { name: 'Glo', ax: 770, ay: 150, go: '/games/fireflies', btn: 'Firefly Count', lines: ['Psst! How many of my firefly friends can you count?', 'One, two, three... I love counting! Do you?', 'Fireflies glow so we can find our friends at night!'] },
    bugs: { name: 'The Letter Bugs', ax: 366, ay: 104, below: true, go: '/games/letterbugs', btn: 'Letter Bug Pop', lines: ['Bzzz! We\'re the Letter Bugs! Let\'s spell some words!', 'A! B! C! Buzz buzz buzz!', 'Letters make words, and words make STORIES! Bzzz!'] }
  };
  function sign(x, y, text, color) {
    const w = text.length * 8.4 + 18;
    return `<g class="pk-sign"><rect x="${x - w / 2 + 3}" y="${y - 8}" width="${w}" height="22" fill="#000"/><rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" fill="${color}" stroke="#000" stroke-width="2"/><rect x="${x - w / 2 + 2}" y="${y - 9}" width="${w - 4}" height="3" fill="#fff" opacity=".45"/><text x="${x}" y="${y + 5}" text-anchor="middle">${text}</text></g>`;
  }
  const puff = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40 10 a16 16 0 0 1 8 -24 a22 22 0 0 1 38 -8 a18 18 0 0 1 30 14 a12 12 0 0 1 4 18Z" fill="#fff" stroke="#3366cc" stroke-width="3"/></g>`;
  const place = (x, y, s, inner, attrs = '') => `<g transform="translate(${x},${y}) scale(${s})" ${attrs}><g class="pk-bob" style="animation-delay:${rd()}"><g class="pk-wig">${inner}</g></g></g>`;

  function scene() {
    const tv = ['#fff', '#ffd60a', '#00c7be', '#34c759', '#ff4fa3', '#ff3b30', '#1e88e5'];
    return `<svg class="pk-scene" viewBox="0 20 800 260">
      <defs>
        <linearGradient id="pkSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3399ff"/><stop offset=".22" stop-color="#3399ff"/><stop offset=".22" stop-color="#55aaff"/><stop offset=".4" stop-color="#55aaff"/><stop offset=".4" stop-color="#77bbff"/><stop offset=".55" stop-color="#77bbff"/><stop offset=".55" stop-color="#99ccff"/><stop offset="1" stop-color="#99ccff"/></linearGradient>
        <linearGradient id="pkWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#66ccff"/><stop offset=".5" stop-color="#66ccff"/><stop offset=".5" stop-color="#3399ff"/><stop offset="1" stop-color="#3399ff"/></linearGradient>
      </defs>
      <rect width="800" height="280" fill="url(#pkSky)"/>
      <g transform="translate(52,46) scale(.72)">${sun()}</g>
      <g class="pk-drift">${puff(230, 40, 0.9)}${puff(380, 70, 0.6)}${puff(640, 30, 0.75)}</g>
      <path d="M0 172 Q110 118 230 160 Q350 120 470 165 Q590 112 700 158 Q760 140 800 148 L800 280 L0 280Z" fill="#99ee55" stroke="#000" stroke-width="2"/>
      <path d="M0 200 Q200 178 400 196 Q600 212 800 188 L800 280 L0 280Z" fill="#33cc33" stroke="#000" stroke-width="2"/>
      <g fill="#fff" opacity=".9">${[[160, 250], [300, 268], [560, 262], [612, 240], [790, 250], [270, 236]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3"/>`).join('')}</g>

      <g class="pk-spot" data-go="/shows">
        <path d="M54 138 L70 34 L86 138 M60 100 L80 100 M64 70 L76 70 M57 120 L80 100 L62 80 L76 70" fill="none" stroke="#d32f2f" stroke-width="3.5" stroke-linejoin="round"/>
        <circle class="pk-blinklight" cx="70" cy="30" r="5.5" fill="#ff3b30"/>
        <path class="pk-wave" d="M82 20 Q90 30 82 40 M88 14 Q100 30 88 46" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
        <rect x="22" y="138" width="96" height="76" rx="6" fill="#2f7de1" stroke="#174a8f" stroke-width="3"/>
        <rect x="16" y="130" width="108" height="14" rx="6" fill="#ffd23f" stroke="#b98d00" stroke-width="3"/>
        <rect x="36" y="152" width="68" height="40" rx="8" fill="#222" stroke="#111" stroke-width="3"/>
        <g class="pk-tvbars">${tv.map((c, i) => `<rect x="${41 + i * 8.4}" y="157" width="8.4" height="30" fill="${c}"/>`).join('')}</g>
        <rect x="60" y="196" width="20" height="18" rx="3" fill="#174a8f"/>
        <text x="70" y="142" text-anchor="middle" class="pk-tvcall">PKTV 8</text>
        ${sign(70, 226, 'Shows', '#ff3b30')}
      </g>

      <g class="pk-spot" data-go="/games/paint">
        <rect x="145" y="140" width="100" height="74" fill="#e8412f" stroke="#7a1a10" stroke-width="3"/>
        <path d="M138 142 L160 108 L195 90 L230 108 L252 142Z" fill="#b52a1d" stroke="#7a1a10" stroke-width="3" stroke-linejoin="round"/>
        <rect x="183" y="110" width="24" height="18" fill="#fff6d5" stroke="#7a1a10" stroke-width="3"/>
        <rect x="172" y="160" width="46" height="54" fill="#fff6d5" stroke="#7a1a10" stroke-width="3"/>
        <path d="M172 160 L218 214 M218 160 L172 214" stroke="#e8412f" stroke-width="4"/>
        <circle cx="155" cy="152" r="5" fill="#2fb8ff"/><circle cx="236" cy="172" r="6" fill="#ffd23f"/><circle cx="158" cy="198" r="5" fill="#7cff4f"/><circle cx="232" cy="150" r="3.5" fill="#ff4fa3"/>
        ${sign(195, 226, 'Art Barn', '#8e44ec')}
      </g>

      <g class="pk-spot" data-go="/games/memory">
        <ellipse cx="420" cy="238" rx="96" ry="27" fill="url(#pkWater)" stroke="#1565c0" stroke-width="3"/>
        <ellipse class="pk-ripple" cx="380" cy="244" rx="14" ry="4" fill="none" stroke="#fff" stroke-width="2"/>
        <ellipse class="pk-ripple r2" cx="470" cy="236" rx="14" ry="4" fill="none" stroke="#fff" stroke-width="2"/>
        <ellipse cx="365" cy="232" rx="20" ry="6" fill="#3da33d" stroke="#1b5e20" stroke-width="2"/>
        <ellipse cx="478" cy="246" rx="18" ry="5" fill="#3da33d" stroke="#1b5e20" stroke-width="2"/>
        <circle cx="478" cy="243" r="4" fill="#ff8fc8"/>
        <ellipse cx="420" cy="236" rx="34" ry="9" fill="#43b047" stroke="#1b5e20" stroke-width="2.5"/>
        <path d="M338 236 L336 196 M346 238 L347 204 M506 236 L508 200" stroke="#2e7d32" stroke-width="3"/>
        <rect x="331" y="190" width="9" height="20" rx="4.5" fill="#8d5a2b"/><rect x="503" y="194" width="9" height="20" rx="4.5" fill="#8d5a2b"/>
        ${sign(420, 258, 'Memory Pond', '#2fb84a')}
      </g>

      <g class="pk-spot" data-go="/singalong">
        <rect x="522" y="196" width="96" height="16" rx="4" fill="#fff3d6" stroke="#9c6b2f" stroke-width="3"/>
        <rect x="530" y="146" width="8" height="50" fill="#fff" stroke="#9c6b2f" stroke-width="2"/><rect x="566" y="146" width="8" height="50" fill="#fff" stroke="#9c6b2f" stroke-width="2"/><rect x="602" y="146" width="8" height="50" fill="#fff" stroke="#9c6b2f" stroke-width="2"/>
        <path d="M526 182 H614 M545 182 V196 M555 182 V196 M583 182 V196 M593 182 V196" stroke="#9c6b2f" stroke-width="3"/>
        <path d="M514 150 Q570 96 626 150Z" fill="#ff6fb5" stroke="#a3245f" stroke-width="3" stroke-linejoin="round"/>
        <path d="M570 112 L545 150 M570 112 L595 150" stroke="#fff" stroke-width="5" opacity=".7"/>
        <path d="M514 150 q7 9 14 0 q7 9 14 0 q7 9 14 0 q7 9 14 0 q7 9 14 0 q7 9 14 0 q7 9 14 0 q7 9 14 0Z" fill="#ffd23f" stroke="#b98d00" stroke-width="2"/>
        <path d="M570 112 V90" stroke="#555" stroke-width="3"/><path d="M570 90 L590 96 L570 102Z" fill="#34c759"/>
        <text class="pk-note n1" x="545" y="140">♪</text><text class="pk-note n2" x="588" y="140">♫</text><text class="pk-note n3" x="566" y="140">♪</text>
        ${sign(570, 226, 'Sing-Along', '#ff9500')}
      </g>

      <g class="pk-spot" data-go="/games/fireflies">
        <path d="M703 214 L711 118 L731 118 L741 214Z" fill="#8d5a2b" stroke="#4e2e12" stroke-width="3" stroke-linejoin="round"/>
        ${[[686, 100, 34], [742, 84, 40], [774, 116, 26], [716, 124, 32], [660, 122, 22]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2] + 3}" fill="#1f6b25"/>`).join('')}
        ${[[686, 100, 34], [742, 84, 40], [774, 116, 26], [716, 124, 32], [660, 122, 22]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="#3fae3f"/>`).join('')}
        <rect x="690" y="112" width="58" height="40" fill="#ffd23f" stroke="#9c6b00" stroke-width="3"/>
        <path d="M682 114 L719 86 L756 114Z" fill="#1e88e5" stroke="#0d47a1" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="719" cy="131" r="9" fill="#fff8c4" stroke="#9c6b00" stroke-width="2.5"/>
        <path d="M697 152 V214 M709 152 V214 M697 166 H709 M697 180 H709 M697 194 H709 M697 208 H709" stroke="#6b4420" stroke-width="2.5"/>
        <g class="pk-ffs">${[[664, 96], [762, 70], [782, 128], [736, 60], [650, 140]].map((p, i) => `<circle class="pk-tw" style="animation-delay:${i * 0.37}s" cx="${p[0]}" cy="${p[1]}" r="4" fill="#fff36b"/>`).join('')}</g>
        ${sign(722, 226, 'Firefly Field', '#1e6fe0')}
      </g>

      <g class="pk-spot" data-go="/parents">
        <rect x="619" y="246" width="6" height="32" fill="#8d5a2b"/>
        <rect x="580" y="240" width="84" height="20" rx="4" fill="#f6d7a7" stroke="#8d5a2b" stroke-width="2.5"/>
        <text x="622" y="254" text-anchor="middle" class="pk-signt2">Grown-Ups &#187;</text>
      </g>

      <g class="pk-flowers">${[[14, 262, '#ff4fa3'], [120, 270, '#ffd23f'], [150, 258, '#fff'], [44, 276, '#8e44ec'], [100, 252, '#ff7a1a']].map(f => `<path d="M${f[0]} ${f[1]} v14" stroke="#2e7d32" stroke-width="2.5"/><circle cx="${f[0]}" cy="${f[1]}" r="6" fill="${f[2]}" stroke="#fff" stroke-width="2"/><circle cx="${f[0]}" cy="${f[1]}" r="2.2" fill="#ffd23f"/>`).join('')}</g>

      <g class="pk-ch" data-ch="bugs">
        ${place(322, 78, 0.44, bug('A', '#ff4b3a'))}${place(366, 60, 0.44, bug('B', '#1e88e5'))}${place(410, 80, 0.44, bug('C', '#ffb300'))}
      </g>
      ${place(272, 188, 0.62, wanda(), 'class="pk-ch" data-ch="wanda"')}
      ${place(420, 205, 0.62, pip(), 'class="pk-ch" data-ch="pip"')}
      ${place(505, 58, 0.6, cloud(), 'class="pk-ch" data-ch="cloud"')}
      ${place(772, 172, 0.42, glo(), 'class="pk-ch" data-ch="glo"')}
    </svg>`;
  }

  const SHOWS = [
    {
      id: 'pip', ch: 'pip', who: 'Pip', facts: ['Pip is a green tree frog who lives in Puddle Pond.', 'His favorite food is bugs. (Not the Letter Bugs! They are his friends.)', 'Pip can hop 20 times his own length!', 'His red scarf was knitted by his Grandma Croak.'], color: '#2fb84a', title: 'Pip\'s Puddle Party', when: 'Weekdays at 7:30 AM', time: '7:30',
      blurb: 'Pip the frog and friends splash into big feelings and little problems. Every episode ends with a song and a very large puddle.',
      learn: 'Social-emotional skills, problem solving, taking turns.',
      act: ['Lily Pad Hop Game', 'Draw 10 lily pads with sidewalk chalk and number them 1 to 10. Call out a number and hop to it! Ribbit after every hop (required).']
    },
    {
      id: 'wanda', ch: 'wanda', who: 'Wanda', facts: ['Wanda is a wombat who runs the Art Barn.', 'Her favorite color is "all of them."', 'Wombats have square poop. Wanda thinks this is very artistic.', 'She keeps 112 paintbrushes in a coffee can.'], color: '#8e44ec', title: 'Wanda\'s Art Barn', when: 'Weekdays at 10:00 AM', time: '10:00',
      blurb: 'Wanda Wombat turns everyday stuff into art. Egg cartons! Paper plates! That one sock! Smocks recommended.',
      learn: 'Creativity, color mixing, fine motor skills.',
      act: ['Color Mixing Chart', 'Print the chart, then use two colors of paint (or crayons) to fill in the blank circles. What happens when you mix blue and yellow? Wanda knows!']
    },
    {
      id: 'cloud', ch: 'cloud', who: 'the Captain', facts: ['Captain Cloud is a cumulus cloud and a weather pirate.', 'His ship is called the S.S. Drizzle.', 'When he is sad it rains. When he laughs, it snows!', 'His favorite treasure is a rainbow.'], color: '#1e88e5', title: 'Captain Cloud\'s Weather Club', when: 'Saturdays at 8:00 AM', time: 'Sat 8:00',
      blurb: 'Captain Cloud sails the big blue sky and explains rain, wind, snow and rainbows. Arr! (He is a pirate. Of weather.)',
      learn: 'Early science: weather, observation, cause and effect.',
      act: ['Make a Rain Gauge', 'Ask a grown-up to help you mark lines on a clear plastic cup. Put it outside and check it every day. Write down what you see in your Weather Log!']
    },
    {
      id: 'bugs', ch: 'bugs', who: 'the Bugs', facts: ['A, B and C are ladybug-ish beetles with letters on their backs.', 'There are 26 Letter Bugs in all. These three are the loudest.', 'They can spell CAB, BAA and ABC all by themselves.', 'Buzz is their favorite word. It has two Zs!'], color: '#ff4b3a', title: 'The Letter Bugs', when: 'Weekdays at 8:30 AM', time: '8:30',
      blurb: 'A, B and C are three very small bugs with very big letters on their backs. Together they buzz around and build words.',
      learn: 'Letter recognition, phonics, early reading.',
      act: ['Letter Bug Puppets', 'Color your own Letter Bug, cut it out, and tape it to a craft stick. What letter will YOUR bug have? Hint: try the first letter of your name!']
    },
    {
      id: 'glo', ch: 'glo', who: 'Glo', facts: ['Glo is a firefly who only comes out at night.', 'Her tail glows yellow when she is happy.', 'She can count all the way to 100. Slowly.', 'Her bedtime is 8:00. Is yours?'], color: '#ffb300', title: 'Glow & Tell', when: 'Weeknights at 6:30 PM', time: '6:30 PM',
      blurb: 'When the sun goes down, Glo the firefly lights up the night with counting games, quiet songs and bedtime stories.',
      learn: 'Counting, number sense, calming bedtime routines.',
      act: ['Firefly Jar Counting Cards', 'Print and cut out the cards. Each jar has a different number of fireflies. Count them and match each jar to the right number card!']
    }
  ];
  const SHOW_GAME = { pip: ['/games/memory', 'Memory Match'], wanda: ['/games/paint', 'Paint Party'], cloud: ['/singalong', 'Sing-Along'], bugs: ['/games/letterbugs', 'Letter Bug Pop'], glo: ['/games/fireflies', 'Firefly Count'] };
  const showArt = (s) => s.ch === 'bugs' ? `<svg viewBox="-60 -60 120 120"><g transform="translate(-26,10) scale(.5)">${bug('A', '#ff4b3a')}</g><g transform="translate(26,10) scale(.5)">${bug('B', '#1e88e5')}</g><g transform="translate(0,-22) scale(.5)">${bug('C', '#ffb300')}</g></svg>` : art(FACE[s.ch]());

  // first visit of the session: a Flash intro "ENTER" splash (skipped when testing with ?nointro)
  function splash(page, ctx) {
    let seen = false;
    try { seen = location.search.includes('nointro') || sessionStorage.getItem('pk-entered'); } catch (e) { seen = true; }
    if (seen) return false;
    const enter = () => { try { sessionStorage.setItem('pk-entered', '1'); } catch (e) { } ctx.sfx.pop(); home(page, ctx); wireCommon(page, ctx); ctx.relayout && ctx.relayout(); };
    ctx.setTitle('PuddleKids.org - Welcome!');
    page.innerHTML = `<div class="pk-splash">
      <div class="pk-sp-stage">
        <div class="pk-sp-cast">${['wanda', 'pip', 'cloud', 'glo'].map((k, i) => `<span style="animation-delay:${0.4 + i * 0.4}s">${art(FACE[k]())}</span>`).join('')}</div>
        <div class="pk-sp-word">${'PuddleKids'.split('').map((c, i) => `<i style="--d:${(i * 0.1).toFixed(1)}s">${c}</i>`).join('')}</div>
        <button class="pk-btn green pk-sp-enter">CLICK HERE TO ENTER!</button>
        <a class="pk-sp-skip">Skip Intro &gt;&gt;</a>
      </div>
      <p><span class="pk-88"><b>&#9670; FlashPlay</b><i>GET IT FREE</i></span> This site requires FlashPlay 6. <a class="pk-sp-lo">Get it here!</a> &nbsp;|&nbsp; <a class="pk-sp-lo">Low bandwidth version</a></p>
      <p class="pk-sp-fine">Best viewed at 800x600 with sound ON. &copy; 2002 Puddleton Public Media.</p></div>`;
    ctx.sfx.play('C5 E5 G5 C6:2', { tempo: 300, type: 'triangle', vol: 0.12 });
    page.querySelectorAll('.pk-sp-enter, .pk-sp-skip, .pk-sp-lo').forEach(b => b.onclick = enter);
    return true;
  }

  function home(page, ctx) {
    if (splash(page, ctx)) return;
    ctx.setTitle('PuddleKids.org - Splash in and play!');
    page.innerHTML = `${header('home')}
      <div class="pk-scene-wrap">${scene()}<div class="pk-bubble hidden"></div><div class="pk-hint">&#187; Click on a friend or a place! &#171;</div></div>
      <div class="pk-showstrip"><div class="pk-ss-lbl">PuddleKids<br>TV Shows<br><small>&#9660; pick one!</small></div>
        ${SHOWS.map(s => `<a class="pk-sthumb" data-go="/shows/${s.id}" style="--sc:${s.color}"><span class="pk-sth-art">${showArt(s)}</span><b>${s.title}</b></a>`).join('')}</div>
      <table class="pk-strip"><tr>
        <td class="pk-box pk-gbox"><h3>Play a Game!</h3><div class="pk-gbtns">
          ${[['/games/memory', 'pip', 'Memory Match', '#33bb33'], ['/games/paint', 'wanda', 'Paint Party', '#9933cc'], ['/games/fireflies', 'glo', 'Firefly Count', '#3366ff'], ['/games/letterbugs', 'bugR', 'Letter Bug Pop', '#ff3333', 1], ['/singalong', 'cloud', 'Sing-Along', '#ff9900']].map(g => `<a class="pk-gbtn" data-go="${g[0]}" style="--sc:${g[3]}">${g[4] ? NEW : ''}<span class="pk-circ">${art(FACE[g[1]]())}</span><b>${g[2]}</b></a>`).join('')}
        </div></td>
        <td class="pk-box pk-today"><h3>Today on PuddleKids</h3>
          <table class="pk-ttab">${SHOWS.map(s => `<tr><td class="pk-ttime" style="background:${s.color}">${s.time}</td><td><a data-go="/shows/${s.id}">${s.title}</a></td></tr>`).join('')}</table>
          <small>Check your local listings!</small></td>
      </tr></table>
      ${footer(ctx)}`;
    const wrap = page.querySelector('.pk-scene-wrap'), bubble = page.querySelector('.pk-bubble');
    let hideT = null;
    page.querySelectorAll('[data-ch]').forEach(g => g.addEventListener('pointerdown', e => {
      e.stopPropagation();
      const id = g.dataset.ch, c = CAST[id];
      VOICE[id](ctx.sfx);
      g.querySelectorAll('.pk-wig').forEach(w => retrigger(w, 'go'));
      const x = Math.max(120, Math.min(680, c.ax));
      bubble.innerHTML = `<b>${c.name}</b><span>${pick(c.lines)}</span><button class="pk-btn sm green" data-go="${c.go}">&#9654; ${c.btn}</button>`;
      bubble.className = 'pk-bubble' + (c.below ? ' below' : '');
      bubble.style.left = x + 'px'; bubble.style.top = (c.ay - 20) + 'px';
      bubble.style.setProperty('--ax', (c.ax - x) + 'px');
      burst(wrap, c.ax, c.ay - 20 + (c.below ? -20 : 20), { n: 8, items: ['♥', '★', '♪'], spread: 50, size: 18 });
      clearTimeout(hideT); hideT = ctx.timeout(() => bubble.classList.add('hidden'), 7000);
      page.querySelector('.pk-hint').classList.add('hidden');
      const met = ctx.store.get('met', []);
      if (!met.includes(id)) { met.push(id); ctx.store.set('met', met); }
      if (met.length >= 5) ctx.award('neighbor', '🐸', 'Good Neighbor (met the whole PuddleKids gang)');
    }));
    page.querySelectorAll('.pk-spot').forEach(s => {
      s.addEventListener('pointerdown', () => { ctx.sfx.boing(); retrigger(s, 'press'); });
      s.addEventListener('pointerenter', () => ctx.setStatus('http://www.puddlekids.org' + s.dataset.go));
      s.addEventListener('pointerleave', () => ctx.setStatus('Done'));
    });
    wrap.addEventListener('pointerdown', e => { if (!e.target.closest('.pk-bubble') && !e.target.closest('[data-ch]')) bubble.classList.add('hidden'); });
  }

  /* ================= SHOWS ================= */
  function showsPage(page, ctx) {
    ctx.setTitle('PuddleKids.org - TV Shows');
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const grid = [['7:30 AM', 'Pip\'s Puddle Party', 'pip', [1, 1, 1, 1, 1, 0]], ['8:00 AM', 'Captain Cloud\'s Weather Club', 'cloud', [0, 0, 0, 0, 0, 1]], ['8:30 AM', 'The Letter Bugs', 'bugs', [1, 1, 1, 1, 1, 0]], ['10:00 AM', 'Wanda\'s Art Barn', 'wanda', [1, 1, 1, 1, 1, 0]], ['6:30 PM', 'Glow & Tell', 'glo', [1, 1, 1, 1, 1, 0]]];
    page.innerHTML = `${header('shows')}
      <div class="pk-wrap">
        <h1 class="pk-h1">${ico('tv', 'big')}PuddleKids TV <small>on your local public station!</small></h1>
        <div class="pk-showcards">${SHOWS.map((s, i) => `<a class="pk-scard" data-go="/shows/${s.id}" style="--sc:${s.color};animation-delay:${i * 0.08}s">
          <div class="pk-scart">${showArt(s)}</div><b>${s.title}</b><small>${s.when}</small><span class="pk-watch">&#9654; Watch a clip!</span></a>`).join('')}</div>
        <div class="pk-box pk-sched"><h3>${ico('tv')} This Week's Schedule</h3>
          <table cellspacing="0"><tr><th>&nbsp;</th>${days.map(d => `<th>${d}</th>`).join('')}</tr>
          ${grid.map(r => `<tr><td class="pk-stime">${r[0]}</td>${r[3].map(on => `<td>${on ? `<a data-go="/shows/${r[2]}">${r[1]}</a>` : ''}</td>`).join('')}</tr>`).join('')}</table>
          <p class="pk-fine">Times may vary. Check your local listings. Programs may be pre-empted by pledge drives. You can help!</p></div>
      </div>${footer(ctx)}`;
  }

  // Clip scenes: viewBox 0 0 400 220. Script: [ms, caption, class-to-add, sfx]
  const CLIPS = {
    pip: {
      scene: () => `<rect width="400" height="130" fill="#8fd8ff"/>${puff(90, 40, 0.7)}${puff(250, 30, 0.5)}<g transform="translate(350,36) scale(.5)">${sun()}</g>
        <rect y="120" width="400" height="100" fill="#3aa0e8"/><path d="M0 120 Q50 112 100 120 T200 120 T300 120 T400 120 V130 H0Z" fill="#6fd0ff"/>
        ${[60, 150, 240, 330].map(x => `<ellipse cx="${x}" cy="162" rx="34" ry="10" fill="#43b047" stroke="#1b5e20" stroke-width="2.5"/>`).join('')}
        <g class="cl-ball"><g transform="translate(352,146)"><circle r="13" fill="#ff3b30" stroke="#8a1410" stroke-width="2"/><path d="M-13 0 H13 M0 -13 V13" stroke="#ffd23f" stroke-width="4"/><circle r="13" fill="none" stroke="#8a1410" stroke-width="2"/></g></g>
        <g class="cl-pip"><g transform="translate(60,130) scale(.6)"><g class="cl-hop">${pip()}</g></g></g>
        <g class="cl-yay">${[[300, 60], [250, 90], [370, 100], [320, 30]].map(p => `<text x="${p[0]}" y="${p[1]}" font-size="22">⭐</text>`).join('')}</g>`,
      script: [[0, 'Oh no! My bouncy ball floated away!', '', s => VOICE.pip(s)], [2400, 'One hop...', 'a1', s => s.jump(), 'hop'], [3600, 'Two hops...', 'a2', s => s.jump(), 'hop'], [4800, 'THREE hops!', 'a3', s => s.jump(), 'hop'], [6200, 'I got it! Ribbit!', 'a4', s => s.coin()], [7800, 'When things seem far away, take it one hop at a time!', 'a5', s => s.sparkle()], [10600, '', 'end', s => s.win()]]
    },
    wanda: {
      scene: () => `<rect width="400" height="220" fill="#ffe9c4"/><path d="M0 0 H400 V20 H0Z" fill="#e8412f"/><rect y="180" width="400" height="40" fill="#d9a066"/>
        <path d="M200 200 L240 40 M330 200 L290 40 M265 200 L265 60" stroke="#8d5a2b" stroke-width="6" stroke-linecap="round"/>
        <rect x="175" y="34" width="190" height="130" fill="#fff" stroke="#8d5a2b" stroke-width="5"/>
        ${[['#ff3b30', 80, 's1'], ['#ffd60a', 66, 's2'], ['#1e88e5', 52, 's3'], ['#34c759', 38, 's4']].map(a => `<path class="cl-s ${a[2]}" d="M${270 - a[1]} 150 A${a[1]} ${a[1]} 0 0 1 ${270 + a[1]} 150" fill="none" stroke="${a[0]}" stroke-width="12" stroke-linecap="round"/>`).join('')}
        <circle class="cl-y" cx="45" cy="50" r="16" fill="#ffd60a" stroke="#b98d00" stroke-width="2"/><circle class="cl-b" cx="105" cy="50" r="16" fill="#1e88e5" stroke="#0d47a1" stroke-width="2"/>
        <circle class="cl-g" cx="75" cy="50" r="18" fill="#34c759" stroke="#1b7a32" stroke-width="2"/>
        <g class="cl-wanda"><g transform="translate(95,128) scale(.9)"><g class="cl-hop">${wanda()}</g></g></g>`,
      script: [[0, 'Hiya, artists! Let\'s paint a RAINBOW!', '', s => VOICE.wanda(s)], [2000, 'Swish! RED!', 'a1', s => s.whoosh ? s.whoosh() : s.jump(), 'hop'], [3400, 'Swoosh! YELLOW!', 'a2', s => s.jump(), 'hop'], [4800, 'Swash! BLUE!', 'a3', s => s.jump(), 'hop'], [6300, 'Now let\'s mix yellow and blue...', 'a4', s => s.pop()], [8000, '...and we get GREEN! Ta-da!', 'a5', s => s.sparkle(), 'hop'], [9800, 'Remember: there are no mistakes in art. Only happy splats!', '', s => VOICE.wanda(s)], [12400, '', 'end', s => s.win()]]
    },
    cloud: {
      scene: () => `<rect width="400" height="220" fill="#9fd4ff"/><rect class="cl-dark" width="400" height="220" fill="#34495e"/>
        <g class="cl-rbow">${['#ff3b30', '#ff9500', '#ffd60a', '#34c759', '#1e88e5', '#8e44ec'].map((c, i) => `<path class="cl-arc" d="M${200 - 170 + i * 9} 190 A${170 - i * 9} ${170 - i * 9} 0 0 1 ${200 + 170 - i * 9} 190" fill="none" stroke="${c}" stroke-width="9"/>`).join('')}</g>
        <g class="cl-sun"><g transform="translate(345,45) scale(.62)">${sun()}</g></g>
        <path d="M0 180 Q100 165 200 180 T400 175 V220 H0Z" fill="#62c843"/>
        <ellipse class="cl-puddle" cx="200" cy="196" rx="80" ry="10" fill="#3aa0e8" stroke="#1565c0" stroke-width="2"/>
        <g class="cl-rain">${Array.from({ length: 14 }, (_, i) => `<path class="cl-drop" style="animation-delay:${(i * 0.13 % 0.6).toFixed(2)}s" d="M${135 + i * 10} ${100 + (i % 3) * 8} l-3 12" stroke="#2f7de1" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>
        <g class="cl-cap"><g transform="translate(200,62) scale(.95)"><g class="cl-hop">${cloud()}</g></g></g>`,
      script: [[0, 'Ahoy, Weather Club! Clouds are made of teeny tiny water drops.', '', s => VOICE.cloud(s)], [2800, 'When I fill up with LOTS of drops, I get heavy...', 'a1', s => s.tone(180, 0.6, { type: 'sine', slide: 90, vol: 0.2 })], [4800, '...and it RAINS! Pitter, patter!', 'a2', s => s.noise(1.2, { freq: 3000, vol: 0.12 })], [6800, 'Splish, splash! PUDDLES!', 'a3', s => s.splat()], [8400, 'Then the sun comes out...', 'a4', s => s.ding()], [9900, 'Sun + rain = a RAINBOW! Hooray!', 'a5', s => s.sparkle(), 'hop'], [12400, '', 'end', s => s.win()]]
    },
    bugs: {
      scene: () => `<rect width="400" height="220" fill="#bff0ff"/><path d="M0 170 Q200 150 400 170 V220 H0Z" fill="#7fd65a"/>
        ${[[30, 180, '#ff4fa3'], [370, 186, '#ffd23f'], [60, 200, '#8e44ec'], [340, 204, '#fff']].map(f => `<circle cx="${f[0]}" cy="${f[1]}" r="8" fill="${f[2]}" stroke="#fff" stroke-width="2"/>`).join('')}
        ${[120, 200, 280].map(x => `<rect x="${x - 30}" y="160" width="60" height="6" rx="3" fill="#2e7d32"/>`).join('')}
        <g class="cl-b1"><g transform="translate(120,112) scale(.8)"><g class="cl-hop">${bug('C', '#ff4b3a')}</g></g></g>
        <g class="cl-b2"><g transform="translate(200,112) scale(.8)"><g class="cl-hop">${bug('A', '#1e88e5')}</g></g></g>
        <g class="cl-b3"><g transform="translate(280,112) scale(.8)"><g class="cl-hop">${bug('T', '#ffb300')}</g></g></g>
        <g class="cl-cat"><text x="355" y="70" font-size="54" text-anchor="middle">🐱</text></g>`,
      script: [[0, 'Bzzzz! Here come the Letter Bugs!', '', s => VOICE.bugs(s)], [1800, 'I\'m C! C says /k/ /k/ /k/!', 'a1', s => s.play('C5 C5', { tempo: 400, vol: 0.1 })], [3700, 'I\'m A! A says /a/ /a/ /a/!', 'a2', s => s.play('E5 E5', { tempo: 400, vol: 0.1 })], [5600, 'I\'m T! T says /t/ /t/ /t/!', 'a3', s => s.play('G5 G5', { tempo: 400, vol: 0.1 })], [7500, 'Put us together... C... A... T...', 'a4', s => s.play('C5 E5 G5', { tempo: 160, vol: 0.1 }), 'hop'], [9500, 'CAT! Meow!', 'a5', s => s.sparkle(), 'hop'], [11600, '', 'end', s => s.win()]]
    },
    glo: {
      scene: () => `<rect width="400" height="220" fill="#13235b"/>${Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 97) % 400}" cy="${(i * 53) % 140}" r="${i % 3 ? 1 : 1.8}" fill="#fff" opacity=".8"/>`).join('')}
        <g class="cl-moon"><circle cx="340" cy="50" r="26" fill="#fff6c4"/><circle cx="332" cy="46" r="2.5" fill="#8a7a3a"/><circle cx="348" cy="46" r="2.5" fill="#8a7a3a"/><path d="M332 58 Q340 64 348 58" stroke="#8a7a3a" stroke-width="2" fill="none"/></g>
        <path d="M0 175 Q120 150 230 172 T400 168 V220 H0Z" fill="#1e4d2b"/>
        ${[[170, 70], [240, 110], [300, 140], [200, 150], [130, 120]].map((p, i) => `<g class="cl-f f${i + 1}"><circle cx="${p[0]}" cy="${p[1]}" r="13" fill="#fff59d" opacity=".45"/><circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#ffee58"/><text x="${p[0]}" y="${p[1] - 16}" text-anchor="middle" class="cl-n">${i + 1}</text></g>`).join('')}
        <g class="cl-glo"><g transform="translate(62,104) scale(.68)"><g class="cl-hop">${glo()}</g></g></g>`,
      script: [[0, 'Hi, I\'m Glo! It\'s almost bedtime. Let\'s count my friends!', '', s => VOICE.glo(s)], [2600, 'ONE!', 'a1', s => s.tone('C5', 0.3, { type: 'sine' })], [3600, 'TWO!', 'a2', s => s.tone('D5', 0.3, { type: 'sine' })], [4600, 'THREE!', 'a3', s => s.tone('E5', 0.3, { type: 'sine' })], [5600, 'FOUR!', 'a4', s => s.tone('F5', 0.3, { type: 'sine' })], [6600, 'FIVE! Five fireflies, glowing bright!', 'a5', s => s.tone('G5', 0.5, { type: 'sine' }), 'hop'], [8600, 'Goodnight, PuddleKids. Sweet dreams!', 'a6', s => s.play('G5 E5 C5:2', { tempo: 140, type: 'sine', vol: 0.15 })], [11400, '', 'end', s => s.win()]]
    }
  };

  function showPage(page, ctx) {
    const id = ctx.path.split('/')[2];
    const s = SHOWS.find(x => x.id === id);
    if (!s) { showsPage(page, ctx); return; }
    ctx.setTitle('PuddleKids.org - ' + s.title);
    const clip = CLIPS[s.id];
    const G = SHOW_GAME[s.id];
    // each show is its own little microsite: own banner, own look, own nav, a way back to the main site
    page.innerHTML = `<div class="pk-ms pk-ms-${s.id}" style="--sc:${s.color}">
      <div class="pk-ms-head">
        <a class="pk-ms-home" data-go="/" title="Back to PuddleKids"><span class="pk-logo-ring">${pipHead()}</span><span>&laquo; Back to<br>PuddleKids</span></a>
        <div class="pk-ms-word">${s.title}</div>
        <div class="pk-ms-nav"><a class="on">Watch</a><a class="pk-ms-print">Print<br>&amp; Do</a><a data-go="${G[0]}">Play<br>${G[1]}</a><a class="pk-ms-meet">Meet<br>${s.who}</a></div>
      </div>
      <div class="pk-wrap pk-show">
        <div class="pk-show-l">
          <div class="pk-tv"><div class="pk-tv-ant"></div>
            <div class="pk-tv-screen"><svg class="pk-clip" viewBox="0 0 400 220">${clip.scene()}
              <g class="cl-end"><rect width="400" height="220" fill="${s.color}"/><text x="200" y="100" text-anchor="middle" class="cl-endt">The End!</text><text x="200" y="135" text-anchor="middle" class="cl-ends">${s.title} · PuddleKids</text></g></svg>
              <div class="pk-cap hidden"></div><button class="pk-btn pink pk-tv-play">&#9654; Watch a clip!</button></div>
            <div class="pk-tv-knobs"><i></i><i></i><em>[CC]</em><span>PKTV 8</span></div>
          </div>
        </div>
        <div class="pk-show-r">
          <div class="pk-show-title"><a class="pk-ms-meet2" title="Click to meet ${s.who}!">${showArt(s)}</a><div><div class="pk-when">${s.when} on your local station</div><small>&#9668; Click on ${s.who} to learn more!</small></div></div>
          <p>${s.blurb}</p>
          <p class="pk-learn"><b>What kids learn:</b> ${s.learn}</p>
          <div class="pk-activity"><button class="pk-btn sm pk-printact">${ico('printer')} Print it!</button><h4>${ico('scissors')} Printable Activity:<br>${s.act[0]}</h4><p>${s.act[1]} <i>(opens in a new window)</i></p></div>
          <div class="pk-more">Visit another show: ${SHOWS.filter(x => x !== s).map(x => `<a data-go="/shows/${x.id}">${x.title}</a>`).join(' · ')}</div>
        </div>
      </div>
      <div class="pk-ms-foot">[ <a data-go="/">PuddleKids Home</a> | <a class="pk-ms-print">Print &amp; Do</a> | <a data-go="${G[0]}">Play ${G[1]}</a> | <a data-go="/shows">All Shows</a> | <a data-go="/parents">Parents &amp; Teachers</a> | <a data-go="/sitemap">Site Map</a> ]<br>
        &copy; 2002 Puddleton Public Media. ${s.title} is produced for PuddleKids by Puddleton Public Media.</div>
      </div>`;
    const meet = () => {
      ctx.sfx.pop(); (VOICE[s.ch] || (z => z.pop()))(ctx.sfx);
      const w = ctx.window({ title: 'Meet ' + s.who + ' - PuddleKids', width: 330, cls: 'pk-profwin' });
      w.el.classList.add('site-puddlekids');
      w.body.innerHTML = `<div class="pk-prof pk-ms-${s.id}" style="--sc:${s.color}"><div class="pk-prof-art">${showArt(s)}</div>
        <h2>All About ${s.who}!</h2><ul>${s.facts.map(f => `<li>${f}</li>`).join('')}</ul>
        <div class="pk-prof-btns"><button class="xp-btn pk-prof-x">Close Window</button></div></div>`;
      w.body.querySelector('.pk-prof-x').onclick = () => { ctx.sfx.click(); w.close(); };
    };
    const ld = document.createElement('div');
    ld.className = 'pk-loading';
    ld.innerHTML = `<div><b>Loading ${s.title}...</b><div class="pk-ldbar"><i></i></div><small>Please wait. 56K modems may take a moment.</small></div>`;
    page.querySelector('.pk-ms').appendChild(ld);
    ctx.timeout(() => ld.remove(), 900);
    page.querySelectorAll('.pk-ms-meet, .pk-ms-meet2').forEach(el => el.onclick = meet);
    page.querySelectorAll('.pk-ms-print').forEach(el => el.onclick = () => page.querySelector('.pk-printact').click());
    const svg = page.querySelector('.pk-clip'), capEl = page.querySelector('.pk-cap'), btn = page.querySelector('.pk-tv-play');
    let tok = 0;
    const play = () => {
      const my = ++tok;
      btn.classList.add('hidden');
      svg.setAttribute('class', 'pk-clip reset');
      svg.getBoundingClientRect();
      svg.setAttribute('class', 'pk-clip playing');
      clip.script.forEach(([t, say, cls, sfx, hop]) => ctx.timeout(() => {
        if (my !== tok) return;
        if (cls) svg.classList.add(cls);
        if (say) { capEl.textContent = say; capEl.classList.remove('hidden'); retrigger(capEl, 'pop'); }
        if (sfx) sfx(ctx.sfx);
        if (hop) svg.querySelectorAll('.cl-hop').forEach(h => retrigger(h, 'hop'));
        if (cls === 'end') {
          capEl.classList.add('hidden');
          btn.innerHTML = '&#8635; Watch again!'; btn.classList.remove('hidden'); btn.classList.add('again');
          const seen = ctx.store.get('clips', []);
          if (!seen.includes(s.id)) { seen.push(s.id); ctx.store.set('clips', seen); }
          if (seen.length >= 3) ctx.award('clips', '📺', 'TV Time (watched 3 PuddleKids clips)');
          else ctx.toast(`You watched ${seen.length} of 5 clips! Watch 3 for a sticker.`);
        }
      }, t + 300));
    };
    btn.onclick = () => { ctx.sfx.pop(); play(); };
    page.querySelector('.pk-printact').onclick = () => {
      const w = ctx.window({ title: 'Print', width: 330, cls: 'pk-printwin' });
      w.el.classList.add('site-puddlekids');
      printFlow(w.body, ctx, s.act[0] + '.pdf', () => w.close());
    };
  }

  /* ================= GAMES LIST ================= */
  const GAMES = [
    { go: '/games/memory', face: 'pip', title: 'Memory Match', who: 'with Pip', blurb: 'Flip the cards and find the matching friends!', skill: 'Memory', color: '#2fb84a' },
    { go: '/games/paint', face: 'wanda', title: 'Paint Party', who: 'with Wanda Wombat', blurb: 'Color pictures with paint and stamps. Then print!', skill: 'Art', color: '#8e44ec' },
    { go: '/games/fireflies', face: 'glo', title: 'Firefly Count', who: 'with Glo', blurb: 'How many fireflies are glowing tonight?', skill: 'Math', color: '#1e6fe0' },
    { go: '/games/letterbugs', face: 'bugR', title: 'Letter Bug Pop', who: 'with the Letter Bugs', blurb: 'Pop the bugs to spell the word!', skill: 'Reading', color: '#ff4b3a', isNew: 1 },
    { go: '/singalong', face: 'cloud', title: 'Sing-Along', who: 'with Captain Cloud', blurb: 'Play the xylophone and sing the theme song!', skill: 'Music', color: '#ff9500' }
  ];
  function gamesPage(page, ctx) {
    ctx.setTitle('PuddleKids.org - Games');
    page.innerHTML = `${header('games')}
      <div class="pk-wrap">
        <h1 class="pk-h1">${ico('dice', 'big')}PuddleKids Games <small>Play and learn!</small></h1>
        <div class="pk-gcards">${GAMES.map((g, i) => `<a class="pk-gcard" data-go="${g.go}" style="--sc:${g.color};animation-delay:${i * 0.08}s">
          <span class="pk-skill">${g.skill}</span>${g.isNew ? NEW : ''}<div class="pk-gcart">${art(FACE[g.face]())}</div>
          <b>${g.title}</b><small>${g.who}</small><p>${g.blurb}</p><span class="pk-play">PLAY!</span></a>`).join('')}</div>
        <p class="pk-fine"><span class="pk-getflash">&#9670; Get FlashPlay</span> Requires FlashPlay 6 or higher. Having trouble? Ask a grown-up to visit our <a data-go="/parents">Parents &amp; Teachers</a> page.</p>
      </div>${footer(ctx)}`;
  }

  function gamePage(title, sub, bg, runner) {
    return (page, ctx) => {
      ctx.setTitle('PuddleKids.org - ' + title);
      page.innerHTML = `${header('games')}
        <div class="pk-wrap pk-gamepage"><div class="pk-gp-title"><h1>${title}</h1><span>${sub}</span><a class="pk-gp-back" data-go="/games">&laquo; All Games</a></div>
        <table class="pk-gp-tab"><tr><td class="pk-flashhost"></td><td class="pk-gp-side">
          <div class="pk-box"><h3>More Games</h3>${GAMES.filter(g => g.title !== title).map(g => `<a data-go="${g.go}">${g.title}</a>`).join('')}</div>
          <div class="pk-box pk-gp-tip"><h3>Grown-Ups</h3>Games need <b>FlashPlay 6</b>. Sound on? Turn up those speakers!</div>
          <span class="pk-88 b-flash"><b>&#9670; FlashPlay</b><i>GET IT FREE</i></span>
        </td></tr></table></div>${footer(ctx)}`;
      ctx.flash(page.querySelector('.pk-flashhost'), { width: 640, height: 400, title, bg, color: '#fff' }).then(stage => {
        stage.classList.add('site-puddlekids', 'pk-stage');
        runner(stage, ctx);
      });
    };
  }

  /* ================= GAME: MEMORY MATCH ================= */
  function memoryGame(stage, ctx) {
    const LV = { easy: { pairs: 4, cols: 4, w: 112, h: 142 }, medium: { pairs: 6, cols: 6, w: 92, h: 130 }, hard: { pairs: 9, cols: 6, w: 86, h: 102 } };
    const FACES = ['pip', 'wanda', 'cloud', 'glo', 'bugR', 'bugB', 'bugY', 'sun', 'rainbow'];
    const VO = { pip: 'pip', wanda: 'wanda', cloud: 'cloud', glo: 'glo', bugR: 'bugs', bugB: 'bugs', bugY: 'bugs' };
    function menu() {
      const best = ctx.store.get('memBest', {});
      stage.innerHTML = `<div class="pk-g pk-mem"><div class="pk-menu">
        ${art(pip(), 'pk-menu-ch')}
        <h2>Pip's Memory Pond</h2><p>Flip two cards at a time. Find all the friends that match!</p>
        <div class="pk-levels">${Object.keys(LV).map(k => `<button class="pk-btn pk-lv-${k}" data-lv="${k}">${cap(k)}<small>${LV[k].pairs} pairs${best[k] ? ' · best ' + best[k] + ' moves' : ''}</small></button>`).join('')}</div>
        <div class="pk-ovcopy">&copy; 2002 Puddleton Public Media &middot; FlashPlay 6</div>
      </div></div>`;
      stage.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { ctx.sfx.pop(); start(b.dataset.lv); });
    }
    function start(lv) {
      const L = LV[lv];
      const deck = shuffle(shuffle(FACES.slice()).slice(0, L.pairs).flatMap(f => [f, f]));
      stage.innerHTML = `<div class="pk-g pk-mem">
        <div class="pk-hud"><button class="pk-btn sm pk-back">◀ Menu</button><span>Moves: <b class="mv">0</b></span><span>Pairs: <b class="pr">0</b> / ${L.pairs}</span></div>
        <div class="pk-grid" style="grid-template-columns:repeat(${L.cols}, ${L.w}px)">${deck.map((f, i) => `<div class="pk-card" data-i="${i}" style="width:${L.w}px;height:${L.h}px;animation-delay:${i * 0.04}s"><div class="pk-in">
          <div class="pk-face pk-backf"><span>?</span></div><div class="pk-face pk-front">${art(FACE[f]())}</div></div></div>`).join('')}</div></div>`;
      const g = stage.querySelector('.pk-mem');
      stage.querySelector('.pk-back').onclick = () => { ctx.sfx.click(); menu(); };
      let open = [], lock = false, moves = 0, pairs = 0;
      stage.querySelectorAll('.pk-card').forEach(c => c.addEventListener('pointerdown', () => {
        if (lock || c.classList.contains('up')) return;
        c.classList.add('up'); ctx.sfx.tone(600 + open.length * 200, 0.08, { type: 'sine', slide: 900, vol: 0.18 });
        open.push(c);
        if (open.length < 2) return;
        moves++; g.querySelector('.mv').textContent = moves;
        const [a, b] = open; open = [];
        const fa = deck[a.dataset.i], fb = deck[b.dataset.i];
        if (fa === fb) {
          pairs++; g.querySelector('.pr').textContent = pairs;
          ctx.timeout(() => {
            a.classList.add('got'); b.classList.add('got');
            (VOICE[VO[fa]] || (s => s.coin()))(ctx.sfx);
            const r = b.getBoundingClientRect(), sr = stage.getBoundingClientRect(), k = stage.offsetWidth / sr.width;
            burst(stage, (r.left - sr.left + r.width / 2) * k, (r.top - sr.top + r.height / 2) * k, { n: 14 });
            if (pairs === L.pairs) win(lv, moves); else if (Math.random() < 0.6) cheer(stage);
          }, 350);
        } else {
          lock = true;
          ctx.timeout(() => { a.classList.remove('up'); b.classList.remove('up'); ctx.sfx.tone(300, 0.12, { type: 'triangle', slide: 200, vol: 0.12 }); lock = false; }, 850);
        }
      }));
    }
    function win(lv, moves) {
      const L = LV[lv];
      const best = ctx.store.get('memBest', {});
      const rec = !best[lv] || moves < best[lv];
      if (rec) { best[lv] = moves; ctx.store.set('memBest', best); }
      const st = moves <= L.pairs * 1.5 ? 3 : moves <= L.pairs * 2.2 ? 2 : 1;
      ctx.timeout(() => {
        ctx.sfx.win(); ctx.confetti(50);
        panel(stage, `${art(pip(), 'pk-ov-ch')}<h2>${pick(CHEERS)}</h2>${stars(st)}<p>You matched all ${L.pairs} pairs in <b>${moves}</b> moves!${rec ? ' <span class="pk-new">NEW BEST!</span>' : ''}</p>
          <div class="pk-ovbtns"><button class="pk-btn pk-again">Play Again</button><button class="pk-btn alt pk-menu-b">Pick Level</button></div>`);
        stage.querySelector('.pk-again').onclick = () => { ctx.sfx.pop(); start(lv); };
        stage.querySelector('.pk-menu-b').onclick = () => { ctx.sfx.pop(); menu(); };
        ctx.award('memory', '🃏', 'Memory Match Champ');
        if (lv === 'hard') ctx.award('memory-hard', '🧠', 'Super Memory (beat Hard mode)');
      }, 700);
    }
    menu();
  }

  /* ================= GAME: PAINT PARTY ================= */
  const PAGES = [
    { name: 'Pip on a Lily Pad', svg: `
      <rect class="rg" x="0" y="0" width="400" height="232"/>
      <circle class="rg" cx="335" cy="60" r="34"/>
      <path class="rg" d="M50 100 a22 22 0 0 1 28 -28 a30 30 0 0 1 54 -6 a22 22 0 0 1 30 28 a14 14 0 0 1 -2 28 h-104 a14 14 0 0 1 -6 -22z"/>
      <rect class="rg" x="0" y="232" width="400" height="148"/>
      <rect class="rg" x="30" y="160" width="7" height="90"/><rect class="rg" x="23" y="138" width="21" height="40" rx="10"/>
      <rect class="rg" x="365" y="170" width="7" height="80"/><rect class="rg" x="358" y="150" width="21" height="38" rx="10"/>
      <ellipse class="rg" cx="200" cy="335" rx="135" ry="38"/>
      <ellipse class="rg" cx="152" cy="350" rx="32" ry="12"/><ellipse class="rg" cx="248" cy="350" rx="32" ry="12"/>
      <ellipse class="rg" cx="200" cy="300" rx="62" ry="45"/>
      <ellipse class="rg" cx="200" cy="312" rx="36" ry="26"/>
      <circle class="rg" cx="160" cy="186" r="30"/><circle class="rg" cx="240" cy="186" r="30"/>
      <ellipse class="rg" cx="200" cy="228" rx="84" ry="46"/>
      <circle class="rg" cx="160" cy="186" r="17"/><circle class="rg" cx="240" cy="186" r="17"/>
      <circle class="dk" cx="165" cy="189" r="8"/><circle class="dk" cx="245" cy="189" r="8"/>
      <circle class="rg" cx="138" cy="238" r="10"/><circle class="rg" cx="262" cy="238" r="10"/>
      <path class="ln" d="M152 232 Q200 268 248 232"/>
      <path class="rg" d="M146 262 Q200 286 254 262 L250 282 Q200 304 150 282Z"/>` },
    { name: 'Wanda\'s Art Barn', svg: `
      <rect class="rg" x="0" y="0" width="400" height="250"/>
      <circle class="rg" cx="58" cy="58" r="34"/>
      <path class="rg" d="M220 70 a20 20 0 0 1 26 -24 a28 28 0 0 1 50 -4 a20 20 0 0 1 26 26 a12 12 0 0 1 -2 24 h-94 a12 12 0 0 1 -6 -22z"/>
      <path class="rg" d="M0 236 Q100 196 200 228 Q300 196 400 224 V380 H0Z"/>
      <rect class="rg" x="28" y="230" width="22" height="110"/><circle class="rg" cx="39" cy="206" r="40"/>
      <rect class="rg" x="110" y="172" width="180" height="170"/>
      <path class="rg" d="M96 176 L140 112 L200 82 L260 112 L304 176Z"/>
      <rect class="rg" x="180" y="112" width="40" height="34"/>
      <rect class="rg" x="160" y="252" width="80" height="90"/>
      <path class="ln" d="M160 252 L240 342 M240 252 L160 342"/>
      <rect class="rg" x="124" y="196" width="30" height="30"/><rect class="rg" x="246" y="196" width="30" height="30"/>
      <rect class="rg" x="312" y="262" width="12" height="74"/><rect class="rg" x="344" y="262" width="12" height="74"/><rect class="rg" x="376" y="262" width="12" height="74"/>
      <rect class="rg" x="304" y="276" width="96" height="10"/><rect class="rg" x="304" y="306" width="96" height="10"/>
      <path class="ln" d="M70 342 v24 M96 350 v22"/><circle class="rg" cx="70" cy="340" r="11"/><circle class="rg" cx="96" cy="348" r="11"/>
      <circle class="rg" cx="330" cy="355" r="11"/><circle class="rg" cx="362" cy="350" r="11"/>` },
    { name: 'Captain Cloud\'s Rainbow', svg: '' },
    { name: 'Letter Bug Garden', svg: '' }
  ];
  (function () {
    const ann = (cx, cy, R, r) => `M${cx - R} ${cy} A${R} ${R} 0 0 1 ${cx + R} ${cy} L${cx + r} ${cy} A${r} ${r} 0 0 0 ${cx - r} ${cy}Z`;
    let bands = '';
    for (let i = 0; i < 5; i++) bands += `<path class="rg" d="${ann(200, 300, 190 - i * 20, 170 - i * 20)}"/>`;
    PAGES[2].svg = `<rect class="rg" x="0" y="0" width="400" height="380"/>${bands}
      <path class="rg" d="M0 300 Q100 268 200 296 Q300 326 400 288 V380 H0Z"/>
      <path class="rg" d="M118 204 a30 30 0 0 1 12 -54 a40 40 0 0 1 70 -24 a36 36 0 0 1 62 18 a28 28 0 0 1 10 60 z"/>
      <path class="rg" d="M164 132 L236 132 L242 102 Q200 80 158 102Z"/>
      <path class="rg" d="M148 136 Q200 150 252 136 L250 126 Q200 140 150 126Z"/>
      <circle class="rg" cx="200" cy="110" r="8"/>
      <ellipse class="dk" cx="182" cy="166" rx="5" ry="8"/><ellipse class="dk" cx="218" cy="166" rx="5" ry="8"/>
      <path class="ln" d="M184 184 Q200 196 216 184"/>
      <circle class="rg" cx="166" cy="182" r="8"/><circle class="rg" cx="234" cy="182" r="8"/>
      ${[[150, 222], [188, 240], [226, 226], [262, 244]].map(p => `<path class="rg" d="M${p[0]} ${p[1]} q-10 16 0 22 q10 -6 0 -22z"/>`).join('')}
      <ellipse class="rg" cx="200" cy="345" rx="80" ry="15"/>`;
    let petals = '';
    for (let i = 0; i < 6; i++) petals += `<ellipse class="rg" cx="0" cy="-42" rx="20" ry="32" transform="translate(150,140) rotate(${i * 60})"/>`;
    PAGES[3].svg = `<rect class="rg" x="0" y="0" width="400" height="262"/><circle class="rg" cx="400" cy="0" r="62"/>
      <rect class="rg" x="0" y="262" width="400" height="118"/>
      <rect class="rg" x="144" y="170" width="12" height="190"/>
      <path class="rg" d="M156 300 q44 -36 80 -12 q-34 34 -80 12z"/><path class="rg" d="M144 260 q-44 -36 -80 -12 q34 34 80 12z"/>
      ${petals}<circle class="rg" cx="150" cy="140" r="28"/>
      <path class="ln" d="M300 196 l-14 -22 M320 196 l14 -22"/>
      <ellipse class="rg" cx="278" cy="214" rx="18" ry="11" transform="rotate(-30 278 214)"/><ellipse class="rg" cx="342" cy="214" rx="18" ry="11" transform="rotate(30 342 214)"/>
      <path class="rg" d="M310 210 A42 42 0 0 0 310 294 Z"/><path class="rg" d="M310 210 A42 42 0 0 1 310 294 Z"/>
      <circle class="rg" cx="310" cy="206" r="18"/>
      <circle class="rg" cx="290" cy="240" r="8"/><circle class="rg" cx="294" cy="270" r="7"/><circle class="rg" cx="330" cy="240" r="8"/><circle class="rg" cx="326" cy="270" r="7"/>
      <circle class="rg" cx="70" cy="70" r="20"/><circle class="rg" cx="70" cy="48" r="10"/><path class="ln" d="M50 64 l-14 -8 M90 64 l14 -8"/>
      <path class="ln" d="M20 380 l8 -26 l8 26 M220 380 l8 -22 l8 22 M370 380 l8 -26 l8 26"/>`;
  })();

  function paintGame(stage, ctx) {
    const PAL = ['#ff3b30', '#ff9500', '#ffde00', '#8be04e', '#2fb84a', '#5ac8fa', '#1e6fe0', '#8e44ec', '#ff6fb5', '#9b6234', '#444444', '#ffffff'];
    const STAMPS = ['⭐', '🌸', '🐞', '❤️', '🐸'];
    let pg = 0, color = PAL[0], stamp = null;
    const fills = ctx.store.get('paintFills', {});
    stage.innerHTML = `<div class="pk-g pk-paint">
      <div class="pk-paper"><svg viewBox="0 0 400 380"></svg><div class="pk-pname"></div></div>
      <div class="pk-ptools">
        <div class="pk-pt-title">Paint Party!</div>
        <div class="pk-pal">${PAL.map((c, i) => `<button class="pk-sw ${i ? '' : 'on'}" data-c="${c}" style="--c:${c}"></button>`).join('')}</div>
        <div class="pk-stamps">${STAMPS.map(s => `<button class="pk-stamp" data-s="${s}">${s}</button>`).join('')}</div>
        <div class="pk-prow"><button class="pk-btn sm pk-prev">◀</button><span class="pk-pgn"></span><button class="pk-btn sm pk-next">▶</button></div>
        <div class="pk-prow"><button class="pk-btn sm alt pk-clear">Clear</button><button class="pk-btn sm pk-print">${ico('printer')} Print</button></div>
      </div></div>`;
    const svg = stage.querySelector('.pk-paper svg'), paper = stage.querySelector('.pk-paper');
    function load() {
      svg.innerHTML = PAGES[pg].svg + '<g class="pk-stamplayer"></g>';
      const f = fills[pg] || {};
      svg.querySelectorAll('.rg').forEach((r, i) => { r.dataset.i = i; if (f[i]) r.style.fill = f[i]; });
      stage.querySelector('.pk-pname').textContent = PAGES[pg].name;
      stage.querySelector('.pk-pgn').textContent = `Page ${pg + 1} of ${PAGES.length}`;
    }
    const colored = () => Object.values(fills[pg] || {}).filter(c => c !== '#ffffff').length;
    paper.addEventListener('pointerdown', e => {
      const p = ctx.toLocal(paper, e);
      if (stamp) {
        const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        t.setAttribute('x', p.x); t.setAttribute('y', p.y); t.setAttribute('class', 'pk-st');
        t.textContent = stamp;
        svg.querySelector('.pk-stamplayer').appendChild(t);
        ctx.sfx.tone(800, 0.06, { type: 'square', vol: 0.1 }); ctx.sfx.pop();
        burst(stage, p.x + 10, p.y + 10, { n: 6, items: ['✦'], spread: 30, size: 14 });
        return;
      }
      const r = e.target.closest('.rg');
      if (!r) return;
      r.style.fill = color;
      (fills[pg] = fills[pg] || {})[r.dataset.i] = color;
      ctx.store.set('paintFills', fills);
      retrigger(r, 'pop');
      ctx.sfx.tone(rnd(300, 500), 0.15, { type: 'sine', slide: rnd(700, 1000), vol: 0.2 });
      ctx.sfx.noise(0.08, { freq: 1500, vol: 0.08 });
      burst(stage, p.x + 10, p.y + 10, { n: 8, items: ['●'], colors: [color], spread: 36, size: 12 });
    });
    stage.querySelectorAll('.pk-sw').forEach(b => b.addEventListener('pointerdown', () => {
      color = b.dataset.c; stamp = null;
      stage.querySelectorAll('.pk-sw,.pk-stamp').forEach(x => x.classList.remove('on')); b.classList.add('on');
      ctx.sfx.tone(900, 0.05, { type: 'sine', vol: 0.15 });
    }));
    stage.querySelectorAll('.pk-stamp').forEach(b => b.addEventListener('pointerdown', () => {
      stamp = b.dataset.s;
      stage.querySelectorAll('.pk-sw,.pk-stamp').forEach(x => x.classList.remove('on')); b.classList.add('on');
      ctx.sfx.boing();
    }));
    stage.querySelector('.pk-prev').onclick = () => { pg = (pg + PAGES.length - 1) % PAGES.length; ctx.sfx.whoosh ? ctx.sfx.whoosh() : ctx.sfx.click(); load(); };
    stage.querySelector('.pk-next').onclick = () => { pg = (pg + 1) % PAGES.length; ctx.sfx.whoosh ? ctx.sfx.whoosh() : ctx.sfx.click(); load(); };
    stage.querySelector('.pk-clear').onclick = () => { delete fills[pg]; ctx.store.set('paintFills', fills); ctx.sfx.splat(); load(); };
    stage.querySelector('.pk-print').onclick = () => {
      ctx.sfx.click();
      const ov = panel(stage, `<div class="pk-xpwin"><div class="pk-xptitle">Print <b>&#215;</b></div><div class="pk-xpbody"></div></div>`);
      ov.classList.add('pk-ov-print');
      ov.querySelector('.pk-xptitle b').onclick = () => ov.classList.add('hidden');
      printFlow(ov.querySelector('.pk-xpbody'), ctx, PAGES[pg].name + '.bmp', printed => {
        ov.classList.add('hidden');
        if (!printed) return;
        if (colored() >= 5) { cheer(stage, 'Beautiful!'); ctx.confetti(40); ctx.award('paint', '🖍️', 'Little Artist (printed a Paint Party picture)'); }
        else cheer(stage, 'Try adding more colors!', 'small');
      });
    };
    load();
  }

  /* ================= GAME: FIREFLY COUNT ================= */
  function fireflyGame(stage, ctx) {
    const W = 640, H = 400, ROUNDS = 10;
    stage.innerHTML = `<div class="pk-g pk-ff"><canvas width="${W}" height="${H}"></canvas>
      <div class="pk-ff-glo">${art(glo())}</div><div class="pk-ff-say hidden"></div>
      <div class="pk-ff-hud hidden"><span class="rd"></span><span class="st"></span></div>
      <div class="pk-ff-ans"></div></div>`;
    const cv = stage.querySelector('canvas'), g = cv.getContext('2d');
    const say = stage.querySelector('.pk-ff-say'), ans = stage.querySelector('.pk-ff-ans'), hud = stage.querySelector('.pk-ff-hud');
    const sky = Array.from({ length: 70 }, () => ({ x: rnd(0, W), y: rnd(0, 230), r: rnd(0.5, 1.8), p: rnd(0, 6) }));
    let flies = [], round = 0, starsWon = 0, tries = 0, n = 0, tapN = 0, state = 'menu', T = 0;
    const talk = (txt) => { say.innerHTML = txt; say.classList.remove('hidden'); retrigger(say, 'pop'); };
    // gentle start (few, nearly still fireflies, 3 big choices), slow ramp later
    function level() { return round <= 3 ? { lo: 1, hi: 4, sp: 6, blink: 0, opts: 3 } : round <= 6 ? { lo: 3, hi: 7, sp: 18, blink: 0, opts: 3 } : round <= 9 ? { lo: 5, hi: 9, sp: 30, blink: 1, opts: 4 } : { lo: 6, hi: 11, sp: 38, blink: 1, opts: 4 }; }
    function spawn(k, sp) {
      flies = [];
      let guard = 0;
      while (flies.length < k && guard++ < 3000) {
        const f = { x: rnd(150, 600), y: rnd(50, 250), a: rnd(0, 6.28), sp: sp * rnd(0.7, 1.2), ph: rnd(0, 6.28), label: 0, flash: 0, born: rnd(0, 0.5) };
        if (flies.every(o => Math.hypot(o.x - f.x, o.y - f.y) > 52)) flies.push(f);
      }
    }
    function nextRound() {
      round++; tries = 0; tapN = 0;
      if (round > ROUNDS) return end();
      const L = level();
      n = ri(L.lo, L.hi);
      spawn(n, L.sp);
      hud.classList.remove('hidden');
      hud.querySelector('.rd').textContent = `Jar ${round} of ${ROUNDS}`;
      hud.querySelector('.st').textContent = '★ ' + starsWon;
      const opts = new Set([n]);
      while (opts.size < L.opts) { const v = n + ri(-3, 3); if (v >= 1 && v <= 14) opts.add(v); }
      ans.innerHTML = [...opts].sort((a, b) => a - b).map((v, i) => `<button class="pk-num" data-v="${v}" style="animation-delay:${i * 0.07}s">${v}</button>`).join('');
      ans.querySelectorAll('.pk-num').forEach(b => b.onclick = () => answer(+b.dataset.v, b));
      talk(round === 1 ? 'How many fireflies do you see?<br><small>Tip: tap each one to count it!</small>' : pick(['How many fireflies now?', 'Count with me! How many?', 'How many are glowing?']));
      state = 'play';
      ctx.sfx.sparkle();
    }
    function answer(v, b) {
      if (state !== 'play') return;
      if (v === n) {
        state = 'count';
        if (tries === 0) starsWon++;
        hud.querySelector('.st').textContent = '★ ' + starsWon;
        b.classList.add('right'); ans.querySelectorAll('.pk-num').forEach(x => x.disabled = true);
        ctx.sfx.coin();
        const scale = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'F6', 'G6', 'A6', 'B6'];
        flies.forEach(f => f.label = 0);
        flies.slice().sort((a, b2) => a.x - b2.x).forEach((f, i) => ctx.timeout(() => { f.label = i + 1; f.flash = 1; ctx.sfx.tone(scale[i], 0.18, { type: 'sine', vol: 0.18 }); }, 300 + i * 330));
        ctx.timeout(() => { talk(`<b>${n}!</b> ${pick(CHEERS)}`); cheer(stage); VOICE.glo(ctx.sfx); }, 400 + n * 330);
        ctx.timeout(nextRound, 1900 + n * 330);
      } else {
        tries++;
        b.disabled = true; b.classList.add('wrong');
        ctx.sfx.error();
        talk(pick(['Hmm, not quite! Let\'s count again.', 'Oopsie! Try tapping each firefly.', 'So close! Count one more time.']));
      }
    }
    function end() {
      state = 'end'; ans.innerHTML = ''; flies = []; say.classList.add('hidden');
      const best = ctx.store.get('ffBest', 0);
      if (starsWon > best) ctx.store.set('ffBest', starsWon);
      ctx.sfx.win(); ctx.confetti(50);
      panel(stage, `${art(glo(), 'pk-ov-ch')}<h2>${starsWon >= 7 ? 'Super counting!' : 'Nice counting!'}</h2>
        <p>You got <b>${starsWon}</b> of ${ROUNDS} jars right on the first try!</p>${stars(starsWon >= 9 ? 3 : starsWon >= 6 ? 2 : 1)}
        <div class="pk-ovbtns"><button class="pk-btn pk-again">Play Again</button></div>`);
      stage.querySelector('.pk-again').onclick = () => { stage.querySelector('.pk-ov').classList.add('hidden'); ctx.sfx.pop(); begin(); };
      if (starsWon >= 7) ctx.award('fireflies', '✨', 'Firefly Counter (7+ jars right)');
    }
    function begin() { round = 0; starsWon = 0; nextRound(); }
    function menu() {
      const best = ctx.store.get('ffBest', 0);
      panel(stage, `${art(glo(), 'pk-ov-ch')}<h2>Firefly Count</h2><p>Glo's friends are glowing in the night sky!<br>Count the fireflies, then tap the right number.</p>
        ${best ? `<p class="pk-best">Your best: ${best} &#9733;</p>` : ''}<div class="pk-ovbtns"><button class="pk-btn pk-go">▶ Start Counting!</button></div>`);
      stage.querySelector('.pk-go').onclick = () => { stage.querySelector('.pk-ov').classList.add('hidden'); ctx.sfx.pop(); begin(); };
    }
    cv.addEventListener('pointerdown', e => {
      if (state !== 'play') return;
      const p = ctx.toLocal(cv, e);
      // forgiving finger-sized hitbox: nearest unlabeled firefly within 46px
      let f = null, bd = 46;
      flies.forEach(o => { const d = Math.hypot(o.x - p.x, o.y - p.y); if (!o.label && d < bd) { bd = d; f = o; } });
      if (f) { f.label = ++tapN; f.flash = 1; ctx.sfx.tone(['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'F6', 'G6', 'A6', 'B6'][Math.min(13, tapN - 1)], 0.15, { type: 'sine', vol: 0.18 }); }
    });
    ctx.raf((dt) => {
      T += dt;
      const L = level();
      const grd = g.createLinearGradient(0, 0, 0, H);
      grd.addColorStop(0, '#0b1240'); grd.addColorStop(0.7, '#283a8a'); grd.addColorStop(1, '#3a4fa0');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      sky.forEach(s => { g.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(T * 1.5 + s.p)); g.fillStyle = '#fff'; g.beginPath(); g.arc(s.x, s.y, s.r, 0, 7); g.fill(); });
      g.globalAlpha = 1;
      g.fillStyle = '#fff6c4'; g.beginPath(); g.arc(560, 60, 30, 0, 7); g.fill();
      g.fillStyle = '#283a8a'; g.beginPath(); g.arc(574, 52, 26, 0, 7); g.fill();
      g.fillStyle = '#16402a'; g.beginPath(); g.moveTo(0, 300); g.quadraticCurveTo(160, 260, 330, 296); g.quadraticCurveTo(500, 330, 640, 280); g.lineTo(640, 400); g.lineTo(0, 400); g.fill();
      g.fillStyle = '#0e2e1d'; for (let x = 0; x < W; x += 9) { g.beginPath(); g.moveTo(x, 400); g.lineTo(x + 4, 340 + Math.sin(x) * 12 + Math.sin(T * 2 + x) * 3); g.lineTo(x + 8, 400); g.fill(); }
      flies.forEach(f => {
        if (state === 'play' || state === 'count') {
          f.a += rnd(-1.5, 1.5) * dt * 2;
          const sp = state === 'count' ? f.sp * 0.25 : f.sp;
          f.x += Math.cos(f.a) * sp * dt; f.y += Math.sin(f.a) * sp * dt;
          if (f.x < 140 || f.x > 610) { f.a = Math.PI - f.a; f.x = Math.max(140, Math.min(610, f.x)); }
          if (f.y < 40 || f.y > 255) { f.a = -f.a; f.y = Math.max(40, Math.min(255, f.y)); }
        }
        f.flash = Math.max(0, f.flash - dt * 1.5);
        f.born = Math.max(0, f.born - dt);
        const glow = (L.blink && !f.label ? 0.45 + 0.55 * (0.5 + 0.5 * Math.sin(T * 2.4 + f.ph)) : 1) * (f.born > 0 ? 0 : 1);
        const R = 34 + f.flash * 20;
        const rg = g.createRadialGradient(f.x, f.y + 4, 0, f.x, f.y + 4, R);
        rg.addColorStop(0, `rgba(255,250,160,${0.9 * glow})`); rg.addColorStop(0.4, `rgba(255,235,80,${0.45 * glow})`); rg.addColorStop(1, 'rgba(255,235,80,0)');
        g.fillStyle = rg; g.beginPath(); g.arc(f.x, f.y + 4, R, 0, 7); g.fill();
        g.save(); g.translate(f.x, f.y); g.scale(1.6, 1.6); g.translate(-f.x, -f.y);
        const fl = Math.abs(Math.sin(T * 30 + f.ph));
        g.fillStyle = 'rgba(220,235,255,.75)';
        g.beginPath(); g.ellipse(f.x - 6, f.y - 5, 7, 3 + fl * 2, -0.6, 0, 7); g.fill();
        g.beginPath(); g.ellipse(f.x + 6, f.y - 5, 7, 3 + fl * 2, 0.6, 0, 7); g.fill();
        g.fillStyle = '#2a2f6a'; g.beginPath(); g.ellipse(f.x, f.y - 2, 4.5, 6, 0, 0, 7); g.fill();
        g.fillStyle = `rgba(255,240,90,${0.4 + 0.6 * glow})`; g.beginPath(); g.ellipse(f.x, f.y + 6, 4.5, 5.5, 0, 0, 7); g.fill();
        g.restore();
        if (f.label) {
          g.font = '22px "Luckiest Guy", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
          g.lineWidth = 5; g.strokeStyle = '#1d2266'; g.strokeText(f.label, f.x, f.y - 30); g.fillStyle = '#fff'; g.fillText(f.label, f.x, f.y - 30);
        }
      });
    });
    menu();
  }

  /* ================= GAME: LETTER BUG POP ================= */
  function letterGame(stage, ctx) {
    const W = 640, H = 400;
    const WORDS = { 3: [['CAT', '🐱'], ['SUN', '☀️'], ['BUG', '🐞'], ['DOG', '🐶'], ['HAT', '🎩'], ['PIG', '🐷'], ['BUS', '🚌']], 4: [['FROG', '🐸'], ['STAR', '⭐'], ['FISH', '🐟'], ['CAKE', '🎂'], ['MOON', '🌙'], ['BEAR', '🐻'], ['DUCK', '🦆']], 5: [['CLOUD', '☁️'], ['APPLE', '🍎'], ['TRAIN', '🚂'], ['HOUSE', '🏠'], ['SNAKE', '🐍'], ['HORSE', '🐴']] };
    const COLS = ['#ff4b3a', '#1e88e5', '#ffb300', '#34c759', '#8e44ec', '#ff6fb5', '#00c7be', '#ff7a1a'];
    stage.innerHTML = `<div class="pk-g pk-lb"><canvas width="${W}" height="${H}"></canvas></div>`;
    const cv = stage.querySelector('canvas'), g = cv.getContext('2d');
    let list = [], wi = 0, word = '', emoji = '', got = 0, bugs = [], parts = [], fliers = [], spawnT = 0, T = 0, state = 'menu', misses = 0, pops = 0, hint = 0, lastNeed = 0, celebrate = 0;
    const need = () => word[got];
    const slotX = i => W / 2 - (word.length * 54) / 2 + 27 + i * 54 + 30;
    function pickWords() { return [...shuffle(WORDS[3].slice()).slice(0, 2), ...shuffle(WORDS[4].slice()).slice(0, 2), ...shuffle(WORDS[5].slice()).slice(0, 2)]; }
    function begin() { list = pickWords(); wi = 0; misses = 0; pops = 0; bugs = []; setWord(); state = 'play'; }
    // first two words are gentle: slow bugs, fewer on screen, the needed letter shows up often
    const easy = () => wi < 2;
    function setWord() { [word, emoji] = list[wi]; got = 0; spawnT = 0.2; lastNeed = 0; celebrate = 0; }
    function spawn(forceNeed) {
      const letter = forceNeed || Math.random() < (easy() ? 0.55 : 0.42) ? need() : pick('ABCDEFGHIKLMNOPRSTUW'.split('').filter(c => c !== need()));
      const x = rnd(50, W - 50);
      if (bugs.some(b => Math.abs(b.x - x) < 60 && b.y > H - 40)) return false;
      bugs.push({ x, x0: x, y: H + 40, vy: -(easy() ? 36 : 40 + wi * 7) * rnd(0.9, 1.1), letter, col: pick(COLS), ph: rnd(0, 6), r: 32, shake: 0, flee: 0 });
      if (letter === need()) lastNeed = 0;
      return true;
    }
    function circle(x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); }
    function drawBug(b) {
      g.save(); g.translate(b.x + (b.shake ? Math.sin(T * 60) * 5 : 0), b.y);
      const r = b.r, fl = 0.5 + 0.5 * Math.abs(Math.sin(T * 22 + b.ph));
      g.fillStyle = 'rgba(255,255,255,.85)'; g.strokeStyle = '#8a94b8'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(-r * 0.75, -r * 0.6, r * 0.55, r * 0.32 * fl + 2, -0.5, 0, 7); g.fill(); g.stroke();
      g.beginPath(); g.ellipse(r * 0.75, -r * 0.6, r * 0.55, r * 0.32 * fl + 2, 0.5, 0, 7); g.fill(); g.stroke();
      g.fillStyle = b.col; g.strokeStyle = '#222'; g.lineWidth = 3; circle(0, 0, r); g.fill(); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(-r * 0.4, -r * 0.4, r * 0.25, r * 0.14, -0.6, 0, 7); g.fill();
      g.strokeStyle = '#222'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-5, -r - 8); g.quadraticCurveTo(-10, -r - 20, -16, -r - 20); g.moveTo(5, -r - 8); g.quadraticCurveTo(10, -r - 20, 16, -r - 20); g.stroke();
      g.fillStyle = '#2b2b2b'; circle(0, -r - 2, 12); g.fill();
      g.fillStyle = '#fff'; circle(-5, -r - 4, 4); g.fill(); circle(5, -r - 4, 4); g.fill();
      g.fillStyle = '#111'; circle(-4, -r - 3.5, 2); g.fill(); circle(6, -r - 3.5, 2); g.fill();
      g.font = '34px "Luckiest Guy", Impact, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineWidth = 5; g.strokeStyle = '#222'; g.strokeText(b.letter, 0, 3); g.fillStyle = '#fff'; g.fillText(b.letter, 0, 3);
      g.restore();
    }
    function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
    function drawBg() {
      ['#66ccff', '#88d8ff', '#aae4ff', '#ccf0ff'].forEach((c, i) => { g.fillStyle = c; g.fillRect(0, i * 100, W, 100); });
      g.fillStyle = 'rgba(255,255,255,.9)';
      [[90, 120, 1], [520, 150, 0.8], [330, 110, 0.6]].forEach(c => { const x = (c[0] + T * 8 * c[2]) % (W + 120) - 60; circle(x, c[1], 20 * c[2]); g.fill(); circle(x + 22 * c[2], c[1] - 8 * c[2], 24 * c[2]); g.fill(); circle(x + 46 * c[2], c[1], 18 * c[2]); g.fill(); });
      g.fillStyle = '#7fd65a'; g.beginPath(); g.moveTo(0, 360); g.quadraticCurveTo(320, 330, 640, 360); g.lineTo(640, 400); g.lineTo(0, 400); g.fill();
      [[40, '#ff4fa3'], [130, '#ffd23f'], [250, '#fff'], [420, '#8e44ec'], [520, '#ff7a1a'], [600, '#ff4fa3']].forEach(([x, c], i) => {
        g.strokeStyle = '#2e7d32'; g.lineWidth = 3; g.beginPath(); g.moveTo(x, 400); g.lineTo(x, 362 - (i % 2) * 8); g.stroke();
        g.fillStyle = c; for (let k = 0; k < 5; k++) { circle(x + Math.cos(k * 1.256 + T) * 7, 360 - (i % 2) * 8 + Math.sin(k * 1.256 + T) * 7, 6); g.fill(); }
        g.fillStyle = '#ffd23f'; circle(x, 360 - (i % 2) * 8, 4); g.fill();
      });
    }
    // HUD: a chunky 2003-Flash word board (hard outlines, hard drop shadow, bevelled slots)
    const outlined = (t, x, y, fill, lw = 5) => { g.lineJoin = 'round'; g.lineWidth = lw; g.strokeStyle = '#000'; g.strokeText(t, x, y); g.fillStyle = fill; g.fillText(t, x, y); };
    function drawPanel() {
      const pw = 100 + word.length * 54;
      const px = W / 2 - pw / 2;
      g.fillStyle = '#000'; g.fillRect(px + 5, 15, pw, 70);
      g.fillStyle = '#ffff99'; g.fillRect(px, 10, pw, 70);
      g.fillStyle = '#ff6600'; g.fillRect(px, 10, pw, 8);
      g.strokeStyle = '#000'; g.lineWidth = 3; g.strokeRect(px, 10, pw, 70);
      const bob = celebrate ? Math.round(Math.sin(T * 14) * 3) * 2 : 0;
      g.font = '40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(emoji, px + 40, 48 + bob);
      for (let i = 0; i < word.length; i++) {
        const x = slotX(i);
        g.fillStyle = i < got ? '#ffffff' : (i === got && Math.sin(T * 6) > 0 ? '#ffff00' : '#dddddd');
        g.fillRect(x - 22, 22, 44, 50);
        g.fillStyle = '#ffffff'; g.fillRect(x - 22, 22, 44, 3); g.fillRect(x - 22, 22, 3, 50);
        g.fillStyle = '#888888'; g.fillRect(x - 22, 69, 44, 3); g.fillRect(x + 19, 22, 3, 50);
        g.strokeStyle = '#000'; g.lineWidth = i === got ? 3 : 2; g.strokeRect(x - 22, 22, 44, 50);
        g.font = '36px "Luckiest Guy", Impact, sans-serif';
        if (i < got) outlined(word[i], x, 50 - (celebrate ? Math.round(Math.abs(Math.sin(T * 10 + i)) * 4) * 2 : 0), COLS[i % COLS.length]);
        else { g.fillStyle = '#bbbbbb'; g.fillText(word[i], x, 50); }
      }
      g.font = '20px "Luckiest Guy", Impact, sans-serif'; g.textAlign = 'left';
      outlined(`WORD ${wi + 1}/${list.length}`, 12, 26, '#ffff00', 4);
      g.font = '9px Verdana, sans-serif'; g.fillStyle = '#003366'; g.fillText('\u00a9 2002 PuddleKids', 12, 390);
      if (hint > 0 && state === 'play' && Math.sin(T * 14) > -0.3) {
        g.font = '26px "Luckiest Guy", Impact, sans-serif'; g.textAlign = 'center';
        outlined(`Find the letter ${need()}!`, W / 2, 108, '#ff3333', 6);
      }
    }
    function wordDone() {
      celebrate = 1; state = 'cheer';
      ctx.sfx.play(word.split('').map((_, i) => ['C5', 'E5', 'G5', 'A5', 'C6'][i]).join(' ') + ' C6:2', { tempo: 360, type: 'triangle', vol: 0.15 });
      cheer(stage, `${word}! ${pick(CHEERS)}`);
      VOICE.bugs(ctx.sfx);
      for (let i = 0; i < 40; i++) parts.push({ x: W / 2, y: 50, vx: rnd(-260, 260), vy: rnd(-200, 120), life: 1, c: pick(COLS), s: rnd(3, 7) });
      bugs.forEach(b => { b.flee = 1; b.vy = -400; });
      ctx.timeout(() => {
        wi++;
        if (wi >= list.length) return end();
        setWord(); state = 'play';
      }, 2200);
    }
    function end() {
      state = 'end';
      const st = misses <= 3 ? 3 : misses <= 8 ? 2 : 1;
      ctx.sfx.win(); ctx.confetti(60);
      panel(stage, `<div class="pk-ov-bugs">${['A', 'B', 'C'].map((l, i) => art(bug(l, COLS[i]))).join('')}</div><h2>You spelled ${list.length} words!</h2>
        <p>${list.map(w => `<span style="white-space:nowrap">${w[1]} ${w[0]}</span>`).join(' &nbsp; ')}</p><p>Oopsies: <b>${misses}</b></p>${stars(st)}
        <div class="pk-ovbtns"><button class="pk-btn pk-again">Play Again</button></div>`);
      stage.querySelector('.pk-again').onclick = () => { stage.querySelector('.pk-ov').classList.add('hidden'); ctx.sfx.pop(); begin(); };
      ctx.award('letterbugs', '🐞', 'Word Builder (spelled 6 words)');
    }
    cv.addEventListener('pointerdown', e => {
      if (state !== 'play') return;
      const p = ctx.toLocal(cv, e);
      // forgiving: among bugs under the finger, a correct letter wins; otherwise the nearest one
      const hits = bugs.map((b, i) => ({ b, i, d: Math.hypot(b.x - p.x, b.y - (p.y + 4)) })).filter(h => !h.b.flee && h.d <= h.b.r + 18);
      if (!hits.length) return;
      hits.sort((h1, h2) => ((h1.b.letter === need() ? 0 : 1) - (h2.b.letter === need() ? 0 : 1)) || h1.d - h2.d);
      {
        const { b, i } = hits[0];
        if (b.letter === need()) {
          bugs.splice(i, 1); pops++;
          ctx.sfx.pop(); ctx.sfx.tone(['C5', 'E5', 'G5', 'A5', 'C6'][got], 0.2, { type: 'triangle', vol: 0.15, delay: 0.05 });
          for (let k = 0; k < 18; k++) parts.push({ x: b.x, y: b.y, vx: rnd(-200, 200), vy: rnd(-220, 100), life: 1, c: k % 2 ? b.col : '#fff', s: rnd(3, 6) });
          fliers.push({ letter: b.letter, x: b.x, y: b.y, tx: slotX(got), ty: 45, t: 0, col: b.col });
          got++; hint = 0;
          if (got >= word.length) ctx.timeout(wordDone, 450);
        } else {
          b.shake = 0.4; b.flee = 1; b.vy = -320; misses++; hint = 2.2;
          ctx.sfx.tone(160, 0.25, { type: 'sawtooth', slide: 90, vol: 0.08 });
        }
        return;
      }
    });
    ctx.raf(dt => {
      T += dt; lastNeed += dt;
      if (state === 'play') {
        spawnT -= dt;
        if (spawnT <= 0 && bugs.filter(b => !b.flee).length < (easy() ? 4 : 6)) { if (spawn(lastNeed > (easy() ? 1.6 : 2.4) && !bugs.some(b => !b.flee && b.letter === need() && b.y > 140))) spawnT = easy() ? 1.4 : Math.max(0.7, 1.2 - wi * 0.08); }
        hint = Math.max(0, hint - dt);
      }
      bugs.forEach(b => { b.y += b.vy * dt; b.x = b.x0 + Math.sin(T * 1.6 + b.ph) * 26; b.shake = Math.max(0, b.shake - dt); });
      bugs = bugs.filter(b => b.y > -60);
      drawBg();
      bugs.forEach(drawBug);
      parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 500 * dt; p.life -= dt * 1.4; g.globalAlpha = Math.max(0, p.life); g.fillStyle = p.c; circle(p.x, p.y, p.s); g.fill(); });
      g.globalAlpha = 1; parts = parts.filter(p => p.life > 0);
      if (state !== 'menu' && word) drawPanel();
      fliers.forEach(f => {
        f.t = Math.min(1, f.t + dt * 2.4); const e = 1 - Math.pow(1 - f.t, 3);
        const x = f.x + (f.tx - f.x) * e, y = f.y + (f.ty - f.y) * e - Math.sin(e * Math.PI) * 40;
        g.font = `${36 + (1 - e) * 16}px "Luckiest Guy", Impact, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
        g.lineWidth = 5; g.strokeStyle = '#222'; g.strokeText(f.letter, x, y); g.fillStyle = f.col; g.fillText(f.letter, x, y);
      });
      fliers = fliers.filter(f => f.t < 1);
    });
    panel(stage, `<div class="pk-ov-bugs">${['A', 'B', 'C'].map((l, i) => art(bug(l, COLS[i]))).join('')}</div><h2>Letter Bug Pop!</h2>
      <p>The Letter Bugs are flying by! Pop the letters <b>in order</b> to spell the word at the top.</p>
      <div class="pk-ovbtns"><button class="pk-btn pk-go">▶ Let's Spell!</button></div>`);
    stage.querySelector('.pk-go').onclick = () => { stage.querySelector('.pk-ov').classList.add('hidden'); ctx.sfx.pop(); begin(); };
  }

  /* ================= SING-ALONG ================= */
  const SONG = [
    'Splash-:G5 y,:E5 splash-:G5 y,:E5 here:F5 we:D5 go!:C5:2',
    'Down:C5 to:D5 the:E5 pud-:F5 dle:G5 where:A5 the:G5 green:E5 things:D5 grow!:G5:2',
    'Pip:C6 and:B5 Wan-:A5 da,:G5 Cap-:A5 tain:B5 Cloud,:C6:2',
    'Let-:G5 ter:G5 Bugs:A5 are:G5 sing-:F5 ing:E5 loud!:D5:2',
    'Pud-:E5 dle:G5 Kids!:C6:2 Pud-:E5 dle:G5 Kids!:C6:2',
    'Jump:C6 right:B5 in,:A5:2 the:G5 wa-:E5 ter\'s:D5 fine!:C5:3'
  ].map(l => l.split(' ').map(t => { const [s, n, b] = t.split(':'); return { s, n, b: +(b || 1) }; }));
  const BASS = ['C3', 'F3', 'F3', 'G3', 'C3', 'G3'];
  function singalong(page, ctx) {
    ctx.setTitle('PuddleKids.org - Sing-Along with Captain Cloud');
    const NOTES = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6'];
    const COLORS = ['#ff3b30', '#ff9500', '#ffd60a', '#34c759', '#00c7be', '#1e88e5', '#8e44ec', '#ff4fa3'];
    page.innerHTML = `${header('sing')}
      <div class="pk-wrap pk-sing">
        <div class="pk-sing-top">
          <div class="pk-sing-cap">${art(cloud())}</div>
          <div class="pk-lyrics"><div class="pk-lyr-title">&#9835; The PuddleKids Theme Song &#9835; <span>${NEW} Sing along with Captain Cloud!</span></div>
            <div class="pk-lyr-line"><span class="pk-lyr-hint">Tap the xylophone, or press <b>Sing!</b> to follow the bouncing ball!</span><div class="pk-ball hidden"></div></div></div>
          <div class="pk-sing-btns"><button class="pk-btn green pk-singgo">&#9654; Sing!</button><button class="pk-btn pink pk-singstop">&#9632; Stop</button></div>
        </div>
        <div class="pk-xylo"><div class="pk-rail r1"></div><div class="pk-rail r2"></div>
          ${NOTES.map((n, i) => `<div class="pk-bar" data-i="${i}" style="--c:${COLORS[i]};height:${140 - i * 8}px"><i></i><b>${n[0]}</b><i></i></div>`).join('')}
        </div>
        <div class="pk-box pk-lyrbox"><h3>&#9834; All the Words &#9834;</h3>${SONG.map(l => `<div>${l.map((x, i) => x.s + (x.s.endsWith('-') || i === l.length - 1 ? '' : ' ')).join('').replace(/-/g, '')}</div>`).join('')}</div>
      </div>${footer(ctx)}`;
    const xylo = page.querySelector('.pk-xylo'), bars = [...page.querySelectorAll('.pk-bar')];
    const line = page.querySelector('.pk-lyr-line'), ball = page.querySelector('.pk-ball'), capEl = page.querySelector('.pk-sing-cap');
    function hit(i, quiet) {
      const b = bars[i];
      if (!quiet) {
        const f = ctx.sfx.freqOf(NOTES[i]);
        ctx.sfx.tone(f, 0.7, { type: 'sine', vol: 0.3 }); ctx.sfx.tone(f * 4, 0.12, { type: 'sine', vol: 0.05 });
      }
      retrigger(b, 'hit');
      const n = document.createElement('span');
      n.className = 'pk-fnote'; n.textContent = pick(['♪', '♫', '♬']);
      n.style.cssText = `left:${b.offsetLeft + b.offsetWidth / 2}px;top:${b.offsetTop - 10}px;color:${COLORS[i]}`;
      xylo.appendChild(n); setTimeout(() => n.remove(), 1200);
    }
    let lastBar = -1, down = false;
    const barAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY); const b = el && el.closest && el.closest('.pk-bar'); return b ? +b.dataset.i : -1; };
    xylo.addEventListener('pointerdown', e => { down = true; const i = barAt(e); if (i >= 0) { hit(i); lastBar = i; played++; if (played === 20) ctx.toast('&#9835; You\'re a xylophone superstar!'); } });
    ctx.on(window, 'pointermove', e => { if (!down) return; const i = barAt(e); if (i >= 0 && i !== lastBar) { hit(i); lastBar = i; } });
    ctx.on(window, 'pointerup', () => { down = false; lastBar = -1; });
    let played = 0, tok = 0;
    function renderLine(li) {
      line.innerHTML = SONG[li].map((x, i) => `<span class="pk-syl" data-i="${i}">${x.s}</span>${x.s.endsWith('-') ? '' : ' '}`).join('') + '<div class="pk-ball"></div>';
    }
    function sing() {
      const my = ++tok, beat = 0.36;
      let t = 300, beatPos = 0;
      ctx.sfx.play('C4 E4 G4 C5', { tempo: 300, type: 'triangle', vol: 0.1 });
      t += 900;
      SONG.forEach((l, li) => {
        ctx.timeout(() => { if (my === tok) renderLine(li); }, t - 200);
        l.forEach((x, si) => {
          const bp = beatPos;
          ctx.timeout(() => {
            if (my !== tok) return;
            const spans = line.querySelectorAll('.pk-syl'), sp = spans[si], bl = line.querySelector('.pk-ball');
            spans.forEach((s, k) => s.classList.toggle('done', k < si));
            sp.classList.add('on');
            bl.style.transitionDuration = (si ? beat * 0.6 : 0) + 's';
            bl.style.left = (sp.offsetLeft + sp.offsetWidth / 2 - 9) + 'px';
            bl.style.animationDuration = Math.min(beat * x.b, 0.6) + 's';
            retrigger(bl, 'bounce');
            const ni = NOTES.indexOf(x.n);
            ctx.sfx.tone(x.n, beat * x.b * 0.9, { type: 'triangle', vol: 0.16 });
            ctx.sfx.tone(x.n, beat * x.b * 0.9, { type: 'square', vol: 0.03 });
            if (ni >= 0) hit(ni, true);
            if (bp % 2 === 0) ctx.sfx.tone(BASS[li], beat * 1.8, { type: 'triangle', vol: 0.18 });
            retrigger(capEl, 'nod');
          }, t);
          t += x.b * beat * 1000; beatPos += x.b;
        });
        t += beat * 1000;
      });
      ctx.timeout(() => {
        if (my !== tok) return;
        line.innerHTML = '<span class="pk-lyr-hint">&#9733; Yay! Great singing, PuddleKids! &#9733;</span>';
        ctx.sfx.win(); ctx.confetti(60);
        ctx.award('singalong', '🎵', 'Sing-Along Star (sang the theme song)');
      }, t + 200);
    }
    page.querySelector('.pk-singgo').onclick = () => { ctx.sfx.unlock && ctx.sfx.unlock(); sing(); };
    page.querySelector('.pk-singstop').onclick = () => { tok++; line.innerHTML = '<span class="pk-lyr-hint">Song stopped. Press <b>Sing!</b> to start again.</span>'; };
  }

  /* ================= SHOP ================= */
  function shop(page, ctx) {
    ctx.setTitle('PuddleKids.org - PuddleKids Shop');
    const ITEMS = [
      ['pip', 'Pip Plush Frog', '10" plush Pip with real felt scarf. Says nothing. Very huggable.', '$14.95'],
      ['wanda', 'Wanda\'s Art Smock', 'Kid-size smock in Art Barn purple. Splat-resistant (mostly).', '$12.50'],
      ['cloud', 'Weather Club Kit', 'Rain gauge, cloud chart and Captain Cloud sticker sheet.', '$9.95'],
      ['bugR', 'Letter Bugs A-Z Video', '26 Letter Bug songs on one VHS tape. Approx. 45 min.', '$12.98'],
      ['glo', 'Glow & Tell Night-Light', 'Glo night-light with a soft yellow glow. Batteries not included.', '$16.00']
    ];
    page.innerHTML = `${header('shop')}
      <div class="pk-wrap">
        <h1 class="pk-h1">PuddleKids Shop <small>Every purchase supports public television!</small></h1>
        <table class="pk-shop" cellspacing="0">${ITEMS.map(it => `<tr><td class="pk-shop-art">${art(FACE[it[0]]())}</td>
          <td><b>${it[1]}</b><br>${it[2]}</td><td class="pk-shop-pr">${it[3]}</td><td><button class="pk-btn sm pk-buy">Add to Cart</button></td></tr>`).join('')}</table>
        <p class="pk-fine">Kids: please ask a grown-up before buying anything! Orders by phone: 1-800-555-PUDL (Mon-Fri, 9-5 Eastern). Allow 4-6 weeks for delivery.</p>
      </div>${footer(ctx)}`;
    page.querySelectorAll('.pk-buy').forEach(b => b.onclick = () => { ctx.sfx.click(); ctx.alert('Stop! Ask a grown-up first.<br><br>Grown-ups can order by phone at 1-800-555-PUDL. Our secure online store is coming soon!', 'PuddleKids Shop'); });
  }

  /* ================= PARENTS & TEACHERS ================= */
  function parents(page, ctx) {
    ctx.setTitle('PuddleKids.org - Parents & Teachers');
    page.innerHTML = `<div class="pk-phead"><a data-go="/" class="pk-phome"><span class="pk-logo-ring">${pipHead()}</span></a>
        <div><b>PuddleKids</b> <span>Parents &amp; Teachers</span></div>
        <a data-go="/" class="pk-pback">&laquo; Back to PuddleKids Kids' Site</a></div>
      <div class="pk-ptabs"><a class="on">Home</a><a data-go="/shows">Program Schedule</a><a data-go="/shop">Shop</a><a data-go="/sitemap">Site Map</a></div>
      <div class="pk-wrap pk-parents">
        <div class="pk-pmain">
          <h1>Parents &amp; Teachers</h1>
          <div class="pk-crumb"><a data-go="/">PuddleKids Home</a> &gt; Parents &amp; Teachers &nbsp;&nbsp;<i>Last updated: March 14, 2002</i></div>
          <p class="pk-lead">Welcome to the PuddleKids Parents &amp; Teachers area. Here you will find information about the educational goals of PuddleKids programs and activities, as well as resources for extending learning beyond the screen.</p>
          <h2>Our Approach</h2>
          <p>PuddleKids content is developed in consultation with an advisory panel of early childhood educators, child development specialists, and one retired kindergarten teacher who reviews every episode for "general niceness." Each activity on this Web site is aligned with one or more age-appropriate learning goals for children ages 3 to 7.</p>
          <h2>Learning Goals by Activity</h2>
          <table class="pk-ptable">
            <tr><th>Activity</th><th>Curriculum Area</th><th>Learning Goal</th></tr>
            <tr><td>Memory Match</td><td>Cognitive Skills</td><td>Children will strengthen visual memory and attention by recalling the location of matching images.</td></tr>
            <tr><td>Paint Party</td><td>Creative Arts</td><td>Children will explore color, make choices, and practice cause and effect. Children will also learn the printer is "out of cyan."</td></tr>
            <tr><td>Firefly Count</td><td>Mathematics</td><td>Children will count sets of 1 to 12 objects using one-to-one correspondence and connect quantities to numerals.</td></tr>
            <tr><td>Letter Bug Pop</td><td>Literacy</td><td>Children will recognize uppercase letters and understand that letters, in sequence, form words.</td></tr>
            <tr><td>Sing-Along</td><td>Music</td><td>Children will explore pitch, rhythm, and the experience of hearing the theme song 40 times in one afternoon.</td></tr>
          </table>
          <h2>Tips for Using the Computer Together</h2>
          <ul>
            <li>Sit with your child. Talk about what you see on the screen. Ask open-ended questions such as "Why do you think Pip did that?"</li>
            <li>Set a timer. We recommend short, focused sessions, followed by an off-screen activity such as jumping in an actual puddle.</li>
            <li>Place the computer in a shared family space, such as the den.</li>
            <li>If the computer makes a loud noise, it is probably the modem. This is normal.</li>
          </ul>
          <h2>Technical Requirements</h2>
          <p>PuddleKids.org is best viewed with a 4.0 or higher browser at 800x600 resolution with 16-bit color. Games require the FlashPlay 6 plug-in. A 56K connection is recommended. Printable activities require Acrobat Reader 5.0 and a printer.</p>
          <h2>Privacy</h2>
          <p>PuddleKids.org does not collect personal information from children. We do not ask for names, addresses, or e-mail addresses. Your child's stickers are stored only on this computer. Please do not tell Pip your phone number. He will not know what to do with it.</p>
        </div>
        <div class="pk-pside">
          <div class="pk-pbox"><h3>Teacher Downloads</h3>
            <a class="pk-dl">Lesson Plan: Puddles &amp; the Water Cycle <small>(PDF, 2.1 MB)</small></a>
            <a class="pk-dl">Letter Bug Flash Cards A-Z <small>(PDF, 4.8 MB)</small></a>
            <a class="pk-dl">Firefly Counting Worksheet <small>(PDF, 880 KB)</small></a>
            <small class="pk-acro">Requires Acrobat Reader 5.0. <u>Get it free.</u></small></div>
          <div class="pk-pbox"><h3>Broadcast Schedule</h3><p>PuddleKids programs air weekdays on member stations. Times may vary. Please check your local listings or call your station.</p><a data-go="/shows">See the schedule &raquo;</a></div>
          <div class="pk-pbox"><h3>Contact Us</h3><p>Questions or comments? Write to:<br>PuddleKids Viewer Services<br>P.O. Box 8<br>Puddleton, USA</p><p><small>Please allow 6-8 weeks for a response.</small></p></div>
          <div class="pk-pbox pk-news"><h3>Grown-Up Newsletter</h3><p>Get <b>PuddleNotes</b>, our monthly e-mail for parents and teachers!</p>
            <input class="pk-email" type="text" placeholder="your e-mail address"><button class="xp-btn pk-sub">Subscribe</button></div>
          <div class="pk-pbox"><h3>Support PuddleKids</h3><p>PuddleKids is made possible in part by viewers like you. Consider becoming a member of your local station. Members receive a tote bag.</p></div>
        </div>
      </div>${footer(ctx)}`;
    page.querySelector('.pk-sub').onclick = () => { ctx.sfx.click(); ctx.alert('Thank you! You will receive PuddleNotes in 6-8 weeks.<br><br>(This is pretend. PuddleKids does not really collect e-mail addresses.)', 'PuddleNotes'); };
    page.querySelectorAll('.pk-dl').forEach(a => a.onclick = () => ctx.alert('The file could not be downloaded.<br><br>Acrobat Reader 5.0 is required to view this document. Please contact your system administrator.', 'File Download'));
  }

  // period footer bits shared by every page
  function wireCommon(page, ctx) {
    page.querySelectorAll('.pk-webmaster').forEach(a => a.onclick = () => { ctx.sfx.click(); ctx.alert('Your e-mail program could not be started.<br><br>Please write to webmaster@puddlekids.org using your e-mail program, or send a letter to P.O. Box 8, Puddleton, USA.', 'Mail'); });
  }

  /* ================= SITE MAP ================= */
  function sitemap(page, ctx) {
    ctx.setTitle('PuddleKids.org - Site Map');
    const li = (go, t, kids) => `<li><a data-go="${go}">${t}</a>${kids ? `<ul>${kids}</ul>` : ''}</li>`;
    page.innerHTML = `${header('')}
      <div class="pk-wrap"><div class="pk-smap">
        <h1>PuddleKids.org Site Map</h1>
        <p>Can't find what you're looking for? Here is every page on PuddleKids.org!</p>
        <ul>${li('/', 'PuddleKids Home (the Neighborhood)')}
          ${li('/shows', 'TV Shows', SHOWS.map(x => li('/shows/' + x.id, x.title + ' <small>- clips, printables, Meet ' + x.who + '</small>')).join(''))}
          ${li('/games', 'Games', GAMES.map(g => li(g.go, g.title)).join(''))}
          ${li('/singalong', 'Sing-Along with Captain Cloud')}
          ${li('/shop', 'PuddleKids Shop')}
          ${li('/parents', 'Parents &amp; Teachers', li('/parents', 'Learning Goals') + li('/parents', 'Teacher Downloads') + li('/parents', 'Privacy Policy'))}
          <li><span class="pk-soon">Pip's Pen Pal Club</span> <b class="pk-new">COMING SOON!</b></li></ul>
      </div></div>${footer(ctx)}`;
    page.querySelector('.pk-soon').onclick = () => ctx.alert('Pip\'s Pen Pal Club is coming soon!<br><br>This section is under construction. Please check back later!', 'Coming Soon');
  }

  Web.registerSite({
    id: 'puddlekids',
    domain: 'puddlekids.org',
    title: 'PuddleKids.org - Splash in and play!',
    favicon: '🐸',
    bookmark: { label: 'PuddleKids', order: 2 },
    stickerCount: 8,
    blurb: 'Games, shows and sing-alongs with Pip the frog and friends!',
    keywords: 'pip,frog,puddle,kids,tv,shows,learning,educational,games,memory,coloring,paint,counting,fireflies,letters,spelling,abc,songs,music,xylophone,parents,teachers',
    pages: Object.fromEntries(Object.entries({
      '/': home,
      '/shows': showsPage,
      '/shows/*': showPage,
      '/games': gamesPage,
      '/games/memory': gamePage('Memory Match', 'Find the matching friends with Pip!', '#2fb84a', memoryGame),
      '/games/paint': gamePage('Paint Party', 'Color, stamp and print with Wanda!', '#8e44ec', paintGame),
      '/games/fireflies': gamePage('Firefly Count', 'Count the fireflies with Glo!', '#1d2a6b', fireflyGame),
      '/games/letterbugs': gamePage('Letter Bug Pop', 'Pop letters to spell words!', '#ff4b3a', letterGame),
      '/singalong': singalong,
      '/shop': shop,
      '/sitemap': sitemap,
      '/parents': parents
    }).map(([k, fn]) => [k, (page, ctx) => { fn(page, ctx); wireCommon(page, ctx); }]))
  });
})();
