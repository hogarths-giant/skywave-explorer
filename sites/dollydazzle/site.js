/* DollyDazzle.com — an original homage to early-2000s fashion-doll fan sites.
   Dress-Up Studio, Closet, Friend Quiz, Fan Club, and three Flash-style games. */
(function () {
  'use strict';

  /* =========================================================
     Small helpers
     ========================================================= */
  const f1 = n => Math.round(n * 10) / 10;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ri = n => Math.floor(Math.random() * n);
  const pick = a => a[ri(a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function srand(seed) { let s = Math.floor(seed) % 2147483647; if (s <= 0) s += 2147483646; return () => (s = s * 16807 % 2147483647, (s - 1) / 2147483646); }
  function hex2rgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function shade(h, amt) {
    const [r, g, b] = hex2rgb(h); const t = amt < 0 ? 0 : 255, p = Math.abs(amt);
    const m = c => Math.round(c + (t - c) * p);
    return '#' + [m(r), m(g), m(b)].map(v => v.toString(16).padStart(2, '0')).join('');
  }
  let UID = 0;

  /* =========================================================
     Palettes & wardrobe catalog
     ========================================================= */
  const SKIN = ['#ffe5d6', '#fbd2b8', '#efb894', '#d0946a', '#a8693f', '#74452a'];
  const SKIN_N = ['Porcelain', 'Peach', 'Honey', 'Caramel', 'Cocoa', 'Espresso'];
  const EYE = ['#3d8ee6', '#46ad5a', '#7a4a26', '#9b59d6', '#ff5fa8', '#22b5ad'];
  const HAIR = ['#ffdf7e', '#9a5b2e', '#3a2a28', '#e8642c', '#ff8fd0', '#b28cff', '#6cc8ff', '#f2efe8'];
  const CLOTH = ['#ff5fae', '#c3a2ff', '#79c8ff', '#7fe3bd', '#ffe066', '#fdfdfd', '#3c3466', '#ff5468'];

  const NAMES = {
    skin: SKIN_N,
    eyes: ['Classic', 'Lashes', 'Starry', 'Wink', 'Heart Eyes', 'Dreamy'],
    hair: ['Long & Sleek', 'Ponytail', 'Pigtails', 'Bob', 'Big Curls', 'Space Buns', 'Side Braid'],
    top: ['Star Tee', 'Tank Top', 'Heart Crop', 'Cozy Sweater', 'Halter Top', 'Jean Jacket', 'Ruffle Top'],
    bottom: ['Mini Skirt', 'Tutu', 'Flare Jeans', 'Shorts', 'Maxi Skirt', 'Pleated Skirt', 'Capris'],
    dress: ['Sundress', 'Ball Gown', 'Party Dress', 'Mermaid Gown', 'Princess Dress', 'Slip Dress'],
    shoes: ['Sneakers', 'Boots', 'Platforms', 'Sandals', 'Ballet Flats', 'Roller Skates', 'Bunny Slippers'],
    acc: ['No Extra', 'Tiara', 'Heart Shades', 'Big Bow', 'Headphones', 'Flower Crown', 'Heart Purse', 'Star Wand', 'Necklace', 'Biscuit!'],
    bg: ['Bedroom', 'Beach', 'Mall', 'Runway', 'Starry Night', 'Garden', 'Club Disco']
  };
  const CATS = [
    { k: 'hair', label: 'Hair', icon: '💇', colors: HAIR },
    { k: 'eyes', label: 'Eyes', icon: '👀', colors: EYE },
    { k: 'skin', label: 'Skin', icon: '🎨' },
    { k: 'top', label: 'Tops', icon: '👚', colors: CLOTH },
    { k: 'bottom', label: 'Bottoms', icon: '👖', colors: CLOTH },
    { k: 'dress', label: 'Dresses', icon: '👗', colors: CLOTH },
    { k: 'shoes', label: 'Shoes', icon: '👠', colors: CLOTH },
    { k: 'acc', label: 'Extras', icon: '🎀', colors: CLOTH },
    { k: 'bg', label: 'Scenes', icon: '🏝️' }
  ];
  const DISCO = 6; // club-only scene

  const DEFAULT = { skin: 1, eyes: { s: 0, c: 0 }, hair: { s: 0, c: 0 }, top: { s: 0, c: 0 }, bottom: { s: 0, c: 1 }, dress: { s: -1, c: 0 }, shoes: { s: 0, c: 5 }, acc: { s: 0, c: 0 }, bg: { s: 0 } };
  const DAZZLE = { skin: 1, eyes: { s: 1, c: 0 }, hair: { s: 0, c: 0 }, top: { s: 2, c: 0 }, bottom: { s: 1, c: 1 }, dress: { s: -1, c: 0 }, shoes: { s: 2, c: 0 }, acc: { s: 1, c: 0 }, bg: { s: 3 } };
  const ROSIE = { skin: 0, eyes: { s: 5, c: 1 }, hair: { s: 4, c: 3 }, top: { s: 6, c: 0 }, bottom: { s: 4, c: 1 }, dress: { s: 0, c: 1 }, shoes: { s: 4, c: 0 }, acc: { s: 5, c: 0 }, bg: { s: 5 } };
  const MARISOL = { skin: 3, eyes: { s: 2, c: 2 }, hair: { s: 1, c: 2 }, top: { s: 0, c: 4 }, bottom: { s: 3, c: 2 }, dress: { s: -1, c: 0 }, shoes: { s: 0, c: 5 }, acc: { s: 2, c: 7 }, bg: { s: 1 } };
  const KIKI = { skin: 4, eyes: { s: 1, c: 3 }, hair: { s: 5, c: 5 }, top: { s: 5, c: 6 }, bottom: { s: 2, c: 2 }, dress: { s: -1, c: 0 }, shoes: { s: 1, c: 6 }, acc: { s: 4, c: 4 }, bg: { s: 4 } };

  const FRIENDS = [
    { id: 'dazzle', name: 'Dazzle', o: DAZZLE, color: '#ff4fa3', emoji: '&#9733;', tag: 'The Superstar',
      bio: 'Dazzle loves the spotlight! She sings, dances, designs her own sparkly outfits, and never goes anywhere without her puppy Biscuit.',
      likes: 'Karaoke, glitter, platform shoes', quiz: "You're a natural STAR! You light up every room, love to perform, and your friends always know when you've arrived. Sparkle on!" },
    { id: 'rosie', name: 'Rosie', o: ROSIE, color: '#b77dff', emoji: '&#10047;', tag: 'The Dreamer',
      bio: 'Rosie is sweet, artsy and a little bit dreamy. She paints, grows a secret flower garden, and writes poems in her glitter-gel journal.',
      likes: 'Painting, flowers, bunnies', quiz: "You're a creative DREAMER! You're kind, artsy and see beauty everywhere. Your friends love your sweet heart and wild imagination." },
    { id: 'marisol', name: 'Marisol', o: MARISOL, color: '#ff8a3d', emoji: '&#9788;', tag: 'The Adventurer',
      bio: 'Marisol is brave, sporty and always up for an adventure. Surfing, soccer, rock climbing... she has tried it all (twice)!',
      likes: 'Surfing, soccer, mango smoothies', quiz: "You're a fearless ADVENTURER! You're sporty, brave and always ready for fun. With you around, every day is an adventure!" },
    { id: 'kiki', name: 'Kiki', o: KIKI, color: '#4f8cff', emoji: '&#9835;', tag: 'The Genius',
      bio: 'Kiki is the brains of the bunch. She builds websites, invents gadgets, and DJs the best sleepover parties on the block.',
      likes: 'Computers, music, stargazing', quiz: "You're a brilliant GENIUS! You're clever, funny and totally one-of-a-kind. You probably already built your own home page!" }
  ];

  function fixOutfit(o) {
    const d = JSON.parse(JSON.stringify(DEFAULT));
    if (!o || typeof o !== 'object') return d;
    const lim = { eyes: [6, 6], hair: [7, 8], top: [7, 8], bottom: [7, 8], dress: [6, 8], shoes: [7, 8], acc: [10, 8], bg: [7, 1] };
    d.skin = clamp(+o.skin | 0, 0, 5);
    for (const k in lim) {
      if (!o[k]) continue;
      const s = +o[k].s, c = +o[k].c;
      if (Number.isFinite(s)) d[k].s = clamp(s | 0, k === 'dress' ? -1 : 0, lim[k][0] - 1);
      if (k !== 'bg' && Number.isFinite(c)) d[k].c = clamp(c | 0, 0, lim[k][1] - 1);
    }
    return d;
  }
  function randomOutfit(allowDisco) {
    const o = {
      skin: ri(6), eyes: { s: ri(6), c: ri(6) }, hair: { s: ri(7), c: ri(8) },
      top: { s: ri(7), c: ri(8) }, bottom: { s: ri(7), c: ri(8) }, dress: { s: Math.random() < .4 ? ri(6) : -1, c: ri(8) },
      shoes: { s: ri(7), c: ri(8) }, acc: { s: ri(10), c: ri(8) }, bg: { s: ri(allowDisco ? 7 : 6) }
    };
    return o;
  }

  /* =========================================================
     SVG doll drawing
     ========================================================= */
  const P = (d, c, x = '') => `<path d="${d}" fill="${c}" stroke="${shade(c, -.42)}" stroke-width="1.4" stroke-linejoin="round" ${x}/>`;
  const C = (cx, cy, r, c, x = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" ${x}/>`;
  const CO = (cx, cy, r, c) => C(cx, cy, r, c, `stroke="${shade(c, -.42)}" stroke-width="1.3"`);
  const E = (cx, cy, rx, ry, c, x = '') => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" ${x}/>`;
  const EO = (cx, cy, rx, ry, c) => E(cx, cy, rx, ry, c, `stroke="${shade(c, -.42)}" stroke-width="1.3"`);
  const L = (d, c, w, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const LO = (d, c, w) => L(d, shade(c, -.42), w + 2.4) + L(d, c, w); // outlined line
  const MIR = s => `<g transform="matrix(-1 0 0 1 240 0)">${s}</g>`;
  const both = s => s + MIR(s);
  function heartD(cx, cy, s) {
    const k = v => f1(v);
    return `M${k(cx)},${k(cy + s * .42)} C${k(cx - s * .14)},${k(cy + s * .3)} ${k(cx - s * .55)},${k(cy + s * .08)} ${k(cx - s * .55)},${k(cy - s * .18)} C${k(cx - s * .55)},${k(cy - s * .5)} ${k(cx - s * .1)},${k(cy - s * .55)} ${k(cx)},${k(cy - s * .26)} C${k(cx + s * .1)},${k(cy - s * .55)} ${k(cx + s * .55)},${k(cy - s * .5)} ${k(cx + s * .55)},${k(cy - s * .18)} C${k(cx + s * .55)},${k(cy + s * .08)} ${k(cx + s * .14)},${k(cy + s * .3)} ${k(cx)},${k(cy + s * .42)}Z`;
  }
  function starD(cx, cy, R, r, n = 5) {
    let d = '';
    for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r : R; d += (i ? ' L' : 'M') + f1(cx + Math.cos(a) * rr) + ',' + f1(cy + Math.sin(a) * rr); }
    return d + 'Z';
  }
  function sparkD(cx, cy, s) { return `M${cx},${cy - s} Q${cx},${cy} ${cx + s},${cy} Q${cx},${cy} ${cx},${cy + s} Q${cx},${cy} ${cx - s},${cy} Q${cx},${cy} ${cx},${cy - s}Z`; }
  const SPARK = (x, y, s, c = '#fff') => `<path d="${sparkD(x, y, s)}" fill="${c}"/>`;

  // torso outline (left edge x by y); right edge is mirrored around x=120
  const EDGE = [[140, 101], [150, 100], [165, 98], [180, 99], [200, 103], [214, 104], [226, 99.5], [240, 98], [252, 97.5]];
  function ex(y) {
    for (let i = 1; i < EDGE.length; i++) if (y <= EDGE[i][0]) { const [y0, x0] = EDGE[i - 1], [y1, x1] = EDGE[i]; return x0 + (x1 - x0) * (y - y0) / (y1 - y0); }
    return EDGE[EDGE.length - 1][1];
  }
  function band(y0, y1, o = {}) {
    const pad = o.pad == null ? 1.6 : o.pad, ys = [];
    for (let y = y0; y < y1; y += 5) ys.push(y);
    ys.push(y1);
    const Lp = ys.map(y => [f1(ex(y) - pad), y]), Rp = ys.map(y => [f1(240 - ex(y) + pad), y]).reverse();
    let d = 'M' + Lp.map(p => p.join(',')).join(' L');
    d += ` Q120,${y1 + (o.hem == null ? 3 : o.hem)} ${Rp[0].join(',')}`;
    d += ' L' + Rp.slice(1).map(p => p.join(',')).join(' L');
    const xl = Lp[0][0];
    if (o.neck === 'scoop') d += ` L131,${y0} Q120,${y0 + 15} 109,${y0} L${xl},${y0}`;
    else if (o.neck === 'v') d += ` L128,${y0} L120,${y0 + 20} L112,${y0} L${xl},${y0}`;
    else if (o.neck === 'square') d += ` L131,${y0} L131,${y0 + 10} L109,${y0 + 10} L109,${y0} L${xl},${y0}`;
    else if (o.neck === 'sweet') d += ` Q129,${y0 - 6} 120,${y0 + 6} Q111,${y0 - 6} ${xl},${y0}`;
    else d += ` Q120,${y0 - (o.arch == null ? 3 : o.arch)} ${xl},${y0}`;
    return d + 'Z';
  }
  // left arm as a quadratic curve; right arm is mirrored
  const A0 = [100, 157], A1 = [86, 192], A2 = [83, 244];
  function armPt(t) { const u = 1 - t; return [u * u * A0[0] + 2 * u * t * A1[0] + t * t * A2[0], u * u * A0[1] + 2 * u * t * A1[1] + t * t * A2[1]]; }
  function armD(t0, t1, w0, w1) {
    const n = 8, Lp = [], Rp = [];
    for (let i = 0; i <= n; i++) {
      const t = t0 + (t1 - t0) * i / n, u = 1 - t;
      const dx = 2 * u * (A1[0] - A0[0]) + 2 * t * (A2[0] - A1[0]), dy = 2 * u * (A1[1] - A0[1]) + 2 * t * (A2[1] - A1[1]);
      const len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, w = (w0 + (w1 - w0) * i / n) / 2, p = armPt(t);
      Lp.push([f1(p[0] + nx * w), f1(p[1] + ny * w)]); Rp.push([f1(p[0] - nx * w), f1(p[1] - ny * w)]);
    }
    const r1 = f1(w1 / 2), r0 = f1(w0 / 2);
    return 'M' + Lp.map(p => p.join(',')).join(' L') + ` A${r1},${r1} 0 0 0 ${Rp[n].join(',')} L` +
      Rp.slice().reverse().slice(1).map(p => p.join(',')).join(' L') + ` A${r0},${r0} 0 0 0 ${Lp[0].join(',')}Z`;
  }

  function bodySVG(sk) {
    const o = shade(sk, -.3), st = `stroke="${o}" stroke-width="1.4"`;
    const leg = `<path d="M99,236 Q100,270 104,300 L106,373 L114,373 L116,300 Q119,270 120.5,236Z" fill="${sk}" ${st}/>` + E(108, 378, 8, 5, sk, st);
    const arm = `<path d="${armD(0, 1, 12, 8.5)}" fill="${sk}" ${st}/>` + C(83.5, 248, 6.5, sk, st);
    const neck = `<rect x="113" y="124" width="14" height="30" fill="${sk}" ${st}/>`;
    const torso = `<path d="M100,150 Q120,144 140,150 Q143,165 141,180 Q137,200 136,214 Q141,226 142,240 L98,240 Q99,226 104,214 Q103,200 99,180 Q97,165 100,150Z" fill="${sk}" ${st}/>`;
    return both(leg) + both(arm) + neck + torso + C(120, 204, 1.2, o);
  }

  function eyeSVG(s, c, sk) {
    const ink = '#3a2030';
    const classic = (x, y, side) => {
      let h = E(x, y, 8.5, 10.5, '#fff', `stroke="${ink}" stroke-width="1.1"`);
      h += E(x, y + 1.5, 6.5, 8, c) + E(x, y + 5, 4, 2.4, shade(c, .4)) + E(x, y + 1.5, 6.5, 8, 'none', `stroke="${shade(c, -.4)}" stroke-width="1"`);
      h += E(x, y + 1.5, 3, 3.8, '#1d1020');
      return h;
    };
    const shine = (x, y) => C(x + 2.4, y - 2.4, 2.2, '#fff') + C(x - 2.2, y + 4.6, 1.1, '#fff');
    const lid = (x, y) => L(`M${x - 9.5},${y - 3} Q${x},${y - 14} ${x + 9.5},${y - 3}`, ink, 2.4);
    const lashes = (x, y, side) => { const ox = x + side * 8.5; return L(`M${ox},${y - 5} L${ox + side * 4.5},${y - 9} M${ox - side * 3},${y - 8.5} L${ox + side * 0.5},${y - 13.5}`, ink, 1.8); };
    let out = '';
    [[104, 97, -1], [136, 97, 1]].forEach(([x, y, side]) => {
      if (s === 0) out += classic(x, y, side) + shine(x, y) + lid(x, y);
      else if (s === 1) out += classic(x, y, side) + shine(x, y) + lid(x, y) + lashes(x, y, side);
      else if (s === 2) out += classic(x, y, side) + `<path d="${starD(x + 1.6, y - 1, 4.2, 1.7, 4)}" fill="#fff"/>` + C(x - 2.3, y + 4.6, 1.1, '#fff') + lid(x, y) + lashes(x, y, side);
      else if (s === 3) {
        if (side < 0) out += classic(x, y, side) + shine(x, y) + lid(x, y) + lashes(x, y, side);
        else out += L(`M${x - 9},${y + 1} Q${x},${y - 8} ${x + 9},${y + 1}`, ink, 2.6) + L(`M${x + 8},${y} L${x + 13},${y - 3}`, ink, 1.8);
      } else if (s === 4) {
        out += E(x, y, 8.5, 10.5, '#fff', `stroke="${ink}" stroke-width="1.1"`) + `<path d="${heartD(x, y + 1.5, 15)}" fill="${c}" stroke="${shade(c, -.4)}" stroke-width="1"/>` + C(x - 2.5, y - 1.5, 1.8, '#fff') + lid(x, y) + lashes(x, y, side);
      } else {
        out += classic(x, y, side) + shine(x, y + 3) + `<path d="M${x - 10.5},${y - 13} L${x + 10.5},${y - 13} L${x + 10.5},${y - 1} Q${x},${y + 3} ${x - 10.5},${y - 1}Z" fill="${sk}"/>` +
          L(`M${x - 9.5},${y - 1} Q${x},${y + 3} ${x + 9.5},${y - 1}`, ink, 2.4) + L(`M${x + side * 8.5},${y - 1.5} L${x + side * 12.5},${y + 1}`, ink, 1.8);
      }
    });
    return out;
  }

  function headSVG(o) {
    const sk = SKIN[o.skin], ol = shade(sk, -.3), st = `stroke="${ol}" stroke-width="1.4"`;
    return both(E(81, 100, 6, 9, sk, st)) + E(120, 92, 40, 44, sk, `stroke="${ol}" stroke-width="1.5"`) +
      E(97, 113, 7, 4, '#ff7fae', 'opacity=".45"') + E(143, 113, 7, 4, '#ff7fae', 'opacity=".45"') +
      eyeSVG(o.eyes.s, EYE[o.eyes.c], sk) +
      L('M117.5,110 Q120,112.5 122.5,110', ol, 1.3) +
      `<path d="M110,119 Q120,129 130,119 Q120,123 110,119Z" fill="#ff5f95" stroke="#d23f78" stroke-width="1.1" stroke-linejoin="round"/>` +
      L('M115,122.5 Q120,124.5 125,122.5', '#fff', .9, 'opacity=".6"');
  }

  function hairSVG(s, c) {
    const ol = shade(c, -.38), hl = shade(c, .45);
    const H = d => `<path d="${d}" fill="${c}" stroke="${ol}" stroke-width="1.5" stroke-linejoin="round"/>`;
    const tex = d => L(d, ol, 1, 'opacity=".55"');
    const shine = L('M96,56 Q120,45 144,56', '#fff', 3.5, 'opacity=".45"');
    let back = '', front = '';
    switch (s) {
      case 0:
        back = H('M76,92 Q68,38 120,36 Q172,38 164,92 Q168,170 172,236 Q146,248 120,242 Q94,248 68,236 Q72,170 76,92Z');
        front = both(H('M80,100 Q72,160 80,214 Q88,200 92,178 Q86,140 89,106Z') + tex('M84,130 Q82,170 84,200')) +
          H('M77,118 Q68,42 120,40 Q172,42 163,118 Q161,92 154,74 Q140,86 112,80 Q100,84 90,74 Q80,92 77,118Z') +
          tex('M120,44 Q110,60 100,78') + tex('M134,46 Q144,60 150,74') + shine;
        break;
      case 1:
        back = H('M150,60 Q206,52 198,128 Q194,184 210,236 Q172,220 170,160 Q168,110 146,84Z') + tex('M184,90 Q186,150 196,210');
        front = H('M78,106 Q72,42 120,40 Q168,42 162,106 Q158,80 146,66 Q128,80 104,72 Q88,80 78,106Z') + tex('M120,44 Q132,52 146,66') +
          CO(152, 62, 8, '#ff6fb5') + shine;
        break;
      case 2:
        back = both(H('M88,80 Q52,82 50,140 Q48,186 36,222 Q66,212 74,166 Q80,124 96,100Z') + tex('M62,120 Q60,170 50,204'));
        front = H('M78,108 Q72,42 120,40 Q168,42 162,108 Q160,86 150,72 Q140,82 128,74 Q122,84 112,74 Q100,82 90,72 Q80,86 78,108Z') +
          tex('M120,42 L120,60') + both(CO(86, 88, 6.5, '#ffd84a')) + shine;
        break;
      case 3:
        back = H('M74,92 Q68,34 120,34 Q172,34 166,92 L170,142 Q158,150 148,140 L92,140 Q82,150 70,142Z');
        front = H('M75,132 Q66,40 120,40 Q174,40 165,132 Q160,106 158,82 Q120,86 82,82 Q80,106 75,132Z') + tex('M100,48 L98,82 M120,44 L120,84 M140,48 L142,82') + shine;
        break;
      case 4: {
        back = H('M66,160 Q44,124 58,88 Q54,36 100,28 Q120,18 140,28 Q186,36 182,88 Q196,124 174,160 Q156,170 144,150 L96,150 Q84,170 66,160Z');
        [[56, 110, 12], [60, 140, 12], [74, 160, 11], [184, 110, 12], [180, 140, 12], [166, 160, 11], [66, 66, 13], [174, 66, 13], [96, 30, 13], [144, 30, 13]].forEach(([x, y, r]) => back += CO(x, y, r, c));
        front = H('M78,96 Q74,42 120,38 Q166,42 162,96 Q150,74 120,72 Q90,74 78,96Z');
        [[84, 82, 11], [98, 70, 12], [120, 64, 12.5], [142, 70, 12], [156, 82, 11], [80, 100, 8], [160, 100, 8]].forEach(([x, y, r]) => front += CO(x, y, r, c) + L(`M${x - r * .5},${y - r * .1} Q${x},${y - r * .6} ${x + r * .5},${y - r * .1}`, hl, 1.4, 'opacity=".7"'));
        break;
      }
      case 5:
        back = both(CO(86, 46, 19, c) + L('M78,40 Q86,32 94,42 Q90,52 82,48', ol, 1.2, 'opacity=".6"'));
        front = H('M78,108 Q72,42 120,40 Q168,42 162,108 Q160,84 148,70 Q138,80 128,74 Q120,84 110,74 Q100,82 92,70 Q80,84 78,108Z') +
          both(C(97, 36, 4, '#ffd84a') + C(104, 36, 3, '#ff6fb5')) + shine;
        break;
      default: {
        back = H('M78,96 Q72,38 120,36 Q168,38 162,96Z');
        front = H('M78,108 Q72,42 120,40 Q168,42 162,108 Q160,84 150,70 Q120,92 92,76 Q82,90 78,108Z') + tex('M140,50 Q130,70 108,84') + shine;
        for (let i = 0; i < 8; i++) front += EO(f1(150 + i * 1.5), 108 + i * 15, f1(9.5 - i * .35), 9, c) + L(`M${f1(144 + i * 1.5)},${104 + i * 15} Q${f1(150 + i * 1.5)},${110 + i * 15} ${f1(156 + i * 1.5)},${104 + i * 15}`, ol, 1, 'opacity=".6"');
        front += H('M156,224 Q152,246 160,252 Q164,240 168,252 Q176,244 168,224Z') + CO(162, 224, 5, '#ff6fb5');
      }
    }
    return { back, front };
  }

  function topSVG(s, c) {
    const D = shade(c, -.14), Lt = shade(c, .5), deco = c === '#ffe066' ? '#ff5fae' : '#ffe066';
    switch (s) {
      case 0: return P(band(149, 216, { neck: 'scoop' }), c) + both(P(armD(0, .3, 19, 17), c)) + P(starD(120, 186, 11, 5), deco) + SPARK(132, 200, 3);
      case 1: return P(band(158, 216, { arch: -2 }), c) + both(LO('M105,159 L107,148', c, 3)) + P('M120,164 L112,159 L112,169Z M120,164 L128,159 L128,169Z', Lt) + C(120, 164, 2.2, D) + L('M103,208 L137,208', D, 1.5);
      case 2: return P(band(149, 194, { neck: 'scoop' }), c) + both(CO(99, 160, 10, c)) + P(heartD(120, 180, 17), deco) + SPARK(110, 186, 2.5);
      case 3: {
        let h = P('M111,134 L129,134 L130,152 L110,152Z', c) + L('M114,138 L114,150 M118,138 L118,150 M122,138 L122,150 M126,138 L126,150', D, 1);
        h += P(band(149, 222), c) + both(P(armD(0, .86, 20, 16), c) + P(armD(.78, .88, 17.5, 16.5), D));
        for (let x = 102; x <= 138; x += 4) h += L(`M${x},215 L${x},222`, D, 1);
        h += [[110, 172], [130, 172], [120, 192], [106, 200], [134, 200]].map(([x, y]) => `<path d="${heartD(x, y, 7)}" fill="${Lt}"/>`).join('');
        return h;
      }
      case 4: return both(LO('M109,165 L116,135', c, 2.6)) + P('M104,162 Q120,172 136,162 Q141,190 137,216 Q120,220 103,216 Q99,190 104,162Z', c) +
        P('M120,136 L113,131 L113,141Z M120,136 L127,131 L127,141Z', c) + C(120, 136, 2, D) + L('M106,206 Q120,210 134,206', D, 1.4) + SPARK(112, 184, 3, Lt) + SPARK(128, 196, 3, Lt) + SPARK(126, 176, 2, Lt);
      case 5: return P(band(149, 222), c) + P('M113,148 L127,148 L125,222 L115,222Z', '#fff') + `<path d="${heartD(120, 168, 8)}" fill="#ff5fae"/>` +
        both(P('M113,148 L106,172 L115,164Z', D) + P(armD(0, .88, 20, 16), c) + L('M104,208 L112,208', D, 1.4)) + C(110, 186, 1.8, '#ffd84a') + C(110, 200, 1.8, '#ffd84a') +
        L('M101,180 Q100,200 104,214', D, 1, 'stroke-dasharray="2 2"') + L('M139,180 Q140,200 136,214', D, 1, 'stroke-dasharray="2 2"');
      default: {
        let h = P(band(160, 216), c) + both(P(armD(0, .32, 20, 19), Lt));
        for (let x = 88; x <= 152; x += 8) h += CO(x, 160 + (x % 16 ? 2 : 0), 7.5, Lt);
        return h + L('M104,208 L136,208', D, 2);
      }
    }
  }

  function bottomSVG(s, c) {
    const D = shade(c, -.14), Lt = shade(c, .5);
    switch (s) {
      case 0: return P('M103,210 L137,210 L152,262 Q120,270 88,262Z', c) + P('M103,210 L137,210 L138,217 L102,217Z', D) + L('M110,222 L104,260 M130,222 L136,260', D, 1);
      case 1: {
        const layer = (y, w, col) => { let d = `M104,210 L136,210 L${120 + w},${y}`; let up = true; for (let x = 120 + w - 8; x >= 120 - w; x -= 8) { d += ` L${x},${up ? y + 10 : y}`; up = !up; } return P(d + 'Z', col); };
        return layer(254, 50, Lt) + layer(246, 42, c) + P('M103,210 L137,210 L138,217 L102,217Z', D) + SPARK(108, 234, 3) + SPARK(134, 240, 3) + SPARK(122, 226, 2);
      }
      case 2: return P('M103,210 L137,210 Q142,226 142,240 Q141,272 137,300 L143,378 L123,378 L123,300 L121.5,252 L118.5,252 L117,300 L117,378 L97,378 L103,300 Q99,272 98,240 Q98,226 103,210Z', c) +
        P('M103,210 L137,210 L138,217 L102,217Z', D) + L('M108,232 Q110,300 107,376 M132,232 Q130,300 133,376', D, 1, 'stroke-dasharray="3 2"') + `<path d="${heartD(130, 340, 10)}" fill="#ff5fae"/>`;
      case 3: return P('M103,210 L137,210 Q143,226 145,262 L122,264 L120,246 L118,264 L95,262 Q97,226 103,210Z', c) + P('M103,210 L137,210 L138,217 L102,217Z', D) +
        L('M96,256 L118,258 M122,258 L144,256', D, 1.5) + C(120, 214, 2, '#ffd84a');
      case 4: return P('M103,210 L137,210 Q150,280 162,344 Q120,354 78,344 Q90,280 103,210Z', c) + P('M103,210 L137,210 L138,217 L102,217Z', D) +
        L('M112,224 Q106,290 98,346 M128,224 Q134,290 142,346 M120,224 L120,350', D, 1) + L('M80,336 Q120,346 160,336', Lt, 2.5);
      case 5: return P('M103,210 L137,210 L151,258 L89,258Z', c) + L('M90,236 L150,236 M89,246 L151,246', shade(c, -.25), 2.2, 'opacity=".5"') +
        L('M110,217 L104,257 M120,217 L120,257 M130,217 L136,257 M115,217 L112,257 M125,217 L128,257', D, 1) + P('M103,210 L137,210 L138,217 L102,217Z', D);
      default: return P('M103,210 L137,210 Q142,226 142,240 L139,330 L123,330 L121.5,252 L118.5,252 L117,330 L101,330 L98,240 Q98,226 103,210Z', c) +
        P('M101,322 L117,322 L117,330 L101,330Z M123,322 L139,322 L139,330 L123,330Z', D) + P('M103,210 L137,210 L138,217 L102,217Z', D);
    }
  }

  function dressSVG(s, c) {
    const D = shade(c, -.14), Lt = shade(c, .5);
    switch (s) {
      case 0: {
        let h = both(LO('M105,159 L107,148', c, 3)) + P(band(156, 214), c) + P('M103,210 L137,210 Q150,250 160,290 Q120,300 80,290 Q90,250 103,210Z', c);
        [[96, 270], [116, 250], [138, 276], [106, 232], [128, 230], [150, 262], [90, 248], [120, 282]].forEach(([x, y]) => { h += C(x, y, 4, '#fff') + C(x, y, 1.6, '#ffd84a'); });
        return h + P('M102,208 L138,208 L138,215 L102,215Z', Lt);
      }
      case 1: {
        let h = P('M103,212 L137,212 Q170,280 186,380 Q120,396 54,380 Q70,280 103,212Z', c);
        let sc = 'M60,372'; for (let x = 60; x < 180; x += 15) sc += ` Q${x + 7.5},${392} ${x + 15},372`;
        h += P(sc + ' L172,350 Q120,362 68,350Z', Lt) + L('M110,224 Q96,300 84,376 M130,224 Q144,300 156,376 M120,226 L120,384', D, 1);
        h += P(band(150, 214, { neck: 'sweet' }), c) + both(EO(97, 158, 11, 9, Lt));
        [[96, 300], [140, 320], [118, 270], [80, 350], [160, 350], [130, 350], [108, 336]].forEach(([x, y]) => h += SPARK(x, y, 3.5));
        return h;
      }
      case 2: {
        let h = P(band(162, 236, { arch: -3 }), c);
        h += P('M96,232 L144,232 L156,258 Q120,265 84,258Z', Lt) + P('M90,252 L150,252 L162,278 Q120,286 78,278Z', c);
        h += P('M108,226 L120,232 L108,238Z M132,226 L120,232 L132,238Z', D) + C(120, 232, 3, '#ffd84a');
        [[108, 190], [130, 200], [118, 214], [104, 268], [138, 270], [122, 244], [96, 244]].forEach(([x, y]) => h += C(x, y, 1.6, '#fff'));
        return h + SPARK(112, 176, 3) + SPARK(134, 182, 2.5);
      }
      case 3: {
        let h = both(LO('M105,157 L107,148', c, 3)) + P('M98,238 L142,238 Q141,290 136,320 Q150,350 166,386 Q120,396 74,386 Q90,350 104,320 Q99,290 98,238Z', c) + P(band(156, 242), c);
        for (let y = 180; y < 330; y += 14) for (let x = 104 + ((y / 14) % 2) * 6; x < 138; x += 12) h += L(`M${x - 5},${y} Q${x},${y + 6} ${x + 5},${y}`, Lt, 1.2);
        h += P('M104,320 Q90,350 74,386 Q96,372 120,390 Q144,372 166,386 Q150,350 136,320 Q120,330 104,320Z', Lt) + SPARK(90, 372, 3) + SPARK(150, 368, 3);
        return h;
      }
      case 4: {
        let h = P('M104,194 L136,194 Q158,280 170,356 Q120,370 70,356 Q82,280 104,194Z', c) + P('M114,196 L126,196 Q138,280 142,362 Q120,368 98,362 Q102,280 114,196Z', Lt);
        h += P(band(149, 196, { neck: 'square' }), c) + both(EO(97, 158, 11, 9.5, c) + L('M92,154 Q96,160 104,158', D, 1));
        h += P('M100,192 L140,192 L140,200 L100,200Z', '#ffd84a') + P('M120,196 L108,188 L108,204Z M120,196 L132,188 L132,204Z', '#ffd84a') + SPARK(86, 340, 3) + SPARK(154, 330, 3);
        return h;
      }
      default: {
        let h = both(L('M106,160 L108,148', shade(c, -.4), 1.6)) + P(band(160, 238, { arch: -2 }), c) + P('M98,234 L142,234 L148,300 Q120,306 92,300Z', c);
        let z = 'M92,298'; for (let x = 92; x < 148; x += 7) z += ` L${x + 3.5},306 L${x + 7},298`;
        return h + L(z, '#fff', 2) + L('M104,168 Q120,176 136,168', Lt, 1.6) + L('M112,240 L108,296 M128,240 L132,296', D, 1);
      }
    }
  }

  function shoesSVG(s, c, sk) {
    const D = shade(c, -.16), Lt = shade(c, .5);
    let one;
    switch (s) {
      case 0: one = P('M98,387 Q95,384 96,378 Q98,369 106,368 L114,368 Q119,371 120,380 L120,387Z', c) + P('M95,383 L121,383 L121,389 L95,389Z', '#fff') + L('M104,372 L114,372 M104,376 L114,376', '#fff', 1.4) + P('M96,383 Q97,376 103,375 L103,383Z', '#fff'); break;
      case 1: one = P('M103,318 L117,318 L116,372 L119,375 Q121,386 113,388 L98,388 Q94,386 96,379 L104,372Z', c) + P('M102,316 L118,316 L118,326 L102,326Z', Lt) + P('M96,385 L120,385 L120,390 L96,390Z', D); break;
      case 2: one = P('M98,378 Q99,367 106,367 L114,367 Q119,369 120,378Z', c) + P('M96,377 L122,377 L122,390 L96,390Z', Lt) + L('M104,362 Q110,365 116,362', c, 2.6) + `<path d="${heartD(109, 372, 6)}" fill="${Lt}"/>`; break;
      case 3: one = E(108, 380, 8, 5, sk, `stroke="${shade(sk, -.3)}" stroke-width="1.3"`) + P('M96,384 L121,384 L121,389 L96,389Z', D) + LO('M100,378 Q108,372 117,378 M102,382 Q109,377 116,382', c, 1.8) + LO('M104,365 L114,365', c, 1.6); break;
      case 4: one = P('M98,385 Q97,375 106,375 L113,375 Q120,377 120,385Z', c) + L('M106,375 L113,360 M113,375 L106,360 M106,360 L113,348 M113,360 L106,348', Lt, 1.6) + C(109, 377, 2, '#fff'); break;
      case 5: one = P('M102,348 L117,348 L117,372 Q121,374 120,381 L98,381 Q97,373 103,370Z', c) + P('M96,380 L122,380 L122,384 L96,384Z', '#c9c9d6') + CO(101, 388, 4.5, '#ffd84a') + CO(117, 388, 4.5, '#ffd84a') +
        L('M105,354 L114,354 M105,360 L114,360 M105,366 L114,366', '#fff', 1.4) + P('M101,348 L118,348 L118,354 L101,354Z', Lt); break;
      default: one = P('M95,387 Q93,372 108,369 Q123,372 121,387Z', c) + EO(103, 364, 3.5, 8, c) + EO(113, 364, 3.5, 8, c) + E(103, 364, 1.5, 5, '#ffb3d1') + E(113, 364, 1.5, 5, '#ffb3d1') +
        C(104, 376, 1.5, '#222') + C(112, 376, 1.5, '#222') + E(108, 380, 2, 1.4, '#ff7fae');
    }
    return both(one);
  }

  function biscuitSVG(c) {
    const fur = '#e9b97a', dk = '#a8703c', st = `stroke="${dk}" stroke-width="1.4"`;
    return `<g class="dd-pet">` + L('M218,366 Q236,350 230,338', '#d39a5c', 6) +
      [[180, 377], [195, 380], [210, 377]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="14" rx="4.5" fill="${fur}" ${st}/>`).join('') +
      E(198, 370, 26, 17, fur, st) + E(207, 364, 9, 7, '#fff3e0') +
      C(176, 346, 17, fur, st) +
      `<path d="M162,334 Q150,352 159,364 Q166,352 167,340Z" fill="${dk}"/><path d="M190,334 Q202,352 193,364 Q186,352 185,340Z" fill="${dk}"/>` +
      E(176, 353, 8, 6, '#fff3e0') + E(176, 349, 3.2, 2.3, '#3a2020') + C(170, 342, 2.6, '#2a1818') + C(182, 342, 2.6, '#2a1818') + C(171, 341, .9, '#fff') + C(183, 341, .9, '#fff') +
      E(176, 358, 2.4, 3, '#ff7fa0') + L('M164,359 Q176,367 188,359', c, 4) + C(176, 365, 3, '#ffd84a') + `</g>`;
  }

  // returns { head, body, pet }
  function accSVG(s, c, sk) {
    const out = { head: '', body: '', pet: '' };
    switch (s) {
      case 1: out.head = `<path d="M94,52 L98,36 L107,46 L113,28 L120,42 L127,28 L133,46 L142,36 L146,52 Q120,42 94,52Z" fill="#ffd84a" stroke="#c99a1a" stroke-width="1.3" stroke-linejoin="round"/>` +
        CO(120, 45, 3.4, c) + CO(108, 48, 2.4, c) + CO(132, 48, 2.4, c) + SPARK(113, 26, 3.5) + SPARK(98, 33, 2.5) + SPARK(142, 33, 2.5); break;
      case 2: out.head = both(L('M92,93 L80,90', shade(c, -.45), 2.2)) + L('M113,93 Q120,89 127,93', shade(c, -.45), 2.2) +
        P(heartD(104, 98, 24), c, 'opacity=".92"') + P(heartD(136, 98, 24), c, 'opacity=".92"') + L('M97,93 Q100,90 103,91', '#fff', 1.6) + L('M129,93 Q132,90 135,91', '#fff', 1.6); break;
      case 3: out.head = `<g transform="rotate(16 150 52)">` + P('M150,52 L127,37 Q120,52 127,67Z', c) + P('M150,52 L173,37 Q180,52 173,67Z', c) +
        P('M146,56 L138,78 L145,74 L149,80Z', shade(c, -.1)) + P('M154,56 L162,78 L155,74 L151,80Z', shade(c, -.1)) + EO(150, 52, 6, 7, shade(c, -.1)) +
        L('M131,46 Q136,52 131,58 M169,46 Q164,52 169,58', shade(c, .5), 1.4) + `</g>`; break;
      case 4: out.head = LO('M80,96 Q76,24 120,24 Q164,24 160,96', c, 5.5) +
        both(`<rect x="68" y="84" width="17" height="30" rx="8" fill="${c}" stroke="${shade(c, -.42)}" stroke-width="1.3"/>` + E(76.5, 99, 4, 9, shade(c, .45))); break;
      case 5: {
        let h = L('M82,66 Q120,22 158,66', '#5bbf5a', 3);
        for (let i = 0; i <= 6; i++) {
          const t = i / 6, u = 1 - t, x = f1(u * u * 82 + 2 * u * t * 120 + t * t * 158), y = f1(u * u * 66 + 2 * u * t * 22 + t * t * 66);
          const pc = i % 2 ? '#fff' : c;
          for (let k = 0; k < 5; k++) { const a = k * Math.PI * 2 / 5; h += C(f1(x + Math.cos(a) * 4.2), f1(y + Math.sin(a) * 4.2), 3.6, pc, `stroke="${shade(pc, -.3)}" stroke-width=".8"`); }
          h += C(x, y, 2.6, '#ffd84a');
        }
        out.head = h; break;
      }
      case 6: out.body = L('M150,262 Q156,234 170,262', shade(c, -.45), 2.6) + P(heartD(160, 276, 32), c) + C(160, 268, 2.6, '#ffd84a') + L('M150,270 Q152,264 156,263', '#fff', 1.6, 'opacity=".7"'); break;
      case 7: out.body = LO('M83,250 L57,198', '#ffd84a', 3) + P(starD(56, 192, 15, 6.5), c) + SPARK(36, 180, 4) + SPARK(74, 172, 3) + SPARK(44, 210, 2.5) +
        C(83.5, 248, 6.5, sk, `stroke="${shade(sk, -.3)}" stroke-width="1.4"`); break;
      case 8: out.body = L('M108,146 Q120,160 132,146', '#ffd84a', 1.6) + P(heartD(120, 160, 11), c) + C(118, 158, 1.2, '#fff'); break;
      case 9: out.pet = biscuitSVG(c); break;
    }
    return out;
  }

  function sceneSVG(s, u) {
    const R = srand(s * 977 + 31);
    const grad = (id, a, b) => `<linearGradient id="${u}${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    const cloud = (x, y, k) => `<g opacity=".95">${E(x, y, 16 * k, 8 * k, '#fff')}${E(x + 12 * k, y - 5 * k, 12 * k, 9 * k, '#fff')}${E(x - 10 * k, y - 3 * k, 9 * k, 7 * k, '#fff')}</g>`;
    let h = '';
    switch (s) {
      case 0: {
        h = `<rect width="240" height="400" fill="#ffd6ec"/>`;
        for (let y = 18, r = 0; y < 300; y += 34, r++) for (let x = r % 2 ? 22 : 4; x < 250; x += 36) h += `<path d="${heartD(x, y, 12)}" fill="#ffbadb"/>`;
        h += `<rect x="16" y="54" width="84" height="96" rx="6" fill="#fff" stroke="#e58fc0" stroke-width="2"/><rect x="22" y="60" width="72" height="84" fill="#aee3ff"/>` +
          cloud(44, 92, .8) + cloud(76, 118, .6) + `<path d="M58,60 L58,144 M22,102 L94,102" stroke="#fff" stroke-width="3"/>` +
          `<path d="M8,48 Q30,100 20,162 L8,162Z" fill="#ff7fbf"/><path d="M108,48 Q86,100 96,162 L108,162Z" fill="#ff7fbf"/><rect x="4" y="43" width="108" height="8" rx="4" fill="#c77dff"/>` +
          `<rect x="146" y="96" width="84" height="7" rx="2" fill="#fff" stroke="#e58fc0"/>` +
          E(168, 84, 10, 10, '#c98b5a') + C(168, 68, 8.5, '#c98b5a') + C(161, 61, 3.5, '#c98b5a') + C(175, 61, 3.5, '#c98b5a') + E(168, 71, 4, 3, '#f0c9a0') + C(165, 66, 1.3, '#222') + C(171, 66, 1.3, '#222') +
          `<rect x="190" y="70" width="8" height="26" fill="#7fd0ff"/><rect x="199" y="74" width="7" height="22" fill="#ffe066"/><rect x="207" y="68" width="9" height="28" fill="#c77dff"/><rect x="217" y="76" width="7" height="20" fill="#ff7fbf"/>` +
          `<rect y="298" width="240" height="102" fill="#d9bfff"/><rect y="294" width="240" height="8" fill="#fff"/>` +
          E(120, 374, 112, 24, '#ff9fd0') + E(120, 374, 90, 17, '#ffc4e3') + `<path d="${heartD(120, 374, 16)}" fill="#ff9fd0"/>`;
        break;
      }
      case 1:
        h = `<defs>${grad('s', '#5ccaff', '#ffd9ef')}</defs><rect width="240" height="400" fill="url(#${u}s)"/>` +
          C(186, 66, 40, '#fff38a', 'opacity=".35"') + C(186, 66, 27, '#fff38a') + cloud(50, 60, 1.1) + cloud(120, 110, .8) +
          `<rect y="232" width="240" height="64" fill="#2fb8e6"/>` + L('M10,246 q10,-6 20,0 M80,258 q10,-6 20,0 M160,244 q10,-6 20,0 M40,276 q10,-6 20,0 M190,270 q10,-6 20,0', '#fff', 2, 'opacity=".8"') +
          `<path d="M0,282 Q60,268 120,282 T240,280 L240,400 L0,400Z" fill="#ffe3a6"/>` +
          L('M34,340 Q40,250 60,176', '#a8703c', 10) + L('M36,320 L44,318 M38,296 L47,295 M43,272 L52,272 M49,248 L58,249 M55,224 L63,226 M58,200 L66,203', '#7a4e26', 1.6) +
          ['M60,176 Q30,160 8,180 Q32,168 60,180Z', 'M60,176 Q90,150 116,170 Q88,162 60,180Z', 'M60,176 Q50,140 24,132 Q52,150 58,178Z', 'M60,176 Q76,140 104,136 Q76,152 62,178Z', 'M60,176 Q40,186 30,214 Q48,192 62,180Z'].map(d => P(d, '#3fbf5a')).join('') +
          C(64, 184, 5, '#8a5a2a') + C(56, 186, 5, '#8a5a2a') +
          `<circle cx="206" cy="334" r="16" fill="#fff" stroke="#bbb"/><path d="M206,318 A16,16 0 0 1 222,334 L206,334Z" fill="#ff5468"/><path d="M206,334 L206,350 A16,16 0 0 1 190,334Z" fill="#4fb8ff"/><path d="M190,334 A16,16 0 0 1 206,318 L206,334Z" fill="#ffe066"/>` +
          P(starD(72, 366, 12, 5), '#ff8c5a') + E(150, 380, 8, 5, '#ffc4d6');
        break;
      case 2: {
        h = `<rect width="240" height="400" fill="#fff0fb"/><rect x="30" y="12" width="180" height="34" rx="10" fill="#ff5fae" stroke="#fff" stroke-width="3"/>` +
          `<text x="120" y="35" font-family="Georgia, serif" font-style="italic" font-weight="bold" font-size="18" fill="#fff" text-anchor="middle">Sparkle Mall</text>`;
        const cols = ['#c77dff', '#4fb8ff', '#ff5fae'];
        [6, 84, 162].forEach((x, i) => {
          h += `<rect x="${x}" y="66" width="72" height="196" fill="#e8f7ff" stroke="${cols[i]}" stroke-width="4"/>`;
          for (let k = 0; k < 6; k++) h += `<path d="M${x + k * 12},58 L${x + k * 12 + 12},58 L${x + k * 12 + 12},70 Q${x + k * 12 + 6},78 ${x + k * 12},70Z" fill="${k % 2 ? '#fff' : cols[i]}"/>`;
          h += P(i === 1 ? 'M' + (x + 26) + ',120 L' + (x + 46) + ',120 L' + (x + 56) + ',200 L' + (x + 16) + ',200Z' : `M${x + 22},110 L${x + 50},110 L${x + 46},150 L${x + 26},150Z`, ['#ffb3dc', '#ffe066', '#9ff0c8'][i]);
          h += `<rect x="${x + 33}" y="200" width="6" height="40" fill="#bbb"/>`;
        });
        h += `<rect x="18" y="212" width="40" height="18" rx="3" fill="#ff5468"/><text x="38" y="225" font-family="Arial Black, Arial, sans-serif" font-weight="bold" font-size="11" fill="#fff" text-anchor="middle">SALE</text>`;
        for (let y = 290, r = 0; y < 400; y += 22, r++) for (let x = 0; x < 240; x += 30) h += `<rect x="${x}" y="${y}" width="30" height="22" fill="${(x / 30 + r) % 2 ? '#ffd1ea' : '#fff'}"/>`;
        h += `<rect y="286" width="240" height="6" fill="#c77dff"/>`;
        break;
      }
      case 3: {
        h = `<defs>${grad('r', '#2a0b4a', '#7a2a8f')}${grad('p', '#ff9fd0', '#ff4fa3')}</defs><rect width="240" height="400" fill="url(#${u}r)"/>` +
          `<path d="M0,0 L36,0 Q30,150 40,280 L0,300Z" fill="#c2186b"/><path d="M240,0 L204,0 Q210,150 200,280 L240,300Z" fill="#c2186b"/>` +
          `<path d="M60,0 L84,0 L170,300 L110,300Z" fill="#fff" opacity=".08"/><path d="M180,0 L156,0 L70,300 L130,300Z" fill="#fff" opacity=".08"/>` +
          `<path d="M0,300 L240,300 L240,400 L0,400Z" fill="#3a1050"/><path d="M90,240 L150,240 L200,400 L40,400Z" fill="url(#${u}p)"/>`;
        for (let i = 0; i < 7; i++) { const t = i / 6; h += C(f1(90 - 50 * t), f1(240 + 160 * t), 2.5, '#fff59a') + C(f1(150 + 50 * t), f1(240 + 160 * t), 2.5, '#fff59a'); }
        for (let i = 0; i < 14; i++) h += SPARK(f1(R() * 240), f1(R() * 230), f1(2 + R() * 4), R() < .5 ? '#fff' : '#ffd84a');
        break;
      }
      case 4: {
        h = `<defs>${grad('n', '#140a40', '#7a3fb0')}</defs><rect width="240" height="400" fill="url(#${u}n)"/>`;
        for (let i = 0; i < 40; i++) h += C(f1(R() * 240), f1(R() * 280), f1(.6 + R() * 1.4), '#fff', `opacity="${f1(.4 + R() * .6)}"`);
        for (let i = 0; i < 6; i++) h += SPARK(f1(R() * 240), f1(R() * 240), f1(3 + R() * 3), '#fff6b0');
        h += `<path d="M184,40 A28,28 0 1 0 212,84 A23,23 0 1 1 184,40Z" fill="#fff6b0"/>` +
          `<path d="M0,300 Q60,260 120,290 Q180,250 240,280 L240,400 L0,400Z" fill="#3a1f6b"/><path d="M0,340 Q80,310 160,340 Q200,328 240,336 L240,400 L0,400Z" fill="#2a154f"/>` +
          `<path d="M170,262 L170,236 L176,236 L176,228 L182,236 L194,236 L194,226 L200,216 L206,226 L206,262Z" fill="#2a154f"/>` + C(188, 246, 2.5, '#ffe066') + C(200, 236, 2, '#ffe066');
        break;
      }
      case 5: {
        h = `<defs>${grad('g', '#a8e4ff', '#f0ffe8')}</defs><rect width="240" height="400" fill="url(#${u}g)"/>` + C(40, 50, 24, '#fff38a') + cloud(150, 60, 1) + cloud(200, 110, .7) +
          `<path d="M0,250 Q70,200 140,240 Q190,210 240,230 L240,400 L0,400Z" fill="#a8e88a"/>`;
        for (let x = -4; x < 244; x += 18) h += `<path d="M${x},318 L${x},270 L${x + 6},262 L${x + 12},270 L${x + 12},318Z" fill="#fff" stroke="#e0c8e8"/>`;
        h += `<rect y="280" width="240" height="6" fill="#fff"/><rect y="302" width="240" height="6" fill="#fff"/><rect y="312" width="240" height="88" fill="#7fd86a"/>`;
        for (let i = 0; i < 16; i++) {
          const x = f1(R() * 240), y = f1(320 + R() * 74), pc = ['#ff5fae', '#ffe066', '#c77dff', '#fff', '#ff8c5a'][i % 5];
          h += L(`M${x},${y} L${x},${y + 10}`, '#3f9f3a', 1.6);
          for (let k = 0; k < 5; k++) { const a = k * 1.2566; h += C(f1(x + Math.cos(a) * 3.4), f1(y + Math.sin(a) * 3.4), 2.8, pc); }
          h += C(x, y, 2, '#ffb800');
        }
        h += `<g transform="translate(196 160) rotate(-12)">` + E(-6, 0, 7, 10, '#ff8fd0') + E(6, 0, 7, 10, '#c77dff') + E(0, 0, 1.6, 8, '#3a2030') + `</g>`;
        break;
      }
      default: {
        h = `<rect width="240" height="400" fill="#1f0b3a"/>`;
        const bc = ['#ff4fa3', '#4fb8ff', '#ffd84a', '#3ddc97', '#c77dff'];
        for (let i = 0; i < 5; i++) { const x = 10 + i * 55; h += `<path d="M120,40 L${x - 18},300 L${x + 18},300Z" fill="${bc[i]}" opacity=".22"/>`; }
        h += L('M120,0 L120,18', '#aaa', 2) + `<circle cx="120" cy="40" r="22" fill="#d8d8e8" stroke="#888"/>` + L('M98,40 L142,40 M101,29 L139,29 M101,51 L139,51 M120,18 L120,62 M108,20 Q104,40 108,60 M132,20 Q136,40 132,60', '#888', 1) + SPARK(112, 32, 4);
        for (let y = 300, r = 0; y < 400; y += 25, r++) for (let x = 0; x < 240; x += 40) h += `<rect x="${x + 1}" y="${y + 1}" width="38" height="23" fill="${bc[(x / 40 + r * 2) % 5]}" opacity="${(x / 40 + r) % 2 ? .9 : .55}"/>`;
        for (let i = 0; i < 14; i++) h += SPARK(f1(R() * 240), f1(70 + R() * 220), f1(2 + R() * 3), pick(bc));
      }
    }
    return h;
  }

  /* opt: { bg:bool, vb, w, h, par, cls, noHair, noHead, noAcc, noBody } */
  function dollSVG(o, opt = {}) {
    o = fixOutfit(o);
    const u = 'dz' + (++UID);
    const sk = SKIN[o.skin];
    const hb = hairSVG(o.hair.s, HAIR[o.hair.c]);
    const ac = opt.noAcc ? { head: '', body: '', pet: '' } : accSVG(o.acc.s, CLOTH[o.acc.c], sk);
    let s = '';
    if (opt.bg !== false) s += sceneSVG(o.bg.s, u) + E(120, 390, 54, 7, '#000', 'opacity=".16"');
    s += '<g class="dd-dollg">';
    if (!opt.noHair) s += hb.back;
    if (!opt.noBody) {
      s += bodySVG(sk) + shoesSVG(o.shoes.s, CLOTH[o.shoes.c], sk);
      if (o.dress.s >= 0) s += dressSVG(o.dress.s, CLOTH[o.dress.c]);
      else s += bottomSVG(o.bottom.s, CLOTH[o.bottom.c]) + topSVG(o.top.s, CLOTH[o.top.c]);
      s += ac.body;
    }
    if (!opt.noHead) s += headSVG(o);
    if (!opt.noHair) s += hb.front;
    s += ac.head + '</g>' + ac.pet;
    const size = opt.w ? `width="${opt.w}" height="${opt.h}"` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opt.vb || '0 0 240 400'}" ${size} preserveAspectRatio="${opt.par || 'xMidYMid meet'}" class="${opt.cls || ''}">${s}</svg>`;
  }
  const portrait = (o, cls) => dollSVG(o, { bg: false, vb: '44 18 152 150', cls: cls || '' });
  function svgImg(str) { const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str); return im; }

  // wardrobe thumbnails
  const ACC_VB = [null, '84 20 72 40', '76 78 88 42', '116 24 70 62', '62 16 116 104', '74 18 92 56', '136 228 50 70', '30 170 62 92', '98 136 44 34', '150 322 88 76'];
  function thumbSVG(k, i, o) {
    const t = JSON.parse(JSON.stringify(o));
    const base = { bg: false };
    if (k === 'skin') { t.skin = i; return dollSVG(t, { ...base, vb: '62 30 116 116', noAcc: true }); }
    if (k === 'eyes') { t.eyes.s = i; return dollSVG(t, { ...base, vb: '86 78 68 40', noHair: true, noAcc: true, noBody: true }); }
    if (k === 'hair') { t.hair.s = i; return dollSVG(t, { ...base, vb: '26 20 188 232', noAcc: true, noBody: true }); }
    if (k === 'top') { t.top.s = i; t.dress.s = -1; return dollSVG(t, { ...base, vb: '66 128 108 108', noHair: true, noHead: true, noAcc: true }); }
    if (k === 'bottom') { t.bottom.s = i; t.dress.s = -1; return dollSVG(t, { ...base, vb: '52 204 136 188', noHair: true, noHead: true, noAcc: true }); }
    if (k === 'dress') { t.dress.s = i; return dollSVG(t, { ...base, vb: '30 130 180 262', noHair: true, noHead: true, noAcc: true }); }
    if (k === 'shoes') { t.shoes.s = i; t.dress.s = -1; t.bottom.s = 0; return dollSVG(t, { ...base, vb: '86 316 68 78', noHair: true, noHead: true, noAcc: true }); }
    if (k === 'acc') { t.acc.s = i; if (!i) return '<span class="dd-none">none</span>'; return dollSVG(t, { ...base, vb: ACC_VB[i] }); }
    if (k === 'bg') { return `<svg viewBox="0 30 240 340" preserveAspectRatio="xMidYMid slice">${sceneSVG(i, 'th' + (++UID))}</svg>`; }
    return '';
  }

  /* =========================================================
     Shared page chrome
     ========================================================= */
  /* clip-art icons: flat fills, thick black outlines (viewBox 0 0 20 20) */
  const ICONS = {
    heart: '<path d="M10 17.5 C3 12.5 1.2 8.6 3.3 5.4 C5.3 2.6 8.6 3.2 10 6.3 C11.4 3.2 14.7 2.6 16.7 5.4 C18.8 8.6 17 12.5 10 17.5Z" fill="#ff3399"/><path d="M5 7.2 Q5.6 5.2 7.6 5.3" fill="none" stroke="#fff" stroke-width="1.6"/>',
    star: `<path d="${starD(10, 10.8, 9.2, 4)}" fill="#ffee00"/>`,
    home: '<path d="M1.5 10.5 L10 2.5 L18.5 10.5Z" fill="#ff3366"/><rect x="4" y="10.5" width="12" height="7.5" fill="#ffff99"/><rect x="8.3" y="12.6" width="3.6" height="5.4" fill="#9966ff"/>',
    dress: '<path d="M7 1.8 L13 1.8 L12.4 7.2 L17.5 18.2 L2.5 18.2 L7.6 7.2Z" fill="#ff66cc"/><path d="M7.6 7.2 L12.4 7.2" fill="none"/><path d="M6 14 L8 12 L10 14 L12 12 L14 14" fill="none" stroke="#fff" stroke-width="1.2"/>',
    games: '<rect x="1.2" y="5.5" width="17.6" height="10" rx="4" fill="#9966ff"/><path d="M5.2 8.2 V12.8 M2.9 10.5 H7.5" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="13" cy="9" r="1.5" fill="#ffee00"/><circle cx="15.6" cy="11.7" r="1.5" fill="#ff3399"/>',
    bow: '<path d="M10 10 L2 4.5 L2 15.5Z M10 10 L18 4.5 L18 15.5Z" fill="#ff3399"/><rect x="7.8" y="7.8" width="4.4" height="4.4" fill="#ffccee"/>',
    purse: '<path d="M6 8.5 Q6 2.8 10 2.8 Q14 2.8 14 8.5" fill="none" stroke-width="2"/><path d="M2.5 8.5 L17.5 8.5 L16 18 L4 18Z" fill="#ff66cc"/><circle cx="10" cy="11.5" r="1.6" fill="#ffee00"/>',
    quiz: '<circle cx="10" cy="10" r="8.3" fill="#33ccff"/><path d="M7 7.6 Q7 4.6 10 4.6 Q13 4.6 13 7.4 Q13 9.4 10.6 10.2 L10.6 12" fill="none" stroke="#fff" stroke-width="2.2"/><rect x="9.4" y="13.6" width="2.4" height="2.4" fill="#fff" stroke="none"/>',
    camera: '<rect x="1.8" y="6" width="16.4" height="11.5" fill="#d6d6e0"/><rect x="5.5" y="3.4" width="5.5" height="2.6" fill="#888"/><circle cx="10" cy="11.7" r="3.8" fill="#33ccff"/><circle cx="15.5" cy="8.4" r="1" fill="#ff3399" stroke="none"/>',
    dice: '<rect x="2.3" y="2.3" width="15.4" height="15.4" rx="2" fill="#fff"/><g fill="#ff3399" stroke="none"><circle cx="6.3" cy="6.3" r="1.6"/><circle cx="13.7" cy="6.3" r="1.6"/><circle cx="10" cy="10" r="1.6"/><circle cx="6.3" cy="13.7" r="1.6"/><circle cx="13.7" cy="13.7" r="1.6"/></g>',
    undo: '<path d="M5 9.5 H12 Q17 9.5 17 13.2 Q17 17 12 17 H7.5" fill="none" stroke-width="4"/><path d="M5 9.5 H12 Q17 9.5 17 13.2 Q17 17 12 17 H7.5" fill="none" stroke="#ffee00" stroke-width="1.6"/><path d="M7.2 4.6 L1.8 9.5 L7.2 14.4Z" fill="#ffee00"/>',
    spark: `<path d="${sparkD(10, 10, 9)}" fill="#ffee00"/>`,
    lock: '<path d="M6.3 9 V6.4 Q6.3 2.6 10 2.6 Q13.7 2.6 13.7 6.4 V9" fill="none" stroke-width="2.2"/><rect x="3.6" y="9" width="12.8" height="9" fill="#ffcc00"/><rect x="9.2" y="11.5" width="1.6" height="3.6" fill="#000" stroke="none"/>',
    pony: '<path d="M4.5 19 L5.6 9.5 Q6 3.8 11 3.2 L12.8 0.8 L13.6 3.8 Q18 5.6 18.8 10.6 Q19.2 13.4 16.6 13.2 L12.4 11.8 L11.4 19Z" fill="#fff"/><path d="M11.2 3.4 Q6.2 3.4 5.2 8.4 Q3 11.4 3.8 16 Q6.2 12 7.2 9.6 Q8.4 6.2 12 4.4Z" fill="#ff66cc"/><circle cx="14.6" cy="7.4" r="1.1" fill="#000" stroke="none"/><circle cx="17.2" cy="11.4" r=".6" fill="#000" stroke="none"/>',
    cupcake: '<path d="M4 11.5 L16 11.5 L14.4 18.6 L5.6 18.6Z" fill="#ff66cc"/><path d="M7.5 12 L8 18.4 M12.5 12 L12 18.4" fill="none" stroke="#fff" stroke-width="1.2"/><path d="M2.8 11.8 Q1.8 8.2 5.8 7.8 Q6.8 4.2 10 5 Q13.2 4.2 14.2 7.8 Q18.2 8.2 17.2 11.8Z" fill="#ffccee"/><circle cx="10" cy="3.6" r="2.3" fill="#ff0033"/><path d="M6 9.4 L7.2 9 M12.6 8.6 L13.8 9.2 M9.4 7.4 L10.6 7.6" fill="none" stroke="#33ccff" stroke-width="1.2"/>',
    heel: '<path d="M1.6 13.6 Q2 10.2 5.4 10.8 L10.6 13 Q14.6 13.2 16.2 6.4 L18.6 6.8 L18.4 17.6 L16.4 17.6 L16.6 12.6 Q15.2 15.6 12 15.8 L5.2 16 Q1.8 16.2 1.6 13.6Z" fill="#ff3399"/><path d="M4 12.4 L6.4 12.8" fill="none" stroke="#fff" stroke-width="1.2"/>'
  };
  const ic = (n, s = 16, cls = '') => `<svg class="dd-ic ${cls}" viewBox="0 0 20 20" width="${s}" height="${s}" stroke="#000" stroke-width="1.4" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

  const NAV = [['/games', 'Games'], ['/dressup', 'Dress Up'], ['/movies', 'Movies'], ['/club', 'Club'], ['/activities', 'Activities'], ['/parents', 'Parents']];
  const TAB_OF = { '/quiz': '/activities', '/closet': '/activities', '/friends': '/activities' };
  const twinkles = n => Array.from({ length: n }, (_, i) => `<i class="dd-tw" style="left:${(i * 41 + 7) % 100}%;top:${(i * 59 + 11) % 86}%;animation-delay:${(i % 5) * .25}s">&#10022;</i>`).join('');
  // header() opens the centered 760px page column; foot() closes it.
  // The Games and Club areas are their own little "microsites" with their own banner and nav.
  function header(active, sec) {
    active = TAB_OF[active] || active;
    const logo = `<div class="dd-logo" data-go="/" data-status="DollyDazzle.com Main Page"><span class="dd-logo-t">DollyDazzle</span><span class="dd-logo-c">.com</span><span class="dd-spk s1">&#10022;</span><span class="dd-spk s2">&#10022;</span><span class="dd-spk s3">&#10023;</span></div>`;
    if (sec === 'games') return `<div class="dd-wrap dd-sec-games"><div class="dd-head dd-ghead">${twinkles(9)}
      <div class="dd-glogo" data-go="/games" data-status="DollyDazzle Game Zone"><small>DollyDazzle</small><b>GAME ZONE</b></div>
      <nav class="dd-mm">${GAMES.map(g => `<button class="dd-mmb ${active === '/games/' + g.id ? 'on' : ''}" data-go="/games/${g.id}" data-status="Play ${g.title}!" aria-label="${g.title}">${ic(g.icon, 30)}</button>`).join('')}</nav>
      <u class="dd-back" data-go="/">&laquo; Back to Main Page</u>
    </div>`;
    if (sec === 'club') return `<div class="dd-wrap dd-sec-club"><div class="dd-head dd-chead">${twinkles(9)}
      <div class="dd-clogo" data-go="/club" data-status="Club DollyDazzle"><small>Club</small><span>DollyDazzle</span></div>
      <nav class="dd-cnav"><button class="dd-cnb ${active === '/club' ? 'on' : ''}" data-go="/club">Join / My Card</button><button class="dd-cnb ${active === '/club/lounge' ? 'on' : ''}" data-go="/club/lounge">Members Lounge</button></nav>
      <u class="dd-back" data-go="/">&laquo; Back to Main Page</u>
    </div>`;
    return `<div class="dd-wrap"><div class="dd-head">${twinkles(9)}${logo}
      <nav class="dd-nav">${NAV.map(([p, l]) => `<button class="dd-navb ${active === p ? 'on' : ''}" data-go="${p}">${l}</button>`).join('')}</nav>
    </div>`;
  }
  // mystery-meat nav: labels only appear in the status bar on hover / press
  function wireStatus(page, ctx) {
    const set = e => { const el = e.target.closest && e.target.closest('[data-status]'); if (el) ctx.setStatus(el.dataset.status); };
    ctx.on(page, 'pointerover', set); ctx.on(page, 'pointerdown', set);
    ctx.on(page, 'pointerout', e => { if (e.target.closest && e.target.closest('[data-status]')) ctx.setStatus('Done'); });
    ctx.on(page, 'click', e => {
      const t = e.target.closest && e.target.closest('.dd-f-send, .dd-f-mail, .dd-f-legal');
      if (!t) return;
      if (t.classList.contains('dd-f-send')) sendFriend(ctx);
      else if (t.classList.contains('dd-f-mail')) ctx.alert('Opening your e-mail program...<br><br>To: <b>webmaster@dollydazzle.com</b><br><br><small>If nothing happened, your computer may not have an e-mail program set up. Ask a grown-up!</small>');
      else popup(ctx, 'Privacy Policy & Terms - DollyDazzle.com', `<div class="dd-pophead">Privacy Policy &amp; Terms of Use</div><div class="dd-scroll">
        <p><b>1. Privacy.</b> DollyDazzle.com does not collect personal information from children. Club cards and saved looks stay on this computer only.</p>
        <p><b>2. Cookies.</b> We use "cookies" (not the yummy kind!) to remember your high scores.</p>
        <p><b>3. Be Nice.</b> DollyDazzle.com is a place for sparkle and friendship. Always ask a grown-up before going on the Internet.</p>
        <p><b>4. Terms.</b> All characters, names and images &copy; 2003 DollyDazzle Co. All Rights Reserved. Pages may not be copied without permission.</p>
        <p><b>5. Changes.</b> This policy was last updated 03/14/2003.</p></div>`, 360);
    });
  }
  function popup(ctx, title, html, width = 340) { ctx.sfx.pop(); return ctx.window({ title, html: `<div class="site-dollydazzle dd-pop">${html}</div>`, width }); }
  function sendFriend(ctx) {
    const w = popup(ctx, 'Send this page to a friend! - DollyDazzle.com', `<div class="dd-pophead">Send to a Friend!</div>
      <p>Tell your BFF about DollyDazzle.com!</p>
      <table class="dd-form"><tr><th>Your name:</th><td><input class="dd-in" maxlength="14"></td></tr><tr><th>Friend:</th><td><input class="dd-in" maxlength="14"></td></tr></table>
      <p><small>Ask a grown-up before sending! We don't keep any names.</small></p>
      <button class="dd-gel dd-send">Send it! &raquo;</button>`);
    w.body.querySelector('.dd-send').onclick = () => { ctx.sfx.imMsg(); w.close(); ctx.toast('&#9993; Your e-card is on its way! (Thanks for sharing!)'); };
  }
  // a "sliced GIF" title bar for boxes
  const tbar = (t, cls = '') => `<h3 class="dd-tbar ${cls}">${t}</h3>`;
  function foot(ctx, counter) {
    return `<div class="dd-foot">
      ${counter ? `<div class="dd-count">You are visitor # ${ctx.counter(20021)}</div>` : ''}
      <div class="dd-flinks">[ <u data-go="/">Home</u> | <u data-go="/games">Games</u> | <u data-go="/dressup">Dress Up</u> | <u data-go="/movies">Movies</u> | <u data-go="/club">Club</u> | <u data-go="/activities">Activities</u> | <u data-go="/parents">Parents</u> | <u data-go="/help">Help</u> ]</div>
      <div class="dd-flinks">[ <u data-go="/sitemap">Site Map</u> | <u class="dd-f-send">Send this page to a friend</u> | <u class="dd-f-mail">E-mail the Webmaster</u> | <u data-go="/guestbook">Sign our Guestbook!</u> ]</div>
      <div class="dd-copy">&copy; 2003 DollyDazzle Co. All Rights Reserved | <u class="dd-f-legal">Privacy</u> | <u data-go="/parents">Parents</u> | <u class="dd-f-legal">Terms</u></div></div></div>`;
  }
  function burst(host, x, y, n, chars, cols) {
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span');
      s.className = 'dd-burst';
      s.textContent = pick(chars || ['✦', '✧', '♥', '★']);
      s.style.left = x + 'px'; s.style.top = y + 'px';
      s.style.color = pick(cols || ['#ff4fa3', '#ffd84a', '#fff', '#c77dff', '#7fd0ff']);
      const a = Math.random() * Math.PI * 2, d = 40 + Math.random() * 70;
      s.style.setProperty('--dx', Math.cos(a) * d + 'px'); s.style.setProperty('--dy', Math.sin(a) * d + 'px');
      s.style.fontSize = (12 + Math.random() * 14) + 'px';
      host.appendChild(s);
      setTimeout(() => s.remove(), 900);
    }
  }
  function markPlayed(ctx, id) {
    const p = ctx.store.get('played', {}); p[id] = 1; ctx.store.set('played', p);
    if (p.pony && p.cafe && p.runway) ctx.award('superstar', '👑', 'DollyDazzle Superstar (played every game)');
  }
  const isMember = ctx => !!ctx.store.get('club', null);

  /* =========================================================
     HOME
     ========================================================= */
  const SWAN = { skin: 1, eyes: { s: 2, c: 0 }, hair: { s: 0, c: 0 }, top: { s: 0, c: 0 }, bottom: { s: 0, c: 1 }, dress: { s: 1, c: 5 }, shoes: { s: 4, c: 5 }, acc: { s: 1, c: 1 }, bg: { s: 4 } };
  // Flash intro with "Skip Intro", once per browser session
  function home(page, ctx) {
    let seen = '1';
    try { seen = sessionStorage.getItem('dd_intro'); } catch (e) { /* storage blocked: skip intro */ }
    if (!seen && !ctx.params.skip) { intro(page, ctx); return; }
    homeMain(page, ctx);
  }
  function intro(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Welcome!');
    page.innerHTML = `<div class="dd-intro">
      <div class="dd-istage">${twinkles(22)}
        <div class="dd-iload"><b>Loading...</b><div class="dd-ibar"><i></i></div></div>
        <div class="dd-idoll">${dollSVG(DAZZLE, { bg: false })}</div>
        <div class="dd-iword"><span class="dd-logo-t">DollyDazzle</span><span class="dd-logo-c">.com</span></div>
        <div class="dd-itag">Where every girl can SPARKLE!</div>
        <button class="dd-gel big dd-ienter">Click here to ENTER &raquo;</button>
        <u class="dd-skip">Skip Intro &gt;&gt;</u>
      </div>
      <div class="dd-ireq">This site requires <b>Macromedia Flash Player 6</b>. <u class="dd-getflash">Get it here!</u> &nbsp;|&nbsp; <u class="dd-lowbw">Low bandwidth version</u></div>
      <div class="dd-copy">&copy; 2003 DollyDazzle Co. All Rights Reserved.</div>
    </div>`;
    const done = to => { try { sessionStorage.setItem('dd_intro', '1'); } catch (e) { /* ignore */ } if (to) ctx.go(to); else { homeMain(page, ctx); ctx.relayout && ctx.relayout(); } };
    page.querySelector('.dd-skip').onclick = () => { ctx.sfx.click(); done(); };
    page.querySelector('.dd-ienter').onclick = () => { ctx.sfx.click(); done(); };
    page.querySelector('.dd-lowbw').onclick = () => done('/sitemap');
    page.querySelector('.dd-getflash').onclick = () => ctx.alert('You already have <b>Flash Player 6</b> installed!<br><br>Click <b>OK</b> to continue.');
    ctx.sparkles(['#ff3399', '#fff', '#ffff99', '#cc99ff']);
  }
  function homeMain(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Dress Up, Games & Sparkle!');
    const best = k => ctx.store.get(k, 0);
    page.innerHTML = header('/') + `
      <div class="dd-splash" data-p="0">
        <div class="dd-panel p0">
          <div class="dd-splash-fx">${twinkles(12)}</div>
          <div class="dd-splash-doll">${dollSVG(DAZZLE, { bg: false })}</div>
          <div class="dd-bisc" title="Pet Biscuit!"><svg viewBox="150 322 88 76">${biscuitSVG('#ff4fa3')}</svg></div>
          <div class="dd-splash-text">
            <div class="dd-bubble">Hi! I'm <b>Dazzle</b>! Come play with me!</div>
            <h1 class="dd-script">Welcome to my <span>Sparkly World!</span></h1>
            <p>Dress up dolls, play games, take quizzes and join the Club with me &amp; my best friends!</p>
            <button class="dd-gel big" data-go="/dressup">Play Dress Up! &raquo;</button>
          </div>
        </div>
        <div class="dd-panel p1">
          <div class="dd-splash-fx">${twinkles(16)}</div>
          <div class="dd-swan">${dollSVG(SWAN, { bg: false })}</div>
          <div class="dd-movie">
            <div class="dd-newb">NEW! on Video &amp; DVD</div>
            <div class="dd-mpre">DollyDazzle in</div>
            <h1 class="dd-script">The Crystal Swan</h1>
            <p>A magical ballet of friendship, feathers &amp; sparkle! Coming Fall 2003.</p>
            <button class="dd-gel" data-go="/games/runway">Play the movie game! &raquo;</button>
            <button class="dd-gel lav" data-go="/movies">Watch the trailer</button>
          </div>
        </div>
        <div class="dd-panel p2">
          <div class="dd-splash-fx">${twinkles(12)}</div>
          <h1 class="dd-script">Play Games!</h1>
          <div class="dd-pgames">
            <div data-go="/games/pony">${ic('pony', 70)}<b>Pony Prance</b><span class="dd-new">NEW!</span></div>
            <div data-go="/games/cafe">${ic('cupcake', 70)}<b>Cupcake Caf&eacute;</b></div>
            <div data-go="/games/runway">${ic('heel', 70)}<b>Runway Rhythm</b></div>
          </div>
        </div>
        <div class="dd-pdots">${[0, 1, 2].map(i => `<button data-i="${i}">${i + 1}</button>`).join('')}</div>
      </div>
      <div class="dd-promos">
        <div class="dd-box">${tbar('Hot Games')}
          <table class="dd-hotg">
            <tr data-go="/games/pony"><td>${ic('pony', 24)}</td><td><u>Pony Prance</u><br><small>Best: ${best('hi_pony')}</small></td></tr>
            <tr data-go="/games/cafe"><td>${ic('cupcake', 24)}</td><td><u>Cupcake Caf&eacute;</u><br><small>Best: ${best('hi_cafe')}</small></td></tr>
            <tr data-go="/games/runway"><td>${ic('heel', 24)}</td><td><u>Runway Rhythm</u><br><small>Best: ${best('hi_runway')}</small></td></tr>
          </table>
        </div>
        <div class="dd-box dd-memb" data-go="/club">${tbar('DollyDazzle Club', 'lav')}
          ${ic('bow', 40)}<div class="dd-memb-t">Become a Member,<br><b>it's FREE!</b></div>
          <p>Get your own sparkly member card and unlock the secret Disco scene!</p>
          <u>Click here!</u>
        </div>
        <div class="dd-box" data-go="/friends">${tbar('Meet the Friends')}
          <div class="dd-fr">${FRIENDS.map(f => `<div class="dd-fcard" style="--fc:${f.color}">${portrait(f.o)}<b>${f.name}</b></div>`).join('')}</div>
          <u>Click here!</u>
        </div>
        <div class="dd-box">${tbar("What's New", 'lav')}
          <ul class="dd-stars">
            <li><b>Dress-Up Studio 2.0!</b> 60+ outfits</li>
            <li>Snap photos for your <u data-go="/closet">Closet</u></li>
            <li><u data-go="/quiz">Which friend are YOU?</u> <span class="dd-new">NEW!</span></li>
            <li>Biscuit learned a trick (tap him!)</li>
          </ul>
        </div>
      </div>
      ${foot(ctx, true)}`;
    const splash = page.querySelector('.dd-splash');
    let cur = 0, auto = true;
    const show = i => { cur = i; splash.dataset.p = i; splash.querySelectorAll('.dd-pdots button').forEach((b, k) => b.classList.toggle('on', k === i)); };
    show(0);
    splash.querySelector('.dd-pdots').onclick = e => { const b = e.target.closest('button'); if (!b) return; auto = false; ctx.sfx.click(); show(+b.dataset.i); };
    ctx.interval(() => { if (auto) show((cur + 1) % 3); }, 6000);
    page.querySelector('.dd-pgames').onclick = () => ctx.sfx.click();
    const bisc = page.querySelector('.dd-bisc');
    bisc.onclick = () => {
      ctx.sfx.tone(520, .08, { type: 'square', vol: .1 }); ctx.sfx.tone(380, .12, { type: 'square', vol: .1, delay: .1 });
      bisc.classList.remove('hop'); void bisc.offsetWidth; bisc.classList.add('hop');
      burst(page.querySelector('.dd-panel.p0'), bisc.offsetLeft + 30, bisc.offsetTop + 10, 6, ['♥'], ['#ff3399', '#ff99cc']);
    };
    const doll = page.querySelector('.dd-splash-doll');
    doll.onclick = () => { ctx.sfx.sparkle(); doll.classList.remove('twirl'); void doll.offsetWidth; doll.classList.add('twirl'); };
    ctx.sparkles(['#ff3399', '#fff', '#ffff99', '#cc99ff']);
  }

  /* =========================================================
     MOVIES / ACTIVITIES / PARENTS
     ========================================================= */
  function movies(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Movies');
    page.innerHTML = header('/movies') + `<div class="dd-pagewrap">
      <div class="dd-ptitle"><h2 class="dd-gif">DollyDazzle Movies</h2><span class="dd-psub">Sparkly stories on Video &amp; DVD!</span></div>
      <div class="dd-mrow">
        <div class="dd-poster">
          <div class="dd-splash-fx">${twinkles(14)}</div>
          <div class="dd-poster-doll">${dollSVG(SWAN, { bg: false })}</div>
          <div class="dd-poster-t"><small>DollyDazzle in</small><b class="dd-script">The Crystal Swan</b><i>Fall 2003</i></div>
        </div>
        <div class="dd-box dd-mtxt">${tbar('The Crystal Swan')}
          <p>When an enchanted swan glides onto Sparkle Lake, <b>Dazzle</b> discovers she is really a princess under a spell! With help from Rosie, Marisol, Kiki and a very brave puppy named Biscuit, Dazzle must dance the <b>Moonlight Ballet</b> before the last star fades...</p>
          <p class="dd-mfeat"><b>DVD Special Features:</b> sing-along, dance lessons, printable crown, and a secret sparkle game!</p>
          <div class="dd-mbtns">
            <button class="dd-gel dd-trailer">&#9654; Watch the trailer</button>
            <button class="dd-gel lav" data-go="/games/runway">Play the movie game! &raquo;</button>
          </div>
        </div>
      </div></div>${foot(ctx)}`;
    const lines = ['Once upon a time... on Sparkle Lake...', 'one girl had a secret...', 'she was a SWAN PRINCESS!', 'DollyDazzle in The Crystal Swan', 'Coming to Video & DVD Fall 2003!'];
    page.querySelector('.dd-trailer').onclick = () => {
      const w = popup(ctx, 'The Crystal Swan - Trailer (56k)', `<div class="dd-tlr on"></div><p class="dd-tlrc">Now playing: crystalswan_trailer_56k.swf</p>`, 360);
      const tl = w.body.querySelector('.dd-tlr');
      ctx.sfx.play('E5 G5 B5 E6:2 D6 B5 G5:2', { tempo: 240, type: 'triangle', vol: .08 });
      let i = 0; tl.textContent = lines[0];
      const id = setInterval(() => { i++; if (!tl.isConnected) { clearInterval(id); return; } tl.textContent = lines[i % lines.length]; }, 1600);
      ctx.cleanup(() => clearInterval(id));
    };
    ctx.sparkles(['#ff3399', '#fff', '#ffff99', '#cc99ff']);
  }
  const ACTS = [
    ['/quiz', 'quiz', 'Which Friend Are You?', 'Answer 6 super-secret questions and find your DollyDazzle BFF match!'],
    ['/closet', 'purse', 'My Closet', 'All the looks you snapped in the Dress-Up Studio. Wear them again!'],
    ['/friends', 'heart', 'Meet the Friends', 'Get to know Dazzle, Rosie, Marisol, Kiki and Biscuit the puppy.'],
    ['/dressup', 'dress', 'Dress-Up Studio', 'Mix &amp; match 60+ outfits, hairstyles and scenes. Snap a photo!'],
    ['/movies', 'star', 'Crystal Swan Fun', 'Watch the trailer for the brand-new DollyDazzle movie!'],
    ['/club', 'bow', 'Join the Club', 'Become a member, it\'s FREE! Make your own member card.']
  ];
  // Dazzle's Room: an illustrated image map with unlabeled hotspots (labels show in the status bar)
  function roomSVG() {
    const O = 'stroke="#000" stroke-width="2" stroke-linejoin="round"';
    let h = `<rect width="600" height="210" fill="#ffccee"/>`;
    for (let y = 14, r = 0; y < 160; y += 26, r++) for (let x = r % 2 ? 13 : 0; x < 610; x += 26) h += `<path d="${heartD(x, y, 9)}" fill="#ffb3dd"/>`;
    h += `<rect y="160" width="600" height="50" fill="#cc99ff"/><rect y="157" width="600" height="5" fill="#fff" ${O}/>`;
    // window (movies: look at the stars)
    h += `<g class="dd-hs" data-go="/movies" data-status="Look out the window... a movie is coming!"><rect x="20" y="20" width="110" height="90" fill="#330066" ${O}/>` +
      [[40, 40], [70, 32], [104, 50], [52, 76], [96, 88], [116, 30]].map(([x, y]) => `<path d="${sparkD(x, y, 5)}" fill="#ffff99"/>`).join('') +
      `<path d="M106,60 A14,14 0 1 0 120,80 A11,11 0 1 1 106,60Z" fill="#ffff99"/><path d="M75 20 V110 M20 65 H130" stroke="#fff" stroke-width="4"/><rect x="20" y="20" width="110" height="90" fill="none" ${O}/>` +
      `<path d="M12,14 Q30,60 18,118 L10,118Z M138,14 Q120,60 132,118 L140,118Z" fill="#ff66cc" ${O}/></g>`;
    // picture frames (friends)
    h += `<g class="dd-hs" data-go="/friends" data-status="Photos of my best friends!">` + FRIENDS.map((f, i) => `<rect x="${160 + i * 36}" y="${24 + (i % 2) * 12}" width="30" height="34" fill="${f.color}" ${O}/><circle cx="${175 + i * 36}" cy="${38 + (i % 2) * 12}" r="7" fill="#ffe0cc" stroke="#000"/><path d="M${168 + i * 36},${52 + (i % 2) * 12} Q${175 + i * 36},${44 + (i % 2) * 12} ${182 + i * 36},${52 + (i % 2) * 12}Z" fill="#fff"/>`).join('') + `</g>`;
    // bookshelf (quiz)
    h += `<g class="dd-hs" data-go="/quiz" data-status="My diary has a secret quiz!"><rect x="170" y="80" width="130" height="76" fill="#ffe0a0" ${O}/><path d="M170 118 H300" stroke="#000" stroke-width="2"/>` +
      ['#ff3399', '#33ccff', '#ffcc00', '#9966ff', '#33cc66', '#ff6633'].map((c, i) => `<rect x="${178 + i * 18}" y="${86 + (i % 2) * 4}" width="14" height="${30 - (i % 2) * 4}" fill="${c}" stroke="#000"/>`).join('') +
      `<rect x="180" y="124" width="40" height="28" fill="#ff66cc" stroke="#000"/><path d="${heartD(200, 138, 14)}" fill="#fff"/><text x="258" y="146" font-family="Arial Black,Arial" font-weight="bold" font-size="24" fill="#9966ff" stroke="#000" text-anchor="middle">?</text></g>`;
    // vanity mirror (dress up)
    h += `<g class="dd-hs" data-go="/dressup" data-status="My vanity mirror - time to dress up!"><ellipse cx="372" cy="70" rx="40" ry="50" fill="#ff99cc" ${O}/><ellipse cx="372" cy="70" rx="30" ry="40" fill="#ccf2ff" ${O}/><path d="M354 50 L366 40 M352 66 L378 42" stroke="#fff" stroke-width="4"/>` +
      `<rect x="322" y="118" width="100" height="14" fill="#fff" ${O}/><rect x="332" y="132" width="10" height="40" fill="#fff" ${O}/><rect x="402" y="132" width="10" height="40" fill="#fff" ${O}/><circle cx="346" cy="112" r="6" fill="#ff3399" stroke="#000"/><rect x="384" y="102" width="8" height="16" fill="#cc99ff" stroke="#000"/></g>`;
    // wardrobe (closet)
    h += `<g class="dd-hs" data-go="/closet" data-status="My closet - all my saved looks!"><rect x="446" y="18" width="94" height="150" fill="#fff" ${O}/><path d="M493 18 V168" stroke="#000" stroke-width="2"/><circle cx="486" cy="96" r="4" fill="#ffcc00" stroke="#000"/><circle cx="500" cy="96" r="4" fill="#ffcc00" stroke="#000"/>` +
      `<path d="${heartD(470, 50, 20)}" fill="#ff66cc" stroke="#000"/><path d="${heartD(516, 50, 20)}" fill="#ff66cc" stroke="#000"/></g>`;
    // computer (games)
    h += `<g class="dd-hs" data-go="/games" data-status="My computer - play games!"><rect x="40" y="134" width="80" height="58" fill="#e8e8e0" ${O}/><rect x="48" y="141" width="64" height="40" fill="#33ccff" ${O}/><path d="${heartD(80, 160, 16)}" fill="#ff3399"/><rect x="30" y="192" width="100" height="10" fill="#e8e8e0" ${O}/></g>`;
    // club bow on a gift box
    h += `<g class="dd-hs" data-go="/club" data-status="A present for Club members!"><rect x="550" y="150" width="40" height="40" fill="#cc99ff" ${O}/><rect x="566" y="150" width="8" height="40" fill="#ff3399" stroke="#000"/><path d="M570 150 L552 138 L552 156Z M570 150 L588 138 L588 156Z" fill="#ff3399" ${O}/></g>`;
    // rug + Biscuit
    h += `<ellipse cx="300" cy="190" rx="110" ry="16" fill="#ff99cc" stroke="#000" stroke-width="2"/><g transform="translate(150 98) scale(.62)">${biscuitSVG('#ff3399')}</g>`;
    return `<svg viewBox="0 0 600 210" class="dd-room">${h}</svg>`;
  }
  function activities(page, ctx) {
    ctx.setTitle("DollyDazzle.com - Dazzle's Room");
    page.innerHTML = header('/activities') + `<div class="dd-pagewrap">
      <div class="dd-roomwrap"><div class="dd-roomside"><h2 class="dd-gif">Dazzle's Room</h2><p>Click on things in my room to explore!</p><p class="dd-hint">&#9733; Psst! Watch the bottom of your browser to see where things go.</p></div>${roomSVG()}</div>
      <div class="dd-acts">${ACTS.map(([p, i, t, d], k) => `<div class="dd-box dd-act2" data-go="${p}">${tbar(t, k % 2 ? 'lav' : '')}${ic(i, 30)}<p>${d}</p><u>Click here!</u></div>`).join('')}</div>
      </div>${foot(ctx)}`;
    page.querySelector('.dd-room').addEventListener('pointerdown', e => { if (e.target.closest('.dd-hs')) ctx.sfx.pop(); });
    ctx.sparkles(['#ff3399', '#fff', '#ffff99', '#cc99ff']);
  }
  function lounge(page, ctx) {
    ctx.setTitle('Club DollyDazzle - Members Lounge');
    const m = ctx.store.get('club', null);
    page.innerHTML = header('/club/lounge', 'club') + `<div class="dd-pagewrap">` + (!m ? `
      <div class="dd-gate">${twinkles(12)}${ic('lock', 54)}
        <h2 class="dd-gif">Members Only!</h2>
        <p>Sorry, the <b>Members Lounge</b> is just for Club DollyDazzle members.</p>
        <button class="dd-gel big" data-go="/club">Sign Up Now! It's FREE! &raquo;</button>
        <p><small>Already a member? Your card is saved on <i>this</i> computer.</small></p>
      </div>` : `
      <div class="dd-ptitle"><h2 class="dd-gif">Members Lounge</h2><span class="dd-psub">Welcome back, <b>${esc(m.name)}</b>! &#9829;</span></div>
      <div class="dd-lounge">
        <div class="dd-box">${tbar('Password of the Week')}<div class="dd-pw">SPARKLEPUP</div><p>Shhh! Don't tell anyone who isn't in the Club!</p></div>
        <div class="dd-box">${tbar('Secret Disco Scene', 'lav')}<p>The <b>Club Disco</b> scene is unlocked in the Dress-Up Studio!</p><u data-go="/dressup">Go dress up &raquo;</u></div>
        <div class="dd-box">${tbar('Member Downloads')}<p>&#9733; DollyDazzle Desktop Wallpaper (800x600)<br>&#9733; Sparkle Screensaver (Win98/ME/XP)<br>&#9733; Buddy Icons</p><u class="dd-dl">Download now!</u></div>
      </div>`) + `</div>${foot(ctx)}`;
    const dl = page.querySelector('.dd-dl');
    if (dl) dl.onclick = () => ctx.alert('<b>Coming soon!</b><br><br>Our wallpapers and screensavers are still being made. Check back in a few weeks!');
    ctx.sparkles(['#cc99ff', '#fff', '#ff99cc']);
  }
  function sitemap(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Site Map');
    page.innerHTML = header('') + `<div class="dd-pagewrap"><div class="dd-ptitle"><h2 class="dd-gif">Site Map</h2><span class="dd-psub">Everything on DollyDazzle.com (text-only version)</span></div>
      <div class="dd-box dd-smap">${tbar('All Pages')}<ul>
        <li><u data-go="/">DollyDazzle.com Main Page</u></li>
        <li><u data-go="/games">Game Zone</u><ul><li><u data-go="/games/pony">Pony Prance</u></li><li><u data-go="/games/cafe">Cupcake Caf&eacute;</u></li><li><u data-go="/games/runway">Runway Rhythm</u></li></ul></li>
        <li><u data-go="/dressup">Dress-Up Studio</u><ul><li><u data-go="/closet">My Closet</u></li></ul></li>
        <li><u data-go="/movies">Movies</u><ul><li><u data-go="/movies">The Crystal Swan</u></li></ul></li>
        <li><u data-go="/club">Club DollyDazzle</u><ul><li><u data-go="/club">Join / My Card</u></li><li><u data-go="/club/lounge">Members Lounge</u> <small>(members only)</small></li></ul></li>
        <li><u data-go="/activities">Activities (Dazzle's Room)</u><ul><li><u data-go="/quiz">Which Friend Are You? Quiz</u></li><li><u data-go="/friends">Meet the Friends</u></li></ul></li>
        <li><u data-go="/guestbook">Guestbook</u></li><li><u data-go="/parents">For Parents</u></li><li><u data-go="/help">Help</u></li>
      </ul></div></div>${foot(ctx)}`;
  }
  const GB_SEED = [['Kaylee, age 9', 'I LOVE this site!!! Dazzle is sooo pretty. Biscuit is the cutest puppy EVER!!! :)'], ['ashley_k', 'pony prance is my favorite game. my high score is 1260!!!'], ['Brittany', 'can u add more dresses plz? and a mermaid scene!! &lt;3'], ['jess (8)', 'I got Rosie on the quiz!! Im a DREAMER'], ['Mia', 'hi to all my friends from Mrs. Parker\'s class!!!']];
  function guestbook(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Guestbook');
    const draw = () => {
      const mine = ctx.store.get('gb', []);
      page.querySelector('.dd-gbl').innerHTML = mine.concat(GB_SEED.map(([n, m]) => ({ n, m, seed: 1 }))).map(e => `<div class="dd-gbe"><b>${e.seed ? e.n : esc(e.n)}</b> wrote:<br>${e.seed ? e.m : esc(e.m)}</div>`).join('');
    };
    page.innerHTML = header('') + `<div class="dd-pagewrap"><div class="dd-ptitle"><h2 class="dd-gif">Sign our Guestbook!</h2><span class="dd-psub">Tell us what you think of DollyDazzle.com!</span></div>
      <div class="dd-gb">
        <div class="dd-box">${tbar('Sign the Guestbook')}<table class="dd-form"><tr><th>Name:</th><td><input class="dd-in dd-gbn" maxlength="16"></td></tr>
          <tr><th>Message:</th><td><textarea class="dd-in dd-gbm" maxlength="120" rows="3"></textarea></td></tr></table>
          <p><small>Don't write your last name, address or phone number!</small></p><button class="dd-gel dd-gbs">Sign it! &raquo;</button></div>
        <div class="dd-box">${tbar('Messages', 'lav')}<div class="dd-scroll dd-gbl"></div></div>
      </div></div>${foot(ctx)}`;
    draw();
    page.querySelector('.dd-gbs').onclick = () => {
      const n = page.querySelector('.dd-gbn').value.trim(), m = page.querySelector('.dd-gbm').value.trim();
      if (!n || !m) { ctx.sfx.error(); ctx.alert('Please fill in your name AND a message!'); return; }
      const l = ctx.store.get('gb', []); l.unshift({ n: n.slice(0, 16), m: m.slice(0, 120) }); ctx.store.set('gb', l.slice(0, 20));
      page.querySelector('.dd-gbn').value = ''; page.querySelector('.dd-gbm').value = '';
      ctx.sfx.coin(); ctx.toast('Thanks for signing our Guestbook! &#9829;'); draw();
    };
  }
  function help(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Help');
    page.innerHTML = header('') + `<div class="dd-pagewrap"><div class="dd-ptitle"><h2 class="dd-gif">Help</h2><span class="dd-psub">Having trouble?</span></div>
      <div class="dd-box dd-uc">${tbar('Under Construction')}<div class="dd-ucsign"><b>UNDER CONSTRUCTION</b></div>
        <p>Sorry! This section is <b>coming soon!</b> Our Help pages are still being built by our elves.</p>
        <p>In the meantime, try the <u data-go="/sitemap">Site Map</u> or <u class="dd-f-mail">E-mail the Webmaster</u>.</p>
        <p><u data-go="/">&laquo; Back to Main Page</u></p></div></div>${foot(ctx)}`;
  }
  function parents(page, ctx) {
    ctx.setTitle('DollyDazzle.com - For Parents');
    page.innerHTML = header('/parents') + `<div class="dd-pagewrap">
      <div class="dd-ptitle"><h2 class="dd-gif">For Parents</h2><span class="dd-psub">Information for moms, dads &amp; grown-ups</span></div>
      <div class="dd-box dd-ptext">${tbar('A Note to Parents', 'lav')}
        <p>Welcome to <b>DollyDazzle.com</b>! Our site is designed for girls ages 4 and up, with games, dress-up activities and creative play that encourage imagination and friendship.</p>
        <p><b>Privacy:</b> DollyDazzle.com does not collect any personal information. Club member cards and saved looks are stored only on <i>this computer</i>. We never ask your child for an e-mail address, phone number or home address.</p>
        <p><b>Sounds:</b> Many games play music. You can turn sounds off with the Sound button at the bottom of the browser window.</p>
        <p><b>System requirements:</b> 800x600 screen or larger, Flash Player 5 or higher, 56k modem or faster. Best viewed with sound ON!</p>
        <p>Questions? Write to the DollyDazzle Fun Team, P.O. Box 2003, Sparkle Valley.</p>
        <p class="dd-pback"><u data-go="/">&laquo; Back to DollyDazzle.com</u></p>
      </div></div>${foot(ctx)}`;
  }

  /* =========================================================
     DRESS-UP STUDIO
     ========================================================= */
  function dressup(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Dress-Up Studio');
    let o = fixOutfit(ctx.store.get('outfit', DAZZLE));
    let cat = ctx.store.get('tab', 'hair');
    if (!CATS.find(c => c.k === cat)) cat = 'hair';
    const hist = [];
    const closetN = () => ctx.store.get('closet', []).length;
    page.innerHTML = header('/dressup') + `
      <div class="dd-studio">
        <div class="dd-stagebox"><div class="dd-doll"></div><div class="dd-camflash"></div><div class="dd-itemname"></div></div>
        <div class="dd-actions">
          <button class="dd-act" data-a="rand">${ic('dice', 18)}Random</button>
          <button class="dd-act" data-a="undo">${ic('undo', 18)}Undo</button>
          <button class="dd-act" data-a="reset">${ic('spark', 18)}Reset</button>
          <button class="dd-act dd-snap" data-a="snap">${ic('camera', 22)}<span>Snap a Photo!</span></button>
          <button class="dd-act dd-closetb" data-go="/closet">${ic('purse', 18)}Closet <b class="dd-cn">${closetN()}</b></button>
        </div>
        <div class="dd-wardrobe">
          <div class="dd-tabs">${CATS.map(c => `<button class="dd-tab" data-k="${c.k}">${c.label}</button>`).join('')}</div>
          <div class="dd-items"></div>
          <div class="dd-colors"></div>
        </div>
      </div>
      <div class="dd-under">
        <div class="dd-tip"><b class="dd-new">TIP!</b> Pick a category tab, tap an item, then tap a color! Hit <b>Snap a Photo!</b> to save your look to your Closet. Your look also walks the catwalk in <u data-go="/games/runway">Runway Rhythm</u>!</div>
      </div>
      ${foot(ctx)}`;
    const dollEl = page.querySelector('.dd-doll'), stageBox = page.querySelector('.dd-stagebox');
    const itemsEl = page.querySelector('.dd-items'), colorsEl = page.querySelector('.dd-colors'), nameEl = page.querySelector('.dd-itemname');

    function drawDoll(bounce) {
      dollEl.innerHTML = dollSVG(o, { cls: 'dd-bigdoll', vb: '6 18 228 380', par: 'xMidYMid slice' });
      if (bounce) {
        dollEl.classList.remove('boing'); void dollEl.offsetWidth; dollEl.classList.add('boing');
        burst(stageBox, stageBox.clientWidth / 2 + rnd(-40, 40), rnd(60, 200), 6);
      }
    }
    function showName(t) { nameEl.textContent = '★ ' + t + ' ★'; nameEl.classList.remove('pop'); void nameEl.offsetWidth; nameEl.classList.add('pop'); }
    function activeIdx(k) { return k === 'skin' ? o.skin : o[k].s; }
    function drawTabs() { page.querySelectorAll('.dd-tab').forEach(b => b.classList.toggle('on', b.dataset.k === cat)); }
    function drawItems() {
      const n = NAMES[cat].length, cur = activeIdx(cat);
      const wearingDress = o.dress.s >= 0;
      let html = '';
      for (let i = 0; i < n; i++) {
        const sel = i === cur && !(wearingDress && (cat === 'top' || cat === 'bottom'));
        const locked = cat === 'bg' && i === DISCO && !isMember(ctx);
        html += `<button class="dd-item ${sel ? 'on' : ''} ${locked ? 'locked' : ''}" data-i="${i}" title="${NAMES[cat][i]}">${thumbSVG(cat, i, o)}${locked ? `<b class="dd-lock">${ic('lock', 22)}</b>` : ''}<small>${NAMES[cat][i]}</small></button>`;
      }
      itemsEl.innerHTML = html;
    }
    function drawColors() {
      const c = CATS.find(x => x.k === cat);
      if (!c.colors) { colorsEl.innerHTML = `<span class="dd-clabel">${cat === 'skin' ? '&#9829; Everyone is beautiful! &#9829;' : '&#9733; Pick a place to pose! &#9733;'}</span>`; return; }
      colorsEl.innerHTML = `<span class="dd-clabel">Colors:</span>` + c.colors.map((col, i) => `<button class="dd-sw ${o[cat].c === i ? 'on' : ''}" data-c="${i}" style="--sw:${col}"></button>`).join('');
    }
    function save() { ctx.store.set('outfit', o); }
    function push() { hist.push(JSON.stringify(o)); if (hist.length > 40) hist.shift(); }
    function refresh(bounce) { save(); drawDoll(bounce); drawItems(); drawColors(); }

    page.querySelector('.dd-tabs').onclick = e => {
      const b = e.target.closest('.dd-tab'); if (!b) return;
      cat = b.dataset.k; ctx.store.set('tab', cat); ctx.sfx.click(); drawTabs(); drawItems(); drawColors();
    };
    itemsEl.onclick = e => {
      const b = e.target.closest('.dd-item'); if (!b) return;
      const i = +b.dataset.i;
      if (b.classList.contains('locked')) { ctx.sfx.error(); ctx.toast('🔒 The <b>Club Disco</b> scene is for Club members! Join the Club to unlock it.'); return; }
      push();
      if (cat === 'skin') o.skin = i;
      else {
        o[cat].s = i;
        if (cat === 'top' || cat === 'bottom') o.dress.s = -1;
      }
      ctx.sfx.pop();
      if (cat === 'acc' && i === 9) { ctx.sfx.tone(520, .08, { type: 'square', vol: .1, delay: .1 }); ctx.sfx.tone(380, .12, { type: 'square', vol: .1, delay: .2 }); }
      showName(NAMES[cat][i]);
      refresh(true);
    };
    colorsEl.onclick = e => {
      const b = e.target.closest('.dd-sw'); if (!b) return;
      push();
      o[cat].c = +b.dataset.c;
      if (cat === 'top' || cat === 'bottom') o.dress.s = -1;
      if (cat === 'dress' && o.dress.s < 0) o.dress.s = 0;
      if (cat === 'acc' && o.acc.s === 0) o.acc.s = 3;
      ctx.sfx.tone(900 + o[cat].c * 120, .1, { type: 'sine', vol: .12 });
      refresh(true);
    };
    page.querySelector('.dd-actions').onclick = e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = b.dataset.a;
      if (a === 'rand') {
        push(); o = fixOutfit(randomOutfit(isMember(ctx))); ctx.sfx.sparkle(); showName('Surprise Look!');
        refresh(true); burst(stageBox, stageBox.clientWidth / 2, 140, 14);
      } else if (a === 'undo') {
        if (!hist.length) { ctx.sfx.error(); showName('Nothing to undo!'); return; }
        o = fixOutfit(JSON.parse(hist.pop())); ctx.sfx.whoosh(); refresh(true);
      } else if (a === 'reset') {
        push(); o = fixOutfit(DEFAULT); ctx.sfx.boing(); showName('Fresh Start!'); refresh(true);
      } else if (a === 'snap') snap();
    };
    function snap() {
      const fl = page.querySelector('.dd-camflash');
      fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go');
      ctx.sfx.tone(2400, .04, { type: 'square', vol: .08 }); ctx.sfx.noise && ctx.sfx.noise(.12, { freq: 3000, vol: .2, delay: .03 });
      ctx.timeout(() => ctx.sfx.sparkle(), 200);
      const list = ctx.store.get('closet', []);
      const n = ctx.store.get('photoN', 0) + 1; ctx.store.set('photoN', n);
      list.unshift({ o: JSON.parse(JSON.stringify(o)), t: Date.now(), n: 'Look #' + n });
      if (list.length > 30) list.length = 30;
      ctx.store.set('closet', list);
      // polaroid flies to the closet button
      const pol = document.createElement('div');
      pol.className = 'dd-polaroid';
      pol.innerHTML = dollSVG(o) + '<span>Look #' + n + '</span>';
      stageBox.appendChild(pol);
      ctx.timeout(() => pol.remove(), 1600);
      page.querySelector('.dd-cn').textContent = list.length;
      const cb = page.querySelector('.dd-closetb'); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump');
      showName('Say cheese! Saved to Closet');
      ctx.award('photo', '📸', 'Say Cheese! (first DollyDazzle photo)');
      if (list.length >= 5) ctx.award('closet5', '👗', 'Closet Queen (5 saved looks)');
    }
    drawTabs(); drawDoll(false); drawItems(); drawColors();
    ctx.sparkles(['#ff4fa3', '#fff', '#ffd84a', '#c77dff']);
  }

  /* =========================================================
     CLOSET
     ========================================================= */
  function closet(page, ctx) {
    ctx.setTitle('DollyDazzle.com - My Closet');
    page.innerHTML = header('/closet') + `<div class="dd-pagewrap">
      <div class="dd-ptitle"><h2 class="dd-gif">My Closet</h2><span class="dd-psub">All your snapped looks live here! Tap <b>Wear</b> to put an outfit back on.</span></div>
      <div class="dd-closet"></div></div>${foot(ctx)}`;
    const grid = page.querySelector('.dd-closet');
    function draw() {
      const list = ctx.store.get('closet', []);
      if (!list.length) {
        grid.innerHTML = `<div class="dd-empty"><div class="dd-empty-doll">${dollSVG(DEFAULT, { bg: false })}</div><div><h3 class="dd-gif">Your closet is empty!</h3><p>Go to the <u data-go="/dressup">Dress-Up Studio</u>, make a fabulous look and tap <b>Snap a Photo!</b></p><button class="dd-gel big" data-go="/dressup">${ic('dress', 18)} Start Dressing Up</button></div></div>`;
        return;
      }
      grid.innerHTML = list.map((it, i) => `<div class="dd-photo" style="--r:${(i % 3 - 1) * 2}deg">
          <div class="dd-photo-img">${dollSVG(it.o)}</div>
          <div class="dd-photo-cap">${esc(it.n)}<small>${(d => (d.getMonth() + 1) + '/' + d.getDate() + '/2003')(new Date(it.t))}</small></div>
          <div class="dd-photo-btns"><button class="dd-gel sm" data-w="${i}" title="Wear Again">&#9829; Wear</button><button class="dd-del" data-d="${i}" title="Delete">X</button></div>
        </div>`).join('');
    }
    grid.onclick = e => {
      const w = e.target.closest('[data-w]'), d = e.target.closest('[data-d]');
      const list = ctx.store.get('closet', []);
      if (w) { const it = list[+w.dataset.w]; if (!it) return; ctx.store.set('outfit', it.o); ctx.sfx.sparkle(); ctx.go('/dressup'); }
      if (d) {
        const i = +d.dataset.d;
        ctx.confirm('Delete <b>' + esc(list[i] && list[i].n) + '</b> from your closet? This can\'t be undone!').then(ok => {
          if (!ok) return;
          const l2 = ctx.store.get('closet', []); l2.splice(i, 1); ctx.store.set('closet', l2); ctx.sfx.whoosh(); draw();
        });
      }
    };
    draw();
    ctx.sparkles(['#ff4fa3', '#fff', '#ffd84a']);
  }

  /* =========================================================
     FRIENDS
     ========================================================= */
  const FACTS = [['March 3', 'Hot Pink', 'Biscuit (puppy)', 'Pop Star'], ['May 21', 'Lavender', 'Clover (bunny)', 'Artist'], ['August 9', 'Sunny Orange', 'Splash (goldfish)', 'Pro Surfer'], ['November 30', 'Electric Blue', 'Byte (robot pup)', 'Inventor']];
  function friendPopup(ctx, i) {
    const f = FRIENDS[i], fa = FACTS[i];
    const w = popup(ctx, f.name + "'s Profile - DollyDazzle.com", `<div class="dd-prof" style="--fc:${f.color}">
      <div class="dd-prof-img">${dollSVG(f.o)}</div>
      <div><div class="dd-pophead" style="color:${f.color}">${f.name}</div><b>${f.tag}</b>
      <p>${f.bio}</p>
      <div class="dd-facts"><b>&#9733; Fun Facts &#9733;</b><br>Birthday: ${fa[0]}<br>Fave color: ${fa[1]}<br>Pet: ${fa[2]}<br>Dream job: ${fa[3]}<br>Loves: ${f.likes}</div>
      <button class="dd-gel sm dd-wearit">${ic('dress', 14)} Wear her look!</button></div></div>`, 400);
    w.body.querySelector('.dd-wearit').onclick = () => { w.close(); ctx.store.set('outfit', f.o); ctx.sfx.sparkle(); ctx.go('/dressup'); };
  }
  function friends(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Meet the Friends');
    page.innerHTML = header('/friends') + `<div class="dd-pagewrap">
      <div class="dd-ptitle"><h2 class="dd-gif">Meet the Friends</h2><span class="dd-psub">Four BFFs, one puppy, and a whole lotta sparkle!</span></div>
      <div class="dd-lineup">${twinkles(14)}${FRIENDS.map((f, i) => `<div class="dd-lu" data-f="${i}" data-status="${f.name} - ${f.tag}">${dollSVG(f.o, { bg: false })}</div>`).join('')}
        <div class="dd-lu dd-lu-b" data-bisc="1" data-status="Biscuit the puppy"><svg viewBox="150 322 88 76">${biscuitSVG('#ff4fa3')}</svg></div></div>
      <p class="dd-clickhint">&#9733; Click on a character to learn more! &#9733; <small>(opens in a new window)</small></p>
      </div>${foot(ctx)}`;
    page.querySelector('.dd-lineup').onclick = e => {
      const d = e.target.closest('[data-f]');
      if (d) { friendPopup(ctx, +d.dataset.f); return; }
      if (e.target.closest('[data-bisc]')) { ctx.sfx.tone(520, .08, { type: 'square', vol: .1 }); ctx.sfx.tone(380, .12, { type: 'square', vol: .1, delay: .1 }); popup(ctx, "Biscuit's Profile - DollyDazzle.com", `<div class="dd-pophead">Biscuit</div><p>Dazzle's fluffy puppy! He loves belly rubs, squeaky bones and riding in Dazzle's purse.</p><div class="dd-facts"><b>&#9733; Fun Facts &#9733;</b><br>Tricks: Sit, Spin, High-Five<br>Fave snack: Peanut butter biscuits<br>Says: WOOF!</div>`); }
    };
    ctx.sparkles();
  }

  /* =========================================================
     QUIZ
     ========================================================= */
  const QUIZ = [
    ['Pick your perfect Saturday:', ['🎤 Karaoke party!', '🎨 Painting in the park', '⚽ Soccer, then the beach', '💻 Building my own website']],
    ['Which color makes you smile?', ['💗 Hot pink, duh!', '💜 Dreamy lavender', '🧡 Sunny orange', '💙 Electric blue']],
    ['Your dream pet would be...', ['🐩 A fancy show puppy', '🐰 A fluffy bunny', '🐬 A dolphin!', '🤖 A robot puppy I built']],
    ["What's in your backpack?", ['💄 Lip gloss & glitter pens', '📓 My sketchbook', '🧃 Snacks & sunscreen', '🔋 Gadgets & a keychain pet']],
    ['Pick a snack:', ['🧁 A sparkly cupcake', '🍓 Fresh strawberries', '🥭 Mango smoothie', '🍿 Popcorn (movie night!)']],
    ['Your friends say you are...', ['🌟 The life of the party', '💕 Super sweet', '🦁 Totally brave', '🧠 A genius']]
  ];
  function quiz(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Which Friend Are You?');
    let qi = 0, scores = [0, 0, 0, 0];
    page.innerHTML = header('/quiz') + `<div class="dd-pagewrap"><div class="dd-quiz"></div></div>${foot(ctx)}`;
    const box = page.querySelector('.dd-quiz');
    const prev = ctx.store.get('quiz', null);
    function intro() {
      box.innerHTML = `<div class="dd-qintro">
        <div class="dd-qfaces">${FRIENDS.map(f => `<div style="--fc:${f.color}">${portrait(f.o)}</div>`).join('')}</div>
        <div class="dd-qtxt"><h2 class="dd-gif">Which DollyDazzle Friend Are You?</h2><p>Answer 6 super-secret questions to find your BFF match! <span class="dd-new">NEW!</span></p>
        ${prev != null ? `<p class="dd-prev">Last time you were <b>${FRIENDS[prev].name}</b>!</p>` : ''}
        <button class="dd-gel big dd-qstart">&#9829; Start the Quiz! &#9829;</button></div></div>`;
      box.querySelector('.dd-qstart').onclick = () => { ctx.sfx.pop(); qi = 0; scores = [0, 0, 0, 0]; ask(); };
    }
    function ask() {
      const [q, ans] = QUIZ[qi];
      const order = [0, 1, 2, 3].sort(() => Math.random() - .5);
      box.innerHTML = `<div class="dd-qhead"><span class="dd-qnum">Question ${qi + 1} of ${QUIZ.length}</span><span class="dd-qprog">${QUIZ.map((_, i) => `<i class="${i < qi ? 'done' : i === qi ? 'cur' : ''}">♥</i>`).join('')}</span></div>
        <h2 class="dd-q">${q}</h2>
        <div class="dd-answers">${order.map(i => `<button class="dd-ans" data-f="${i}">${ans[i]}</button>`).join('')}</div>`;
      box.querySelector('.dd-answers').onclick = e => {
        const b = e.target.closest('.dd-ans'); if (!b || box.dataset.busy) return;
        box.dataset.busy = '1';
        scores[+b.dataset.f]++; b.classList.add('picked'); ctx.sfx.coin();
        burst(box, b.offsetLeft + b.offsetWidth / 2, b.offsetTop + b.offsetHeight / 2, 6, ['♥', '✦']);
        ctx.timeout(() => { delete box.dataset.busy; qi++; if (qi < QUIZ.length) ask(); else result(); }, 520);
      };
    }
    function result() {
      const max = Math.max(...scores);
      const tops = scores.map((s, i) => s === max ? i : -1).filter(i => i >= 0);
      const w = pick(tops), f = FRIENDS[w];
      ctx.store.set('quiz', w);
      ctx.sfx.win(); ctx.confetti(60);
      ctx.award('quiz', '💖', 'BFF Match! (took the Friend Quiz)');
      box.innerHTML = `<div class="dd-result" style="--fc:${f.color}">
        <div class="dd-result-img">${dollSVG(f.o)}</div>
        <div class="dd-result-txt"><small>&#9733; Your DollyDazzle BFF match is... &#9733;</small><h2 class="dd-gif">${f.name}!</h2><em>${f.emoji} ${f.tag} ${f.emoji}</em>
        <p>${f.quiz}</p>
        <div class="dd-meter">${FRIENDS.map((g, i) => `<div><span>${g.name}</span><b><i style="width:${Math.round(scores[i] / QUIZ.length * 100)}%;background:${g.color}"></i></b><em>${Math.round(scores[i] / QUIZ.length * 100)}%</em></div>`).join('')}</div>
        <div class="dd-rbtns"><button class="dd-gel sm" data-wear="1">${ic('dress', 14)} Wear ${f.name}'s look</button><button class="dd-gel sm lav dd-share">&#9993; Send to a friend</button><button class="dd-gel sm lav dd-again">&#8635; Retake</button></div></div></div>`;
      box.querySelector('[data-wear]').onclick = () => { ctx.store.set('outfit', f.o); ctx.go('/dressup'); };
      box.querySelector('.dd-share').onclick = () => { ctx.sfx.imMsg(); ctx.toast(`&#9993; You sent "I got <b>${f.name}</b>!!" to all your buddies!`); };
      box.querySelector('.dd-again').onclick = () => { ctx.sfx.click(); qi = 0; scores = [0, 0, 0, 0]; ask(); };
    }
    intro();
    ctx.sparkles();
  }

  /* =========================================================
     FAN CLUB
     ========================================================= */
  const CLUBCOL = ['#ff4fa3', '#b77dff', '#4fa8ff', '#2fcf96', '#ffb020', '#ff5a5a', '#ff8fd0', '#6c5ce7'];
  const CLUBCOL_N = ['Hot Pink', 'Lavender', 'Sky Blue', 'Mint', 'Sunshine', 'Cherry', 'Bubblegum', 'Grape'];
  function avatarSVG(av) {
    if (av === 4) return `<svg viewBox="152 322 50 50">${biscuitSVG('#ff4fa3')}</svg>`;
    return portrait(FRIENDS[av].o);
  }
  function memberNo(name) { let h = 7; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 9999991; return String(h).padStart(7, '0'); }
  function cardHTML(m) {
    const col = CLUBCOL[m.color] || CLUBCOL[0], no = memberNo(m.name || 'Dazzler');
    let bars = ''; const R = srand(+no + 3);
    for (let i = 0; i < 34; i++) bars += `<i style="width:${1 + Math.floor(R() * 3)}px"></i>`;
    return `<div class="dd-card" style="--cc:${col};--cc2:${shade(col, .55)};--cc3:${shade(col, -.25)}">
      <div class="dd-card-shine"></div>
      <div class="dd-card-top"><span>DollyDazzle Club</span><b>&#9733; OFFICIAL MEMBER &#9733;</b></div>
      <div class="dd-card-body">
        <div class="dd-card-av">${avatarSVG(m.av)}</div>
        <div class="dd-card-info">
          <div class="dd-card-name">${esc(m.name || 'Your Name')}</div>
          <div>Member # <b>${no}</b></div>
          <div>Fave color: <b>${CLUBCOL_N[m.color] || ''}</b></div>
          <div>BFF: <b>${m.av === 4 ? 'Biscuit' : FRIENDS[m.av].name}</b></div>
          <div>Since: <b>2002</b> &nbsp; Status: <b class="dd-vip">VIP</b></div>
        </div>
      </div>
      <div class="dd-card-bot"><span class="dd-barcode">${bars}</span><span class="dd-holo">&#10022;</span></div>
    </div>`;
  }
  function club(page, ctx) {
    ctx.setTitle('DollyDazzle.com - The DollyDazzle Club');
    const saved = ctx.store.get('club', null);
    const m = saved ? { ...saved } : { name: '', color: 0, av: 0 };
    page.innerHTML = header('/club', 'club') + `<div class="dd-pagewrap dd-club">
      <div class="dd-clubform dd-box">
        ${tbar(saved ? 'Your Club Card' : "Become a Member, it's FREE!")}
        <table class="dd-form">
          <tr><th>Name:</th><td><input class="dd-in" maxlength="14" placeholder="Type your name..." value="${esc(m.name)}"></td></tr>
          <tr><th>Color:</th><td><div class="dd-ccols">${CLUBCOL.map((c, i) => `<button class="dd-sw ${i === m.color ? 'on' : ''}" data-c="${i}" style="--sw:${c}" title="${CLUBCOL_N[i]}"></button>`).join('')}</div></td></tr>
          <tr><th>BFF:</th><td><div class="dd-avs">${[0, 1, 2, 3, 4].map(i => `<button class="dd-av ${i === m.av ? 'on' : ''}" data-av="${i}">${avatarSVG(i)}<small>${i === 4 ? 'Biscuit' : FRIENDS[i].name}</small></button>`).join('')}</div></td></tr>
        </table>
        <button class="dd-gel big dd-join">${saved ? '&#9733; Save My Card &#9733;' : '&#9829; Join the Club! &#9829;'}</button>
      </div>
      <div class="dd-clubright">
        <div class="dd-cardwrap"></div>
        <div class="dd-box dd-perks"></div>
      </div></div>${foot(ctx)}`;
    const wrap = page.querySelector('.dd-cardwrap'), inp = page.querySelector('.dd-in');
    const draw = () => { wrap.innerHTML = cardHTML(m); };
    const perks = () => {
      page.querySelector('.dd-perks').innerHTML = `${tbar('Club Perks')}<ul class="dd-stars">
          <li>Secret <b>Club Disco</b> scene in Dress-Up${isMember(ctx) ? ' <b class="dd-unl">UNLOCKED!</b>' : ''}</li>
          <li>Your very own glossy member card</li>
          <li>Password of the week: <b>${isMember(ctx) ? 'SPARKLEPUP' : '??????'}</b></li>
          <li>Biscuit wags his tail at you</li></ul>`;
    };
    perks();
    inp.oninput = () => { m.name = inp.value.replace(/[<>]/g, ''); draw(); };
    page.querySelector('.dd-ccols').onclick = e => {
      const b = e.target.closest('.dd-sw'); if (!b) return;
      m.color = +b.dataset.c; page.querySelectorAll('.dd-ccols .dd-sw').forEach(x => x.classList.toggle('on', x === b));
      ctx.sfx.tone(700 + m.color * 90, .1, { type: 'sine', vol: .12 }); draw();
    };
    page.querySelector('.dd-avs').onclick = e => {
      const b = e.target.closest('.dd-av'); if (!b) return;
      m.av = +b.dataset.av; page.querySelectorAll('.dd-av').forEach(x => x.classList.toggle('on', x === b));
      ctx.sfx.pop(); draw();
    };
    page.querySelector('.dd-join').onclick = async () => {
      if (!m.name.trim()) {
        const n = await ctx.prompt('What\'s your name, Dazzler?', '');
        if (!n || !n.trim()) { ctx.sfx.error(); return; }
        m.name = n.trim().slice(0, 14).replace(/[<>]/g, ''); inp.value = m.name;
      }
      const first = !isMember(ctx);
      ctx.store.set('club', m); draw(); perks();
      ctx.sfx.win(); ctx.confetti(70);
      const c = wrap.querySelector('.dd-card'); c.classList.add('stamp');
      ctx.award('club', '🎀', 'DollyDazzle Club Member');
      if (first) ctx.timeout(() => ctx.alert('Welcome to the DollyDazzle Club, <b>' + esc(m.name) + '</b>! &#9829;<br><br>You unlocked the secret <b>Club Disco</b> scene in the Dress-Up Studio!'), 900);
      else ctx.toast('&#9733; Card saved!');
    };
    draw();
    ctx.sparkles();
  }

  /* =========================================================
     GAMES HUB
     ========================================================= */
  const GAMES = [
    { id: 'pony', title: 'Pony Prance', icon: 'pony', desc: 'Gallop through Sparkle Valley! Jump fences, collect hearts, and don\'t look back.', key: 'hi_pony' },
    { id: 'cafe', title: 'Cupcake Café', icon: 'cupcake', desc: 'Bake sweet cupcakes for hungry customers before they lose their patience!', key: 'hi_cafe' },
    { id: 'runway', title: 'Runway Rhythm', icon: 'heel', desc: 'Tap to the beat and strike a pose on the catwalk in your own look!', key: 'hi_runway' }
  ];
  function games(page, ctx) {
    ctx.setTitle('DollyDazzle.com - Games');
    page.innerHTML = header('/games', 'games') + `<div class="dd-pagewrap">
      <div class="dd-ptitle"><h2 class="dd-gif">DollyDazzle Games</h2><span class="dd-psub">Play, win stickers, beat your high score! <span class="dd-new">3 GAMES!</span></span></div>
      <div class="dd-games">${GAMES.map(g => `<div class="dd-gcard dd-box ${g.id}" data-go="/games/${g.id}">${tbar(g.title)}
        <div class="dd-gart ${g.id}">${ic(g.icon, 64, 'dd-gemo')}<span class="dd-gsp a">&#10022;</span><span class="dd-gsp b">&#9829;</span><span class="dd-gsp c">&#10023;</span></div>
        <p>${g.desc}</p>
        <div class="dd-gfoot"><span>High Score: <b>${ctx.store.get(g.key, 0)}</b></span><button class="dd-gel">&#9654; PLAY!</button></div>
      </div>`).join('')}</div></div>${foot(ctx)}`;
    let ld = '1';
    try { ld = sessionStorage.getItem('dd_gload'); sessionStorage.setItem('dd_gload', '1'); } catch (e) { /* ignore */ }
    if (!ld) {
      const ov = document.createElement('div'); ov.className = 'dd-loading';
      ov.innerHTML = '<b>Loading Game Zone...</b><div class="dd-ibar"><i></i></div><small>Please wait</small>';
      page.querySelector('.dd-wrap').appendChild(ov); ctx.timeout(() => ov.remove(), 1100);
    }
    ctx.sparkles();
  }

  function gamePage(page, ctx, cfg) {
    ctx.setTitle('DollyDazzle.com - ' + cfg.title);
    page.innerHTML = header('/games/' + cfg.id, 'games') + `<div class="dd-gamewrap">
      <div class="dd-flashhost"></div>
      <div class="dd-ginfo dd-box">${tbar('How to Play')}<p>${cfg.how}</p>
        <div class="dd-ghi">HIGH SCORE<b>${ctx.store.get(cfg.key, 0)}</b></div>
        <div class="dd-gst"><b>Win a Sticker:</b> ${cfg.sticker}</div>
        <button class="dd-gel sm lav" data-go="/games">&laquo; All Games</button></div>
    </div>${foot(ctx)}`;
    ctx.flash(page.querySelector('.dd-flashhost'), { width: 640, height: 400, title: cfg.title, bg: cfg.bg, color: cfg.color || '#fff', playLabel: 'CLICK TO PLAY!' })
      .then(stage => cfg.run(stage, ctx, v => { const el = page.querySelector('.dd-ghi b'); if (el) el.textContent = v; }));
  }

  /* =========================================================
     Canvas helpers
     ========================================================= */
  function mkCanvas(stage, W, H) {
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    cv.style.cssText = 'width:100%;height:100%;display:block;touch-action:none';
    stage.appendChild(cv); return cv;
  }
  function rr(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  const inside = (p, b) => p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
  function cHeart(g, x, y, s) {
    g.beginPath(); g.moveTo(x, y + s * .42);
    g.bezierCurveTo(x - s * .14, y + s * .3, x - s * .55, y + s * .08, x - s * .55, y - s * .18);
    g.bezierCurveTo(x - s * .55, y - s * .5, x - s * .1, y - s * .55, x, y - s * .26);
    g.bezierCurveTo(x + s * .1, y - s * .55, x + s * .55, y - s * .5, x + s * .55, y - s * .18);
    g.bezierCurveTo(x + s * .55, y + s * .08, x + s * .14, y + s * .3, x, y + s * .42); g.closePath();
  }
  function cStar(g, x, y, R, r, n = 5, rot = 0) {
    g.beginPath();
    for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + rot + i * Math.PI / n, d = i % 2 ? r : R; g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); }
    g.closePath();
  }
  // 2003-Flash UI: chunky cartoon fonts, hard outlines, hard drop shadows, beveled buttons
  const FH = "'Luckiest Guy', Impact, 'Arial Black', sans-serif";
  const FB = "'Comic Neue', 'Comic Sans MS', Arial, sans-serif";
  function txt(g, s, x, y, o = {}) {
    g.font = o.font || `700 20px ${FB}`; g.textAlign = o.align || 'center'; g.textBaseline = o.base || 'middle';
    if (o.stroke) { g.lineJoin = 'round'; g.lineWidth = o.lw || 5; g.strokeStyle = o.stroke; g.strokeText(s, x, y); }
    g.fillStyle = o.fill || '#fff'; g.fillText(s, x, y);
  }
  // "GIF" title text: hard offset shadow + black outline
  function gifTxt(g, s, x, y, size, fill, o = {}) {
    g.font = `${size}px ${FH}`; g.textAlign = o.align || 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    const lw = Math.max(3, size * .14), d = Math.max(2, Math.round(size * .07));
    g.lineWidth = lw; g.strokeStyle = o.shadow || '#660066'; g.strokeText(s, x + d, y + d); g.fillStyle = o.shadow || '#660066'; g.fillText(s, x + d, y + d);
    if (o.halo) { g.lineWidth = lw + 6; g.strokeStyle = o.halo; g.strokeText(s, x, y); }
    g.lineWidth = lw; g.strokeStyle = '#000'; g.strokeText(s, x, y);
    g.fillStyle = fill; g.fillText(s, x, y);
  }
  function gelBtn(g, b, label, c1, c2, fs = 22, pulse = 0) {
    const x = Math.round(b.x), y = Math.round(b.y), w = b.w, h = b.h, pr = b.press > 0 ? 2 : 0;
    g.save();
    g.fillStyle = '#000'; g.fillRect(x + 4, y + 4, w, h);
    g.translate(pr, pr);
    g.fillStyle = c1; g.fillRect(x, y, w, h / 2);
    g.fillStyle = c2; g.fillRect(x, y + h / 2, w, h / 2);
    // bevel: light top-left, dark bottom-right
    g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(x + 3, y + 3, w - 6, 3); g.fillRect(x + 3, y + 3, 3, h - 6);
    g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + 3, y + h - 6, w - 6, 3); g.fillRect(x + w - 6, y + 3, 3, h - 6);
    g.lineWidth = 3; g.strokeStyle = pulse && Math.floor(pulse * 3) % 2 ? '#ffff00' : '#000'; g.strokeRect(x, y, w, h);
    g.font = `${fs}px ${FH}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineJoin = 'round';
    g.lineWidth = 5; g.strokeStyle = '#000'; g.strokeText(label, x + w / 2, y + h / 2 + 2);
    g.fillStyle = '#fff'; g.fillText(label, x + w / 2, y + h / 2 + 2);
    g.restore();
  }
  function panel(g, x, y, w, h) {
    g.fillStyle = '#000'; g.fillRect(x + 6, y + 6, w, h);
    g.fillStyle = '#fff'; g.fillRect(x, y, w, h);
    for (let yy = y + 4; yy < y + h; yy += 8) { g.fillStyle = '#ffe6f2'; g.fillRect(x + 4, yy, w - 8, 4); }
    g.lineWidth = 4; g.strokeStyle = '#000'; g.strokeRect(x, y, w, h);
    g.lineWidth = 3; g.strokeStyle = '#ff3399'; g.strokeRect(x + 6, y + 6, w - 12, h - 12);
    txt(g, '© 2003 DollyDazzle Fun Co.', x + w - 12, y + h - 13, { align: 'right', font: `700 10px Verdana, Arial, sans-serif`, fill: '#cc6699' });
  }
  function hudBox(g, x, y, w, h, fill = '#fff') {
    g.fillStyle = '#000'; g.fillRect(x + 3, y + 3, w, h);
    g.fillStyle = fill; g.fillRect(x, y, w, h);
    g.lineWidth = 2; g.strokeStyle = '#000'; g.strokeRect(x, y, w, h);
  }
  const copy = (g, W, H, c = '#fff') => txt(g, '© 2003 DollyDazzle Fun Co.  v1.2', W - 8, H - 10, { align: 'right', font: '10px Verdana, Arial, sans-serif', fill: c });
  function particles() {
    const list = [];
    return {
      list,
      add(x, y, n, cols, kind, sp = 1) { for (let i = 0; i < n; i++) list.push({ x, y, vx: rnd(-170, 170) * sp, vy: rnd(-240, 30) * sp, life: rnd(.45, .9), t: 0, c: pick(cols), k: kind || 'dot', s: rnd(3, 7), r: rnd(0, 6) }); },
      update(dt) { for (const p of list) { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt; p.r += dt * 6; } for (let i = list.length - 1; i >= 0; i--) if (list[i].t > list[i].life) list.splice(i, 1); },
      draw(g) {
        for (const p of list) {
          g.globalAlpha = 1 - p.t / p.life; g.fillStyle = p.c;
          if (p.k === 'heart') { cHeart(g, p.x, p.y, p.s * 2.2); g.fill(); }
          else if (p.k === 'star') { cStar(g, p.x, p.y, p.s * 1.4, p.s * .6, 4, p.r); g.fill(); }
          else { g.beginPath(); g.arc(p.x, p.y, p.s * .6, 0, 7); g.fill(); }
        }
        g.globalAlpha = 1;
      }
    };
  }

  /* =========================================================
     GAME 1: PONY PRANCE
     ========================================================= */
  function runPony(stage, ctx, onBest) {
    const W = 640, H = 400, GY = 338;
    const cv = mkCanvas(stage, W, H), g = cv.getContext('2d'), sfx = ctx.sfx;
    let mode = 'title', t = 0, best = ctx.store.get('hi_pony', 0), newBest = false, overT = 0;
    let P, speed, dist, bonus, hearts, lives, obs, items, nextObs, nextItem, inv, shake, score, pops, pt;
    const fx = particles();
    const clouds = Array.from({ length: 6 }, (_, i) => ({ x: i * 140 + rnd(0, 60), y: rnd(26, 120), s: rnd(.7, 1.3) }));
    const AGAIN = { x: 210, y: 258, w: 220, h: 60 };
    // gentle start for phones: slow speed for ~30s, wide gaps, no wide fences until later
    function reset() { P = { x: 140, y: GY, vy: 0, j: 0 }; speed = 235; dist = 0; bonus = 0; hearts = 0; lives = 3; obs = []; items = []; nextObs = 760; nextItem = 220; inv = 0; shake = 0; score = 0; newBest = false; pops = []; pt = 0; }
    reset();
    function start() { reset(); mode = 'play'; sfx.play('C5 E5 G5 C6:2', { tempo: 420, type: 'square', vol: .08 }); }
    function jump() {
      if (P.j >= 2) return;
      P.vy = P.j ? -660 : -800; P.j++;
      if (P.j === 2) { sfx.tone(700, .16, { type: 'sine', slide: 1500, vol: .14 }); fx.add(P.x, P.y - 30, 12, ['#fff', '#ffd6f0', '#c9a0ff', '#ffd84a'], 'star'); }
      else sfx.jump();
    }
    function over() {
      mode = 'over'; overT = 0;
      if (score > best) { best = score; ctx.store.set('hi_pony', best); newBest = true; onBest(best); sfx.win(); ctx.confetti(40); } else sfx.lose();
      if (score >= 1000) ctx.award('pony', '🐴', 'Pony Prance Pro (1000+ points)');
      markPlayed(ctx, 'pony');
    }
    ctx.on(cv, 'pointerdown', e => {
      e.preventDefault();
      const p = ctx.toLocal(cv, e);
      if (mode === 'title') start(); else if (mode === 'play') jump(); else if (overT > .6 && inside(p, AGAIN)) start();
    });
    ctx.on(window, 'keydown', e => {
      if (e.code !== 'Space' && e.code !== 'ArrowUp') return;
      e.preventDefault();
      if (mode === 'play') jump(); else if (mode === 'title' || overT > .6) start();
    });
    function update(dt) {
      pt += dt;
      speed = Math.min(660, speed + (pt < 30 ? 2.5 : 9) * dt);
      const dx = speed * dt; dist += dx;
      P.vy += 2200 * dt; P.y += P.vy * dt;
      if (P.y >= GY) { if (P.vy > 400) fx.add(P.x - 10, GY, 6, ['#f2dcb5', '#fff'], 'dot', .6); P.y = GY; P.vy = 0; P.j = 0; }
      inv = Math.max(0, inv - dt); shake = Math.max(0, shake - dt);
      nextObs -= dx;
      if (nextObs <= 0) {
        const wide = pt > 45 && Math.random() < .3;
        obs.push(Math.random() < .55 ? { k: 'fence', x: W + 20, w: wide ? 78 : 36, h: 46 } : { k: 'hay', x: W + 20, w: 48, h: 36 });
        nextObs = speed * .8 + 150 + Math.random() * 340 + (pt < 30 ? 220 : pt < 60 ? 90 : 0);
      }
      nextItem -= dx;
      if (nextItem <= 0) {
        const star = Math.random() < .13, n = star ? 1 : 3, y0 = GY - 90 - Math.random() * 150;
        for (let i = 0; i < n; i++) items.push({ k: star ? 'star' : 'heart', x: W + 30 + i * 44, y: y0 - (n > 1 ? Math.sin(i / (n - 1) * Math.PI) * 26 : 0), ph: Math.random() * 6 });
        nextItem = 320 + Math.random() * 420;
      }
      for (const o of obs) o.x -= dx;
      for (const it of items) it.x -= dx;
      obs = obs.filter(o => o.x + o.w > -30); items = items.filter(i => i.x > -30 && !i.got);
      const hb = { x: P.x - 24, y: P.y - 52, w: 46, h: 42 }; // forgiving hitbox
      for (const o of obs) {
        if (o.hit) continue;
        const ob = { x: o.x + 9, y: GY - o.h + 12, w: o.w - 18, h: o.h - 12 };
        if (hb.x < ob.x + ob.w && hb.x + hb.w > ob.x && hb.y < ob.y + ob.h && hb.y + hb.h > ob.y) {
          o.hit = true;
          if (inv <= 0) {
            lives--; inv = 1.8; shake = .35; sfx.hit();
            fx.add(o.x + o.w / 2, GY - o.h, 14, ['#fff', '#e8c07a', '#ff9ccc'], 'dot');
            pops.push({ x: P.x, y: P.y - 90, s: 'Oops!', c: '#ff4f7a', t: 0 });
            if (lives <= 0) { over(); return; }
          }
        } else if (!o.passed && o.x + o.w < P.x - 30) { o.passed = true; bonus += 5; }
      }
      for (const it of items) {
        const iy = it.y + Math.sin(t * 4 + it.ph) * 5;
        if (Math.hypot(it.x - (P.x + 8), iy - (P.y - 42)) < 52) {
          it.got = true;
          if (it.k === 'star') { bonus += 50; sfx.sparkle(); pops.push({ x: it.x, y: iy - 20, s: '+50', c: '#ffb800', t: 0 }); fx.add(it.x, iy, 14, ['#ffd84a', '#fff'], 'star'); }
          else { bonus += 10; hearts++; sfx.coin(); pops.push({ x: it.x, y: iy - 20, s: '+10', c: '#ff4fa3', t: 0 }); fx.add(it.x, iy, 8, ['#ff4fa3', '#ff8fd0', '#fff'], 'heart'); }
        }
      }
      score = Math.floor(dist / 20) + bonus;
    }
    function hills(base, amp, freq, off, col) {
      g.fillStyle = col; g.beginPath(); g.moveTo(0, H);
      for (let x = 0; x <= W; x += 16) g.lineTo(x, base + Math.sin((x + off) * freq) * amp + Math.sin((x + off) * freq * 2.3) * amp * .4);
      g.lineTo(W, H); g.closePath(); g.fill();
    }
    function drawBG() {
      const sk = g.createLinearGradient(0, 0, 0, GY); sk.addColorStop(0, '#ff9fd6'); sk.addColorStop(.6, '#ffd0e6'); sk.addColorStop(1, '#fff0d0');
      g.fillStyle = sk; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,250,180,.5)'; g.beginPath(); g.arc(530, 80, 52, 0, 7); g.fill();
      g.fillStyle = '#fff6a8'; g.beginPath(); g.arc(530, 80, 34, 0, 7); g.fill();
      const rcol = ['#ff6b6b', '#ffb03a', '#ffe14d', '#6fdc6f', '#5cc6ff', '#b07dff'];
      g.globalAlpha = .38; g.lineWidth = 9;
      rcol.forEach((c, i) => { g.strokeStyle = c; g.beginPath(); g.arc(250, 330, 190 - i * 9, Math.PI, 0); g.stroke(); });
      g.globalAlpha = 1;
      for (const c of clouds) {
        const x = ((c.x - dist * .12 * c.s) % 840 + 840) % 840 - 100;
        g.fillStyle = '#fff';
        g.beginPath(); g.ellipse(x, c.y, 34 * c.s, 14 * c.s, 0, 0, 7); g.ellipse(x + 22 * c.s, c.y - 10 * c.s, 24 * c.s, 16 * c.s, 0, 0, 7); g.ellipse(x - 20 * c.s, c.y - 4 * c.s, 18 * c.s, 12 * c.s, 0, 0, 7); g.fill();
      }
      hills(262, 22, .011, dist * .25, '#d6b4ff');
      hills(296, 16, .018, dist * .5, '#a7e48e');
      g.fillStyle = '#86d870'; g.fillRect(0, GY - 6, W, H - GY + 6);
      g.fillStyle = '#f3dcae'; g.fillRect(0, GY + 2, W, 14);
      g.fillStyle = '#e4c68f'; for (let i = 0; i < 16; i++) { const x = ((i * 48 - dist) % 768 + 768) % 768 - 64; g.fillRect(x, GY + 8, 14, 3); }
      for (let i = 0; i < 14; i++) {
        const x = ((i * 67 - dist) % 938 + 938) % 938 - 60, y = GY + 30 + (i % 3) * 18;
        g.fillStyle = ['#ff5fae', '#fff', '#ffd84a', '#c77dff'][i % 4];
        for (let k = 0; k < 5; k++) { const a = k * 1.2566; g.beginPath(); g.arc(x + Math.cos(a) * 4, y + Math.sin(a) * 4, 3.2, 0, 7); g.fill(); }
        g.fillStyle = '#ffb800'; g.beginPath(); g.arc(x, y, 2.4, 0, 7); g.fill();
      }
    }
    function drawFence(o) {
      const top = GY - o.h;
      g.fillStyle = '#fff'; g.strokeStyle = '#e07ab5'; g.lineWidth = 2;
      for (const y of [top + 10, top + 26]) { rr(g, o.x - 2, y, o.w + 4, 8, 3); g.fill(); g.stroke(); }
      const posts = o.w > 50 ? [0, o.w / 2 - 5, o.w - 10] : [0, o.w - 10];
      for (const px of posts) { g.beginPath(); g.moveTo(o.x + px, GY); g.lineTo(o.x + px, top + 5); g.lineTo(o.x + px + 5, top); g.lineTo(o.x + px + 10, top + 5); g.lineTo(o.x + px + 10, GY); g.closePath(); g.fill(); g.stroke(); }
      g.fillStyle = '#ff5fae'; cHeart(g, o.x + o.w / 2, top + 18, 12); g.fill();
    }
    function drawHay(o) {
      const top = GY - o.h;
      g.fillStyle = '#f2c94c'; g.strokeStyle = '#c9971c'; g.lineWidth = 2; rr(g, o.x, top, o.w, o.h, 8); g.fill(); g.stroke();
      g.strokeStyle = '#d9a82b'; g.lineWidth = 1.5;
      for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(o.x + 4, top + i * o.h / 5); g.lineTo(o.x + o.w - 4, top + i * o.h / 5 + 2); g.stroke(); }
      g.fillStyle = '#ff5fae'; g.fillRect(o.x + o.w * .3, top, 4, o.h); g.fillRect(o.x + o.w * .66, top, 4, o.h);
    }
    function drawPony(x, y, run, airborne) {
      const ph = t * 17;
      g.save(); g.translate(x, y);
      g.rotate(airborne ? clamp(P.vy / 2600, -.22, .22) : 0);
      g.translate(0, run ? -Math.abs(Math.sin(ph)) * 4 : 0);
      const tc = ['#ff6fb5', '#c38bff', '#7fd0ff'];
      g.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        g.strokeStyle = tc[i]; g.lineWidth = 8;
        g.beginPath(); g.moveTo(-32, -52 + i * 4); g.quadraticCurveTo(-58, -54 + Math.sin(ph * .5 + i) * 8, -64 - i * 2, -24 + i * 5 + Math.sin(ph * .5 + i) * 7); g.stroke();
      }
      const leg = (lx, phase, back) => {
        const a = run ? Math.sin(ph + phase) * .6 : airborne ? (phase ? .7 : -.7) : 0;
        g.save(); g.translate(lx, -40); g.rotate(a);
        g.fillStyle = back ? '#eadff7' : '#fff'; g.strokeStyle = '#b58ad0'; g.lineWidth = 2;
        rr(g, -5, 0, 10, 38, 5); g.fill(); g.stroke();
        g.fillStyle = '#b07ad8'; rr(g, -6, 32, 12, 8, 3); g.fill();
        g.restore();
      };
      leg(-22, Math.PI, true); leg(20, 0, true); leg(-14, 0, false); leg(26, Math.PI, false);
      g.fillStyle = '#fff'; g.strokeStyle = '#b58ad0'; g.lineWidth = 2.5;
      g.beginPath(); g.ellipse(0, -46, 38, 20, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = '#ff8fd0'; g.beginPath(); g.ellipse(-2, -58, 18, 9, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; cHeart(g, -2, -58, 10); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(18, -60); g.quadraticCurveTo(28, -84, 40, -92); g.lineTo(54, -82); g.quadraticCurveTo(40, -64, 36, -42); g.closePath(); g.fill(); g.stroke();
      g.save(); g.translate(50, -88); g.rotate(.45);
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(0, 0, 20, 12, 0, 0, 7); g.fill(); g.stroke();
      g.fillStyle = '#ffd6ea'; g.beginPath(); g.ellipse(13, 3, 9, 8, 0, 0, 7); g.fill();
      g.fillStyle = '#b06a9a'; g.beginPath(); g.arc(16, 2, 1.6, 0, 7); g.fill();
      g.restore();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(40, -98); g.lineTo(44, -116); g.lineTo(50, -100); g.closePath(); g.fill(); g.stroke();
      g.fillStyle = '#3a2030'; g.beginPath(); g.ellipse(48, -92, 3.6, 4.6, 0, 0, 7); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.arc(49, -94, 1.4, 0, 7); g.fill();
      g.strokeStyle = '#3a2030'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(44, -95); g.lineTo(41, -98); g.moveTo(46, -97); g.lineTo(44, -101); g.stroke();
      const mc = ['#ff6fb5', '#c38bff', '#ff6fb5', '#7fd0ff', '#c38bff', '#ff6fb5'];
      for (let i = 0; i < 6; i++) {
        const k = i / 5, mx = 38 - k * 22 - 4 + Math.sin(ph * .6 + i) * 1.5, my = -100 + k * 44;
        g.fillStyle = mc[i]; g.beginPath(); g.arc(mx, my, 8, 0, 7); g.fill();
      }
      g.fillStyle = '#ffd84a'; cStar(g, 40, -104, 5, 2.2); g.fill();
      g.restore();
    }
    function drawItems() {
      for (const it of items) {
        const iy = it.y + Math.sin(t * 4 + it.ph) * 5;
        if (it.k === 'heart') {
          g.fillStyle = 'rgba(255,255,255,.6)'; cHeart(g, it.x, iy, 30); g.fill();
          g.fillStyle = '#ff4fa3'; cHeart(g, it.x, iy, 24); g.fill();
          g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(it.x - 5, iy - 4, 3, 0, 7); g.fill();
        } else {
          g.fillStyle = '#fff3a0'; cStar(g, it.x, iy, 20, 9, 5, t * 2); g.fill();
          g.fillStyle = '#ffc400'; cStar(g, it.x, iy, 15, 7, 5, t * 2); g.fill();
        }
      }
    }
    function drawHUD() {
      hudBox(g, 8, 8, 176, 50);
      txt(g, 'SCORE: ' + score, 16, 23, { align: 'left', font: `20px ${FH}`, fill: '#ff3399', stroke: '#000', lw: 3 });
      txt(g, '♥ x' + hearts + '    BEST: ' + best, 16, 45, { align: 'left', font: `700 13px ${FB}`, fill: '#660066' });
      hudBox(g, W - 118, 8, 110, 38);
      for (let i = 0; i < 3; i++) { g.fillStyle = i < lives ? '#ff3399' : '#ddd'; cHeart(g, W - 28 - i * 34, 28, 30); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 2; g.stroke(); }
    }
    function draw() {
      g.save();
      if (shake > 0) g.translate(rnd(-6, 6) * shake * 2, rnd(-4, 4) * shake * 2);
      drawBG();
      for (const o of obs) o.k === 'fence' ? drawFence(o) : drawHay(o);
      drawItems();
      if (!(inv > 0 && Math.floor(t * 12) % 2)) drawPony(P.x, P.y, mode === 'play' && P.y >= GY - 1, P.y < GY - 1);
      fx.draw(g);
      for (const p of pops) { g.globalAlpha = Math.max(0, 1 - p.t); txt(g, p.s, p.x, p.y - Math.floor(p.t * 5) * 8, { font: `22px ${FH}`, fill: p.c, stroke: '#000', lw: 4 }); }
      g.globalAlpha = 1;
      g.restore();
      if (mode === 'play') drawHUD();
      if (mode === 'title') {
        g.fillStyle = '#fff'; g.fillRect(90, 112, 460, 96); g.lineWidth = 3; g.strokeStyle = '#000'; g.strokeRect(90, 112, 460, 96);
        gifTxt(g, 'Pony Prance', W / 2, 66, 62, '#ff66cc', { halo: '#fff' });
        txt(g, 'Gallop through Sparkle Valley!', W / 2, 130, { font: `700 19px ${FB}`, fill: '#9900cc' });
        txt(g, 'TAP to jump • TAP AGAIN in the air to double-jump', W / 2, 158, { font: `700 16px ${FB}`, fill: '#330033' });
        txt(g, 'Hop the fences & hay • Grab hearts ♥ and stars ★', W / 2, 184, { font: `700 16px ${FB}`, fill: '#330033' });
        gelBtn(g, { x: 210, y: 228, w: 220, h: 56 }, '▶ START!', '#ff99cc', '#ff3399', 28, t);
        copy(g, W, H, '#660066');
      }
      if (mode === 'over') {
        panel(g, 150, 46, 340, 308);
        gifTxt(g, 'Whoa, Pony!', W / 2, 92, 44, '#ff66cc');
        txt(g, 'SCORE: ' + score, W / 2, 146, { font: `32px ${FH}`, fill: '#9900cc', stroke: '#000', lw: 3 });
        txt(g, '♥ Hearts: ' + hearts + '     Best: ' + best, W / 2, 184, { font: `700 18px ${FB}`, fill: '#660066' });
        if (newBest) txt(g, '★ NEW HIGH SCORE! ★', W / 2, 222, { font: `22px ${FH}`, fill: Math.floor(t * 4) % 2 ? '#ffcc00' : '#ff3399', stroke: '#000', lw: 4 });
        else txt(g, score >= 1000 ? 'Pony Pro! Amazing riding!' : 'Reach 1000 for a sticker!', W / 2, 222, { font: `700 17px ${FB}`, fill: '#cc3399' });
        if (overT > .6) gelBtn(g, AGAIN, '↻ PLAY AGAIN', '#99ff66', '#33cc00', 24, t);
      }
    }
    ctx.raf(dt => {
      t += dt;
      if (mode === 'play') update(dt); else if (mode === 'over') overT += dt;
      fx.update(dt);
      for (const p of pops) p.t += dt * 1.3;
      pops = pops.filter(p => p.t < 1);
      draw();
    });
  }

  /* =========================================================
     GAME 2: CUPCAKE CAFE
     ========================================================= */
  const CAKE = ['#ffe7a3', '#8a5232', '#ffadc8'], CAKEN = ['Vanilla', 'Choco', 'Berry'];
  const FROST = ['#ff8cc6', '#8fd3ff', '#a5f0cc', '#7a4428'], FROSTN = ['Pink', 'Blue', 'Mint', 'Fudge'];
  const SPRN = ['Rainbow', 'Choco', 'Pearls'], TOPN = ['Cherry', 'Berry', 'Heart', 'Star'];
  const SPR_POS = [[-22, -47], [-10, -43], [6, -48], [20, -45], [-17, -58], [0, -56], [14, -59], [-8, -67], [8, -69], [-2, -77], [26, -51], [-27, -51], [18, -66], [-14, -71]];
  const RAINBOW = ['#ff4f6a', '#ffb800', '#4fd17a', '#4fb8ff', '#b77dff', '#fff'];
  function drawTopping(g, i, x, y, s) {
    if (i === 0) {
      g.strokeStyle = '#3f9f3a'; g.lineWidth = 2 * s; g.beginPath(); g.moveTo(x, y - 6 * s); g.quadraticCurveTo(x + 4 * s, y - 16 * s, x + 10 * s, y - 18 * s); g.stroke();
      g.fillStyle = '#e8203a'; g.beginPath(); g.arc(x, y, 8 * s, 0, 7); g.fill();
      g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(x - 3 * s, y - 3 * s, 2.4 * s, 0, 7); g.fill();
    } else if (i === 1) {
      g.fillStyle = '#ff3352'; g.beginPath(); g.moveTo(x - 9 * s, y - 5 * s); g.quadraticCurveTo(x, y - 9 * s, x + 9 * s, y - 5 * s); g.quadraticCurveTo(x + 6 * s, y + 8 * s, x, y + 11 * s); g.quadraticCurveTo(x - 6 * s, y + 8 * s, x - 9 * s, y - 5 * s); g.fill();
      g.fillStyle = '#ffe680'; for (const [a, b] of [[-4, 0], [3, -1], [0, 5], [-2, -4], [4, 4]]) { g.beginPath(); g.arc(x + a * s, y + b * s, 1 * s, 0, 7); g.fill(); }
      g.fillStyle = '#3fbf5a'; cStar(g, x, y - 7 * s, 7 * s, 3 * s, 5); g.fill();
    } else if (i === 2) {
      g.fillStyle = '#ff3d9a'; cHeart(g, x, y, 22 * s); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(x - 4 * s, y - 3 * s, 2.4 * s, 0, 7); g.fill();
    } else {
      g.fillStyle = '#ffc400'; cStar(g, x, y, 12 * s, 5.5 * s); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.5 * s; g.stroke();
    }
  }
  function drawCup(g, x, by, s, cup) {
    // liner
    g.fillStyle = '#ff9fcf'; g.strokeStyle = '#d65a9a'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x - 30 * s, by - 38 * s); g.lineTo(x + 30 * s, by - 38 * s); g.lineTo(x + 23 * s, by); g.lineTo(x - 23 * s, by); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 2.5 * s;
    for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x + i * 8.5 * s, by - 37 * s); g.lineTo(x + i * 6.4 * s, by - 1); g.stroke(); }
    if (cup.cake < 0) { g.fillStyle = '#d65a9a'; g.beginPath(); g.ellipse(x, by - 38 * s, 30 * s, 6 * s, 0, 0, 7); g.fill(); return; }
    g.fillStyle = CAKE[cup.cake]; g.strokeStyle = shade(CAKE[cup.cake], -.35); g.lineWidth = 2;
    g.beginPath(); g.ellipse(x, by - 38 * s, 33 * s, 15 * s, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke();
    if (cup.frost >= 0) {
      const fc = FROST[cup.frost];
      g.fillStyle = fc; g.strokeStyle = shade(fc, -.3); g.lineWidth = 2;
      for (const [yy, rx, ry] of [[-45, 35, 12], [-57, 28, 11], [-68, 20, 9.5], [-77, 10, 7]]) { g.beginPath(); g.ellipse(x, by + yy * s, rx * s, ry * s, 0, 0, 7); g.fill(); g.stroke(); }
      g.beginPath(); g.moveTo(x - 4 * s, by - 81 * s); g.quadraticCurveTo(x + 2 * s, by - 92 * s, x + 6 * s, by - 86 * s); g.lineTo(x + 4 * s, by - 80 * s); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 2.5 * s;
      for (const [yy, rx] of [[-49, 22], [-61, 16], [-71, 10]]) { g.beginPath(); g.ellipse(x - 6 * s, by + yy * s, rx * s, 4 * s, 0, Math.PI * 1.1, Math.PI * 1.6); g.stroke(); }
      if (cup.spr >= 0) {
        SPR_POS.forEach(([dx, dy], i) => {
          const px = x + dx * s, py = by + dy * s;
          if (cup.spr === 2) { g.fillStyle = '#fff'; g.beginPath(); g.arc(px, py, 2.6 * s, 0, 7); g.fill(); g.fillStyle = 'rgba(200,200,230,.8)'; g.beginPath(); g.arc(px + .8 * s, py + .8 * s, 1.2 * s, 0, 7); g.fill(); }
          else { g.save(); g.translate(px, py); g.rotate(i * 1.3); g.fillStyle = cup.spr === 0 ? RAINBOW[i % 6] : '#4a2412'; rr(g, -4 * s, -1.3 * s, 8 * s, 2.6 * s, 1.3 * s); g.fill(); g.restore(); }
        });
      }
      if (cup.top >= 0) drawTopping(g, cup.top, x, by - 92 * s, s);
    }
  }
  function runCafe(stage, ctx, onBest) {
    const W = 640, H = 400;
    const cv = mkCanvas(stage, W, H), g = cv.getContext('2d'), sfx = ctx.sfx;
    const fx = particles();
    let mode = 'title', t = 0, best = ctx.store.get('hi_cafe', 0), newBest = false, overT = 0;
    let timeLeft, coins, lives, served, cup, cust, nextCust, msg, bounce, endReason;
    const SHIFT = 90;
    const looks = FRIENDS.map(f => f.o).concat(Array.from({ length: 6 }, () => randomOutfit(false)));
    const names = ['Dazzle', 'Rosie', 'Marisol', 'Kiki', 'Bree', 'Tasha', 'Mia', 'Jen', 'Lulu', 'Gabby'];
    const faces = looks.map(o => svgImg(dollSVG(o, { bg: false, vb: '30 16 180 210', w: 180, h: 210 })));
    const btns = [];
    for (let i = 0; i < 7; i++) btns.push({ x: 8 + i * 90, y: 266, w: 84, h: 60, kind: i < 3 ? 'cake' : 'frost', v: i < 3 ? i : i - 3 });
    for (let i = 0; i < 7; i++) btns.push({ x: 8 + i * 90, y: 332, w: 84, h: 60, kind: i < 3 ? 'spr' : 'top', v: i < 3 ? i : i - 3 });
    const SERVE = { x: 478, y: 62, w: 152, h: 74 }, TRASH = { x: 478, y: 150, w: 152, h: 52 }, START = { x: 210, y: 288, w: 220, h: 56 };
    const KCOL = { cake: ['#fff4c8', '#ffd76b'], frost: ['#ffd1ea', '#ff8cc6'], spr: ['#eadbff', '#b994ff'], top: ['#d6fbe9', '#6fe0b0'] };
    function reset() { timeLeft = SHIFT; coins = 0; lives = 3; served = 0; cup = { cake: -1, frost: -1, spr: -1, top: -1 }; cust = null; nextCust = .6; msg = null; bounce = 0; newBest = false; endReason = ''; }
    reset();
    function say(s, c) { msg = { s, c: c || '#ff4fa3', t: 0 }; }
    function newCustomer() {
      const i = ri(faces.length);
      // first two orders skip sprinkles; patience starts generous and tightens slowly
      cust = { i, name: names[i], order: { cake: ri(3), frost: ri(4), spr: served < 2 || Math.random() < .25 ? -1 : ri(3), top: ri(4) }, max: Math.max(9, 24 - served * 1.1), x: -190, st: 'in', tt: 0 };
      cust.pat = cust.max;
      sfx.tone('E6', .08, { type: 'sine', vol: .12 }); sfx.tone('C6', .12, { type: 'sine', vol: .12, delay: .1 });
    }
    function start() { reset(); mode = 'play'; sfx.play('G5 C6 E6:2', { tempo: 400, type: 'square', vol: .08 }); }
    function end(reason) {
      mode = 'over'; overT = 0; endReason = reason;
      if (coins > best) { best = coins; ctx.store.set('hi_cafe', best); newBest = true; onBest(best); sfx.win(); ctx.confetti(40); } else sfx.lose();
      if (served >= 10) ctx.award('cafe', '🧁', 'Cupcake Chef (10 orders in one shift)');
      markPlayed(ctx, 'cafe');
    }
    function choose(b) {
      if (b.kind === 'cake') { cup = { cake: b.v, frost: cup.frost, spr: cup.spr, top: cup.top }; sfx.pop(); }
      else if (cup.cake < 0) { sfx.error(); say('Pick a cake first!', '#e0218a'); return; }
      else if (b.kind === 'frost') { cup.frost = b.v; sfx.tone(260, .18, { type: 'sine', slide: 620, vol: .2 }); }
      else if (cup.frost < 0) { sfx.error(); say('Add frosting first!', '#e0218a'); return; }
      else if (b.kind === 'spr') { cup.spr = cup.spr === b.v ? -1 : b.v; for (let i = 0; i < 5; i++) sfx.tone(1800 + Math.random() * 1600, .04, { type: 'sine', vol: .06, delay: i * .03 }); }
      else { cup.top = b.v; sfx.boing(); }
      bounce = 1;
      fx.add(370, 150, 5, ['#fff', '#ffd84a', '#ff8fd0'], 'star', .6);
    }
    function serve() {
      if (!cust || cust.st !== 'wait') { sfx.error(); say('No customer yet!', '#e0218a'); return; }
      if (cup.cake < 0) { sfx.error(); say('Make a cupcake first!', '#e0218a'); return; }
      const o = cust.order;
      if (o.cake === cup.cake && o.frost === cup.frost && o.spr === cup.spr && o.top === cup.top) {
        const tip = Math.ceil(cust.pat / cust.max * 10);
        coins += 10 + tip; served++;
        cust.st = 'happy'; cust.tt = 0;
        sfx.coin(); ctx.timeout(() => sfx.play('C6 E6 G6', { tempo: 600, type: 'square', vol: .07 }), 120);
        say(pick(['Yummy!', 'Sweet!', 'Delish!', 'Perfect!', 'Sparkly!']) + ' +' + (10 + tip), '#2fa84f');
        fx.add(110, 120, 14, ['#ff4fa3', '#ff8fd0', '#fff'], 'heart');
        fx.add(560, 18, 8, ['#ffd84a', '#fff3a0'], 'star');
        if (served === 10) ctx.award('cafe', '🧁', 'Cupcake Chef (10 orders in one shift)');
      } else {
        lives--; cust.st = 'mad'; cust.tt = 0; sfx.error();
        say("That's not my order!", '#e0218a');
      }
      cup = { cake: -1, frost: -1, spr: -1, top: -1 };
      if (lives <= 0) ctx.timeout(() => { if (mode === 'play') end('lives'); }, 700);
    }
    ctx.on(cv, 'pointerdown', e => {
      e.preventDefault();
      const p = ctx.toLocal(cv, e);
      if (mode === 'title') { if (inside(p, START) || p.y > 100) start(); return; }
      if (mode === 'over') { if (overT > .6 && inside(p, START)) start(); return; }
      for (const b of btns) if (inside(p, b)) { b.press = .2; choose(b); return; }
      if (inside(p, SERVE)) { SERVE.press = .2; serve(); return; }
      if (inside(p, TRASH)) { TRASH.press = .2; cup = { cake: -1, frost: -1, spr: -1, top: -1 }; sfx.whoosh(); return; }
    });
    function update(dt) {
      timeLeft -= dt;
      if (timeLeft <= 0) { timeLeft = 0; end('time'); return; }
      if (!cust) { nextCust -= dt; if (nextCust <= 0) newCustomer(); return; }
      cust.tt += dt;
      if (cust.st === 'in') { cust.x += (16 - cust.x) * Math.min(1, dt * 9); if (Math.abs(cust.x - 16) < 2) { cust.x = 16; cust.st = 'wait'; } }
      else if (cust.st === 'wait') {
        cust.pat -= dt;
        if (cust.pat <= 0) { lives--; cust.st = 'mad'; cust.tt = 0; sfx.error(); say('Too slow! ' + cust.name + ' left...', '#e0218a'); if (lives <= 0) ctx.timeout(() => { if (mode === 'play') end('lives'); }, 700); }
      } else if (cust.tt > .7) { cust.x -= 800 * dt; if (cust.x < -200) { cust = null; nextCust = .35; } }
    }
    function drawBG() {
      for (let x = 0; x < W; x += 32) { g.fillStyle = (x / 32) % 2 ? '#ffe6f2' : '#ffd3e8'; g.fillRect(x, 0, 32, 262); }
      for (let i = 0; i < 9; i++) { const x = 30 + i * 70; g.fillStyle = ['#ff8cc6', '#8fd3ff', '#ffe066', '#a5f0cc'][i % 4]; g.beginPath(); g.moveTo(x, 40); g.lineTo(x + 30, 40); g.lineTo(x + 15, 62); g.closePath(); g.fill(); }
      g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 38); for (let x = 0; x <= W; x += 70) g.quadraticCurveTo(x + 35, 46, x + 70, 38); g.stroke();
      g.fillStyle = '#ff8cc6'; g.fillRect(0, 232, W, 30); g.fillStyle = '#ffb3dc'; g.fillRect(0, 232, W, 7);
      for (let x = 0; x < W; x += 24) { g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x, 242, 12, 20); }
      g.fillStyle = '#fff4fa'; g.fillRect(0, 262, W, H - 262);
      g.fillStyle = '#ffe0f0'; g.fillRect(0, 326, W, 2);
    }
    function drawCustomer() {
      if (!cust) return;
      const im = faces[cust.i];
      const bob = cust.st === 'happy' ? -Math.abs(Math.sin(cust.tt * 14)) * 10 : cust.st === 'mad' ? Math.sin(cust.tt * 40) * 3 : Math.sin(t * 2) * 2;
      if (im.complete && im.naturalWidth) g.drawImage(im, cust.x, 44 + bob, 168, 196);
      if (cust.st === 'happy') { g.fillStyle = '#ff4fa3'; cHeart(g, cust.x + 140, 64 - cust.tt * 30, 22); g.fill(); }
      if (cust.st === 'mad') txt(g, '!!', cust.x + 140, 70, { font: `34px ${FH}`, fill: '#ff0033', stroke: '#000', lw: 4 });
      if (cust.st === 'wait' || cust.st === 'in') {
        const bx = cust.x + 160, by = 46;
        g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 3;
        rr(g, bx, by, 112, 128, 10); g.fill(); g.stroke();
        g.beginPath(); g.arc(bx - 6, by + 110, 8, 0, 7); g.fill(); g.stroke();
        g.beginPath(); g.arc(bx - 18, by + 126, 5, 0, 7); g.fill(); g.stroke();
        drawCup(g, bx + 56, by + 104, .74, cust.order);
        txt(g, cust.order.spr < 0 ? 'no sprinkles!' : SPRN[cust.order.spr] + ' sprinkles', bx + 56, by + 120, { font: `700 11px ${FB}`, fill: '#990066' });
        const k = clamp(cust.pat / cust.max, 0, 1);
        hudBox(g, bx, by + 136, 112, 14);
        g.fillStyle = k > .5 ? '#33cc33' : k > .25 ? '#ffcc00' : '#ff3333';
        const segs = Math.ceil(k * 10); for (let i = 0; i < segs; i++) g.fillRect(bx + 2 + i * 11, by + 138, 9, 10);
      }
      txt(g, cust.name, cust.x + 84, 224, { font: `17px ${FH}`, fill: '#fff', stroke: '#000', lw: 4 });
    }
    function drawBtnIcon(b) {
      const cx = b.x + b.w / 2, cy = b.y + 25;
      if (b.kind === 'cake') { drawCup(g, cx, cy + 16, .5, { cake: b.v, frost: -1, spr: -1, top: -1 }); }
      else if (b.kind === 'frost') { g.fillStyle = FROST[b.v]; g.strokeStyle = shade(FROST[b.v], -.3); g.lineWidth = 1.5; for (const [yy, rx, ry] of [[8, 18, 7], [0, 13, 6], [-7, 8, 5]]) { g.beginPath(); g.ellipse(cx, cy + yy, rx, ry, 0, 0, 7); g.fill(); g.stroke(); } }
      else if (b.kind === 'spr') {
        for (let i = 0; i < 10; i++) {
          const px = cx - 18 + (i % 5) * 9, py = cy - 6 + Math.floor(i / 5) * 12 + (i % 2) * 3;
          if (b.v === 2) { g.fillStyle = '#fff'; g.strokeStyle = '#ccd'; g.lineWidth = 1; g.beginPath(); g.arc(px, py, 3.5, 0, 7); g.fill(); g.stroke(); }
          else { g.save(); g.translate(px, py); g.rotate(i); g.fillStyle = b.v === 0 ? RAINBOW[i % 5] : '#4a2412'; rr(g, -5, -1.6, 10, 3.2, 1.6); g.fill(); g.restore(); }
        }
      } else drawTopping(g, b.v, cx, cy + 2, 1.15);
    }
    function drawButtons() {
      for (const b of btns) {
        const sel = (b.kind === 'cake' && cup.cake === b.v) || (b.kind === 'frost' && cup.frost === b.v) || (b.kind === 'spr' && cup.spr === b.v) || (b.kind === 'top' && cup.top === b.v);
        const pr = b.press > 0 ? 2 : 0;
        const [c1, c2] = KCOL[b.kind];
        g.fillStyle = '#000'; g.fillRect(b.x + 3, b.y + 3, b.w, b.h - 2);
        g.save(); g.translate(pr, pr);
        g.fillStyle = sel ? '#ffff66' : c1; g.fillRect(b.x, b.y, b.w, (b.h - 2) / 2);
        g.fillStyle = sel ? '#ffcc00' : c2; g.fillRect(b.x, b.y + (b.h - 2) / 2, b.w, (b.h - 2) / 2);
        g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(b.x + 2, b.y + 2, b.w - 4, 2); g.fillRect(b.x + 2, b.y + 2, 2, b.h - 6);
        g.lineWidth = 2; g.strokeStyle = '#000'; g.strokeRect(b.x, b.y, b.w, b.h - 2);
        if (sel) { g.lineWidth = 3; g.strokeStyle = '#ff0099'; g.strokeRect(b.x + 3, b.y + 3, b.w - 6, b.h - 8); }
        drawBtnIcon(b);
        const lab = b.kind === 'cake' ? CAKEN[b.v] : b.kind === 'frost' ? FROSTN[b.v] : b.kind === 'spr' ? SPRN[b.v] : TOPN[b.v];
        txt(g, lab, b.x + b.w / 2, b.y + b.h - 11, { font: `700 12px ${FB}`, fill: '#330033' });
        g.restore();
      }
    }
    function draw() {
      drawBG();
      // plate & cupcake
      g.fillStyle = '#fff'; g.strokeStyle = '#000'; g.lineWidth = 3; g.beginPath(); g.ellipse(370, 234, 66, 12, 0, 0, 7); g.fill(); g.stroke();
      const sq = 1 + Math.sin(bounce * 12) * bounce * .08;
      g.save(); g.translate(370, 232); g.scale(1 / sq, sq); drawCup(g, 0, 0, 1.3, cup); g.restore();
      if (cup.cake < 0 && mode === 'play') txt(g, '↓ Tap a cake to start! ↓', 370, 160, { font: `700 16px ${FB}`, fill: Math.floor(t * 2) % 2 ? '#ff0099' : '#9900cc', stroke: '#fff', lw: 4 });
      drawCustomer();
      gelBtn(g, SERVE, 'SERVE!', '#99ff66', '#33cc00', 30);
      gelBtn(g, TRASH, 'TOSS IT', '#ff9999', '#ff3333', 20);
      drawButtons();
      // HUD
      g.fillStyle = '#ff66cc'; g.fillRect(0, 0, W, 18); g.fillStyle = '#ff3399'; g.fillRect(0, 18, W, 18); g.fillStyle = '#000'; g.fillRect(0, 36, W, 2);
      txt(g, 'TIME: ' + Math.ceil(timeLeft), 12, 19, { align: 'left', font: `19px ${FH}`, stroke: '#000', lw: 4, fill: timeLeft < 10 && Math.floor(t * 4) % 2 ? '#ffff00' : '#fff' });
      g.fillStyle = '#ffdd00'; g.beginPath(); g.arc(150, 18, 11, 0, 7); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 2; g.stroke();
      txt(g, '$', 150, 19, { font: `700 14px ${FB}`, fill: '#000' });
      txt(g, coins, 168, 19, { align: 'left', font: `19px ${FH}`, stroke: '#000', lw: 4 });
      txt(g, 'ORDERS: ' + served, 296, 19, { font: `19px ${FH}`, stroke: '#000', lw: 4 });
      txt(g, 'Cupcake Café', 470, 19, { font: `19px ${FH}`, fill: '#ffff66', stroke: '#000', lw: 4 });
      for (let i = 0; i < 3; i++) { g.fillStyle = i < lives ? '#fff' : '#cc3388'; cHeart(g, W - 20 - i * 26, 18, 22); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 1.5; g.stroke(); }
      fx.draw(g);
      if (msg) { const k = msg.t; if (k < 1.6 || Math.floor(k * 8) % 2) txt(g, msg.s, 370, 64, { font: `22px ${FH}`, fill: msg.c, stroke: '#000', lw: 4 }); }
      if (mode === 'title') {
        for (let y = 0; y < H; y += 20) { g.fillStyle = (y / 20) % 2 ? '#ffccee' : '#ffe6f5'; g.fillRect(0, y, W, 20); }
        gifTxt(g, 'Cupcake Café', W / 2, 62, 58, '#ff66cc', { halo: '#fff' });
        drawCup(g, 96, 214, 1.1, { cake: 2, frost: 0, spr: 0, top: 2 });
        drawCup(g, 544, 214, 1.1, { cake: 1, frost: 1, spr: 2, top: 3 });
        hudBox(g, 160, 108, 320, 132);
        const lines = ['Customers dream up a cupcake.', 'Tap CAKE → FROSTING → SPRINKLES', '→ TOPPING, then tap SERVE before', 'they run out of patience! 3 hearts.'];
        lines.forEach((l, i) => txt(g, l, W / 2, 128 + i * 30, { font: `700 17px ${FB}`, fill: i === 1 || i === 2 ? '#9900cc' : '#330033' }));
        gelBtn(g, START, '▶ OPEN THE CAFÉ!', '#ff99cc', '#ff3399', 24, t);
        copy(g, W, H, '#990066');
      }
      if (mode === 'over') {
        panel(g, 150, 30, 340, 336);
        gifTxt(g, endReason === 'time' ? 'Shift Over!' : 'Café Closed!', W / 2, 74, 42, '#ff66cc');
        txt(g, 'Cupcakes served: ' + served, W / 2, 124, { font: `700 22px ${FB}`, fill: '#660066' });
        txt(g, 'COINS: ' + coins, W / 2, 160, { font: `30px ${FH}`, fill: '#ffcc00', stroke: '#000', lw: 4 });
        txt(g, 'Best: ' + best, W / 2, 194, { font: `700 18px ${FB}`, fill: '#660066' });
        if (newBest) txt(g, '★ NEW HIGH SCORE! ★', W / 2, 230, { font: `22px ${FH}`, fill: Math.floor(t * 4) % 2 ? '#ffcc00' : '#ff3399', stroke: '#000', lw: 4 });
        else txt(g, served >= 10 ? 'Master baker! ♥' : 'Serve 10 in one shift for a sticker!', W / 2, 230, { font: `700 16px ${FB}`, fill: '#cc3399' });
        if (overT > .6) gelBtn(g, START, '↻ BAKE AGAIN', '#99ff66', '#33cc00', 24, t);
      }
    }
    ctx.raf(dt => {
      t += dt;
      if (mode === 'play') update(dt); else if (mode === 'over') overT += dt;
      bounce = Math.max(0, bounce - dt * 2.5);
      for (const b of btns.concat([SERVE, TRASH])) b.press = Math.max(0, (b.press || 0) - dt);
      if (msg) { msg.t += dt; if (msg.t > 2) msg = null; }
      fx.update(dt);
      draw();
    });
  }

  /* =========================================================
     GAME 3: RUNWAY RHYTHM
     ========================================================= */
  function runRunway(stage, ctx, onBest) {
    const W = 640, H = 400, LX = 318, LW = 80, HY = 320, SPEED = 250;
    const cv = mkCanvas(stage, W, H), g = cv.getContext('2d'), sfx = ctx.sfx;
    const fx = particles();
    const COLS = ['#ff4fa3', '#ffc53d', '#4fb8ff', '#3ddc97'], POSES = ['Strike!', 'Twirl!', 'Jump!', 'Wave!'];
    const BPM = 116, STEP = 60 / BPM / 2, LEAD = 2.2, HIT_WIN = .2;
    const A = ['E5', '-', 'A5', '-', 'G5', 'E5', '-', 'C5', 'D5', '-', 'C5', '-', 'A4', '-', 'C5', 'D5', 'E5', '-', 'G5', '-', 'C6', '-', 'B5', 'G5', 'A5', '-', 'G5', '-', 'D5', '-', '-', '-'];
    const B = ['A5', '-', 'A5', 'G5', 'E5', '-', 'E5', 'D5', 'C5', '-', 'D5', '-', 'E5', '-', 'A5', '-', 'G5', 'G5', '-', 'E5', 'C5', '-', 'D5', 'E5', 'D5', '-', 'B4', '-', 'G4', '-', '-', '-'];
    const ROOTS = ['A2', 'F2', 'C3', 'G2'];
    const SONG = [A, A, B, A, B, A, B];
    const TOTAL = SONG.length * 32;
    const LANE_OF = { C: 0, D: 1, E: 2, F: 3, G: 3, A: 0, B: 1 };
    const notes = [];
    SONG.forEach((cyc, ci) => cyc.forEach((n, k) => {
      if (n === '-' || ci === 0) return;
      if (ci <= 2 && k % 2) return;
      notes.push({ t: (ci * 32 + k) * STEP, lane: (LANE_OF[n[0]] + (n.endsWith('6') ? 1 : 0)) % 4, j: null });
    }));
    let mode = 'title', t = 0, best = ctx.store.get('hi_runway', 0), newBest = false, overT = 0;
    let t0 = 0, nextStep = 0, score = 0, combo = 0, maxCombo = 0, meter = 60, counts, judge = null, pose = -1, poseT = 0, padGlow = [0, 0, 0, 0], flashes = [], grade = '', failed = false, beatPulse = 0;
    const outfit = fixOutfit(ctx.store.get('outfit', DAZZLE));
    const doll = svgImg(dollSVG(outfit, { bg: false, w: 240, h: 400 }));
    let stopMenu = null;
    const menuMusic = () => { if (stopMenu) stopMenu(); stopMenu = sfx.loop('A4 C5 E5 C5 F4 A4 C5 A4 C4 E4 G4 E4 G4 B4 D5 B4', { tempo: 232, type: 'triangle', vol: .045 }); };
    ctx.cleanup(() => { if (stopMenu) stopMenu(); });
    menuMusic();
    const START = { x: 210, y: 290, w: 220, h: 56 };
    function songTime() { return performance.now() / 1000 - t0; }
    function start() {
      if (stopMenu) { stopMenu(); stopMenu = null; }
      mode = 'play'; t0 = performance.now() / 1000 + LEAD; nextStep = 0; score = 0; combo = 0; maxCombo = 0; meter = 75; failed = false;
      counts = { p: 0, g: 0, o: 0, m: 0 }; notes.forEach(n => n.j = null); judge = null; newBest = false;
      sfx.play('C5 G5', { tempo: 300, type: 'sine', vol: .12 });
    }
    function playStep(i, d) {
      const ci = Math.floor(i / 32), k = i % 32, mel = SONG[ci][k];
      if (mel !== '-') { sfx.tone(mel, STEP * .9, { type: 'square', vol: .045, delay: d }); sfx.tone(mel, STEP * .9, { type: 'triangle', vol: .05, delay: d }); }
      if (k % 2 === 0) sfx.tone(ROOTS[Math.floor(k / 8)], STEP * 1.7, { type: 'triangle', vol: .16, delay: d });
      if (k % 4 === 0) sfx.tone(150, .12, { type: 'sine', slide: 45, vol: .35, delay: d });
      if (k % 8 === 4 && sfx.noise) sfx.noise(.12, { freq: 1800, vol: .12, delay: d });
      if (k % 2 === 1 && sfx.noise) sfx.noise(.035, { freq: 7000, vol: .04, delay: d });
      if (k % 2 === 0) ctx.timeout(() => { beatPulse = 1; }, d * 1000);
    }
    function finish(fail) {
      mode = 'over'; overT = 0; failed = fail;
      const acc = notes.length ? (counts.p + counts.g * .75 + counts.o * .45) / notes.length : 0;
      grade = fail ? 'F' : acc >= .95 ? 'S' : acc >= .85 ? 'A' : acc >= .7 ? 'B' : acc >= .5 ? 'C' : 'D';
      score = Math.round(score);
      if (score > best) { best = score; ctx.store.set('hi_runway', best); newBest = true; onBest(best); }
      if (fail) sfx.lose(); else { sfx.win(); ctx.confetti(['S', 'A', 'B'].includes(grade) ? 70 : 30); }
      if (!fail && (grade === 'S' || grade === 'A')) ctx.award('runway', '💃', 'Runway Star (A rank in Runway Rhythm)');
      markPlayed(ctx, 'runway');
      ctx.timeout(menuMusic, 1800);
    }
    function hitLane(L) {
      padGlow[L] = 1;
      const st = songTime();
      let bestN = null, bd = 1e9;
      for (const n of notes) { if (n.j || n.lane !== L) continue; const d = Math.abs(n.t - st); if (d < bd) { bd = d; bestN = n; } if (n.t - st > .5) break; }
      // touch-friendly timing windows (a finger tap has more latency/jitter than a key)
      if (!bestN || bd > HIT_WIN) { sfx.tone(300, .03, { type: 'square', vol: .03 }); return; }
      const kind = bd < .06 ? 'p' : bd < .12 ? 'g' : 'o';
      bestN.j = kind; counts[kind]++;
      combo++; maxCombo = Math.max(maxCombo, combo);
      const pts = kind === 'p' ? 100 : kind === 'g' ? 70 : 40;
      score += pts * (1 + Math.min(combo, 40) / 20);
      meter = clamp(meter + (kind === 'p' ? 3 : kind === 'g' ? 2 : 1), 0, 100);
      judge = { s: kind === 'p' ? 'PERFECT!' : kind === 'g' ? 'GREAT!' : 'GOOD', c: kind === 'p' ? '#ffd84a' : kind === 'g' ? '#7fe3ff' : '#fff', t: 0 };
      pose = L; poseT = 1;
      fx.add(LX + L * LW + LW / 2, HY, kind === 'p' ? 12 : 6, [COLS[L], '#fff'], 'star');
      if (kind === 'p') flashes.push({ x: rnd(20, 290), y: rnd(330, 390), t: 0 });
      sfx.tone(kind === 'p' ? 2400 : 1800, .05, { type: 'sine', vol: .05 });
    }
    function missNote() {
      counts.m++; combo = 0; meter -= songTime() < 30 ? 3 : 5; // gentle first 30s
      judge = { s: 'MISS', c: '#ff6b8a', t: 0 };
      if (meter <= 0) { meter = 0; finish(true); }
    }
    ctx.on(cv, 'pointerdown', e => {
      e.preventDefault();
      const p = ctx.toLocal(cv, e);
      if (mode === 'title') { if (inside(p, START)) start(); return; }
      if (mode === 'over') { if (overT > .8 && inside(p, START)) start(); return; }
      if (p.x >= LX - 6) hitLane(clamp(Math.floor((p.x - LX) / LW), 0, 3));
    });
    const KEYS = { ArrowLeft: 0, KeyD: 0, ArrowDown: 1, KeyF: 1, ArrowUp: 2, KeyJ: 2, ArrowRight: 3, KeyK: 3 };
    ctx.on(window, 'keydown', e => {
      if (e.repeat) return;
      if (mode === 'play' && e.code in KEYS) { e.preventDefault(); hitLane(KEYS[e.code]); }
      else if (mode !== 'play' && (e.code === 'Space' || e.code === 'Enter') && (mode === 'title' || overT > .8)) { e.preventDefault(); start(); }
    });
    function sym(L, x, y, s, fill, stroke) {
      g.fillStyle = fill;
      if (L === 0) cHeart(g, x, y + s * .05, s * 1.25);
      else if (L === 1) cStar(g, x, y + s * .05, s * .62, s * .27);
      else if (L === 2) { g.beginPath(); g.moveTo(x, y - s * .55); g.lineTo(x + s * .42, y); g.lineTo(x, y + s * .55); g.lineTo(x - s * .42, y); g.closePath(); }
      else { g.beginPath(); for (let k = 0; k < 5; k++) { const a = k * 1.2566 - 1.57; g.moveTo(x + Math.cos(a) * s * .28 + s * .22, y + Math.sin(a) * s * .28); g.arc(x + Math.cos(a) * s * .28, y + Math.sin(a) * s * .28, s * .22, 0, 7); } }
      g.fill();
      if (stroke) { g.strokeStyle = stroke; g.lineWidth = 3; g.stroke(); }
    }
    function drawStage(st) {
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#22063d'); bg.addColorStop(1, '#6a1a7a');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);
      // spotlights
      for (let i = 0; i < 3; i++) {
        const sw = Math.sin(t * .8 + i * 2) * 60;
        g.fillStyle = ['rgba(255,120,200,.13)', 'rgba(255,255,255,.12)', 'rgba(140,180,255,.13)'][i];
        g.beginPath(); g.moveTo(60 + i * 100, 0); g.lineTo(100 + sw + i * 40, 330); g.lineTo(200 + sw + i * 40, 330); g.lineTo(80 + i * 100, 0); g.closePath(); g.fill();
      }
      // sign
      g.fillStyle = '#000'; g.fillRect(34, 18, 250, 40);
      g.fillStyle = '#ff66cc'; g.fillRect(30, 14, 250, 20); g.fillStyle = '#ff3399'; g.fillRect(30, 34, 250, 20); g.strokeStyle = '#000'; g.lineWidth = 3; g.strokeRect(30, 14, 250, 40);
      txt(g, 'DollyDazzle Fashion Week', 155, 35, { font: `17px ${FH}`, fill: '#fff', stroke: '#000', lw: 4 });
      for (let i = 0; i < 11; i++) { g.fillStyle = (Math.floor(t * 4) + i) % 2 ? '#ffd84a' : '#fff'; g.beginPath(); g.arc(40 + i * 23, 60, 2.6, 0, 7); g.fill(); }
      // runway
      const rg = g.createLinearGradient(0, 200, 0, H); rg.addColorStop(0, '#ffb3dc'); rg.addColorStop(1, '#ff4fa3');
      g.fillStyle = rg; g.beginPath(); g.moveTo(125, 200); g.lineTo(195, 200); g.lineTo(290, H); g.lineTo(30, H); g.closePath(); g.fill();
      for (let i = 0; i < 8; i++) {
        const k = i / 7, on = (i + Math.floor(st * BPM / 60)) % 2 === 0;
        g.fillStyle = on ? '#fff59a' : '#ff8fd0';
        g.beginPath(); g.arc(125 - 95 * k, 200 + 200 * k, 2 + k * 2, 0, 7); g.arc(195 + 95 * k, 200 + 200 * k, 2 + k * 2, 0, 7); g.fill();
      }
      // doll with pose
      const k = poseT * poseT;
      g.save(); g.translate(160, 336);
      if (pose === 0) { g.rotate(-.12 * k); g.translate(-10 * k, 0); }
      else if (pose === 1) { g.scale(1 - .25 * k * Math.sin(poseT * 10), 1); }
      else if (pose === 2) g.translate(0, -26 * Math.sin(poseT * Math.PI));
      else if (pose === 3) { g.rotate(.12 * k); g.translate(10 * k, 0); }
      const bp = 1 + beatPulse * .015;
      g.scale(bp, 1 / bp);
      g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(0, -4, 50, 8, 0, 0, 7); g.fill();
      if (doll.complete && doll.naturalWidth) g.drawImage(doll, -84, -282, 168, 280);
      g.restore();
      if (poseT > .3 && pose >= 0) txt(g, POSES[pose], 160, 90, { font: `26px ${FH}`, fill: COLS[pose], stroke: '#000', lw: 5 });
      // audience
      g.fillStyle = '#1a0530';
      for (let i = 0; i < 9; i++) { const x = 6 + i * 36, y = 386 - (i % 2) * 6; g.beginPath(); g.arc(x, y - 8, 11, 0, 7); g.fill(); g.fillRect(x - 15, y, 30, 20); }
      for (const f of flashes) {
        g.globalAlpha = 1 - f.t * 2; g.fillStyle = '#fff';
        cStar(g, f.x, f.y, 26 * (1 - f.t), 5, 4); g.fill();
        g.beginPath(); g.arc(f.x, f.y, 7, 0, 7); g.fill();
      }
      g.globalAlpha = 1;
    }
    function drawLanes(st) {
      g.fillStyle = 'rgba(20,0,40,.55)'; g.fillRect(LX - 6, 0, W - LX + 6, H);
      for (let L = 0; L < 4; L++) {
        const x = LX + L * LW;
        g.fillStyle = `rgba(255,255,255,${.04 + padGlow[L] * .18})`; g.fillRect(x + 2, 0, LW - 4, HY + 40);
      }
      g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(LX - 2, HY - 2, W - LX - 2, 4);
      for (let L = 0; L < 4; L++) {
        const x = LX + L * LW + LW / 2;
        g.fillStyle = 'rgba(255,255,255,.12)'; rr(g, x - 36, HY + 8, 72, 66, 16); g.fill();
        g.strokeStyle = COLS[L]; g.lineWidth = 3; g.stroke();
        sym(L, x, HY, 46 + padGlow[L] * 10, padGlow[L] > .1 ? COLS[L] : 'rgba(255,255,255,.15)', COLS[L]);
        txt(g, ['◀', '▼', '▲', '▶'][L], x, HY + 50, { font: `700 18px ${FB}`, fill: COLS[L] });
      }
      if (mode !== 'play') return;
      for (const n of notes) {
        if (n.j) continue;
        const y = HY - (n.t - st) * SPEED;
        if (y < -40 || y > H + 30) continue;
        const x = LX + n.lane * LW + LW / 2;
        g.fillStyle = 'rgba(255,255,255,.25)'; g.beginPath(); g.arc(x, y, 26, 0, 7); g.fill();
        sym(n.lane, x, y, 46, COLS[n.lane], '#fff');
      }
    }
    function drawHUD() {
      txt(g, Math.round(score) + '', W - 12, 22, { align: 'right', font: `26px ${FH}`, fill: '#ffff66', stroke: '#000', lw: 5 });
      // segmented "Sparkle Power" meter
      hudBox(g, 20, 68, 144, 16, '#220033');
      const segs = Math.ceil(meter / 100 * 14);
      for (let i = 0; i < segs; i++) { g.fillStyle = i < 4 ? '#ff3399' : i < 9 ? '#ff99cc' : '#ffff66'; g.fillRect(22 + i * 10, 70, 8, 12); }
      txt(g, '★ SPARKLE POWER', 22, 96, { align: 'left', font: `700 11px Verdana, Arial, sans-serif`, fill: meter < 25 && Math.floor(t * 4) % 2 ? '#ff3366' : '#ffccee' });
      if (combo >= 3) txt(g, combo + ' COMBO!', 478, 54, { font: `22px ${FH}`, fill: '#fff', stroke: '#ff0099', lw: 5 });
      if (judge && judge.t < .7) txt(g, judge.s, 478, 150, { font: `${judge.t < .08 ? 38 : 32}px ${FH}`, fill: judge.c, stroke: '#000', lw: 6 });
      const st = songTime();
      if (st < 0) txt(g, st < -1 ? 'READY...' : 'STRUT!', 478, 150, { font: `36px ${FH}`, fill: '#ffff66', stroke: '#000', lw: 6 });
      const prog = clamp(st / (TOTAL * STEP), 0, 1);
      g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(LX, 0, W - LX, 4); g.fillStyle = '#ffd84a'; g.fillRect(LX, 0, (W - LX) * prog, 4);
    }
    function draw() {
      const st = mode === 'play' ? songTime() : 0;
      drawStage(st); drawLanes(st);
      fx.draw(g);
      if (mode === 'play') drawHUD();
      if (mode === 'title') {
        g.fillStyle = '#1a0033'; g.fillRect(0, 0, W, H);
        for (let i = 0; i < 40; i++) { const sx = (i * 97) % W, sy = (i * 53) % H; g.fillStyle = (i + Math.floor(t * 3)) % 3 ? '#663399' : '#ffff99'; g.fillRect(sx, sy, 3, 3); }
        gifTxt(g, 'Runway Rhythm', W / 2, 58, 54, '#ff66cc', { shadow: '#9900cc' });
        hudBox(g, 70, 98, 500, 124, '#330066');
        const lines = ['Tap each lane when its shape reaches the glowing line!', 'Your doll strikes a pose on every beat.', 'Miss too many and your Sparkle Power runs out!', '(She\'s wearing your latest Dress-Up look!)'];
        lines.forEach((l, i) => txt(g, l, W / 2, 116 + i * 29, { font: `700 16px ${FB}`, fill: i === 3 ? '#ffff66' : '#fff' }));
        for (let L = 0; L < 4; L++) sym(L, W / 2 - 120 + L * 80, 256, 44, COLS[L], '#fff');
        gelBtn(g, START, '▶ HIT THE RUNWAY!', '#ff99cc', '#ff3399', 22, t);
        copy(g, W, H, '#cc99ff');
      }
      if (mode === 'over') {
        panel(g, 150, 22, 340, 352);
        gifTxt(g, failed ? 'Wardrobe Malfunction!' : 'Show Stopper!', W / 2, 62, failed ? 28 : 40, '#ff66cc');
        txt(g, grade, W / 2, 124, { font: `68px ${FH}`, fill: { S: '#ffcc00', A: '#ff3399', B: '#9966ff', C: '#33aaff', D: '#999', F: '#ff0066' }[grade], stroke: '#000', lw: 6 });
        txt(g, 'Score: ' + score + '    Best: ' + best, W / 2, 178, { font: `700 20px ${FB}`, fill: '#660066' });
        txt(g, `Perfect ${counts.p} • Great ${counts.g} • Good ${counts.o} • Miss ${counts.m}`, W / 2, 208, { font: `700 14px ${FB}`, fill: '#993399' });
        txt(g, 'Max combo: ' + maxCombo, W / 2, 230, { font: `700 14px ${FB}`, fill: '#993399' });
        if (newBest) txt(g, '★ NEW HIGH SCORE! ★', W / 2, 262, { font: `21px ${FH}`, fill: Math.floor(t * 4) % 2 ? '#ffcc00' : '#ff3399', stroke: '#000', lw: 4 });
        else txt(g, 'Get an A rank for a sticker!', W / 2, 262, { font: `700 15px ${FB}`, fill: '#cc3399' });
        if (overT > .8) gelBtn(g, START, '↻ WALK AGAIN', '#99ff66', '#33cc00', 24, t);
      }
    }
    ctx.raf(dt => {
      t += dt;
      if (mode === 'play') {
        const st = songTime();
        while (nextStep < TOTAL && nextStep * STEP < st + .12) { playStep(nextStep, Math.max(0, nextStep * STEP - st)); nextStep++; }
        for (const n of notes) { if (!n.j && st - n.t > HIT_WIN) { n.j = 'm'; missNote(); if (mode !== 'play') break; } }
        if (mode === 'play' && st > TOTAL * STEP + 1) finish(false);
      } else if (mode === 'over') overT += dt;
      poseT = Math.max(0, poseT - dt * 2.5);
      beatPulse = Math.max(0, beatPulse - dt * 5);
      for (let i = 0; i < 4; i++) padGlow[i] = Math.max(0, padGlow[i] - dt * 5);
      for (const f of flashes) f.t += dt;
      flashes = flashes.filter(f => f.t < .5);
      if (judge) judge.t += dt;
      fx.update(dt);
      draw();
    });
  }

  const GAME_CFG = {
    pony: { title: 'Pony Prance', key: 'hi_pony', bg: '#ff66b2', color: '#ffffff', run: runPony,
      how: 'Tap to jump, tap again in mid-air to double-jump! Hop over fences and hay bales, collect hearts and gold stars. You get 3 bumps!', sticker: 'Score 1000+' },
    cafe: { title: 'Cupcake Café', key: 'hi_cafe', bg: '#ffcce6', color: '#ff3399', run: runCafe,
      how: 'Build the cupcake each customer is dreaming of: cake, frosting, sprinkles and topping. Serve fast for bigger tips!', sticker: 'Serve 10 in one shift' },
    runway: { title: 'Runway Rhythm', key: 'hi_runway', bg: '#330066', color: '#ff99cc', run: runRunway,
      how: 'Tap the lanes as the shapes hit the line, in time with the music. Keyboard: arrow keys or D F J K.', sticker: 'Get an A rank' }
  };

  const PAGES = {
      '/': home,
      '/dressup': dressup,
      '/closet': closet,
      '/friends': friends,
      '/quiz': quiz,
      '/club': club,
      '/club/lounge': lounge,
      '/movies': movies,
      '/activities': activities,
      '/parents': parents,
      '/sitemap': sitemap,
      '/guestbook': guestbook,
      '/help': help,
      '/games': games,
      '/games/*': (page, ctx) => {
        const id = ctx.path.replace(/^\/games\/?/, '').replace(/\/.*$/, '');
        const cfg = GAME_CFG[id];
        if (!cfg) { games(page, ctx); return; }
        gamePage(page, ctx, { ...cfg, id });
      }
  };
  const wrapped = {};
  for (const k in PAGES) wrapped[k] = (page, ctx) => { PAGES[k](page, ctx); wireStatus(page, ctx); };
  Web.registerSite({
    id: 'dollydazzle',
    domain: 'dollydazzle.com',
    title: 'DollyDazzle.com - Dress Up, Games & Sparkle!',
    favicon: '💖',
    bookmark: { label: 'DollyDazzle', order: 1 },
    width: 800,
    stickerCount: 8,
    blurb: 'Dress up dolls, play sparkly games & join the Club!',
    keywords: 'dolls,dress up,fashion,games,pony,cupcakes,quiz,sparkle,girls,club,closet,runway,dazzle',
    pages: wrapped
  });
})();
