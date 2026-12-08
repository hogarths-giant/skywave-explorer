/* SnowballIsland.com — a cozy, snowy virtual world for round little Waddlers. (Original parody homage.) */
(function () {
  const WW = 800, WH = 296, BASE = 0.8;
  const COLORS = [
    ['Ocean Blue', '#2f7fe0'], ['Cherry Red', '#e23b4a'], ['Lime Pop', '#57c43a'], ['Bubblegum', '#ff6fb5'], ['Grape', '#8a4fe0'],
    ['Sunny', '#f7c21b'], ['Tangerine', '#ff8a1f'], ['Mint', '#2fc9a8'], ['Midnight', '#2c3b6e'], ['Cocoa', '#8a5a3b']
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const t = f < 0 ? 0 : 255, p = Math.abs(f);
    r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }

  /* ---------- wearables (drawn in the Waddler's 64 x 90 space; eyes at y30, beak y40, belly y55) ---------- */
  const lei = (() => { let s = ''; const cs = ['#ff5fa8', '#ffd43b', '#ff8a1f', '#c86bff']; for (let i = 0; i <= 9; i++) { const t = i / 9; s += `<circle cx="${9 + 46 * t}" cy="${41 + 12 * Math.sin(Math.PI * t)}" r="4.2" fill="${cs[i % 4]}" stroke="#fff" stroke-width=".8"/>`; } return s; })();
  const ITEMS = [
    { id: 'beanie', slot: 'hat', name: 'Cozy Beanie', price: 40, svg: '<path d="M14 23 Q13 1 32 1 Q51 1 50 23Z" fill="#e8384f"/><path d="M17 8 Q32 3 47 8M15 14 Q32 9 49 14" stroke="#ff9aa8" stroke-width="3" fill="none"/><rect x="12" y="16" width="40" height="8" rx="4" fill="#fff" stroke="#cfd8e6"/><circle cx="32" cy="0" r="6" fill="#fff" stroke="#cfd8e6"/>' },
    { id: 'party', slot: 'hat', name: 'Party Cone', price: 60, svg: '<path d="M21 21 L32 -6 L43 21Z" fill="#ff5bb0" stroke="#c0237a" stroke-width="1.2"/><circle cx="28" cy="12" r="2" fill="#ffe14d"/><circle cx="35" cy="5" r="2" fill="#5fd0ff"/><circle cx="36" cy="16" r="2" fill="#7cff6b"/><circle cx="32" cy="-6" r="4" fill="#ffe14d" stroke="#d6a800"/>' },
    { id: 'propeller', slot: 'hat', name: 'Whirly Cap', price: 120, svg: '<path d="M15 22 Q15 6 32 6 Q49 6 49 22Z" fill="#ffd400" stroke="#c9a000"/><path d="M32 6 Q25 6 22 22 L32 22Z" fill="#e8384f"/><path d="M32 6 Q39 6 42 22 L32 22Z" fill="#2f7fe0"/><path d="M47 19 Q58 18 61 23 L47 23Z" fill="#2f7fe0"/><rect x="31" y="-1" width="2" height="8" fill="#555"/><g class="sb-prop"><ellipse cx="25" cy="-1" rx="7" ry="2.2" fill="#e8384f"/><ellipse cx="39" cy="-1" rx="7" ry="2.2" fill="#2f7fe0"/></g>' },
    { id: 'tophat', slot: 'hat', name: 'Fancy Top Hat', price: 150, svg: '<rect x="19" y="-9" width="26" height="29" rx="2" fill="#26262e"/><rect x="19" y="11" width="26" height="5" fill="#e8384f"/><rect x="11" y="18" width="42" height="5" rx="2.5" fill="#26262e"/><rect x="22" y="-7" width="4" height="16" rx="2" fill="#fff" opacity=".18"/>' },
    { id: 'viking', slot: 'hat', name: 'Viking Helmet', price: 200, svg: '<path d="M16 14 Q4 10 5 -5 Q10 6 19 7Z" fill="#fff6dc" stroke="#c9b98a"/><path d="M48 14 Q60 10 59 -5 Q54 6 45 7Z" fill="#fff6dc" stroke="#c9b98a"/><path d="M14 22 Q14 3 32 3 Q50 3 50 22Z" fill="#a3afc2" stroke="#6b7689"/><rect x="13" y="17" width="38" height="6" rx="2" fill="#c8962a"/><circle cx="20" cy="20" r="1.3" fill="#fff3b0"/><circle cx="32" cy="20" r="1.3" fill="#fff3b0"/><circle cx="44" cy="20" r="1.3" fill="#fff3b0"/>' },
    { id: 'crown', slot: 'hat', name: 'Royal Crown', price: 500, svg: '<path d="M16 22 L14 3 L23 11 L32 -2 L41 11 L50 3 L48 22Z" fill="#ffcc1a" stroke="#c48a00" stroke-width="1.3"/><circle cx="32" cy="15" r="3" fill="#e8384f"/><circle cx="22" cy="17" r="2" fill="#2f7fe0"/><circle cx="42" cy="17" r="2" fill="#3fc35a"/><circle cx="14" cy="3" r="2" fill="#fff6b0"/><circle cx="32" cy="-2" r="2" fill="#fff6b0"/><circle cx="50" cy="3" r="2" fill="#fff6b0"/>' },
    { id: 'chef', slot: 'hat', name: 'Chef Puff', price: 80, svg: '<g fill="#fff" stroke="#cfd6e3" stroke-width="1.2"><circle cx="21" cy="6" r="8"/><circle cx="43" cy="6" r="8"/><circle cx="32" cy="1" r="10"/><rect x="18" y="8" width="28" height="15" rx="2"/></g><path d="M20 12 L44 12" stroke="#e6ebf3" stroke-width="2"/>' },
    { id: 'earmuffs', slot: 'hat', name: 'Fluffy Earmuffs', price: 50, svg: '<path d="M11 30 Q11 4 32 4 Q53 4 53 30" stroke="#7a5cff" stroke-width="3.5" fill="none"/><circle cx="10" cy="30" r="7.5" fill="#ff8fc8" stroke="#e0609f"/><circle cx="54" cy="30" r="7.5" fill="#ff8fc8" stroke="#e0609f"/><circle cx="8" cy="28" r="2" fill="#fff" opacity=".7"/><circle cx="52" cy="28" r="2" fill="#fff" opacity=".7"/>' },
    { id: 'pirate', slot: 'hat', name: 'Pirate Tricorn', price: 180, svg: '<path d="M6 21 Q14 -4 32 2 Q50 -4 58 21 Q32 12 6 21Z" fill="#26262e" stroke="#c8962a" stroke-width="1.5"/><circle cx="32" cy="10" r="4.2" fill="#fff"/><circle cx="30.5" cy="9.5" r="1" fill="#26262e"/><circle cx="33.5" cy="9.5" r="1" fill="#26262e"/><path d="M27 16 L37 12 M27 12 L37 16" stroke="#fff" stroke-width="1.5"/>' },
    { id: 'redscarf', slot: 'neck', name: 'Candy Stripe Scarf', price: 45, svg: '<path d="M39 48 L43 66 L50 64 L46 47Z" fill="#e8384f"/><path d="M9 40 Q32 51 55 40 L56 47 Q32 58 8 47Z" fill="#e8384f"/><path d="M15 43 l3 7M23 45 l2 8M41 45 l-2 8M49 43 l-3 7M41 54 l6 -1M42 59 l6 -1" stroke="#fff" stroke-width="2.5"/>' },
    { id: 'greenscarf', slot: 'neck', name: 'Knitty Green Scarf', price: 45, svg: '<path d="M25 48 L21 66 L14 64 L18 47Z" fill="#3fb34f"/><path d="M9 40 Q32 51 55 40 L56 47 Q32 58 8 47Z" fill="#3fb34f"/><path d="M9 43 Q32 54 55 43" stroke="#ffd43b" stroke-width="2" fill="none"/><path d="M15 66 l-1 4M18 66 l0 4M21 66 l1 4" stroke="#3fb34f" stroke-width="2"/>' },
    { id: 'bowtie', slot: 'neck', name: 'Dapper Bow Tie', price: 70, svg: '<path d="M32 46 L20 39 L20 53Z M32 46 L44 39 L44 53Z" fill="#e8384f" stroke="#a11c2e" stroke-width="1.2"/><circle cx="32" cy="46" r="3.2" fill="#a11c2e"/>' },
    { id: 'medal', slot: 'neck', name: 'Gold Medal', price: 250, svg: '<path d="M21 38 L30 57 L34 57 L26 38Z M43 38 L34 57 L30 57 L38 38Z" fill="#2f7fe0"/><circle cx="32" cy="61" r="7" fill="#ffcc1a" stroke="#c48a00" stroke-width="1.5"/><path d="M32 56.5 l1.6 3.2 3.4.4 -2.5 2.3 .7 3.3 -3.2-1.7 -3.2 1.7 .7-3.3 -2.5-2.3 3.4-.4Z" fill="#fff6b0"/>' },
    { id: 'lei', slot: 'neck', name: 'Tropical Lei', price: 90, svg: lei },
    { id: 'shades', slot: 'face', name: 'Cool Shades', price: 60, svg: '<rect x="15" y="24" width="16" height="11" rx="4" fill="#1d2233"/><rect x="33" y="24" width="16" height="11" rx="4" fill="#1d2233"/><rect x="29" y="27" width="6" height="2.5" fill="#1d2233"/><path d="M18 27 l6 0M36 27 l6 0" stroke="#7fb8ff" stroke-width="2"/>' },
    { id: 'nerd', slot: 'face', name: 'Brainy Specs', price: 50, svg: '<circle cx="24" cy="30" r="7.5" fill="rgba(255,255,255,.25)" stroke="#222" stroke-width="2.6"/><circle cx="40" cy="30" r="7.5" fill="rgba(255,255,255,.25)" stroke="#222" stroke-width="2.6"/><path d="M31 29 Q32 27 33 29" stroke="#222" stroke-width="2.4" fill="none"/>' },
    { id: '3d', slot: 'face', name: '3-D Glasses', price: 75, svg: '<rect x="13" y="23" width="38" height="13" rx="2" fill="#fff" stroke="#bbb"/><rect x="16" y="25.5" width="13" height="8" fill="#ff3b4f" opacity=".85"/><rect x="35" y="25.5" width="13" height="8" fill="#2ad4ff" opacity=".85"/>' },
    { id: 'hearts', slot: 'face', name: 'Heart Glasses', price: 90, svg: '<path d="M24 38 L16 30 Q13 25 18 23 Q22 22 24 26 Q26 22 30 23 Q35 25 32 30Z" fill="#ff4f9a" stroke="#c0237a"/><path d="M40 38 L32 30 Q29 25 34 23 Q38 22 40 26 Q42 22 46 23 Q51 25 48 30Z" fill="#ff4f9a" stroke="#c0237a"/>' },
    { id: 'stars', slot: 'face', name: 'Superstar Specs', price: 120, svg: '<path d="M24 21 l2.6 5.3 5.8.8 -4.2 4.1 1 5.8 -5.2-2.7 -5.2 2.7 1-5.8 -4.2-4.1 5.8-.8Z" fill="#ffd43b" stroke="#d69a00"/><path d="M40 21 l2.6 5.3 5.8.8 -4.2 4.1 1 5.8 -5.2-2.7 -5.2 2.7 1-5.8 -4.2-4.1 5.8-.8Z" fill="#ffd43b" stroke="#d69a00"/>' },
    { id: 'monocle', slot: 'face', name: 'Posh Monocle', price: 140, svg: '<circle cx="40" cy="30" r="8" fill="rgba(200,240,255,.3)" stroke="#c8962a" stroke-width="2.2"/><path d="M47 34 Q52 46 46 56" stroke="#c8962a" stroke-width="1.2" fill="none"/>' }
  ];
  const ITEM = Object.fromEntries(ITEMS.map(i => [i.id, i]));
  const SLOTS = [['hat', 'Hats'], ['neck', 'Scarves & Neckwear'], ['face', 'Glasses']];

  /* ---------- the Waddler ---------- */
  function waddlerSVG(color, worn, o = {}) {
    worn = worn || {};
    const dk = shade(color, -0.32), lt = shade(color, 0.25);
    const acc = s => worn[s] && ITEM[worn[s]] ? `<g class="sb-acc">${ITEM[worn[s]].svg}</g>` : '';
    return `<svg class="sb-wsvg" viewBox="0 -12 64 90" width="64" height="90" xmlns="http://www.w3.org/2000/svg">
      ${o.noShadow ? '' : '<ellipse cx="32" cy="74.5" rx="21" ry="4.5" fill="rgba(20,50,90,.2)"/>'}
      <ellipse cx="22" cy="73" rx="8.5" ry="4" fill="#ff9f1c" stroke="#c46a00" stroke-width="1"/>
      <ellipse cx="42" cy="73" rx="8.5" ry="4" fill="#ff9f1c" stroke="#c46a00" stroke-width="1"/>
      <path class="sb-flipL" d="M10 40 Q-1 50 3 60 Q10 56 13 48Z" fill="${dk}"/>
      <path class="sb-flipR" d="M54 40 Q65 50 61 60 Q54 56 51 48Z" fill="${dk}"/>
      <path d="M32 12 C50 12 58 28 58 46 C58 63 47 73 32 73 C17 73 6 63 6 46 C6 28 14 12 32 12Z" fill="${color}" stroke="${dk}" stroke-width="1.5"/>
      <path d="M17 22 Q24 14 33 14" stroke="${lt}" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="32" cy="56" rx="17" ry="15" fill="#fffaf0"/>
      <path d="M29 13 Q26 4 32 3 Q29 8 33 12 M34 12 Q37 5 42 7 Q37 8 36 13" fill="none" stroke="${dk}" stroke-width="2.4" stroke-linecap="round"/>
      <g class="sb-eyes"><ellipse cx="24" cy="30" rx="6" ry="7" fill="#fff" stroke="#1a2540" stroke-width=".8"/><ellipse cx="40" cy="30" rx="6" ry="7" fill="#fff" stroke="#1a2540" stroke-width=".8"/>
      <circle cx="25.8" cy="31" r="3.4" fill="#1a2540"/><circle cx="41.8" cy="31" r="3.4" fill="#1a2540"/><circle cx="27" cy="29.4" r="1.3" fill="#fff"/><circle cx="43" cy="29.4" r="1.3" fill="#fff"/></g>
      <circle cx="16" cy="39" r="3.6" fill="#ff7fa6" opacity=".55"/><circle cx="48" cy="39" r="3.6" fill="#ff7fa6" opacity=".55"/>
      <path d="M27.5 37.5 Q32 35 36.5 37.5 Q32 44.5 27.5 37.5Z" fill="#ff9f1c" stroke="#c46a00" stroke-width="1"/>
      ${acc('neck')}${acc('face')}${acc('hat')}
    </svg>`;
  }
  // image version for canvas games
  const imgCache = {};
  function waddlerImg(color, worn) {
    const key = color + JSON.stringify(worn || {});
    if (imgCache[key]) return imgCache[key];
    const img = new Image();
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(waddlerSVG(color, worn, { noShadow: true }));
    return (imgCache[key] = img);
  }

  /* ---------- furniture (own viewBox w x h, feet at bottom center) ---------- */
  const FURN = [
    { id: 'rug', name: 'Round Rug', price: 40, w: 150, h: 44, flat: true, svg: '<ellipse cx="75" cy="22" rx="73" ry="20" fill="#e8384f"/><ellipse cx="75" cy="22" rx="60" ry="15" fill="#ffd43b"/><ellipse cx="75" cy="22" rx="44" ry="10" fill="#2f7fe0"/><ellipse cx="75" cy="22" rx="24" ry="5" fill="#fff"/>' },
    { id: 'plant', name: 'Potted Cactus', price: 50, w: 40, h: 62, svg: '<path d="M20 44 L20 10 Q20 2 26 4 Q29 6 28 12 L28 44Z" fill="#4cbf4c" stroke="#2c8a2c"/><path d="M20 26 L12 26 Q8 26 8 20 L8 14 Q11 11 13 14 L13 21 L20 21Z" fill="#4cbf4c" stroke="#2c8a2c"/><circle cx="24" cy="3" r="3" fill="#ff6fb5"/><path d="M8 42 L32 42 L29 62 L11 62Z" fill="#d9773b" stroke="#a24f1d"/><rect x="6" y="40" width="28" height="6" rx="2" fill="#e88b4f"/>' },
    { id: 'snowman', name: 'Indoor Snowman', price: 60, w: 46, h: 72, svg: '<circle cx="23" cy="54" r="17" fill="#fff" stroke="#c6d8ea"/><circle cx="23" cy="28" r="12" fill="#fff" stroke="#c6d8ea"/><circle cx="19" cy="25" r="1.8"/><circle cx="27" cy="25" r="1.8"/><path d="M23 29 L33 31 L23 32Z" fill="#ff8a1f"/><rect x="13" y="2" width="20" height="14" fill="#26262e"/><rect x="9" y="14" width="28" height="4" fill="#26262e"/><path d="M10 38 Q23 44 36 38" stroke="#e8384f" stroke-width="4" fill="none"/>' },
    { id: 'beanbag', name: 'Squishy Beanbag', price: 80, w: 60, h: 42, svg: '<path d="M4 38 Q0 18 18 10 Q30 2 44 10 Q60 18 56 38 Q30 46 4 38Z" fill="#8a4fe0" stroke="#5a2cae" stroke-width="1.5"/><path d="M14 18 Q26 12 36 14" stroke="#b58cff" stroke-width="3" fill="none" stroke-linecap="round"/>' },
    { id: 'lamp', name: 'Lava Lamp', price: 90, w: 26, h: 66, svg: '<path d="M6 60 L20 60 L23 66 L3 66Z" fill="#8892a6"/><path d="M8 14 L18 14 L22 60 L4 60Z" fill="#ff6fb5" opacity=".85" stroke="#c0237a"/><circle class="sb-lava" cx="13" cy="44" r="4" fill="#ffd43b"/><circle class="sb-lava b2" cx="12" cy="30" r="3" fill="#ffd43b"/><path d="M8 14 L18 14 L16 4 L10 4Z" fill="#8892a6"/>' },
    { id: 'fishbowl', name: 'Fish Bowl', price: 100, w: 44, h: 62, svg: '<rect x="8" y="34" width="28" height="4" fill="#a86a3b"/><path d="M12 38 L10 62 M32 38 L34 62" stroke="#a86a3b" stroke-width="3"/><circle cx="22" cy="18" r="16" fill="#bfe9ff" stroke="#7fb8e0" opacity=".9"/><path d="M8 20 Q22 24 36 20 L33 30 Q22 36 11 30Z" fill="#5fc2ff" opacity=".6"/><g class="sb-fishy"><path d="M18 22 Q23 17 27 22 Q23 27 18 22Z M18 22 L14 19 L14 25Z" fill="#ff8a1f"/></g>' },
    { id: 'trophy', name: 'Big Trophy', price: 120, w: 34, h: 50, svg: '<path d="M8 4 L26 4 L24 20 Q17 28 10 20Z" fill="#ffcc1a" stroke="#c48a00"/><path d="M8 7 Q1 8 3 14 Q5 18 10 18M26 7 Q33 8 31 14 Q29 18 24 18" fill="none" stroke="#ffcc1a" stroke-width="2.5"/><rect x="15" y="24" width="4" height="12" fill="#e0a800"/><rect x="7" y="36" width="20" height="14" fill="#7a4a2a"/><rect x="11" y="40" width="12" height="5" fill="#ffcc1a"/>' },
    { id: 'bookshelf', name: 'Bookshelf', price: 130, w: 70, h: 88, svg: '<rect x="2" y="2" width="66" height="86" fill="#a8693d" stroke="#6b3a1c" stroke-width="2"/><rect x="7" y="7" width="56" height="22" fill="#6b3a1c"/><rect x="7" y="34" width="56" height="22" fill="#6b3a1c"/><rect x="7" y="61" width="56" height="22" fill="#6b3a1c"/><g><rect x="9" y="10" width="6" height="19" fill="#e8384f"/><rect x="16" y="12" width="5" height="17" fill="#2f7fe0"/><rect x="22" y="9" width="7" height="20" fill="#ffd43b"/><rect x="31" y="14" width="18" height="6" fill="#57c43a" transform="rotate(-20 31 20)"/><rect x="10" y="38" width="7" height="18" fill="#8a4fe0"/><rect x="18" y="40" width="5" height="16" fill="#ff8a1f"/><rect x="40" y="37" width="6" height="19" fill="#2fc9a8"/><rect x="47" y="39" width="6" height="17" fill="#e8384f"/><circle cx="30" cy="74" r="8" fill="#5fc2ff"/><rect x="46" y="64" width="6" height="19" fill="#ffd43b"/></g>' },
    { id: 'couch', name: 'Comfy Couch', price: 150, w: 112, h: 60, svg: '<rect x="6" y="8" width="100" height="30" rx="10" fill="#e8384f" stroke="#a11c2e" stroke-width="2"/><rect x="2" y="26" width="108" height="26" rx="8" fill="#ff5a6a" stroke="#a11c2e" stroke-width="2"/><rect x="0" y="20" width="18" height="34" rx="8" fill="#e8384f" stroke="#a11c2e" stroke-width="2"/><rect x="94" y="20" width="18" height="34" rx="8" fill="#e8384f" stroke="#a11c2e" stroke-width="2"/><path d="M56 28 L56 50" stroke="#a11c2e" stroke-width="2"/><rect x="10" y="52" width="6" height="8" fill="#6b3a1c"/><rect x="96" y="52" width="6" height="8" fill="#6b3a1c"/>' },
    { id: 'tree', name: 'Twinkle Tree', price: 160, w: 66, h: 96, svg: '<rect x="28" y="80" width="10" height="12" fill="#6b3a1c"/><path d="M33 4 L60 82 L6 82Z" fill="#2f9e4a" stroke="#1d6b31" stroke-width="2"/><path d="M33 4 L52 56 L14 56Z" fill="#3fbf5c"/><path d="M14 40 Q33 50 50 36 M10 64 Q33 76 56 60" stroke="#ffd43b" stroke-width="2" fill="none"/><g class="sb-twinkle"><circle cx="22" cy="46" r="3" fill="#e8384f"/><circle cx="42" cy="52" r="3" fill="#2f7fe0"/><circle cx="30" cy="30" r="3" fill="#ff6fb5"/><circle cx="20" cy="70" r="3" fill="#ffd43b"/><circle cx="46" cy="72" r="3" fill="#e8384f"/></g><path d="M33 -2 l2.4 5 5.4.7 -4 3.8 1 5.3 -4.8-2.6 -4.8 2.6 1-5.3 -4-3.8 5.4-.7Z" fill="#ffd43b" stroke="#d69a00"/><rect x="20" y="86" width="14" height="10" fill="#ff6fb5"/><rect x="36" y="88" width="12" height="8" fill="#2f7fe0"/>' },
    { id: 'bed', name: 'Snooze Bed', price: 180, w: 112, h: 64, svg: '<rect x="4" y="4" width="16" height="56" rx="4" fill="#a8693d" stroke="#6b3a1c" stroke-width="2"/><rect x="18" y="28" width="90" height="24" rx="4" fill="#fff" stroke="#c6d8ea"/><rect x="40" y="26" width="70" height="28" rx="6" fill="#2fc9a8" stroke="#1a8f76" stroke-width="2"/><path d="M50 32 l50 0M50 40 l50 0" stroke="#8ff0db" stroke-width="2"/><ellipse cx="32" cy="32" rx="12" ry="7" fill="#fff" stroke="#c6d8ea"/><rect x="104" y="30" width="8" height="30" rx="3" fill="#a8693d"/><rect x="18" y="50" width="90" height="8" fill="#a8693d"/>' },
    { id: 'tv', name: 'Big Screen TV', price: 200, w: 72, h: 66, svg: '<path d="M26 4 L36 14 L50 2" stroke="#555" stroke-width="2" fill="none"/><rect x="2" y="14" width="68" height="44" rx="6" fill="#4a4f5a" stroke="#222" stroke-width="2"/><rect class="sb-screen" x="8" y="19" width="46" height="34" rx="4" fill="#28394f"/><circle cx="62" cy="26" r="3" fill="#ccc"/><circle cx="62" cy="36" r="3" fill="#ccc"/><rect x="58" y="44" width="8" height="2" fill="#ccc"/><rect x="12" y="58" width="8" height="8" fill="#333"/><rect x="52" y="58" width="8" height="8" fill="#333"/>' },
    { id: 'fireplace', name: 'Cozy Fireplace', price: 250, w: 96, h: 84, svg: '<rect x="4" y="6" width="88" height="78" fill="#b5523b" stroke="#7a2e1c" stroke-width="2"/><path d="M4 20h88M4 36h88M4 52h88M4 68h88M26 6v14M58 6v14M14 20v16M44 20v16M76 20v16M26 36v16M66 36v16M14 52v16M80 52v16M30 68v16M62 68v16" stroke="#7a2e1c" stroke-width="1.2"/><rect x="0" y="0" width="96" height="10" rx="3" fill="#e0d2bd" stroke="#9a8a70"/><path d="M24 84 L24 50 Q48 30 72 50 L72 84Z" fill="#2a1a12"/><g class="sb-fire"><path d="M34 84 Q30 66 40 58 Q40 68 46 70 Q44 56 52 48 Q54 62 60 66 Q66 74 62 84Z" fill="#ff8a1f"/><path d="M40 84 Q38 74 44 70 Q46 76 50 76 Q50 68 54 64 Q58 74 56 84Z" fill="#ffd43b"/></g><rect x="30" y="80" width="36" height="4" fill="#6b3a1c"/>' },
    { id: 'jukebox', name: 'Jukebox', price: 300, w: 56, h: 86, svg: '<path d="M4 86 L4 28 Q4 2 28 2 Q52 2 52 28 L52 86Z" fill="#e8384f" stroke="#8a1424" stroke-width="2"/><path d="M10 40 Q10 10 28 10 Q46 10 46 40Z" fill="#ffd43b" stroke="#c48a00"/><g class="sb-juke"><path d="M14 38 Q14 16 28 16 Q42 16 42 38" stroke="#ff6fb5" stroke-width="3" fill="none"/><path d="M19 38 Q19 22 28 22 Q37 22 37 38" stroke="#2fc9a8" stroke-width="3" fill="none"/></g><rect x="10" y="44" width="36" height="18" rx="3" fill="#2c3b6e"/><path d="M14 48h28M14 53h28M14 58h28" stroke="#9fd4ff" stroke-width="1.5"/><rect x="10" y="66" width="36" height="14" rx="3" fill="#8a1424"/><circle cx="20" cy="73" r="3" fill="#ffd43b"/><circle cx="36" cy="73" r="3" fill="#2fc9a8"/>' },
    { id: 'arcade', name: 'Arcade Machine', price: 350, w: 52, h: 90, svg: '<path d="M6 90 L6 6 L46 6 L46 90Z" fill="#2c3b6e" stroke="#111a3a" stroke-width="2"/><rect x="6" y="2" width="40" height="12" fill="#ff6fb5"/><text x="26" y="11" font-size="7" font-family="Press Start 2P, monospace" text-anchor="middle" fill="#fff">GO!</text><rect class="sb-screen" x="11" y="18" width="30" height="24" fill="#111"/><path d="M15 36 L20 30 L25 34 L32 24 L37 32" stroke="#57c43a" stroke-width="2" fill="none"/><path d="M4 46 L48 46 L48 58 L4 58Z" fill="#4a5ea8"/><circle cx="16" cy="50" r="3.5" fill="#e8384f"/><rect x="15" y="50" width="2" height="5" fill="#222"/><circle cx="30" cy="52" r="2.6" fill="#ffd43b"/><circle cx="38" cy="52" r="2.6" fill="#57c43a"/><rect x="16" y="66" width="20" height="10" fill="#111a3a"/><rect x="22" y="68" width="8" height="2" fill="#ffd43b"/>' }
  ];
  const FURNI = Object.fromEntries(FURN.map(f => [f.id, f]));
  function furnSVG(f, cls) { return `<svg viewBox="0 0 ${f.w} ${f.h}" width="${f.w}" height="${f.h}" class="${cls || ''}" overflow="visible">${f.svg}</svg>`; }

  /* ---------- shared state helpers ---------- */
  const S = {
    me: ctx => ctx.store.get('me', null),
    coins: ctx => ctx.store.get('coins', 150),
    addCoins(ctx, n) { const c = Math.max(0, S.coins(ctx) + n); ctx.store.set('coins', c); return c; },
    owned: ctx => ctx.store.get('owned', []),
    worn: ctx => ctx.store.get('worn', {}),
    igloo: ctx => ctx.store.get('igloo', [{ f: 'rug', x: 400, y: 205 }, { f: 'beanbag', x: 300, y: 185 }]),
    secrets: ctx => ctx.store.get('secrets', [])
  };
  const coinSVG = '<svg class="sb-coinico" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#ffcc1a" stroke="#c48a00" stroke-width="1.5"/><circle cx="10" cy="10" r="6" fill="none" stroke="#ffe680" stroke-width="1.2"/><path d="M10 5.5 l1.2 2.6 2.8.3 -2.1 1.9 .6 2.8 -2.5-1.4 -2.5 1.4 .6-2.8 -2.1-1.9 2.8-.3Z" fill="#fff6b0"/></svg>';
  /* clip-art icons (flat fills, thick black outlines) for nav, HUD and headings */
  const ICONS = {
    chat: '<path d="M2 3h20v13H11l-6 5v-5H2z" fill="#fff" stroke="#000" stroke-width="2" stroke-linejoin="round"/><path d="M6 7h12M6 11h8" stroke="#0033cc" stroke-width="2"/>',
    smile: '<circle cx="12" cy="12" r="10" fill="#ffcc00" stroke="#000" stroke-width="2"/><rect x="7.5" y="7" width="3" height="4" fill="#000"/><rect x="13.5" y="7" width="3" height="4" fill="#000"/><path d="M6.5 14 Q12 20 17.5 14" stroke="#000" stroke-width="2" fill="none"/>',
    note: '<path d="M9 18V5l12-3v13" stroke="#000" stroke-width="2.5" fill="none"/><ellipse cx="6" cy="18" rx="4" ry="3" fill="#ff00cc" stroke="#000" stroke-width="2"/><ellipse cx="18" cy="15" rx="4" ry="3" fill="#ff00cc" stroke="#000" stroke-width="2"/>',
    ball: '<circle cx="12" cy="12" r="9.5" fill="#fff" stroke="#000" stroke-width="2"/><path d="M5 15 Q12 20 19 13 Q18 19 12 21 Q6 20 5 15Z" fill="#99ccff"/><rect x="7" y="6" width="4" height="3" fill="#ccecff"/>',
    map: '<path d="M2 5l6-2 8 3 6-2v15l-6 2-8-3-6 2z" fill="#ffe08a" stroke="#000" stroke-width="2" stroke-linejoin="round"/><path d="M8 3v15M16 6v15" stroke="#c48a00" stroke-width="1.5"/><path d="M10 9l4 4M14 9l-4 4" stroke="#cc0000" stroke-width="2.5"/>',
    bag: '<path d="M8 6V4h8v2" stroke="#000" stroke-width="2" fill="none"/><rect x="4" y="6" width="16" height="16" fill="#cc0000" stroke="#000" stroke-width="2"/><rect x="7" y="13" width="10" height="6" fill="#ff6666" stroke="#000" stroke-width="1.5"/><rect x="7" y="8" width="3" height="2" fill="#ff9999"/>',
    igloo: '<path d="M1 21 Q1 5 12 5 Q23 5 23 21z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M3 15h18M5 10h14M9 5v5M15 5v5M7 10v5M12 10v5M17 10v5" stroke="#66aaee" stroke-width="1.3"/><path d="M8 21v-5 Q12 12 16 16v5z" fill="#003399" stroke="#000" stroke-width="1.5"/>',
    news: '<rect x="2" y="3" width="20" height="18" fill="#fff" stroke="#000" stroke-width="2"/><rect x="5" y="6" width="14" height="3" fill="#000"/><rect x="5" y="11" width="6" height="6" fill="#99ccff" stroke="#000"/><path d="M13 12h6M13 15h6M5 19h14" stroke="#666" stroke-width="1.5"/>',
    hammer: '<path d="M13 9 L4 20" stroke="#8a4a1a" stroke-width="4" stroke-linecap="square"/><path d="M13 9 L4 20" stroke="#000" stroke-width="1" fill="none"/><path d="M9 3h10l3 4-3 2-2-2h-3l-2 3-4-3z" fill="#99a3b3" stroke="#000" stroke-width="2" stroke-linejoin="round"/>',
    book: '<path d="M3 4h7q2 0 2 2v15q0-2-2-2H3z" fill="#0066ff" stroke="#000" stroke-width="2" stroke-linejoin="round"/><path d="M21 4h-7q-2 0-2 2v15q0-2 2-2h7z" fill="#3399ff" stroke="#000" stroke-width="2" stroke-linejoin="round"/><path d="M5 8h4M15 8h4" stroke="#fff" stroke-width="1.5"/>',
    sled: '<path d="M2 18h17q3 0 3-3" stroke="#000" stroke-width="2.5" fill="none"/><rect x="3" y="9" width="16" height="6" fill="#cc0000" stroke="#000" stroke-width="2"/><path d="M6 15v3M16 15v3" stroke="#000" stroke-width="2"/><rect x="5" y="10" width="5" height="2" fill="#ff8080"/>',
    fish: '<path d="M2 12 Q9 3 17 12 Q9 21 2 12Z" fill="#ff9900" stroke="#000" stroke-width="2"/><path d="M16 12 L22 6 V18Z" fill="#ff9900" stroke="#000" stroke-width="2" stroke-linejoin="round"/><circle cx="7" cy="11" r="1.6" fill="#000"/>',
    mug: '<path d="M4 6h13v13H4z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M17 9h3v6h-3" stroke="#000" stroke-width="2" fill="none"/><rect x="5" y="7" width="11" height="3" fill="#7a3d12"/><path d="M8 4 Q7 2 9 1M12 4 Q11 2 13 1" stroke="#999" stroke-width="1.5" fill="none"/><path d="M4 14h13" stroke="#cc0000" stroke-width="2"/>',
    flake: '<g stroke="#000" stroke-width="4.5" stroke-linecap="square"><path d="M12 1v22M2.5 6.5l19 11M2.5 17.5l19-11"/></g><g stroke="#fff" stroke-width="2"><path d="M12 2v20M3.4 7l17.2 10M3.4 17l17.2-10"/></g><rect x="10" y="10" width="4" height="4" fill="#33ccff" stroke="#000"/>',
    star: '<path d="M12 1l3.2 7 7.6.8-5.7 5.2 1.6 7.5L12 17.7 5.3 21.5l1.6-7.5L1.2 8.8l7.6-.8z" fill="#ffcc00" stroke="#000" stroke-width="2" stroke-linejoin="round"/>',
    secret: '<circle cx="10" cy="10" r="7" fill="#ccffff" stroke="#000" stroke-width="2.5"/><path d="M15 15 L22 22" stroke="#000" stroke-width="4"/><text x="10" y="14" text-anchor="middle" font-family="Arial Black, Arial" font-weight="900" font-size="11" fill="#cc0000">?</text>',
    trash: '<rect x="5" y="7" width="14" height="15" fill="#c0c8d4" stroke="#000" stroke-width="2"/><rect x="3" y="4" width="18" height="3" fill="#99a3b3" stroke="#000" stroke-width="2"/><rect x="9" y="1" width="6" height="3" fill="#99a3b3" stroke="#000" stroke-width="1.5"/><path d="M9 10v9M12 10v9M15 10v9" stroke="#556" stroke-width="1.5"/>',
    heart: '<path d="M12 21 L3 12 Q0 8 3 5 Q7 2 12 7 Q17 2 21 5 Q24 8 21 12Z" fill="#ff0033" stroke="#000" stroke-width="2" stroke-linejoin="round"/><rect x="5" y="7" width="3" height="3" fill="#ff99aa"/>'
  };
  const ic = (n, s = 18) => `<svg class="sb-ic" viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true">${ICONS[n]}</svg>`;

  function signSVG(x, y, text, dir, o = {}) {
    // a wooden signpost with an arrow-shaped plank. dir: 1 right, -1 left, 0 plain
    const w = o.w || Math.max(70, text.length * 8.4 + 22), h = 22, x0 = x - w / 2, y0 = y - (o.tall || 46);
    const plank = dir > 0 ? `M${x0} ${y0} L${x0 + w - 10} ${y0} L${x0 + w} ${y0 + h / 2} L${x0 + w - 10} ${y0 + h} L${x0} ${y0 + h}Z`
      : dir < 0 ? `M${x0 + 10} ${y0} L${x0 + w} ${y0} L${x0 + w} ${y0 + h} L${x0 + 10} ${y0 + h} L${x0} ${y0 + h / 2}Z`
        : `M${x0} ${y0} L${x0 + w} ${y0} L${x0 + w} ${y0 + h} L${x0} ${y0 + h}Z`;
    return `<g class="sb-sign"><rect x="${x - 3}" y="${y0 + 4}" width="6" height="${(o.tall || 46) - 2}" fill="#7a4a2a"/><ellipse cx="${x}" cy="${y}" rx="10" ry="3" fill="rgba(20,50,90,.15)"/>
      <path d="${plank}" fill="#b5773f" stroke="#6b3a1c" stroke-width="2"/><path d="M${x0 + 12} ${y0 + 6} L${x0 + w - 14} ${y0 + 6}" stroke="#d09a5c" stroke-width="1.5"/>
      <path d="M${x0 + 2} ${y0 - 1} Q${x} ${y0 - 7} ${x0 + w - 2} ${y0 - 1}Z" fill="#fff"/>
      <text x="${x + (dir * 4)}" y="${y0 + 16}" text-anchor="middle" font-family="Luckiest Guy, Arial Black, sans-serif" font-size="13" fill="#fff8e6" stroke="#5a2e10" stroke-width=".6">${text}</text></g>`;
  }
  function pine(x, y, s = 1) {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-14" width="8" height="14" fill="#6b4a2a"/><path d="M0 -92 L26 -40 L14 -40 L32 -12 L-32 -12 L-14 -40 L-26 -40Z" fill="#2f8f5a"/><path d="M0 -92 L14 -64 Q4 -60 -2 -66 Q-8 -58 -14 -64Z M-14 -40 Q-2 -34 8 -40 L14 -40 L22 -26 Q4 -20 -20 -28Z" fill="#fff"/></g>`;
  }

  /* ---------- rooms (800 x 296) ---------- */
  const SKY = (id, a = '#6cbcff', b = '#e3f5ff') => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const SNOWG = id => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6e8f7"/></linearGradient>`;
  const mountains = (y, c = '#c4dcf2') => `<path d="M0 ${y} L90 ${y - 70} L170 ${y - 10} L260 ${y - 80} L360 ${y - 5} L470 ${y - 65} L560 ${y - 10} L660 ${y - 85} L760 ${y - 20} L800 ${y - 40} L800 ${y + 40} L0 ${y + 40}Z" fill="${c}"/>
    <path d="M90 ${y - 70} L104 ${y - 52} L94 ${y - 56} L84 ${y - 50} L76 ${y - 58}Z M260 ${y - 80} L276 ${y - 60} L262 ${y - 64} L250 ${y - 58} L244 ${y - 64}Z M470 ${y - 65} L484 ${y - 48} L472 ${y - 52} L460 ${y - 46} L456 ${y - 52}Z M660 ${y - 85} L678 ${y - 62} L664 ${y - 67} L650 ${y - 60} L642 ${y - 66}Z" fill="#fff"/>`;
  const lamp = (x, y) => `<g><rect x="${x - 2}" y="${y - 62}" width="4" height="62" fill="#3a4a66"/><rect x="${x - 7}" y="${y - 72}" width="14" height="12" rx="2" fill="#ffe9a0" stroke="#3a4a66" stroke-width="2"/><path d="M${x - 9} ${y - 72} L${x} ${y - 79} L${x + 9} ${y - 72}Z" fill="#3a4a66"/><circle cx="${x}" cy="${y - 66}" r="14" fill="#fff3b0" opacity=".25"/><ellipse cx="${x}" cy="${y}" rx="8" ry="2.5" fill="rgba(20,50,90,.15)"/></g>`;
  const windowW = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="#ffd98a" stroke="#5a3418" stroke-width="3"/><path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#5a3418" stroke-width="2.5"/><path d="M${x - 3} ${y - 2} Q${x + w / 2} ${y - 9} ${x + w + 3} ${y - 2}Z" fill="#fff"/>`;

  const ROOMS = {
    town: {
      name: 'Town Square', outdoor: true, obs: [[470, 184, 34, 13], [305, 183, 26, 11], [268, 167, 12, 7], [540, 167, 12, 7], [52, 231, 14, 6], [748, 231, 14, 6], [150, 240, 14, 6]],  walk: { x0: 15, x1: 785, y0: 160, y1: 250 }, sc: [0.86, 1.06],
      bg: () => `<svg viewBox="0 0 800 296" preserveAspectRatio="none"><defs>${SKY('tS')}${SNOWG('tG')}</defs>
        <rect width="800" height="296" fill="url(#tS)"/>${mountains(118)}
        <path d="M0 140 Q400 118 800 140 L800 296 L0 296Z" fill="url(#tG)"/>
        <path d="M340 296 Q385 210 396 150 L404 150 Q420 210 470 296Z" fill="#cfe0f0" opacity=".7"/>
        ${pine(18, 150, .8)}${pine(785, 152, .85)}${pine(505, 140, .55)}${pine(290, 140, .5)}
        <g><rect x="60" y="60" width="190" height="92" fill="#a8693d" stroke="#5a3418" stroke-width="2"/>
          <path d="M60 78h190M60 96h190M60 114h190M60 132h190" stroke="#8a522a" stroke-width="1.5"/>
          <path d="M46 66 L155 18 L264 66Z" fill="#d94a3a" stroke="#8a1f14" stroke-width="2"/><path d="M46 66 L155 18 L264 66 L258 72 Q240 64 226 74 Q204 62 186 72 Q160 62 140 72 Q118 62 100 72 Q80 62 62 72Z" fill="#fff"/>
          ${windowW(78, 96, 40, 30)}${windowW(192, 96, 40, 30)}
          <rect x="133" y="98" width="44" height="54" rx="20" fill="#6b3a1c" stroke="#3a1e0c" stroke-width="2"/><circle cx="168" cy="128" r="2.5" fill="#ffd43b"/>
          <rect x="95" y="38" width="120" height="22" rx="4" fill="#5a3418"/><text x="155" y="55" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="15" fill="#ffe6b0">COCOA CAFÉ</text>
          <g transform="translate(155 86)"><path d="M-9 -6 L9 -6 L7 8 L-7 8Z" fill="#fff"/><path d="M9 -3 Q15 -2 13 4 Q11 7 8 5" fill="none" stroke="#fff" stroke-width="2"/><path class="sb-steam" d="M-3 -10 Q-6 -15 -2 -19 M3 -10 Q0 -15 4 -19" stroke="#fff" stroke-width="1.8" fill="none"/></g></g>
        <g><rect x="372" y="34" width="56" height="112" fill="#e3cfa6" stroke="#8a6a3a" stroke-width="2"/><path d="M364 38 L400 6 L436 38Z" fill="#2c6fb8" stroke="#1a4a80" stroke-width="2"/><path d="M364 38 L400 6 L436 38 L430 42 Q400 34 370 42Z" fill="#fff"/>
          <circle cx="400" cy="64" r="15" fill="#fff" stroke="#8a6a3a" stroke-width="3"/><path d="M400 64 L400 54 M400 64 L407 67" stroke="#333" stroke-width="2" stroke-linecap="round"/>
          <rect x="388" y="106" width="24" height="40" rx="10" fill="#8a6a3a"/></g>
        <g><rect x="545" y="62" width="180" height="90" fill="#8a5fd6" stroke="#4a2c8a" stroke-width="2"/>
          <path d="M535 66 L635 24 L735 66Z" fill="#2fc9a8" stroke="#178a72" stroke-width="2"/><path d="M535 66 L635 24 L735 66 L729 72 Q710 64 694 74 Q672 62 652 72 Q630 62 612 72 Q590 62 572 72 Q554 62 540 72Z" fill="#fff"/>
          <rect x="560" y="92" width="52" height="40" rx="3" fill="#bfe9ff" stroke="#4a2c8a" stroke-width="3"/>
          <g transform="translate(570 100) scale(.5)">${ITEM.tophat.svg}</g><g transform="translate(588 104) scale(.42)">${ITEM.crown.svg}</g>
          <rect x="613" y="98" width="44" height="54" rx="4" fill="#ff6fb5" stroke="#a11c6e" stroke-width="2"/><rect x="619" y="104" width="32" height="22" fill="#ffd6ec"/><circle cx="648" cy="130" r="2.5" fill="#ffd43b"/>
          ${windowW(668, 96, 44, 32)}
          <rect x="580" y="40" width="112" height="22" rx="4" fill="#4a2c8a"/><text x="636" y="57" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="15" fill="#fff">GIFT SHOP</text></g>
        ${lamp(268, 168)}${lamp(540, 168)}
        <g transform="translate(470 186)"><g class="sb-snowman"><ellipse cx="0" cy="2" rx="22" ry="5" fill="rgba(20,50,90,.15)"/><circle cx="0" cy="-14" r="18" fill="#fff" stroke="#c6d8ea"/><circle cx="0" cy="-42" r="13" fill="#fff" stroke="#c6d8ea"/><circle cx="-4" cy="-45" r="1.8"/><circle cx="4" cy="-45" r="1.8"/><path d="M0 -41 L12 -39 L0 -37Z" fill="#ff8a1f"/><path d="M-12 -32 Q0 -26 12 -32" stroke="#2f7fe0" stroke-width="4" fill="none"/><path d="M-16 -22 L-32 -32 M16 -22 L30 -36" stroke="#6b3a1c" stroke-width="2.5"/><rect x="-10" y="-66" width="20" height="13" fill="#26262e"/><rect x="-14" y="-55" width="28" height="4" fill="#26262e"/><circle cx="0" cy="-18" r="1.8"/><circle cx="0" cy="-10" r="1.8"/></g></g>
        <g transform="translate(305 186)"><ellipse cx="0" cy="2" rx="18" ry="4" fill="rgba(20,50,90,.15)"/><rect x="-14" y="-40" width="28" height="40" rx="3" fill="#d93a3a" stroke="#7a1414" stroke-width="2"/><rect x="-10" y="-34" width="20" height="14" fill="#fffbe8"/><path d="M-7 -30h14M-7 -26h10" stroke="#333" stroke-width="1.5"/><text x="0" y="-8" text-anchor="middle" font-size="6.5" font-family="Verdana, Arial, sans-serif" font-weight="700" fill="#fff">TIMES</text><path d="M-16 -42 Q0 -48 16 -42Z" fill="#fff"/></g>
        ${signSVG(52, 236, 'Ice Pond', -1)}${signSVG(748, 236, 'Ski Hill', 1)}${signSVG(150, 246, 'My Igloo', 0)}
      </svg>`,
      hots: [
        { x: 130, y: 96, w: 50, h: 58, act: 'room:cafe', label: 'Cocoa Café', to: [155, 165] },
        { x: 610, y: 96, w: 50, h: 58, act: 'room:shop', label: 'Gift Shop', to: [635, 165] },
        { x: 8, y: 186, w: 92, h: 52, act: 'room:pond', label: 'Ice Pond', to: [52, 244] },
        { x: 700, y: 186, w: 92, h: 52, act: 'room:ski', label: 'Ski Hill', to: [748, 244] },
        { x: 110, y: 196, w: 80, h: 52, act: 'room:igloo', label: 'My Igloo', to: [150, 250] },
        { x: 285, y: 140, w: 42, h: 48, act: 'news', label: 'Snowball Times', to: [305, 200] },
        { x: 448, y: 116, w: 46, h: 72, act: 'snowman', label: 'Snowman', to: [500, 200], quiet: true }
      ],
      spawn: { cafe: [155, 172], shop: [635, 172], pond: [70, 232], ski: [730, 232], igloo: [170, 240], def: [400, 215] }
    },
    cafe: {
      name: 'Cocoa Café', obs: [[220, 224, 44, 15], [380, 202, 44, 15]],  walk: { x0: 30, x1: 780, y0: 172, y1: 250 }, sc: [0.9, 1.08],
      bg: () => `<svg viewBox="0 0 800 296" preserveAspectRatio="none"><defs>
          <pattern id="cF" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f3e4c8"/><rect width="20" height="20" fill="#e2c69c"/><rect x="20" y="20" width="20" height="20" fill="#e2c69c"/></pattern>
          <linearGradient id="cW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c58a55"/><stop offset="1" stop-color="#a8693d"/></linearGradient></defs>
        <rect width="800" height="160" fill="url(#cW)"/>
        ${Array.from({ length: 20 }, (_, i) => `<path d="M${i * 40 + 20} 0 V160" stroke="#8a522a" stroke-width="1.5" opacity=".5"/>`).join('')}
        <rect y="150" width="800" height="146" fill="url(#cF)"/><rect y="140" width="800" height="14" fill="#6b3a1c"/>
        <path d="M0 14 Q100 34 200 14 Q300 34 400 14 Q500 34 600 14 Q700 34 800 14" stroke="#2c3b6e" stroke-width="1.5" fill="none"/>
        ${[30, 80, 130, 180, 230, 280, 330, 380, 430, 480, 530, 580, 630, 680, 730, 780].map((x, i) => `<circle class="sb-bulb" style="animation-delay:${i * .17}s" cx="${x}" cy="${14 + 10 * Math.abs(Math.sin((x % 200) / 200 * Math.PI))}" r="4" fill="${['#ff5b6b', '#ffd43b', '#5fd0ff', '#7cff6b'][i % 4]}"/>`).join('')}
        <g><rect x="18" y="56" width="62" height="98" rx="4" fill="#6b3a1c" stroke="#3a1e0c" stroke-width="3"/><rect x="26" y="64" width="46" height="34" fill="#bfe9ff"/><circle cx="66" cy="108" r="3" fill="#ffd43b"/><text x="49" y="86" text-anchor="middle" font-size="9" font-family="Verdana, Arial, sans-serif" font-weight="700" fill="#2c3b6e">EXIT</text></g>
        ${[[130, 40], [250, 40]].map(([x, y]) => `<rect x="${x}" y="${y}" width="84" height="62" rx="4" fill="#bfe9ff" stroke="#5a3418" stroke-width="4"/><path d="M${x} ${y + 44} Q${x + 42} ${y + 30} ${x + 84} ${y + 44} L${x + 84} ${y + 62} L${x} ${y + 62}Z" fill="#fff"/><path d="M${x + 42} ${y} V${y + 62}" stroke="#5a3418" stroke-width="3"/>`).join('')}
        <g><rect x="380" y="34" width="128" height="80" rx="4" fill="#28362e" stroke="#8a522a" stroke-width="5"/><text x="444" y="52" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="14" fill="#fff">MENU</text>
          <text x="392" y="70" font-family="Comic Neue, Comic Sans MS" font-size="11" font-weight="700" fill="#ffe6b0">Hot Cocoa ...... 2</text><text x="392" y="85" font-family="Comic Neue, Comic Sans MS" font-size="11" font-weight="700" fill="#bfe9ff">Marshmallows .. 1</text><text x="392" y="100" font-family="Comic Neue, Comic Sans MS" font-size="11" font-weight="700" fill="#ffc6e0">Fish Cookie ... 1</text></g>
        <g><rect x="520" y="104" width="270" height="12" fill="#e8d2b0" stroke="#8a522a" stroke-width="2"/><rect x="526" y="116" width="258" height="44" fill="#8a522a"/><path d="M526 138 H784" stroke="#6b3a1c" stroke-width="2"/>
          <g transform="translate(730 104)"><rect x="-22" y="-52" width="44" height="52" rx="10" fill="#d9844a" stroke="#8a4a1c" stroke-width="2"/><rect x="-16" y="-46" width="10" height="40" rx="4" fill="#ffd0a0" opacity=".5"/><rect x="-4" y="-8" width="8" height="6" fill="#555"/><path class="sb-steam" d="M-6 -56 Q-10 -62 -5 -68 M6 -56 Q2 -62 7 -68" stroke="#fff" stroke-width="2" fill="none"/></g>
          <g transform="translate(560 98)"><path d="M-8 -10 L8 -10 L6 4 L-6 4Z" fill="#fff" stroke="#c6d8ea"/><path d="M8 -7 Q13 -6 12 -1 Q10 2 7 0" fill="none" stroke="#fff" stroke-width="2"/></g>
          <g transform="translate(600 98)"><path d="M-8 -10 L8 -10 L6 4 L-6 4Z" fill="#ff6fb5"/><circle cx="-3" cy="-12" r="3" fill="#fff"/><circle cx="3" cy="-13" r="3" fill="#fff"/></g></g>
        <g><rect x="604" y="58" width="96" height="36" rx="5" fill="#ffd43b" stroke="#b37f00" stroke-width="2" transform="rotate(-4 652 76)"/><text x="652" y="73" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="12" fill="#7a2e00" transform="rotate(-4 652 76)">HELP WANTED!</text><text x="652" y="88" text-anchor="middle" font-family="Verdana, Arial, sans-serif" font-weight="700" font-size="10" fill="#7a2e00" transform="rotate(-4 652 76)">Play Cocoa Rush</text></g>
        ${[[220, 222], [380, 200]].map(([x, y]) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="6" rx="34" ry="7" fill="rgba(60,30,10,.18)"/><rect x="-3" y="-24" width="6" height="30" fill="#6b3a1c"/><ellipse cx="0" cy="-26" rx="34" ry="10" fill="#c58a55" stroke="#6b3a1c" stroke-width="2"/><path d="M-6 -36 L6 -36 L5 -28 L-5 -28Z" fill="#fff"/><path class="sb-steam" d="M-2 -38 Q-5 -42 -1 -46" stroke="#fff" stroke-width="1.5" fill="none"/></g>`).join('')}
      </svg>`,
      hots: [
        { x: 14, y: 52, w: 72, h: 108, act: 'room:town', label: 'Town Square', to: [60, 185] },
        { x: 596, y: 40, w: 112, h: 64, act: 'game:cocoa', label: 'Play Cocoa Rush!', to: [650, 180], game: true }
      ],
      spawn: { def: [70, 190] }
    },
    ski: {
      name: 'Ski Hill', outdoor: true, obs: [[372, 188, 66, 12], [30, 194, 26, 9], [560, 188, 22, 8], [110, 238, 14, 6]],  walk: { x0: 20, x1: 780, y0: 178, y1: 250 }, sc: [0.88, 1.05],
      bg: () => `<svg viewBox="0 0 800 296" preserveAspectRatio="none"><defs>${SKY('sS', '#4fa8f5', '#d9f1ff')}${SNOWG('sG')}</defs>
        <rect width="800" height="296" fill="url(#sS)"/>
        <path d="M-10 170 L300 40 Q340 18 380 30 L560 6 L800 120 L800 200 L-10 200Z" fill="#eaf4ff" stroke="#bcd6ee" stroke-width="2"/>
        <path d="M380 30 L440 60 L420 64 L470 90 M560 6 L600 40 L580 44 L640 80" stroke="#c4dcf2" stroke-width="3" fill="none"/>
        <path d="M120 150 Q240 110 330 60 M180 160 Q300 120 400 50" stroke="#d3e5f6" stroke-width="2" fill="none" stroke-dasharray="6 6"/>
        ${pine(470, 110, .4)}${pine(500, 122, .45)}${pine(250, 100, .4)}${pine(220, 116, .45)}${pine(680, 112, .5)}
        <path d="M150 200 L640 36" stroke="#444" stroke-width="2"/>
        ${[0, 1, 2, 3].map(i => `<g><path d="M0 0 V14 M-9 14 H9 V22 H-9Z" stroke="#334" stroke-width="2" fill="#e8384f"/><animateMotion dur="16s" begin="${-i * 4}s" repeatCount="indefinite" path="M150 200 L640 36"/></g>`).join('')}
        <rect x="140" y="170" width="10" height="40" fill="#556"/><rect x="636" y="30" width="8" height="30" fill="#556"/>
        <path d="M0 176 Q400 160 800 180 L800 296 L0 296Z" fill="url(#sG)"/>
        <g><rect x="612" y="110" width="160" height="70" fill="#a8693d" stroke="#5a3418" stroke-width="2"/><path d="M600 116 L692 72 L784 116Z" fill="#2c3b6e"/><path d="M600 116 L692 72 L784 116 L778 122 Q740 112 700 124 Q660 112 606 122Z" fill="#fff"/>
          ${windowW(626, 132, 34, 26)}${windowW(728, 132, 34, 26)}<rect x="676" y="134" width="34" height="46" rx="14" fill="#6b3a1c"/>
          <rect x="684" y="46" width="16" height="30" fill="#8a522a"/><path d="M678 48 L692 34 L706 48Z" fill="#d94a3a"/>
          <g class="sb-bell"><path d="M686 56 Q686 48 692 48 Q698 48 698 56 L700 64 L684 64Z" fill="#ffcc1a" stroke="#c48a00"/><circle cx="692" cy="66" r="2" fill="#c48a00"/></g>
          <text x="692" y="104" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="12" fill="#2c3b6e">SKI LODGE</text></g>
        <g transform="translate(372 190)"><ellipse cx="0" cy="2" rx="60" ry="7" fill="rgba(20,50,90,.15)"/><rect x="-52" y="-62" width="7" height="64" fill="#e8384f"/><rect x="45" y="-62" width="7" height="64" fill="#e8384f"/>
          <rect x="-58" y="-72" width="116" height="26" rx="4" fill="#ffd43b" stroke="#b37f00" stroke-width="2"/><text x="0" y="-53" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="16" fill="#c0262f">SLED DASH</text>
          <path d="M-58 -46 l8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8 8 8 8-8" stroke="#2f7fe0" stroke-width="3" fill="none"/>
          <g transform="translate(-26 -6)"><path d="M-18 0 L18 0 Q24 0 24 -6" stroke="#8a522a" stroke-width="3" fill="none"/><rect x="-16" y="-10" width="32" height="8" rx="3" fill="#2f7fe0"/></g>
          <g transform="translate(22 -6)"><path d="M-18 0 L18 0 Q24 0 24 -6" stroke="#8a522a" stroke-width="3" fill="none"/><rect x="-16" y="-10" width="32" height="8" rx="3" fill="#57c43a"/></g></g>
        ${pine(30, 196, .7)}${pine(560, 190, .55)}
        ${signSVG(110, 244, 'Town', -1)}
      </svg>`,
      hots: [
        { x: 60, y: 194, w: 100, h: 52, act: 'room:town', label: 'Town Square', to: [110, 246] },
        { x: 310, y: 98, w: 124, h: 94, act: 'game:sled', label: 'Play Sled Dash!', to: [372, 214], game: true }
      ],
      targets: [{ x: 682, y: 42, w: 22, h: 26, id: 'bell' }],
      spawn: { def: [140, 232] }
    },
    pond: {
      name: 'Ice Pond', outdoor: true, obs: [[700, 198, 34, 13], [660, 191, 14, 7], [731, 195, 9, 5], [745, 240, 14, 6], [150, 156, 22, 9], [760, 156, 22, 9]],  walk: { x0: 20, x1: 780, y0: 160, y1: 250 }, sc: [0.86, 1.05],
      ice: { cx: 340, cy: 212, rx: 245, ry: 50 },
      bg: () => `<svg viewBox="0 0 800 296" preserveAspectRatio="none"><defs>${SKY('pS', '#7cc4ff', '#f0faff')}${SNOWG('pG')}
          <radialGradient id="pI" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e6fbff"/><stop offset=".6" stop-color="#9fdcf7"/><stop offset="1" stop-color="#6cbfe8"/></radialGradient></defs>
        <rect width="800" height="296" fill="url(#pS)"/>${mountains(110, '#cfe3f5')}
        <path d="M0 132 Q400 112 800 132 L800 296 L0 296Z" fill="url(#pG)"/>
        ${[40, 90, 150, 520, 760].map((x, i) => pine(x, 150 + (i % 2) * 6, .55 + (i % 3) * .08)).join('')}
        <ellipse cx="340" cy="212" rx="250" ry="54" fill="#bcd6ee"/><ellipse cx="340" cy="210" rx="245" ry="50" fill="url(#pI)"/>
        <path d="M150 205 Q220 185 300 200 Q360 212 420 195 M200 228 Q280 240 360 226 Q440 214 500 232 M250 190 Q290 182 330 188" stroke="#fff" stroke-width="2" fill="none" opacity=".8"/>
        <path d="M120 196 l40 -6 M480 222 l50 -8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>
        <g><rect x="600" y="104" width="120" height="66" fill="#8aa6c4" stroke="#4a6688" stroke-width="2"/><path d="M590 110 L660 76 L730 110Z" fill="#4a6688"/><path d="M590 110 L660 76 L730 110 L724 116 Q690 106 660 118 Q630 106 596 116Z" fill="#fff"/>
          <rect x="644" y="128" width="32" height="42" rx="3" fill="#2c3b6e"/>${windowW(608, 124, 26, 20)}${windowW(686, 124, 26, 20)}
          <rect x="612" y="86" width="96" height="18" rx="4" fill="#2c3b6e"/><text x="660" y="99" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="11" fill="#fff">ICE FISHING</text></g>
        <g transform="translate(700 198)"><ellipse cx="0" cy="0" rx="26" ry="9" fill="#bcd6ee"/><ellipse cx="0" cy="0" rx="20" ry="6" fill="#1d4f7a"/><ellipse cx="-4" cy="-1" rx="8" ry="2" fill="#3f7fb0"/>
          <path d="M-36 -48 Q-6 -60 8 -50" stroke="#8a522a" stroke-width="3" fill="none"/><path d="M8 -50 L6 0" stroke="#fff" stroke-width="1"/>
          <g transform="translate(-40 -6)"><path d="M-10 -14 L10 -14 L8 6 L-8 6Z" fill="#9aa6b8" stroke="#556"/><path d="M-10 -14 Q0 -24 10 -14" fill="none" stroke="#556" stroke-width="1.5"/><path d="M-5 -16 Q0 -22 5 -16 L3 -14Z" fill="#ff8a1f"/></g>
          <g transform="translate(30 -8)"><rect x="-14" y="-30" width="30" height="20" rx="3" fill="#ffd43b" stroke="#b37f00" stroke-width="2"/><text x="1" y="-17" text-anchor="middle" font-family="Luckiest Guy" font-size="9" fill="#c0262f">FISH!</text><rect x="-1" y="-10" width="4" height="16" fill="#7a4a2a"/></g></g>
        ${signSVG(745, 246, 'Town', 1)}
      </svg>`,
      hots: [
        { x: 695, y: 196, w: 100, h: 52, act: 'room:town', label: 'Town Square', to: [745, 248] },
        { x: 640, y: 148, w: 104, h: 64, act: 'game:fish', label: 'Play Ice Fishing!', to: [660, 222], game: true }
      ],
      spawn: { def: [680, 238] }
    },
    shop: {
      name: 'Gift Shop', obs: [[300, 183, 38, 12], [470, 192, 34, 11]],  walk: { x0: 30, x1: 780, y0: 176, y1: 250 }, sc: [0.9, 1.08],
      bg: () => `<svg viewBox="0 0 800 296" preserveAspectRatio="none"><defs>
          <pattern id="gW" width="36" height="160" patternUnits="userSpaceOnUse"><rect width="36" height="160" fill="#ffd6ec"/><rect width="18" height="160" fill="#ffc2e2"/></pattern>
          <pattern id="gF" width="60" height="30" patternUnits="userSpaceOnUse"><rect width="60" height="30" fill="#c9a6f0"/><path d="M0 30 L60 0" stroke="#b58ce8" stroke-width="2"/></pattern></defs>
        <rect width="800" height="160" fill="url(#gW)"/><rect y="154" width="800" height="142" fill="url(#gF)"/><rect y="146" width="800" height="12" fill="#8a4fe0"/>
        <g><rect x="18" y="56" width="62" height="98" rx="4" fill="#4a2c8a" stroke="#2a1660" stroke-width="3"/><rect x="26" y="64" width="46" height="34" fill="#bfe9ff"/><circle cx="66" cy="108" r="3" fill="#ffd43b"/><text x="49" y="86" text-anchor="middle" font-size="9" font-family="Verdana, Arial, sans-serif" font-weight="700" fill="#2c3b6e">EXIT</text></g>
        <path d="M150 10 L650 10 L630 40 L650 70 L150 70 L170 40Z" fill="#2fc9a8" stroke="#178a72" stroke-width="3"/>
        <text x="400" y="38" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="22" fill="#fff" stroke="#178a72" stroke-width="1">NEW! WINTER COLLECTION</text><text x="400" y="60" text-anchor="middle" font-family="Verdana, Arial, sans-serif" font-weight="700" font-size="12" fill="#0f5a4a">Check out the catalog for the latest looks!</text>
        ${[0, 1].map(r => `<rect x="110" y="${90 + r * 34}" width="210" height="8" fill="#8a522a"/>`).join('')}
        ${['beanie', 'party', 'chef', 'viking', 'pirate'].map((h, i) => `<g transform="translate(${118 + i * 40} ${66}) scale(.55)">${ITEM[h].svg}</g>`).join('')}
        ${['shades', 'hearts', 'stars', '3d', 'nerd'].map((h, i) => `<g transform="translate(${114 + i * 40} ${92}) scale(.6)">${ITEM[h].svg}</g>`).join('')}
        <g transform="translate(300 182) scale(1.1)"><ellipse cx="0" cy="2" rx="30" ry="6" fill="rgba(60,20,90,.2)"/><rect x="-26" y="-6" width="52" height="8" rx="3" fill="#ffd43b" stroke="#b37f00"/><g transform="translate(-32 -88)">${waddlerSVG('#e8eef7', { hat: 'crown', neck: 'medal', face: 'shades' }, { noShadow: true }).replace(/<svg[^>]*>|<\/svg>/g, '')}</g></g>
        <g><rect x="580" y="110" width="200" height="12" fill="#ffe680" stroke="#b37f00" stroke-width="2"/><rect x="586" y="122" width="188" height="44" fill="#ff6fb5" stroke="#a11c6e" stroke-width="2"/><path d="M586 144 H774" stroke="#ffd6ec" stroke-width="3"/>
          <rect x="700" y="84" width="54" height="28" rx="4" fill="#5a6a80" stroke="#2c3b4e" stroke-width="2"/><rect x="708" y="90" width="38" height="8" fill="#a8ff8c"/><text x="727" y="97" text-anchor="middle" font-family="VT323, monospace" font-size="9" fill="#1a4a1a">THANK U</text></g>
        <g transform="translate(470 192)"><ellipse cx="0" cy="2" rx="30" ry="6" fill="rgba(60,20,90,.2)"/><rect x="-6" y="-46" width="12" height="48" fill="#8a522a"/><path d="M-34 -48 L34 -48 L28 -64 L-28 -64Z" fill="#a8693d" stroke="#5a3418" stroke-width="2"/>
          <path d="M-26 -64 L0 -60 L0 -94 L-26 -96Z" fill="#fff" stroke="#c6d8ea"/><path d="M26 -64 L0 -60 L0 -94 L26 -96Z" fill="#fff8e0" stroke="#c6d8ea"/><text x="-13" y="-78" text-anchor="middle" font-family="Luckiest Guy" font-size="8" fill="#e8384f">STYLE</text><g transform="translate(4 -94) scale(.34)">${ITEM.propeller.svg}</g></g>
      </svg>`,
      hots: [
        { x: 14, y: 52, w: 72, h: 108, act: 'room:town', label: 'Town Square', to: [60, 190] },
        { x: 430, y: 92, w: 80, h: 104, act: 'catalog', label: 'Open Catalog!', to: [470, 212], game: true }
      ],
      spawn: { def: [70, 200] }
    },
    igloo: {
      name: 'My Igloo', walk: { x0: 120, x1: 740, y0: 150, y1: 250 }, sc: [0.88, 1.08],
      bg: () => `<svg viewBox="0 0 800 296" preserveAspectRatio="none"><defs>
          <radialGradient id="iW" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#eaf6ff"/><stop offset="1" stop-color="#a9cfec"/></radialGradient>
          <radialGradient id="iF" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#f4faff"/><stop offset="1" stop-color="#cfe3f3"/></radialGradient></defs>
        <rect width="800" height="296" fill="#7fa8cc"/>
        <path d="M0 160 Q0 -20 400 -20 Q800 -20 800 160Z" fill="url(#iW)"/>
        ${[30, 66, 100, 132].map((y, r) => `<path d="M${40 + r * 12} ${y + 36} Q400 ${y - 60 + r * 4} ${760 - r * 12} ${y + 36}" stroke="#c4def2" stroke-width="2" fill="none"/>`).join('')}
        ${Array.from({ length: 16 }, (_, i) => `<path d="M${50 + i * 46} ${130 - Math.sin(i / 15 * Math.PI) * 90} l0 34" stroke="#c4def2" stroke-width="2"/>`).join('')}
        <path d="M0 150 L800 150 L800 296 L0 296Z" fill="url(#iF)"/><path d="M0 150 H800" stroke="#a9cfec" stroke-width="3"/>
        <g><path d="M16 162 L16 98 Q16 60 56 60 Q96 60 96 98 L96 162Z" fill="#2c4f7a" stroke="#a9cfec" stroke-width="4"/><path d="M28 162 L28 100 Q28 72 56 72 Q84 72 84 100 L84 162Z" fill="#1a3456"/><text x="56" y="120" text-anchor="middle" font-size="10" font-family="Verdana, Arial, sans-serif" font-weight="700" fill="#bfe9ff">EXIT</text></g>
        ${[[260, 40], [540, 40]].map(([x, y]) => `<g><path d="M${x} 0 V${y}" stroke="#8a9ab0" stroke-width="1.5"/><rect x="${x - 8}" y="${y}" width="16" height="20" rx="4" fill="#ffd98a" stroke="#8a6a3a" stroke-width="2"/><circle cx="${x}" cy="${y + 10}" r="18" fill="#fff3b0" opacity=".25"/></g>`).join('')}
        <text x="400" y="58" text-anchor="middle" font-family="Luckiest Guy, Arial Black" font-size="20" fill="#7fa8cc" opacity=".7">HOME SWEET IGLOO</text>
      </svg>`,
      hots: [{ x: 12, y: 58, w: 88, h: 108, act: 'room:town', label: 'Town Square', to: [130, 175] }],
      spawn: { def: [150, 190] }
    }
  };
  const ROOM_ORDER = ['town', 'cafe', 'shop', 'ski', 'pond', 'igloo'];

  const NPCS = [
    { name: 'Sir Flapsalot', color: '#e23b4a', worn: { hat: 'tophat', face: 'monocle' } },
    { name: 'CocoaKween', color: '#ff6fb5', worn: { hat: 'crown', neck: 'lei' } },
    { name: 'Brrrian', color: '#2fc9a8', worn: { hat: 'beanie', neck: 'greenscarf' } },
    { name: 'xXIcyNinjaXx', color: '#2c3b6e', worn: { face: 'shades', neck: 'redscarf' } },
    { name: 'FishSticks99', color: '#f7c21b', worn: { hat: 'propeller' } },
    { name: 'Penny Puddle', color: '#8a4fe0', worn: { hat: 'earmuffs', face: 'hearts' } },
    { name: 'Capt. Frostbite', color: '#8a5a3b', worn: { hat: 'pirate', neck: 'bowtie' } },
    { name: 'Lil Blizzard', color: '#57c43a', worn: { hat: 'party', face: 'stars' } },
    { name: 'Gus Gusterson', color: '#ff8a1f', worn: { hat: 'viking', face: 'nerd' } },
    { name: 'Waddlesworth', color: '#2f7fe0', worn: { hat: 'chef', face: '3d' } }
  ];
  const LINES = {
    any: ['hiii!!', 'anyone wanna be friends??', 'lol', 'waddle waddle', 'brb my mom needs the computer', 'i love this place', 'who wants to sled race?', 'nice hat!!', 'ROFL', 'o_O', 'does anyone know the secret??', 'snowball fight!!!', 'im so cold lol', 'my igloo is SO cool', ':)', 'how do u get coins?', 'follow me!!'],
    town: ['the snowman looks lonely...', 'did u read the Snowball Times?', 'meet me at the café!'],
    cafe: ['this cocoa is the BEST', 'extra marshmallows pls', 'i work here now lol', 'mmm fish cookies'],
    ski: ['SLED RACE!!', 'i got 1st place lol', 'the lodge has a bell up top...', 'wheeee'],
    pond: ['i caught a GOLDEN fish once', 'wheee im skating', 'watch out for crabs!', 'try dancing on the ice!'],
    shop: ['do u like my hat?', 'i want the crown SO bad', 'saving up for a viking helmet', 'how do i look?'],
    igloo: ['nice igloo!!', 'can i live here?', 'ur igloo is so cozy', 'where did u get that couch?']
  };
  const PHRASES = ['Hi!', 'Hello everybody!', 'Wanna be friends?', "Let's go sledding!", "Let's go ice fishing!", 'Meet me at the Café!', 'Snowball fight!', 'Cool outfit!', 'Come see my igloo!', 'LOL', 'Waddle on!', 'Bye!'];
  const EMOTES = ['😀', '😂', '😍', '😎', '😢', '😡', '😮', '❄️', '🍕', '☕', '🐟', '⭐', '❤️', '👍', '💤', '🎉'];
  const REPLIES = {
    'Hi!': ['hi!!', 'heyyy', 'hello :)', 'sup'], 'Hello everybody!': ['hi!!', 'hey!', 'hello!!'],
    'Wanna be friends?': ['sure!!', 'YES', 'ok!! :)', 'BFFs!!'], "Let's go sledding!": ['race u there!', 'yay sledding!!', 'im the fastest'],
    "Let's go ice fishing!": ['ok!', 'i love fishing', 'watch out for crabs lol'], 'Meet me at the Café!': ['k omw', 'cocoa time!!'],
    'Snowball fight!': ['bring it!!', 'ur goin down', '❄️❄️❄️'], 'Cool outfit!': ['thx!!', 'u too!', 'i know right'],
    'Come see my igloo!': ['ooh ok!', 'is it cool?'], 'LOL': ['lol', 'haha', 'ROFL'], 'Waddle on!': ['waddle on!!', 'waddle waddle'], 'Bye!': ['bye!!', 'cya', 'ttyl']
  };

  /* ================= THE WORLD (/play) ================= */
  function playPage(page, ctx) {
    const me = S.me(ctx);
    if (!me) {
      page.innerHTML = `<div class="sb-need">${siteHead('play')}<div class="sb-need-box">${waddlerSVG('#2f7fe0', { hat: 'beanie' })}<h2>Whoa there, little Waddler!</h2><p>You need to hatch a Waddler before you can waddle around the island.</p><button class="sb-btn big yellow" data-go="/">Make your Waddler</button></div>${siteFoot()}</div>`;
      wireNav(page, ctx);
      return;
    }
    ctx.setTitle('Snowball Island - ' + (me.server || 'Blizzard') + ' server');
    const sfx = ctx.sfx;
    page.innerHTML = `<div class="sb-playpg"><div class="sb-frame sb-wframe"><div class="sb-wscale">
      <div class="sb-world">
        <div class="sb-scene"><div class="sb-bgw"></div><div class="sb-hots"></div><div class="sb-ents"></div><div class="sb-fx"></div></div>
        <canvas class="sb-snow" width="${WW}" height="${WH}"></canvas>
        <div class="sb-hudtop">
          <div class="sb-roomsign"><span></span></div>
          <div class="sb-topr"><span class="sb-server"><i></i>${esc(me.server || 'Blizzard')}</span><div class="sb-coins">${coinSVG}<b></b></div><button class="sb-logoff" data-go="/">Log Off</button></div>
        </div>
        <div class="sb-hud">
          <button class="sb-hb" data-h="chat" title="Say">${ic('chat', 24)}</button><button class="sb-hb" data-h="emote" title="Emote">${ic('smile', 24)}</button>
          <button class="sb-hb" data-h="dance" title="Dance">${ic('note', 24)}</button><button class="sb-hb" data-h="ball" title="Snowball">${ic('ball', 24)}</button>
          <div class="sb-chatbox" data-h="chat">Pick a phrase to chat...</div>
          <button class="sb-hb sb-igl" data-h="decor" title="Decorate">${ic('hammer', 24)}</button><button class="sb-hb sb-igl" data-h="furn" title="Furniture Catalog">${ic('book', 24)}</button>
          <button class="sb-hb" data-h="map" title="Map">${ic('map', 24)}</button><button class="sb-hb" data-h="me" title="My Waddler">${ic('bag', 24)}</button>
          <button class="sb-hb" data-h="home" title="My Igloo">${ic('igloo', 24)}</button><button class="sb-hb" data-h="news" title="Snowball Times">${ic('news', 24)}</button>
        </div>
        <div class="sb-tray hidden"><div class="sb-trayl"><b>${ic('hammer', 14)} Decorating!</b><small>Drag furniture to move it. Drag it onto this tray to put it away.</small></div><div class="sb-trayi"></div><button class="sb-btn green sb-done">Done ✔</button></div>
        <div class="sb-pop"></div>
        <div class="sb-reticle hidden"></div>
        <div class="sb-fade"></div>
      </div></div></div>${siteHead('play', true)}${siteFoot()}</div>`;
    wireNav(page, ctx);
    const world = page.querySelector('.sb-world'), ents = page.querySelector('.sb-ents'), fx = page.querySelector('.sb-fx');
    const bgw = page.querySelector('.sb-bgw'), hotsEl = page.querySelector('.sb-hots'), pop = page.querySelector('.sb-pop');
    const fade = page.querySelector('.sb-fade'), reticle = page.querySelector('.sb-reticle'), tray = page.querySelector('.sb-tray');
    const snowCv = page.querySelector('.sb-snow'), sg = snowCv.getContext('2d');
    const coinsEl = page.querySelector('.sb-coins b');
    const paintCoins = (bump) => { coinsEl.textContent = S.coins(ctx); if (bump) { coinsEl.parentNode.classList.remove('bump'); void coinsEl.offsetWidth; coinsEl.parentNode.classList.add('bump'); } };
    paintCoins();

    let room = null, roomId = null, actors = [], npcs = [], balls = [], furnEls = [], busy = false, decorating = false, snowMode = false;
    const depth = (y) => { const w = room.walk; const t = clamp((y - w.y0) / (w.y1 - w.y0), 0, 1); return room.sc[0] + (room.sc[1] - room.sc[0]) * t; };
    const onIce = (x, y) => { const i = room.ice; if (!i) return false; return ((x - i.cx) / i.rx) ** 2 + ((y - i.cy) / i.ry) ** 2 < 1; };

    /* ----- ground obstacles + simple path planning (actor feet are points on the floor) ----- */
    let obstacles = [];
    function roomObstacles() {
      const list = (room.obs || []).map(([x, y, rx, ry]) => ({ x, y, rx, ry }));
      if (roomId === 'igloo') for (const it of igloo()) {
        if (it.x == null) continue; const f = FURNI[it.f]; if (!f || f.flat) continue;
        const s = depth(it.y) * 0.95;
        list.push({ x: it.x, y: it.y - 5, rx: f.w * s / 2 + 12, ry: 13 });
      }
      obstacles = list;
    }
    const inObs = (x, y) => obstacles.some(o => ((x - o.x) / o.rx) ** 2 + ((y - o.y) / o.ry) ** 2 < 1);
    function segClear(x0, y0, x1, y1) {
      const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 5));
      for (let i = 1; i <= n; i++) { const t = i / n; if (inObs(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)) return false; }
      return true;
    }
    function freeSpot(x, y) { // nearest unblocked point inside the walk area
      const w = room.walk; x = clamp(x, w.x0, w.x1); y = clamp(y, w.y0, w.y1);
      if (!inObs(x, y)) return [x, y];
      for (let r = 6; r < 240; r += 6) for (let k = 0; k < 16; k++) {
        const a = k / 16 * Math.PI * 2, nx = clamp(x + Math.cos(a) * r, w.x0, w.x1), ny = clamp(y + Math.sin(a) * r * 0.5, w.y0, w.y1);
        if (!inObs(nx, ny)) return [nx, ny];
      }
      return [x, y];
    }
    function planPath(x0, y0, x1, y1, deep) {
      if (segClear(x0, y0, x1, y1)) return [[x1, y1]];
      const w = room.walk, cands = [], dist = (a, b, c, d) => Math.hypot(c - a, d - b);
      for (const o of obstacles) for (let k = 0; k < 12; k++) {
        const a = k / 12 * Math.PI * 2, cx = clamp(o.x + Math.cos(a) * (o.rx + 9), w.x0, w.x1), cy = clamp(o.y + Math.sin(a) * (o.ry + 7), w.y0, w.y1);
        if (!inObs(cx, cy)) cands.push([cx, cy]);
      }
      let best = null, bd = 1e9;
      for (const c of cands) if (segClear(x0, y0, c[0], c[1]) && segClear(c[0], c[1], x1, y1)) {
        const d = dist(x0, y0, c[0], c[1]) + dist(c[0], c[1], x1, y1); if (d < bd) { bd = d; best = [c, [x1, y1]]; }
      }
      if (best || !deep) return best;
      const reach = cands.filter(c => segClear(x0, y0, c[0], c[1])), back = cands.filter(c => segClear(c[0], c[1], x1, y1));
      for (const a of reach) for (const b of back) if (segClear(a[0], a[1], b[0], b[1])) {
        const d = dist(x0, y0, a[0], a[1]) + dist(a[0], a[1], b[0], b[1]) + dist(b[0], b[1], x1, y1); if (d < bd) { bd = d; best = [a, b, [x1, y1]]; }
      }
      return best;
    }
    function unstick(a) { if (inObs(a.x, a.y)) { [a.x, a.y] = freeSpot(a.x, a.y); a.tx = null; a.path = null; place(a); } }

    /* ----- actors ----- */
    function makeActor(o) {
      const a = o; const defs = { x: 400, y: 210, tx: null, ty: null, facing: 1, speed: 118, moving: false, timer: rnd(1, 4), bubble: null, bubbleT: 0 }; for (const k in defs) if (a[k] === undefined) a[k] = defs[k];
      a.el = document.createElement('div');
      a.el.className = 'sb-actor' + (a.isPlayer ? ' me' : '');
      a.el.innerHTML = `<div class="sb-ain"><div class="sb-wob"></div></div><div class="sb-tag">${esc(a.name)}</div>`;
      a.wob = a.el.querySelector('.sb-wob'); a.ain = a.el.querySelector('.sb-ain');
      a.redraw = () => { a.wob.innerHTML = waddlerSVG(a.color, a.worn); };
      a.redraw();
      ents.appendChild(a.el);
      actors.push(a);
      place(a);
      return a;
    }
    function place(a) {
      const s = depth(a.y) * BASE;
      a.s = s;
      a.el.style.transform = `translate(${a.x - 32}px, ${a.y - 85}px) scale(${s.toFixed(3)})`;
      a.el.style.zIndex = Math.round(a.y);
      a.ain.style.transform = `scaleX(${a.facing})`;
      if (a.bubble) { a.bubble.style.left = clamp(a.x, 78, WW - 78) + 'px'; a.bubble.style.top = (a.y - 84 * s) + 'px'; }
    }
    function removeActor(a) { a.el.remove(); if (a.bubble) a.bubble.remove(); actors = actors.filter(b => b !== a); npcs = npcs.filter(b => b !== a); }
    function walkTo(a, x, y, cb) {
      unstick(a);
      const [gx, gy] = freeSpot(x, y);
      let path = planPath(a.x, a.y, gx, gy, a.isPlayer);
      if (!path) {
        if (!a.isPlayer) return false;
        // no way around: walk as far as the straight line allows
        let lx = a.x, ly = a.y; const n = Math.ceil(Math.hypot(gx - a.x, gy - a.y) / 5);
        for (let i = 1; i <= n; i++) { const t = i / n, px = a.x + (gx - a.x) * t, py = a.y + (gy - a.y) * t; if (inObs(px, py)) break; lx = px; ly = py; }
        path = [[lx, ly]];
      }
      a.path = path; a.tx = path[0][0]; a.ty = path[0][1]; a.onArrive = cb || null;
      a.el.classList.remove('dance', 'spin'); a.dancing = false;
      return true;
    }
    function say(a, text, emote) {
      if (a.bubble) a.bubble.remove();
      const b = document.createElement('div');
      b.className = 'sb-bubble' + (emote ? ' emo' : '') + (a.isPlayer ? ' mine' : '');
      b.textContent = text;
      fx.appendChild(b);
      a.bubble = b; a.bubbleT = emote ? 2.6 : 3.6 + text.length * 0.03;
      place(a);
      if (!a.isPlayer && actors.includes(player)) { if (Math.hypot(a.x - player.x, a.y - player.y) < 400) sfx.tone(700 + Math.random() * 300, 0.05, { type: 'sine', vol: 0.05 }); }
    }
    function setDance(a, on) {
      a.dancing = on;
      a.el.classList.toggle('dance', on && !(room.ice && onIce(a.x, a.y)));
      a.el.classList.toggle('spin', on && !!room.ice && onIce(a.x, a.y));
    }

    const player = { isPlayer: true, name: me.name, color: me.color, worn: S.worn(ctx), speed: 140 };

    /* ----- rooms ----- */
    function buildRoom(id, from) {
      room = ROOMS[id]; roomId = id; ctx.store.set('room', id);
      bgw.innerHTML = room.bg();
      page.querySelector('.sb-roomsign span').textContent = room.name;
      hotsEl.innerHTML = room.hots.map((h, i) => `<div class="sb-hot${h.game ? ' game' : ''}${h.quiet ? ' quiet' : ''}" data-i="${i}" style="left:${h.x}px;top:${h.y}px;width:${h.w}px;height:${h.h}px">${h.game ? `<span class="sb-hotlbl">${h.label}</span>` : `<span class="sb-hottip">${h.label}</span>`}</div>`).join('');
      actors.slice().forEach(a => { if (!a.isPlayer) removeActor(a); });
      balls.forEach(b => b.el.remove()); balls = [];
      furnEls.forEach(f => f.el.remove()); furnEls = [];
      fx.querySelectorAll('.sb-splat,.sb-float').forEach(e => e.remove());
      if (id === 'igloo') buildFurniture(); else roomObstacles();
      if (!player.el) makeActor(player);
      const sp = room.spawn[from] || room.spawn.def;
      [player.x, player.y] = freeSpot(sp[0], sp[1]); player.tx = null; player.path = null; player.onArrive = null; player.moving = false;
      player.el.classList.remove('walking', 'dance', 'spin'); player.dancing = false;
      if (player.bubble) { player.bubble.remove(); player.bubble = null; }
      place(player);
      // NPCs
      const n = id === 'igloo' ? 2 : 3 + Math.floor(Math.random() * 3);
      NPCS.slice().sort(() => Math.random() - .5).slice(0, n).forEach(d => {
        const [nx, ny] = freeSpot(rnd(room.walk.x0 + 40, room.walk.x1 - 40), rnd(room.walk.y0, room.walk.y1));
        const a = makeActor({ name: d.name, color: d.color, worn: d.worn, x: nx, y: ny, facing: Math.random() < .5 ? 1 : -1, speed: rnd(70, 105) });
        npcs.push(a);
      });
      world.classList.toggle('in-igloo', id === 'igloo');
      world.classList.toggle('outdoor', !!room.outdoor);
      if (id === 'igloo') ctx.timeout(() => npcs[0] && say(npcs[0], pick(LINES.igloo)), 900);
    }
    function goRoom(id, from) {
      if (busy || id === roomId) return;
      busy = true; closePop(); if (decorating) setDecor(false);
      sfx.whoosh();
      fade.classList.add('on');
      ctx.timeout(() => { buildRoom(id, from || roomId); fade.classList.remove('on'); busy = false; }, 320);
    }

    /* ----- igloo furniture ----- */
    function igloo() { return S.igloo(ctx); }
    function saveIgloo(list) { ctx.store.set('igloo', list); }
    function buildFurniture() {
      furnEls.forEach(f => f.el.remove()); furnEls = [];
      igloo().forEach((it, idx) => {
        if (it.x == null) return;
        const f = FURNI[it.f]; if (!f) return;
        const el = document.createElement('div');
        el.className = 'sb-furn f-' + f.id;
        el.style.width = f.w + 'px'; el.style.height = f.h + 'px';
        el.innerHTML = furnSVG(f);
        el.dataset.idx = idx;
        ents.appendChild(el);
        const o = { el, it, f, idx };
        furnEls.push(o); placeFurn(o);
      });
      roomObstacles();
      actors.forEach(unstick);
      const placed = igloo().filter(i => i.x != null).length;
      if (placed >= 4) ctx.award('decor', '🛋️', 'Igloo Decorator');
    }
    function placeFurn(o) {
      const s = depth(o.it.y);
      o.el.style.transform = `translate(${o.it.x - o.f.w / 2}px, ${o.it.y - o.f.h}px) scale(${(s * 0.95).toFixed(3)})${o.it.flip ? ' scaleX(-1)' : ''}`;
      o.el.style.zIndex = o.f.flat ? 1 : Math.round(o.it.y);
    }
    function useFurniture(o) {
      const id = o.f.id;
      o.el.classList.remove('boing'); void o.el.offsetWidth; o.el.classList.add('boing');
      if (id === 'jukebox') {
        if (world.classList.contains('party')) return;
        world.classList.add('party');
        const stop = sfx.loop('C5 E5 G5 E5 A5 G5 E5 C5 D5 F5 A5 F5 G5:2 -', { tempo: 300, type: 'square', vol: 0.05 });
        actors.forEach(a => setDance(a, true));
        say(npcs[0] || player, pick(['DANCE PARTY!!', 'this song is my jam', '🎶🎶🎶']));
        ctx.timeout(() => { stop(); world.classList.remove('party'); actors.forEach(a => setDance(a, false)); }, 9000);
        ctx.cleanup(stop);
      } else if (id === 'tv') { o.el.classList.toggle('on'); sfx.tone(1200, 0.25, { type: 'sawtooth', vol: 0.04 }); say(player, o.el.classList.contains('on') ? '📺 Cartoons!' : 'click'); }
      else if (id === 'arcade') { sfx.play('C5 G5 C6', { tempo: 600 }); say(player, 'Game time!'); ctx.timeout(() => ctx.go('/games/' + pick(['sled', 'fish', 'cocoa']) + '?from=igloo'), 700); }
      else if (id === 'fireplace') { sfx.noise(0.6, { filter: 'bandpass', freq: 800, vol: 0.15 }); say(player, 'So toasty! 🔥'); }
      else if (id === 'lamp') { o.el.classList.toggle('off'); sfx.click(); }
      else if (id === 'fishbowl') { sfx.tone(600, 0.15, { type: 'sine', slide: 1200, vol: 0.12 }); say(player, 'blub blub 🐟'); }
      else if (id === 'bed') { setDance(player, false); say(player, '💤', true); sfx.play('G4 E4 C4:2', { tempo: 160, type: 'sine', vol: .1 }); }
      else if (id === 'couch' || id === 'beanbag') { sfx.boing(); say(player, 'So comfy!'); }
      else { sfx.pop(); }
    }

    /* ----- decorate mode ----- */
    function paintTray() {
      const list = igloo();
      const inv = list.map((it, i) => ({ it, i })).filter(o => o.it.x == null);
      tray.querySelector('.sb-trayi').innerHTML = inv.length ? inv.map(o => `<button class="sb-tinv" data-i="${o.i}" title="${FURNI[o.it.f].name}">${furnSVG(FURNI[o.it.f])}</button>`).join('')
        : `<span class="sb-tempty">No furniture in storage. Buy more from the ${ic('book', 14)} catalog!</span>`;
    }
    function setDecor(on) {
      decorating = on;
      world.classList.toggle('decor', on);
      tray.classList.toggle('hidden', !on);
      page.querySelector('.sb-hud').classList.toggle('hidden', on);
      if (on) { closePop(); paintTray(); sfx.pop(); player.tx = null; } else { sfx.click(); }
    }
    tray.querySelector('.sb-done').onclick = () => setDecor(false);
    tray.querySelector('.sb-trayi').addEventListener('click', e => {
      const b = e.target.closest('.sb-tinv'); if (!b) return;
      const list = igloo(); const it = list[+b.dataset.i];
      it.x = rnd(320, 480); it.y = rnd(185, 225);
      saveIgloo(list); buildFurniture(); paintTray(); sfx.pop();
    });
    let drag = null;
    function decorDown(e) {
      const fe = e.target.closest('.sb-furn'); if (!fe) return;
      const o = furnEls.find(f => f.el === fe); if (!o) return;
      const p = ctx.toLocal(world, e);
      drag = { o, dx: o.it.x - p.x, dy: o.it.y - p.y, id: e.pointerId };
      fe.classList.add('dragging'); try { world.setPointerCapture(e.pointerId); } catch (_) { } sfx.click();
    }
    function decorMove(e) {
      if (!drag) return;
      const p = ctx.toLocal(world, e);
      drag.o.it.x = clamp(p.x + drag.dx, room.walk.x0, room.walk.x1);
      drag.o.it.y = clamp(p.y + drag.dy, room.walk.y0 - 5, room.walk.y1 + 10);
      placeFurn(drag.o);
      tray.classList.toggle('drop', p.y > WH - 46);
    }
    function decorUp(e) {
      if (!drag) return;
      const p = ctx.toLocal(world, e);
      const list = igloo();
      const it = list[drag.o.idx];
      if (p.y > WH - 46) { it.x = null; it.y = null; sfx.whoosh(); }
      else { it.x = Math.round(drag.o.it.x); it.y = Math.round(drag.o.it.y); sfx.pop(); }
      saveIgloo(list); drag.o.el.classList.remove('dragging'); drag = null; tray.classList.remove('drop');
      buildFurniture(); paintTray();
    }

    /* ----- snowballs ----- */
    function throwBall(from, x, y) {
      const sx = from.x + from.facing * 14 * from.s / BASE, sy = from.y - 46 * from.s;
      from.facing = x < from.x ? -1 : 1;
      from.el.classList.remove('throw'); void from.el.offsetWidth; from.el.classList.add('throw');
      const el = document.createElement('div'); el.className = 'sb-ball'; fx.appendChild(el);
      const dist = Math.hypot(x - sx, y - sy);
      balls.push({ el, sx, sy, x, y, t: 0, dur: 0.35 + dist / 900, h: 30 + dist * 0.25, from });
      sfx.whoosh();
      place(from);
    }
    function splat(b) {
      const s = document.createElement('div'); s.className = 'sb-splat';
      s.style.left = b.x + 'px'; s.style.top = b.y + 'px';
      fx.appendChild(s); ctx.timeout(() => s.remove(), 1200);
      sfx.tone(300, 0.08, { type: 'sine', slide: 80, vol: 0.12 }); sfx.noise(0.12, { freq: 2500, sweep: 400, vol: 0.12 });
      for (const a of actors) {
        if (a === b.from) continue;
        if (Math.abs(b.x - a.x) < 24 * a.s / BASE * 0.9 && b.y > a.y - 75 * a.s && b.y < a.y + 10) {
          a.el.classList.remove('hit'); void a.el.offsetWidth; a.el.classList.add('hit');
          if (a.isPlayer) say(a, pick(['Brrr!', 'Hey!!', 'COLD!']));
          else {
            say(a, pick(['HEY!', 'snowball fight!!', 'lol u got me', 'no fair!!', '❄️❄️❄️', 'ACK!']));
            if (b.from === player) {
              const n = ctx.store.set('hits', ctx.store.get('hits', 0) + 1);
              if (n >= 5) ctx.award('snowball', '❄️', 'Snowball Sniper');
              if (Math.random() < 0.55) ctx.timeout(() => { if (actors.includes(a) && actors.includes(player)) throwBall(a, player.x + rnd(-10, 10), player.y - 25 * player.s); }, 600 + Math.random() * 500);
            }
          }
          break;
        }
      }
      for (const t of room.targets || []) {
        if (b.x > t.x - 6 && b.x < t.x + t.w + 6 && b.y > t.y - 6 && b.y < t.y + t.h + 6 && t.id === 'bell') {
          const bell = bgw.querySelector('.sb-bell'); bell.classList.remove('ring'); bell.getBoundingClientRect(); bell.classList.add('ring');
          sfx.tone('E6', 1.2, { type: 'sine', vol: 0.2 }); sfx.tone('B6', 1.0, { type: 'sine', vol: 0.08, delay: .02 });
          findSecret('bell', 'You rang the Ski Lodge bell!', 30);
        }
      }
    }
    function findSecret(id, msg, reward) {
      const sec = S.secrets(ctx);
      if (sec.includes(id)) return;
      sec.push(id); ctx.store.set('secrets', sec);
      S.addCoins(ctx, reward); paintCoins(true); sfx.coin(); ctx.confetti(40);
      ctx.toast(`<b>★ SECRET FOUND! ★</b><br>${msg} +${reward} coins (${sec.length}/3)`);
      ctx.award('secret', '🔍', 'Secret Snoop');
    }
    function floatText(x, y, txt) {
      const f = document.createElement('div'); f.className = 'sb-float'; f.textContent = txt;
      f.style.left = x + 'px'; f.style.top = y + 'px'; fx.appendChild(f); ctx.timeout(() => f.remove(), 1100);
    }

    /* ----- input ----- */
    let press = null, snowmanTaps = 0;
    const ring = (x, y) => { const r = document.createElement('div'); r.className = 'sb-ring'; r.style.left = x + 'px'; r.style.top = y + 'px'; fx.appendChild(r); ctx.timeout(() => r.remove(), 600); };
    world.addEventListener('pointerdown', e => {
      if (busy || e.target.closest('.sb-hud,.sb-pop,.sb-hudtop,.sb-tray')) return;
      if (decorating) { decorDown(e); return; }
      const p = ctx.toLocal(world, e);
      press = { p, p0: p, target: e.target, aim: false };
      try { world.setPointerCapture(e.pointerId); } catch (_) { }
      const pr = press;
      ctx.timeout(() => { if (press === pr && !pr.aim) startAim(pr); }, 300);
    });
    function startAim(pr) { pr.aim = true; reticle.classList.remove('hidden'); moveReticle(pr.p); sfx.tone(500, 0.06, { type: 'sine', vol: 0.08 }); player.tx = null; }
    function moveReticle(p) { reticle.style.left = p.x + 'px'; reticle.style.top = p.y + 'px'; }
    world.addEventListener('pointermove', e => {
      if (decorating) { decorMove(e); return; }
      if (!press) return;
      press.p = ctx.toLocal(world, e);
      if (!press.aim && Math.hypot(press.p.x - press.p0.x, press.p.y - press.p0.y) > 14) startAim(press);
      if (press.aim) moveReticle(press.p);
    });
    const endPress = (e, cancel) => {
      if (decorating) { decorUp(e); return; }
      if (!press) return;
      const pr = press; press = null;
      reticle.classList.add('hidden');
      if (cancel) return;
      if (pr.aim || snowMode) { throwBall(player, pr.p.x, pr.p.y); if (snowMode) setSnowMode(false); return; }
      tapAt(pr.target, pr.p);
    };
    world.addEventListener('pointerup', e => endPress(e));
    world.addEventListener('pointercancel', e => endPress(e, true));

    function tapAt(target, p) {
      const actorEl = target.closest('.sb-actor');
      if (actorEl) {
        const a = actors.find(x => x.el === actorEl);
        if (a === player) { openMe(); return; }
        if (a) { openCard(a); return; }
      }
      const fe = target.closest('.sb-furn');
      if (fe) { const o = furnEls.find(f => f.el === fe); if (o) { walkTo(player, o.it.x + (player.x < o.it.x ? -o.f.w / 2 - 10 : o.f.w / 2 + 10), o.it.y + 6, () => useFurniture(o)); ring(p.x, p.y); return; } }
      const hot = target.closest('.sb-hot');
      if (hot) {
        const h = room.hots[+hot.dataset.i];
        hot.classList.remove('flash'); void hot.offsetWidth; hot.classList.add('flash');
        sfx.click();
        walkTo(player, h.to[0], h.to[1], () => doAct(h.act));
        return;
      }
      ring(p.x, p.y);
      walkTo(player, p.x, p.y);
    }
    function doAct(act) {
      const [k, v] = act.split(':');
      if (k === 'room') goRoom(v);
      else if (k === 'game') { sfx.pop(); busy = true; fade.classList.add('on'); ctx.timeout(() => ctx.go('/games/' + v + '?from=' + roomId), 300); }
      else if (k === 'news') ctx.go('/news');
      else if (k === 'catalog') openCatalog();
      else if (k === 'snowman') {
        snowmanTaps++;
        const sm = bgw.querySelector('.sb-snowman'); sm.classList.remove('wig'); void sm.getBoundingClientRect(); sm.classList.add('wig');
        sfx.boing();
        if (snowmanTaps >= 3) { snowmanTaps = 0; say(player, 'The snowman winked at me!'); findSecret('snowman', 'The snowman had coins in his hat!', 50); }
        else say(player, pick(['Hi Mr. Snowman!', 'Hello?', '*poke*']));
      }
    }

    /* ----- HUD ----- */
    function closePop() { pop.innerHTML = ''; pop.className = 'sb-pop'; }
    function setSnowMode(on) { snowMode = on; world.classList.toggle('aiming', on); page.querySelector('[data-h="ball"]').classList.toggle('on', on); if (on) say(player, 'Tap where to throw!'); }
    page.querySelector('.sb-hud').addEventListener('pointerdown', e => { const b = e.target.closest('[title]'); if (b) ctx.setStatus(b.title); });
    page.querySelector('.sb-hud').addEventListener('click', e => {
      const b = e.target.closest('[data-h]'); if (!b || busy) return;
      const h = b.dataset.h;
      sfx.click();
      const was = pop.dataset.open; closePop();
      if (h === 'chat' && was !== 'chat') {
        pop.dataset.open = 'chat'; pop.className = 'sb-pop sb-menu chat';
        pop.innerHTML = PHRASES.map(p => `<button class="sb-phr">${p}</button>`).join('');
        pop.onclick = ev => { const t = ev.target.closest('.sb-phr'); if (!t) return; closePop(); playerSay(t.textContent); };
      } else if (h === 'emote' && was !== 'emote') {
        pop.dataset.open = 'emote'; pop.className = 'sb-pop sb-menu emote';
        pop.innerHTML = EMOTES.map(p => `<button class="sb-emo">${p}</button>`).join('');
        pop.onclick = ev => { const t = ev.target.closest('.sb-emo'); if (!t) return; closePop(); playerSay(t.textContent, true); };
      } else if (h === 'dance') {
        player.tx = null; setDance(player, !player.dancing);
        if (player.dancing) {
          sfx.play('C5 E5 G5 E5 C5 G4 C5:2', { tempo: 380, type: 'square', vol: 0.06 });
          npcs.forEach(n => { if (Math.random() < .5) { n.tx = null; setDance(n, true); n.timer = rnd(3, 6); } });
          if (room.ice && onIce(player.x, player.y)) ctx.timeout(() => { if (player.dancing) { say(player, 'Wheeeee! *spins*'); findSecret('spin', 'You did a triple ice spin!', 40); } }, 1200);
        }
      } else if (h === 'ball') setSnowMode(!snowMode);
      else if (h === 'map' && was !== 'map') openMap();
      else if (h === 'me' && was !== 'me') openMe();
      else if (h === 'home') { if (roomId === 'igloo') say(player, "I'm already home!"); else goRoom('igloo'); }
      else if (h === 'news') ctx.go('/news');
      else if (h === 'decor') setDecor(true);
      else if (h === 'furn' && was !== 'furn') openFurnCat();
    });
    function playerSay(text, emote) {
      setDance(player, false);
      say(player, text, emote);
      const near = npcs.slice().sort((a, b) => Math.hypot(a.x - player.x, a.y - player.y) - Math.hypot(b.x - player.x, b.y - player.y));
      if (!near.length) return;
      if (emote) { if (Math.random() < .6) ctx.timeout(() => near[0] && actors.includes(near[0]) && say(near[0], pick(EMOTES), true), 900); return; }
      const rep = REPLIES[text];
      const who = near.slice(0, text === 'Hello everybody!' || text === 'Snowball fight!' ? 3 : 1);
      who.forEach((n, i) => ctx.timeout(() => {
        if (!actors.includes(n)) return;
        n.facing = player.x < n.x ? -1 : 1; n.tx = null; place(n);
        say(n, rep ? pick(rep) : pick(LINES.any));
        if (text === "Let's go sledding!" || text === 'Come see my igloo!' || text === 'Meet me at the Café!') walkTo(n, player.x + rnd(-60, 60), player.y + rnd(-15, 15));
        if (text === 'Snowball fight!') ctx.timeout(() => actors.includes(n) && throwBall(n, player.x + rnd(-20, 20), player.y - 20), 700);
        if (text === 'Wanna be friends?') befriend(n);
      }, 800 + i * 600 + Math.random() * 500));
    }
    function befriend(n) {
      const f = ctx.store.get('friends', []);
      if (!f.includes(n.name)) { f.push(n.name); ctx.store.set('friends', f); ctx.toast(`♥ <b>${esc(n.name)}</b> is now your buddy! (${f.length} buddies)`); sfx.imIn(); }
    }

    /* ----- pop-up panels ----- */
    function panel(cls, title, html) {
      pop.dataset.open = cls; pop.className = 'sb-pop sb-panel ' + cls;
      pop.innerHTML = `<div class="sb-ptitle"><span>${ic('flake', 16)} ${title}</span><button class="sb-px">X</button></div><div class="sb-pbody">${html}</div>`;
      pop.querySelector('.sb-px').onclick = () => { sfx.click(); closePop(); };
      pop.onclick = null;
      return pop.querySelector('.sb-pbody');
    }
    function openCard(a) {
      const friends = ctx.store.get('friends', []);
      const body = panel('card', esc(a.name), `<div class="sb-card"><div class="sb-cardw">${waddlerSVG(a.color, a.worn)}</div><div class="sb-cardr">
        <p class="sb-cardst">${friends.includes(a.name) ? '★ Your buddy!' : 'Waddler since 2005'}</p>
        <button class="sb-btn sb-cb" data-c="wave">» Wave</button><button class="sb-btn green sb-cb" data-c="friend">♥ Be Buddies</button><button class="sb-btn orange sb-cb" data-c="ball">${ic('ball', 14)} Snowball!</button></div></div>`);
      body.onclick = e => {
        const c = e.target.closest('[data-c]'); if (!c) return; closePop();
        if (c.dataset.c === 'wave') { say(player, '👋', true); ctx.timeout(() => say(a, pick(['hi!! 👋', 'heyyy', 'wave wave'])), 700); }
        if (c.dataset.c === 'friend') { say(player, 'Wanna be friends?'); ctx.timeout(() => { say(a, pick(REPLIES['Wanna be friends?'])); befriend(a); }, 900); }
        if (c.dataset.c === 'ball') throwBall(player, a.x, a.y - 30 * a.s);
      };
    }
    function openMap() {
      const spots = { town: [330, 120, 'flake'], cafe: [205, 92, 'mug'], shop: [440, 70, 'star'], ski: [560, 50, 'sled'], pond: [150, 160, 'fish'], igloo: [470, 170, 'igloo'] };
      const body = panel('map', 'Island Map', `<div class="sb-mapw"><svg viewBox="0 0 680 230" class="sb-mapsvg">
        <rect width="680" height="230" fill="#4fa8e8"/><path d="M0 40 Q30 30 60 46 M520 200 Q560 190 600 206 M600 30 Q630 22 660 34" stroke="#9fd4ff" stroke-width="2" fill="none"/>
        <path d="M80 140 Q60 70 150 50 Q220 10 330 30 Q420 0 520 20 Q640 30 620 110 Q640 190 540 200 Q430 225 320 205 Q200 225 120 200 Q60 190 80 140Z" fill="#f4faff" stroke="#bcd6ee" stroke-width="4"/>
        <path d="M500 40 L560 0 L620 50Z" fill="#dbeaf7"/><path d="M545 10 L560 0 L575 12 L560 8Z" fill="#fff"/>
        <ellipse cx="150" cy="168" rx="50" ry="18" fill="#9fdcf7"/>
        <path d="M150 160 Q240 130 330 120 Q400 110 440 70 M330 120 Q300 100 205 92 M330 120 Q440 130 470 170 M440 70 Q500 60 560 50" stroke="#cfe0f0" stroke-width="7" fill="none" stroke-linecap="round" stroke-dasharray="1 12"/>
        ${pine(260, 70, .3)}${pine(280, 75, .25)}${pine(580, 140, .3)}${pine(110, 110, .3)}${pine(380, 190, .28)}
        <text x="600" y="220" font-family="Luckiest Guy" font-size="16" fill="#fff">N ↑</text></svg>
        ${ROOM_ORDER.map(r => `<button class="sb-mapspot${r === roomId ? ' here' : ''}" data-r="${r}" style="left:${spots[r][0] / 680 * 100}%;top:${spots[r][1] / 230 * 100}%"><i>${ic(spots[r][2], 22)}</i><span>${ROOMS[r].name}</span></button>`).join('')}</div>`);
      body.onclick = e => { const b = e.target.closest('[data-r]'); if (!b) return; if (b.dataset.r === roomId) { closePop(); return; } goRoom(b.dataset.r); };
    }
    function openMe() {
      const body = panel('me', 'My Waddler', '');
      const paint = () => {
        const own = S.owned(ctx), wr = S.worn(ctx);
        body.innerHTML = `<div class="sb-mew"><div class="sb-mebig">${waddlerSVG(player.color, wr)}</div><b>${esc(me.name)}</b><small>${coinSVG} ${S.coins(ctx)} coins · ${ctx.store.get('friends', []).length} buddies</small>
          <div class="sb-swatch">${COLORS.map(c => `<button data-col="${c[1]}" style="background:${c[1]}" class="${c[1] === player.color ? 'on' : ''}" title="${c[0]}"></button>`).join('')}</div></div>
          <div class="sb-meinv">${own.length ? SLOTS.map(([s, n]) => { const its = own.filter(i => ITEM[i] && ITEM[i].slot === s); return its.length ? `<h4>${n}</h4><div class="sb-invrow">${its.map(i => `<button class="sb-inv${wr[s] === i ? ' on' : ''}" data-it="${i}" title="${ITEM[i].name}"><svg viewBox="${{ hat: '2 -12 60 40', face: '8 16 48 26', neck: '4 34 56 38' }[ITEM[i].slot]}">${ITEM[i].svg}</svg></button>`).join('')}</div>` : ''; }).join('')
            : '<p class="sb-empty">Your closet is empty!<br>Visit the <b>Gift Shop</b> to buy hats, scarves and glasses with coins.</p><button class="sb-btn pink" data-goshop="1">Go to the Gift Shop</button>'}</div>`;
      };
      paint();
      body.onclick = e => {
        const c = e.target.closest('[data-col]'), it = e.target.closest('[data-it]');
        if (e.target.closest('[data-goshop]')) { goRoom('shop'); return; }
        if (c) { player.color = c.dataset.col; me.color = player.color; ctx.store.set('me', me); player.redraw(); sfx.pop(); paint(); }
        if (it) { toggleWear(it.dataset.it); paint(); }
      };
    }
    function toggleWear(id) {
      const wr = S.worn(ctx), s = ITEM[id].slot;
      wr[s] = wr[s] === id ? null : id;
      ctx.store.set('worn', wr); player.worn = wr; player.redraw(); sfx.pop();
      player.el.classList.remove('hit'); void player.el.offsetWidth; player.el.classList.add('hit');
      if (Object.values(wr).filter(Boolean).length >= 3) ctx.award('fashion', '🎩', 'Snappy Dresser');
    }
    function openCatalog() {
      let tab = 'hat';
      const body = panel('cat', 'The Snowball Style Catalog - Winter 2005', '');
      const paint = () => {
        const own = S.owned(ctx), wr = S.worn(ctx), c = S.coins(ctx);
        body.innerHTML = `<div class="sb-ctabs">${SLOTS.map(([s, n]) => `<button data-tab="${s}" class="${s === tab ? 'on' : ''}">${n}</button>`).join('')}<span class="sb-cmoney">${coinSVG} ${c}</span></div>
          <div class="sb-cgrid">${ITEMS.filter(i => i.slot === tab).map(i => { const o = own.includes(i.id); return `<div class="sb-citem${o ? ' owned' : ''}"><div class="sb-cprev">${waddlerSVG(player.color, { [i.slot]: i.id }, { noShadow: true })}</div><b>${i.name}</b>
            ${o ? `<button class="sb-btn ${wr[i.slot] === i.id ? 'orange' : 'green'}" data-wear="${i.id}">${wr[i.slot] === i.id ? 'Take Off' : 'Wear'}</button>` : `<button class="sb-btn${c < i.price ? ' poor' : ''}" data-buy="${i.id}">${coinSVG}${i.price}</button>`}</div>`; }).join('')}</div>`;
      };
      paint();
      body.onclick = e => {
        const t = e.target.closest('[data-tab]'), b = e.target.closest('[data-buy]'), w = e.target.closest('[data-wear]');
        if (t) { tab = t.dataset.tab; sfx.click(); paint(); }
        if (w) { toggleWear(w.dataset.wear); paint(); }
        if (b) {
          const it = ITEM[b.dataset.buy];
          if (S.coins(ctx) < it.price) { sfx.error(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); ctx.toast('Not enough coins! Play mini games at the <b>Ski Hill</b>, <b>Ice Pond</b> and <b>Cocoa Café</b> to earn more.'); return; }
          S.addCoins(ctx, -it.price); paintCoins(true);
          const own = S.owned(ctx); own.push(it.id); ctx.store.set('owned', own);
          sfx.coin(); ctx.timeout(() => sfx.sparkle(), 150);
          const wr = S.worn(ctx); if (wr[it.slot] !== it.id) toggleWear(it.id);
          say(player, pick(['Ooh, fancy!', 'I love it!', 'Lookin\' good!']));
          paint();
        }
      };
    }
    function openFurnCat() {
      const body = panel('cat furn', 'Igloo Furniture Catalog', '');
      const paint = () => {
        const c = S.coins(ctx), list = igloo();
        body.innerHTML = `<div class="sb-ctabs"><span class="sb-ctip">Buy furniture, then tap ${ic('hammer', 14)} to decorate!</span><span class="sb-cmoney">${coinSVG} ${c}</span></div>
          <div class="sb-cgrid">${FURN.map(f => { const n = list.filter(i => i.f === f.id).length; return `<div class="sb-citem"><div class="sb-cprev f">${furnSVG(f)}</div><b>${f.name}${n ? ` <em>x${n}</em>` : ''}</b>
            <button class="sb-btn${c < f.price ? ' poor' : ''}" data-buy="${f.id}">${coinSVG}${f.price}</button></div>`; }).join('')}</div>`;
      };
      paint();
      body.onclick = e => {
        const b = e.target.closest('[data-buy]'); if (!b) return;
        const f = FURNI[b.dataset.buy];
        if (S.coins(ctx) < f.price) { sfx.error(); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); ctx.toast('Not enough coins! Go play some mini games!'); return; }
        S.addCoins(ctx, -f.price); paintCoins(true);
        const list = igloo(); list.push({ f: f.id, x: rnd(180, 700) | 0, y: rnd(162, 240) | 0 }); saveIgloo(list);
        sfx.coin(); ctx.timeout(() => sfx.sparkle(), 150);
        buildFurniture(); paint();
        ctx.toast(`<b>${f.name}</b> delivered to your igloo! Tap the hammer to move it.`);
      };
    }

    /* ----- snow ----- */
    const flakes = Array.from({ length: 70 }, () => ({ x: Math.random() * WW, y: Math.random() * WH, r: rnd(1, 3.2), v: rnd(18, 45), w: rnd(0, 6) }));
    function drawSnow(dt, now) {
      sg.clearRect(0, 0, WW, WH);
      if (!room || !room.outdoor) return;
      sg.fillStyle = 'rgba(255,255,255,.9)';
      for (const f of flakes) {
        f.y += f.v * dt; f.x += Math.sin(now / 900 + f.w) * 12 * dt;
        if (f.y > WH) { f.y = -4; f.x = Math.random() * WW; }
        sg.beginPath(); sg.arc(f.x, f.y, f.r, 0, 6.283); sg.fill();
      }
    }

    /* ----- main loop ----- */
    function stepActor(a, dt) {
      if (a.tx != null) {
        const dx = a.tx - a.x, dy = a.ty - a.y, d = Math.hypot(dx, dy);
        const ice = room.ice && onIce(a.x, a.y);
        const sp = a.speed * (0.75 + 0.35 * depth(a.y)) * (ice ? 1.25 : 1);
        if (d < 2 && a.path && a.path.length > 1) {
          a.x = a.tx; a.y = a.ty; a.path.shift(); a.tx = a.path[0][0]; a.ty = a.path[0][1];
        } else if (d < 2) {
          a.x = a.tx; a.y = a.ty; a.tx = null; a.path = null;
          a.el.classList.remove('walking', 'skate');
          const cb = a.onArrive; a.onArrive = null; if (cb) cb();
        } else {
          const st = Math.min(d, sp * dt);
          a.x += dx / d * st; a.y += dy / d * st;
          if (Math.abs(dx) > 1) a.facing = dx < 0 ? -1 : 1;
          a.el.classList.add('walking'); a.el.classList.toggle('skate', !!ice);
        }
        place(a);
      } else if (a.el.classList.contains('walking')) a.el.classList.remove('walking', 'skate');
      if (a.bubble) { a.bubbleT -= dt; if (a.bubbleT <= 0) { a.bubble.classList.add('out'); const b = a.bubble; a.bubble = null; ctx.timeout(() => b.remove(), 300); } }
    }
    function npcThink(n, dt) {
      n.timer -= dt;
      if (n.timer > 0 || n.tx != null) return;
      n.timer = rnd(2, 5.5);
      const r = Math.random();
      if (n.dancing && r < .6) { setDance(n, false); return; }
      if (r < .5) { for (let k = 0; k < 8; k++) { const x = rnd(room.walk.x0 + 20, room.walk.x1 - 20), y = rnd(room.walk.y0, room.walk.y1); if (!inObs(x, y) && walkTo(n, x, y)) break; } }
      else if (r < .72) say(n, Math.random() < .5 && LINES[roomId] ? pick(LINES[roomId]) : pick(LINES.any));
      else if (r < .82) say(n, pick(EMOTES), true);
      else if (r < .9) setDance(n, true);
      else if (r < .96 && room.outdoor) { const t = pick(actors); if (t !== n) throwBall(n, t.x + rnd(-30, 30), t.y - 20); }
      else { n.facing *= -1; place(n); }
    }
    ctx.raf((dt, now) => {
      if (!room) return;
      for (const a of actors) stepActor(a, dt);
      if (!busy) for (const n of npcs) npcThink(n, dt);
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i]; b.t += dt; const u = Math.min(1, b.t / b.dur);
        const x = b.sx + (b.x - b.sx) * u, y = b.sy + (b.y - b.sy) * u - Math.sin(Math.PI * u) * b.h;
        b.el.style.transform = `translate(${x - 5}px, ${y - 5}px) scale(${0.8 + Math.sin(Math.PI * u) * 0.5})`;
        if (u >= 1) { b.el.remove(); balls.splice(i, 1); splat(b); }
      }
      drawSnow(dt, now);
    });

    /* ----- go! ----- */
    const start = ROOMS[ctx.params.room] ? ctx.params.room : (ctx.store.get('room', 'town'));
    buildRoom(ROOMS[start] ? start : 'town', 'def');
    if (ctx.params.room) { ctx.store.set('room', ctx.params.room); }
    ctx.timeout(() => { say(player, pick(['Hi everybody!', 'Waddle on!', 'Brrr, it\'s snowy!'])); }, 700);
    if (!ctx.store.get('tutorial', false)) {
      ctx.store.set('tutorial', true);
      ctx.timeout(() => ctx.toast('<b>Welcome to Snowball Island!</b><br>Tap the snow to waddle. Hold & release to throw a snowball!', { ms: 5000 }), 1200);
    }
  }

  /* ================= HOME / LOGIN ================= */
  const SERVERS = [['Blizzard', 4], ['Frosty', 5], ['Igloo', 3], ['Snowcone', 2], ['Flurry', 5, 'full'], ['Permafrost', 1], ['Slushie', 3], ['Icicle', 4]];
  const RAND_A = ['Chilly', 'Frosty', 'Waddle', 'Snowy', 'Flappy', 'Puffy', 'Icy', 'Slushy', 'Brr', 'Sparkle'], RAND_B = ['Bean', 'Toes', 'Pop', 'Muffin', 'Flipper', 'Noodle', 'Biscuit', 'Pickle', 'Waffles', 'Nugget'];

  /* shared site chrome: logo + rounded nav buttons, tiny footer (the 2005 virtual-world website look) */
  const NAV = [['play', 'Play', '/play'], ['member', 'Membership', '/membership'], ['parents', 'Parents', '/parents'], ['community', 'Community', '/blog'], ['shop', 'Shop', '/play?room=shop']];
  function siteHead(active, small) {
    return `<div class="sb-top${small ? ' small' : ''}"><div class="sb-logo" data-go="/"><span class="sb-l1">Snowball</span><span class="sb-l2">Island</span></div>
      <div class="sb-nav">${NAV.map(([k, n, to]) => `<button class="sb-navb${k === active ? ' on' : ''}" ${to ? `data-go="${to}"` : `data-nav="${k}"`}>${n}</button>`).join('')}</div></div>`;
  }
  function siteFoot() {
    return `<div class="sb-foot">[ <a data-go="/">Home</a> | <a data-go="/play">Play</a> | <a data-go="/blog">What's New</a> | <a data-go="/news">Snowball Times</a> | <a data-go="/parents">Parents</a> | <a data-go="/sitemap">Site Map</a> ]<br><a data-nav="terms">Terms of Use</a> | <a data-nav="privacy">Privacy</a> | <a data-nav="contact">Contact Us</a> | <a data-nav="friend">Send this page to a friend</a><br>&copy; 2005 Snowball Island. All Rights Reserved.</div>`;
  }
  const NAVMSG = {
    terms: ['Terms of Use', '<p><b>Snowball Island Terms of Use</b></p><p>1. Be nice.<br>2. Waddle responsibly.<br>3. No throwing snowballs at the moderators.<br>4. Grown-ups must read the <a data-go="/parents">Parents</a> section.</p><p><small>Last updated: November 2005</small></p>'],
    privacy: ['Privacy Policy', '<p>We never ask for your real name, address or phone number. Your Waddler is saved on <b>this computer only</b>.</p><p>Questions? See the <a data-go="/parents">Parents</a> page.</p>'],
    contact: ['Contact Us', '<p>Got a question, a bug, or a great idea for a hat?</p><p>E-mail the webmaster:<br><u>webmaster@snowballisland.com</u></p><p><small>(Or write a letter, put it in a bottle and throw it into the Ice Pond. We will get it eventually!)</small></p>'],
    friend: ['Send to a Friend', '<p>Tell a friend about Snowball Island!</p><p>Friend\'s first name:<br><input class="sbw-in" maxlength="12"></p><p><button class="sbw-send">Send!</button></p>']
  };
  function wireNav(page, ctx) {
    ctx.on(page, 'click', e => {
      const b = e.target.closest('[data-nav]'); if (!b || !page.contains(b)) return;
      ctx.sfx.click();
      const m = NAVMSG[b.dataset.nav]; if (!m) return;
      // legal pages and forms open in little pop-up windows, like window.open() did
      const w = ctx.window({ title: m[0] + ' - Snowball Island', html: m[1], width: 280, cls: 'sbw-snowball' });
      w.body.addEventListener('click', ev => {
        const g = ev.target.closest('[data-go]'); if (g) { w.close(); ctx.go(g.dataset.go); return; }
        if (ev.target.closest('.sbw-send')) { const i = w.body.querySelector('.sbw-in'); const n = (i.value || 'your friend').replace(/[<>]/g, ''); w.body.innerHTML = `<p>An e-card was sent to <b>${esc(n)}</b>! (Not really - this is a pretend website.)</p>`; ctx.sfx.ding(); }
      });
    });
  }

  /* ================= WHAT'S NEW (blog + archive) ================= */
  const POSTS = [
    ['Thursday, December 8, 2005', 'Royal Crowns are back!', 'The Gift Shop restocked the Royal Crown, and the Ski Lodge bell has been acting <i>very</i> strange lately... Read the <a data-go="/news">Snowball Times</a> for clues!'],
    ['Monday, December 5, 2005', 'New game: Cocoa Rush', 'The <a data-go="/games/cocoa">Cocoa Caf&eacute;</a> is hiring! Serve cocoa to hungry Waddlers and earn coins for your igloo.'],
    ['Friday, November 25, 2005', 'Igloo furniture is here', 'Open the furniture catalog in your igloo to buy couches, lava lamps and even a jukebox. Tip: the jukebox starts a dance party!'],
    ['Tuesday, November 15, 2005', 'Sled Dash race-a-thon', 'Race 3 Waddlers down <a data-go="/games/sled">Ski Hill</a>. The fastest sledders get the most coins. See you on the slopes!'],
    ['Wednesday, November 2, 2005', 'Welcome to Snowball Island!', 'The island is OPEN! Make your Waddler, pick a server and say hi. Remember the Waddler Code: be nice and have fun!']
  ];
  function blogPage(page, ctx) {
    ctx.setTitle("Snowball Island - What's New");
    const arch = ctx.params.archive === '1';
    const list = arch ? POSTS : POSTS.slice(0, 2);
    page.innerHTML = `<div class="sb-doc">${siteHead('community')}
      <div class="sb-docmain">
        <div class="sb-bx sb-docbody"><div class="sb-bt">What's New on Snowball Island ${arch ? '- Archive' : ''}</div>
          <div class="sb-scroll">${list.map(([d, t, b]) => `<div class="sb-post"><small>${d}</small><b>${t}</b><p>${b}</p><small class="sb-by">- The Snowball Island Team</small></div>`).join('')}
          ${arch ? '<p class="sb-c"><a data-go="/blog">&laquo; Back to the newest posts</a></p>' : '<p class="sb-c"><a data-go="/blog?archive=1">Read older posts in the Archive &raquo;</a></p>'}</div></div>
        <div class="sb-docside">
          <div class="sb-bx"><div class="sb-bt">Community</div><div class="sb-glist">
            <a data-go="/news">${ic('news', 22)}<span><u>Snowball Times</u><small>Issue #142 out now!</small></span></a>
            <a data-go="/blog?archive=1">${ic('book', 22)}<span><u>Blog Archive</u><small>All the old news</small></span></a>
            <a data-go="/sitemap">${ic('map', 22)}<span><u>Site Map</u><small>Find everything</small></span></a></div></div>
          <div class="sb-bx sb-cs"><div class="sb-bt">Fan Art Gallery</div><p class="sb-c">${ic('hammer', 28)}<br><b>Coming soon!</b><br><small>This section is under construction.</small></p></div>
        </div>
      </div>${siteFoot()}</div>`;
    wireNav(page, ctx);
  }

  /* ================= PARENTS (its own plain little microsite) ================= */
  function parentsPage(page, ctx) {
    ctx.setTitle('Snowball Island - Parents');
    const SECS = [['safety', 'Safety First'], ['chat', 'Chatting'], ['coins', 'Coins &amp; Shopping'], ['time', 'Play Time'], ['faq', 'FAQ']];
    page.innerHTML = `<div class="sb-par">
      <div class="sb-parhead"><span class="sb-logo mini" data-go="/"><span class="sb-l1">Snowball</span><span class="sb-l2">Island</span></span><b>Parents' Guide</b></div>
      <div class="sb-parwrap">
        <div class="sb-parnav"><a data-go="/">&laquo; Back to Main Page</a><hr>${SECS.map(([k, n]) => `<a data-sec="${k}">${n}</a>`).join('')}<hr><a data-nav="privacy">Privacy Policy</a><a data-nav="terms">Terms of Use</a><a data-nav="contact">E-mail Us</a></div>
        <div class="sb-parbody">
          <h1>Welcome, Parents!</h1>
          <p>Snowball Island is an online world where kids make a cartoon Waddler, play games, decorate an igloo and make friends. We built it to be <b>safe, simple and fun</b>.</p>
          <h2 id="sbp-safety">Safety First</h2><p>Kids never share real names. Waddler names are made up, and nothing personal is ever collected. Everything is saved on your own computer.</p>
          <h2 id="sbp-chat">Chatting</h2><p>All chat on Snowball Island uses <b>pre-picked phrases</b> and smiley emotes. Kids cannot type messages to strangers.</p>
          <h2 id="sbp-coins">Coins &amp; Shopping</h2><p>Coins are earned by playing mini games and can only be spent on pretend hats and furniture. There is nothing to buy with real money.</p>
          <h2 id="sbp-time">Play Time</h2><p>Most games take 1-2 minutes. We recommend taking breaks to go play in some real snow!</p>
          <h2 id="sbp-faq">Frequently Asked Questions</h2>
          <p><b>Q: Is it free?</b><br>A: Yes!</p><p><b>Q: My child forgot their password!</b><br>A: There are no passwords. Phew.</p><p><b>Q: What are the system requirements?</b><br>A: A computer with FlashPlay 6 or higher and a 56k modem or faster. Best viewed at 800x600.</p>
          <p class="sb-c"><a data-go="/">&laquo; Back to Main Page</a></p>
        </div>
      </div>
      <div class="sb-parfoot">&copy; 2005 Snowball Island. All Rights Reserved. | <a data-nav="privacy">Privacy</a> | <a data-nav="terms">Terms</a></div>
    </div>`;
    wireNav(page, ctx);
    const body = page.querySelector('.sb-parbody');
    page.querySelector('.sb-parnav').addEventListener('click', e => { const a = e.target.closest('[data-sec]'); if (!a) return; ctx.sfx.click(); const h = body.querySelector('#sbp-' + a.dataset.sec); body.scrollTop = h.offsetTop - body.offsetTop - 4; });
  }

  /* ================= MEMBERSHIP (sign-up gate) ================= */
  function memberPage(page, ctx) {
    ctx.setTitle('Snowball Island - Membership');
    page.innerHTML = `<div class="sb-doc">${siteHead('member')}
      <div class="sb-docmain">
        <div class="sb-frame sb-memframe">
          <div class="sb-memart">${waddlerSVG('#ffcc1a', { hat: 'crown', neck: 'medal', face: 'stars' })}<span class="sb-vip">VIP</span></div>
          <div class="sb-memtxt"><h2>Become an Island VIP!</h2>
            <ul><li>Secret VIP-only hats</li><li>A shiny gold name tag</li><li>Extra igloo furniture</li><li>Invites to VIP parties</li></ul>
            <button class="sb-btn big yellow sb-signup">Sign Up Now! It's FREE!</button><p class="sb-c"><small>Kids: ask your parents first! <a data-go="/parents">Parents, click here.</a></small></p></div>
        </div>
        <div class="sb-docside"><div class="sb-bx"><div class="sb-bt">Members Only</div><p class="sb-c"><b>The VIP Lounge</b><br>${ic('secret', 30)}<br><small>Sorry! You must be a VIP member to enter this area.</small></p></div></div>
      </div>${siteFoot()}</div>`;
    wireNav(page, ctx);
    page.querySelector('.sb-signup').onclick = async () => {
      ctx.sfx.click();
      const n = await ctx.prompt("What's your Waddler's name?", (S.me(ctx) || {}).name || '');
      if (n == null) return;
      await ctx.alert('Thanks, ' + String(n).replace(/[<>]/g, '').slice(0, 12) + '!<br><br>VIP sign-ups are closed right now. Please check back soon! (Everything on the island is free anyway.)');
    };
  }

  /* ================= SITE MAP ================= */
  function sitemapPage(page, ctx) {
    ctx.setTitle('Snowball Island - Site Map');
    page.innerHTML = `<div class="sb-doc">${siteHead('')}
      <div class="sb-bx sb-docbody sb-smap"><div class="sb-bt">Site Map</div>
        <ul><li><a data-go="/">Home Page</a><ul><li><a data-go="/">Make your Waddler</a></li><li><a data-go="/play">PLAY NOW (pick a server)</a></li></ul></li>
          <li><a data-go="/play">The Island</a><ul>${ROOM_ORDER.map(r => `<li><a data-go="/play?room=${r}">${ROOMS[r].name}</a></li>`).join('')}</ul></li>
          <li>Games<ul>${Object.keys(GAMES).map(k => `<li><a data-go="/games/${k}">${GAMES[k].title}</a></li>`).join('')}</ul></li>
          <li><a data-go="/blog">Community</a><ul><li><a data-go="/blog">What's New</a></li><li><a data-go="/blog?archive=1">Blog Archive</a></li><li><a data-go="/news">The Snowball Times</a></li><li>Fan Art Gallery <i>(coming soon!)</i></li></ul></li>
          <li><a data-go="/membership">Membership</a></li><li><a data-go="/parents">Parents</a></li></ul></div>
      ${siteFoot()}</div>`;
    wireNav(page, ctx);
  }

  function homePage(page, ctx) {
    let me = S.me(ctx);
    let mode = me ? 'welcome' : 'create';
    let draft = me ? { name: me.name, color: me.color } : { name: '', color: COLORS[0][1] };
    page.innerHTML = `
      <div class="sb-home">
        ${siteHead('')}
        <div class="sb-hmain">
          <div class="sb-frame sb-hframe">
            <div class="sb-hleft">
              <svg class="sb-hhill" viewBox="0 0 200 224" preserveAspectRatio="xMidYMax slice"><defs><linearGradient id="hS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa6ec"/><stop offset="1" stop-color="#cdeeff"/></linearGradient></defs><rect width="200" height="224" fill="url(#hS)"/>
                <path d="M0 120 L40 70 L70 96 L110 52 L150 90 L200 64 L200 224 L0 224Z" fill="#e8f6ff" stroke="#7fb8e0" stroke-width="2"/><path d="M110 52 L124 70 L112 66 L102 72 L98 64Z M40 70 L50 82 L40 80 L32 86Z" fill="#fff"/>
                <path d="M0 150 Q100 128 200 152 L200 224 L0 224Z" fill="#fff"/><path d="M0 196 Q60 186 120 196 Q170 204 200 198 L200 224 L0 224Z" fill="#2f86d6"/><path d="M14 204 Q40 200 64 205 M120 210 Q150 206 180 211" stroke="#8fd0ff" stroke-width="2" fill="none"/>
                ${pine(18, 152, .45)}${pine(186, 156, .4)}</svg>
              <div class="sb-hwad">${waddlerSVG(draft.color, S.worn(ctx))}</div>
              <div class="sb-hname"></div>
            </div>
            <div class="sb-hcta"><button class="sb-btn big yellow sb-playnow">PLAY NOW!</button><button class="sb-btn small sb-make">${ic('star', 14)} Make your Waddler</button></div>
            <div class="sb-hpanel"></div>
          </div>
          <div class="sb-hright">
            <div class="sb-bx sb-blog"><div class="sb-bt">What's New <a class="sb-more" data-go="/blog">more &raquo;</a></div>
              <div class="sb-post"><small>Thursday, December 8, 2005</small><b>Royal Crowns are back!</b><p>The Gift Shop restocked the Royal Crown, and the Ski Lodge bell has been acting <i>very</i> strange... Read the <a data-go="/news">Snowball Times</a> for clues!</p><small class="sb-by">- The Snowball Island Team</small></div>
              <div class="sb-post"><small>Monday, December 5, 2005</small><b>New game: Cocoa Rush</b><p>The <a data-go="/games/cocoa">Cocoa Caf&eacute;</a> is hiring! Serve cocoa, earn coins.</p></div>
            </div>
          </div>
        </div>
        <div class="sb-hrow">
          <div class="sb-bx sb-gamesbx"><div class="sb-bt">Games</div><div class="sb-glist">
            <a data-go="/games/sled">${ic('sled', 22)}<span><u>Sled Dash</u><small>Race down Ski Hill!</small></span></a>
            <a data-go="/games/fish">${ic('fish', 22)}<span><u>Ice Fishing</u><small>Watch out for crabs!</small></span></a>
            <a data-go="/games/cocoa">${ic('mug', 22)}<span><u>Cocoa Rush</u><small>Serve up the cocoa!</small></span></a></div></div>
          <div class="sb-bx sb-rules"><div class="sb-bt">The Waddler Code</div><ol><li>Be nice to other Waddlers</li><li>Never share your password</li><li>Throw snowballs, not insults</li><li>Have FUN!</li></ol></div>
          <div class="sb-bx sb-tips"><div class="sb-bt">Island Tips</div><p><b>Tap</b> the snow to waddle. <b>Hold &amp; drag</b> to aim a snowball, let go to throw!</p><p>${ctx.counter(220406)} Waddlers have visited!</p></div>
        </div>
        ${siteFoot()}
      </div>`;
    const panelEl = page.querySelector('.sb-hpanel'), wad = page.querySelector('.sb-hwad'), nameEl = page.querySelector('.sb-hname');
    const paintWad = () => { wad.innerHTML = waddlerSVG(draft.color, S.worn(ctx)); nameEl.textContent = draft.name || '???'; };
    const hop = () => { wad.classList.remove('hop'); void wad.offsetWidth; wad.classList.add('hop'); };
    function render() {
      paintWad();
      if (mode === 'create') {
        panelEl.innerHTML = `<h2>${me ? 'Edit Your Waddler' : 'Create a Waddler!'}</h2>
          <label class="sb-lbl">1. Name your Waddler:</label>
          <div class="sb-namerow"><input class="sb-name" maxlength="12" placeholder="Type a name..." value="${esc(draft.name)}"><button class="sb-dice" title="Random name">?</button></div>
          <label class="sb-lbl">2. Pick a color:</label>
          <div class="sb-swatch big">${COLORS.map(c => `<button data-col="${c[1]}" style="background:${c[1]}" class="${c[1] === draft.color ? 'on' : ''}" title="${c[0]}"></button>`).join('')}</div>
          <div class="sb-colname">${COLORS.find(c => c[1] === draft.color)[0]}</div>
          <button class="sb-btn green big sb-hatch">${me ? 'Save My Waddler' : 'Hatch My Waddler!'} &raquo;</button>`;
        const inp = panelEl.querySelector('.sb-name');
        inp.oninput = () => { draft.name = inp.value.replace(/[<>]/g, '').slice(0, 12); nameEl.textContent = draft.name || '???'; ctx.sfx.type(); };
        inp.onkeydown = e => { if (e.key === 'Enter') inp.blur(); };
        panelEl.querySelector('.sb-dice').onclick = () => { draft.name = pick(RAND_A) + ' ' + pick(RAND_B) + Math.floor(Math.random() * 99); inp.value = draft.name; nameEl.textContent = draft.name; ctx.sfx.boing(); hop(); };
        panelEl.querySelector('.sb-swatch').onclick = e => { const b = e.target.closest('[data-col]'); if (!b) return; draft.color = b.dataset.col; ctx.sfx.pop(); render(); hop(); };
        panelEl.querySelector('.sb-hatch').onclick = () => {
          draft.name = draft.name.trim();
          if (draft.name.length < 2) { ctx.sfx.error(); ctx.alert('Your Waddler needs a name! (at least 2 letters)'); return; }
          const isNew = !me;
          me = Object.assign(me || {}, { name: draft.name, color: draft.color });
          ctx.store.set('me', me);
          if (isNew) { if (ctx.store.get('coins', null) == null) ctx.store.set('coins', 150); ctx.award('hatch', '🐧', 'Hatched a Waddler'); ctx.confetti(50); }
          ctx.sfx.win(); hop();
          mode = 'servers'; render();
        };
      } else if (mode === 'welcome') {
        panelEl.innerHTML = `<h2>Welcome back, <span>${esc(me.name)}</span>!</h2>
          <p class="sb-wb">You have ${coinSVG} <b>${S.coins(ctx)}</b> coins. Your buddies are waiting!</p>
          <button class="sb-btn sb-waddle">Pick a Server &raquo;</button>
          <div class="sb-wlinks"><a class="sb-edit">&raquo; Edit my Waddler</a><a class="sb-new">&raquo; Hatch a new one</a></div>`;
        panelEl.querySelector('.sb-waddle').onclick = () => { ctx.sfx.pop(); mode = 'servers'; render(); };
        panelEl.querySelector('.sb-edit').onclick = () => { ctx.sfx.click(); mode = 'create'; render(); };
        panelEl.querySelector('.sb-new').onclick = async () => {
          if (!(await ctx.confirm('Start over with a brand new Waddler? (You keep your coins and stuff!)'))) return;
          me = null; draft = { name: '', color: pick(COLORS)[1] }; mode = 'create'; render();
        };
      } else if (mode === 'servers') {
        const fr = ctx.store.get('friends', []);
        panelEl.innerHTML = `<h2>Pick a Server</h2><div class="sb-servers">${SERVERS.map(([n, pop, full], i) => `<button class="sb-srv${full ? ' full' : ''}" data-s="${n}"><span class="sb-sn">${n}</span>
            ${fr.length && i % 3 === 0 ? '<em title="buddies online">&hearts;</em>' : ''}<span class="sb-pop5">${[1, 2, 3, 4, 5].map(k => `<i class="${k <= pop ? 'on' : ''}"></i>`).join('')}</span>${full ? '<b>FULL</b>' : ''}</button>`).join('')}</div>`;
        panelEl.querySelector('.sb-servers').onclick = e => {
          const b = e.target.closest('.sb-srv'); if (!b) return;
          if (b.classList.contains('full')) { ctx.sfx.error(); ctx.toast('Sorry! <b>Flurry</b> is full. Try another server!'); return; }
          me.server = b.dataset.s; ctx.store.set('me', me);
          ctx.sfx.pop();
          panelEl.innerHTML = `<h2>Connecting to ${esc(me.server)}...</h2><div class="sb-conn">${waddlerSVG(me.color, S.worn(ctx))}</div><div class="sb-cbar"><div></div></div><p class="sb-ctext">Loading Snowball Island...</p>`;
          const bar = panelEl.querySelector('.sb-cbar div'), tx = panelEl.querySelector('.sb-ctext');
          const msgs = ['Shoveling snow...', 'Warming up cocoa...', 'Waking up the Waddlers...', 'Polishing the ice...'];
          let p = 0;
          const iv = ctx.interval(() => {
            p += 7 + Math.random() * 12; bar.style.width = Math.min(100, p) + '%';
            if (Math.random() < .4) tx.textContent = pick(msgs);
            if (p >= 100) { clearInterval(iv); ctx.go('/play'); }
          }, 120);
        };
      }
    }
    render();
    wireNav(page, ctx);
    page.querySelector('.sb-playnow').onclick = () => {
      if (!me) { ctx.sfx.error(); mode = 'create'; render(); ctx.toast('Make your Waddler first, then press <b>PLAY NOW!</b>'); const i = panelEl.querySelector('.sb-name'); if (i) i.focus(); return; }
      ctx.sfx.pop(); mode = 'servers'; render();
    };
    page.querySelector('.sb-make').onclick = () => { ctx.sfx.click(); mode = 'create'; render(); };
  }

  /* ================= SNOWBALL TIMES ================= */
  function newsPage(page, ctx) {
    ctx.setTitle('The Snowball Times - Issue #142');
    const found = S.secrets(ctx);
    const SECRETS = [
      ['snowman', 'The snowman in <b>Town Square</b> is very ticklish. Poke him <b>three times</b> and see what falls out of his hat!'],
      ['bell', 'Nobody has rung the bell on top of the <b>Ski Lodge</b> in years. Maybe a well-aimed <b>snowball</b> would do it...'],
      ['spin', 'Expert skaters say if you <b>dance</b> while standing on the frozen <b>Ice Pond</b>, something dizzy happens!']
    ];
    page.innerHTML = `
      <div class="sb-news">
        ${siteHead('community')}
        <div class="sb-paper">
          <div class="sb-nbar"><button class="sb-btn sb-back" data-go="/play">&laquo; Back to the Island</button><button class="sb-btn sb-back" data-go="/">Home</button><marquee scrollamount="3">BREAKING: Cocoa Café runs out of marshmallows for 4 minutes, island panics &bull; Sled Dash record broken AGAIN &bull; Gift Shop restocks Royal Crowns &bull;</marquee></div>
          <div class="sb-mast"><small>Issue #142 &bull; Thursday &bull; FREE</small><h1>${ic('flake', 30)} The Snowball Times ${ic('flake', 30)}</h1><small>"All the news that's fit to freeze" &bull; Weather: Snowy (duh)</small></div>
          <div class="sb-ncols">
            <div class="sb-ncol main">
              <h2>MYSTERY SNOWMAN SPOTTED WINKING</h2>
              <div class="sb-nimg">${waddlerSVG('#e23b4a', { hat: 'beanie', neck: 'redscarf' })}<span>"I swear he winked at me," says local Waddler.</span></div>
              <p>Town Square residents are buzzing after several Waddlers reported that the snowman near the clock tower <i>winked</i> at them. "He also jingled," said Brrrian, 9. "Like coins. In his hat." The Snowman declined to comment, because he is a snowman.</p>
              <h3>Fish Population "Totally Fine," Says Crab</h3>
              <p>A crab living under the Ice Pond insists there is nothing suspicious about all the snipped fishing lines. "Pinch? Me? Never," he said, while pinching.</p>
              <h3>Cocoa Café Hiring!</h3>
              <p>The Café needs speedy servers! Head to the counter and look for the <b>HELP WANTED</b> sign. Tips paid in coins. Aprons not included.</p>
            </div>
            <div class="sb-ncol">
              <div class="sb-secrets"><h2>${ic('secret', 20)} SECRETS <b class="sb-newb">TOP SECRET!</b></h2><p class="sb-sm">Tap a scrambled secret to decode it!</p>
                ${SECRETS.map(([id, t]) => `<div class="sb-sec${found.includes(id) ? ' found' : ''}"><div class="sb-scr">${'▓▒░'.repeat(14)}</div><div class="sb-real">${t}${found.includes(id) ? ' <b class="sb-ok">✔ FOUND!</b>' : ''}</div></div>`).join('')}
                <p class="sb-sm">Secrets found: <b>${found.length}/3</b></p></div>
              <div class="sb-box"><h3>&#9993; Dear Flippy</h3><p><i>Dear Flippy, my snowballs keep missing. Help!</i> — Cold in Cocoa Café</p><p>Dear Cold, try <b>holding your finger down</b> and dragging to aim. Let go to throw! Also, stop throwing them indoors. — Flippy</p></div>
            </div>
            <div class="sb-ncol">
              <div class="sb-box"><h3>${ic('star', 13)} Upcoming Events</h3><ul><li><b>Sat:</b> Sled race-a-thon at Ski Hill</li><li><b>Sun:</b> Dance party in YOUR igloo (buy a jukebox!)</li><li><b>Mon:</b> National Fish Cookie Day</li></ul></div>
              <div class="sb-box"><h3>&hearts; Fashion Watch</h3><p>This season's hottest look: <b>Viking Helmet + Heart Glasses</b>. Bold. Daring. Slightly pointy.</p></div>
              <div class="sb-box joke"><h3>&#9786; Joke Corner</h3><p>What do Waddlers wear on their heads?</p><button class="sb-btn sb-jk">Tell me!</button><p class="sb-punch hidden"><b>Ice caps!</b></p></div>
              <div class="sb-box"><h3>&#9813; Top Scores</h3><p>Sled Dash: <b>${ctx.store.get('hi_sled', 0)}</b><br>Ice Fishing: <b>${ctx.store.get('hi_fish', 0)}</b><br>Cocoa Rush: <b>${ctx.store.get('hi_cocoa', 0)}</b></p></div>
            </div>
          </div>
          <div class="sb-nfoot">The Snowball Times is written by Waddlers, for Waddlers. <a>Submit your art!</a> (Not really, this is a website.)<br>&copy; 2005 Snowball Island | <a data-go="/">Home</a> | <a data-go="/play">Play</a> | <a>Parents</a> | <a>Privacy</a></div>
        </div>
        ${siteFoot()}
      </div>`;
    wireNav(page, ctx);
    page.querySelectorAll('.sb-sec').forEach(s => s.onclick = () => { if (s.classList.contains('open')) return; s.classList.add('open'); ctx.sfx.sparkle(); });
    page.querySelector('.sb-jk').onclick = e => { e.target.remove(); page.querySelector('.sb-punch').classList.remove('hidden'); ctx.sfx.boing(); };
  }

  /* ================= GAME PAGES ================= */
  const GAMES = {
    sled: { title: 'Sled Dash', room: 'ski', bg: '#bfe3ff', color: '#1a4a80', icon: 'sled', how: 'Tap the <b>left</b> or <b>right</b> side to switch lanes. Dodge rocks, trees &amp; snowmen, grab fish, and ride the blue ice for speed!' },
    fish: { title: 'Ice Fishing', room: 'pond', bg: '#1d4f7a', color: '#fff', icon: 'fish', how: '<b>Tap</b> to drop your line, <b>tap again</b> to reel in. Catch fish, skip the boots, and watch out for crabs!' },
    cocoa: { title: 'Cocoa Rush', room: 'cafe', bg: '#6b3a1c', color: '#ffe6b0', icon: 'mug', how: 'Tap <b>Cocoa</b>, then the <b>toppings</b> in the order bubble, then <b>tap the customer</b>. Be quick!' }
  };
  function gamePage(page, ctx) {
    const id = ctx.path.split('/')[2];
    const g = GAMES[id];
    if (!g) { page.innerHTML = '<div class="sb-need"><div class="sb-need-box"><h2>Game not found!</h2><button class="sb-btn" data-go="/">Home</button></div></div>'; return; }
    const back = ROOMS[ctx.params.from] ? ctx.params.from : g.room;
    ctx.setTitle(g.title + ' - Snowball Island');
    const others = Object.keys(GAMES).filter(k => k !== id);
    page.innerHTML = `<div class="sb-gpage">
      <div class="sb-gside">
        <div class="sb-logo mini" data-go="/"><span class="sb-l1">Snowball</span><span class="sb-l2">Island</span></div>
        <button class="sb-btn sb-gback" data-go="/play?room=${back}">&laquo; Back to ${ROOMS[back].name}</button>
        <h1 class="sb-gtitle">${ic(g.icon, 30)}<span>${g.title}</span></h1>
        <div class="sb-bx sb-ghow"><div class="sb-bt">How to Play</div><p>${g.how}</p></div>
        <div class="sb-bx sb-ghi"><div class="sb-bt red">My Stats</div><p>High Score: <b class="sb-gbest">${ctx.store.get('hi_' + id, 0)}</b><br>Coins: ${coinSVG} <b class="sb-gcoins">${S.coins(ctx)}</b></p></div>
      </div>
      <div class="sb-gmain"><div class="sb-frame sb-gframe"><div class="sb-gbox"></div></div></div>
      <div class="sb-gright">
        <div class="sb-bx"><div class="sb-bt">${ic('star', 13)} More Games</div><div class="sb-glist">${others.map(k => `<a data-go="/games/${k}?from=${back}">${ic(GAMES[k].icon, 22)}<span><u>${GAMES[k].title}</u></span></a>`).join('')}</div></div>
        <div class="sb-bx sb-gtip"><div class="sb-bt yel">Did you know?</div><p>Every coin you earn can be spent at the <b>Gift Shop</b> or on <b>igloo furniture</b>!</p></div>
        <div class="sb-gfoot"><a data-nav="parents">Parents</a> | <a data-nav="privacy">Privacy</a><br>&copy; 2005 Snowball Island</div>
      </div>
    </div>`;
    wireNav(page, ctx);
    const me = S.me(ctx) || { name: 'Guest', color: '#2f7fe0' };
    ctx.flash(page.querySelector('.sb-gbox'), { width: 640, height: 400, title: '~ ' + g.title + ' ~', bg: g.bg, color: g.color }).then(stage => {
      const api = {
        me, worn: S.worn(ctx), back,
        finish(score, coins) {
          const hk = 'hi_' + id, best = ctx.store.get(hk, 0);
          const nb = score > best; if (nb) ctx.store.set(hk, score);
          const c = S.addCoins(ctx, coins);
          const gc = page.querySelector('.sb-gcoins'); if (gc) gc.textContent = c;
          const hi = page.querySelector('.sb-gbest'); if (hi) hi.textContent = Math.max(best, score);
          return { best: Math.max(best, score), newBest: nb, total: c };
        },
        overScreen(stage, o) {
          const el = document.createElement('div');
          el.className = 'sb-over';
          el.innerHTML = `<div class="sb-overbox"><h2>${o.title}</h2>${o.lines.map(l => `<p>${l}</p>`).join('')}
            <div class="sb-overcoins">+${o.coins} ${coinSVG}</div>${o.newBest ? '<div class="sb-nb">★ NEW BEST! ★</div>' : ''}
            <div class="sb-overbtns"><button class="sb-btn green big sb-again">Play Again!</button><button class="sb-btn big sb-isl">&laquo; Back to Island</button></div><small class="sb-tcopy">&copy; 2005 Snowball Island</small></div>`;
          stage.appendChild(el);
          el.querySelector('.sb-again').onclick = () => { ctx.sfx.click(); el.remove(); o.again(); };
          el.querySelector('.sb-isl').onclick = () => ctx.go('/play?room=' + back);
          return el;
        }
      };
      ({ sled: sledGame, fish: fishGame, cocoa: cocoaGame })[id](stage, ctx, api);
    });
  }
  function titleScreen(stage, ctx, o) {
    const el = document.createElement('div');
    el.className = 'sb-title ' + (o.cls || '');
    el.innerHTML = `<h2>${o.title}</h2><div class="sb-tw">${o.art || ''}</div><p>${o.how}</p><button class="sb-btn orange big sb-go">&#9658; START!</button><small class="sb-tcopy">&copy; 2005 Snowball Island &bull; Made with FlashPlay 6</small>`;
    stage.appendChild(el);
    el.querySelector('.sb-go').onclick = (e) => { e.stopPropagation(); ctx.sfx.pop(); el.remove(); o.start(); };
  }

  function makeCanvas(stage) {
    stage.classList.add('sbg-snowball');
    const cv = document.createElement('canvas'); cv.width = 640; cv.height = 400; cv.className = 'sb-cv';
    stage.appendChild(cv);
    return [cv, cv.getContext('2d')];
  }
  const EMO_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  function emo(g, ch, x, y, size, flip) {
    g.save(); g.translate(x, y); if (flip) g.scale(-1, 1);
    g.fillStyle = '#000'; g.font = `${size}px ${EMO_FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(ch, 0, 0); g.restore();
  }
  function outlineText(g, t, x, y, size, fill, stroke, align) {
    g.font = `${size}px "Luckiest Guy", "Arial Black", sans-serif`; g.textAlign = align || 'center'; g.textBaseline = 'middle';
    g.lineWidth = Math.max(3, size / 6); g.strokeStyle = stroke || '#000'; g.lineJoin = 'miter'; g.miterLimit = 2; g.strokeText(t, x, y); g.fillStyle = fill || '#fff'; g.fillText(t, x, y);
  }
  // a chunky Flash HUD plate: rounded, dark outline, white rim, glossy top half
  function hudBox(g, x, y, w, h, fill) {
    const r = Math.min(10, h / 2);
    roundRect(g, x, y, w, h, r); g.fillStyle = fill; g.fill();
    roundRect(g, x + 3, y + 3, w - 6, h / 2 - 3, r / 2); g.fillStyle = 'rgba(255,255,255,.22)'; g.fill();
    roundRect(g, x, y, w, h, r); g.lineWidth = 3; g.strokeStyle = '#06244f'; g.stroke();
    roundRect(g, x + 2.5, y + 2.5, w - 5, h - 5, r - 2); g.lineWidth = 1.5; g.strokeStyle = '#fff'; g.stroke();
  }
  const ORD = ['1st', '2nd', '3rd', '4th'];

  /* ================= SLED DASH ================= */
  function sledGame(stage, ctx, api) {
    const [cv, g] = makeCanvas(stage);
    const sfx = ctx.sfx;
    const img = waddlerImg(api.me.color, api.worn);
    const LANES = [148, 234, 320, 406, 492], L = 7600, PY = 112;
    let st, running = false;
    const rivalsDef = NPCS.slice().sort(() => Math.random() - .5).slice(0, 3);
    function reset() {
      st = { d: 0, v: 0, lane: 2, px: LANES[2], objs: [], next: 300, fish: 0, crash: 0, stun: 0, boost: 0, t: 0, count: 3.2, parts: [], texts: [], done: false, crashes: 0,
        rivals: rivalsDef.map((n, i) => ({ n, img: waddlerImg(n.color, n.worn), d: 0, base: 280 + i * 24, lane: [0, 1, 3, 4][i + (Math.random() < .5 ? 1 : 0)] || 4, x: 0, nextLane: rnd(1, 3) })) };
      st.rivals.forEach(r => r.x = LANES[r.lane]);
    }
    reset();
    function steer(dir) { if (!running || st.done || st.count > 0.6) return; const nl = clamp(st.lane + dir, 0, 4); if (nl !== st.lane) { st.lane = nl; sfx.tone(700 + dir * 60, 0.05, { type: 'sine', vol: 0.07 }); } }
    cv.addEventListener('pointerdown', e => { const p = ctx.toLocal(cv, e); steer(p.x < 320 ? -1 : 1); });
    ctx.on(document, 'keydown', e => { if (e.key === 'ArrowLeft') steer(-1); if (e.key === 'ArrowRight') steer(1); });
    function spawn() {
      const prog = st.d / L;
      const lanes = [0, 1, 2, 3, 4].sort(() => Math.random() - .5);
      const nObs = prog > 0.4 && Math.random() < 0.15 + prog * 0.45 ? 2 : 1; // single obstacles only in the gentle opening
      for (let i = 0; i < nObs; i++) st.objs.push({ t: pick(['rock', 'tree', 'tree', 'rock', 'snowman']), lane: lanes[i], y: 440 });
      if (Math.random() < .65) st.objs.push({ t: 'fish', lane: lanes[nObs], y: 440 + rnd(-20, 40) });
      if (Math.random() < .12) st.objs.push({ t: 'boost', lane: lanes[nObs + 1], y: 440 });
      st.next = st.d + (prog < 0.4 ? rnd(270, 340) : rnd(185, 255) - prog * 40);
    }
    function burst(x, y, n, col) { for (let i = 0; i < n; i++) st.parts.push({ x, y, vx: rnd(-140, 140), vy: rnd(-160, 40), life: rnd(.4, .8), c: col || '#fff', r: rnd(2, 5) }); }
    function place() { return 1 + st.rivals.filter(r => r.d > st.d).length; }
    function finish() {
      st.done = true; running = false;
      const pl = place();
      const coins = st.fish * 2 + [40, 25, 15, 5][pl - 1];
      const score = st.fish * 10 + (4 - pl) * 100 + Math.max(0, 300 - Math.round(st.t) * 5);
      if (pl === 1) { sfx.win(); ctx.award('sled', '🛷', 'Sled Dash Champ'); } else sfx.ding();
      const r = api.finish(score, coins);
      api.overScreen(stage, { title: pl === 1 ? '★ YOU WON! ★' : `You finished ${ORD[pl - 1]}!`, lines: [`Time: <b>${st.t.toFixed(1)}s</b> &nbsp; Fish: <b>${st.fish}</b> 🐟 &nbsp; Crashes: <b>${st.crashes}</b>`, `Score: <b>${score}</b> (best ${r.best})`], coins, newBest: r.newBest, again: () => { reset(); running = true; } });
    }
    ctx.raf((dt) => {
      if (running && !st.done) {
        st.t += st.count > 0 ? 0 : dt;
        if (st.count > 0) { const c0 = Math.ceil(st.count); st.count -= dt; const c1 = Math.ceil(st.count); if (c1 !== c0) c1 > 0 ? sfx.tone(600, 0.15, { type: 'square', vol: .08 }) : sfx.tone(1200, 0.3, { type: 'square', vol: .08 }); }
        else {
          const prog = st.d / L;
          let target = 250 + prog * 220;
          if (st.boost > 0) { st.boost -= dt; target *= 1.55; }
          if (st.stun > 0) { st.stun -= dt; target = 90; }
          st.v += (target - st.v) * Math.min(1, dt * (st.stun > 0 ? 8 : 1.6));
          st.d += st.v * dt;
          for (const r of st.rivals) {
            r.d += (r.base + 50 * prog + Math.sin(st.t * 0.7 + r.base) * 30) * dt;
            r.nextLane -= dt; if (r.nextLane <= 0) { r.lane = clamp(r.lane + pick([-1, 1]), 0, 4); r.nextLane = rnd(1, 3); }
            r.x += (LANES[r.lane] - r.x) * Math.min(1, dt * 5);
          }
          if (st.d >= st.next && st.d < L - 500) spawn();
          for (let i = st.objs.length - 1; i >= 0; i--) {
            const o = st.objs[i]; o.y -= st.v * dt;
            if (o.y < -60) { st.objs.splice(i, 1); continue; }
            if (o.hit) continue;
            const good = o.t === 'fish' || o.t === 'boost';
            if (Math.abs(LANES[o.lane] - st.px) < (good ? 50 : 32) && Math.abs(o.y - (PY + 8)) < (good ? 34 : 20)) {
              if (o.t === 'fish') { o.hit = true; st.objs.splice(i, 1); st.fish++; sfx.coin(); burst(st.px, PY, 8, '#ffd43b'); st.texts.push({ x: st.px, y: PY - 30, t: '+1 🐟', life: 1 }); }
              else if (o.t === 'boost') { o.hit = true; st.boost = 1.4; sfx.whoosh(); sfx.tone(400, 0.3, { type: 'sawtooth', slide: 1200, vol: 0.06 }); st.texts.push({ x: st.px, y: PY - 30, t: 'ZOOM!', life: 1 }); }
              else if (st.stun <= 0) { o.hit = true; st.stun = st.d / L < 0.4 ? 0.6 : 0.85; st.crashes++; st.v *= 0.3; sfx.hit(); burst(st.px, PY + 10, 16, '#fff'); st.texts.push({ x: st.px, y: PY - 30, t: pick(['OUCH!', 'BONK!', 'OOF!']), life: 1 }); }
            }
          }
          if (st.d >= L) finish();
        }
        st.px += (LANES[st.lane] - st.px) * Math.min(1, dt * 14);
      }
      for (let i = st.parts.length - 1; i >= 0; i--) { const p = st.parts[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; if (p.life <= 0) st.parts.splice(i, 1); }
      for (let i = st.texts.length - 1; i >= 0; i--) { const t = st.texts[i]; t.life -= dt; t.y -= 40 * dt; if (t.life <= 0) st.texts.splice(i, 1); }
      draw();
    });
    function draw() {
      const off = st.d % 80;
      g.fillStyle = '#f2f8ff'; g.fillRect(0, 0, 640, 400);
      // slope texture
      g.strokeStyle = '#dde9f6'; g.lineWidth = 2;
      for (let y = -off; y < 400; y += 80) { g.beginPath(); g.moveTo(110, y + 30); g.quadraticCurveTo(320, y + 50, 530, y + 30); g.stroke(); }
      g.strokeStyle = 'rgba(180,205,230,.5)'; g.setLineDash([10, 14]); g.lineDashOffset = st.d % 24;
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(191 + i * 86, 0); g.lineTo(191 + i * 86, 400); g.stroke(); }
      g.setLineDash([]);
      // edges
      g.fillStyle = '#e3eef9'; g.fillRect(0, 0, 100, 400); g.fillRect(540, 0, 100, 400);
      g.fillStyle = '#c4dcf2'; g.fillRect(96, 0, 6, 400); g.fillRect(538, 0, 6, 400);
      const toff = st.d % 70;
      for (let y = -toff - 20; y < 440; y += 70) { emo(g, '🌲', 40 + ((y + st.d) % 3) * 6, y, 40); emo(g, '🌲', 600 - ((y + st.d) % 2) * 8, y + 30, 40); }
      // finish line
      const fy = PY + (L - st.d);
      if (fy < 440) {
        for (let i = 0; i < 22; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? '#222' : '#fff'; g.fillRect(102 + i * 20, fy + j * 10, 20, 10); }
        g.fillStyle = '#e8384f'; g.fillRect(100, fy - 40, 8, 60); g.fillRect(532, fy - 40, 8, 60);
        outlineText(g, 'FINISH', 320, fy - 24, 26, '#ffd43b', '#c0262f');
      }
      // objects
      for (const o of st.objs) {
        const x = LANES[o.lane];
        if (o.t === 'boost') { g.fillStyle = 'rgba(95,194,255,.75)'; g.beginPath(); g.ellipse(x, o.y, 36, 18, 0, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); emo(g, '⚡', x, o.y, 22); }
        else if (o.t === 'fish') { const b = Math.sin(st.t * 6 + o.y) * 3; emo(g, '🐟', x, o.y + b, 30); }
        else { g.fillStyle = 'rgba(30,60,100,.15)'; g.beginPath(); g.ellipse(x, o.y + 16, 24, 7, 0, 0, 7); g.fill(); emo(g, o.t === 'rock' ? '🪨' : o.t === 'tree' ? '🌲' : '⛄', x, o.y - (o.t === 'tree' ? 10 : 0), o.t === 'tree' ? 50 : 40); }
      }
      // rivals
      for (const r of st.rivals) { const y = PY + (r.d - st.d); if (y > -60 && y < 460) drawSledder(r.x, y, r.img, 0, r.n.name, 0.85); }
      // player
      const tilt = (LANES[st.lane] - st.px) * -0.006 + (st.stun > 0 ? Math.sin(st.t * 40) * 0.4 : 0);
      if (st.boost > 0) { for (let i = 0; i < 3; i++) { g.strokeStyle = 'rgba(95,194,255,.6)'; g.lineWidth = 3; g.beginPath(); g.moveTo(st.px - 20 + i * 20, PY - 40); g.lineTo(st.px - 20 + i * 20, PY - 70 - Math.random() * 20); g.stroke(); } }
      drawSledder(st.px, PY, img, tilt, null, 1);
      for (const p of st.parts) { g.globalAlpha = Math.min(1, p.life * 2); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      for (const t of st.texts) { g.globalAlpha = Math.min(1, t.life * 2); outlineText(g, t.t, t.x, t.y, 22, '#fff'); }
      g.globalAlpha = 1;
      // HUD
      hudBox(g, 8, 8, 150, 34, '#003399');
      emo(g, '🐟', 28, 25, 20); outlineText(g, 'x ' + st.fish, 46, 26, 20, '#fff', '#000', 'left');
      outlineText(g, (st.t).toFixed(1) + 's', 140, 26, 16, '#99ffff', '#000', 'right');
      const pl = place();
      hudBox(g, 482, 8, 110, 34, '#003399');
      outlineText(g, ORD[pl - 1] + ' place', 537, 26, 18, pl === 1 ? '#ffcc00' : '#fff', '#000');
      // progress
      hudBox(g, 606, 50, 22, 330, '#ffffff');
      g.fillStyle = '#222'; g.fillRect(608, 372, 18, 4);
      st.rivals.forEach(r => { const yy = 60 + clamp(r.d / L, 0, 1) * 310; g.fillStyle = r.n.color; g.beginPath(); g.arc(617, yy, 6, 0, 7); g.fill(); });
      const yy = 60 + clamp(st.d / L, 0, 1) * 310; g.fillStyle = api.me.color; g.beginPath(); g.arc(617, yy, 9, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke();
      if (running && !st.done) for (const [px, dir] of [[50, -1], [590, 1]]) {
        hudBox(g, px - 38, 300, 76, 76, '#ffcc00');
        g.fillStyle = '#cc0000'; g.strokeStyle = '#000'; g.lineWidth = 3; g.beginPath(); g.moveTo(px + dir * 22, 338); g.lineTo(px - dir * 16, 316); g.lineTo(px - dir * 16, 360); g.closePath(); g.fill(); g.stroke();
      }
      if (running && st.count > 0) { const n = Math.ceil(st.count); outlineText(g, n > 0 && st.count > 0.2 ? String(Math.min(3, n)) : 'GO!', 320, 230, 70, '#ffd43b', '#c0262f'); }
      if (!running && !st.done) { /* title is DOM */ }
    }
    function drawSledder(x, y, im, tilt, name, s) {
      g.save(); g.translate(x, y); g.rotate(tilt); g.scale(s, s);
      g.fillStyle = 'rgba(30,60,100,.18)'; g.beginPath(); g.ellipse(0, 26, 34, 9, 0, 0, 7); g.fill();
      g.fillStyle = '#c0262f'; roundRect(g, -30, 8, 60, 20, 8); g.fill();
      g.fillStyle = '#e8384f'; roundRect(g, -28, 6, 56, 14, 7); g.fill();
      g.strokeStyle = '#8a522a'; g.lineWidth = 3; g.beginPath(); g.moveTo(-30, 30); g.lineTo(28, 30); g.quadraticCurveTo(38, 30, 36, 18); g.stroke();
      if (im.complete && im.naturalWidth) g.drawImage(im, -26, -50, 52, 73);
      g.restore();
      if (name) { g.font = 'bold 10px Verdana, Arial, sans-serif'; g.textAlign = 'center'; const w = g.measureText(name).width + 8; g.fillStyle = '#fff'; g.fillRect(x - w / 2, y + 36, w, 14); g.strokeStyle = '#000'; g.lineWidth = 1; g.strokeRect(x - w / 2 + .5, y + 36.5, w - 1, 13); g.fillStyle = '#000'; g.fillText(name, x, y + 44); }
    }
    titleScreen(stage, ctx, { title: 'Sled Dash', art: waddlerSVG(api.me.color, api.worn), how: 'Race 3 Waddlers down Ski Hill!<br><b>Tap left / right</b> to switch lanes. Dodge 🪨 🌲 ⛄, grab 🐟, ride ⚡ ice!', start: () => { reset(); running = true; } });
    draw();
  }
  function roundRect(g, x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }

  /* ================= ICE FISHING ================= */
  function fishGame(stage, ctx, api) {
    const [cv, g] = makeCanvas(stage);
    const sfx = ctx.sfx;
    const img = waddlerImg(api.me.color, Object.assign({}, api.worn));
    const HX = 330, TOP = 128, TIME = 60;
    let st, running = false;
    const TYPES = {
      small: { ch: '🐟', size: 34, coins: 1, sp: [60, 110], w: 34, label: '+1' },
      big: { ch: '🐠', size: 42, coins: 2, sp: [90, 140], w: 40, label: '+2' },
      gold: { ch: '🐟', size: 38, coins: 6, sp: [170, 210], w: 36, label: '+6 GOLDEN!', gold: true },
      boot: { ch: '👢', size: 30, coins: 0, sp: [30, 50], w: 30, label: 'Just a boot...' },
      crab: { ch: '🦀', size: 34, coins: 0, sp: [40, 75], w: 36, crab: true }
    };
    function reset() { st = { t: TIME, coins: 0, fish: 0, worms: 3, hookY: TOP, mode: 'idle', caught: null, ents: [], spawn: 0.2, parts: [], texts: [], bubbles: [], jump: 0, snip: 0, over: false }; for (let i = 0; i < 6; i++) addFish(true); addCrab(); st.crabs = 1; }
    function addFish(anywhere) {
      const r = Math.random();
      const type = r < .06 ? 'gold' : r < .2 ? 'boot' : r < .45 ? 'big' : 'small';
      const T = TYPES[type], dir = Math.random() < .5 ? 1 : -1;
      st.ents.push({ type, T, x: anywhere ? rnd(40, 600) : (dir > 0 ? -30 : 670), y: rnd(170, type === 'boot' ? 330 : 345), vx: dir * rnd(...T.sp), wob: Math.random() * 6 });
    }
    function addCrab() { const dir = Math.random() < .5 ? 1 : -1; st.ents.push({ type: 'crab', T: TYPES.crab, x: rnd(20, 620), y: rnd(368, 382), vx: dir * rnd(...TYPES.crab.sp), wob: 0 }); }
    function tap() {
      if (!running || st.over) return;
      if (st.mode === 'idle') { st.mode = 'drop'; sfx.tone(900, 0.12, { type: 'sine', slide: 300, vol: 0.1 }); }
      else if (st.mode === 'drop') { st.mode = 'reel'; sfx.click(); }
    }
    cv.addEventListener('pointerdown', tap);
    ctx.on(document, 'keydown', e => { if (e.key === ' ' || e.key === 'ArrowDown') { e.preventDefault(); tap(); } });
    function burst(x, y, n, c) { for (let i = 0; i < n; i++) st.parts.push({ x, y, vx: rnd(-120, 120), vy: rnd(-160, 20), life: rnd(.4, .9), c, r: rnd(2, 4) }); }
    function end() {
      st.over = true; running = false;
      const score = st.coins;
      if (st.fish >= 10) ctx.award('fish', '🎣', 'Master Angler');
      score > 0 ? sfx.win() : sfx.lose();
      const r = api.finish(score, st.coins);
      api.overScreen(stage, { title: st.worms <= 0 ? 'Out of worms!' : "Time's up!", lines: [`You caught <b>${st.fish}</b> fish! ${st.fish >= 10 ? '<b>★ Master Angler! ★</b>' : ''}`, `Score: <b>${score}</b> (best ${r.best})`], coins: st.coins, newBest: r.newBest, again: () => { reset(); running = true; } });
    }
    ctx.raf((dt, now) => {
      if (running && !st.over) {
        st.t -= dt; if (st.t <= 0) { st.t = 0; end(); }
        if (st.crabs < 2 && st.t < TIME - 25) { addCrab(); st.crabs = 2; } // second crab only after a gentle start
        st.spawn -= dt; if (st.spawn <= 0) { st.spawn = rnd(0.7, 1.4); if (st.ents.filter(e => e.type !== 'crab').length < 9) addFish(); }
        if (st.snip > 0) { st.snip -= dt; if (st.snip <= 0) { st.mode = 'idle'; st.hookY = TOP; } }
        else if (st.mode === 'drop') { st.hookY += 210 * dt; if (st.hookY >= 388) { st.hookY = 388; st.mode = 'reel'; } }
        else if (st.mode === 'reel') {
          st.hookY -= (st.caught ? 230 : 320) * dt;
          if (st.hookY <= TOP) {
            st.hookY = TOP; st.mode = 'idle';
            if (st.caught) {
              const c = st.caught; st.caught = null;
              if (c.T.coins) { st.coins += c.T.coins; st.fish++; sfx.coin(); if (c.T.gold) { sfx.sparkle(); burst(HX, TOP - 20, 24, '#ffd43b'); } burst(HX, TOP - 10, 10, '#bfe9ff'); st.jump = 0.5; }
              else { sfx.boing(); }
              st.texts.push({ x: HX, y: TOP - 40, t: c.T.label, life: 1.2, c: c.T.gold ? '#ffd43b' : c.T.coins ? '#fff' : '#ccc' });
            }
          }
        }
        for (let i = st.ents.length - 1; i >= 0; i--) {
          const e = st.ents[i];
          if (e === st.caught) { e.x = HX; e.y = st.hookY + 14; continue; }
          e.x += e.vx * dt; e.wob += dt * 5;
          if (e.type === 'crab') { if (e.x < 20 || e.x > 620) e.vx *= -1; }
          else if (e.x < -50 || e.x > 690) { st.ents.splice(i, 1); continue; }
          const reach = e.T.crab ? [e.T.w / 2, 12] : [e.T.w / 2 + 12, 22]; // generous for fish, stingy for crabs
          if (st.mode === 'drop' && !st.caught && st.snip <= 0 && Math.abs(e.x - HX) < reach[0] && Math.abs(e.y - (st.hookY + 6)) < reach[1]) {
            if (e.T.crab) {
              st.worms--; st.snip = 0.7; st.mode = 'snip'; sfx.hit(); sfx.tone(1500, 0.08, { type: 'square', vol: .1, delay: .05 });
              st.texts.push({ x: HX, y: st.hookY - 20, t: 'SNIP! -1 worm', life: 1.2, c: '#ff6b6b' }); burst(HX, st.hookY, 10, '#ff6b6b');
              if (st.worms <= 0) { end(); }
            } else { st.caught = e; st.mode = 'reel'; sfx.tone(400, 0.12, { type: 'square', slide: 900, vol: 0.08 }); }
          }
        }
        st.jump = Math.max(0, st.jump - dt);
      }
      if (Math.random() < 0.08) st.bubbles.push({ x: rnd(0, 640), y: 400, r: rnd(2, 5) });
      for (let i = st.bubbles.length - 1; i >= 0; i--) { const b = st.bubbles[i]; b.y -= 40 * dt; b.x += Math.sin(now / 300 + i) * 0.3; if (b.y < TOP) st.bubbles.splice(i, 1); }
      for (let i = st.parts.length - 1; i >= 0; i--) { const p = st.parts[i]; p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; if (p.life <= 0) st.parts.splice(i, 1); }
      for (let i = st.texts.length - 1; i >= 0; i--) { const t = st.texts[i]; t.life -= dt; t.y -= 30 * dt; if (t.life <= 0) st.texts.splice(i, 1); }
      draw(now);
    });
    function draw(now) {
      // sky + ice
      let gr = g.createLinearGradient(0, 0, 0, 110); gr.addColorStop(0, '#7cc4ff'); gr.addColorStop(1, '#e3f5ff');
      g.fillStyle = gr; g.fillRect(0, 0, 640, 110);
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(0, 96); g.quadraticCurveTo(320, 80, 640, 96); g.lineTo(640, 130); g.lineTo(0, 130); g.fill();
      gr = g.createLinearGradient(0, 120, 0, 400); gr.addColorStop(0, '#3f9fd8'); gr.addColorStop(.5, '#1d5f9a'); gr.addColorStop(1, '#0c2c55');
      g.fillStyle = gr; g.fillRect(0, 122, 640, 278);
      g.fillStyle = '#d6e8f7'; g.fillRect(0, 112, 640, 14);
      g.fillStyle = '#0c2c55'; g.beginPath(); g.ellipse(HX, 116, 30, 7, 0, 0, 7); g.fill();
      // light rays
      g.fillStyle = 'rgba(255,255,255,.05)';
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(80 + i * 160 + Math.sin(now / 2000 + i) * 20, 126); g.lineTo(140 + i * 160, 126); g.lineTo(60 + i * 160, 400); g.lineTo(10 + i * 160, 400); g.fill(); }
      // seabed
      g.fillStyle = '#2a3f5c'; g.beginPath(); g.moveTo(0, 390); for (let x = 0; x <= 640; x += 40) g.quadraticCurveTo(x + 20, 380 + (x % 80 ? 4 : -4), x + 40, 390); g.lineTo(640, 400); g.lineTo(0, 400); g.fill();
      for (const b of st.bubbles) { g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 1; g.beginPath(); g.arc(b.x, b.y, b.r, 0, 7); g.stroke(); }
      // hut decoration
      emo(g, '🌲', 40, 70, 44); emo(g, '🌲', 590, 66, 50); emo(g, '🪣', 410, 100, 26);
      // waddler + rod
      const jy = st.jump > 0 ? -Math.sin(st.jump / 0.5 * Math.PI) * 18 : 0;
      if (img.complete && img.naturalWidth) g.drawImage(img, 240, 36 + jy, 56, 79);
      g.strokeStyle = '#8a522a'; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.moveTo(286, 82 + jy); g.lineTo(HX, 30); g.stroke();
      // line + hook
      const hy = st.snip > 0 ? TOP + (st.hookY - TOP) * (st.snip / 0.7) : st.hookY;
      g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(HX, 30); g.lineTo(HX, st.snip > 0 ? hy - 30 : hy); g.stroke();
      if (st.snip <= 0) {
        g.strokeStyle = '#ccd'; g.lineWidth = 2.5; g.beginPath(); g.arc(HX - 5, hy + 4, 6, 0, Math.PI); g.stroke();
        if (!st.caught) { g.fillStyle = '#ff8fa0'; g.beginPath(); g.ellipse(HX - 5, hy + 8, 4, 3, 0, 0, 7); g.fill(); }
      }
      // ents
      for (const e of st.ents) {
        const bob = e.type === 'crab' ? 0 : Math.sin(e.wob) * 3;
        const drawE = () => {
          if (e === st.caught) { g.save(); g.translate(e.x, e.y); g.rotate(-Math.PI / 2 * Math.sign(e.vx || 1)); emo(g, e.T.ch, 0, 0, e.T.size, e.vx > 0); g.restore(); }
          else emo(g, e.T.ch, e.x, e.y + bob, e.T.size, e.vx > 0 && e.type !== 'crab' && e.type !== 'boot');
        };
        if (e.T.gold) { g.save(); g.shadowColor = '#ffd43b'; g.shadowBlur = 18; drawE(); drawE(); g.restore(); emo(g, '✨', e.x + 14, e.y - 12 + bob, 14); emo(g, '👑', e.x, e.y - 18 + bob, 14); }
        else drawE();
      }
      for (const p of st.parts) { g.globalAlpha = Math.min(1, p.life * 2); g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      for (const t of st.texts) { g.globalAlpha = Math.min(1, t.life * 2); outlineText(g, t.t, t.x, t.y, 20, t.c); }
      g.globalAlpha = 1;
      // HUD
      hudBox(g, 8, 8, 196, 34, '#000066');
      emo(g, '🪙', 26, 25, 18); outlineText(g, String(st.coins), 42, 26, 18, '#ffcc00', '#000', 'left'); emo(g, '🐟', 110, 25, 18); outlineText(g, String(st.fish), 126, 26, 18, '#fff', '#000', 'left');
      hudBox(g, 448, 8, 184, 34, '#000066');
      emo(g, '⏱️', 466, 25, 16); outlineText(g, String(Math.ceil(st.t)), 480, 26, 18, st.t < 10 ? '#ff6666' : '#fff', '#000', 'left');
      for (let i = 0; i < 3; i++) { g.globalAlpha = i < st.worms ? 1 : .25; emo(g, '🪱', 556 + i * 24, 25, 20); }
      g.globalAlpha = 1;
      if (running && st.mode === 'idle' && !st.caught && st.t > TIME - 6) outlineText(g, 'TAP to drop your line!', 320, 160, 22, '#ffcc00', '#000');
    }
    reset();
    titleScreen(stage, ctx, { title: 'Ice Fishing', cls: 'dark', art: waddlerSVG(api.me.color, api.worn), how: '<b>Tap</b> to drop your line. <b>Tap again</b> to reel in early.<br>🐟 = 1 coin, 🐠 = 2, golden fish = 6! Skip the 👢, and keep away from 🦀 crabs — they snip your line!', start: () => { reset(); running = true; } });
    draw(0);
  }

  /* ================= COCOA RUSH ================= */
  const TOPS = [['marsh', 'Marshmallows'], ['whip', 'Whipped Cream'], ['sprink', 'Sprinkles'], ['cookie', 'Fish Cookie']];
  function mugSVG(o) {
    o = o || {};
    const cup = o.cocoa === false ? '' : `<path d="M10 22 L50 22 L46 56 Q30 60 14 56Z" fill="#fff" stroke="#9ab" stroke-width="2"/><path d="M48 28 Q60 28 58 40 Q56 48 46 46" fill="none" stroke="#fff" stroke-width="5"/><path d="M48 28 Q60 28 58 40 Q56 48 46 46" fill="none" stroke="#9ab" stroke-width="1.2"/><ellipse cx="30" cy="23" rx="20" ry="5" fill="#6b3a1c"/><path d="M14 40 Q30 44 47 40" stroke="#e8384f" stroke-width="3" fill="none"/>`;
    return `<svg viewBox="0 0 64 62" class="sb-mug">
      ${o.cookie ? '<g><circle cx="52" cy="50" r="10" fill="#d9a05b" stroke="#8a5a2b" stroke-width="1.5"/><circle cx="49" cy="47" r="1.6" fill="#5a3418"/><circle cx="55" cy="51" r="1.6" fill="#5a3418"/><circle cx="50" cy="54" r="1.4" fill="#5a3418"/></g>' : ''}
      ${cup}
      ${o.whip ? '<path d="M12 23 Q10 14 18 14 Q18 6 26 8 Q30 0 36 7 Q44 5 43 13 Q51 14 48 23Z" fill="#fffdf6" stroke="#d6cfc0" stroke-width="1.5"/>' : ''}
      ${o.marsh ? `<g stroke="#d6cfc0" stroke-width="1"><rect x="16" y="${o.whip ? 6 : 14}" width="9" height="8" rx="2" fill="#fff" transform="rotate(-12 20 ${o.whip ? 10 : 18})"/><rect x="27" y="${o.whip ? 3 : 12}" width="9" height="8" rx="2" fill="#ffd0e4"/><rect x="37" y="${o.whip ? 6 : 14}" width="9" height="8" rx="2" fill="#fff" transform="rotate(14 41 ${o.whip ? 10 : 18})"/></g>` : ''}
      ${o.sprink ? `<g stroke-width="2.4" stroke-linecap="round">${[[17, 0, '#e8384f'], [24, -3, '#2f7fe0'], [31, 0, '#57c43a'], [38, -4, '#ffd43b'], [44, 0, '#ff6fb5'], [21, 3, '#8a4fe0'], [35, 2, '#ff8a1f']].map(([x, dy, c]) => `<path d="M${x} ${(o.whip || o.marsh ? 10 : 21) + dy} l2.5 -1.5" stroke="${c}"/>`).join('')}</g>` : ''}
    </svg>`;
  }
  function cocoaGame(stage, ctx, api) {
    stage.classList.add('sbg-snowball');
    const sfx = ctx.sfx;
    const root = document.createElement('div'); root.className = 'sb-cr';
    root.innerHTML = `<div class="sb-crwall"><div class="sb-crwin"></div><div class="sb-crwin r"></div><div class="sb-crsign">COCOA CAFÉ</div></div>
      <div class="sb-crhud"><span class="sb-crt">TIME 75</span><span class="sb-crc">${coinSVG} 0</span><span class="sb-crs">Served: 0</span><span class="sb-crh"></span></div>
      <div class="sb-seats">${[0, 1, 2, 3].map(i => `<div class="sb-seat" data-s="${i}"></div>`).join('')}</div>
      <div class="sb-counter"></div>
      <div class="sb-station">
        <div class="sb-crtray"><div class="sb-traymug"></div><small>Your Tray</small></div>
        <div class="sb-ingr"><button class="sb-ing" data-k="cocoa">${mugSVG({})}<small>Cocoa</small></button>${TOPS.map(([k, n]) => `<button class="sb-ing" data-k="${k}">${mugSVG({ cocoa: false, [k]: true }).replace('viewBox="0 0 64 62"', 'viewBox="' + (k === 'cookie' ? '38 36 28 28' : k === 'marsh' ? '12 9 38 18' : k === 'sprink' ? '12 14 38 12' : '8 2 44 24') + '"')}<small>${n}</small></button>`).join('')}</div>
        <button class="sb-trash">${ic('trash', 34)}<small>Trash</small></button>
      </div>`;
    stage.appendChild(root);
    const seatsEl = [...root.querySelectorAll('.sb-seat')], trayEl = root.querySelector('.sb-traymug');
    const hudT = root.querySelector('.sb-crt'), hudC = root.querySelector('.sb-crc'), hudS = root.querySelector('.sb-crs'), hudH = root.querySelector('.sb-crh');
    const DUR = 75;
    let st, running = false;
    function reset() {
      st = { t: DUR, coins: 0, served: 0, hearts: 3, tray: null, seats: [null, null, null, null], spawn: 0.5, over: false, combo: 0 };
      seatsEl.forEach(s => s.innerHTML = ''); paintTray(); paintHud();
    }
    function paintTray() { trayEl.innerHTML = st.tray ? mugSVG(st.tray) : '<span class="sb-crempty">empty</span>'; trayEl.classList.remove('pop'); void trayEl.offsetWidth; trayEl.classList.add('pop'); }
    function paintHud() { hudT.textContent = 'TIME ' + Math.ceil(st.t); hudC.innerHTML = coinSVG + ' ' + st.coins; hudS.textContent = 'Served: ' + st.served; hudH.innerHTML = '<b>' + '&hearts;'.repeat(st.hearts) + '</b><i>' + '&hearts;'.repeat(3 - st.hearts) + '</i>'; }
    function newCustomer(i) {
      const n = pick(NPCS);
      const prog = 1 - st.t / DUR;
      const k = Math.min(3, Math.floor(Math.random() * (1.6 + prog * 2.6)));
      const order = { cocoa: true };
      TOPS.map(t => t[0]).sort(() => Math.random() - .5).slice(0, k).forEach(t => order[t] = true);
      const pat = 24 - prog * 13; // very patient early customers
      const c = { n, order, pat, max: pat, leaving: false };
      st.seats[i] = c;
      seatsEl[i].innerHTML = `<div class="sb-cust in"><div class="sb-order">${mugSVG(order)}<div class="sb-patw"><div></div></div></div><div class="sb-cw">${waddlerSVG(n.color, n.worn)}</div><div class="sb-cname">${esc(n.name)}</div></div>`;
      c.el = seatsEl[i].firstChild; c.bar = c.el.querySelector('.sb-patw div');
      sfx.tone(880, 0.08, { type: 'sine', vol: .1 }); sfx.tone(1320, 0.1, { type: 'sine', vol: .08, delay: .08 });
    }
    function leave(i, happy) {
      const c = st.seats[i]; if (!c || c.leaving) return;
      c.leaving = true;
      c.el.classList.add(happy ? 'happy' : 'mad');
      const say = document.createElement('div'); say.className = 'sb-csay'; say.textContent = happy ? pick(['Yum!', 'Thanks!!', 'Perfect!', 'Mmm!', 'You rock!']) : pick(['Too slow!', 'Hmph!', 'Forget it!']);
      c.el.appendChild(say);
      ctx.timeout(() => { if (st.seats[i] === c) { st.seats[i] = null; seatsEl[i].innerHTML = ''; } }, 900);
    }
    function same(a, b) { return ['marsh', 'whip', 'sprink', 'cookie'].every(k => !!a[k] === !!b[k]); }
    function floater(el, txt, cls) { const f = document.createElement('div'); f.className = 'sb-crf ' + (cls || ''); f.innerHTML = txt; el.appendChild(f); ctx.timeout(() => f.remove(), 900); }
    root.querySelector('.sb-ingr').addEventListener('pointerdown', e => {
      const b = e.target.closest('.sb-ing'); if (!b || !running) return;
      const k = b.dataset.k;
      b.classList.remove('tap'); void b.offsetWidth; b.classList.add('tap');
      if (k === 'cocoa') { if (st.tray) { sfx.error(); floater(root.querySelector('.sb-crtray'), 'Already have a mug!'); return; } st.tray = { cocoa: true }; sfx.tone(300, 0.25, { type: 'sine', slide: 600, vol: .12 }); }
      else { if (!st.tray) { sfx.error(); floater(root.querySelector('.sb-crtray'), 'Pour cocoa first!'); return; } if (st.tray[k]) { sfx.error(); return; } st.tray[k] = true; sfx.pop(); }
      paintTray();
    });
    root.querySelector('.sb-trash').addEventListener('pointerdown', () => { if (!running || !st.tray) return; st.tray = null; sfx.whoosh(); paintTray(); });
    root.querySelector('.sb-seats').addEventListener('pointerdown', e => {
      const s = e.target.closest('.sb-seat'); if (!s || !running) return;
      const i = +s.dataset.s, c = st.seats[i]; if (!c || c.leaving) return;
      if (!st.tray) { sfx.error(); floater(s, 'Make my order!'); return; }
      if (same(st.tray, c.order)) {
        const n = Object.keys(c.order).length - 1;
        const fast = c.pat / c.max > 0.5;
        st.combo++;
        const tip = 2 + n + (fast ? 2 : 0) + Math.min(3, Math.floor(st.combo / 3));
        st.coins += tip; st.served++; st.tray = null;
        sfx.coin(); if (fast) ctx.timeout(() => sfx.sparkle(), 100);
        floater(s, `+${tip}${fast ? ' FAST!' : ''}`, 'good');
        leave(i, true); paintTray(); paintHud();
      } else {
        st.combo = 0; sfx.error();
        c.pat = Math.max(0.5, c.pat - c.max * 0.25); st.tray = null; paintTray();
        floater(s, "That's not my order!", 'bad');
        c.el.classList.remove('shake'); void c.el.offsetWidth; c.el.classList.add('shake');
      }
    });
    function end() {
      running = false; st.over = true;
      if (st.served >= 12) ctx.award('cocoa', '☕', 'Cocoa Champion');
      st.hearts > 0 ? sfx.win() : sfx.lose();
      const r = api.finish(st.coins, st.coins);
      api.overScreen(stage, { title: st.hearts > 0 ? 'Shift Over!' : 'The customers revolted!', lines: [`You served <b>${st.served}</b> cup${st.served === 1 ? "" : "s"} of cocoa! ${st.served >= 12 ? '<b>★ Cocoa Champion! ★</b>' : ''}`, `Tips: <b>${st.coins}</b> (best ${r.best})`], coins: st.coins, newBest: r.newBest, again: () => { reset(); running = true; } });
    }
    let hudAcc = 0;
    ctx.raf(dt => {
      if (!running) return;
      st.t -= dt; hudAcc += dt;
      if (st.t <= 0) { st.t = 0; paintHud(); end(); return; }
      st.spawn -= dt;
      const free = st.seats.map((c, i) => c ? -1 : i).filter(i => i >= 0);
      const prog = 1 - st.t / DUR, busySeats = 4 - free.length;
      if (st.spawn <= 0 && free.length && (prog > 0.3 || busySeats < 2)) { newCustomer(pick(free)); st.spawn = rnd(3.2, 4.6) - prog * 2.2; }
      st.seats.forEach((c, i) => {
        if (!c || c.leaving) return;
        c.pat -= dt;
        const f = Math.max(0, c.pat / c.max);
        c.bar.style.width = f * 100 + '%'; c.bar.style.background = f > .5 ? '#57c43a' : f > .25 ? '#f7c21b' : '#e8384f';
        c.el.classList.toggle('hurry', f < .25);
        if (c.pat <= 0) { st.hearts--; st.combo = 0; sfx.lose(); leave(i, false); paintHud(); if (st.hearts <= 0) end(); }
      });
      if (hudAcc > 0.25) { hudAcc = 0; paintHud(); }
    });
    reset();
    titleScreen(stage, ctx, { title: 'Cocoa Rush', cls: 'cocoa', art: mugSVG({ cocoa: true, whip: true, marsh: true, sprink: true, cookie: true }), how: 'Waddlers want cocoa, FAST!<br>Tap <b>Cocoa</b>, add the <b>toppings</b> they want, then <b>tap the customer</b>. Don\'t let 3 walk out!', start: () => { reset(); running = true; } });
  }

  /* ================= REGISTER ================= */
  Web.registerSite({
    id: 'snowball',
    domain: 'snowballisland.com',
    title: 'Snowball Island - Waddle On!',
    favicon: '❄️',
    bookmark: { label: 'Snowball Island', order: 7 },
    blurb: 'Waddle around a snowy island with your friends!',
    keywords: 'snow,penguin,waddler,virtual world,sled,sledding,fishing,cocoa,igloo,hats,chat,friends,games,winter,snowball',
    width: 800,
    stickerCount: 8,
    pages: { '/': homePage, '/play': playPage, '/news': newsPage, '/games/*': gamePage, '/blog': blogPage, '/parents': parentsPage, '/membership': memberPage, '/sitemap': sitemapPage }
  });
})();
