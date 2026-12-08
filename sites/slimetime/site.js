/* SlimeTime.com — a loud orange-and-green kids' TV network homage. KIDS RULE! */
(function () {
  const W = 640, H = 400;
  const SLIME = '#7ee81f';
  const EMOJI = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  const TAU = Math.PI * 2;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function rng(seed) { let a = (seed >>> 0) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function dayIndex(n) { const d = new Date(); return (d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % n; }
  function squish(ctx, p = 1) { ctx.sfx.tone(260 * p, 0.14, { type: 'sine', slide: 70 * p, vol: 0.22 }); ctx.sfx.noise(0.08, { freq: 700, sweep: 200, vol: 0.1 }); }

  /* ---------- shapes ---------- */
  function splatPts(R, r, n = 10, spiky = 1, sx = 1) {
    const pts = [];
    for (let i = 0; i < n * 2; i++) {
      const a = i / (n * 2) * TAU;
      const rr = i % 2 ? r * (0.68 + R() * 0.12) : r * (0.92 + R() * 0.18 + (R() < 0.3 ? R() * 0.5 * spiky : 0));
      pts.push([Math.cos(a) * rr * sx, Math.sin(a) * rr]);
    }
    return pts;
  }
  function smoothD(pts) {
    const n = pts.length, m = i => { const a = pts[i % n], b = pts[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    const s = m(0); let d = `M${s[0].toFixed(1)} ${s[1].toFixed(1)}`;
    for (let i = 1; i <= n; i++) { const p = pts[i % n], q = m(i); d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${q[0].toFixed(1)} ${q[1].toFixed(1)}`; }
    return d + 'Z';
  }
  function smoothCv(g, pts) {
    const n = pts.length, mx = i => (pts[i % n][0] + pts[(i + 1) % n][0]) / 2, my = i => (pts[i % n][1] + pts[(i + 1) % n][1]) / 2;
    g.moveTo(mx(0), my(0));
    for (let i = 1; i <= n; i++) g.quadraticCurveTo(pts[i % n][0], pts[i % n][1], mx(i), my(i));
    g.closePath();
  }
  function drawSplat(g, x, y, r, color, R = Math.random, hi = true) {
    const pts = splatPts(R, r, 7 + Math.floor(R() * 4), 1).map(p => [p[0] + x, p[1] + y]);
    g.fillStyle = color; g.beginPath(); smoothCv(g, pts); g.fill();
    const k = 3 + Math.floor(R() * 4);
    for (let i = 0; i < k; i++) { const a = R() * TAU, d = r * (1.15 + R() * 0.7), s = r * (0.07 + R() * 0.13); g.beginPath(); g.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, s, 0, TAU); g.fill(); }
    if (hi) { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x - r * .3, y - r * .32, r * .26, r * .14, -0.5, 0, TAU); g.fill(); }
  }
  function splatSVG(seed, r, fill, stroke, sx = 1, extra = '') {
    const R = rng(seed);
    const pts = splatPts(R, r, 9, 1, sx);
    let drops = '';
    for (let i = 0; i < 4; i++) { const a = R() * TAU, d = r * (1.2 + R() * 0.3); drops += `<circle cx="${(Math.cos(a) * d * sx).toFixed(1)}" cy="${(Math.sin(a) * d).toFixed(1)}" r="${(r * (0.06 + R() * 0.07)).toFixed(1)}"/>`; }
    return `<g fill="${fill}" stroke="${stroke}" stroke-width="3" ${extra}><path d="${smoothD(pts)}"/>${drops}</g>`;
  }
  function txt(g, s, x, y, size, fill, o = {}) {
    g.font = `${o.w || ''} ${size}px ${o.font || "'Luckiest Guy', Impact, sans-serif"}`;
    g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const lw = o.lw != null ? o.lw : Math.max(3, size / 5);
    if (lw > 0) { g.lineWidth = lw; g.strokeStyle = o.stroke || '#000'; g.strokeText(s, x, y); }
    g.fillStyle = fill; g.fillText(s, x, y);
  }
  function emo(g, e, x, y, size) { g.font = `${size}px ${EMOJI}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#000'; g.fillText(e, x, y); }
  /* 2003-Flash HUD panel: flat fill, white keyline, hard black outline + offset shadow */
  function hud(g, x, y, w, h, fill = '#330099') {
    g.fillStyle = '#000'; g.fillRect(x + 3, y + 3, w, h);
    g.fillStyle = fill; g.fillRect(x, y, w, h);
    g.fillStyle = 'rgba(255,255,255,.22)'; g.fillRect(x, y, w, h / 2);
    g.lineWidth = 2; g.strokeStyle = '#fff'; g.strokeRect(x + 2, y + 2, w - 4, h - 4);
    g.strokeStyle = '#000'; g.strokeRect(x, y, w, h);
  }
  function rrect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  /* ---------- canvas goo particles ---------- */
  function Goo(w, h) {
    const decal = document.createElement('canvas'); decal.width = w; decal.height = h;
    const dg = decal.getContext('2d');
    const parts = [];
    return {
      parts, decal, dg,
      burst(x, y, o = {}) {
        const n = o.n || 20, sp = o.speed || 260, cols = o.colors || [o.color || SLIME];
        for (let i = 0; i < n; i++) {
          const a = o.dir != null ? o.dir + rnd(-(o.spread || 0.6), o.spread || 0.6) : rnd(0, TAU);
          const v = sp * rnd(0.3, 1);
          parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), r: rnd(o.min || 3, o.max || 9), c: pick(cols), life: o.life || 2.2, floor: o.floor != null ? o.floor + rnd(-4, 4) : h + 40, stick: o.stick !== false, grav: o.grav != null ? o.grav : 900 });
        }
      },
      stamp(x, y, r, c) { drawSplat(dg, x, y, r, c); },
      clear() { dg.clearRect(0, 0, w, h); parts.length = 0; },
      update(dt) {
        for (let i = parts.length - 1; i >= 0; i--) {
          const p = parts[i];
          p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
          if (p.vy > 0 && p.y >= p.floor) { if (p.stick) drawSplat(dg, p.x, p.floor, p.r * 1.25, p.c, Math.random, false); parts.splice(i, 1); }
          else if (p.life <= 0 || p.x < -40 || p.x > w + 40 || p.y > h + 60) parts.splice(i, 1);
        }
      },
      draw(g, decals = true) {
        if (decals) g.drawImage(decal, 0, 0);
        for (const p of parts) {
          const s = Math.hypot(p.vx, p.vy), a = Math.atan2(p.vy, p.vx);
          g.save(); g.translate(p.x, p.y); g.rotate(a);
          g.fillStyle = p.c; g.beginPath(); g.ellipse(0, 0, p.r * (1 + Math.min(s / 450, 1.3)), p.r, 0, 0, TAU); g.fill();
          g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.arc(p.r * .2, -p.r * .35, p.r * .28, 0, TAU); g.fill();
          g.restore();
        }
      }
    };
  }
  function Floats() {
    const a = [];
    return {
      add(x, y, t, col = '#fff', size = 26) { a.push({ x, y, t, col, size, k: 0 }); },
      draw(g, dt) {
        for (let i = a.length - 1; i >= 0; i--) {
          const f = a[i]; f.k += dt; if (f.k > 1.1) { a.splice(i, 1); continue; }
          const s = f.k < .12 ? 0.4 + f.k / .12 * 0.8 : f.k < .22 ? 1.2 - (f.k - .12) * 2 : 1;
          g.save(); g.globalAlpha = 1 - Math.max(0, (f.k - .7) / .4); g.translate(f.x, f.y - f.k * 40); g.scale(s, s);
          txt(g, f.t, 0, 0, f.size, f.col); g.restore();
        }
      }
    };
  }

  /* ---------- characters (SVG) ---------- */
  const MR_GOOP = `<svg viewBox="0 0 100 112" class="st-mrgoop">
    <path d="M14 112 Q16 86 50 84 Q84 86 86 112 Z" fill="#7d2fd0" stroke="#222" stroke-width="3"/>
    <path d="M50 86 L42 112 L58 112 Z" fill="#fff"/>
    <circle cx="50" cy="52" r="31" fill="#ffd2a6" stroke="#222" stroke-width="3"/>
    <path d="M17 52 Q10 14 50 12 Q92 12 84 52 Q80 40 76 56 Q72 34 63 46 Q58 28 49 46 Q40 30 34 48 Q28 36 23 58 Z" fill="#7ee81f" stroke="#2e7a06" stroke-width="3"/>
    <path d="M23 58 Q21 70 25 72 Q29 70 26 58 Z M76 56 Q78 68 74 70 Q71 66 74 56Z" fill="#7ee81f" stroke="#2e7a06" stroke-width="2"/>
    <ellipse cx="38" cy="54" rx="8" ry="9" fill="#fff" stroke="#222" stroke-width="2"/><ellipse cx="62" cy="54" rx="8" ry="9" fill="#fff" stroke="#222" stroke-width="2"/>
    <circle cx="40" cy="56" r="3.5" fill="#222"/><circle cx="60" cy="56" r="3.5" fill="#222"/>
    <path d="M32 66 Q50 92 68 66 Z" fill="#8a1530" stroke="#222" stroke-width="3"/><path d="M36 67 H64 L62 72 H38Z" fill="#fff"/>
    <path d="M50 88 L34 80 L34 98 Z M50 88 L66 80 L66 98 Z" fill="#ff7a00" stroke="#222" stroke-width="2.5"/><circle cx="50" cy="89" r="4" fill="#ff7a00" stroke="#222" stroke-width="2.5"/>
  </svg>`;
  const SOCKWORTH = `<svg viewBox="0 0 100 112" class="st-sock">
    <defs><pattern id="stSockStripe" width="100" height="16" patternUnits="userSpaceOnUse"><rect width="100" height="8" fill="#fff"/><rect y="8" width="100" height="8" fill="#ff5f5f"/></pattern></defs>
    <path d="M26 112 L28 46 Q28 10 60 10 Q92 12 92 40 Q92 56 78 58 L60 60 L60 112 Z" fill="url(#stSockStripe)" stroke="#222" stroke-width="3"/>
    <path d="M60 60 L78 58 Q90 56 92 44 Q80 70 60 66 Z" fill="#8a1530" stroke="#222" stroke-width="2.5"/>
    <circle cx="52" cy="30" r="10" fill="#fff" stroke="#222" stroke-width="2.5"/><circle class="st-pupil" cx="55" cy="32" r="4.5" fill="#111"/>
    <circle cx="74" cy="26" r="8" fill="#fff" stroke="#222" stroke-width="2.5"/><circle class="st-pupil" cx="76" cy="28" r="3.5" fill="#111"/>
    <path d="M30 40 Q36 34 40 42" stroke="#222" stroke-width="2" fill="none"/>
  </svg>`;
  const BLIMP = `<svg viewBox="0 0 130 116" class="st-blimp">
    <path d="M44 92 h42 l8 18 h-58 z" fill="#ffcc33" stroke="#7a4a00" stroke-width="3"/>
    <rect x="58" y="62" width="14" height="32" fill="#ffd94d" stroke="#7a4a00" stroke-width="3"/>
    <path d="M14 34 L2 18 L18 26 Z M14 46 L2 62 L18 54 Z" fill="#ff7a00" stroke="#7a3300" stroke-width="3"/>
    <ellipse cx="66" cy="40" rx="54" ry="27" fill="#ff7a00" stroke="#7a3300" stroke-width="3.5"/>
    <path d="M50 24 Q70 18 92 24" stroke="#ffcc99" stroke-width="5" fill="none"/>
    <rect x="56" y="64" width="20" height="9" rx="3" fill="#7ee81f" stroke="#7a3300" stroke-width="2"/>
    <text x="66" y="47" font-family="Luckiest Guy, Impact" font-size="17" text-anchor="middle" fill="#fff" stroke="#7a3300" stroke-width="1">KIDS' PICK</text>
    <path d="M30 106 h70" stroke="#7a4a00" stroke-width="3"/>
  </svg>`;
  /* orange splat logo: the splat shape changes on every page load, like the real thing did */
  const LOGO_SHAPES = [[42, 2.2, 40], [7, 2.0, 42], [131, 2.3, 38], [77, 2.1, 41], [555, 2.25, 39]];
  function logo() {
    const [seed, sx, r] = pick(LOGO_SHAPES);
    return `<svg viewBox="-112 -48 224 96" class="st-logo-svg">
    ${splatSVG(seed, r, '#ff6600', '#000', sx)}
    <text x="-4" y="-2" text-anchor="middle" font-family="Luckiest Guy, Impact" font-size="31" fill="#fff" stroke="#000" stroke-width="6" paint-order="stroke" transform="rotate(-5)">SLIME</text>
    <text x="8" y="27" text-anchor="middle" font-family="Luckiest Guy, Impact" font-size="31" fill="#fff" stroke="#000" stroke-width="6" paint-order="stroke" transform="rotate(-5)">TIME</text>
  </svg>`;
  }

  /* ---------- clip-art icons (flat fills, thick black outlines) ---------- */
  const K = 'stroke="#000" stroke-width="2" stroke-linejoin="round"';
  const ICONS = {
    home: `<path d="M2 12 L12 3 L22 12" fill="none" stroke="#000" stroke-width="4"/><path d="M5 11 L12 5 L19 11 V22 H5 Z" fill="#ffff00" ${K}/><rect x="10" y="15" width="5" height="7" fill="#ff3300" ${K}/><path d="M2 12 L12 3 L22 12" fill="none" stroke="#ff0000" stroke-width="2"/>`,
    games: `<rect x="2" y="15" width="20" height="7" fill="#9999ff" ${K}/><path d="M11 16 L11 7" stroke="#000" stroke-width="4"/><path d="M11 16 L11 7" stroke="#666" stroke-width="2"/><circle cx="11" cy="6" r="4" fill="#ff0000" ${K}/><circle cx="18" cy="18" r="2" fill="#ffff00" stroke="#000"/>`,
    gaklab: `<path d="M9 2 H15 V9 L21 20 Q22 22 20 22 H4 Q2 22 3 20 L9 9 Z" fill="#ffffff" ${K}/><path d="M6.5 14 H17.5 L20.5 20.5 H3.5 Z" fill="#66ff00"/><path d="M9 2 H15 V9 L21 20 Q22 22 20 22 H4 Q2 22 3 20 L9 9 Z" fill="none" ${K}/><circle cx="10" cy="18" r="1.5" fill="#fff"/><path d="M8 2 H16" stroke="#000" stroke-width="3"/>`,
    collection: `<rect x="4" y="7" width="16" height="15" rx="2" fill="#ccffff" ${K}/><path d="M5 13 Q12 10 19 13 V21 H5 Z" fill="#66ff00"/><rect x="4" y="7" width="16" height="15" rx="2" fill="none" ${K}/><rect x="3" y="2" width="18" height="5" fill="#ff6600" ${K}/>`,
    awards: `<path d="M6 3 H18 V9 Q18 15 12 15 Q6 15 6 9 Z" fill="#ffcc00" ${K}/><path d="M6 5 H2 Q2 11 7 11 M18 5 H22 Q22 11 17 11" fill="none" stroke="#000" stroke-width="2"/><rect x="10" y="15" width="4" height="4" fill="#ffcc00" ${K}/><rect x="6" y="19" width="12" height="3" fill="#996600" ${K}/><path d="M9 6 V10" stroke="#fff" stroke-width="2"/>`,
    getslimed: `<path d="M3 5 H21 L18 22 H6 Z" fill="#cccccc" ${K}/><ellipse cx="12" cy="5" rx="9" ry="2.5" fill="#66ff00" ${K}/><path d="M7 5 Q7 13 9 13 Q10 9 10 6" fill="#66ff00" stroke="#000" stroke-width="1.5"/><path d="M5 9 H19" stroke="#888" stroke-width="2"/>`,
    shows: `<rect x="2" y="6" width="20" height="14" rx="2" fill="#666" ${K}/><rect x="4.5" y="8.5" width="12" height="9" fill="#33ccff" stroke="#000"/><path d="M8 6 L5 1 M14 6 L17 1" stroke="#000" stroke-width="2"/><circle cx="19" cy="11" r="1.5" fill="#ff0"/><circle cx="19" cy="16" r="1.5" fill="#f00"/><rect x="5" y="20" width="3" height="3" fill="#000"/><rect x="16" y="20" width="3" height="3" fill="#000"/>`,
    slime: `<path d="M3 10 Q3 3 12 3 Q21 3 21 10 L21 15 Q19 18 18 15 Q17 21 15 21 Q13 21 13 16 Q11 19 9 16 Q8 22 6 20 Q5 17 5 15 Q3 17 3 14 Z" fill="#66ff00" ${K}/><circle cx="9" cy="9" r="2" fill="#fff" stroke="#000"/><circle cx="15" cy="9" r="2" fill="#fff" stroke="#000"/><circle cx="9.5" cy="9.5" r=".9"/><circle cx="15.5" cy="9.5" r=".9"/>`,
    board: `<path d="M2 3 H18 V13 H9 L5 17 V13 H2 Z" fill="#ffffff" ${K}/><path d="M10 8 H22 V18 H19 V22 L15 18 H10 Z" fill="#ffff00" ${K}/><path d="M5 7 H15 M5 10 H11" stroke="#000" stroke-width="1.5"/>`,
    shop: `<path d="M4 8 H20 L19 22 H5 Z" fill="#ff3399" ${K}/><path d="M8 10 V6 Q8 2 12 2 Q16 2 16 6 V10" fill="none" stroke="#000" stroke-width="2"/><path d="M9 14 Q12 20 15 14" fill="#66ff00" stroke="#000" stroke-width="1.5"/>`,
    star: `<path d="M12 1 L15 9 L23 9 L17 14 L19 22 L12 17 L5 22 L7 14 L1 9 L9 9 Z" fill="#ffff00" ${K}/>`
  };
  const ico = (k, s = 18, cls = 'st-ico') => `<svg class="${cls}" viewBox="0 0 24 24" width="${s}" height="${s}">${ICONS[k]}</svg>`;
  /* bigger game box-art for the cards (48x48) */
  const GART = {
    principal: `<rect width="48" height="48" fill="#3399ff"/><rect y="38" width="48" height="10" fill="#33cc00"/><rect x="6" y="18" width="36" height="22" fill="#cc3300" stroke="#000" stroke-width="2"/><rect x="12" y="24" width="10" height="10" fill="#ffff99" stroke="#000" stroke-width="2"/><rect x="26" y="24" width="10" height="10" fill="#ffff99" stroke="#000" stroke-width="2"/><path d="M17 4 H33 L31 16 H19 Z" fill="#cccccc" stroke="#000" stroke-width="2" transform="rotate(-25 25 10)"/><path d="M14 13 Q13 22 17 27 Q18 22 21 20 Q20 15 22 12 Z" fill="#66ff00" stroke="#000" stroke-width="1.5"/>`,
    burger: `<rect width="48" height="48" fill="#ff66cc"/><path d="M8 22 Q8 8 24 8 Q40 8 40 22 Z" fill="#ff9933" stroke="#000" stroke-width="2"/><rect x="6" y="22" width="36" height="5" fill="#66ff00" stroke="#000" stroke-width="2"/><path d="M6 27 H42 L38 33 L33 28 L27 33 L21 28 L15 33 L10 28 Z" fill="#ffff00" stroke="#000" stroke-width="2"/><rect x="7" y="31" width="34" height="6" rx="2" fill="#663300" stroke="#000" stroke-width="2"/><path d="M8 37 H40 Q40 43 34 43 H14 Q8 43 8 37 Z" fill="#ff9933" stroke="#000" stroke-width="2"/><circle cx="17" cy="14" r="1.5" fill="#fff"/><circle cx="27" cy="12" r="1.5" fill="#fff"/>`,
    goop: `<rect width="48" height="48" fill="#6633cc"/><g fill="#ccccff"><circle cx="8" cy="10" r="2.5"/><circle cx="24" cy="10" r="2.5"/><circle cx="40" cy="10" r="2.5"/><circle cx="16" cy="20" r="2.5"/><circle cx="32" cy="20" r="2.5"/></g><rect y="38" width="16" height="10" fill="#ffcc00" stroke="#000"/><rect x="16" y="38" width="16" height="10" fill="#33ccff" stroke="#000"/><rect x="32" y="38" width="16" height="10" fill="#ffcc00" stroke="#000"/><path d="M14 30 Q14 21 24 21 Q34 21 34 30 Q34 37 24 37 Q14 37 14 30 Z" fill="#66ff00" stroke="#000" stroke-width="2"/><circle cx="21" cy="28" r="2" fill="#000"/><circle cx="28" cy="28" r="2" fill="#000"/><circle cx="19" cy="24" r="1.5" fill="#fff"/>`,
    pie: `<rect width="48" height="48" fill="#3366ff"/><path d="M0 0 H48 V8 Q42 14 36 8 Q30 14 24 8 Q18 14 12 8 Q6 14 0 8 Z" fill="#ff0000"/><circle cx="24" cy="26" r="14" fill="#ffcc99" stroke="#000" stroke-width="2"/><circle cx="20" cy="24" r="2" fill="#000"/><circle cx="29" cy="24" r="2" fill="#000"/><path d="M8 16 Q18 10 24 20 Q30 30 22 34 Q12 34 8 26 Z" fill="#ffffcc" stroke="#000" stroke-width="2"/><circle cx="15" cy="18" r="2" fill="#ff0000" stroke="#000"/><rect x="21" y="40" width="6" height="8" fill="#996633" stroke="#000"/>`
  };
  const gart = (id, s = 48) => `<svg class="st-gsvg" viewBox="0 0 48 48" width="${s}" height="${s}">${GART[id]}</svg>`;

  /* ---------- header / footer ---------- */
  const NAV = [['/games', 'Games', 'games'], ['/shows', 'Shows', 'shows'], ['/awards', "Kids' Pick Awards", 'awards'], ['/gaklab', 'Slime', 'slime'], ['/board', 'Message Board', 'board'], ['/shop', 'Shop', 'shop']];
  const NAV_ALIAS = { '/collection': '/gaklab', '/getslimed': '/gaklab' };
  const JOKES_FAKE = {
    parents: 'PARENTS: SlimeTime.com is a GROWN-UP FREE ZONE. Please go back to reading the newspaper. Thank you!',
    help: 'HELP! Mister Goop is stuck in a bucket of slime again! (Try tapping things. Everything is tappable!)',
    privacy: 'Our Privacy Policy: we will NEVER tell anybody that you picked your nose today. Promise.',
    tv: 'TODAY ON SLIMETIME TV: 4:00 Captain Underbite &bull; 4:30 The Burp Patrol &bull; 5:00 Slime Fight LIVE!',
    link: 'LINK TO US! Copy our cool button onto YOUR homepage and tell all your friends!',
    checkout: 'CHECKOUT is closed! Our cash register got slimed. Ask a grown-up to call 1-800-SLIME-ME (not a real number).',
    register: 'Sign Up Now! It\'s FREE!<br><br>...just kidding, sign-ups are closed while the server hamster takes a nap. You can still use Quick Post!',
    rules: 'BOARD RULES: 1. Be nice. 2. No real names or addresses. 3. No ALL CAPS (ok, SOME caps). 4. Slime is always on-topic.',
    webmaster: 'E-mail the webmaster at webmaster@slimetime.com! He reads every e-mail. Eventually. Probably.'
  };
  const JOKES_T = { parents: 'Parents', help: 'Help', privacy: 'Privacy Policy', tv: 'TV Schedule', link: 'Link to Us!', checkout: 'Checkout', register: 'Register', rules: 'Board Rules', webmaster: 'E-mail' };
  function drips() {
    const R = rng(7); let s = '';
    for (let i = 0; i < 24; i++) {
      const x = i * 34 + R() * 18, w = 8 + R() * 12, h = 4 + R() * (i < 5 ? 30 : 9), d = (R() * 5).toFixed(2), dur = (2.5 + R() * 3).toFixed(2);
      s += `<i style="left:${x.toFixed(0)}px;width:${w.toFixed(0)}px;height:${h.toFixed(0)}px;animation-delay:-${d}s;animation-duration:${dur}s"></i>`;
      if (R() < 0.45) s += `<b style="left:${(x + w / 2 - 4).toFixed(0)}px;top:${(h + 6).toFixed(0)}px;animation-delay:-${(R() * 4).toFixed(2)}s;animation-duration:${(2.2 + R() * 2.5).toFixed(2)}s"></b>`;
    }
    return s;
  }
  const NAV_TIP = { '/games': 'GAMES - play slime games!', '/shows': 'SHOWS - what\'s on SlimeTime TV', '/awards': "KIDS' PICK AWARDS - vote now!", '/gaklab': 'SLIME - Gak Lab, Get Slimed & more', '/board': 'MESSAGE BOARD - talk to other kids', '/shop': 'SHOP - SlimeTime stuff!' };
  const MICRO = { '/games': 'games', '/shop': 'shop', '/board': 'board' };
  const SEC_NAME = { main: 'SlimeTime.com', games: 'SlimeTime GAMES', shop: 'the Slime Shop', board: 'the Message Boards' };
  function header(active, micro, ctx) {
    const back = `<span class="st-a st-back" data-go="/">&laquo; Back to Main Page</span>`;
    if (micro === 'games') return `<div class="st-mhead mh-games">
        <div class="mh-logo" data-go="/games"><b>SLIME GAMES</b><i>ARCADE</i></div>
        <div class="mh-gnav">${GAMES.map(gm => `<div class="mh-gbtn" data-go="/games/${gm.slug}" data-tip="${gm.name}">${gart(gm.id, 34)}</div>`).join('')}</div>
        <div class="mh-side"><div class="st-logo mh-mini" data-go="/">${logo()}</div>${back}</div>
      </div>`;
    if (micro === 'shop') return `<div class="st-mhead mh-shop">
        <div class="mh-logo" data-go="/shop"><b>The Slime Shop</b><i>Official SlimeTime Stuff!</i></div>
        <div class="mh-cart">${ico('shop', 20)} Cart: <b>0 items</b> &nbsp; <span class="st-a" data-joke="checkout">Checkout</span></div>
        <div class="mh-side">${back}</div>
      </div>`;
    if (micro === 'board') return `<div class="st-mhead mh-board">
        <div class="mh-logo" data-go="/board"><b>SlimeTime BOARDS</b><i>v2.0 &bull; Powered by GoopBB</i></div>
        <div class="mh-links"><span class="st-a" data-go="/board">Topics</span> | <span class="st-a" data-joke="register">Register</span> | <span class="st-a" data-joke="register">Log in</span> | <span class="st-a" data-joke="rules">Rules</span> | <span class="st-a" data-joke="help">FAQ</span></div>
        <div class="mh-side">${back}</div>
      </div>`;
    return `<div class="st-drips">${drips()}</div>
      <div class="st-head">
        <div class="st-logo" data-go="/">${logo()}</div>
        <div class="st-headr">
          <div class="st-topbar"><span class="st-tbl"><span class="st-blink">NEW!</span> <b>Goop Drop</b> is HERE!</span> <span class="st-navlbl">&laquo; point at a button!</span></div>
          <nav class="st-nav">${NAV.map((n, i) => `<div class="st-navb${(NAV_ALIAS[active] || active) === n[0] ? ' on' : ''}" data-go="${n[0]}" data-tip="${NAV_TIP[n[0]]}">${ico(n[2], 30)}</div>`).join('')}</nav>
        </div>
      </div>`;
  }
  const BADGES = `<span class="st-88 b1"><b>SLIME</b><i>APPROVED</i></span><span class="st-88 b2"><b>800x600</b><i>best viewed</i></span><span class="st-88 b3"><b>KIDS</b><i>RULE!!</i></span><span class="st-88 b4"><b>Flash</b><i>Play 6</i></span>`;
  const TEXTNAV = [['/', 'Home'], ['/games', 'Games'], ['/shows', 'Shows'], ['/awards', "Kids' Pick"], ['/gaklab', 'Slime'], ['/board', 'Message Board'], ['/shop', 'Shop'], ['/sitemap', 'Site Map']];
  function footer(ctx) {
    return `<div class="st-foot">
      <div class="st-marq"><marquee scrollamount="4">&#9733; KIDS RULE! &#9733; NEW GAME: Goop Drop! &#9733; Vote NOW in the Kids' Pick Awards! &#9733; Mister Goop says: wash your hands... or DON'T! &#9733; Make your own slime in the Gak Lab! &#9733; Grown-ups DROOL! &#9733;</marquee></div>
      <div class="st-textnav">[ ${TEXTNAV.map(t => `<span class="st-a" data-go="${t[0]}">${t[1]}</span>`).join(' | ')} ]</div>
      <div class="st-footrow">
        <div class="st-badges">${BADGES}</div>
        <div class="st-footc">You are slimer # ${ctx.counter(23817)}<br>
          &copy; 2003 SlimeTime Network. All Rights Reserved.<br>
          <span class="st-a" data-joke="privacy">Privacy Policy</span> | <span class="st-a" data-joke="parents">Parents</span> | <span class="st-a" data-joke="help">Help</span> | <span class="st-a" data-joke="link">Link to Us!</span> | <span class="st-a" data-friend="1">Send this page to a friend</span> | <span class="st-a" data-joke="webmaster">E-mail the Webmaster</span><br>
          <span class="st-tiny">Best viewed in 800x600 with SkyWave Explorer 5 and FlashPlay 6. Grown-ups: go do your taxes.</span></div>
      </div>
    </div>`;
  }
  /* "pop-up window", like window.open() used to do */
  function popup(ctx, title, html, width = 300) {
    ctx.sfx.pop();
    return ctx.window({ title: title + ' - SlimeTime.com', html: `<div class="st-popin">${html}</div>`, width, cls: 'site-slimetime st-pop' });
  }
  function frame(page, ctx, active, body, cls = '') {
    const micro = MICRO[active] || 'main';
    page.innerHTML = header(active, micro, ctx) + `<div class="st-body mb-${micro} ${cls}">${body}</div>` + footer(ctx);
    page.classList.toggle('st-micro', micro !== 'main');
    // "Loading..." interstitial when you hop between sections
    let last = null; try { last = sessionStorage.getItem('sw.slimetime.sec'); sessionStorage.setItem('sw.slimetime.sec', micro); } catch (e) { }
    if (last && last !== micro) {
      const ld = document.createElement('div'); ld.className = 'st-loading';
      ld.innerHTML = `<div><b>Loading ${SEC_NAME[micro]}...</b><span><i></i></span><small>Please wait. Do NOT pick your nose.</small></div>`;
      page.appendChild(ld); ctx.timeout(() => ld.remove(), 900);
    }
    ctx.on(page, 'pointerdown', e => { if (e.target.closest('.st-navb, .st-logo, .mh-gbtn')) squish(ctx, 1.3); });
    // mystery-meat nav: no labels, the name only shows when you point at (or press) a button
    const lbl = page.querySelector('.st-navlbl');
    const tip = e => { const t = e.target.closest('[data-tip]'); if (!t) return; ctx.setStatus('http://www.slimetime.com' + t.dataset.go + '  -  ' + t.dataset.tip); if (lbl) lbl.textContent = '>> ' + t.dataset.tip; };
    ctx.on(page, 'pointerover', tip); ctx.on(page, 'pointerdown', tip);
    ctx.on(page, 'click', e => {
      const j = e.target.closest('[data-joke]');
      if (j) popup(ctx, JOKES_T[j.dataset.joke] || 'SlimeTime', `<p>${JOKES_FAKE[j.dataset.joke]}</p><div class="st-popc"><button class="st-btn st-popx">CLOSE WINDOW</button></div>`).body.querySelector('.st-popx').onclick = function () { this.closest('.mini-win').remove(); };
      if (e.target.closest('[data-friend]')) sendFriend(ctx);
    });
  }
  function sendFriend(ctx) {
    const w = popup(ctx, 'Send to a Friend', `<p><b>Send this page to a friend!</b></p><p>Pick your friend:</p>
      <div class="st-popf">${['My best friend', 'My cousin', 'My whole class', 'Mister Goop'].map(n => `<button class="st-btn">${n}</button>`).join('')}</div><p class="st-tiny">We will never sell your friend's e-mail. They are not for sale.</p>`, 280);
    w.body.querySelectorAll('.st-popf button').forEach(b => b.onclick = () => { w.close(); ctx.sfx.whoosh(); ctx.toast('<b>E-mail sent!</b> to ' + b.textContent + ' (pretend)'); });
  }
  /* GIF-style page banner */
  const pageh = (icon, title, sub) => `<div class="st-pageh">${icon ? ico(icon, 22) : ''}<h1>${title}</h1>${sub ? `<small>${sub}</small>` : ''}</div>`;

  /* ---------- game shell ---------- */
  function makeStage(stage, ctx, id) {
    stage.classList.add('site-slimetime', 'st-stage');
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.className = 'st-cv';
    const ov = document.createElement('div'); ov.className = 'st-ov hidden';
    stage.append(cv, ov);
    let sh = 0;
    const S = {
      cv, g: cv.getContext('2d'), ov, goo: Goo(W, H), fl: Floats(), shakeEl: cv, onHi: null,
      shake(m) { sh = Math.max(sh, m); },
      tick(dt) {
        if (sh > 0.4) { S.shakeEl.style.transform = `translate(${rnd(-sh, sh).toFixed(1)}px,${rnd(-sh, sh).toFixed(1)}px) rotate(${rnd(-sh, sh) * 0.08}deg)`; sh *= Math.pow(0.001, dt); }
        else if (sh) { sh = 0; S.shakeEl.style.transform = ''; }
      },
      pt: e => ctx.toLocal(cv, e),
      best: () => ctx.store.get('hi.' + id, 0),
      submit(score) { const b = S.best(); if (score > b) { ctx.store.set('hi.' + id, score); S.onHi && S.onHi(score); return true; } return false; },
      menu(html, label, cb) {
        ov.innerHTML = `<div class="st-card">${html}<button class="st-big">${label}</button><div class="st-cardc">&copy; 2003 SlimeTime Network &bull; FlashPlay 6</div></div>`;
        ov.classList.remove('hidden');
        ov.querySelector('.st-big').onclick = (e) => { e.stopPropagation(); squish(ctx); ov.classList.add('hidden'); cb(); };
      },
      over(title, lines, score, cb) {
        const isNew = S.submit(score);
        if (isNew) ctx.sfx.win(); else ctx.sfx.lose();
        S.menu(`<h2>${title}</h2>${lines}<div class="st-score">${score}</div>${isNew ? '<p class="st-new">&#9733; NEW HIGH SCORE! &#9733;</p>' : `<p>Your best: <b>${S.best()}</b></p>`}`, 'PLAY AGAIN!', cb);
      }
    };
    return S;
  }

  /* ====================== GAME 1: SLIME THE PRINCIPAL ====================== */
  function principalGame(stage, ctx, S) {
    const { g, goo, fl } = S;
    const ADULTS = [
      { f: '👨‍💼', n: 'Principal Prickly', shirt: '#3f51c9', say: 'DETENTION!', tie: true },
      { f: '👩‍🍳', n: 'Lunch Lady', shirt: '#f4f4f4', say: 'Eat your sludge!' },
      { f: '👩‍🏫', n: 'Ms. Homework', shirt: '#c0399b', say: 'POP QUIZ!' },
      { f: '🧔', n: 'Coach Blowhard', shirt: '#e33', say: 'Gimme 50 laps!' },
      { f: '👴', n: 'Janitor Jeb', shirt: '#6b8e23', say: 'NO RUNNING!' },
      { f: '👨‍🦲', n: 'Vice Principal', shirt: '#555', say: 'Tuck in that shirt!', tie: true }
    ];
    const KIDS = [{ f: '👦', shirt: '#ffb400' }, { f: '👧', shirt: '#2fc6c6' }, { f: '🧒', shirt: '#ff6fa5' }];
    const holes = [
      ...[110, 250, 390, 530].map(x => ({ x, y: 118, w: 86, h: 76 })),
      { x: 110, y: 250, w: 86, h: 76 }, { x: 530, y: 250, w: 86, h: 76 },
      { x: 320, y: 234, w: 98, h: 116, door: true }
    ];
    const brick = (() => {
      const c = document.createElement('canvas'); c.width = 48; c.height = 24; const b = c.getContext('2d');
      b.fillStyle = '#9c4430'; b.fillRect(0, 0, 48, 24); b.fillStyle = '#c45d42';
      [[1, 1], [25, 1], [-11, 13], [13, 13], [37, 13]].forEach(([x, y]) => b.fillRect(x, y, 22, 10));
      return g.createPattern(c, 'repeat');
    })();
    let st = 'title', score = 0, time = 60, level = 1, combo = 0, strikes = 0, slimed = 0, spawnT = 0, banner = null, T = 0;
    const buckets = [];
    function reset() { score = 0; time = 60; level = 1; combo = 0; strikes = 0; slimed = 0; spawnT = 0.5; buckets.length = 0; holes.forEach(h => h.occ = null); goo.clear(); }
    function start() { reset(); st = 'play'; banner = { t: 0, s: 'SLIME TIME!' }; ctx.sfx.play('C5 E5 G5 C6:2', { tempo: 480 }); }
    function end(why) {
      st = 'over';
      ctx.timeout(() => S.over(why, `<p>You slimed <b>${slimed}</b> grown-ups and reached <b>level ${level}</b>!</p>`, score, start), 900);
    }
    function mult() { return combo >= 9 ? 4 : combo >= 6 ? 3 : combo >= 3 ? 2 : 1; }
    function spawn() {
      const free = holes.filter(h => !h.occ); if (!free.length) return;
      const h = pick(free);
      // gentle start: few kids and long stays at level 1-2, ramps up from level 3 on
      const kid = Math.random() < Math.min(0.38, level < 3 ? 0.1 : 0.06 + level * 0.035);
      h.occ = { kid, who: kid ? pick(KIDS) : pick(ADULTS), t: 0, stay: Math.max(0.8, 2.6 - level * 0.2) * rnd(0.9, 1.15), ph: 'rise', off: 0, sl: 0, seed: (Math.random() * 1e9) | 0, talk: !kid && Math.random() < 0.35 };
    }
    const headY = (h, o) => { const a = h.y + h.h + 36, b = h.y + (h.door ? 48 : 36); return a + (b - a) * o.off; };

    S.menu(`<h2>Slime the Principal!</h2><p>Grown-ups keep popping out of Slimeville Elementary! <b>TAP</b> them to dump a bucket of slime on their heads!</p><p><b style="color:#c00">NO!</b> Don't slime the kids! 3 strikes and you're OUT. Chain hits for a <b>combo</b>!</p>`, 'START SLIMING!', start);

    ctx.on(S.cv, 'pointerdown', e => {
      if (st !== 'play') return;
      const p = S.pt(e);
      // forgiving hitbox: whole window plus a fat margin, nearest window wins
      let h = null, hd = 1e9;
      for (const q of holes) {
        if (p.x > q.x - q.w / 2 - 22 && p.x < q.x + q.w / 2 + 22 && p.y > q.y - 40 && p.y < q.y + q.h + 22) {
          const d = Math.hypot(p.x - q.x, p.y - (q.y + q.h / 2)) - (q.occ && q.occ.ph !== 'slimed' ? 40 : 0);
          if (d < hd) { hd = d; h = q; }
        }
      }
      const o = h && h.occ;
      if (o && (o.ph === 'rise' || o.ph === 'up' || (o.ph === 'fall' && o.off > 0.35 && !o.kid)) && o.off > 0.15) {
        buckets.push({ x: h.x, y: h.y - 6, t: 0, hole: h, hy: headY(h, o) });
        o.ph = 'slimed'; o.t = 0;
        if (o.kid) {
          strikes++; combo = 0;
          fl.add(h.x, h.y - 14, 'NOT THE KIDS!', '#ff4d4d', 22);
          ctx.sfx.error(); S.shake(16);
          if (strikes >= 3) end('3 STRIKES!');
        } else {
          combo++;
          const pts = 10 * mult() + (level - 1) * 2;
          score += pts; slimed++;
          fl.add(h.x, h.y - 10, '+' + pts, SLIME, 28);
          if (mult() > 1) fl.add(h.x, h.y + 26, 'COMBO x' + mult(), '#ffd23f', 18);
          ctx.sfx.splat(); S.shake(7);
          const nl = Math.min(9, 1 + Math.floor(slimed / 8));
          if (nl > level) { level = nl; banner = { t: 0, s: 'LEVEL ' + level + '!' }; ctx.sfx.play('G5 C6 E6:2', { tempo: 500 }); }
          if (slimed === 25) ctx.award('principal', '🪣', 'Slimed 25 Grown-Ups!');
        }
      } else {
        buckets.push({ x: p.x, y: p.y - 40, t: 0, miss: true, hy: p.y });
        ctx.sfx.tone(160, 0.12, { type: 'sine', slide: 60, vol: 0.2 });
      }
    });

    function update(dt) {
      time -= dt;
      if (time <= 0) { time = 0; end("TIME'S UP!"); return; }
      spawnT -= dt;
      if (spawnT <= 0) { spawn(); if (level >= 4 && Math.random() < 0.3) spawn(); spawnT = Math.max(0.4, 1.35 - level * 0.11) * rnd(0.8, 1.15); }
      for (const h of holes) {
        const o = h.occ; if (!o) continue; o.t += dt;
        if (o.ph === 'rise') { o.off = Math.min(1, o.off + dt * 6); if (o.off >= 1) { o.ph = 'up'; o.t = 0; } }
        else if (o.ph === 'up') { if (o.t > o.stay) { o.ph = 'fall'; if (!o.kid) { if (combo >= 3) fl.add(h.x, h.y + 20, 'COMBO LOST', '#ff9a2e', 16); combo = 0; fl.add(h.x, h.y + 4, 'ESCAPED!', '#ffd23f', 18); } } }
        else if (o.ph === 'slimed') { o.sl = Math.min(1, o.sl + dt * 2.5); if (o.t > 1.0) o.ph = 'fall'; }
        else if (o.ph === 'fall') { o.off -= dt * 3.2; if (o.off <= 0) h.occ = null; }
      }
    }
    function drawBucket(b) {
      const tip = Math.min(1, b.t / 0.12) * -2.0;
      g.save(); g.translate(b.x + 18, b.y - 24); g.rotate(tip);
      g.fillStyle = '#a9b3bd'; g.strokeStyle = '#333'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(-18, -16); g.lineTo(18, -16); g.lineTo(13, 18); g.lineTo(-13, 18); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = SLIME; g.beginPath(); g.ellipse(0, -16, 18, 5, 0, 0, TAU); g.fill(); g.stroke();
      g.strokeStyle = '#555'; g.beginPath(); g.arc(0, -10, 20, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
      g.restore();
      if (b.t > 0.08 && b.t < 0.45) {
        const top = b.y - 30, bot = b.hy - 10;
        g.fillStyle = SLIME; g.strokeStyle = '#3f9a0b'; g.lineWidth = 2;
        const wob = Math.sin(b.t * 60) * 3;
        g.beginPath(); g.moveTo(b.x - 14, top); g.quadraticCurveTo(b.x - 10 + wob, (top + bot) / 2, b.x - 16, bot); g.lineTo(b.x + 16, bot); g.quadraticCurveTo(b.x + 10 - wob, (top + bot) / 2, b.x + 6, top); g.closePath(); g.fill(); g.stroke();
      }
    }
    function drawOcc(h) {
      const o = h.occ, rx = h.x - h.w / 2;
      const hy = headY(h, o);
      g.save(); g.beginPath(); g.rect(rx, h.y, h.w, h.h); g.clip();
      g.fillStyle = o.who.shirt; g.strokeStyle = '#222'; g.lineWidth = 3;
      rrect(g, h.x - 30, hy + 18, 60, 80, 14); g.fill(); g.stroke();
      if (o.who.tie) { g.fillStyle = '#e02626'; g.beginPath(); g.moveTo(h.x - 5, hy + 20); g.lineTo(h.x + 5, hy + 20); g.lineTo(h.x + 7, hy + 50); g.lineTo(h.x, hy + 58); g.lineTo(h.x - 7, hy + 50); g.closePath(); g.fill(); }
      emo(g, o.sl > 0 ? (o.kid ? '😭' : (o.seed % 2 ? '🤢' : '😵')) : o.who.f, h.x, hy, 46);
      if (o.sl > 0) {
        const R = rng(o.seed);
        g.fillStyle = SLIME; g.strokeStyle = '#3f9a0b'; g.lineWidth = 2;
        g.beginPath(); g.ellipse(h.x, hy - 16, 30, 14 + 4 * o.sl, 0, 0, TAU); g.fill();
        for (let k = 0; k < 6; k++) {
          const dx = -26 + k * 10.5 + R() * 4, len = (8 + R() * 40) * o.sl, w = 5 + R() * 4;
          g.fillRect(dx + h.x - w / 2, hy - 14, w, len); g.beginPath(); g.arc(dx + h.x, hy - 14 + len, w * 0.75, 0, TAU); g.fill();
        }
        g.fillStyle = 'rgba(255,255,255,.5)'; g.beginPath(); g.ellipse(h.x - 10, hy - 22, 9, 4, -0.3, 0, TAU); g.fill();
      }
      g.restore();
    }
    function drawScene() {
      const sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, '#3fb6ff'); sky.addColorStop(1, '#c4f1ff');
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.9)';
      [[90, 50, 1], [560, 36, .8], [330, 22, .6]].forEach(([x, y, s]) => { g.beginPath(); g.arc(x, y, 16 * s, 0, TAU); g.arc(x + 18 * s, y - 6 * s, 20 * s, 0, TAU); g.arc(x + 38 * s, y, 15 * s, 0, TAU); g.fill(); });
      g.fillStyle = '#4caf3b'; g.fillRect(0, 350, W, 50);
      g.fillStyle = '#cfcfcf'; g.beginPath(); g.moveTo(275, 350); g.lineTo(365, 350); g.lineTo(400, 400); g.lineTo(240, 400); g.fill();
      g.fillStyle = brick; g.fillRect(40, 98, 560, 252);
      g.fillStyle = '#6e2a1c'; g.beginPath(); g.moveTo(26, 102); g.lineTo(320, 44); g.lineTo(614, 102); g.closePath(); g.fill();
      g.fillStyle = '#e8e2cf'; g.fillRect(36, 98, 568, 8);
      g.fillStyle = '#fff8dc'; rrect(g, 228, 66, 184, 26, 6); g.fill(); g.strokeStyle = '#333'; g.lineWidth = 2; g.stroke();
      txt(g, 'SLIMEVILLE ELEMENTARY', 320, 80, 14, '#233c8a', { lw: 0 });
      g.fillStyle = '#eee'; g.fillRect(316, 40, 3, -26); g.fillStyle = '#ff7a00'; g.beginPath(); g.moveTo(319, 14); g.lineTo(344, 20); g.lineTo(319, 27); g.fill();
      for (const h of holes) {
        const rx = h.x - h.w / 2;
        g.fillStyle = h.door ? '#2b1d14' : '#ffe7a3'; g.fillRect(rx, h.y, h.w, h.h);
        if (!h.door) { g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(rx, h.y, h.w, 18); g.fillStyle = '#7fb4ff'; g.fillRect(rx + 6, h.y + 6, 14, 10); }
      }
    }
    function drawFrames() {
      for (const h of holes) {
        const rx = h.x - h.w / 2;
        g.strokeStyle = h.door ? '#5b3517' : '#fafafa'; g.lineWidth = 6; g.strokeRect(rx - 3, h.y - 3, h.w + 6, h.h + 6);
        if (h.door) { g.fillStyle = '#8a4f22'; g.beginPath(); g.moveTo(rx - 6, h.y); g.lineTo(rx - 26, h.y + 10); g.lineTo(rx - 26, h.y + h.h + 6); g.lineTo(rx - 6, h.y + h.h); g.fill(); }
        else { g.fillStyle = '#e8e2cf'; g.fillRect(rx - 8, h.y + h.h + 2, h.w + 16, 7); }
      }
    }
    function drawHud() {
      hud(g, 6, 6, 150, 30); hud(g, W - 126, 6, 120, 30, '#cc0000');
      txt(g, 'SCORE ' + score, 81, 22, 18, '#ffff00');
      txt(g, 'TIME ' + Math.ceil(time), W - 66, 22, 18, time < 10 && Math.floor(time * 4) % 2 ? '#ffff00' : '#fff');
      hud(g, 6, 40, 64, 20, '#ff6600'); txt(g, 'LVL ' + level, 38, 51, 13, '#fff', { lw: 3 });
      hud(g, W - 90, 40, 84, 20, '#000'); for (let i = 0; i < 3; i++) txt(g, i < strikes ? 'X' : '-', W - 72 + i * 24, 51, 15, i < strikes ? '#ff3333' : '#666', { lw: 0 });
      // combo meter (hard-banded GIF bar)
      hud(g, 218, 6, 204, 24, '#000');
      const f = Math.min(1, combo / 9), segs = Math.round(f * 12);
      for (let i = 0; i < 12; i++) { g.fillStyle = i < segs ? (i < 4 ? '#99ff00' : i < 8 ? '#ffff00' : '#ff3300') : '#333'; g.fillRect(223 + i * 16.2, 10, 14, 16); }
      txt(g, combo >= 9 ? 'SLIME FRENZY x4!' : 'SLIME METER  x' + mult(), 320, 18, 12, '#fff', { lw: 3 });
    }
    ctx.raf((dt) => {
      T += dt; S.tick(dt);
      if (st === 'play') update(dt);
      for (let i = buckets.length - 1; i >= 0; i--) {
        const b = buckets[i]; const pt = b.t; b.t += dt;
        if (pt < 0.14 && b.t >= 0.14) {
          const fy = b.miss ? b.hy + 10 : b.hole.y + b.hole.h;
          goo.burst(b.x, b.hy - 10, { n: b.miss ? 14 : 30, dir: Math.PI / 2, spread: 1.4, speed: 260, up: 120, floor: fy, max: 8 });
          goo.burst(b.x, b.hy, { n: 10, speed: 320, up: 200, floor: rnd(352, 395), max: 6 });
          if (b.miss) goo.stamp(b.x, b.hy, 14, SLIME);
        }
        if (b.t > 0.6) buckets.splice(i, 1);
      }
      goo.update(dt);
      drawScene();
      g.drawImage(goo.decal, 0, 0);
      for (const h of holes) if (h.occ) drawOcc(h);
      drawFrames();
      for (const h of holes) {
        const o = h.occ;
        if (o && o.talk && o.ph === 'up') {
          g.font = "14px 'Luckiest Guy', Impact"; const tw = g.measureText(o.who.say).width + 16;
          const bx = clamp(h.x - tw / 2, 4, W - tw - 4), by = h.y - 30;
          g.fillStyle = '#fff'; g.strokeStyle = '#222'; g.lineWidth = 2; rrect(g, bx, by, tw, 24, 10); g.fill(); g.stroke();
          txt(g, o.who.say, bx + tw / 2, by + 13, 14, '#d42020', { lw: 0 });
        }
      }
      buckets.forEach(drawBucket);
      goo.draw(g, false);
      fl.draw(g, dt);
      if (st !== 'title') drawHud();
      if (banner) {
        banner.t += dt; const k = banner.t;
        if (k > 1.3) banner = null;
        else { const s = k < 0.2 ? k / 0.2 * 1.2 : k < 0.3 ? 1.2 - (k - 0.2) * 2 : 1; g.save(); g.globalAlpha = k > 1 ? 1 - (k - 1) / 0.3 : 1; g.translate(320, 200); g.rotate(-0.06); g.scale(s, s); txt(g, banner.s, 0, 0, 56, '#ff9a2e', { lw: 10 }); g.restore(); }
      }
    });
  }

  /* ====================== GAME 2: GROSS BURGER ====================== */
  const ING = {
    bunB: { n: 'Bottom Bun', e: '🍞', c: '#e7a24a', h: 20 },
    bunT: { n: 'Top Bun', e: '🥯', c: '#e7a24a', h: 32 },
    mud: { n: 'Mud Patty', e: '🟫', c: '#5a3a1e', h: 18 },
    worm: { n: 'Gummy Worms', e: '🪱', c: '#ff6fb5', h: 17, t: '🪱🪱🪱' },
    pickle: { n: 'Pickle Juice', e: '🥒', c: '#b8e03a', h: 12 },
    sock: { n: 'Sock Cheese', e: '🧦', c: '#ffcf2e', h: 12 },
    snot: { n: 'Snot Lettuce', e: '🥬', c: '#93d94f', h: 14 },
    eye: { n: 'Eyeball Olives', e: '👁️', c: '#f7f7f7', h: 18, t: '👁️👁️👁️' },
    wax: { n: 'Earwax Mustard', e: '🍯', c: '#d9a400', h: 10 },
    toe: { n: 'Toenail Chips', e: '🦶', c: '#f1d6ad', h: 15, t: '💅💅💅' }
  };
  const GROSS = ['mud', 'worm', 'pickle', 'sock', 'snot', 'eye', 'wax', 'toe'];
  const CUST = [
    { f: '🧦', n: 'Sockworth' }, { f: '🧔', n: 'Mister Goop' }, { f: '👵', n: 'Gran Grimey' }, { f: '👽', n: 'Zorp from Planet Ick' },
    { f: '🧟', n: 'Zombie Zeke' }, { f: '🐸', n: 'Toadly Tina' }, { f: '👶', n: "Lil' Dribble" }, { f: '🦝', n: 'Dumpster Dave' }, { f: '🤖', n: 'Robo-Burp 3000' }
  ];
  function burgerGame(stage, ctx, S) {
    const { g, goo, fl } = S;
    const root = document.createElement('div'); root.className = 'gb';
    stage.insertBefore(root, S.cv);
    S.cv.classList.add('st-cv-over'); S.shakeEl = root;
    root.innerHTML = `
      <div class="gb-hud"><span class="gb-logo">GROSS BURGER</span><span><small>TIPS $</small><b class="gb-score">0</b></span><span><small>SERVED</small><b class="gb-served">0</b></span><span><small>TIME</small><b class="gb-time">90</b></span></div>
      <div class="gb-cust">
        <div class="gb-bubble"><div class="gb-say">Hungry?</div><div class="gb-ticket"></div></div>
        <div class="gb-face">🧦</div><div class="gb-name">Sockworth</div>
        <div class="gb-patl">PATIENCE</div><div class="gb-pat"><div></div></div>
      </div>
      <div class="gb-grill">
        <div class="gb-plate"></div><div class="gb-stack"></div>
        <div class="gb-acts"><button class="gb-serve">ORDER<br>UP!</button><button class="gb-trash">TRASH IT</button></div>
      </div>
      <div class="gb-bins">${['bunB', 'bunT', ...GROSS].map(k => `<button class="gb-bin" data-k="${k}"><i>${ING[k].e}</i><small>${ING[k].n}</small></button>`).join('')}</div>`;
    const $ = s => root.querySelector(s);
    const stackEl = $('.gb-stack'), faceEl = $('.gb-face');
    let st = 'title', score = 0, served = 0, time = 90, order = [], stack = [], pat = 1, patMax = 1, cust = CUST[0], busy = true;

    function newCustomer() {
      cust = pick(CUST.filter(c => c !== cust));
      const n = Math.min(6, served < 3 ? 1 + served : 2 + Math.floor(served / 2));
      order = ['bunB', ...Array.from({ length: n }, () => pick(GROSS)), 'bunT'];
      stack = []; patMax = (served < 3 ? 18 : 12) + n * 3; pat = patMax; busy = false;
      faceEl.textContent = cust.f; $('.gb-name').textContent = cust.n;
      $('.gb-say').textContent = pick(['One Gross Burger, please!', 'Make it EXTRA nasty!', "I'm STARVING!", 'Hurry up, kid!', 'Hold the... no, add EVERYTHING!']);
      faceEl.classList.remove('enter'); void faceEl.offsetWidth; faceEl.classList.add('enter');
      ctx.sfx.imMsg();
      renderTicket(); renderStack();
    }
    function renderTicket() {
      $('.gb-ticket').innerHTML = order.map((k, i) => { const s = stack[i]; const cls = s == null ? '' : s === k ? 'ok' : 'bad'; return `<div class="${cls}">${ING[k].e} ${ING[k].n}</div>`; }).join('');
    }
    function renderStack(drop) {
      stackEl.innerHTML = stack.map((k, i) => `<div class="gb-layer gb-${k}${drop && i === stack.length - 1 ? ' drop' : ''}" style="height:${ING[k].h}px;--c:${ING[k].c}">${ING[k].t ? `<span>${ING[k].t}</span>` : ''}</div>`).join('');
    }
    function stackTop() { return 192 - stack.reduce((a, k) => a + ING[k].h, 0); }
    function add(k) {
      if (st !== 'play' || busy) return;
      if (stack.length >= 10) { ctx.sfx.error(); fl.add(370, 60, 'TOO TALL!', '#ff4d4d', 22); return; }
      stack.push(k); renderStack(true); renderTicket();
      const i = stack.length - 1;
      ctx.timeout(() => { goo.burst(370, stackTop() + 4, { n: 10, speed: 200, up: 160, color: ING[k].c, colors: [ING[k].c, SLIME], stick: false, max: 6 }); }, 160);
      squish(ctx, 0.8 + Math.random() * 0.5);
      if (order[i] !== k) ctx.sfx.tone(180, 0.1, { type: 'square', vol: 0.06 });
    }
    function react(face, say, cls) {
      busy = true; faceEl.textContent = face; $('.gb-say').textContent = say;
      faceEl.classList.remove('enter', 'happy', 'mad'); void faceEl.offsetWidth; faceEl.classList.add(cls);
      ctx.timeout(() => { if (st === 'play') newCustomer(); }, 1400);
    }
    function serve() {
      if (st !== 'play' || busy) return;
      if (!stack.length) { ctx.sfx.error(); return; }
      if (stack.length === order.length && stack.every((k, i) => k === order[i])) {
        const pts = 10 * order.length + Math.round(pat / patMax * 40);
        score += pts; served++;
        fl.add(110, 250, '+' + pts, '#ffd23f', 30);
        goo.burst(370, stackTop(), { n: 26, speed: 300, up: 220, colors: ['#ffd23f', SLIME, '#ff6fb5'], stick: false });
        ctx.sfx.coin(); ctx.timeout(() => ctx.sfx.play('E5 G5 C6', { tempo: 520, type: 'square', vol: 0.08 }), 150);
        react('🤤', pick(['DELICIOUSLY DISGUSTING!', 'MMMM... GROSS!', 'Tastes like a gym sock! YUM!', 'BUUUURP! Perfect!']), 'happy');
        if (served === 8) ctx.award('burger', '🍔', 'Gross Burger Grill Master');
      } else {
        fl.add(110, 250, 'WRONG!', '#ff4d4d', 30);
        goo.burst(130, 300, { n: 40, dir: -0.3, spread: 0.5, speed: 420, up: 120, colors: ['#9ccf2a', '#c7e24a', '#7a9a12'], stick: false, max: 8 });
        ctx.sfx.splat(); S.shake(10);
        react('🤮', 'BLEEECH!! That is NOT what I ordered!', 'mad');
      }
      stack = []; renderStack();
    }
    root.querySelectorAll('.gb-bin').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); add(b.dataset.k); }));
    $('.gb-serve').addEventListener('pointerdown', e => { e.preventDefault(); serve(); });
    $('.gb-trash').addEventListener('pointerdown', e => { e.preventDefault(); if (st !== 'play' || busy || !stack.length) return; goo.burst(370, stackTop(), { n: 16, speed: 260, up: 100, colors: stack.map(k => ING[k].c), stick: false }); stack = []; renderStack(); renderTicket(); ctx.sfx.whoosh(); });

    function start() { score = 0; served = 0; time = 90; st = 'play'; cust = null; newCustomer(); ctx.sfx.play('C5 G4 C5 E5 G5:2', { tempo: 420 }); }
    S.menu(`<h2>Gross Burger!</h2><p>The weirdest customers in town want the <b>grossest burgers</b> ever! Read the ticket and tap the ingredients <b>from the bottom bun up</b>, then hit <b>ORDER UP!</b></p><p>Be quick &mdash; customers get cranky! You have 90 seconds.</p>`, 'OPEN THE GRILL!', start);

    ctx.raf((dt) => {
      S.tick(dt);
      if (st === 'play') {
        time -= dt;
        if (!busy) {
          pat -= dt;
          if (pat <= 0) { pat = 0; fl.add(110, 250, 'TOO SLOW!', '#ff4d4d', 26); ctx.sfx.error(); stack = []; renderStack(); react('😡', 'TOO SLOW! I\'m going to Burger Barn!', 'mad'); }
        }
        const f = pat / patMax;
        const bar = $('.gb-pat > div'); bar.style.width = (Math.ceil(f * 10) * 10) + '%'; bar.style.backgroundColor = f > .5 ? '#33cc00' : f > .25 ? '#ffcc00' : '#ff0000';
        $('.gb-time').textContent = Math.max(0, Math.ceil(time)); $('.gb-score').textContent = score; $('.gb-served').textContent = served;
        if (time <= 0) {
          st = 'over'; busy = true;
          S.over("CLOSING TIME!", `<p>You served <b>${served}</b> gross burgers!</p>`, score, start);
        }
      }
      goo.update(dt);
      g.clearRect(0, 0, W, H);
      goo.draw(g, false); fl.draw(g, dt);
    });
  }

  /* ====================== GAME 3: GOOP DROP ====================== */
  function goopGame(stage, ctx, S) {
    const { g, goo, fl } = S;
    const BW = W / 9, VALS = [100, 30, 10, 20, 50, 20, 10, 30, 100], TOPY = 348;
    const COLS = ['#7ee81f', '#b5ff2a', '#ff6fb5', '#9b3dff', '#2fb4ff', '#ff9a2e'];
    let pegs = [], blobs = [], st = 'title', score = 0, left = 10, aimX = 320, aiming = false, cool = 0, endT = 0, T = 0;
    const bucketFlash = new Array(9).fill(0);
    function build() {
      pegs = [];
      for (let r = 0; r < 7; r++) for (let x = 40 + (r % 2 ? 32 : 0); x <= 604; x += 64) pegs.push({ x, y: 100 + r * 35, r: 6, glow: 0 });
      const ids = pegs.map((_, i) => i).sort(() => Math.random() - .5).slice(0, 6);
      ids.forEach(i => pegs[i].bonus = true);
      for (let i = 1; i < 9; i++) pegs.push({ x: i * BW, y: TOPY, r: 4, glow: 0, div: true });
    }
    function start() { build(); blobs = []; score = 0; left = 10; st = 'play'; goo.clear(); ctx.sfx.play('E5 G5 E6', { tempo: 500 }); }
    build();
    S.menu(`<h2>Goop Drop!</h2><p><b>Drag</b> along the top to aim the slime nozzle, <b>let go</b> to drop a goop blob!</p><p>Bounce it off the pegs into the buckets. Hit the <b>eyeball</b> pegs for bonus points! You get 10 blobs.</p>`, 'LET IT DROP!', start);

    ctx.on(S.cv, 'pointerdown', e => { if (st !== 'play') return; aiming = true; aimX = clamp(S.pt(e).x, 64, W - 64); try { S.cv.setPointerCapture(e.pointerId); } catch (er) { } });
    ctx.on(S.cv, 'pointermove', e => { if (aiming) aimX = clamp(S.pt(e).x, 64, W - 64); });
    const release = () => {
      if (!aiming) return; aiming = false;
      if (st !== 'play' || left <= 0 || cool > 0 || blobs.length >= 3) { if (left > 0 && st === 'play') ctx.sfx.tone(200, 0.06, { vol: 0.06 }); return; }
      blobs.push({ x: aimX + rnd(-1, 1), y: 58, vx: rnd(-15, 15), vy: 40, r: 11, c: pick(COLS), sq: 0, still: 0, ph: Math.random() * 6 });
      left--; cool = 0.3;
      ctx.sfx.tone(600, 0.12, { type: 'sine', slide: 200, vol: 0.2 });
    };
    ctx.on(S.cv, 'pointerup', release); ctx.on(S.cv, 'pointercancel', release);

    function step(b, dt) {
      b.vy += 760 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * 0.6; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * 0.6; }
      for (const p of pegs) {
        const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy), m = b.r + p.r;
        if (d < m && d > 0.01) {
          const nx = dx / d, ny = dy / d; b.x = p.x + nx * m; b.y = p.y + ny * m;
          const vn = b.vx * nx + b.vy * ny;
          if (vn < 0) {
            b.vx -= 1.45 * vn * nx; b.vy -= 1.45 * vn * ny; b.vx += rnd(-25, 25);
            b.sq = Math.min(1, -vn / 300);
            if (p.glow < 0.4 && !p.div) ctx.sfx.tone(300 + (p.y - 100) * 2 + rnd(0, 40), 0.07, { type: 'sine', vol: 0.12 });
            p.glow = 1;
            if (p.bonus && !p.used) { p.used = true; score += 15; fl.add(p.x, p.y - 14, '+15', '#ffd23f', 20); ctx.sfx.coin(); goo.burst(p.x, p.y, { n: 8, color: '#fff', speed: 160, stick: false, max: 4 }); }
          }
        }
      }
      if (b.y > TOPY) for (let i = 1; i < 9; i++) { const dx = b.x - i * BW; if (Math.abs(dx) < b.r + 3) { b.x = i * BW + Math.sign(dx || 1) * (b.r + 3); b.vx = -b.vx * 0.4; } }
    }
    function land(b) {
      const i = clamp(Math.floor(b.x / BW), 0, 8), v = VALS[i];
      score += v; bucketFlash[i] = 1;
      fl.add(b.x, TOPY - 10, '+' + v, v >= 100 ? '#ffd23f' : '#fff', v >= 100 ? 34 : 24);
      goo.burst(b.x, 392, { n: v >= 50 ? 26 : 14, dir: -Math.PI / 2, spread: 0.9, speed: v >= 50 ? 380 : 250, color: b.c, floor: 396, max: 7 });
      goo.stamp(b.x, 396, 14, b.c);
      ctx.sfx.splat(); S.shake(v >= 100 ? 12 : v >= 50 ? 7 : 4);
      if (v >= 100) ctx.sfx.play('C6 E6 G6', { tempo: 600, vol: 0.08 });
    }
    function drawBlob(b) {
      const s = Math.hypot(b.vx, b.vy), a = Math.atan2(b.vy, b.vx), st2 = Math.min(0.35, s / 1400), w = Math.sin(T * 30 + b.ph) * b.sq * 0.25;
      g.save(); g.translate(b.x, b.y); g.rotate(a);
      g.fillStyle = b.c; g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 2;
      g.beginPath(); g.ellipse(0, 0, b.r * (1 + st2 + w), b.r * (1 - st2 * 0.7 - w), 0, 0, TAU); g.fill(); g.stroke();
      g.restore();
      g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(b.x - 4, b.y - 5, 4, 2.5, -0.5, 0, TAU); g.fill();
      g.fillStyle = '#111'; g.beginPath(); g.arc(b.x - 3.5, b.y, 1.8, 0, TAU); g.arc(b.x + 3.5, b.y, 1.8, 0, TAU); g.fill();
    }
    ctx.raf((dt) => {
      T += dt; S.tick(dt); cool -= dt;
      if (st === 'play') {
        for (let i = blobs.length - 1; i >= 0; i--) {
          const b = blobs[i];
          for (let k = 0; k < 4; k++) step(b, dt / 4);
          b.sq *= Math.pow(0.02, dt);
          if (Math.hypot(b.vx, b.vy) < 20) { b.still += dt; if (b.still > 0.8) { b.vx = rnd(-80, 80); b.vy = -80; b.still = 0; } } else b.still = 0;
          if (b.y > 386) { land(b); blobs.splice(i, 1); }
        }
        if (left === 0 && !blobs.length) {
          endT += dt;
          if (endT > 0.9) {
            st = 'over'; endT = 0;
            if (score >= 600) ctx.award('goop', '🟢', 'Goop Drop Champion');
            S.over('OUT OF GOOP!', `<p>10 blobs dropped. ${score >= 600 ? 'GOOPTACULAR!' : 'Score 600 to earn a sticker!'}</p>`, score, start);
          }
        }
      }
      pegs.forEach(p => p.glow *= Math.pow(0.05, dt));
      bucketFlash.forEach((v, i) => bucketFlash[i] = v * Math.pow(0.1, dt));
      goo.update(dt);
      // bg
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#5a1a8c'); bg.addColorStop(1, '#ff7a00');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.06)';
      for (let i = 0; i < 8; i++) { g.beginPath(); g.arc((i * 97 + T * 8) % 700 - 30, 60 + (i * 53) % 300, 30 + (i % 3) * 14, 0, TAU); g.fill(); }
      // buckets
      for (let i = 0; i < 9; i++) {
        const x = i * BW, v = VALS[i];
        g.fillStyle = v >= 100 ? '#ffcf2e' : v >= 50 ? '#ff6fb5' : v >= 30 ? '#2fb4ff' : '#4a3a73';
        g.fillRect(x + 2, TOPY, BW - 4, H - TOPY);
        if (bucketFlash[i] > 0.05) { g.fillStyle = `rgba(255,255,255,${bucketFlash[i] * 0.7})`; g.fillRect(x + 2, TOPY, BW - 4, H - TOPY); }
      }
      g.drawImage(goo.decal, 0, 0);
      for (let i = 0; i < 9; i++) txt(g, String(VALS[i]), i * BW + BW / 2, TOPY + 22, VALS[i] >= 100 ? 22 : 18, '#fff', { lw: 4 });
      // pegs
      for (const p of pegs) {
        if (p.div) { g.fillStyle = '#ddd'; g.fillRect(p.x - 3, p.y, 6, H - p.y); g.beginPath(); g.arc(p.x, p.y, 4, 0, TAU); g.fill(); continue; }
        if (p.bonus && !p.used) {
          const pulse = 1 + Math.sin(T * 6 + p.x) * 0.12;
          g.fillStyle = 'rgba(255,230,0,.35)'; g.beginPath(); g.arc(p.x, p.y, 13 * pulse, 0, TAU); g.fill();
          g.fillStyle = '#fff'; g.strokeStyle = '#b00'; g.lineWidth = 1.5; g.beginPath(); g.arc(p.x, p.y, 8, 0, TAU); g.fill(); g.stroke();
          g.fillStyle = '#2a8a2a'; g.beginPath(); g.arc(p.x + 1, p.y + 1, 4, 0, TAU); g.fill(); g.fillStyle = '#000'; g.beginPath(); g.arc(p.x + 1, p.y + 1, 2, 0, TAU); g.fill();
        } else {
          g.fillStyle = p.glow > 0.1 ? `rgb(${180 + p.glow * 75},255,${120 + p.glow * 100})` : '#e6d6ff';
          g.beginPath(); g.arc(p.x, p.y, p.r + p.glow * 2, 0, TAU); g.fill();
          g.fillStyle = 'rgba(255,255,255,.8)'; g.beginPath(); g.arc(p.x - 2, p.y - 2, 2, 0, TAU); g.fill();
        }
      }
      blobs.forEach(drawBlob);
      goo.draw(g, false);
      fl.draw(g, dt);
      if (st !== 'title') {
        hud(g, 6, 24, 140, 30);
        txt(g, 'SCORE ' + score, 76, 40, 17, '#ffff00');
        hud(g, W - 166, 24, 160, 30, '#000');
        for (let i = 0; i < 10; i++) { g.fillStyle = i < left ? COLS[i % COLS.length] : '#333'; g.strokeStyle = '#000'; g.lineWidth = 1.5; g.beginPath(); g.arc(W - 152 + i * 15.2, 39, 6, 0, TAU); g.fill(); g.stroke(); }
      }
      // nozzle
      g.fillStyle = '#ccc'; g.strokeStyle = '#333'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(aimX - 20, 18); g.lineTo(aimX + 20, 18); g.lineTo(aimX + 9, 44); g.lineTo(aimX - 9, 44); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = SLIME; g.beginPath(); g.arc(aimX, 46 + Math.sin(T * 5) * 2, 7, 0, TAU); g.fill();
      if (aiming) { g.setLineDash([4, 6]); g.strokeStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.moveTo(aimX, 50); g.lineTo(aimX, 92); g.stroke(); g.setLineDash([]); }
      g.fillStyle = '#555'; g.fillRect(0, 10, W, 6);
    });
  }

  /* ====================== GAME 4: PIE PITCH ====================== */
  function pieGame(stage, ctx, S) {
    const { g, goo, fl } = S;
    const RAILS = [{ y: 128, s: 0.62, m: 2 }, { y: 198, s: 0.8, m: 1.5 }, { y: 268, s: 1, m: 1 }];
    const TYPES = [
      { f: '👨‍💼', n: 'PRINCIPAL', pts: 10, c: '#3f51c9' }, { f: '👩‍🏫', n: 'TEACHER', pts: 10, c: '#c0399b' },
      { f: '🧔', n: 'COACH', pts: 10, c: '#e33' }, { f: '👩‍🍳', n: 'LUNCH LADY', pts: 10, c: '#2a9d8f' },
      { f: '🧛', n: 'BABYSITTER', pts: 10, c: '#5a2a8c' },
      { f: '🤩', n: 'MISTER GOOP', pts: 50, c: '#ffcf2e', gold: true },
      { f: '👵', n: 'GRANNY', pts: -20, c: '#9aa', bad: true }
    ];
    const PIES = [{ c: '#fff6d8', n: 'Banana Cream' }, { c: '#a6ff4d', n: 'Slime Lime' }, { c: '#7a4a22', n: 'Mud' }, { c: '#ffb3d9', n: 'Bubblegum' }];
    const L = { x: 320, y: 338 };
    let targets = [], pie = null, st = 'title', score = 0, left = 15, hits = 0, aim = null, T = 0, endT = 0, nextPie = pick(PIES);
    function rtype() { const r = Math.random(); return r < 0.1 ? TYPES[5] : r < 0.2 ? TYPES[6] : pick(TYPES.slice(0, 5)); }
    // targets start slow and speed up as you use up pies
    const ramp = () => 0.6 + 0.5 * Math.min(1, (15 - left) / 10);
    function mkTarget(rail, x) { const tp = rtype(); const dir = Math.random() < .5 ? 1 : -1; return { rail, x: x != null ? x : (dir > 0 ? -40 : W + 40), dir, sp: rnd(60, 105) * (tp.gold ? 1.7 : 1) * (1 + (2 - rail) * 0.15), tp, state: 'up', k: 1, t: 0, splats: [] }; }
    function reset() { targets = []; RAILS.forEach((_, r) => { targets.push(mkTarget(r, rnd(60, 280))); targets.push(mkTarget(r, rnd(360, 580))); }); }
    function start() { reset(); score = 0; left = 15; hits = 0; pie = null; st = 'play'; goo.clear(); ctx.sfx.play('G4 C5 E5 G5:2', { tempo: 460 }); }
    reset();
    S.menu(`<h2>Pie Pitch!</h2><p><b>Pull BACK</b> on the slingshot and <b>let go</b> to fling a pie at the cardboard grown-ups!</p><p>Far targets are worth more. Golden <b>Mister Goop</b> = 50 pts! But DON'T pie Granny! You get 15 pies.</p>`, 'PIE TIME!', start);

    ctx.on(S.cv, 'pointerdown', e => {
      if (st !== 'play' || pie || left <= 0) return;
      const p = S.pt(e); aim = { sx: p.x, sy: p.y, x: p.x, y: p.y };
      try { S.cv.setPointerCapture(e.pointerId); } catch (er) { }
      ctx.sfx.tone(300, 0.05, { type: 'sine', vol: 0.08 });
    });
    ctx.on(S.cv, 'pointermove', e => { if (aim) { const p = S.pt(e); aim.x = p.x; aim.y = p.y; } });
    const pull = () => { let dx = aim.sx - aim.x, dy = aim.sy - aim.y; const l = Math.hypot(dx, dy), m = 120; if (l > m) { dx *= m / l; dy *= m / l; } return { dx, dy, l: Math.min(l, m) }; };
    const fire = () => {
      if (!aim) return;
      const p = pull(); aim = null;
      if (p.l < 14) return;
      if (p.dy >= -5) { fl.add(320, 300, 'PULL BACK!', '#ffd23f', 20); ctx.sfx.error(); return; }
      pie = { x: L.x, y: L.y - 10, vx: p.dx * 5.2, vy: p.dy * 5.6, rot: 0, type: nextPie };
      nextPie = pick(PIES); left--;
      ctx.sfx.whoosh();
    };
    ctx.on(S.cv, 'pointerup', fire); ctx.on(S.cv, 'pointercancel', () => aim = null);

    const pieScale = y => clamp(0.55 + 0.45 * (y - 96) / (L.y - 96), 0.45, 1);
    function boardOf(t) { const r = RAILS[t.rail]; return { x: t.x, y: r.y - 52 * r.s, r: 30 * r.s }; }
    function hitTarget(t, pie) {
      const b = boardOf(t), r = RAILS[t.rail];
      t.state = 'hit'; t.t = 0;
      t.splats.push({ dx: (pie.x - b.x) / b.r, dy: (pie.y - b.y) / b.r, seed: (Math.random() * 1e9) | 0, c: pie.type.c });
      const pts = Math.round(t.tp.pts * (t.tp.bad ? 1 : r.m));
      score += pts;
      goo.burst(pie.x, pie.y, { n: 22, color: pie.type.c, speed: 280, up: 80, floor: r.y + 6, max: 7 * r.s + 2 });
      if (t.tp.bad) { fl.add(b.x, b.y - 30, 'NOT GRANNY! ' + pts, '#ff4d4d', 20); ctx.sfx.error(); S.shake(12); }
      else { hits++; fl.add(b.x, b.y - 30, '+' + pts, t.tp.gold ? '#ffd23f' : '#fff', t.tp.gold ? 34 : 26); ctx.sfx.splat(); S.shake(t.tp.gold ? 12 : 6); if (t.tp.gold) ctx.sfx.coin(); if (hits === 10) ctx.award('pie', '🥧', 'Pie Pitch Pro'); }
    }
    function update(dt) {
      for (const t of targets) {
        t.t += dt;
        if (t.state === 'up') { t.x += t.dir * t.sp * ramp() * dt; if (t.x < -50 || t.x > W + 50) Object.assign(t, mkTarget(t.rail)); }
        else if (t.state === 'hit') { if (t.t > 0.6) { t.state = 'down'; t.t = 0; } }
        else if (t.state === 'down') { t.k = Math.max(0, 1 - t.t / 0.25); if (t.t > 1.2) Object.assign(t, mkTarget(t.rail)); }
      }
      if (pie) {
        pie.vy += 280 * dt; pie.x += pie.vx * dt; pie.y += pie.vy * dt; pie.rot += dt * 8;
        const ps = pieScale(pie.y);
        for (const r of [2, 1, 0]) {
          if (!pie) break;
          for (const t of targets) {
            if (t.rail !== r || t.state !== 'up') continue;
            const b = boardOf(t);
            if (Math.hypot(pie.x - b.x, pie.y - b.y) < b.r + 18 * ps) { hitTarget(t, pie); pie = null; break; }
          }
        }
        if (pie && (pie.y < 66 || pie.x < -30 || pie.x > W + 30 || (pie.vy > 0 && pie.y > L.y))) {
          if (pie.y < 66) { goo.stamp(pie.x, Math.max(40, pie.y), 12, pie.type.c); ctx.sfx.splat(); fl.add(pie.x, 70, 'MISS', '#fff', 16); }
          pie = null;
        }
      }
      if (left <= 0 && !pie) {
        endT += dt;
        if (endT > 1) { st = 'over'; endT = 0; S.over('OUT OF PIES!', `<p>You landed <b>${hits}</b> of 15 pies!</p>`, score, start); }
      }
    }
    function drawPie(x, y, s, rot, c) {
      g.save(); g.translate(x, y); g.scale(s, s); g.rotate(Math.sin(rot) * 0.3);
      g.fillStyle = '#c98a3e'; g.beginPath(); g.ellipse(0, 4, 24, 9, 0, 0, TAU); g.fill();
      g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 21, 8, 0, 0, TAU); g.fill();
      for (let i = -2; i <= 2; i++) { g.beginPath(); g.arc(i * 8, -4 - Math.abs(i) * -1, 5, 0, TAU); g.fill(); }
      g.fillStyle = '#e0242e'; g.beginPath(); g.arc(0, -9, 3.5, 0, TAU); g.fill();
      g.restore();
    }
    function drawTarget(t) {
      const r = RAILS[t.rail], b = boardOf(t), s = r.s;
      const wob = t.state === 'hit' ? Math.sin(t.t * 40) * (0.6 - t.t) * 0.4 : 0;
      g.save(); g.translate(t.x, r.y); g.rotate(wob); g.scale(1, t.k);
      g.fillStyle = '#8a5a2b'; g.fillRect(-3 * s, -30 * s, 6 * s, 30 * s);
      g.translate(0, -52 * s);
      g.fillStyle = t.tp.gold ? '#ffcf2e' : '#e8d3a8'; g.strokeStyle = '#4a3010'; g.lineWidth = 3 * s;
      g.beginPath(); g.arc(0, 0, b.r + 4 * s, 0, TAU); g.fill(); g.stroke();
      g.fillStyle = t.tp.c; g.beginPath(); g.arc(0, 0, b.r - 2 * s, 0, TAU); g.fill();
      emo(g, t.tp.f, 0, 2 * s, 40 * s);
      g.save(); g.beginPath(); g.arc(0, 0, b.r + 6 * s, 0, TAU); g.clip();
      for (const sp of t.splats) drawSplat(g, sp.dx * b.r, sp.dy * b.r, 16 * s, sp.c, rng(sp.seed));
      g.restore();
      g.fillStyle = '#fff'; rrect(g, -30 * s, b.r + 2 * s, 60 * s, 13 * s, 3); g.fill();
      txt(g, t.tp.n, 0, b.r + 9 * s, 9 * s, t.tp.bad ? '#c00' : '#222', { lw: 0, w: 'bold', font: 'Verdana, Arial, sans-serif' });
      g.restore();
    }
    ctx.raf((dt) => {
      T += dt; S.tick(dt);
      if (st === 'play') update(dt);
      goo.update(dt);
      // tent backdrop
      g.fillStyle = '#3a1060'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 16; i++) { g.fillStyle = i % 2 ? '#fff' : '#ff3b3b'; g.beginPath(); g.moveTo(i * 40, 0); g.lineTo(i * 40 + 40, 0); g.lineTo(i * 40 + 40, 34); g.quadraticCurveTo(i * 40 + 20, 50, i * 40, 34); g.fill(); }
      g.fillStyle = 'rgba(255,230,120,.15)'; for (let i = 0; i < 10; i++) { g.beginPath(); g.arc(30 + i * 64, 56, 4 + Math.sin(T * 4 + i) * 1.5, 0, TAU); g.fill(); }
      g.drawImage(goo.decal, 0, 0);
      for (let r = 0; r < 3; r++) {
        for (const t of targets) if (t.rail === r) drawTarget(t);
        const y = RAILS[r].y;
        g.fillStyle = ['#6b4423', '#7d5029', '#8e5c30'][r]; g.fillRect(0, y - 4, W, 16 * RAILS[r].s + 4);
        g.fillStyle = 'rgba(255,255,255,.15)'; g.fillRect(0, y - 4, W, 3);
      }
      // counter
      g.fillStyle = '#b8742e'; g.fillRect(0, 300, W, 100);
      g.fillStyle = '#9a5f22'; for (let x = 0; x < W; x += 50) g.fillRect(x, 300, 3, 100);
      g.fillStyle = '#ffcf2e'; rrect(g, 16, 312, 128, 40, 8); g.fill(); g.strokeStyle = '#7a3300'; g.lineWidth = 3; g.stroke();
      txt(g, 'PIE PITCH', 80, 326, 16, '#ff3b3b', { lw: 0 }); txt(g, '3 FOR 25¢', 80, 342, 12, '#7a3300', { lw: 0 });
      // slingshot
      const p = aim ? pull() : { dx: 0, dy: 0 };
      const px = L.x - p.dx * 0.35, py = L.y - p.dy * 0.35;
      g.strokeStyle = '#5a3210'; g.lineWidth = 9; g.lineCap = 'round';
      g.beginPath(); g.moveTo(L.x, 400); g.lineTo(L.x, L.y + 18); g.lineTo(L.x - 30, L.y - 14); g.moveTo(L.x, L.y + 18); g.lineTo(L.x + 30, L.y - 14); g.stroke();
      g.strokeStyle = '#d43'; g.lineWidth = 4;
      g.beginPath(); g.moveTo(L.x - 30, L.y - 14); g.lineTo(px, py); g.lineTo(L.x + 30, L.y - 14); g.stroke(); g.lineCap = 'butt';
      if (st === 'play' && !pie && left > 0) drawPie(px, py - 6, 1, 0, nextPie.c);
      if (aim) {
        const q = pull();
        if (q.l > 18 && q.dy < -5) {
          let x = L.x, y = L.y - 10, vx = q.dx * 5.2, vy = q.dy * 5.6;
          g.fillStyle = 'rgba(255,255,255,.75)';
          for (let i = 0; i < 14; i++) { for (let k = 0; k < 4; k++) { vy += 280 * 0.012; x += vx * 0.012; y += vy * 0.012; } if (y < 66) break; g.beginPath(); g.arc(x, y, 3.5 * pieScale(y), 0, TAU); g.fill(); }
        }
      }
      if (pie) drawPie(pie.x, pie.y, pieScale(pie.y), pie.rot, pie.type.c);
      goo.draw(g, false);
      fl.draw(g, dt);
      if (st !== 'title') {
        hud(g, W - 158, 310, 150, 44);
        txt(g, 'SCORE ' + score, W - 83, 323, 16, '#ffff00');
        txt(g, 'PIES LEFT: ' + left, W - 83, 343, 13, '#fff', { lw: 3 });
      }
    });
  }

  const GAMES = [
    { id: 'principal', slug: 'slime-the-principal', name: 'Slime the Principal', icon: '🪣', run: principalGame, bg: 'repeating-linear-gradient(45deg, #ff6600 0 20px, #ff7f1a 20px 40px)', blurb: 'Dump buckets of slime on grown-ups. Do NOT slime the kids!', how: 'Tap grown-ups in the windows to dump slime on them. Kids are off-limits! Chain hits to fill the Slime Meter combo.' },
    { id: 'burger', slug: 'gross-burger', name: 'Gross Burger', icon: '🍔', run: burgerGame, bg: 'repeating-linear-gradient(45deg, #cc0066 0 20px, #e0147a 20px 40px)', blurb: 'Build burgers with gummy worms, sock cheese and pickle juice!', how: 'Read the order ticket, tap ingredients from the bottom bun up, then hit ORDER UP! Faster = bigger tips.' },
    { id: 'goop', slug: 'goop-drop', name: 'Goop Drop', icon: '🟢', run: goopGame, bg: 'repeating-linear-gradient(45deg, #6633cc 0 20px, #7744dd 20px 40px)', blurb: 'Drop slime blobs through the pegs. Go for the 100 buckets!', how: 'Drag along the top to aim, let go to drop. Edge buckets are worth 100! Eyeball pegs give +15.' },
    { id: 'pie', slug: 'pie-pitch', name: 'Pie Pitch', icon: '🥧', run: pieGame, bg: 'repeating-linear-gradient(45deg, #0066cc 0 20px, #1a7ae0 20px 40px)', blurb: 'Slingshot cream pies at cardboard grown-ups!', how: 'Pull back anywhere on the game and release to fling a pie. Back row = double points. Never pie Granny!' }
  ];

  function gamePage(gm) {
    return (page, ctx) => {
      ctx.setTitle(gm.name + ' - SlimeTime.com');
      frame(page, ctx, '/games', `
        <div class="st-gtitle">${gart(gm.id, 30)}<h1>${gm.name}</h1><span class="st-crumb"><span class="st-a" data-go="/">Home</span> &raquo; <span class="st-a" data-go="/games">Games</span> &raquo; ${gm.name}</span><span class="st-hibox">HIGH SCORE: <b class="st-hi">${ctx.store.get('hi.' + gm.id, 0)}</b></span></div>
        <div class="st-flashbox"></div>
        <table class="st-gfoot"><tr><td class="st-ghow"><b>HOW TO PLAY:</b> ${gm.how}</td>
        <td class="st-more"><b>More SLIME games:</b><br>${GAMES.filter(x => x !== gm).map(x => `&raquo; <span class="st-a" data-go="/games/${x.slug}">${x.name}</span>`).join('<br>')}</td></tr></table>`, 'st-gpage');
      const fb = page.querySelector('.st-flashbox');
      ctx.timeout(() => fb.scrollIntoView({ block: 'center', behavior: 'smooth' }), 500);
      ctx.flash(fb, { width: W, height: H, title: gm.name + '!', bg: gm.bg, color: '#fff' }).then(stage => {
        const S = makeStage(stage, ctx, gm.id);
        S.onHi = v => { const el = page.querySelector('.st-hi'); if (el) el.textContent = v; };
        gm.run(stage, ctx, S);
      });
    };
  }

  /* ====================== FLASH INTRO (first visit per session) ====================== */
  function intro(page, ctx) {
    ctx.setTitle('SlimeTime.com - Kids Rule!');
    page.innerHTML = `<div class="it-wrap">
      <div class="it-top"><span class="st-a it-skip">Skip Intro &gt;&gt;</span></div>
      <div class="it-stage">
        <div class="it-logo">${logo()}</div>
        <div class="it-words"><b>GET</b><b>READY</b><b>TO</b><b>GET</b><b>SLIMED!!!</b></div>
        <div class="it-load"><span>LOADING SLIMETIME... <em>0</em>%</span><div><i></i></div></div>
        <button class="st-btn big it-enter">CLICK HERE TO ENTER</button>
      </div>
      <div class="it-bot">Requires <b>FlashPlay 6</b> or higher. <span class="st-a" data-joke="flash">Get it here!</span> &nbsp;|&nbsp; <span class="st-a it-low">Low bandwidth version</span> &nbsp;|&nbsp; Sound ON! &#9835;<br><span class="st-tiny">&copy; 2003 SlimeTime Network. All Rights Reserved.</span></div>
    </div>`;
    page.classList.add('st-intro');
    const enter = (to) => { try { sessionStorage.setItem('sw.slimetime.intro', '1'); } catch (e) { } page.classList.remove('st-intro'); ctx.go(to || '/', { replace: true }); };
    page.querySelector('.it-skip').onclick = () => enter();
    page.querySelector('.it-low').onclick = () => enter('/sitemap');
    page.querySelector('.it-enter').onclick = () => { squish(ctx, 1.2); enter(); };
    ctx.on(page, 'click', e => { if (e.target.closest('[data-joke="flash"]')) popup(ctx, 'Get FlashPlay', '<p>You already have FlashPlay 6! You are SO ready. Click ENTER!</p>', 260); });
    const pct = page.querySelector('.it-load em'), bar = page.querySelector('.it-load i');
    let p = 0;
    const iv = ctx.interval(() => {
      p = Math.min(100, p + 7 + Math.floor(Math.random() * 9));
      pct.textContent = p; bar.style.width = (Math.floor(p / 10) * 10) + '%';
      if (p >= 100) { clearInterval(iv); page.querySelector('.it-wrap').classList.add('done'); }
    }, 160);
  }

  /* ====================== SITE MAP / UNDER CONSTRUCTION ====================== */
  function sitemap(page, ctx) {
    ctx.setTitle('Site Map - SlimeTime.com');
    const li = (go, t, kids) => `<li><span class="st-a" data-go="${go}">${t}</span>${kids ? `<ul>${kids}</ul>` : ''}</li>`;
    frame(page, ctx, '/sitemap', `${pageh('', 'SITE MAP', 'Lost? Find it here!')}
      <div class="st-box sm-box"><h3>EVERYTHING ON SLIMETIME.COM</h3><div class="sm-cols">
        <ul>${li('/', 'Home Page')}${li('/games', 'Games', GAMES.map(gm => li('/games/' + gm.slug, gm.name)).join(''))}${li('/shows', 'Shows')}</ul>
        <ul>${li('/gaklab', 'Slime', li('/gaklab', 'The Gak Lab') + li('/collection', 'My Slime Collection') + li('/getslimed', 'Get Slimed!'))}${li('/awards', "Kids' Pick Awards")}</ul>
        <ul>${li('/board', 'Message Board')}${li('/shop', 'The Slime Shop')}${li('/downloads', 'Downloads', '<li>Screensavers <span class="st-blink">SOON!</span></li><li>Desktop Wallpaper</li>')}<li><span class="st-a" data-joke="parents">Parents</span></li><li><span class="st-a" data-joke="privacy">Privacy Policy</span></li></ul>
      </div></div>`);
  }
  function downloads(page, ctx) {
    ctx.setTitle('Downloads - SlimeTime.com');
    frame(page, ctx, '/downloads', `${pageh('', 'DOWNLOADS', 'Screensavers & Wallpaper')}
      <div class="st-box uc-box"><div class="uc-tape">UNDER CONSTRUCTION &bull; UNDER CONSTRUCTION &bull; UNDER CONSTRUCTION</div>
      <div class="uc-in"><div class="uc-sign">!</div><div><b>THIS SECTION IS COMING SOON!</b><p>Mister Goop is still building the SlimeTime screensaver. It has flying slime buckets. It is going to be AWESOME.</p><p>Come back soon! &raquo; <span class="st-a" data-go="/">Back to Main Page</span></p></div></div>
      <div class="uc-tape">UNDER CONSTRUCTION &bull; UNDER CONSTRUCTION &bull; UNDER CONSTRUCTION</div></div>`);
  }

  /* ====================== HOME ====================== */
  const FACTS = [
    'Your nose makes about a liter of snot every day... and you swallow most of it!',
    'Hagfish can fill a whole bucket with slime in seconds to escape from sharks!',
    'Flies taste their food with their FEET. Think about that next picnic.',
    'Your stomach makes a brand new lining every few days so it doesn\'t digest itself!',
    'Earwax is a mix of dead skin, oil and sweat. Mmm, crunchy!',
    'A lot of the dust in your house is made of old dead skin flakes!',
    'Slugs have thousands of tiny teeth on their tongues!',
    'A burp is just your stomach letting out swallowed air. Say "excuse me"!'
  ];
  const JOKES = [
    ['What\'s the difference between boogers and broccoli?', 'Kids won\'t eat broccoli!'],
    ['Why did the toilet paper roll down the hill?', 'To get to the BOTTOM!'],
    ['What do you find up a clean nose?', 'Fingerprints! HA!'],
    ['What\'s green and sings?', 'Elvis Parsley!'],
    ['Why didn\'t the skeleton go to the party?', 'He had no BODY to go with!'],
    ['What has four legs and one arm?', 'A happy dog at a slime fight!']
  ];
  const SLIMERS = ['Kayla, 9', 'Marcus, 11', 'Tyler, 10', 'Brittany, 8', 'Jamal, 12', 'Ashley, 10', 'Dakota, 9', 'Kevin, 11', 'Brianna, 7', 'a real live GRANDMA', 'Sockworth (again)', 'a substitute teacher'];
  function home(page, ctx) {
    let seen = false; try { seen = !!sessionStorage.getItem('sw.slimetime.intro'); } catch (e) { seen = true; }
    if (!seen && !ctx.params.nointro) { intro(page, ctx); return; }
    const sec = (() => { const d = new Date(); return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(); })();
    let n = 41000 + Math.floor(sec * 1.37);
    let fi = dayIndex(FACTS.length), ji = 0;
    const POLL = ['Green Slime', 'Chocolate Pudding', 'Creamed Corn', 'Pickle Juice'];
    const PICKS = [
      { go: '/games/goop-drop', art: gart('goop', 96), bg: '#6633cc', kick: 'BRAND NEW GAME!', h: 'GOOP DROP', p: 'Drop gooey blobs through the peg board and splat them into the 100-point buckets!', b: 'PLAY NOW!' },
      { go: '/awards', art: BLIMP, bg: '#0066cc', kick: 'VOTING IS OPEN!', h: "KIDS' PICK AWARDS", p: 'YOU pick the winners! Favorite cartoon, grossest snack, best hero... and the losers get SLIMED!', b: 'VOTE NOW!' },
      { go: '/gaklab', art: ico('gaklab', 96, 'st-pkico'), bg: '#009900', kick: 'MAKE YOUR OWN SLIME!', h: 'THE GAK LAB', p: 'Mix colors, add gummy worms and googly eyes, then STRETCH it till it SNAPS!', b: 'GET GOOPY!' },
      { go: '/getslimed', art: ico('getslimed', 96, 'st-pkico'), bg: '#cc0066', kick: 'STEP INTO THE BOOTH!', h: 'GET SLIMED!', p: "Put YOUR name on the Wall of Slime. Mister Goop is waiting with a GIANT bucket...", b: 'SLIME ME!' },
      { go: '/games/gross-burger', art: gart('burger', 96), bg: '#ff3300', kick: 'ORDER UP!', h: 'GROSS BURGER', p: 'Sock cheese! Snot lettuce! Earwax mustard! Build the grossest burgers in town.', b: 'PLAY NOW!' }
    ];
    frame(page, ctx, '/', `
      <div class="st-col st-left">
        <div class="st-box st-meter">
          <h3>SLIME-O-METER</h3>
          <div class="st-odo"></div>
          <div class="st-meterlbl">KIDS SLIMED TODAY!</div>
          <div class="st-meterrow"><div class="st-tube"><div class="st-tube-fill"></div></div><div class="st-ticker">* Somebody just got slimed!</div></div>
          <div class="st-tapme">&raquo; tap to add YOUR splat!</div>
        </div>
        <div class="st-box st-top">
          <h3>TOP GAMES</h3>
          <ol>${GAMES.map((gm, i) => `<li data-go="/games/${gm.slug}">${gart(gm.id, 24)}<span><span class="st-a">${gm.name}</span>${i === 2 ? ' <span class="st-blink">NEW!</span>' : ''}</span></li>`).join('')}</ol>
          <div class="st-more2"><span class="st-a" data-go="/games">More Games &raquo;</span></div>
        </div>
      </div>
      <div class="st-col st-mid">
        <div class="st-picks">
          <div class="st-pickh"><span>SLIME PICKS</span><i>${PICKS.map((_, i) => `<b data-i="${i}">${i + 1}</b>`).join('')}</i></div>
          <div class="st-pickv"></div>
        </div>
        <div class="st-hosts">
          <div class="st-host">${MR_GOOP}</div>
          <div class="st-say"><b>Mister Goop says:</b> Welcome to SLIME TIME, where <u>KIDS RULE</u> and grown-ups get GOOPED! <i class="st-clk">(Click on a character to learn more!)</i></div>
          <div class="st-say st-sockjoke"><b>Sockworth:</b> <span>Psst! Tap me for a GROSS joke!</span></div>
          <div class="st-host st-sockw">${SOCKWORTH}</div>
        </div>
        <div class="st-box st-fact">
          <h3>GROSS FACT OF THE DAY</h3>
          <p class="st-fact-t">${FACTS[fi]}</p>
          <button class="st-btn st-fact-b">Another! (ew)</button>
        </div>
      </div>
      <div class="st-col st-right">
        <div class="st-box st-poll"><h3>POLL OF THE DAY</h3><p>What would YOU rather get slimed with?</p><div class="st-pollb"></div></div>
        <div class="st-box st-tv"><h3>ON TV TODAY</h3><table><tr><td>4:00</td><td>Captain Underbite</td></tr><tr><td>4:30</td><td>The Burp Patrol</td></tr><tr><td>5:00</td><td><b>Slime Fight LIVE!</b> <span class="st-blink">NEW</span></td></tr><tr><td>5:30</td><td>Ghost Gym Class</td></tr></table><div class="st-more2"><span class="st-a" data-go="/shows">Full Schedule &raquo;</span></div></div>
        <div class="st-box st-kpa" data-go="/awards"><h3>KIDS' PICK AWARDS</h3>${BLIMP}<small>Voting is OPEN! YOU decide who wins!</small><span class="st-btn">VOTE NOW!</span></div>
      </div>`, 'st-home');
    // Flash-style rotating feature
    const pv = page.querySelector('.st-pickv'), ptabs = page.querySelectorAll('.st-pickh b');
    let pi = 0, hold = 0;
    const showPick = (i) => {
      pi = (i + PICKS.length) % PICKS.length; const k = PICKS[pi];
      pv.style.backgroundColor = k.bg;
      pv.innerHTML = `<div class="st-pkart">${k.art}</div><div class="st-pktx"><em>${k.kick}</em><h2>${k.h}</h2><p>${k.p}</p><span class="st-btn big" data-go="${k.go}">${k.b}</span></div>`;
      pv.classList.remove('wipe'); void pv.offsetWidth; pv.classList.add('wipe');
      ptabs.forEach((t, j) => t.classList.toggle('on', j === pi));
    };
    showPick(0);
    ptabs.forEach(t => t.addEventListener('pointerdown', () => { hold = 3; showPick(+t.dataset.i); ctx.sfx.click(); }));
    ctx.interval(() => { if (hold > 0) { hold--; return; } showPick(pi + 1); }, 4200);

    const odo = page.querySelector('.st-odo'), tube = page.querySelector('.st-tube-fill'), tick = page.querySelector('.st-ticker');
    const drawOdo = (bump) => {
      const ds = String(n).padStart(7, '0');
      odo.style.setProperty('--n', ds.length);   // digits shrink to always fit the frame
      odo.innerHTML = ds.split('').map(d => `<i>${d}</i>`).join('');
      tube.style.height = (Math.round((20 + (n % 500) / 500 * 75) / 10) * 10) + '%';
      if (bump) { odo.classList.remove('bump'); void odo.offsetWidth; odo.classList.add('bump'); }
    };
    drawOdo();
    let k = 0;
    ctx.interval(() => {
      n += 1 + Math.floor(Math.random() * 3); drawOdo(true);
      if (++k % 3 === 0) { tick.innerHTML = `* <b>${pick(SLIMERS)}</b> just got SLIMED!`; tick.classList.remove('pop'); void tick.offsetWidth; tick.classList.add('pop'); }
    }, 1300);
    page.querySelector('.st-meter').addEventListener('pointerdown', () => { n++; drawOdo(true); ctx.sfx.splat(); });
    page.querySelector('.st-fact-b').onclick = () => { fi = (fi + 1) % FACTS.length; page.querySelector('.st-fact-t').textContent = FACTS[fi]; ctx.sfx.tone(140, 0.25, { type: 'sawtooth', slide: 70, vol: 0.12 }); };
    const sock = page.querySelector('.st-sockw'), joke = page.querySelector('.st-sockjoke span');
    let jstate = 0;
    const tell = () => {
      sock.classList.remove('talk'); void sock.offsetWidth; sock.classList.add('talk');
      if (jstate === 0) { joke.textContent = JOKES[ji][0]; jstate = 1; ctx.sfx.boing(); }
      else { joke.textContent = JOKES[ji][1]; jstate = 0; ji = (ji + 1) % JOKES.length; ctx.sfx.play('C5 C5 G4', { tempo: 380, type: 'triangle', vol: 0.15 }); }
    };
    sock.addEventListener('pointerdown', tell); page.querySelector('.st-sockjoke').addEventListener('pointerdown', tell);
    // character profile pops up in its own little window
    page.querySelector('.st-host:not(.st-sockw)').addEventListener('click', () => popup(ctx, 'Meet Mister Goop', `<div class="cp-pic">${MR_GOOP}</div><p><b>NAME:</b> Mister Goop<br><b>JOB:</b> Head Slimer<br><b>HAIR:</b> 100% slime (do not touch)<br><b>FAVE FOOD:</b> Creamed corn sandwiches<br><b>MOTTO:</b> "KIDS RULE, grown-ups DROOL!"</p>`, 260));
    // poll
    const pb = page.querySelector('.st-pollb');
    const base = [1290, 488, 211, 377];
    const drawPoll = () => {
      const v = ctx.store.get('poll', null);
      if (v == null) {
        pb.innerHTML = POLL.map((o, i) => `<label class="st-popt" data-i="${i}"><i></i>${o}</label>`).join('');
        pb.querySelectorAll('.st-popt').forEach(b => b.onclick = () => { ctx.store.set('poll', +b.dataset.i); ctx.sfx.splat(); drawPoll(); });
      } else {
        const c = base.map((b, i) => b + (i === v ? 1 : 0)), tot = c.reduce((a, b) => a + b, 0);
        pb.innerHTML = POLL.map((o, i) => `<div class="st-pres${i === v ? ' me' : ''}"><span>${o}</span><div><i style="width:${(c[i] / tot * 100).toFixed(1)}%"></i></div><b>${Math.round(c[i] / tot * 100)}%</b></div>`).join('') + `<small>${tot.toLocaleString()} votes! <span class="st-a st-pollre">vote again?</span></small>`;
        pb.querySelector('.st-pollre').onclick = () => { ctx.store.del('poll'); ctx.sfx.click(); drawPoll(); };
      }
    };
    drawPoll();
    ctx.sparkles(['#7ee81f', '#b5ff2a', '#ff9a2e']);
  }

  function gamesList(page, ctx) {
    ctx.setTitle('Games - SlimeTime.com');
    frame(page, ctx, '/games', `
      <div class="gm-intro"><b>WELCOME TO THE ARCADE!</b> 4 FREE games. No grown-ups allowed! <span class="st-blink">NEW: Goop Drop!</span> <i>Click on a game to play!</i></div>
      <div class="st-glist">${GAMES.map((gm, i) => `
        <div class="st-gcard g${i}" data-go="/games/${gm.slug}">
          ${gart(gm.id, 64)}
          <div class="st-ginfo"><b>${gm.name}</b>${i === 2 ? ' <span class="st-blink st-newtxt">NEW!</span>' : ''}<p>${gm.blurb}</p><span class="st-gbest">Your best: <b>${ctx.store.get('hi.' + gm.id, 0)}</b></span></div>
          <span class="st-play">PLAY!</span>
        </div>`).join('')}</div>
      <div class="st-also"><b>ALSO ON SLIMETIME:</b> &raquo; <span class="st-a" data-go="/gaklab">Gak Lab</span> &nbsp;&raquo; <span class="st-a" data-go="/getslimed">Get Slimed!</span> &nbsp;&raquo; <span class="st-a" data-go="/awards">Kids' Pick Awards</span> &nbsp;&raquo; <span class="st-a" data-go="/collection">My Slimes</span></div>`, 'st-gamesp');
  }

  /* ====================== GAK LAB ====================== */
  const COLORS = [
    { n: 'Slime Green', c: '#7ee81f' }, { n: 'Toxic Lime', c: '#d4ff2a' }, { n: 'Booger', c: '#a9b83a' }, { n: 'Grape Goo', c: '#9b3dff' },
    { n: 'Bubblegum', c: '#ff5fb4' }, { n: 'Blue Razz', c: '#2fb4ff' }, { n: 'Lava', c: '#ff6a00' }, { n: 'Midnight Ooze', c: '#2b2350' }
  ];
  const ADDS = [
    { k: 'glitter', e: '✨', n: 'Glitter' }, { k: 'glow', e: '💡', n: 'Glow' }, { k: 'worms', e: '🪱', n: 'Gummy Worms' },
    { k: 'eyes', e: '👀', n: 'Googly Eyes' }, { k: 'bubbles', e: '🫧', n: 'Bubbles' }, { k: 'teeth', e: '🦷', n: 'Lost Teeth' }
  ];
  const NAME_A = ['Captain', "Lil'", 'Mega', 'Sir', 'Princess', 'Doctor', 'Big', 'Gooey', 'Super', 'Baby'];
  const NAME_B = ['Snotblob', 'Gloop', 'Oozy', 'Sludgemuffin', 'Gunkster', 'Wobbles', 'Boogerella', 'Splorch', 'Jigglepants', 'Goober'];
  const randName = () => pick(NAME_A) + ' ' + pick(NAME_B);

  function drawGak(g, pts, rec, t, look, k = 1) {
    let cx = 0, cy = 0; pts.forEach(p => { cx += p.x; cy += p.y; }); cx /= pts.length; cy /= pts.length;
    const N = pts.length, R = 78 * k, P = pts.map(p => [p.x, p.y]);
    const at = (a, f) => { const i = Math.round((((a % TAU) + TAU) % TAU) / TAU * N) % N; const p = pts[i]; return [cx + (p.x - cx) * f, cy + (p.y - cy) * f]; };
    const c1 = COLORS[rec.cols[0]].c, c2 = rec.cols[1] != null ? COLORS[rec.cols[1]].c : null;
    const A = rec.adds || {};
    g.save();
    if (A.glow) { g.shadowColor = c1; g.shadowBlur = 30 * k + Math.sin(t * 3) * 8 * k; }
    g.fillStyle = c1; g.beginPath(); smoothCv(g, P); g.fill();
    g.restore();
    g.save(); g.beginPath(); smoothCv(g, P); g.clip();
    if (c2) {
      g.strokeStyle = c2; g.lineCap = 'round'; g.lineWidth = 13 * k;
      for (let j = 0; j < 4; j++) {
        g.beginPath();
        for (let s = 0; s <= 20; s++) {
          const u = s / 20, a = u * 5 + j * 1.6 + t * 0.4, rr = R * (0.15 + u * 0.95);
          const x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * 0.9;
          s ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.stroke();
      }
    }
    const sh = g.createRadialGradient(cx - R * .3, cy - R * .4, R * .1, cx, cy, R * 1.4);
    sh.addColorStop(0, 'rgba(255,255,255,.35)'); sh.addColorStop(0.5, 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.35)');
    g.fillStyle = sh; g.fillRect(cx - R * 3, cy - R * 3, R * 6, R * 6);
    const Rn = rng(rec.seed || 1);
    if (A.bubbles) { g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 1.5 * k; for (let i = 0; i < 9; i++) { const [x, y] = at(Rn() * TAU, Rn() * 0.8); g.beginPath(); g.arc(x, y, (2 + Rn() * 6) * k, 0, TAU); g.stroke(); } }
    if (A.worms) for (let i = 0; i < 4; i++) { const [x, y] = at(Rn() * TAU, 0.3 + Rn() * 0.5); g.save(); g.translate(x, y); g.rotate(Rn() * 6); emo(g, '🪱', 0, 0, 22 * k); g.restore(); }
    if (A.teeth) for (let i = 0; i < 3; i++) { const [x, y] = at(Rn() * TAU, 0.3 + Rn() * 0.5); emo(g, '🦷', x, y, 16 * k); }
    if (A.glitter) for (let i = 0; i < 40; i++) {
      const [x, y] = at(Rn() * TAU, Rn() * 0.9), s = (1.5 + Rn() * 2.5) * k * (0.6 + 0.4 * Math.sin(t * 5 + i));
      g.fillStyle = ['#fff', '#fff6a0', '#ffd0f5', '#c8f4ff'][i % 4];
      g.beginPath(); g.moveTo(x, y - s * 2); g.lineTo(x + s * .5, y); g.lineTo(x, y + s * 2); g.lineTo(x - s * .5, y); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(x - s * 2, y); g.lineTo(x, y + s * .5); g.lineTo(x + s * 2, y); g.lineTo(x, y - s * .5); g.closePath(); g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.ellipse(cx - R * .35, cy - R * .45, R * .22, R * .1, -0.5, 0, TAU); g.fill();
    g.restore();
    g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3 * k; g.beginPath(); smoothCv(g, P); g.stroke();
    if (A.eyes) {
      [[-1.95, 0.42], [-1.2, 0.45]].forEach(([a, f], i) => {
        const [x, y] = at(a, f), er = (i ? 12 : 14) * k;
        g.fillStyle = '#fff'; g.strokeStyle = '#222'; g.lineWidth = 2 * k; g.beginPath(); g.arc(x, y, er, 0, TAU); g.fill(); g.stroke();
        let dx = 0, dy = er * 0.4;
        if (look) { const d = Math.hypot(look.x - x, look.y - y) || 1; dx = (look.x - x) / d * er * 0.45; dy = (look.y - y) / d * er * 0.45; }
        else { dx = Math.sin(t * 2 + i) * er * .4; }
        g.fillStyle = '#111'; g.beginPath(); g.arc(x + dx, y + dy, er * 0.5, 0, TAU); g.fill();
      });
    }
  }
  function ringPts(N, cx, cy, R) { return Array.from({ length: N }, (_, i) => { const a = i / N * TAU; return { a, x: cx + Math.cos(a) * R, y: cy + Math.sin(a) * R, vx: 0, vy: 0 }; }); }

  function gakLab(page, ctx) {
    ctx.setTitle('Gak Lab - SlimeTime.com');
    const rec = { cols: [0], adds: {}, seed: (Math.random() * 1e9) | 0 };
    let best = 0;
    frame(page, ctx, '/gaklab', `
      <div class="gk-wrap">
        <div class="st-box gk-l">
          <h3>1. PICK COLORS <small>(mix 2!)</small></h3>
          <div class="gk-cols">${COLORS.map((c, i) => `<button class="gk-col" data-i="${i}" style="--c:${c.c}" title="${c.n}"><i></i></button>`).join('')}</div>
          <h3>2. GROSS ADD-INS</h3>
          <div class="gk-adds">${ADDS.map(a => `<button class="gk-add" data-k="${a.k}"><i>${a.e}</i><small>${a.n}</small></button>`).join('')}</div>
        </div>
        <div class="gk-tank"><div class="gk-tankh">THE GAK LAB <small>Slime-O-Tron 3000</small> <span>&#9679; ON</span></div><canvas width="360" height="250"></canvas><div class="gk-tip">POKE it! PULL it! STRETCH it!</div></div>
        <div class="st-box gk-r">
          <h3>3. NAME IT!</h3>
          <div class="gk-name"><input type="text" maxlength="18" placeholder="Name your slime..."><button class="gk-dice" title="Random name">?</button></div>
          <div class="gk-stat">Mixing: <b class="gk-mix"></b></div>
          <div class="gk-stat">Stretch record: <b class="gk-str">0</b> in.</div>
          <div class="gk-stat">Gross-o-meter: <b class="gk-gross"></b></div>
          <button class="st-btn big gk-save">JAR IT!</button>
          <div class="st-a gk-coll" data-go="/collection">My Slime Collection (${ctx.store.get('jars', []).length}) &raquo;</div>
          <div class="gk-more">More SLIME: <span class="st-a" data-go="/getslimed">Get Slimed!</span></div>
        </div>
      </div>`, 'st-lab');

    const cv = page.querySelector('.gk-tank canvas'), g = cv.getContext('2d');
    const CX = 180, CY = 128, R0 = 74, N = 28, L0 = 2 * R0 * Math.sin(Math.PI / N);
    const P = ringPts(N, CX, CY, R0);
    let grab = -1, gp = null, downT = 0, moved = 0, look = null, T = 0, lastSq = 0;
    const cbtns = page.querySelectorAll('.gk-col'), abtns = page.querySelectorAll('.gk-add');
    const grossEl = page.querySelector('.gk-gross');
    function sync() {
      cbtns.forEach(b => b.classList.toggle('on', rec.cols.includes(+b.dataset.i)));
      abtns.forEach(b => b.classList.toggle('on', !!rec.adds[b.dataset.k]));
      const gross = 1 + Object.keys(rec.adds).filter(k => rec.adds[k]).length + (rec.cols.some(c => c === 2 || c === 7) ? 2 : 0);
      const lv = Math.min(5, Math.ceil(gross / 1.6));
      grossEl.innerHTML = `<span class="gk-bar">${Array.from({ length: 5 }, (_, i) => `<i class="${i < lv ? 'on' : ''}"></i>`).join('')}</span> <small>${['Clean-ish', 'Icky', 'Gross', 'Very Gross', 'TOTALLY GROSS', 'BARF-TASTIC!'][Math.min(5, Math.floor(gross / 1.5))]}</small>`;
      page.querySelector('.gk-mix').textContent = rec.cols.map(c => COLORS[c].n).join(' + ');
      page.querySelector('.gk-tank').classList.toggle('dark', !!rec.adds.glow);
    }
    cbtns.forEach(b => b.onclick = () => {
      const i = +b.dataset.i;
      if (rec.cols.includes(i)) { if (rec.cols.length > 1) rec.cols = rec.cols.filter(c => c !== i); }
      else { rec.cols.push(i); if (rec.cols.length > 2) rec.cols.shift(); }
      squish(ctx, 0.9 + Math.random() * 0.4); jiggle(160); sync();
    });
    abtns.forEach(b => b.onclick = () => {
      rec.adds[b.dataset.k] = !rec.adds[b.dataset.k];
      if (rec.adds[b.dataset.k]) { ctx.sfx.sparkle(); jiggle(220); } else ctx.sfx.click();
      sync();
    });
    const inp = page.querySelector('.gk-name input');
    page.querySelector('.gk-dice').onclick = () => { inp.value = randName(); ctx.sfx.boing(); };
    page.querySelector('.gk-save').onclick = () => {
      const name = (inp.value.trim() || randName()).slice(0, 18);
      inp.value = name;
      const jars = ctx.store.get('jars', []);
      jars.unshift({ cols: rec.cols.slice(), adds: Object.assign({}, rec.adds), seed: rec.seed, name, stretch: best, t: Date.now() });
      ctx.store.set('jars', jars.slice(0, 30));
      ctx.sfx.splat(); ctx.timeout(() => ctx.sfx.win(), 200);
      ctx.toast(`&#129529; <b>${esc(name)}</b> was jarred! See it in My Slimes.`);
      ctx.award('gak', '🧪', 'Gak Lab Scientist');
      page.querySelector('.gk-coll').innerHTML = `My Slime Collection (${Math.min(30, jars.length)}) &raquo;`;
      jiggle(400);
      rec.seed = (Math.random() * 1e9) | 0; inp.value = '';
    };
    function jiggle(f) { P.forEach((p, i) => { const s = i % 2 ? 1 : -1; p.vx += Math.cos(p.a) * f * s * rnd(.5, 1); p.vy += Math.sin(p.a) * f * s * rnd(.5, 1); }); }
    function nearest(x, y) { const a = Math.atan2(y - CY, x - CX); return Math.round((((a % TAU) + TAU) % TAU) / TAU * N) % N; }

    const loc = e => { const p = ctx.toLocal(cv, e), k = cv.width / (cv.offsetWidth || cv.width); return { x: p.x * k, y: p.y * k }; };
    cv.addEventListener('pointerdown', e => {
      const p = loc(e); look = p;
      if (Math.hypot(p.x - CX, p.y - CY) < R0 * 1.45) {
        grab = nearest(p.x, p.y); gp = p; downT = performance.now(); moved = 0;
        try { cv.setPointerCapture(e.pointerId); } catch (er) { }
        squish(ctx, 1.4);
      }
    });
    cv.addEventListener('pointermove', e => {
      const p = loc(e); look = p;
      if (grab < 0) return;
      moved += Math.hypot(p.x - gp.x, p.y - gp.y); gp = p;
      let dx = p.x - CX, dy = p.y - CY; const d = Math.hypot(dx, dy);
      const st = Math.max(0, d - R0);
      if (st > best) { best = Math.round(st); page.querySelector('.gk-str').textContent = Math.round(best / 10); }
      const now = performance.now();
      if (now - lastSq > 70 && moved > 6) { lastSq = now; ctx.sfx.tone(140 + st * 3, 0.06, { type: 'sine', slide: 100 + st * 2, vol: 0.07 }); }
      if (d > 205) { grab = -1; ctx.sfx.boing(); ctx.toast('&#128165; <b>SNAP!</b> Your slime snapped back!'); }
    });
    const up = () => {
      if (grab < 0) return;
      if (moved < 8 && performance.now() - downT < 400) {
        const gi = grab;
        P.forEach((p, i) => { let di = Math.abs(i - gi); di = Math.min(di, N - di); const f = Math.max(0, 1 - di / 5); p.vx -= Math.cos(p.a) * 420 * f; p.vy -= Math.sin(p.a) * 420 * f; });
        ctx.sfx.tone(320, 0.12, { type: 'sine', slide: 90, vol: 0.2 });
      } else ctx.sfx.boing();
      grab = -1;
    };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerleave', () => { if (grab < 0) look = null; });

    ctx.raf((dt) => {
      T += dt;
      const sub = 6, h = dt / sub;
      for (let s = 0; s < sub; s++) {
        for (let i = 0; i < N; i++) {
          const p = P[i];
          if (i === grab) { p.x += (clamp(gp.x, 4, 356) - p.x) * 0.5; p.y += (clamp(gp.y, 4, 246) - p.y) * 0.5; p.vx = p.vy = 0; continue; }
          const rr = R0 * (1 + 0.025 * Math.sin(T * 2.4 + p.a * 2) + 0.015 * Math.sin(T * 3.3 - p.a * 3));
          let fx = (CX + Math.cos(p.a) * rr - p.x) * 30, fy = (CY + Math.sin(p.a) * rr - p.y) * 30;
          for (const j of [(i + 1) % N, (i + N - 1) % N]) {
            const q = P[j], dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy) || 1, f = (d - L0) * 260;
            fx += dx / d * f; fy += dy / d * f;
          }
          p.vx += (fx - p.vx * 3.2) * h; p.vy += (fy - p.vy * 3.2) * h;
        }
        for (let i = 0; i < N; i++) if (i !== grab) { P[i].x += P[i].vx * h; P[i].y += P[i].vy * h; }
      }
      g.clearRect(0, 0, 360, 250);
      if (rec.adds.glow) { g.fillStyle = 'rgba(0,0,0,.0)'; }
      g.fillStyle = 'rgba(0,0,0,.18)'; g.beginPath(); g.ellipse(CX, 228, 90, 12, 0, 0, TAU); g.fill();
      drawGak(g, P, rec, T, look);
    });
    sync();
  }

  function collection(page, ctx) {
    ctx.setTitle('My Slime Collection - SlimeTime.com');
    const jars = ctx.store.get('jars', []);
    frame(page, ctx, '/collection', `
      ${pageh('collection', 'MY SLIME COLLECTION', `${jars.length} jar${jars.length === 1 ? '' : 's'} of pure goo`)}
      ${jars.length ? `<div class="sc-shelf">${jars.map((j, i) => `
        <div class="sc-jar" data-i="${i}">
          <div class="sc-glass"><canvas width="150" height="110"></canvas><div class="sc-lid"></div></div>
          <b>${esc(j.name)}</b>
          <small>${j.cols.map(c => COLORS[c].n).join(' + ')}${Object.keys(j.adds).filter(k => j.adds[k]).length ? ' + ' + Object.keys(j.adds).filter(k => j.adds[k]).map(k => ADDS.find(a => a.k === k).n).join(', ') : ''}</small>
          <small>Stretch: ${Math.round((j.stretch || 0) / 10)} in. &bull; ${new Date(j.t).getMonth() + 1}/${new Date(j.t).getDate()}/03</small>
          <button class="sc-del" title="Pour it out">X</button>
        </div>`).join('')}</div>` : `<div class="st-box sc-empty"><h3>UH OH!</h3><p>Your shelf is EMPTY! No slime at all! That's... actually kinda gross in its own way.</p><span class="st-btn big" data-go="/gaklab">Go to the Gak Lab!</span></div>`}
      <p class="sc-hint">Tap a jar to squish it! &nbsp;&raquo; <span class="st-a" data-go="/gaklab">Make another slime</span></p>`, 'st-coll');
    const items = [...page.querySelectorAll('.sc-jar')].map(el => {
      const i = +el.dataset.i;
      return { el, j: jars[i], g: el.querySelector('canvas').getContext('2d'), P: ringPts(22, 75, 56, 40), amp: 0, ph: Math.random() * 6 };
    });
    items.forEach(it => {
      it.el.addEventListener('pointerdown', e => {
        if (e.target.closest('.sc-del')) return;
        it.amp = 1; squish(ctx, 0.8 + Math.random() * 0.6);
        it.el.classList.remove('sq'); void it.el.offsetWidth; it.el.classList.add('sq');
      });
      it.el.querySelector('.sc-del').onclick = async () => {
        if (await ctx.confirm(`Pour <b>${esc(it.j.name)}</b> down the drain? GLUG GLUG!`)) {
          const all = ctx.store.get('jars', []); all.splice(+it.el.dataset.i, 1); ctx.store.set('jars', all);
          ctx.sfx.whoosh(); ctx.go('/collection', { replace: true });
        }
      };
    });
    let T = 0;
    if (items.length) ctx.raf(dt => {
      T += dt;
      for (const it of items) {
        it.amp *= Math.pow(0.08, dt);
        it.P.forEach((p, i) => { const r = 40 * (1 + 0.03 * Math.sin(T * 2 + p.a * 2 + it.ph) + 0.02 * Math.sin(T * 2.7 - p.a * 3) + it.amp * 0.18 * Math.sin(T * 18 + p.a * 4)); p.x = 75 + Math.cos(p.a) * r; p.y = 56 + Math.sin(p.a) * r * (1 - it.amp * 0.1); });
        it.g.clearRect(0, 0, 150, 110);
        drawGak(it.g, it.P, it.j, T + it.ph, null, 40 / 78);
      }
    });
  }

  /* ====================== KIDS' PICK AWARDS ====================== */
  const CATS = [
    { n: 'Favorite Cartoon', o: [['🦷', 'Captain Underbite'], ['🐹', 'Space Hamsters 3000'], ['💨', 'The Burp Patrol'], ['👻', 'Ghost Gym Class']] },
    { n: 'Favorite Gross Snack', o: [['🪱', 'Worm Pudding Cups'], ['🥒', 'Pickle Pops'], ['🍗', 'Mystery Meat Nuggets'], ['👅', 'Blue Tongue Taffy']] },
    { n: 'Favorite Video Game Hero', o: [['🐸', 'Turbo Toad'], ['👵', 'Ninja Grandma'], ['🦝', 'Robo-Raccoon'], ['👑', 'Princess Thunderpants']] },
    { n: 'Best Way to Get Messy', o: [['🟫', 'Mud Pit'], ['🍝', 'Food Fight'], ['🎈', 'Water Balloons'], ['🟢', 'SLIME!!!']] }
  ];
  function awards(page, ctx) {
    ctx.setTitle("Kids' Pick Awards - SlimeTime.com");
    frame(page, ctx, '/awards', `
      <div class="kp-top">${BLIMP}<div><h1>THE 2003 KIDS' PICK AWARDS!</h1><p>YOU pick the winners! Losers get... <b>SLIMED!</b> Tap your faves!</p></div><div class="kp-cnt">VOTES SO FAR<b>${(48211 + dayIndex(900)).toLocaleString()}</b></div></div>
      <div class="kp-grid">${CATS.map((c, i) => `<div class="st-box kp-cat" data-c="${i}"><h3>${c.n}</h3><div class="kp-opts"></div></div>`).join('')}</div>
      <div class="kp-done"></div>`, 'st-kp');
    const R = rng(77);
    const base = CATS.map(c => c.o.map(() => 300 + Math.floor(R() * 2200)));
    const votes = ctx.store.get('votes', {});
    function drawCat(i) {
      const box = page.querySelector(`.kp-cat[data-c="${i}"] .kp-opts`), c = CATS[i], v = votes[i];
      if (v == null) {
        box.innerHTML = c.o.map((o, j) => `<button class="kp-opt" data-j="${j}"><i></i>${o[1]}</button>`).join('');
        box.querySelectorAll('.kp-opt').forEach(b => b.onclick = () => {
          votes[i] = +b.dataset.j; ctx.store.set('votes', votes); ctx.sfx.splat();
          drawCat(i); checkDone(true);
        });
      } else {
        const cnt = base[i].map((b, j) => b + (j === v ? 1 : 0)), tot = cnt.reduce((a, b) => a + b, 0), mx = Math.max(...cnt);
        box.innerHTML = c.o.map((o, j) => `<div class="kp-res${j === v ? ' me' : ''}"><span>${j === v ? '&#10004; ' : ''}${o[1]}${cnt[j] === mx ? ' <em class="kp-win">&#9733;WINNING</em>' : ''}</span><div><b style="--w:${(cnt[j] / tot * 100).toFixed(1)}%"></b></div><em>${Math.round(cnt[j] / tot * 100)}%</em></div>`).join('');
        requestAnimationFrame(() => box.querySelectorAll('.kp-res b').forEach(b => b.classList.add('go')));
      }
    }
    function checkDone(fresh) {
      const n = Object.keys(votes).length, el = page.querySelector('.kp-done');
      if (n >= CATS.length) {
        el.innerHTML = `<div class="st-box kp-thanks"><b class="st-blink">&#9733;</b> <b>YOU VOTED IN EVERY CATEGORY!</b> You're an official Kids' Pick Voter! <button class="st-btn kp-reset">Change my votes</button></div>`;
        el.querySelector('.kp-reset').onclick = () => { ctx.store.del('votes'); ctx.go('/awards', { replace: true }); };
        if (fresh) { ctx.confetti(80); ctx.sfx.win(); ctx.award('vote', '🏆', "Kids' Pick Voter"); }
      } else el.innerHTML = `<p class="kp-left">${CATS.length - n} categor${CATS.length - n === 1 ? 'y' : 'ies'} left to vote!</p>`;
    }
    CATS.forEach((_, i) => drawCat(i));
    checkDone(false);
  }

  /* ====================== GET SLIMED ====================== */
  const FACES = ['😀', '😎', '🤓', '😜', '🥸', '🤠', '🐵', '👽'];
  const FLAVS = [{ n: 'Classic Green', c: '#7ee81f', d: '#3f9a0b' }, { n: 'Grape', c: '#a64dff', d: '#5a1a9c' }, { n: 'Orange Ooze', c: '#ff8a1a', d: '#b34d00' }, { n: 'Pink Goo', c: '#ff6fb5', d: '#b3165f' }];
  function getSlimed(page, ctx) {
    ctx.setTitle('Get Slimed! - SlimeTime.com');
    let face = 0, flav = 0, busy = false;
    const wall = ctx.store.get('wall', []);
    const d = new Date(), date = `${d.getMonth() + 1}/${d.getDate()}/2003`;
    frame(page, ctx, '/getslimed', `
      <div class="gs-wrap">
        <div class="st-box gs-form">
          <h3>${ico('getslimed', 16)} GET SLIMED!</h3>
          <p>Step into Mister Goop's official <b>Slime Booth</b>!</p>
          <div class="gs-row"><label>Name:</label><input class="gs-name" type="text" maxlength="14" placeholder="Your name here"></div>
          <div class="gs-row gs-rowf"><label>Face:</label><div class="gs-faces">${FACES.map((f, i) => `<button data-i="${i}">${f}</button>`).join('')}</div></div>
          <div class="gs-row"><label>Slime:</label><div class="gs-flavs">${FLAVS.map((f, i) => `<button data-i="${i}" style="--c:${f.c}" title="${f.n}"></button>`).join('')}</div></div>
          <button class="st-btn big gs-go">SLIME ME!</button>
        </div>
        <div class="gs-booth">
          <div class="gs-card">
            <div class="gs-photo">
              <div class="gs-burst"></div>
              <div class="gs-person"><div class="gs-face">${FACES[0]}</div><div class="gs-body"></div></div>
              <canvas width="280" height="200"></canvas>
              <div class="gs-bucket"><svg viewBox="0 0 80 60"><path d="M6 6 H74 L64 56 H16 Z" fill="#b9c2cc" stroke="#333" stroke-width="4"/><path d="M8 14 H72" stroke="#7d8a96" stroke-width="5"/><ellipse cx="40" cy="7" rx="34" ry="6" fill="#7ee81f" stroke="#333" stroke-width="3" class="gs-bfill"/></svg></div>
              <div class="gs-count"></div>
              <div class="gs-flash"></div>
              <div class="gs-stamp">SLIMED!</div>
            </div>
            <div class="gs-plate"><b class="gs-pname">YOUR NAME HERE</b><small>SlimeTime Slime Booth &bull; ${date}</small></div>
          </div>
        </div>
        <div class="st-box gs-wall"><h3>WALL OF SLIME</h3><ul>${wall.length ? wall.map(w => `<li>${w.f} <b>${esc(w.n)}</b></li>`).join('') : '<li class="gs-none">Nobody yet! Be the first!</li>'}</ul></div>
      </div>`, 'st-gs');
    const $ = s => page.querySelector(s);
    const cv = $('.gs-photo canvas'), g = cv.getContext('2d'), card = $('.gs-card'), photo = $('.gs-photo');
    const nameIn = $('.gs-name');
    const paint = () => {
      page.querySelectorAll('.gs-faces button').forEach(b => b.classList.toggle('on', +b.dataset.i === face));
      page.querySelectorAll('.gs-flavs button').forEach(b => b.classList.toggle('on', +b.dataset.i === flav));
      $('.gs-bfill').setAttribute('fill', FLAVS[flav].c);
    };
    page.querySelectorAll('.gs-faces button').forEach(b => b.onclick = () => { if (busy) return; face = +b.dataset.i; $('.gs-face').textContent = FACES[face]; ctx.sfx.pop(); paint(); reset(); });
    page.querySelectorAll('.gs-flavs button').forEach(b => b.onclick = () => { if (busy) return; flav = +b.dataset.i; squish(ctx); paint(); reset(); });
    nameIn.placeholder = 'Your name (or skip it!)';
    nameIn.addEventListener('input', () => { $('.gs-pname').textContent = (nameIn.value.trim() || 'YOUR NAME HERE').toUpperCase(); });
    function reset() { photo.classList.remove('tip', 'done', 'pour'); g.clearRect(0, 0, 280, 200); $('.gs-face').textContent = FACES[face]; }
    let sim = null;
    $('.gs-go').onclick = () => {
      if (busy) return;
      // no keyboard needed: a blank name gets a random slime-y one
      if (!nameIn.value.trim()) nameIn.value = pick(['Gooey Kid', 'Slimer X', 'Snotrocket', 'Mystery Kid', 'Captain Ick', 'Sludge Pup']);
      const name = nameIn.value.trim();
      busy = true; reset(); nameIn.blur();
      card.scrollIntoView({ block: 'center', behavior: 'smooth' });
      $('.gs-pname').textContent = name.toUpperCase();
      const cnt = $('.gs-count');
      [3, 2, 1].forEach((n, i) => ctx.timeout(() => { cnt.textContent = n; cnt.classList.remove('pop'); void cnt.offsetWidth; cnt.classList.add('pop'); ctx.sfx.tone(i === 2 ? 880 : 660, 0.12, { type: 'square', vol: 0.1 }); }, i * 600));
      ctx.timeout(() => { cnt.textContent = ''; photo.classList.add('tip'); $('.gs-face').textContent = '😱'; ctx.sfx.whoosh(); }, 1800);
      ctx.timeout(() => {
        photo.classList.add('pour'); ctx.sfx.splat(); ctx.timeout(() => ctx.sfx.splat(), 180);
        $('.gs-face').textContent = '😝';
        const F = FLAVS[flav], R = rng((Math.random() * 1e9) | 0);
        const dr = Array.from({ length: 13 }, (_, i) => ({ x: 66 + i * 11.5 + R() * 4, w: 5 + R() * 6, L: 10 + R() * 60 }));
        const goo = Goo(280, 200);
        goo.burst(105, 110, { n: 18, dir: Math.PI * 1.1, spread: 0.5, speed: 240, color: F.c, floor: 196, max: 6 });
        goo.burst(175, 110, { n: 18, dir: -0.1, spread: 0.5, speed: 240, color: F.c, floor: 196, max: 6 });
        let t = 0;
        card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake');
        if (sim) sim();
        sim = ctx.raf(dt => {
          t += dt; goo.update(dt);
          g.clearRect(0, 0, 280, 200);
          const e = Math.min(1, t / 0.35), cy = 12 + 50 * (1 - Math.pow(1 - e, 3)), wl = 118 - 58 * e, wr = 162 + 58 * e;
          g.fillStyle = F.c; g.strokeStyle = F.d; g.lineWidth = 3; g.lineJoin = 'round';
          g.beginPath(); g.moveTo(112, 0); g.lineTo(168, 0); g.quadraticCurveTo(wr + 14, cy * 0.4, wr, cy);
          for (let i = dr.length - 1; i >= 0; i--) {
            const q = dr[i]; if (q.x + q.w > wr - 2 || q.x < wl + 2) continue;
            const l = q.L * Math.min(1, Math.max(0, (t - 0.2) / 1.6)), y0 = cy + Math.sin(i * 2.1) * 3;
            g.lineTo(q.x + q.w, y0); g.lineTo(q.x + q.w, y0 + l); g.arc(q.x + q.w / 2, y0 + l, q.w / 2, 0, Math.PI); g.lineTo(q.x, y0);
          }
          g.lineTo(wl, cy); g.quadraticCurveTo(wl - 14, cy * 0.4, 112, 0); g.closePath(); g.fill(); g.stroke();
          if (t < 0.6) { g.fillRect(122, 0, 36, cy); }
          g.fillStyle = 'rgba(255,255,255,.45)'; g.beginPath(); g.ellipse(110, cy * 0.5, 22, 6, -0.2, 0, TAU); g.fill();
          goo.draw(g);
          if (t > 2.5) return false;
        });
      }, 2050);
      ctx.timeout(() => {
        photo.classList.add('done'); ctx.sfx.tone(2000, 0.08, { type: 'sine', vol: 0.15 }); ctx.sfx.noise(0.3, { freq: 4000, vol: 0.12 });
        ctx.timeout(() => { ctx.sfx.win(); ctx.confetti(40); }, 300);
        ctx.award('slimed', '💚', 'Officially Slimed!');
        const w = ctx.store.get('wall', []); w.unshift({ n: name, f: FACES[face] }); ctx.store.set('wall', w.slice(0, 6));
        page.querySelector('.gs-wall ul').innerHTML = w.slice(0, 6).map(x => `<li>${x.f} <b>${esc(x.n)}</b></li>`).join('');
        busy = false;
      }, 3300);
    };
    paint();
  }

  function notFound(page, ctx) {
    ctx.setTitle('404 SLIMED - SlimeTime.com');
    frame(page, ctx, '', `<div class="st-box st-404"><h3>ERROR 404 - FILE NOT FOUND</h3><div class="st-404n">4<span>0</span>4</div><h2>THIS PAGE GOT SLIMED!</h2><p>Mister Goop dumped a bucket of slime on it and now nobody can find it. Sorry!</p><span class="st-btn big" data-go="/">Back to SlimeTime!</span></div>`);
  }


  /* ====================== SHOWS ====================== */
  const SHOWS = [
    { n: 'Captain Underbite', t: 'Mon-Fri 4:00', c: '#ff6600', d: 'A superhero whose only power is a REALLY big underbite. He uses it to open pickle jars for justice.' },
    { n: 'The Burp Patrol', t: 'Mon-Fri 4:30', c: '#009900', d: 'Four kids, one skateboard, and the loudest burps in Slimeville. Today: the Burp-Off of the Century!' },
    { n: 'Slime Fight LIVE!', t: 'Fridays 5:00', c: '#6633cc', d: 'Two teams. One giant tank of slime. ZERO rules. Hosted by Mister Goop himself!', isNew: true },
    { n: 'Ghost Gym Class', t: 'Mon-Fri 5:30', c: '#0066cc', d: 'The gym teacher is a ghost and dodgeball goes right through him. Spooky AND sporty!' },
    { n: 'Space Hamsters 3000', t: 'Sat 9:00am', c: '#cc0066', d: 'Hamsters. In space. In the year 3000. They run on the wheel to power the ship. Do we need to say more?' },
    { n: "Sockworth's Laundry Hour", t: 'Sun 8:00am', c: '#ff3300', d: 'Sockworth reads letters from viewers, from inside the washing machine. Spin cycle at the end!' }
  ];
  function shows(page, ctx) {
    ctx.setTitle('Shows - SlimeTime.com');
    frame(page, ctx, '/shows', `
      ${pageh('shows', 'SLIMETIME SHOWS', 'Only on SlimeTime TV!')}
      <div class="sh-grid">${SHOWS.map((x, i) => `<div class="st-box sh-show"><h3 style="background:${x.c}">${x.n}${x.isNew ? ' <span class="st-blink">NEW!</span>' : ''}</h3>
        <div class="sh-row"><div class="sh-tv" data-show="${i}" style="--c:${x.c}"><b>${x.n.split(' ').map(w => w[0]).join('')}</b></div><div><p>${x.d}</p><span class="sh-time">${x.t}</span> <span class="st-a" data-joke="tv">schedule</span></div></div></div>`).join('')}</div>
      <p class="sc-hint"><b>Click on a TV to learn more about the show!</b> Psst! Ask your grown-up to set the VCR. &raquo; <span class="st-a" data-go="/games">Play SlimeTime Games</span></p>`);
    page.querySelectorAll('.sh-tv').forEach(tv => tv.addEventListener('click', () => {
      const x = SHOWS[+tv.dataset.show];
      popup(ctx, x.n, `<div class="sh-pop" style="--c:${x.c}"><b>${x.n}</b></div><p>${x.d}</p><p><b>ON:</b> ${x.t} on SlimeTime TV</p><p class="st-tiny">Episode guide coming soon!</p>`, 280);
    }));
  }

  /* ====================== MESSAGE BOARD ====================== */
  const POSTS = [
    ['SLIME RULEZ!!!!!!!!', 'xXSlimeKidXx', 47, '2:14pm'], ['who else got slimed in the booth?? i did 3 times lol', 'goopgirl91', 22, '1:52pm'],
    ['GOOP DROP CHEATS (no really)', 'tyler_rox', 88, '1:30pm'], ['captain underbite is the BEST show ever', 'underbitefan', 15, '12:09pm'],
    ['what is the grossest burger u made', 'burgerqueen', 31, '11:45am'], ['i voted 4 ninja grandma', 'kayla_9', 9, '11:02am']
  ];
  const QUICK = ['SLIME RULEZ!!!', 'first!!!', 'who wants to be my buddy?', 'Mister Goop is so funny lol', 'i got 100 in goop drop!!', 'GROSS!!!! (in a good way)'];
  function board(page, ctx) {
    ctx.setTitle('Message Board - SlimeTime.com');
    const mine = ctx.store.get('posts', []);
    frame(page, ctx, '/board', `
      <div class="mb-crumb"><b>SlimeTime Boards</b> &raquo; <span class="st-a">General Slime Talk</span> &nbsp; <span class="st-tiny">(${(1412 + mine.length).toLocaleString()} posts &bull; 37 kids online)</span></div>
      <div class="mb-wrap">
        <div class="mb-scroll"><table class="mb-t"><tr><th>Topic</th><th>Posted by</th><th>Replies</th><th>Last post</th></tr>
        ${[...mine.map(m => [m.t, m.by, 0, 'just now', 1]), ...POSTS].map((r, i) => `<tr class="${i % 2 ? 'odd' : ''}${r[4] ? ' me' : ''}"><td>${r[4] ? '<span class="st-blink">NEW</span> ' : ''}<span class="st-a">${esc(r[0])}</span></td><td>${esc(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td></tr>`).join('')}</table></div>
        <div class="st-box mb-post"><h3>POST A MESSAGE</h3><p>Pick a Quick Post:</p><div class="mb-q">${QUICK.map((q, i) => `<button class="st-btn" data-i="${i}">${q}</button>`).join('')}</div><p class="st-tiny">Moderators read every post. No phone numbers or addresses!</p></div>
      </div>`);
    page.querySelectorAll('.mb-q button').forEach(b => b.onclick = () => {
      const all = ctx.store.get('posts', []); all.unshift({ t: QUICK[+b.dataset.i], by: 'You!' }); ctx.store.set('posts', all.slice(0, 5));
      ctx.sfx.ding(); ctx.go('/board', { replace: true });
    });
  }

  /* ====================== SHOP ====================== */
  const ITEMS = [
    { n: 'Official Gak Tub', p: '$4.99', c: '#66ff00', d: 'It makes the NOISE. You know the noise.' },
    { n: 'Slime Blaster 2000', p: '$19.99', c: '#33ccff', d: 'Squirt slime up to 20 feet! (Grown-ups: sorry.)' },
    { n: 'KIDS RULE! T-Shirt', p: '$12.99', c: '#ff6600', d: 'Glow-in-the-dark letters. Sizes S, M, L.' },
    { n: 'Sockworth Plush', p: '$9.99', c: '#ff3333', d: "He's a sock. He's soft. He tells jokes (not really)." },
    { n: 'Mister Goop Wig', p: '$7.99', c: '#99ff33', d: 'Green, spiky, 100% fake. Like the real one.' },
    { n: 'Gross Burger Lunchbox', p: '$11.99', c: '#cc0066', d: 'Metal! With a thermos! Thermos may contain worms.' }
  ];
  function shop(page, ctx) {
    ctx.setTitle('Shop - SlimeTime.com');
    frame(page, ctx, '/shop', `
      <div class="sp-sale"><span class="st-blink">SALE!</span> Everything is 0% off! &nbsp; <i>Click on an item to buy it!</i></div>
      <div class="sp-grid">${ITEMS.map((it, i) => `<div class="st-box sp-item"><div class="sp-pic" style="--c:${it.c}">${ico(['slime', 'getslimed', 'shows', 'board', 'gaklab', 'shop'][i], 44)}</div><b>${it.n}</b><small>${it.d}</small><div class="sp-buy"><span>${it.p}</span><button class="st-btn" data-i="${i}">ADD TO CART</button></div></div>`).join('')}</div>
      <p class="sc-hint">Orders ship in 6-8 weeks. Ask a grown-up before buying anything online!</p>`);
    page.querySelectorAll('.sp-buy button').forEach(b => b.onclick = () => { ctx.sfx.coin(); ctx.alert(`<b>${ITEMS[+b.dataset.i].n}</b> was added to your cart!<br><br>(Just kidding. It's pretend. But you can make REAL pretend slime in the Gak Lab!)`, 'Slime Shop'); });
  }

  const pages = { '/sitemap': sitemap, '/downloads': downloads, '/shows': shows, '/board': board, '/shop': shop, '/': home, '/games': gamesList, '/gaklab': gakLab, '/collection': collection, '/awards': awards, '/getslimed': getSlimed };
  GAMES.forEach(gm => pages['/games/' + gm.slug] = gamePage(gm));

  Web.registerSite({
    id: 'slimetime',
    domain: 'slimetime.com',
    title: 'SlimeTime.com - Kids Rule!',
    favicon: '🟢',
    bookmark: { label: 'SlimeTime', order: 6 },
    width: 800,
    stickerCount: 7,
    blurb: 'Get slimed! Gross games, Gak Lab & the Kids\' Pick Awards. KIDS RULE!',
    keywords: 'slime,gross,games,gak,kids pick,awards,pie,burger,goop,principal,messy,tv,cartoons,shows,message board,shop',
    pages,
    notFound
  });
})();
