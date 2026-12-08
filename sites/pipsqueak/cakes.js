/* Pipsqueak Plaza: "Sugarplum Cake Works" conveyor-belt bakery game.
   Exposes window.PipCakes(page, ctx), which renders the whole /bakery page.
   All CSS is injected once as <style id="pipcakes-css">, scoped under .site-pipsqueak .pc-* */
(function () {
  'use strict';

  /* ================= constants ================= */
  const W = 720, H = 400;
  const BELT_Y = 262;          // belt surface (pan bottoms sit here)
  const SPAWN_X = 58, DROP_X = 108, BOX_X = 664, END_X = 700;
  const ZONE = 48;             // half-width of a station's "under me" zone
  const ST = {
    pan: { x0: 4, x1: 112, cx: 58 },
    batter: { x0: 118, x1: 228, cx: 174 },
    oven: { x0: 234, x1: 350, cx: 292 },
    frost: { x0: 356, x1: 464, cx: 410 },
    deco: { x0: 470, x1: 578, cx: 525 },
    lift: { x0: 584, x1: 650, cx: 617 },
    box: { x0: 652, x1: 716, cx: 684 }
  };
  const SHAPES = ['round', 'square', 'heart'];
  const BATTER = {
    choc: { name: 'Chocolate', wt: '#a8673e', ws: '#83492a', bt: '#6e3c1f', bs: '#4c2711' },
    van: { name: 'Vanilla', wt: '#fff4c4', ws: '#efd88e', bt: '#f8d576', bs: '#dba946' },
    straw: { name: 'Strawberry', wt: '#ffc9e2', ws: '#f7a3ca', bt: '#ff8cc0', bs: '#dc5f99' }
  };
  const FROST = {
    white: { name: 'White', t: '#ffffff', s: '#e3ddd2' },
    mint: { name: 'Mint', t: '#86f2b4', s: '#3cc47e' },
    grape: { name: 'Grape', t: '#c79bff', s: '#8a55e0' }
  };
  const DECOS = ['sprinkles', 'cherries', 'candles', 'stars'];
  const DECO_NAME = { sprinkles: 'sprinkles', cherries: 'cherries', candles: 'candles', stars: 'stars' };
  const LEVELS = [
    { id: 'beg', name: 'Beginner', goal: 6, lives: 5, v0: 40, v1: 54, maxLayers: 1, decos: 0, cap: [1, 1], col: '#33cc33', closed: ['deco', 'lift'] },
    { id: 'int', name: 'Intermediate', goal: 8, lives: 4, v0: 48, v1: 64, maxLayers: 2, decos: 2, cap: [1, 1], col: '#ff9900', closed: [] },
    { id: 'adv', name: 'Advanced', goal: 10, lives: 3, v0: 54, v1: 74, maxLayers: 3, decos: 3, cap: [2, 3], col: '#ff3366', closed: [] }
  ];
  const STICKERS = {
    first: ['cakeFirst', '🧁', 'First Perfect Cake at Sugarplum Cake Works'],
    beg: ['cakeBeg', '🍰', 'Beginner Baker (Sugarplum Cake Works)'],
    int: ['cakeInt', '🎂', 'Layer Cake Pro (Sugarplum Cake Works)'],
    adv: ['cakeAdv', '👑', 'Master Baker of Pipsqueak Plaza']
  };
  const MUSIC = 'C5 E5 G5 E5 F5 A5 G5:2 E5 C5 D5 E5 C5 D5:2 G4:2 C5 E5 G5 E5 A5 G5 F5 E5 D5 F5 E5 D5 C5:3 - ' +
    'E5 E5 F5 G5 G5 F5 E5 D5 C5 C5 D5 E5 E5:2 D5 D5:2 - E5 G5 C6 A5 G5 E5 F5 D5 C5:3 -';

  const rnd = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[rnd(a.length)];
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const ease = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const HX = {};
  function hx(h) { return HX[h] || (HX[h] = (n => [n >> 16 & 255, n >> 8 & 255, n & 255])(parseInt(h.slice(1), 16))); }
  function mix(a, b, t) { if (t <= 0) return a; if (t >= 1) return b; const A = hx(a), B = hx(b); return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')'; }

  // fixed sprinkle layout (unit face coords)
  const SPR = [];
  (function () {
    const cols = ['#ff3366', '#ffee00', '#33ccff', '#66ee33', '#ff9900', '#cc66ff'];
    let seed = 7; const r = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    while (SPR.length < 18) { const u = r() * 1.6 - .8, v = r() * 1.4 - .7; if (u * u + v * v < .62) SPR.push({ u, v, a: r() * 3.14, c: cols[SPR.length % cols.length] }); }
  })();

  /* ================= shape drawing (pseudo-3D extruded cakes) ================= */
  function face(g, sh, x, y, hw, hd) {
    g.beginPath();
    if (sh === 'round') g.ellipse(x, y, hw, hd, 0, 0, Math.PI * 2);
    else if (sh === 'square') { const w = hw * .9; g.rect(x - w, y - hd, w * 2, hd * 2); }
    else {
      hd *= 1.15;
      const X = (u) => x + u * hw, Y = (v) => y + v * hd;
      g.moveTo(X(0), Y(-.45));
      g.bezierCurveTo(X(-.15), Y(-1.15), X(-1.08), Y(-1.1), X(-1), Y(-.28));
      g.bezierCurveTo(X(-.95), Y(.25), X(-.35), Y(.6), X(0), Y(1.05));
      g.bezierCurveTo(X(.35), Y(.6), X(.95), Y(.25), X(1), Y(-.28));
      g.bezierCurveTo(X(1.08), Y(-1.1), X(.15), Y(-1.15), X(0), Y(-.45));
      g.closePath();
    }
  }
  function frontV(sh, u) {
    if (sh === 'round') return Math.sqrt(Math.max(0, 1 - u * u));
    if (sh === 'square') return 1;
    return Math.max(-.3, (1.05 - 1.25 * Math.abs(u))) * 1.15;
  }
  // extruded solid with black silhouette
  function solid(g, sh, x, yb, h, s, side, top, ol) {
    const hw = 30 * s, hd = 13 * s;
    const step = Math.max(1.2, 2 * s);
    g.lineWidth = Math.max(1.4, 2.6 * s); g.strokeStyle = ol || '#2b160a'; g.lineJoin = 'round';
    for (let y = yb; y > yb - h; y -= step) { face(g, sh, x, y, hw, hd); g.stroke(); }
    g.fillStyle = side;
    for (let y = yb; y > yb - h; y -= step) { face(g, sh, x, y, hw, hd); g.fill(); }
    g.fillStyle = top; face(g, sh, x, yb - h, hw, hd); g.fill(); g.stroke();
  }
  function star(g, x, y, r) {
    g.beginPath();
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    g.closePath();
  }

  function cakeHeight(ck) {
    let h = 8 + 13;
    for (const L of ck.layers) { if (!L.b) break; h += 15 * (L.po == null ? 1 : L.po) + (L.f ? 3 : 0); }
    const d = ck.decos || {};
    if (d.candles) h += 14; else if (d.cherries || d.stars) h += 6;
    return h;
  }

  // ck = {shape, layers:[{b,f,bk,po,fr}], decos:{name:t}, splats:[]}
  function drawCake(g, ck, x, yb, s, t, opt) {
    opt = opt || {};
    const sh = ck.shape;
    let sx = s;
    // pan
    solid(g, sh, x, yb, 8 * s, s * 1.1, '#7f8c98', '#cfd8e0', '#1b1b24');
    g.fillStyle = '#9aa6b2'; face(g, sh, x, yb - 8 * s, 30 * s * .98, 13 * s * .9); g.fill();
    let y = yb - 5 * s;
    let topY = y, topFrost = null;
    for (let i = 0; i < ck.layers.length; i++) {
      const L = ck.layers[i];
      if (!L.b) break;
      const B = BATTER[L.b];
      const bk = L.bk || 0, po = L.po == null ? 1 : L.po;
      const wet = bk < 1;
      const jig = wet && !opt.still ? 1 + Math.sin(t * 9 + i) * .025 : 1;
      sx = s * jig;
      const h = (9 + 6 * bk) * s * ease(po) + .5;
      solid(g, sh, x, y, h, sx, mix(B.ws, B.bs, bk), mix(B.wt, B.bt, bk));
      if (bk < .6) { // glossy wet batter
        g.fillStyle = '#ffffff'; g.globalAlpha = .55 * (1 - bk / .6);
        g.beginPath(); g.ellipse(x - 11 * s, y - h - 3 * s, 6 * s, 2.4 * s, -.2, 0, 7); g.fill(); g.globalAlpha = 1;
      } else if (bk >= 1) { // baked crumb dots
        g.fillStyle = mix(B.bs, '#000000', .15);
        for (let k = 0; k < 4; k++) { g.fillRect(x - 18 * s + k * 11 * s, y - h * .55, 1.6 * s, 1.6 * s); }
      }
      y -= h; topY = y; topFrost = null;
      if (L.f) {
        const F = FROST[L.f], fr = L.fr == null ? 2 : L.fr;
        if (fr < 1) { // piping squiggle in progress
          const hw = 30 * s, hd = 13 * s;
          g.lineCap = 'round'; g.lineJoin = 'round';
          const pts = []; const n = Math.max(2, Math.floor(26 * fr));
          for (let k = 0; k <= n; k++) { const p = k / 26; const u = -.8 + 1.6 * p; const v = Math.sin(p * Math.PI * 6) * .55; pts.push([x + u * hw * (sh === 'heart' ? .8 : 1), y + v * hd]); }
          for (const pass of [[6 * s, '#2b160a'], [3.6 * s, F.t]]) {
            g.lineWidth = pass[0]; g.strokeStyle = pass[1]; g.beginPath();
            pts.forEach((p, k) => k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke();
          }
        } else {
          const drip = clamp(fr - 1, 0, 1);
          const hw = 30 * s, hd = 13 * s;
          solid(g, sh, x, y, 3 * s, s * 1.02, F.s, F.t);
          // drips
          const us = [-.72, -.38, 0, .38, .72], ls = [5, 9, 4, 8, 6];
          g.lineCap = 'round';
          for (let k = 0; k < us.length; k++) {
            const u = us[k] * (sh === 'square' ? 1.1 : 1); const fy = y - 1 * s + frontV(sh, us[k]) * hd, fx = x + u * hw;
            const len = ls[k] * s * ease(drip);
            if (len < .5) continue;
            g.strokeStyle = '#2b160a'; g.lineWidth = 5.4 * s; g.beginPath(); g.moveTo(fx, fy); g.lineTo(fx, fy + len); g.stroke();
            g.strokeStyle = F.t; g.lineWidth = 3 * s; g.beginPath(); g.moveTo(fx, fy - 1); g.lineTo(fx, fy + len); g.stroke();
          }
          g.fillStyle = F.t; g.strokeStyle = '#2b160a'; g.lineWidth = Math.max(1.4, 2.6 * s);
          face(g, sh, x, y - 3 * s, hw * 1.02, hd * 1.02); g.fill(); g.stroke();
          g.fillStyle = '#ffffff'; g.globalAlpha = .7;
          g.beginPath(); g.ellipse(x - 12 * s, y - 3 * s - 4 * s, 5 * s, 1.8 * s, -.2, 0, 7); g.fill(); g.globalAlpha = 1;
          y -= 3 * s; topY = y; topFrost = F;
        }
      }
    }
    // decorations on top face
    const d = ck.decos || {};
    const hw = 30 * s, hd = 13 * s;
    const P = (u, v) => [x + u * hw, topY + v * hd];
    if (d.sprinkles) {
      const n = Math.floor(SPR.length * clamp(d.sprinkles, 0, 1));
      g.lineCap = 'round'; g.lineWidth = 2.2 * s;
      for (let k = 0; k < n; k++) { const p = SPR[k], q = P(p.u * .85, p.v * .8); g.strokeStyle = p.c; g.beginPath(); g.moveTo(q[0] - Math.cos(p.a) * 2.2 * s, q[1] - Math.sin(p.a) * 1.2 * s); g.lineTo(q[0] + Math.cos(p.a) * 2.2 * s, q[1] + Math.sin(p.a) * 1.2 * s); g.stroke(); }
    }
    if (d.candles) {
      const k = ease(d.candles);
      for (const u of [-.45, 0, .45]) {
        const q = P(u, -.3), ch = 14 * s * k;
        g.fillStyle = '#2b160a'; g.fillRect(q[0] - 2.8 * s, q[1] - ch - .8, 5.6 * s, ch + .8);
        g.fillStyle = '#ffffff'; g.fillRect(q[0] - 2 * s, q[1] - ch, 4 * s, ch);
        g.fillStyle = '#ff3366'; for (let j = 1; j < 4; j++) g.fillRect(q[0] - 2 * s, q[1] - ch + j * 3.6 * s * k, 4 * s, 1.6 * s * k);
        if (k > .8) {
          const fl = 1 + Math.sin(t * 20 + u * 9) * .18;
          g.fillStyle = '#ff9900'; g.beginPath(); g.ellipse(q[0], q[1] - ch - 3.5 * s, 2.6 * s, 4 * s * fl, 0, 0, 7); g.fill();
          g.fillStyle = '#ffff66'; g.beginPath(); g.ellipse(q[0], q[1] - ch - 2.8 * s, 1.3 * s, 2.3 * s * fl, 0, 0, 7); g.fill();
        }
      }
    }
    if (d.stars) {
      const k = clamp(d.stars, 0, 1), dy = -(1 - ease(k)) * 22 * s;
      for (const u of [-.62, .62]) {
        const q = P(u, .1);
        g.globalAlpha = clamp(k * 3, 0, 1);
        star(g, q[0], q[1] - 4 * s + dy, 6 * s); g.fillStyle = '#ffee00'; g.fill(); g.lineWidth = 1.8 * s; g.strokeStyle = '#8a5a00'; g.stroke();
        g.globalAlpha = 1;
      }
    }
    if (d.cherries) {
      const k = clamp(d.cherries, 0, 1);
      const b = k < .6 ? -(1 - k / .6) * 30 * s : -Math.abs(Math.sin((k - .6) / .4 * Math.PI)) * 5 * s * (1 - k);
      for (const u of [-.22, .22]) {
        const q = P(u, .35);
        g.strokeStyle = '#2a6a10'; g.lineWidth = 1.6 * s; g.beginPath(); g.moveTo(q[0], q[1] - 3 * s + b); g.quadraticCurveTo(q[0] + 2 * s, q[1] - 10 * s + b, q[0] + 5 * s, q[1] - 11 * s + b); g.stroke();
        g.fillStyle = '#e8102a'; g.strokeStyle = '#3a0000'; g.lineWidth = 1.6 * s;
        g.beginPath(); g.arc(q[0], q[1] - 1 * s + b, 4.4 * s, 0, 7); g.fill(); g.stroke();
        g.fillStyle = '#ffffff'; g.fillRect(q[0] - 2 * s, q[1] - 3.4 * s + b, 1.6 * s, 1.6 * s);
      }
    }
    // mess splats
    if (ck.splats && ck.splats.length) {
      for (const sp of ck.splats) {
        const q = P(sp.u, 0);
        g.fillStyle = '#2b160a';
        for (const c of sp.blobs) { g.beginPath(); g.arc(q[0] + c[0] * s, q[1] + c[1] * s - 4 * s, (c[2] + 1.4) * s, 0, 7); g.fill(); }
        g.fillStyle = sp.col;
        for (const c of sp.blobs) { g.beginPath(); g.arc(q[0] + c[0] * s, q[1] + c[1] * s - 4 * s, c[2] * s, 0, 7); g.fill(); }
      }
    }
    return topY;
  }

  /* ================= small SVG clip-art ================= */
  function pipSVG(col, w, o) {
    o = o || {};
    const dk = mix(col, '#000000', .35);
    return `<svg class="pc-pip" viewBox="0 0 80 86" width="${w}" height="${Math.round(w * 86 / 80)}" aria-hidden="true">
      <ellipse cx="25" cy="79" rx="11" ry="6" fill="${dk}" stroke="#000" stroke-width="3"/>
      <ellipse cx="55" cy="79" rx="11" ry="6" fill="${dk}" stroke="#000" stroke-width="3"/>
      <path d="M7 74 C5 30 18 7 40 7 C62 7 75 30 73 74 Z" fill="${col}" stroke="#000" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M18 34 C20 22 27 15 36 13" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
      <g fill="#fff"><rect x="50" y="20" width="3" height="3"/><rect x="58" y="30" width="3" height="3"/><rect x="16" y="56" width="3" height="3"/><rect x="62" y="58" width="3" height="3"/><rect x="44" y="64" width="3" height="3"/></g>
      <ellipse cx="29" cy="42" rx="7" ry="9" fill="#fff" stroke="#000" stroke-width="2.5"/><ellipse cx="51" cy="42" rx="7" ry="9" fill="#fff" stroke="#000" stroke-width="2.5"/>
      <circle cx="${o.sad ? 29 : 31}" cy="${o.sad ? 46 : 44}" r="3.8"/><circle cx="${o.sad ? 51 : 53}" cy="${o.sad ? 46 : 44}" r="3.8"/>
      <ellipse cx="20" cy="55" rx="5" ry="3" fill="#ff6699"/><ellipse cx="60" cy="55" rx="5" ry="3" fill="#ff6699"/>
      ${o.sad ? '<path d="M31 63 Q40 55 49 63" stroke="#000" stroke-width="3" fill="none" stroke-linecap="round"/>'
        : '<path d="M30 56 Q40 68 50 56 Z" fill="#990033" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>'}
    </svg>`;
  }
  function cakeSVG(w) {
    return `<svg viewBox="0 0 60 56" width="${w}" height="${Math.round(w * 56 / 60)}" aria-hidden="true">
      <rect x="27" y="2" width="6" height="12" fill="#fff" stroke="#000" stroke-width="2"/><path d="M30 0 Q34 -2 30 -6" fill="#ff9900"/>
      <path d="M8 22 H52 V50 H8 Z" fill="#ff8cc0" stroke="#000" stroke-width="3"/>
      <path d="M8 22 H52 V30 Q48 36 44 30 Q40 38 34 30 Q28 36 22 30 Q16 38 12 30 Q10 33 8 30 Z" fill="#fff" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="4" y="48" width="52" height="6" fill="#cfd8e0" stroke="#000" stroke-width="2.5"/>
      <circle cx="30" cy="18" r="5" fill="#e8102a" stroke="#000" stroke-width="2"/>
    </svg>`;
  }
  const ICON = {
    round: '<svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12" fill="#cfd8e0" stroke="#000" stroke-width="3"/><circle cx="15" cy="15" r="7" fill="#9aa6b2"/></svg>',
    square: '<svg viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" fill="#cfd8e0" stroke="#000" stroke-width="3"/><rect x="9" y="9" width="12" height="12" fill="#9aa6b2"/></svg>',
    heart: '<svg viewBox="0 0 30 30"><path d="M15 27 C4 19 1 13 3 8 C5 3 12 2 15 8 C18 2 25 3 27 8 C29 13 26 19 15 27Z" fill="#cfd8e0" stroke="#000" stroke-width="3" stroke-linejoin="round"/><path d="M15 21 C9 17 7 14 8 11 C9 8 13 8 15 12 C17 8 21 8 22 11 C23 14 21 17 15 21Z" fill="#9aa6b2"/></svg>',
    batter: (c) => `<svg viewBox="0 0 30 30"><path d="M15 2 C21 11 25 15 25 19 A10 10 0 0 1 5 19 C5 15 9 11 15 2Z" fill="${c}" stroke="#000" stroke-width="3" stroke-linejoin="round"/><ellipse cx="11" cy="18" rx="2.5" ry="4" fill="#fff" opacity=".7"/></svg>`,
    frost: (c) => `<svg viewBox="0 0 30 30"><ellipse cx="15" cy="24" rx="12" ry="5" fill="${c}" stroke="#000" stroke-width="2.6"/><ellipse cx="15" cy="17" rx="9" ry="4.5" fill="${c}" stroke="#000" stroke-width="2.6"/><ellipse cx="15" cy="11" rx="6" ry="3.6" fill="${c}" stroke="#000" stroke-width="2.6"/><path d="M15 2 Q19 6 15 8 Q12 8 15 2Z" fill="${c}" stroke="#000" stroke-width="2.2"/></svg>`,
    sprinkles: '<svg viewBox="0 0 30 30" stroke-width="3.4" stroke-linecap="round"><path d="M5 8 L10 6" stroke="#ff3366"/><path d="M16 4 L19 9" stroke="#33ccff"/><path d="M23 11 L27 7" stroke="#66dd33"/><path d="M6 17 L9 21" stroke="#ffcc00"/><path d="M14 15 L19 14" stroke="#cc66ff"/><path d="M22 21 L26 24" stroke="#ff9900"/><path d="M11 25 L15 27" stroke="#33ccff"/></svg>',
    cherries: '<svg viewBox="0 0 30 30"><path d="M10 18 Q12 8 20 4 M21 18 Q20 10 20 4" stroke="#2a6a10" stroke-width="2.4" fill="none"/><circle cx="9" cy="21" r="6.5" fill="#e8102a" stroke="#000" stroke-width="2.4"/><circle cx="21" cy="21" r="6.5" fill="#e8102a" stroke="#000" stroke-width="2.4"/><rect x="6" y="17" width="2.5" height="2.5" fill="#fff"/><rect x="18" y="17" width="2.5" height="2.5" fill="#fff"/></svg>',
    candles: '<svg viewBox="0 0 30 30"><rect x="10" y="11" width="10" height="17" fill="#fff" stroke="#000" stroke-width="2.4"/><path d="M11 15 H19 M11 20 H19 M11 25 H19" stroke="#ff3366" stroke-width="2.4"/><path d="M15 1 C20 6 19 10 15 10 C11 10 10 6 15 1Z" fill="#ff9900" stroke="#000" stroke-width="1.8"/></svg>',
    stars: '<svg viewBox="0 0 30 30"><path d="M15 2 L18.5 11 L28 11.5 L20.5 17.5 L23 27 L15 21.5 L7 27 L9.5 17.5 L2 11.5 L11.5 11Z" fill="#ffee00" stroke="#000" stroke-width="2.4" stroke-linejoin="round"/></svg>',
    up: '<svg viewBox="0 0 30 40"><path d="M15 1 L28 15 H20 V22 H10 V15 H2Z" fill="#33ff66" stroke="#000" stroke-width="2.6" stroke-linejoin="round"/><rect x="4" y="25" width="22" height="5" fill="#ff8cc0" stroke="#000" stroke-width="2"/><rect x="4" y="30" width="22" height="5" fill="#f8d576" stroke="#000" stroke-width="2"/><rect x="2" y="35" width="26" height="4" fill="#cfd8e0" stroke="#000" stroke-width="2"/></svg>'
  };
  const PANELS = [
    { k: 'pan', lab: '1 PANS', btns: [['round', 'Round', ICON.round], ['square', 'Square', ICON.square], ['heart', 'Heart', ICON.heart]], col: '#33cccc' },
    { k: 'batter', lab: '2 BATTER', btns: Object.keys(BATTER).map(b => [b, b === 'choc' ? 'Choc' : b === 'van' ? 'Vanilla' : 'Berry', ICON.batter(BATTER[b].bt)]), col: '#ff9933' },
    { k: 'oven', lab: '3 OVEN', col: '#cc3322' },
    { k: 'frost', lab: '4 FROSTING', btns: Object.keys(FROST).map(f => [f, FROST[f].name, ICON.frost(FROST[f].t)]), col: '#cc66ff' },
    { k: 'deco', lab: '5 TOPPINGS', btns: DECOS.map(d => [d, d === 'sprinkles' ? 'Sprinkle' : d === 'cherries' ? 'Cherry' : d === 'candles' ? 'Candle' : 'Stars', ICON[d]]), col: '#ffcc00' },
    { k: 'lift', lab: '6 LIFT', btns: [['up', '+ LAYER', ICON.up]], col: '#33cc33' }
  ];

  /* ================= static factory background ================= */
  function makeBG(dpr) {
    const c = document.createElement('canvas'); c.width = W * dpr; c.height = H * dpr;
    const g = c.getContext('2d'); g.scale(dpr, dpr);
    const box = (x, y, w, h, fill, lw) => { g.fillStyle = '#000'; g.fillRect(x + 3, y + 3, w, h); g.fillStyle = fill; g.fillRect(x, y, w, h); g.lineWidth = lw || 2.5; g.strokeStyle = '#000'; g.strokeRect(x, y, w, h); };
    // wallpaper: pink checker with little hearts
    g.fillStyle = '#ffd1ea'; g.fillRect(0, 0, W, 292);
    for (let y = 0; y < 292; y += 24) for (let x = 0; x < W; x += 24) {
      if (((x + y) / 24) % 2) { g.fillStyle = '#ffb8dc'; g.fillRect(x, y, 24, 24); }
      else { g.fillStyle = '#ff7fbf'; g.beginPath(); const hx_ = x + 12, hy = y + 11; g.moveTo(hx_, hy + 5); g.bezierCurveTo(hx_ - 7, hy, hx_ - 4, hy - 5, hx_, hy - 2); g.bezierCurveTo(hx_ + 4, hy - 5, hx_ + 7, hy, hx_, hy + 5); g.fill(); }
    }
    // purple wainscot behind the belt
    g.fillStyle = '#9966cc'; g.fillRect(0, 200, W, 62);
    for (let x = 0; x < W; x += 16) { g.fillStyle = '#8855bb'; g.fillRect(x, 200, 8, 62); }
    g.fillStyle = '#000'; g.fillRect(0, 198, W, 3);
    // ticket rail wire
    g.fillStyle = '#333'; g.fillRect(0, 44, W, 3);
    for (let x = 6; x < W; x += 60) { g.fillStyle = '#999'; g.fillRect(x, 42, 5, 7); }
    // floor / control deck
    g.fillStyle = '#4b2577'; g.fillRect(0, 286, W, 114);
    for (let y = 292; y < H; y += 12) for (let x = (y / 12) % 2 ? 12 : 0; x < W; x += 24) { g.fillStyle = '#3d1c66'; g.fillRect(x, y, 12, 12); }
    // overhead return track
    g.fillStyle = '#000'; g.fillRect(DROP_X - 6, 110, 650 - DROP_X + 6, 8);
    g.fillStyle = '#b0b0c0'; g.fillRect(DROP_X - 4, 111, 650 - DROP_X + 2, 4);
    for (let x = DROP_X; x < 650; x += 22) { g.fillStyle = '#555'; g.fillRect(x, 112, 3, 3); }

    // --- 1 pan dispenser
    box(10, 120, 96, 72, '#33cccc');
    g.fillStyle = '#ccffff'; g.fillRect(20, 127, 76, 40); g.strokeRect(20, 127, 76, 40);
    for (let i = 0; i < 4; i++) { solid(g, ['round', 'square', 'heart', 'round'][i], 58, 163 - i * 9, 6, .6, '#7f8c98', '#cfd8e0', '#1b1b24'); }
    g.fillStyle = '#000'; g.beginPath(); g.moveTo(36, 192); g.lineTo(80, 192); g.lineTo(72, 206); g.lineTo(44, 206); g.closePath(); g.fill();
    plate(g, 58, 178, 'PAN-O-MATIC');
    // --- 2 batter mixer
    const bk = Object.keys(BATTER);
    bk.forEach((k, i) => {
      const x = 128 + i * 31;
      g.fillStyle = '#000'; g.fillRect(x + 3, 124, 26, 38);
      g.fillStyle = BATTER[k].bt; g.fillRect(x, 121, 26, 38); g.strokeRect(x, 121, 26, 38);
      g.beginPath(); g.ellipse(x + 13, 121, 13, 6, 0, Math.PI, 0); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.fillRect(x + 4, 128, 4, 22);
    });
    box(130, 160, 88, 22, '#ff9933');
    g.fillStyle = '#c0c8d0'; g.beginPath(); g.moveTo(162, 182); g.lineTo(186, 182); g.lineTo(179, 198); g.lineTo(169, 198); g.closePath(); g.fill(); g.stroke();
    plate(g, 174, 171, 'MIX-O-TRON');
    // --- 3 oven (back part)
    g.fillStyle = '#000'; g.fillRect(316, 92, 22, 28); g.fillStyle = '#884433'; g.fillRect(314, 90, 20, 28); g.strokeRect(314, 90, 20, 28);
    box(238, 118, 108, 146, '#cc3322');
    g.strokeStyle = '#991a10'; g.lineWidth = 1.5;
    for (let y = 126; y < 262; y += 10) { g.beginPath(); g.moveTo(239, y); g.lineTo(345, y); g.stroke(); for (let x = 240 + ((y / 10) % 2) * 10; x < 345; x += 20) { g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x, y); g.stroke(); } }
    g.strokeStyle = '#000'; g.lineWidth = 2.5;
    // dial + vent
    g.fillStyle = '#eee'; g.beginPath(); g.arc(266, 150, 15, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#ffcc00'; g.fillRect(292, 136, 46, 28); g.strokeRect(292, 136, 46, 28);
    g.fillStyle = '#000'; g.font = 'bold 11px Verdana, Arial'; g.textAlign = 'center'; g.fillText('BAKE', 315, 148); g.fillText('350°', 315, 160);
    // --- 4 frosting
    Object.keys(FROST).forEach((k, i) => {
      const x = 366 + i * 30;
      g.fillStyle = '#000'; g.fillRect(x + 3, 124, 24, 28);
      g.fillStyle = FROST[k].t; g.fillRect(x, 121, 24, 28); g.strokeRect(x, 121, 24, 28);
      g.fillStyle = '#888'; g.fillRect(x + 8, 149, 8, 6); g.strokeRect(x + 8, 149, 8, 6);
    });
    g.fillStyle = '#000'; g.beginPath(); g.moveTo(378, 157); g.lineTo(445, 157); g.lineTo(414, 196); g.lineTo(406, 196); g.closePath(); g.fill();
    g.fillStyle = '#fff'; g.beginPath(); g.moveTo(376, 154); g.lineTo(442, 154); g.lineTo(412, 193); g.lineTo(404, 193); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#ff66cc'; g.lineWidth = 3; g.beginPath(); g.moveTo(386, 162); g.lineTo(432, 162); g.stroke(); g.strokeStyle = '#000'; g.lineWidth = 2.5;
    g.fillStyle = '#c0c8d0'; g.beginPath(); g.moveTo(403, 192); g.lineTo(417, 192); g.lineTo(412, 202); g.lineTo(408, 202); g.closePath(); g.fill(); g.stroke();
    plate(g, 410, 176, 'SWIRL-IT');
    // --- 5 toppings
    box(478, 120, 94, 58, '#ffcc00');
    DECOS.forEach((d, i) => {
      const x = 484 + (i % 2) * 44, y = 125 + Math.floor(i / 2) * 25;
      g.fillStyle = '#fff'; g.fillRect(x, y, 38, 21); g.strokeRect(x, y, 38, 21);
      if (d === 'sprinkles') SPR.slice(0, 9).forEach((p, j) => { g.fillStyle = p.c; g.fillRect(x + 5 + (j * 7) % 28, y + 4 + (j * 5) % 13, 4, 2); });
      if (d === 'cherries') { g.fillStyle = '#e8102a'; [12, 26].forEach(cx => { g.beginPath(); g.arc(x + cx, y + 12, 5, 0, 7); g.fill(); g.stroke(); }); }
      if (d === 'candles') { [10, 19, 28].forEach(cx => { g.fillStyle = '#ff3366'; g.fillRect(x + cx - 2, y + 7, 4, 12); g.fillStyle = '#ff9900'; g.fillRect(x + cx - 1, y + 3, 2, 4); }); }
      if (d === 'stars') { [12, 27].forEach(cx => { star(g, x + cx, y + 11, 7); g.fillStyle = '#ffee00'; g.fill(); g.lineWidth = 1.5; g.stroke(); g.lineWidth = 2.5; }); }
    });
    g.fillStyle = '#c0c8d0'; g.beginPath(); g.moveTo(508, 178); g.lineTo(542, 178); g.lineTo(530, 198); g.lineTo(520, 198); g.closePath(); g.fill(); g.stroke();
    // --- 6 lift shaft
    g.fillStyle = '#000'; g.fillRect(589, 110, 7, 152); g.fillRect(639, 110, 7, 152);
    g.fillStyle = '#9999aa'; g.fillRect(590, 110, 5, 152); g.fillRect(640, 110, 5, 152);
    for (let y = 130; y < 256; y += 26) { g.strokeStyle = '#666'; g.lineWidth = 2; g.beginPath(); g.moveTo(595, y); g.lineTo(640, y + 13); g.moveTo(640, y); g.lineTo(595, y + 13); g.stroke(); }
    box(594, 100, 48, 18, '#33cc33');
    g.fillStyle = '#000'; g.font = 'bold 10px Verdana'; g.fillText('LIFT', 618, 113);
    // --- 7 boxing machine + chute
    box(654, 120, 62, 46, '#ff66cc');
    for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? '#ffccee' : '#ff99dd'; g.fillRect(660, 126 + i * 7, 50, 6); g.strokeStyle = '#000'; g.lineWidth = 1; g.strokeRect(660, 126 + i * 7, 50, 6); }
    g.lineWidth = 2.5; plate(g, 685, 160, 'BOX-IT');
    g.fillStyle = '#000'; g.fillRect(704, 180, 16, 84);
    g.fillStyle = '#ffee00'; g.fillRect(668, 182, 34, 14); g.strokeRect(668, 182, 34, 14);
    g.fillStyle = '#000'; g.font = 'bold 9px Verdana'; g.fillText('PIPS ►', 685, 193);
    // control-deck caption under bin
    return c;
  }
  function plate(g, x, y, txt) {
    g.font = 'bold 8px Verdana, Arial'; g.textAlign = 'center';
    const w = g.measureText(txt).width + 8;
    g.fillStyle = '#ffffcc'; g.fillRect(x - w / 2, y - 8, w, 11); g.strokeStyle = '#000'; g.lineWidth = 1.5; g.strokeRect(x - w / 2, y - 8, w, 11);
    g.fillStyle = '#000'; g.fillText(txt, x, y);
    g.lineWidth = 2.5;
  }

  /* ================= CSS ================= */
  const OL = (c, n) => { n = n || 2; return `${n}px ${n}px 0 ${c}, -${n}px -${n}px 0 ${c}, ${n}px -${n}px 0 ${c}, -${n}px ${n}px 0 ${c}, 0 ${n}px 0 ${c}, ${n}px 0 0 ${c}, -${n}px 0 0 ${c}, 0 -${n}px 0 ${c}`; };
  const CSS = `
.site-pipsqueak .pc-page { width: 780px; margin: 0 auto; padding: 4px 0 10px; font: 12px Verdana, Arial, sans-serif; color: #330033; }
.site-pipsqueak .pc-page a { color: #0000ee; text-decoration: underline; cursor: pointer; }
.site-pipsqueak .pc-ban { position: relative; display: flex; align-items: center; gap: 8px; height: 50px; padding: 0 8px; border: 2px solid #000; box-shadow: 3px 3px 0 #000;
  background: #ff66cc repeating-linear-gradient(45deg, #ff66cc 0 10px, #ff4dbf 10px 20px); }
.site-pipsqueak .pc-ban .pc-pip { flex: none; }
.site-pipsqueak .pc-bant { flex: 1; line-height: 1; }
.site-pipsqueak .pc-bant b { display: block; font: 27px 'Luckiest Guy', 'Arial Black', Impact, sans-serif; color: #ffff66; text-shadow: ${OL('#000')}, 4px 4px 0 #660066; }
.site-pipsqueak .pc-bant i { display: block; margin-top: 2px; font: bold italic 13px Georgia, 'Times New Roman', serif; color: #fff; text-shadow: 1px 1px 0 #000, 2px 2px 0 #000; }
.site-pipsqueak .pc-banr { font: bold 10px Verdana; color: #000; background: #ffff99; border: 2px solid #000; padding: 2px 5px; text-align: center; transform: rotate(4deg); }
.site-pipsqueak .pc-crumb { display: flex; align-items: center; gap: 6px; margin: 5px 0 4px; padding: 2px 6px; background: #ffffcc; border: 1px solid #000; font: 11px Verdana; }
.site-pipsqueak .pc-crumb marquee { flex: 1; color: #cc0066; font: bold 11px 'Comic Neue', 'Comic Sans MS', sans-serif; }
.site-pipsqueak .pc-new { background: #ff0000; color: #ffff00; font: bold 9px Verdana; padding: 0 3px; }
.site-pipsqueak .pc-gamecell { display: flex; justify-content: center; padding: 4px 0; background: #6633cc repeating-linear-gradient(90deg, #6633cc 0 8px, #5a2bb8 8px 16px); border: 2px solid #000; }
.site-pipsqueak .pc-row { width: 100%; margin-top: 6px; border-collapse: separate; border-spacing: 4px 0; }
.site-pipsqueak .pc-row td { vertical-align: top; background: #fff; border: 2px solid #000; padding: 0; box-shadow: 3px 3px 0 #000; }
.site-pipsqueak .pc-bt { background: #9933cc; color: #ffff66; font: bold 12px Verdana; padding: 2px 5px; border-bottom: 2px solid #000; }
.site-pipsqueak .pc-bb { padding: 5px 6px; font: 11px/1.35 Verdana; }
.site-pipsqueak .pc-best table { width: 100%; border-collapse: collapse; font: 11px Verdana; }
.site-pipsqueak .pc-best th { background: #ffccee; border: 1px solid #000; font-size: 10px; padding: 1px 3px; }
.site-pipsqueak .pc-best td { border: 1px solid #999; padding: 1px 3px; text-align: center; box-shadow: none; }
.site-pipsqueak .pc-best td:first-child { text-align: left; font-weight: bold; }
.site-pipsqueak .pc-toplinks { display: flex; justify-content: space-between; gap: 10px; font: 11px Verdana; margin-bottom: 3px; padding: 1px 5px; background: #fff; border: 1px solid #000; }
.site-pipsqueak .pc-toplinks span { color: #660066; }
.site-pipsqueak .pc-under { margin-top: 4px; padding: 3px 6px; background: #ffffcc; border: 1px solid #000; font: 12px Verdana; text-align: center; }
.site-pipsqueak .pc-under small { font-size: 10px; color: #666; }
.site-pipsqueak .pc-foot { margin-top: 8px; padding: 2px; text-align: center; font: 11px/1.6 Verdana; color: #330033; background: #fff; border: 1px solid #000; }
.site-pipsqueak .pc-foot u { color: #0000ee; }

/* ---- game stage ---- */
.site-pipsqueak .pc-stage { background: #4b2577; font-family: Verdana, Arial, sans-serif; }
.site-pipsqueak .pc-stage * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
.site-pipsqueak .pc-cv { position: absolute; left: 0; top: 0; width: 720px; height: 400px; display: block; }
.site-pipsqueak .pc-bev { font: 15px 'Luckiest Guy', 'Arial Black', Impact, sans-serif; color: #fff; cursor: pointer; padding: 0 8px; border: 3px outset #ffaadd;
  background: linear-gradient(#ff77cc 50%, #ff3399 50%); text-shadow: ${OL('#000', 1)}, 2px 2px 0 #000; touch-action: manipulation; }
.site-pipsqueak .pc-bev:active, .site-pipsqueak .pc-bev.pc-dn { border-style: inset; background: #cc0077; }
.site-pipsqueak .pc-hud { position: absolute; left: 0; top: 0; width: 720px; height: 40px; display: flex; align-items: center; gap: 10px; padding: 0 50px 0 6px;
  background: linear-gradient(#7733dd 50%, #5511bb 50%); border-bottom: 3px solid #000; color: #fff; font: 16px 'Luckiest Guy', 'Arial Black', Impact, sans-serif; text-shadow: ${OL('#000', 1)}, 2px 2px 0 #000; }
.site-pipsqueak .pc-hud b { color: #ffff66; font-weight: normal; }
.site-pipsqueak .pc-lvb { padding: 3px 6px 1px; border: 2px solid #000; font-size: 13px; }
.site-pipsqueak .pc-hud .pc-sp { flex: 1; }
.site-pipsqueak .pc-hud .pc-hearts { letter-spacing: 1px; color: #ff6699; font-family: Verdana, Arial, sans-serif; font-weight: bold; font-size: 17px; }
.site-pipsqueak .pc-hud .pc-hearts i { color: #666; font-style: normal; }
.site-pipsqueak .pc-hud .pc-bev { height: 34px; min-width: 44px; font-size: 13px; }
.site-pipsqueak .pc-pn { position: absolute; top: 292px; height: 108px; border: 2px solid #000; background: #ddd; padding: 0 2px 2px; display: flex; flex-direction: column; }
.site-pipsqueak .pc-pl { flex: none; height: 14px; margin: 0 -2px 2px; background: #000; color: #fff; font: bold 10px/14px Verdana, Arial; text-align: center; white-space: nowrap; overflow: hidden; }
.site-pipsqueak .pc-pn.pc-live .pc-pl { background: #00cc00; color: #ffff00; animation: pc-blink .5s steps(1) infinite; }
@keyframes pc-blink { 50% { background: #000; color: #00ff00; } }
.site-pipsqueak .pc-grid { flex: 1; display: grid; grid-template-columns: 1fr 1fr; grid-auto-rows: 1fr; gap: 2px; }
.site-pipsqueak .pc-sb { position: relative; min-height: 44px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0; padding: 1px 0 0; cursor: pointer;
  border: 3px outset #f0f0f0; background: linear-gradient(#ffffff 50%, #e2e2ee 50%); color: #000; font: bold 10px Verdana, Arial, sans-serif; touch-action: manipulation; }
.site-pipsqueak .pc-sb svg { width: 27px; height: 27px; display: block; }
.site-pipsqueak .pc-sb.pc-wide { grid-column: span 2; flex-direction: row; gap: 6px; font-size: 11px; }
.site-pipsqueak .pc-sb.pc-tall { grid-column: span 2; grid-row: span 2; font-size: 11px; }
.site-pipsqueak .pc-sb.pc-tall svg { width: 34px; height: 46px; }
.site-pipsqueak .pc-sb.pc-dn { border-style: inset; background: #ffff66; }
.site-pipsqueak .pc-sb.pc-no { background: #ff9999; }
.site-pipsqueak .pc-ovp { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px; background: #330d00; border: 2px inset #888; color: #ffcc00; font: bold 10px Verdana; text-align: center; }
.site-pipsqueak .pc-ovp .pc-temp { font: 22px 'Press Start 2P', 'VT323', monospace; color: #ff3300; text-shadow: 2px 2px 0 #000; }
.site-pipsqueak .pc-ovp.pc-hot .pc-temp { color: #ffff00; animation: pc-blink2 .3s steps(1) infinite; }
@keyframes pc-blink2 { 50% { color: #ff6600; } }
.site-pipsqueak .pc-boxcap { position: absolute; left: 652px; top: 292px; width: 66px; height: 16px; background: #000; color: #fff; font: bold 10px/16px Verdana; text-align: center; border: 2px solid #000; }
.site-pipsqueak .pc-closed { position: absolute; inset: 14px 0 0; display: flex; align-items: center; justify-content: center; background: #555 repeating-linear-gradient(45deg, #555 0 8px, #444 8px 16px); z-index: 2; }
.site-pipsqueak .pc-closed span { transform: rotate(-8deg); background: #cc9966; border: 2px solid #000; box-shadow: 2px 2px 0 #000; padding: 3px 6px; font: bold 11px Verdana; color: #000; text-align: center; line-height: 1.1; }
.site-pipsqueak .pc-msg { position: absolute; left: 0; right: 0; top: 150px; text-align: center; pointer-events: none; font: 54px 'Luckiest Guy', 'Arial Black', Impact, sans-serif; color: #ffff33; text-shadow: ${OL('#000', 3)}, 6px 6px 0 #990066; z-index: 6; }
.site-pipsqueak .pc-msg.pc-pop { animation: pc-pop .5s steps(4); }
@keyframes pc-pop { from { transform: scale(2.2); } to { transform: scale(1); } }

/* overlays */
.site-pipsqueak .pc-ov { position: absolute; inset: 0; z-index: 8; display: flex; align-items: center; justify-content: center; }
.site-pipsqueak .pc-ov.pc-hide { display: none; }
.site-pipsqueak .pc-card { position: relative; width: 540px; min-height: 300px; padding: 10px 14px 8px; text-align: center; border: 4px solid #000; box-shadow: 6px 6px 0 #000;
  background: #fff0fa url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Ccircle cx='7' cy='7' r='3' fill='%23ffc6ea'/%3E%3Ccircle cx='21' cy='21' r='3' fill='%23d9c6ff'/%3E%3C/svg%3E"); }
.site-pipsqueak .pc-logo { line-height: .95; margin: 2px 0 4px; }
.site-pipsqueak .pc-logo .l1 { display: block; font: 34px 'Pacifico', 'Lobster', cursive; color: #ff3399; text-shadow: ${OL('#fff', 2)}, 4px 4px 0 #660066; }
.site-pipsqueak .pc-logo .l2 { display: block; font: 46px 'Luckiest Guy', 'Arial Black', Impact, sans-serif; color: #ffee33; text-shadow: ${OL('#000', 3)}, 6px 6px 0 #9933cc; }
.site-pipsqueak .pc-tsub { font: bold 14px 'Comic Neue', 'Comic Sans MS', sans-serif; color: #660066; margin-bottom: 8px; }
.site-pipsqueak .pc-lvls { display: flex; gap: 10px; justify-content: center; }
.site-pipsqueak .pc-lv { width: 150px; height: 74px; display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.1; font-size: 19px; }
.site-pipsqueak .pc-lv small { font: bold 10px Verdana, Arial; text-shadow: 1px 1px 0 #000; color: #ffff99; margin-top: 3px; }
.site-pipsqueak .pc-lv.lv0 { background: linear-gradient(#66ee66 50%, #22bb22 50%); border-color: #99ff99; }
.site-pipsqueak .pc-lv.lv1 { background: linear-gradient(#ffbb44 50%, #ff8800 50%); border-color: #ffdd99; }
.site-pipsqueak .pc-lv.lv2 { background: linear-gradient(#ff6688 50%, #ee1144 50%); border-color: #ffaabb; }
.site-pipsqueak .pc-lv:active { border-style: inset; }
.site-pipsqueak .pc-trow { display: flex; gap: 10px; justify-content: center; margin-top: 10px; }
.site-pipsqueak .pc-trow .pc-bev { height: 40px; font-size: 15px; padding: 0 14px; background: linear-gradient(#55bbff 50%, #1188ee 50%); border-color: #aaddff; }
.site-pipsqueak .pc-copy { position: absolute; left: 0; right: 0; bottom: 3px; font: bold 9px Verdana; color: #993399; }
.site-pipsqueak .pc-card .pc-pip { position: absolute; bottom: 14px; }
.site-pipsqueak .pc-card .pc-pipl { left: -40px; }
.site-pipsqueak .pc-card .pc-pipr { right: -40px; }
.site-pipsqueak .pc-card .pc-bob { animation: pc-bob .6s steps(2) infinite; }
@keyframes pc-bob { 50% { transform: translateY(-6px); } }
.site-pipsqueak .pc-how h2, .site-pipsqueak .pc-res h2 { margin: 0 0 6px; font: 30px 'Luckiest Guy', 'Arial Black', Impact, sans-serif; color: #ffee33; text-shadow: ${OL('#000', 2)}, 4px 4px 0 #9933cc; font-weight: normal; }
.site-pipsqueak .pc-how ol { margin: 0 0 8px; padding: 0 0 0 22px; text-align: left; font: bold 13px/1.4 Verdana, Arial; color: #330033; }
.site-pipsqueak .pc-how ol li { margin-bottom: 2px; }
.site-pipsqueak .pc-how em { font-style: normal; color: #cc0066; }
.site-pipsqueak .pc-res .pc-stats { display: inline-block; margin: 4px 0 8px; background: #fff; border: 2px solid #000; text-align: left; font: bold 13px/1.5 Verdana; padding: 4px 12px; }
.site-pipsqueak .pc-res .pc-stats b { color: #cc0066; }
.site-pipsqueak .pc-res .pc-newbest { color: #ff0000; font: bold 12px Verdana; animation: pc-blink3 .6s steps(1) infinite; }
@keyframes pc-blink3 { 50% { visibility: hidden; } }
`;

  /* ================= page ================= */
  function bestTable(store) {
    const rec = store.get('cakes', {});
    const fmt = (s) => s ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '--';
    return `<table><tr><th>Level</th><th>Best Score</th><th>Fastest</th><th>Wins</th></tr>${LEVELS.map(L => {
      const r = rec[L.id] || {};
      return `<tr><td>${r.wins ? '★ ' : ''}${L.name}</td><td>${r.best || '--'}</td><td>${fmt(r.fast)}</td><td>${r.wins || 0}</td></tr>`;
    }).join('')}</table><div style="margin-top:3px;font-size:10px">Cakes baked all-time: <b>${rec.total || 0}</b></div>`;
  }


  const PW = 'font:12px/1.4 Verdana,Arial,sans-serif;color:#330033;';
  function howWin(ctx) {
    ctx.window({ title: 'How to Play - Sugarplum Cake Works', width: 330, html: `<div style="${PW}background:#fff0fa;padding:6px 8px;max-height:230px;overflow:auto;border:2px inset #ccc">
      <div style="font:bold 15px 'Comic Neue','Comic Sans MS',sans-serif;color:#cc0066;margin-bottom:4px">How to Bake a Cake for a Pip!</div>
      <ol style="margin:0;padding-left:18px">
        <li>Look at the <b>ORDER</b> ticket. It shows the cake a Pip wants.</li>
        <li>Tap a <b>PAN</b> shape. The pan drops on the belt.</li>
        <li>When the pan is <b>under a machine</b> (the green light blinks), tap that machine's button: <b>BATTER</b>, then <b>FROSTING</b>, then <b>TOPPINGS</b>.</li>
        <li>The <b>OVEN</b> bakes the cake all by itself. Don't frost a cake before it's baked!</li>
        <li>Does the ticket say <b>x2</b> or <b>x3</b>? Tap <b>+LAYER</b> at the <b>LIFT</b> and the cake goes around again for another layer.</li>
        <li>The box machine checks your cake. Right cakes go to the Pips. Wrong ones go <b>SPLAT</b> in the bin!</li>
      </ol>
      <p style="margin:6px 0 0"><b>Beginner:</b> 1 layer. <b>Intermediate:</b> 2 layers + toppings. <b>Advanced:</b> 3 layers and lots of cakes at once!</p></div>` });
  }
  function recipeWin(ctx) {
    const R = [
      ['Grape Gumdrop Cake', 'Chocolate', 'Grape', 'Sprinkles'], ['Minty Moo Cake', 'Vanilla', 'Mint', 'Cherries'],
      ['Strawberry Snowball', 'Strawberry', 'White', 'Stars'], ['Birthday Bonanza', 'Chocolate', 'White', 'Candles']][rnd(4)];
    const w = ctx.window({ title: 'Recipe Card - Print Me!', width: 300, html: `<div style="${PW}background:#fff;padding:6px;border:3px dashed #ff3399">
      <div style="font:bold 16px Georgia,'Times New Roman',serif;color:#990066;text-align:center;border-bottom:2px solid #000">&#9829; ${R[0]} &#9829;</div>
      <table style="width:100%;font:12px Verdana;margin:4px 0"><tr><td><b>Pan:</b></td><td>any shape!</td></tr><tr><td><b>Batter:</b></td><td>${R[1]}</td></tr>
        <tr><td><b>Frosting:</b></td><td>${R[2]}</td></tr><tr><td><b>Topping:</b></td><td>${R[3]}</td></tr><tr><td><b>Bake:</b></td><td>350&deg; till golden</td></tr></table>
      <div style="font:11px Verdana">Ask a grown-up to help you bake this for real!</div>
      <div style="text-align:center;margin-top:6px"><button class="xp-btn pcw-print">&#128424; Print</button> <button class="xp-btn pcw-new">Another One</button></div>
      <div style="font:9px Verdana;color:#666;text-align:center;margin-top:3px">&copy; 2003 Pipsqueak Plaza</div></div>` });
    w.body.querySelector('.pcw-print').onclick = () => { ctx.sfx.click(); ctx.alert('Printing...<br><br>Please make sure your printer is turned on and has paper!'); };
    w.body.querySelector('.pcw-new').onclick = () => { ctx.sfx.click(); w.close(); recipeWin(ctx); };
  }

  window.PipCakes = function (page, ctx) {
    if (!document.getElementById('pipcakes-css')) {
      const st = document.createElement('style'); st.id = 'pipcakes-css'; st.textContent = CSS; document.head.appendChild(st);
    }
    ctx.setTitle('Pipsqueak Plaza - Sugarplum Cake Works Bakery');
    page.innerHTML = `<div class="pc-page">
      <div class="pc-toplinks"><a data-go="/">&lt;&lt; Back to Town</a><span>Pipsqueak Plaza &raquo; Bakery &raquo; Sugarplum Cake Works</span></div>
      <div class="pc-ban">${pipSVG('#ff9933', 40)}${cakeSVG(38)}
        <div class="pc-bant"><b>Sugarplum Cake Works</b><i>~ The Pipsqueak Plaza Bakery ~</i></div>
        ${pipSVG('#66ccff', 40)}<div class="pc-banr">OPEN<br>9 to 5!</div></div>
      <div class="pc-crumb"><a data-go="/">Home</a> &gt; <b>Bakery</b> <span class="pc-new">NEW!</span>
        <marquee scrollamount="3">*** Fresh cakes baked daily for every Pip in town! *** Try the 3-layer cakes on Advanced! *** Don't forget the candles! ***</marquee></div>
      <div class="pc-gamecell"><div class="pc-flash"></div></div>
      <div class="pc-under">Need help? <a class="pc-howlink">How to Play</a> <small>(opens in a new window)</small> &nbsp;|&nbsp; &#9998; <a class="pc-reclink">Print a Recipe Card!</a> &nbsp;|&nbsp; <a data-go="/">&lt;&lt; Back to Town</a></div>
      <table class="pc-row"><tr>
        <td style="width:46%"><div class="pc-bt">&#9733; Best Scores &#9733;</div><div class="pc-bb pc-best"></div></td>
        <td><div class="pc-bt">&#9829; Baker's Corner</div><div class="pc-bb">
          Did you know? Pips like their cakes <b>extra</b> sprinkly!<br>
          <a class="pc-howlink">How do I play?</a><br><a class="pc-reclink">Get a free recipe card</a><br>
          <a data-go="/">Back to the Town Square</a></div></td>
      </tr></table>
      <div class="pc-foot">[ <a data-go="/">Home</a> | <a data-go="/bakery">Bakery</a> | <a data-go="/pairs">Pairs</a> | <a data-go="/shop">Pip Shop</a> | <a data-go="/pips">Meet the Pips</a> | <a data-go="/parents">Parents</a> ]<br>
        &copy; 2003 Pipsqueak Plaza. All Rights Reserved. &nbsp; Best viewed in 800x600</div>
    </div>`;
    page.querySelectorAll('.pc-howlink').forEach(a => a.addEventListener('click', () => { ctx.sfx.click(); howWin(ctx); }));
    page.querySelectorAll('.pc-reclink').forEach(a => a.addEventListener('click', () => { ctx.sfx.click(); recipeWin(ctx); }));
    const bestEl = page.querySelector('.pc-best');
    const paintBest = () => { bestEl.innerHTML = bestTable(ctx.store); };
    paintBest();
    ctx.flash(page.querySelector('.pc-flash'), { width: W, height: H, title: '&#9733; Sugarplum Cake Works &#9733;', bg: '#ff66cc', color: '#ffff66', playLabel: 'Click to Bake!' })
      .then(stage => game(stage, ctx, paintBest));
  };

  /* ================= the game ================= */
  function game(stage, ctx, paintBest) {
    const sfx = ctx.sfx;
    stage.classList.add('pc-stage');
    stage.innerHTML = `<canvas class="pc-cv"></canvas>
      <div class="pc-hud"><span class="pc-lvb">BEGINNER</span><span>CAKES <b class="pc-hc">0/6</b></span><span>SCORE <b class="pc-hs">0</b></span>
        <span class="pc-hearts"></span><span class="pc-sp"></span><button class="pc-bev pc-mus">&#9835; ON</button><button class="pc-bev pc-menu">MENU</button></div>
      ${PANELS.map(p => `<div class="pc-pn" data-k="${p.k}" style="left:${ST[p.k].x0}px;width:${ST[p.k].x1 - ST[p.k].x0}px;background:${p.col}">
        <div class="pc-pl">${p.lab}</div>
        ${p.k === 'oven' ? '<div class="pc-ovp"><span>AUTO-BAKE</span><span class="pc-temp">350&deg;</span><span>no button!</span></div>' :
          `<div class="pc-grid">${p.btns.map((b, i) => `<button class="pc-sb${p.btns.length === 3 && i === 2 ? ' pc-wide' : ''}${p.k === 'lift' ? ' pc-tall' : ''}" data-k="${p.k}" data-v="${b[0]}">${b[2]}<span>${b[1]}</span></button>`).join('')}</div>`}
        <div class="pc-closed" style="display:none"><span>CLOSED<br><small>try Intermediate!</small></span></div>
      </div>`).join('')}
      <div class="pc-boxcap">CHECK!</div>
      <div class="pc-msg"></div>
      <div class="pc-ov"></div>`;
    const $ = (s) => stage.querySelector(s);
    const cv = $('.pc-cv');
    const DPR = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * DPR; cv.height = H * DPR;
    const g = cv.getContext('2d');
    const BG = makeBG(DPR);
    const ov = $('.pc-ov'), msg = $('.pc-msg');
    const panels = {}; stage.querySelectorAll('.pc-pn').forEach(p => panels[p.dataset.k] = p);
    const ovenPanel = $('.pc-ovp');

    let musicOn = ctx.store.get('music', true), stopMusic = null;
    const musBtn = $('.pc-mus');
    const paintMus = () => { musBtn.innerHTML = musicOn ? '&#9835; ON' : '&#9835; OFF'; };
    function music(on) {
      if (stopMusic) { stopMusic(); stopMusic = null; }
      if (on && musicOn) stopMusic = sfx.loop(MUSIC, { tempo: 250, type: 'triangle', vol: .05 });
    }
    ctx.cleanup(() => music(false));
    paintMus();

    let S = null;          // current round
    let mode = 'title';    // title | how | count | play | end
    let T = 0, beltOff = 0, beltV = 30, ovenHeat = 0, liftPy = 0, binShake = 0;
    const parts = [], spills = [], tix = [];
    const anim = { batter: { t: 9 }, frost: { t: 9 }, deco: { t: 9 }, pan: { t: 9 } };
    let orderN = 100;

    /* ---------- round ---------- */
    function newRound(li) {
      const L = LEVELS[li];
      S = { li, L, cakes: [], next: null, nextDelay: .6, done: 0, oops: 0, score: 0, time: 0, ending: null, endT: 0, liftBusy: false, perfect: true, made: 0 };
      tix.length = 0; parts.length = 0; spills.length = 0;
      for (const k in panels) {
        const closed = L.closed.includes(k);
        panels[k].querySelector('.pc-closed').style.display = closed ? '' : 'none';
      }
      const lvb = $('.pc-lvb'); lvb.textContent = L.name.toUpperCase(); lvb.style.background = L.col;
      hud();
    }
    function hud() {
      if (!S) return;
      $('.pc-hc').textContent = S.done + '/' + S.L.goal;
      $('.pc-hs').textContent = S.score;
      const left = S.L.lives - S.oops;
      $('.pc-hearts').innerHTML = 'OOPS ' + '&#10006;'.repeat(S.oops).replace(/&#10006;/g, '<i>&#10006;</i>') + '&#9829;'.repeat(Math.max(0, left));
    }
    function makeOrder() {
      const L = S.L, n = S.made++;
      let layers = 1;
      if (L.maxLayers === 2 && n > 0) layers = Math.random() < .55 ? 2 : 1;
      if (L.maxLayers === 3) { const r = Math.random(); layers = n === 0 ? 2 : r < .4 ? 3 : r < .8 ? 2 : 1; }
      const ls = []; for (let i = 0; i < layers; i++) ls.push({ b: pick(Object.keys(BATTER)), f: pick(Object.keys(FROST)) });
      let nd = 0;
      if (L.decos) { const r = Math.random(); nd = L.decos === 2 ? (r < .3 ? 0 : r < .8 ? 1 : 2) : (r < .15 ? 0 : r < .55 ? 1 : r < .85 ? 2 : 3); }
      const pool = DECOS.slice(); const decos = [];
      while (decos.length < nd) decos.push(pool.splice(rnd(pool.length), 1)[0]);
      const o = { n: ++orderN, shape: pick(SHAPES), layers: ls, decos };
      o.pic = { shape: o.shape, layers: ls.map(l => ({ b: l.b, f: l.f, bk: 1, po: 1, fr: 2 })), decos: Object.fromEntries(decos.map(d => [d, 1])), splats: [] };
      o.picH = cakeHeight(o.pic);
      return o;
    }
    const active = () => S.cakes.filter(c => !c.judged).length;
    const cap = () => S.L.cap[S.done >= 3 ? 1 : 0];
    function clearAt(x, self, d) {
      d = d || 84;
      return !S.cakes.some(c => c !== self && ['belt', 'drop', 'down', 'boxed', 'trash'].includes(c.st) && Math.abs(c.x - x) < d);
    }

    /* ---------- input ---------- */
    stage.querySelectorAll('.pc-sb').forEach(b => {
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        b.classList.add('pc-dn'); setTimeout(() => b.classList.remove('pc-dn'), 140);
        const ok = tap(b.dataset.k, b.dataset.v);
        if (ok === false) { b.classList.add('pc-no'); setTimeout(() => b.classList.remove('pc-no'), 250); }
      });
    });
    musBtn.addEventListener('click', () => { musicOn = !musicOn; ctx.store.set('music', musicOn); paintMus(); sfx.click(); music(mode === 'play' || mode === 'count'); });
    $('.pc-menu').addEventListener('click', () => { sfx.click(); title(); });

    function cakeUnder(k) {
      const cx = ST[k].cx; let best = null, bd = ZONE + 1;
      for (const c of S.cakes) if ((c.st === 'belt' || c.st === 'drop') && !c.judged && Math.abs(c.x - cx) < bd) { best = c; bd = Math.abs(c.x - cx); }
      return best;
    }
    function err() { sfx.tone(150, .12, { type: 'square', vol: .08 }); }
    function floatText(x, y, txt, col) { parts.push({ k: 'txt', x, y, vx: 0, vy: -40, life: 1.3, max: 1.3, txt, col: col || '#ffff33', gr: 0 }); }
    function makeMess(c, col) {
      c.mess = true; c.wob = 1;
      const blobs = []; for (let i = 0; i < 6; i++) blobs.push([rnd(30) - 15, rnd(10) - 5, 3 + rnd(4)]);
      c.splats.push({ u: (Math.random() - .5) * .5, col, blobs });
      sfx.tone(260, .22, { type: 'sine', slide: 90, vol: .2 });
      floatText(c.x, BELT_Y - 70, 'MESSY!', '#ff6666');
    }

    function tap(k, v) {
      if (mode !== 'play' || !S || S.ending) return false;
      if (S.L.closed.includes(k)) return false;
      if (k === 'pan') {
        if (!S.next) { err(); floatText(ST.pan.cx, 200, 'WAIT!', '#ffffff'); return false; }
        if (!clearAt(SPAWN_X, null, 86) || S.cakes.some(c => c.st === 'over' || c.st === 'lift')) { err(); floatText(ST.pan.cx, 200, 'WAIT!', '#ffffff'); return false; }
        const c = { o: S.next, shape: v, x: SPAWN_X, dy: -54, vy: 0, sc: 1, st: 'drop', layers: [{}], decos: {}, splats: [], mess: false, wob: 0, judged: false, rot: 0 };
        S.cakes.push(c); S.next = null; S.nextDelay = S.L.cap[1] > 1 ? 1.4 : 1.0;
        sfx.tone(180, .07, { type: 'square', vol: .1 }); sfx.tone(320, .07, { type: 'square', vol: .08, delay: .05 });
        return true;
      }
      const c = cakeUnder(k);
      if (k === 'batter') {
        anim.batter = { t: 0, col: BATTER[v].wt, x: c ? c.x : ST.batter.cx, c };
        sfx.tone(520, .3, { type: 'sine', slide: 160, vol: .18 });
        if (!c) { spills.push({ x: ST.batter.cx, col: BATTER[v].wt, t: 0 }); return false; }
        const top = c.layers[c.layers.length - 1];
        if (!top.b) { top.b = v; top.bk = 0; top.po = 0; c.wob = .6; }
        else makeMess(c, BATTER[v].wt);
        return true;
      }
      if (k === 'frost') {
        anim.frost = { t: 0, col: FROST[v].t, c };
        sfx.tone(700, .2, { type: 'triangle', slide: 1100, vol: .1 });
        if (!c) { spills.push({ x: ST.frost.cx, col: FROST[v].t, t: 0 }); return false; }
        const top = c.layers[c.layers.length - 1];
        if (!top.b || top.bk < 1 || top.f) makeMess(c, FROST[v].t);
        else { top.f = v; top.fr = 0; c.wob = .4; }
        return true;
      }
      if (k === 'deco') {
        anim.deco = { t: 0, d: v, c };
        const cx = ST.deco.cx;
        const cols = v === 'sprinkles' ? SPR.map(p => p.c) : v === 'cherries' ? ['#e8102a'] : v === 'candles' ? ['#ffffff', '#ff3366'] : ['#ffee00'];
        for (let i = 0; i < (v === 'sprinkles' ? 22 : 8); i++) parts.push({ k: v === 'stars' ? 'star' : 'dot', x: cx + rnd(16) - 8, y: 200, vx: (Math.random() - .5) * 50, vy: 40 + rnd(60), gr: 600, life: .45, max: .45, col: pick(cols), r: v === 'sprinkles' ? 1.8 : 3 });
        if (v === 'sprinkles') sfx.sparkle(); else if (v === 'cherries') sfx.pop(); else if (v === 'candles') sfx.tone(880, .12, { type: 'sine', slide: 1300, vol: .12 }); else sfx.coin();
        if (!c) return false;
        if (!c.layers[0].b) { makeMess(c, cols[0]); return true; }
        if (!c.decos[v]) c.decos[v] = .001;
        c.wob = .3;
        return true;
      }
      if (k === 'lift') {
        if (!c || S.liftBusy) { err(); return false; }
        const top = c.layers[c.layers.length - 1];
        if (!top.b) { err(); floatText(ST.lift.cx, 190, 'EMPTY!', '#ffffff'); return false; }
        c.layers.push({}); c.st = 'lift'; c.lt = 0; c.lx0 = c.x; S.liftBusy = true;
        sfx.jump();
        return true;
      }
      return false;
    }

    /* ---------- judging ---------- */
    function check(c) {
      const o = c.o;
      if (c.mess) return [false, 'Too messy!'];
      if (c.shape !== o.shape) return [false, 'Wrong pan!'];
      const real = c.layers.filter(l => l.b);
      if (real.length !== c.layers.length && real.length === o.layers.length) return [false, 'Empty layer!'];
      if (real.length !== o.layers.length) return [false, real.length < o.layers.length ? 'Need ' + o.layers.length + ' layers!' : 'Too many layers!'];
      for (let i = 0; i < real.length; i++) {
        const a = real[i], b = o.layers[i];
        if (a.bk < 1) return [false, 'Not baked!'];
        if (a.b !== b.b) return [false, 'Wrong batter!'];
        if (!a.f) return [false, 'No frosting!'];
        if (a.f !== b.f) return [false, 'Wrong frosting!'];
      }
      const want = o.decos.slice().sort().join(), got = Object.keys(c.decos).sort().join();
      if (want !== got) return [false, 'Wrong toppings!'];
      return [true, ''];
    }
    function judge(c) {
      c.judged = true;
      const [ok, why] = check(c);
      tix.push({ o: c.o, x: clamp(c.x, 44, 676), ok, t: 0 });
      const counts = !S.ending;
      if (ok) {
        c.st = 'boxed'; c.bt = 0; c.boxH = Math.min(84, cakeHeight(c) + 4);
        const pts = 100 * c.o.layers.length + 50 * c.o.decos.length;
        if (counts) { S.done++; S.score += pts; }
        sfx.play('E5 G5 C6 E6:2', { tempo: 520, type: 'square', vol: .09 });
        floatText(c.x - 10, 180, '+' + pts, '#ffff33');
        const rec = ctx.store.get('cakes', {}); rec.total = (rec.total || 0) + 1; ctx.store.set('cakes', rec);
        ctx.award(STICKERS.first[0], STICKERS.first[1], STICKERS.first[2]);
        if (counts && S.done >= S.L.goal) { S.ending = 'win'; S.endT = 2.2; }
      } else {
        c.st = 'trash'; if (counts) { S.oops++; S.perfect = false; }
        sfx.tone(330, .4, { type: 'sine', slide: 100, vol: .26 });
        floatText(c.x - 20, 180, why, '#ff6666');
        if (counts && S.oops >= S.L.lives) { S.ending = 'over'; S.endT = 2.2; }
      }
      hud();
    }

    /* ---------- update ---------- */
    function update(dt) {
      T += dt;
      const playing = mode === 'play' && S;
      if (playing) {
        beltV = S.L.v0 + (S.L.v1 - S.L.v0) * clamp(S.done / S.L.goal, 0, 1);
        if (!S.ending) S.time += dt;
      } else if (mode !== 'end') beltV = 30;
      beltOff = (beltOff + beltV * dt) % 1000;
      if (S && (mode === 'play' || mode === 'end')) {
        if (playing && !S.ending) {
          S.nextDelay -= dt;
          if (!S.next && S.nextDelay <= 0 && active() < cap()) { S.next = makeOrder(); sfx.tone('A5', .06, { type: 'square', vol: .06 }); sfx.tone('D6', .08, { type: 'square', vol: .06, delay: .07 }); }
        }
        let inOven = false;
        for (let i = S.cakes.length - 1; i >= 0; i--) {
          const c = S.cakes[i];
          c.wob = Math.max(0, c.wob - dt * 2);
          for (const L of c.layers) {
            if (L.b && L.po < 1) L.po = Math.min(1, L.po + dt * 2.2);
            if (L.f && L.fr < 2) L.fr = Math.min(2, L.fr + dt * 1.8);
          }
          for (const d in c.decos) if (c.decos[d] < 1) c.decos[d] = Math.min(1, c.decos[d] + dt * 1.8);
          if (c.st === 'drop' || c.st === 'belt' || c.st === 'boxed' || c.st === 'trash') c.x += beltV * dt;
          if (c.st === 'drop') {
            c.vy += 1500 * dt; c.dy += c.vy * dt;
            if (c.dy >= 0) { c.dy = 0; if (c.vy > 200) { c.vy = -c.vy * .3; c.wob = 1; } else { c.vy = 0; c.st = 'belt'; } }
          }
          if (c.st === 'belt') {
            // oven
            const ox = ST.oven.cx;
            if (Math.abs(c.x - ox) < 58) inOven = true;
            const top = c.layers[c.layers.length - 1];
            if (top.b && top.bk < 1 && c.x > ox - 48) {
              const nb = clamp((c.x - (ox - 48)) / 70, 0, 1);
              if (nb > top.bk) top.bk = nb;
              if (top.bk >= 1) {
                for (let k = 0; k < 7; k++) parts.push({ k: 'steam', x: c.x + rnd(30) - 15, y: BELT_Y - 30, vx: (Math.random() - .5) * 20, vy: -30 - rnd(30), gr: 0, life: 1, max: 1, r: 6 + rnd(5) });
                for (let k = 0; k < 4; k++) parts.push({ k: 'steam', x: 325, y: 92, vx: 6 + rnd(10), vy: -40 - rnd(20), gr: 0, life: 1.2, max: 1.2, r: 6 + rnd(4) });
                sfx.tone('E6', .18, { type: 'sine', vol: .07 }); sfx.noise(.35, { filter: 'highpass', freq: 3000, vol: .05 });
              }
            }
            if (c.x >= BOX_X && !c.judged) judge(c);
          }
          if (c.st === 'lift') {
            c.lt = Math.min(1, c.lt + dt / .55);
            const e = ease(c.lt);
            c.x = c.lx0 + (ST.lift.cx - c.lx0) * Math.min(1, c.lt * 3);
            c.dy = -112 * e; c.sc = 1 - .45 * e; liftPy = c.dy;
            if (c.lt >= 1) { c.st = 'over'; S.liftBusy = false; sfx.whoosh(); }
          } else if (c.st === 'over') {
            c.x = Math.max(DROP_X, c.x - 420 * dt);
            if (c.x <= DROP_X && clearAt(DROP_X, c)) { c.st = 'down'; c.vy = 0; }
          } else if (c.st === 'down') {
            c.vy += 1100 * dt; c.dy += c.vy * dt; c.sc = .55 + .45 * clamp(1 + c.dy / 112, 0, 1);
            if (c.dy >= 0) { c.dy = 0; c.sc = 1; c.st = 'belt'; c.wob = 1; sfx.tone(200, .08, { type: 'square', vol: .1 }); }
          } else if (c.st === 'boxed') {
            c.bt += dt;
            if (c.x >= END_X) { c.st = 'chute'; c.vx = 0; sfx.whoosh(); }
          } else if (c.st === 'chute') {
            c.vx += 900 * dt; c.x += (beltV + c.vx) * dt; c.bt += dt;
            if (c.x > W + 70) S.cakes.splice(i, 1);
          } else if (c.st === 'trash') {
            if (c.x >= 690) { c.st = 'fall'; c.vy = -80; c.rot = 0; }
          } else if (c.st === 'fall') {
            c.vy += 1300 * dt; c.dy += c.vy * dt; c.x -= 6 * dt; c.rot += 2.4 * dt; c.sc = Math.max(.7, c.sc - dt);
            if (BELT_Y + c.dy > 362) {
              S.cakes.splice(i, 1); binShake = 1; sfx.splat();
              const cols = c.layers.filter(l => l.b).map(l => BATTER[l.b].bt).concat(c.layers.filter(l => l.f).map(l => FROST[l.f].t));
              if (!cols.length) cols.push('#cfd8e0');
              for (let k = 0; k < 16; k++) parts.push({ k: 'dot', x: 689 + rnd(20) - 10, y: 326, vx: (Math.random() - .5) * 160, vy: -120 - rnd(140), gr: 700, life: .8, max: .8, col: pick(cols), r: 2 + rnd(3) });
            }
          }
        }
        ovenHeat += ((inOven ? 1 : .25) - ovenHeat) * Math.min(1, dt * 3);
        ovenPanel.classList.toggle('pc-hot', inOven);
        if (!S.liftBusy) liftPy = Math.min(0, liftPy + 260 * dt);
        // panel "under me" highlights
        for (const k of ['batter', 'frost', 'deco', 'lift']) {
          const live = mode === 'play' && !S.L.closed.includes(k) && !!cakeUnder(k);
          if (panels[k]._live !== live) { panels[k]._live = live; panels[k].classList.toggle('pc-live', live); }
        }
        const pl = mode === 'play' && !!S.next && !S.ending;
        if (panels.pan._live !== pl) { panels.pan._live = pl; panels.pan.classList.toggle('pc-live', pl); }
        if (S.ending && mode === 'play') { S.endT -= dt; if (S.endT <= 0) finish(S.ending === 'win'); }
      }
      for (const k in anim) anim[k].t += dt;
      for (let i = spills.length - 1; i >= 0; i--) { const s = spills[i]; s.t += dt; s.x += beltV * dt; if (s.x > 710 || s.t > 8) spills.splice(i, 1); }
      for (let i = tix.length - 1; i >= 0; i--) { tix[i].t += dt; if (tix[i].t > 1.8) tix.splice(i, 1); }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]; p.life -= dt;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        p.vy += (p.gr || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      }
      binShake = Math.max(0, binShake - dt * 3);
      // idle chimney puffs
      if (Math.random() < dt * 1.2) parts.push({ k: 'steam', x: 324, y: 90, vx: 8, vy: -26, gr: 0, life: 1.4, max: 1.4, r: 5 });
    }

    /* ---------- draw ---------- */
    function drawBelt() {
      // belt body
      g.fillStyle = '#000'; g.fillRect(0, BELT_Y - 2, 708, 28);
      g.fillStyle = '#3a3a44'; g.fillRect(0, BELT_Y, 706, 22);
      g.fillStyle = '#5a5a66'; g.fillRect(0, BELT_Y, 706, 5);
      const o = beltOff % 16;
      g.fillStyle = '#22222a';
      for (let x = -16 + o; x < 706; x += 16) g.fillRect(x, BELT_Y + 5, 3, 17);
      g.fillStyle = '#8a8a99';
      for (let x = -16 + o; x < 706; x += 16) g.fillRect(x + 1, BELT_Y, 6, 3);
      // rollers
      const a = beltOff / 7;
      for (let x = 12; x < 706; x += 38) {
        g.fillStyle = '#ccc'; g.beginPath(); g.arc(x, BELT_Y + 14, 6, 0, 7); g.fill(); g.lineWidth = 1.5; g.strokeStyle = '#000'; g.stroke();
        g.beginPath(); g.moveTo(x - Math.cos(a) * 5, BELT_Y + 14 - Math.sin(a) * 5); g.lineTo(x + Math.cos(a) * 5, BELT_Y + 14 + Math.sin(a) * 5); g.stroke();
      }
      // hazard stripe
      g.save(); g.beginPath(); g.rect(0, BELT_Y + 22, 706, 6); g.clip();
      g.fillStyle = '#ffcc00'; g.fillRect(0, BELT_Y + 22, 706, 6);
      g.fillStyle = '#000'; for (let x = -12; x < 712; x += 12) { g.beginPath(); g.moveTo(x, BELT_Y + 28); g.lineTo(x + 6, BELT_Y + 22); g.lineTo(x + 10, BELT_Y + 22); g.lineTo(x + 4, BELT_Y + 28); g.fill(); }
      g.restore();
      // spills
      for (const s of spills) {
        g.globalAlpha = clamp(3 - s.t / 2, 0, 1) * clamp(s.t * 4, 0, 1);
        g.fillStyle = s.col; g.beginPath(); g.ellipse(s.x, BELT_Y + 3, 14, 4, 0, 0, 7); g.fill(); g.globalAlpha = 1;
      }
    }
    function drawBox(x, yb, h, bt) {
      const w = 72, drop = (1 - ease(bt / .3)) * 120;
      const yB = yb - drop, yT = yB - h;
      // side + top
      g.lineWidth = 2.5; g.strokeStyle = '#000';
      g.fillStyle = '#cc3399'; g.beginPath(); g.moveTo(x + w / 2, yT); g.lineTo(x + w / 2 + 9, yT - 8); g.lineTo(x + w / 2 + 9, yB - 8); g.lineTo(x + w / 2, yB); g.closePath(); g.fill(); g.stroke();
      const f = clamp((bt - .3) / .3, 0, 1);
      if (f < 1) { // back flap standing
        const fh = 20 * (1 - f);
        g.fillStyle = '#ff99dd'; g.beginPath(); g.moveTo(x - w / 2 + 9, yT - 8); g.lineTo(x + w / 2 + 9, yT - 8); g.lineTo(x + w / 2 + 9 - f * 4, yT - 8 - fh); g.lineTo(x - w / 2 + 9 - f * 4, yT - 8 - fh); g.closePath(); g.fill(); g.stroke();
      }
      g.fillStyle = '#ffbbee'; g.beginPath(); g.moveTo(x - w / 2, yT); g.lineTo(x - w / 2 + 9, yT - 8); g.lineTo(x + w / 2 + 9, yT - 8); g.lineTo(x + w / 2, yT); g.closePath(); g.fill(); g.stroke();
      // front
      g.fillStyle = '#ff66cc'; g.fillRect(x - w / 2, yT, w, h); g.strokeRect(x - w / 2, yT, w, h);
      g.fillStyle = '#ffffff'; for (let yy = yT + 8; yy < yB - 4; yy += 14) for (let xx = x - w / 2 + 8 + ((yy - yT) / 14 % 2) * 7; xx < x + w / 2 - 4; xx += 14) g.fillRect(xx, yy, 3, 3);
      if (f < 1) { // front flap swinging up
        const fh = 18 * (1 - f);
        g.fillStyle = '#ff88dd'; g.beginPath(); g.moveTo(x - w / 2, yT); g.lineTo(x + w / 2, yT); g.lineTo(x + w / 2 - 3, yT - fh); g.lineTo(x - w / 2 - 3, yT - fh); g.closePath(); g.fill(); g.stroke();
      }
      if (bt > .6) { // ribbon + bow + label
        g.fillStyle = '#ffee00'; g.fillRect(x - 4, yT, 8, h); g.strokeRect(x - 4, yT, 8, h);
        const k = ease((bt - .6) / .25);
        g.beginPath(); g.ellipse(x - 8 * k, yT - 6, 8 * k + .1, 5 * k + .1, -.4, 0, 7); g.fill(); g.stroke();
        g.beginPath(); g.ellipse(x + 8 * k, yT - 6, 8 * k + .1, 5 * k + .1, .4, 0, 7); g.fill(); g.stroke();
        g.fillStyle = '#ff3399'; g.beginPath(); g.arc(x, yT - 5, 3.5, 0, 7); g.fill(); g.stroke();
      }
    }
    function drawCakeObj(c) {
      const wob = c.wob > 0 ? Math.sin(T * 30) * c.wob * .06 : 0;
      const bob = c.st === 'belt' ? Math.sin(T * 14 + c.x * .2) * .4 : 0;
      const yb = BELT_Y + c.dy + bob;
      if (c.st === 'chute') { drawBox(c.x, yb, c.boxH, 9); return; }
      if (c.st === 'over' || c.st === 'down' || c.st === 'lift') {
        // basket/hook while riding the overhead track
        if (c.st !== 'down') {
          g.strokeStyle = '#000'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(c.x, 116); g.lineTo(c.x - 22, yb); g.moveTo(c.x, 116); g.lineTo(c.x + 22, yb); g.stroke();
          g.fillStyle = '#666'; g.beginPath(); g.arc(c.x, 114, 4, 0, 7); g.fill();
        }
      }
      g.save();
      g.translate(c.x, yb);
      if (c.st === 'fall') g.rotate(c.rot);
      g.scale(1 + wob, 1 - wob);
      drawCake(g, c, 0, 0, c.sc, T);
      g.restore();
      if (c.st === 'boxed') drawBox(c.x, yb, c.boxH, c.bt);
    }
    function drawTicket(o, x, kind, tk) {
      const w = 84, h = 64, y = 47;
      let x0 = Math.round(x - w / 2), yy = y, alpha = 1;
      if (tk) {
        if (tk.t > .8) { const k = (tk.t - .8); if (tk.ok) { yy -= k * 140; x0 += k * (tk.ok ? -60 : 0); } else { yy += k * k * 400; } alpha = clamp(1.6 - k * 1.6, 0, 1); }
      }
      g.globalAlpha = alpha;
      g.fillStyle = '#000'; g.fillRect(x0 + 3, yy + 3, w, h);
      g.fillStyle = kind === 'next' ? '#ffff99' : '#ffffff'; g.fillRect(x0, yy, w, h);
      g.lineWidth = 2; g.strokeStyle = '#000'; g.strokeRect(x0 + 1, yy + 1, w - 2, h - 2);
      g.fillStyle = kind === 'next' ? (Math.floor(T * 3) % 2 ? '#ff0000' : '#cc0066') : '#ff3399'; g.fillRect(x0 + 2, yy + 2, w - 4, 11);
      g.fillStyle = '#fff'; g.font = 'bold 9px Verdana, Arial'; g.textAlign = 'center';
      g.fillText(kind === 'next' ? 'NEW ORDER!' : 'ORDER #' + o.n, x0 + w / 2, yy + 11);
      const s = Math.min(.72, 48 / o.picH);
      g.save(); g.beginPath(); g.rect(x0 + 2, yy + 13, w - 4, h - 15); g.clip();
      drawCake(g, o.pic, x0 + w / 2 - (o.layers.length > 1 ? 8 : 0), yy + h - 6, s, T, { still: true });
      g.restore();
      if (o.layers.length > 1) {
        g.fillStyle = '#6633cc'; g.fillRect(x0 + w - 22, yy + 16, 19, 16); g.strokeRect(x0 + w - 22, yy + 16, 19, 16);
        g.fillStyle = '#fff'; g.font = 'bold 11px Verdana'; g.fillText('x' + o.layers.length, x0 + w - 12.5, yy + 28);
      }
      // clothespin
      g.fillStyle = "#cc8844"; g.fillRect(x0 + 2, yy - 5, 6, 10); g.strokeRect(x0 + 2, yy - 5, 6, 10); g.fillRect(x0 + w - 8, yy - 5, 6, 10); g.strokeRect(x0 + w - 8, yy - 5, 6, 10);
      if (tk) {
        const k = ease(tk.t / .25), r = 22 * (2 - k);
        g.lineWidth = 5; g.strokeStyle = tk.ok ? '#00aa00' : '#ee0000';
        g.beginPath(); g.arc(x0 + w / 2, yy + h / 2 + 4, r, 0, 7); g.stroke();
        g.font = (34 * (2 - k)) + "px 'Arial Black', Impact, sans-serif"; g.fillStyle = tk.ok ? '#00aa00' : '#ee0000';
        g.fillText(tk.ok ? '✔' : '✖', x0 + w / 2, yy + h / 2 + 4 + 12 * (2 - k));
      }
      g.globalAlpha = 1;
    }
    function draw() {
      g.setTransform(DPR, 0, 0, DPR, 0, 0);
      g.drawImage(BG, 0, 0, W, H);
      // oven interior
      const glow = ovenHeat * (.85 + Math.sin(T * 8) * .15);
      g.fillStyle = mix('#330d00', '#ff6a00', glow * .75); g.fillRect(248, 184, 88, 78);
      g.strokeStyle = mix('#661a00', '#ffee55', glow); g.lineWidth = 3;
      for (let i = 0; i < 3; i++) { g.beginPath(); for (let x = 252; x <= 332; x += 8) g.lineTo(x, 190 + i * 7 + ((x / 8) % 2 ? 3 : 0)); g.stroke(); }
      g.strokeStyle = '#000'; g.lineWidth = 2.5; g.strokeRect(248, 184, 88, 78);
      // oven dial needle
      const na = -2.2 + glow * 2.6;
      g.beginPath(); g.moveTo(266, 150); g.lineTo(266 + Math.cos(na) * 12, 150 + Math.sin(na) * 12); g.lineWidth = 3; g.strokeStyle = '#cc0000'; g.stroke();
      // lift platform
      const py = BELT_Y + liftPy;
      g.fillStyle = '#000'; g.fillRect(588, py - 4, 60, 8); g.fillStyle = '#33cc33'; g.fillRect(590, py - 3, 56, 5);
      drawBelt();
      // the bin (back)
      const bs = Math.sin(T * 40) * binShake * 3;
      // cakes, back to front
      if (S) {
        const list = S.cakes.slice().sort((a, b) => (a.st === 'over' || a.st === 'lift' ? 1 : 0) - (b.st === 'over' || b.st === 'lift' ? 1 : 0));
        for (const c of list) drawCakeObj(c);
      }
      // oven front: lintel + hot tint
      g.globalAlpha = .18 + glow * .12; g.fillStyle = '#ff7700'; g.fillRect(248, 184, 88, 78); g.globalAlpha = 1;
      g.fillStyle = '#000'; g.fillRect(244, 178, 96, 9); g.fillStyle = '#ffcc00'; g.fillRect(246, 179, 92, 6);
      g.fillStyle = '#000'; g.fillRect(238, 184, 10, 80); g.fillRect(336, 184, 10, 80);
      g.fillStyle = '#cc3322'; g.fillRect(240, 186, 6, 76); g.fillRect(338, 186, 6, 76);
      // batter pour stream
      const ab = anim.batter;
      if (ab.t < .55) {
        const tx = ab.c ? clamp(ab.c.x, ST.batter.cx - 40, ST.batter.cx + 40) : ST.batter.cx;
        const bottom = ab.c ? BELT_Y - 10 - 15 * (ab.c.layers.filter(l => l.b).length - 1) : BELT_Y + 2;
        const len = clamp(ab.t / .15, 0, 1), end = ab.t > .4 ? (ab.t - .4) / .15 : 0;
        const y0 = 198 + (bottom - 198) * end, y1 = 198 + (bottom - 198) * len;
        const wv = 6 + Math.sin(T * 40) * 1.5;
        g.fillStyle = '#2b160a'; g.fillRect(174 + (tx - 174) * .5 - wv / 2 - 1.5, y0, wv + 3, y1 - y0);
        g.fillStyle = ab.col; g.fillRect(174 + (tx - 174) * .5 - wv / 2, y0, wv, y1 - y0);
      }
      // frosting nozzle squirt
      const af = anim.frost;
      if (af.t < .5) {
        g.strokeStyle = af.col; g.lineWidth = 5; g.lineCap = 'round';
        g.beginPath(); g.moveTo(410, 202); for (let k = 1; k <= 8; k++) g.lineTo(410 + Math.sin(k * 1.6 + T * 30) * 5, 202 + k * 3 * clamp(af.t * 6, 0, 1)); g.stroke();
      }
      // chute flaps over the right edge
      g.fillStyle = '#000'; g.fillRect(706, 190, 14, 74);
      for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#ff3399' : '#ffcc00'; g.fillRect(708, 196 + i * 13, 10, 12); }
      // trash bin
      g.save(); g.translate(bs, 0);
      g.fillStyle = '#000'; g.fillRect(663, 321, 54, 76);
      g.fillStyle = '#4caf50'; g.fillRect(660, 318, 52, 76); g.lineWidth = 2.5; g.strokeStyle = '#000'; g.strokeRect(660, 318, 52, 76);
      g.fillStyle = '#2e7d32'; for (let x = 668; x < 708; x += 10) g.fillRect(x, 326, 4, 62);
      g.fillStyle = '#66dd66'; g.fillRect(656, 312, 60, 9); g.strokeRect(656, 312, 60, 9);
      g.fillStyle = '#fff'; g.font = 'bold 10px Verdana'; g.textAlign = 'center'; g.fillText('OOPS', 686, 360);
      g.restore();
      // particles
      for (const p of parts) {
        const a = clamp(p.life / p.max, 0, 1);
        if (p.k === 'steam') { g.globalAlpha = a * .8; g.fillStyle = '#ffffff'; g.beginPath(); g.arc(p.x, p.y, p.r * (1.8 - a), 0, 7); g.fill(); g.globalAlpha = 1; }
        else if (p.k === 'dot') { g.fillStyle = p.col; g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2); }
        else if (p.k === 'star') { star(g, p.x, p.y, 4); g.fillStyle = p.col; g.fill(); }
        else if (p.k === 'txt') {
          g.globalAlpha = clamp(a * 2, 0, 1);
          g.font = "20px 'Luckiest Guy', 'Arial Black', Impact, sans-serif"; g.textAlign = 'center'; g.lineJoin = 'round';
          g.lineWidth = 5; g.strokeStyle = '#000'; g.strokeText(p.txt, clamp(p.x, 50, 670), p.y);
          g.fillStyle = p.col; g.fillText(p.txt, clamp(p.x, 50, 670), p.y); g.globalAlpha = 1;
        }
      }
      // station lamps
      if (S && mode === 'play') {
        const lamps = { batter: [214, 166], frost: [452, 128], deco: [566, 126], lift: [638, 104] };
        for (const k in lamps) {
          if (S.L.closed.includes(k)) continue;
          const on = !!cakeUnder(k);
          g.fillStyle = on ? (Math.floor(T * 6) % 2 ? '#33ff33' : '#ccffcc') : '#225522';
          g.beginPath(); g.arc(lamps[k][0], lamps[k][1], 5, 0, 7); g.fill(); g.lineWidth = 2; g.strokeStyle = '#000'; g.stroke();
        }
      }
      // tickets on the rail
      if (S) {
        for (const c of S.cakes) if (!c.judged) drawTicket(c.o, clamp(c.x, 44, 676), 'live');
        if (S.next) drawTicket(S.next, ST.pan.cx, 'next');
        for (const tk of tix) drawTicket(tk.o, tk.x, 'live', tk);
      }
    }

    let dbgSpeed = 1;
    ctx.raf((dt) => { for (let i = 0; i < dbgSpeed; i++) update(dt); draw(); });

    /* ---------- screens ---------- */
    function showOv(html) { ov.innerHTML = html; ov.classList.remove('pc-hide'); }
    function hideOv() { ov.classList.add('pc-hide'); ov.innerHTML = ''; }
    function title() {
      mode = 'title'; music(false); S = null; msg.textContent = '';
      for (const k in panels) { panels[k].classList.remove('pc-live'); panels[k]._live = false; panels[k].querySelector('.pc-closed').style.display = 'none'; }
      const rec = ctx.store.get('cakes', {});
      showOv(`<div class="pc-card">
        ${pipSVG('#ff66cc', 74).replace('class="pc-pip"', 'class="pc-pip pc-pipl pc-bob"')}
        ${pipSVG('#33ccff', 74).replace('class="pc-pip"', 'class="pc-pip pc-pipr pc-bob"')}
        <div class="pc-logo"><span class="l1">Sugarplum</span><span class="l2">CAKE WORKS</span></div>
        <div class="pc-tsub">The Pips are hungry! Bake every cake just like the order ticket!</div>
        <div class="pc-lvls">${LEVELS.map((L, i) => { const r = rec[L.id] || {}; return `<button class="pc-bev pc-lv lv${i}" data-lv="${i}">${r.wins ? '★ ' : ''}${L.name.toUpperCase()}<small>${i === 0 ? '1 layer &bull; slow' : i === 1 ? '2 layers &bull; toppings' : '3 layers &bull; FAST!'}</small><small>Best: ${r.best || 0}</small></button>`; }).join('')}</div>
        <div class="pc-trow"><button class="pc-bev pc-howb">? HOW TO PLAY</button></div>
        <div class="pc-copy">&copy; 2003 Pipsqueak Plaza &bull; Sugarplum Cake Works v1.0</div>
      </div>`);
      ov.querySelectorAll('.pc-lv').forEach(b => b.addEventListener('click', () => { sfx.pop(); start(+b.dataset.lv); }));
      ov.querySelector('.pc-howb').addEventListener('click', () => { sfx.click(); how(); });
    }
    function how() {
      mode = 'how';
      showOv(`<div class="pc-card pc-how"><h2>How to Play</h2><ol>
        <li>A new <em>order ticket</em> shows the cake a Pip wants.</li>
        <li>Tap a <em>PAN</em> shape to drop a pan on the belt.</li>
        <li>When the pan is <em>under a machine</em> (its light blinks), tap the <em>BATTER</em> color.</li>
        <li>The <em>OVEN</em> bakes it all by itself. Then add <em>FROSTING</em> and <em>TOPPINGS</em>.</li>
        <li>2 or 3 layers? Tap <em>+LAYER</em> at the <em>LIFT</em> to send the cake around again!</li>
        <li>The box machine checks it. Right cakes go to the Pips. Wrong ones go <em>SPLAT!</em></li>
        </ol><div class="pc-trow"><button class="pc-bev pc-back">&#9664; BACK</button></div>
        <div class="pc-copy">&copy; 2003 Pipsqueak Plaza</div></div>`);
      ov.querySelector('.pc-back').addEventListener('click', () => { sfx.click(); title(); });
    }
    function start(li) {
      hideOv(); newRound(li); mode = 'count'; music(true);
      const say = (t) => { msg.textContent = t; msg.classList.remove('pc-pop'); void msg.offsetWidth; msg.classList.add('pc-pop'); };
      say('READY?'); sfx.tone('C5', .15, { type: 'square', vol: .1 });
      ctx.timeout(() => { if (mode !== 'count') return; say('BAKE!'); sfx.tone('C6', .25, { type: 'square', vol: .1 }); mode = 'play'; }, 1100);
      ctx.timeout(() => { if (msg.textContent === 'BAKE!') msg.textContent = ''; }, 1900);
    }
    function finish(won) {
      mode = 'end'; music(false);
      const L = S.L, rec = ctx.store.get('cakes', {}), r = rec[L.id] || { wins: 0, best: 0, fast: 0 };
      const newBest = S.score > (r.best || 0);
      r.best = Math.max(r.best || 0, S.score);
      if (won) { r.wins = (r.wins || 0) + 1; if (!r.fast || S.time < r.fast) { r.fast = Math.round(S.time); } }
      rec[L.id] = r; ctx.store.set('cakes', rec); paintBest();
      if (won) { const s = STICKERS[L.id]; ctx.award(s[0], s[1], s[2]); sfx.win(); ctx.confetti(60); }
      else sfx.lose();
      const tm = Math.floor(S.time / 60) + ':' + String(Math.floor(S.time % 60)).padStart(2, '0');
      showOv(`<div class="pc-card pc-res">
        ${pipSVG(won ? '#ff66cc' : '#99aacc', 74, { sad: !won }).replace('class="pc-pip"', 'class="pc-pip pc-pipl' + (won ? ' pc-bob' : '') + '"')}
        ${pipSVG(won ? '#ffcc33' : '#aa99cc', 74, { sad: !won }).replace('class="pc-pip"', 'class="pc-pip pc-pipr' + (won ? ' pc-bob' : '') + '"')}
        <h2>${won ? (S.perfect ? 'PERFECT SHIFT!' : 'ORDERS UP!') : 'KITCHEN CLOSED!'}</h2>
        <div style="font:bold 14px 'Comic Neue','Comic Sans MS',sans-serif;color:#660066">${won ? `You beat <b>${L.name}</b>! The Pips are full and happy!` : 'Too many oopsies! The Pips are still hungry...'}</div>
        <div class="pc-stats">Cakes delivered: <b>${S.done}</b><br>Oopsies: <b>${S.oops}</b><br>Time: <b>${tm}</b><br>Score: <b>${S.score}</b> ${newBest && S.score ? '<span class="pc-newbest">NEW BEST!</span>' : ''}</div>
        <div class="pc-trow"><button class="pc-bev pc-again">&#8635; PLAY AGAIN</button>${won && S.li < 2 ? '<button class="pc-bev pc-next">NEXT LEVEL &#9654;</button>' : ''}<button class="pc-bev pc-tomenu">MENU</button></div>
        <div class="pc-copy">&copy; 2003 Pipsqueak Plaza</div></div>`);
      const li = S.li;
      ov.querySelector('.pc-again').addEventListener('click', () => { sfx.pop(); start(li); });
      const nx = ov.querySelector('.pc-next'); if (nx) nx.addEventListener('click', () => { sfx.pop(); start(li + 1); });
      ov.querySelector('.pc-tomenu').addEventListener('click', () => { sfx.click(); title(); });
    }

    title();
    // small debug/test hook
    window.PipCakes._dbg = { get S() { return S; }, get mode() { return mode; }, tap, start, title, finish: (w) => finish(w), ST, set speed(v) { dbgSpeed = v; } };
  }
})();
