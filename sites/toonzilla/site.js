/* ToonZilla.com — an early-2000s cartoon cable channel website homage.
   Checkerboards, neon, a TV-headed lizard mascot, a TV guide, and a Flash arcade. */
(function () {
  'use strict';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ri = (a, b) => Math.floor(rnd(a, b + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const svg = (inner, vb = '0 0 100 100', cls = '') => `<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
  const OL = 'stroke="#111" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';

  /* ================= CHARACTER ART (viewBox 0 0 100 100) ================= */
  const ART = {
    zilla: () => `<g ${OL}>
      <path d="M30 82 Q6 88 5 66 Q5 56 12 55 Q12 72 30 70Z" fill="#5fd13b"/>
      <path d="M8 60 l-5 -3 l5 -2 M9 67 l-6 0 l5 -4" fill="#ff3cac" stroke-width="1.5"/>
      <ellipse cx="46" cy="76" rx="22" ry="18" fill="#5fd13b"/>
      <ellipse cx="49" cy="80" rx="12" ry="11" fill="#d9ffb0" stroke="none"/>
      <path d="M45 72 h8 M44 78 h10 M45 84 h8" stroke="#9fd86a" stroke-width="1.5"/>
      <ellipse cx="35" cy="94" rx="10" ry="5" fill="#5fd13b"/><ellipse cx="59" cy="94" rx="10" ry="5" fill="#5fd13b"/>
      <path d="M65 70 Q76 68 78 58" fill="none" stroke-width="6" stroke="#111"/><path d="M65 70 Q76 68 78 58" fill="none" stroke-width="3" stroke="#5fd13b"/>
      <circle cx="78" cy="56" r="4.5" fill="#5fd13b"/>
      <line x1="40" y1="17" x2="31" y2="4"/><line x1="58" y1="17" x2="68" y2="3"/>
      <circle cx="31" cy="4" r="3.5" fill="#ff3cac"/><circle cx="68" cy="3" r="3.5" fill="#ffe600"/>
      <rect x="20" y="15" width="60" height="45" rx="9" fill="#8e98c8"/>
      <rect x="25" y="20" width="40" height="35" rx="7" fill="#1ee3ff"/>
      <path d="M29 26 L37 22" stroke="#fff" stroke-width="2.5" opacity=".8"/>
      <circle cx="72" cy="29" r="3.5" fill="#ff3cac"/><circle cx="72" cy="40" r="3.5" fill="#ffe600"/>
      <path d="M69 50 h6" stroke-width="2"/>
      <ellipse cx="38" cy="33" rx="5.5" ry="6.5" fill="#fff"/><ellipse cx="53" cy="33" rx="5.5" ry="6.5" fill="#fff"/>
      <circle cx="39.5" cy="34.5" r="2.6" fill="#111" stroke="none"/><circle cx="54.5" cy="34.5" r="2.6" fill="#111" stroke="none"/>
      <path d="M34 44 Q45 54 57 44Z" fill="#fff"/>
      <path d="M39 45 l2 3 l2 -3 M48 45 l2 3 l2 -3" fill="none" stroke-width="1.2"/>
    </g>`,
    hamster: (o = {}) => { const fur = o.fur || '#f5a742', suit = o.suit || '#ffd23f', cape = o.cape || '#e8262b'; return `<g ${OL}>
      <path d="M30 52 Q16 80 22 97 L78 97 Q84 80 70 52Z" fill="${cape}"/>
      <ellipse cx="50" cy="74" rx="23" ry="21" fill="${suit}"/>
      <circle cx="50" cy="74" r="8.5" fill="${cape}"/><path d="M46.5 69.5v9M53.5 69.5v9M46.5 74h7" stroke="#fff" stroke-width="2.2"/>
      <ellipse cx="38" cy="95" rx="8" ry="4.5" fill="${fur}"/><ellipse cx="62" cy="95" rx="8" ry="4.5" fill="${fur}"/>
      <circle cx="29" cy="24" r="9" fill="${fur}"/><circle cx="71" cy="24" r="9" fill="${fur}"/>
      <circle cx="29" cy="24" r="4.5" fill="#ff9fb5" stroke="none"/><circle cx="71" cy="24" r="4.5" fill="#ff9fb5" stroke="none"/>
      <circle cx="50" cy="42" r="24" fill="${fur}"/>
      <ellipse cx="50" cy="51" rx="15" ry="11" fill="#fff1d6" stroke="none"/>
      <circle cx="33" cy="49" r="5" fill="#ff9fb5" stroke="none" opacity=".8"/><circle cx="67" cy="49" r="5" fill="#ff9fb5" stroke="none" opacity=".8"/>
      <circle cx="41" cy="38" r="4" fill="#111" stroke="none"/><circle cx="59" cy="38" r="4" fill="#111" stroke="none"/>
      <circle cx="42.3" cy="36.6" r="1.4" fill="#fff" stroke="none"/><circle cx="60.3" cy="36.6" r="1.4" fill="#fff" stroke="none"/>
      ${o.glasses ? '<circle cx="41" cy="38" r="7" fill="none"/><circle cx="59" cy="38" r="7" fill="none"/><path d="M48 38h4" fill="none"/>' : ''}
      <ellipse cx="50" cy="46" rx="3" ry="2.2" fill="#ff6f91"/>
      <path d="M50 48 v3 M45 51 Q50 55 55 51" fill="none" stroke-width="2"/>
      <rect x="47" y="52" width="6" height="5" rx="1" fill="#fff" stroke-width="1.5"/>
      <circle cx="50" cy="41" r="33" fill="rgba(180,230,255,.22)" stroke="#d6f3ff" stroke-width="2"/>
      <path d="M28 26 Q34 14 46 11" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
    </g>`; },
    meowzor: () => `<g ${OL}>
      <path d="M18 99 Q24 62 50 62 Q76 62 82 99Z" fill="#5a1d8f"/>
      <path d="M32 65 L50 80 L68 65" fill="#ffd23f"/>
      <path d="M24 38 L20 6 L45 22Z" fill="#b05cff"/><path d="M76 38 L80 6 L55 22Z" fill="#b05cff"/>
      <path d="M27 30 L25 13 L38 23Z" fill="#ff8fd0" stroke="none"/><path d="M73 30 L75 13 L62 23Z" fill="#ff8fd0" stroke="none"/>
      <ellipse cx="50" cy="43" rx="31" ry="25" fill="#b05cff"/>
      <path d="M33 21 L35 5 L43 14 L50 2 L57 14 L65 5 L67 21Z" fill="#ffd23f"/>
      <circle cx="50" cy="13" r="2.5" fill="#ff3c5c" stroke-width="1.2"/>
      <path d="M30 36 L46 40 L44 47 Q35 47 30 40Z" fill="#9dff3c"/><path d="M70 36 L54 40 L56 47 Q65 47 70 40Z" fill="#9dff3c"/>
      <path d="M39 39 v7 M61 39 v7" stroke-width="2.5"/>
      <circle cx="61" cy="42" r="9" fill="none" stroke="#ffd23f" stroke-width="2"/><path d="M70 44 Q76 54 72 62" fill="none" stroke="#ffd23f" stroke-width="1.5"/>
      <path d="M47 50 L53 50 L50 54Z" fill="#ff8fd0"/>
      <path d="M36 55 Q50 66 64 55 Q50 60 36 55Z" fill="#fff"/>
      <path d="M41 57 l2 4 l2 -3.5 M55 57.5 l2 3.5 l2 -4" fill="#fff" stroke-width="1.2"/>
      <path d="M20 48 L34 50 M20 55 L34 53 M80 48 L66 50 M80 55 L66 53" stroke-width="1.5"/>
    </g>`,
    robot: (o = {}) => { const b = o.body || '#20c5b5'; const evil = !!o.evil; return `<g ${OL}>
      <line x1="50" y1="16" x2="50" y2="6"/><circle cx="50" cy="5" r="4" fill="${evil ? '#ff3b3b' : '#ffe600'}"/>
      ${evil ? '<rect x="33" y="12" width="12" height="5" rx="2" fill="#333"/><rect x="55" y="12" width="12" height="5" rx="2" fill="#333"/>' : ''}
      <circle cx="21" cy="33" r="4.5" fill="#c9d3e3"/><circle cx="79" cy="33" r="4.5" fill="#c9d3e3"/>
      <rect x="23" y="16" width="54" height="35" rx="8" fill="${b}"/>
      <rect x="29" y="22" width="42" height="23" rx="5" fill="#13283a"/>
      ${evil ? '<path d="M33 27 L45 32 L33 33Z M67 27 L55 32 L67 33Z" fill="#ff3b3b" stroke="none"/><path d="M38 40 l4 -3 l4 3 l4 -3 l4 3 l4 -3" fill="none" stroke="#ff3b3b" stroke-width="2"/>'
        : '<rect x="34" y="26" width="10" height="9" rx="3" fill="#6ff" stroke="none"/><rect x="56" y="26" width="10" height="9" rx="3" fill="#6ff" stroke="none"/><path d="M40 40 Q50 45 60 40" fill="none" stroke="#6ff" stroke-width="2.2"/>'}
      <rect x="44" y="51" width="12" height="6" fill="#9aa6b8"/>
      <path d="M26 62 L12 74 L8 70 M12 74 L14 80" fill="none" stroke-width="4"/>
      <path d="M74 62 L86 50 L84 44 M86 50 L92 48" fill="none" stroke-width="4"/>
      <rect x="25" y="56" width="50" height="32" rx="6" fill="${b}"/>
      <rect x="34" y="62" width="32" height="18" rx="3" fill="#e8f9ff"/>
      <circle cx="42" cy="71" r="4" fill="#ff5fa2"/><circle cx="54" cy="71" r="4" fill="#ffd23f"/><path d="M60 66 v10" stroke-width="2"/>
      <rect x="27" y="88" width="46" height="10" rx="5" fill="#333"/>
      <circle cx="35" cy="93" r="2.5" fill="#999" stroke="none"/><circle cx="50" cy="93" r="2.5" fill="#999" stroke="none"/><circle cx="65" cy="93" r="2.5" fill="#999" stroke="none"/>
    </g>`; },
    granny: () => `<g ${OL}>
      <circle cx="50" cy="12" r="9" fill="#e6e6ee"/>
      <ellipse cx="50" cy="34" rx="26" ry="22" fill="#e6e6ee"/>
      <path d="M26 98 Q26 62 50 60 Q74 62 74 98Z" fill="#ff6fb5"/>
      <path d="M50 62 V98" stroke-width="2"/><circle cx="55" cy="72" r="2" fill="#fff"/><circle cx="55" cy="82" r="2" fill="#fff"/><circle cx="55" cy="92" r="2" fill="#fff"/>
      <ellipse cx="50" cy="41" rx="18" ry="19" fill="#ffd4b0"/>
      <path d="M33 30 Q42 22 50 28 Q58 22 67 30" fill="#e6e6ee" stroke="none"/>
      <circle cx="43" cy="39" r="6.5" fill="rgba(255,255,255,.65)"/><circle cx="57" cy="39" r="6.5" fill="rgba(255,255,255,.65)"/><path d="M49.5 39h1" />
      <circle cx="43" cy="40" r="2.2" fill="#111" stroke="none"/><circle cx="57" cy="40" r="2.2" fill="#111" stroke="none"/>
      <circle cx="37" cy="49" r="3.5" fill="#ff9fb5" stroke="none"/><circle cx="63" cy="49" r="3.5" fill="#ff9fb5" stroke="none"/>
      <path d="M43 51 Q50 57 57 51" fill="none"/>
      <circle cx="40" cy="62" r="2" fill="#fff" stroke-width="1"/><circle cx="45" cy="64" r="2" fill="#fff" stroke-width="1"/><circle cx="50" cy="65" r="2" fill="#fff" stroke-width="1"/><circle cx="55" cy="64" r="2" fill="#fff" stroke-width="1"/><circle cx="60" cy="62" r="2" fill="#fff" stroke-width="1"/>
      <path d="M72 70 L84 52" stroke-width="7"/><path d="M72 70 L84 52" stroke-width="3.5" stroke="#ff6fb5"/>
      <circle cx="85" cy="50" r="5" fill="#ffd4b0"/>
      <g transform="rotate(-35 85 42)"><rect x="72" y="38" width="28" height="8" rx="4" fill="#d9a066"/><path d="M70 42 h-4 M102 42 h4" stroke-width="3"/></g>
    </g>`,
    rat: (o = {}) => { const fur = o.fur || '#9aa3ad', cap = o.cap || '#ff7a00'; return `<g ${OL}>
      <path d="M32 72 Q10 70 10 54 Q10 44 4 38" fill="none" stroke-width="6"/><path d="M32 72 Q10 70 10 54 Q10 44 4 38" fill="none" stroke="#f3a0b0" stroke-width="3"/>
      <path d="M40 78 L34 87 M56 78 L64 87" stroke-width="4"/>
      <ellipse cx="48" cy="66" rx="18" ry="15" fill="${fur}"/>
      <path d="M32 62 Q48 50 64 62 L62 76 Q48 82 34 76Z" fill="${o.shirt || '#8be01a'}"/>
      <path d="M44 66 l4 4 l4 -4" fill="none" stroke-width="2"/>
      <circle cx="34" cy="24" r="10" fill="${fur}"/><circle cx="34" cy="24" r="5.5" fill="#ffb3c4" stroke="none"/>
      <circle cx="60" cy="19" r="10" fill="${fur}"/><circle cx="60" cy="19" r="5.5" fill="#ffb3c4" stroke="none"/>
      <path d="M30 38 Q32 22 52 22 Q68 24 84 40 Q72 50 52 50 Q34 50 30 38Z" fill="${fur}"/>
      <circle cx="84" cy="40" r="4" fill="#ff7f9f"/>
      <circle cx="57" cy="34" r="4.5" fill="#fff"/><circle cx="58.5" cy="34.5" r="2.3" fill="#111" stroke="none"/>
      <rect x="70" y="46" width="5" height="6" rx="1" fill="#fff" stroke-width="1.5"/>
      <path d="M76 42 L92 38 M76 44 L92 46" stroke-width="1.2"/>
      ${o.cap === false ? '' : `<path d="M28 32 Q30 12 52 14 L54 28Z" fill="${cap}"/><path d="M30 28 L14 33 L30 35Z" fill="${cap}"/><circle cx="42" cy="15" r="2" fill="#fff" stroke="none"/>`}
      <rect x="16" y="86" width="68" height="6" rx="3" fill="#222"/><path d="M16 86 Q12 84 12 80 M84 86 Q88 84 88 80" fill="none" stroke-width="3"/>
      <circle cx="28" cy="95" r="4" fill="${cap}"/><circle cx="72" cy="95" r="4" fill="${cap}"/>
    </g>`; },
    raccoon: () => `<g ${OL}>
      <g transform="rotate(-30 22 70)"><ellipse cx="22" cy="70" rx="9" ry="24" fill="#8a8f99"/><path d="M14 58 h16 M13 68 h18 M14 78 h16" stroke-width="4" stroke="#2b2b33"/></g>
      <path d="M28 99 Q28 62 50 60 Q72 62 72 99Z" fill="#8a8f99"/>
      <ellipse cx="50" cy="84" rx="13" ry="12" fill="#d8dbe2" stroke="none"/>
      <path d="M30 28 L28 8 L44 20Z M70 28 L72 8 L56 20Z" fill="#8a8f99"/>
      <ellipse cx="50" cy="40" rx="25" ry="21" fill="#8a8f99"/>
      <path d="M27 38 Q50 26 73 38 Q72 50 50 44 Q28 50 27 38Z" fill="#2b2b33"/>
      <circle cx="40" cy="39" r="4.5" fill="#fff" stroke="none"/><circle cx="60" cy="39" r="4.5" fill="#fff" stroke="none"/>
      <circle cx="41" cy="40" r="2" fill="#111" stroke="none"/><circle cx="61" cy="40" r="2" fill="#111" stroke="none"/>
      <ellipse cx="50" cy="53" rx="10" ry="7" fill="#d8dbe2"/><ellipse cx="50" cy="50" rx="4" ry="2.5" fill="#111"/>
      <path d="M45 56 Q50 59 55 56" fill="none" stroke-width="1.8"/>
      <ellipse cx="50" cy="20" rx="24" ry="6" fill="#b8c0cc"/><rect x="46" y="10" width="8" height="6" rx="2" fill="#b8c0cc"/>
      <path d="M30 20 h40" stroke-width="1.2"/>
    </g>`,
    snake: () => `<g ${OL}>
      <path d="M14 90 Q32 98 52 90 Q74 82 80 70 Q86 56 66 56 Q50 56 52 46" fill="none" stroke-width="17"/>
      <path d="M14 90 Q32 98 52 90 Q74 82 80 70 Q86 56 66 56 Q50 56 52 46" fill="none" stroke="#ffd86b" stroke-width="11"/>
      <path d="M20 90 Q34 94 50 88" fill="none" stroke="#fff3c4" stroke-width="2.5"/>
      <path d="M52 50 L52 58 M48 62 l4 -4 l4 4" fill="none" stroke="#e8262b" stroke-width="2.5"/>
      <ellipse cx="52" cy="36" rx="19" ry="14" fill="#ffd86b"/>
      <circle cx="45" cy="31" r="5.5" fill="#fff"/><circle cx="59" cy="31" r="5.5" fill="#fff"/>
      <circle cx="46" cy="32" r="2.6" fill="#111" stroke="none"/><circle cx="60" cy="32" r="2.6" fill="#111" stroke="none"/>
      <path d="M44 42 Q52 47 60 42" fill="none" stroke-width="2"/>
      <circle cx="38" cy="40" r="3" fill="#ffa07a" stroke="none"/><circle cx="66" cy="40" r="3" fill="#ffa07a" stroke="none"/>
      <path d="M38 22 Q32 6 45 9 Q52 -1 60 9 Q72 6 66 22Z" fill="#fff"/>
      <rect x="38" y="19" width="28" height="6" rx="2" fill="#fff"/><path d="M44 19 v6 M52 19 v6 M60 19 v6" stroke-width="1"/>
    </g>`,
    dumpling: (o = {}) => { const col = o.col || '#fff4dc'; const gr = !!o.grumpy; return `<g ${OL}>
      <ellipse cx="34" cy="86" rx="7" ry="4" fill="${col}"/><ellipse cx="66" cy="86" rx="7" ry="4" fill="${col}"/>
      <path d="M12 76 Q12 40 50 32 Q88 40 88 76 Q50 92 12 76Z" fill="${col}"/>
      <path d="M38 36 Q42 26 50 32 Q58 24 62 36 M44 34 Q46 28 50 32 M50 32 Q53 27 56 34" fill="none" stroke-width="2"/>
      ${gr ? '<path d="M30 54 L42 58 M70 54 L58 58" stroke-width="2.5"/>' : ''}
      <circle cx="38" cy="62" r="4" fill="#111" stroke="none"/><circle cx="62" cy="62" r="4" fill="#111" stroke="none"/>
      <circle cx="39.5" cy="60.5" r="1.4" fill="#fff" stroke="none"/><circle cx="63.5" cy="60.5" r="1.4" fill="#fff" stroke="none"/>
      <circle cx="29" cy="70" r="4.5" fill="#ff9fb5" stroke="none" opacity=".8"/><circle cx="71" cy="70" r="4.5" fill="#ff9fb5" stroke="none" opacity=".8"/>
      ${gr ? '<path d="M44 74 Q50 69 56 74" fill="none" stroke-width="2"/>' : '<path d="M43 69 Q50 77 57 69Z" fill="#e8262b" stroke-width="2"/>'}
    </g>`; },
    cowboy: () => `<g ${OL}>
      <path d="M24 99 Q24 64 50 62 Q76 64 76 99Z" fill="#ff8a1f"/>
      <path d="M38 62 L50 76 L62 62Z" fill="#e8262b"/>
      <path d="M38 80 l2.5 5 l5.5 .8 l-4 3.8 l1 5.4 l-5 -2.6 l-5 2.6 l1 -5.4 l-4 -3.8 l5.5 -.8z" fill="#ffd23f" stroke-width="1.5"/>
      <circle cx="50" cy="44" r="18" fill="#ffd0a8"/>
      <circle cx="43" cy="41" r="2.5" fill="#111" stroke="none"/><circle cx="57" cy="41" r="2.5" fill="#111" stroke="none"/>
      <path d="M39 52 Q50 46 61 52 Q50 56 39 52Z" fill="#7a4a1d"/>
      <path d="M45 57 Q50 60 55 57" fill="none" stroke-width="1.8"/>
      <ellipse cx="50" cy="29" rx="31" ry="7" fill="#8b5a2b"/>
      <path d="M35 29 Q34 8 50 13 Q66 8 65 29Z" fill="#8b5a2b"/><path d="M35 24 Q50 28 65 24" fill="none" stroke="#ffd23f" stroke-width="3"/>
      <circle cx="50" cy="40" r="36" fill="rgba(200,240,255,.18)" stroke="#cfefff" stroke-width="2"/>
      <path d="M22 26 Q30 10 46 6" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
    </g>`,
    horse: () => `<g ${OL}>
      <path d="M28 99 L36 60 L62 56 L70 99Z" fill="#c0c8d8"/>
      <path d="M38 76 h24 M36 86 h28" stroke-width="1.5"/>
      <path d="M44 22 L48 6 L56 20Z" fill="#c0c8d8"/>
      <path d="M34 62 Q26 30 46 20 Q70 18 88 46 Q92 58 80 62 Q66 64 56 56 Q48 62 34 62Z" fill="#c0c8d8"/>
      <path d="M40 22 L30 28 L38 32 L26 40 L36 44 L26 54 L34 58" fill="none" stroke="#111" stroke-width="7"/>
      <path d="M40 22 L30 28 L38 32 L26 40 L36 44 L26 54 L34 58" fill="none" stroke="#ffe600" stroke-width="4"/>
      <rect x="54" y="30" width="18" height="9" rx="4" fill="#38f2ff"/>
      <circle cx="82" cy="54" r="2" fill="#111" stroke="none"/>
      <circle cx="44" cy="46" r="2.5" fill="#888" stroke-width="1.2"/><circle cx="62" cy="50" r="2.5" fill="#888" stroke-width="1.2"/>
      <path d="M66 58 Q74 60 80 58" fill="none" stroke-width="2"/>
    </g>`,
    alien: () => `<g ${OL}>
      <path d="M32 24 L28 6 M50 20 L50 2 M68 24 L72 6" fill="none"/>
      <circle cx="28" cy="6" r="5" fill="#fff"/><circle cx="50" cy="3" r="5" fill="#fff"/><circle cx="72" cy="6" r="5" fill="#fff"/>
      <circle cx="29" cy="6" r="2.2" fill="#111" stroke="none"/><circle cx="51" cy="3" r="2.2" fill="#111" stroke="none"/><circle cx="73" cy="6" r="2.2" fill="#111" stroke="none"/>
      <path d="M18 96 Q12 60 30 40 Q50 18 70 40 Q88 60 82 96 Q66 90 50 96 Q34 90 18 96Z" fill="#7cff4f"/>
      <path d="M26 52 Q50 46 74 52 L70 62 Q50 58 30 62Z" fill="#111"/>
      <circle cx="40" cy="55" r="3" fill="#ff3cac" stroke="none"/><circle cx="60" cy="55" r="3" fill="#ff3cac" stroke="none"/>
      <path d="M38 74 Q50 82 62 74" fill="none"/>
      <path d="M44 75 l2 4 l2 -3.5" fill="#fff" stroke-width="1.2"/>
      <circle cx="30" cy="84" r="3" fill="#5ad12b" stroke="none"/><circle cx="68" cy="80" r="4" fill="#5ad12b" stroke="none"/>
    </g>`
  };
  const art = (key, o, cls) => svg(ART[key](o), '0 0 100 100', cls || 'tz-art');

  /* ================= SITE MAP ================= */
  function sitemap(page, ctx) {
    ctx.setTitle('ToonZilla.com - Site Map');
    shell(page, ctx, '', `<h1 class="tz-ph">SITE MAP <small>Can't find something? It's all right here!</small></h1>
      <div class="tz-smap tz-box">${bar('EVERYTHING ON TOONZILLA.COM')}<ul>
        <li><a data-go="/">Home</a>
          <ul><li><a data-go="/schedule">TV Schedule</a> (What's On Now)</li><li><a data-go="/video">Video Clips</a></li></ul></li>
        <li><a data-go="/games">Games</a> <i>(games open in a new window)</i><ul>${GAMES.map(g => `<li><a data-go="/games/${g.id}">${g.name}</a></li>`).join('')}<li>Cosmo Cowpokes: Laser Lasso <i>(coming soon!)</i></li></ul></li>
        <li><a data-go="/shows">Shows</a><ul>${SHOWS.map(sh => `<li><a data-go="/shows/${sh.id}">${sh.name}</a> - <a data-go="/shows/${sh.id}/characters">Characters</a> | <a data-go="/shows/${sh.id}/episodes">Episodes</a></li>`).join('')}</ul></li>
        <li><a data-go="/toonmaker">Toon Maker</a><ul><li><a data-go="/gallery">Toon Gallery</a></li></ul></li>
        <li><a data-go="/downloads">Downloads</a><ul><li>Desktop Wallpapers</li><li>SkyChat Buddy Icons</li></ul></li>
        <li>Parents &amp; Privacy Policy</li>
      </ul></div>`);
  }

  /* ================= SHOWS ================= */
  const SHOWS = [
    { id: 'space-hamster-squad', name: 'Space Hamster Squad', c1: '#2a1460', c2: '#ffd23f', c3: '#ff5fa2', game: 'space-hamster', art: ['hamster', {}],
      tag: 'Small paws. BIG lasers.',
      desc: 'When the evil Emperor Meowzor tries to turn the galaxy into one giant scratching post, only one team of tiny heroes can stop him: the SPACE HAMSTER SQUAD! Powered by sunflower seeds and pure courage.',
      chars: [
        ['Captain Nibbles', 'hamster', {}, 'Leader of the Squad. Fearless, fluffy, and fueled by 400 sunflower seeds a day. Can fit 11 lasers in his cheeks.'],
        ['Squeaks', 'hamster', { fur: '#f4f4f4', suit: '#38f2ff', cape: '#2a6bff', glasses: true }, 'Tech genius. Built the Squad\'s rocket out of a toilet-paper tube and a lot of glitter glue.'],
        ['Emperor Meowzor', 'meowzor', {}, 'Ruler of the Kitty Kommandos. Hates hamsters, loves naps. Wears a monocle he does not need.']],
      eps: [['The Wheel of Doom', 'The Squad\'s exercise wheel turns into a time machine. Nibbles meets Baby Nibbles. It gets weird.'],
        ['Seeds of Destruction', 'Meowzor poisons the galaxy\'s seed supply with... RAISINS. Gross!'],
        ['Cheek to Cheek', 'Squeaks stuffs a black hole in his cheeks by accident. Now he weighs 9 billion tons.'],
        ['Hairball Armageddon', 'A giant hairball is headed for Hamster Planet. Only a vacuum cleaner can save them.'],
        ['The Cat Who Came to Dinner', 'Meowzor pretends to be nice to get invited over. Nobody falls for it. Except Nibbles.'],
        ['Squad Goals', 'Season finale! The Squad must work together to beat the Mega Mothership. Bring tissues.']] },
    { id: 'robo-and-granny', name: 'Robo & Granny', c1: '#0e7f76', c2: '#ff6fb5', c3: '#ffe600', game: 'robo-bash', art: ['robot', {}],
      tag: 'Beep boop. Eat your vegetables.',
      desc: 'BOLT-9 is a super-advanced battle robot. Granny Gertie is a retired roller derby champion. Together they fight evil kitchen appliances, one rolling pin at a time.',
      chars: [
        ['BOLT-9', 'robot', {}, 'A 3-ton combat robot who is scared of the vacuum. Favorite food: batteries. Favorite TV show: this one.'],
        ['Granny Gertie', 'granny', {}, '84 years young. Knits at 900 stitches per minute. Undefeated in arm wrestling since 1961.'],
        ['The Toastinator', 'robot', { body: '#e0443a', evil: true }, 'An evil toaster who wants ALL the bread in the world. Pops up when you least expect it.']],
      eps: [['Bingo Night of the Living Dead Batteries', 'Granny\'s bingo game gets crashed by zombie AA batteries.'],
        ['Knit Happens', 'BOLT-9 tries knitting and accidentally makes a sweater for the whole city.'],
        ['Toast of the Town', 'The Toastinator burns every slice in Muffinville. Granny is NOT happy.'],
        ['Robo-Grandkid', 'BOLT-9 has to go to school for a day. He eats the chalkboard.'],
        ['Roller Derby Rumble', 'Granny comes out of retirement for one final skate. With rocket boots.'],
        ['Oil Be Home for Christmas', 'Holiday special! BOLT-9 learns the true meaning of WD-40.']] },
    { id: 'skate-rat', name: 'Skate Rat', c1: '#1a1a1a', c2: '#8be01a', c3: '#ff7a00', game: 'skate-rat', art: ['rat', {}],
      tag: 'Grind the city. Eat the cheese.',
      desc: 'Rizzo Ratbone is the raddest rodent in Grime City. He skates, he grinds, he steals pizza crusts. But can he win the Sewer Slam skate contest before Dumpster Dave does?',
      chars: [
        ['Rizzo Ratbone', 'rat', {}, 'Lives in a pizza box under the 5th St. bridge. Invented the "Rat-Tail Grab". Never wears his cap forwards. NEVER.'],
        ['Dumpster Dave', 'raccoon', {}, 'Rizzo\'s rival. Wears a trash can lid as a helmet. Thinks he\'s cool. He is not cool.'],
        ['Lil\' Cheddar', 'rat', { fur: '#e8c27a', cap: '#2a6bff', shirt: '#ff5fa2' }, 'Rizzo\'s little cousin. Films every trick on a camcorder made out of a sardine can.']],
      eps: [['Sewer Slam', 'The big skate contest is here! Rizzo has to land the Triple Cheese Flip.'],
        ['Board Meeting', 'Rizzo\'s board is stolen! Lil\' Cheddar goes undercover as a pigeon.'],
        ['Grind Theft Pizza', 'Dumpster Dave frames Rizzo for stealing the mayor\'s pizza.'],
        ['Halfpipe Dream', 'Rizzo falls asleep on a halfpipe and dreams he\'s a cat. Nightmare!'],
        ['Rat Race', 'A skate race across the whole city. Shortcut through the cheese factory? Obviously.'],
        ['Kickflip Kid', 'Lil\' Cheddar lands her first kickflip. Rizzo cries. (He says it\'s allergies.)']] },
    { id: 'noodle-express', name: 'Noodle Express', c1: '#a3121a', c2: '#ffcf33', c3: '#38f2ff', game: 'noodle-snake', art: ['snake', {}],
      tag: '30 minutes or it\'s FREE!',
      desc: 'Noodle is the longest delivery snake in Chopstick City. Every bowl he eats makes him longer. Every delivery is an adventure. Every episode is 100% slurpable.',
      chars: [
        ['Noodle', 'snake', {}, 'A snake made entirely of ramen. Very long. Very hungry. Delivers soup faster than anyone (when he doesn\'t eat it).'],
        ['Dumpling', 'dumpling', {}, 'Noodle\'s best friend and co-pilot. Small, squishy, and VERY brave. Afraid of forks.'],
        ['Chef Wasabi', 'dumpling', { col: '#9be36b', grumpy: true }, 'Owner of Noodle Express. Spicy temper. Says "you\'re fired!" 30 times per episode. Never actually fires anyone.']],
      eps: [['Long Story Short', 'Noodle eats one too many bowls and becomes 2 miles long. Traffic jam!'],
        ['The Fortune Cookie Conspiracy', 'Every fortune cookie in town says the same thing: "BEHIND YOU."'],
        ['Knot Again', 'Noodle ties himself in a knot. Dumpling has to untangle him before dinner rush.'],
        ['Soup-er Bowl Sunday', 'The biggest delivery day of the year! 1,000 orders! One snake!'],
        ['Chili Willy', 'Noodle eats the world\'s spiciest pepper and moves at the speed of sound.'],
        ['Dumpling Day Off', 'Dumpling takes a vacation. Noodle tries to do it alone. Disaster.']] },
    { id: 'cosmo-cowpokes', name: 'Cosmo Cowpokes', c1: '#14204a', c2: '#ff8a1f', c3: '#7cff4f', game: null, art: ['cowboy', {}],
      tag: 'Yee-haw in zero gravity!',
      desc: 'Out on the Milky Way Frontier, Sheriff Tex Nebula and his robo-horse Sparky keep the space-peace. Saddle up, partner, because the asteroid belt is rough country.',
      chars: [
        ['Sheriff Tex Nebula', 'cowboy', {}, 'Fastest laser-lasso in the galaxy. Wears his hat OVER his space helmet because "rules are rules."'],
        ['Sparky', 'horse', {}, 'A robo-horse with a lightning mane. Runs on solar power and sugar cubes. Neighs in binary.'],
        ['Slick Gloop', 'alien', {}, 'Three-eyed outlaw. Robs space banks. Leaves a trail of slime wherever he goes. Ew.']],
      eps: [['A Fistful of Stardust', 'Slick Gloop steals the Moon\'s cheese reserve. Tex is on the case!'],
        ['Rodeo on Saturn', 'Tex enters an asteroid-riding rodeo. The asteroids do not want to be ridden.'],
        ['High Noon (On Every Planet)', 'A duel at high noon gets confusing when every planet has a different noon.'],
        ['Sparky Goes Haywire', 'Sparky gets a computer virus and thinks he\'s a toaster.'],
        ['The Good, the Bad & the Gloopy', 'Tex and Slick Gloop must team up to escape a black hole.'],
        ['Home on the Galactic Range', 'Tex visits his mom on Mars. She still makes him wear a sweater.']] }
  ];
  const showById = id => SHOWS.find(s => s.id === id);

  /* ================= GAMES ================= */
  const GAMES = [
    { id: 'space-hamster', name: 'Space Hamster Squad', show: 'space-hamster-squad', art: ['hamster', {}], c1: '#2a1460', c2: '#ffd23f', blurb: 'Blast through 5 waves of Kitty Kommandos and take down Emperor Meowzor\'s Mothership!', how: 'Drag anywhere to fly. Blasters auto-fire. Tap the orange cheese button for a Cheese Bomb!' },
    { id: 'skate-rat', name: 'Skate Rat', show: 'skate-rat', art: ['rat', {}], c1: '#1a1a1a', c2: '#8be01a', blurb: 'Ollie, grind and kickflip across Grime City. Chain tricks for MEGA combos!', how: 'Tap the LEFT side to jump (hold = higher). Tap the RIGHT side in the air to do tricks. Land on rails to grind!' },
    { id: 'noodle-snake', name: 'Noodle Snake', show: 'noodle-express', art: ['snake', {}], c1: '#a3121a', c2: '#ffcf33', blurb: 'Slurp up noodle bowls and grow longer... but don\'t bite your own tail!', how: 'Swipe on the game OR use the big D-pad. Chili peppers = TURBO. Golden dumplings = big points!' },
    { id: 'robo-bash', name: 'Robo Bash', show: 'robo-and-granny', art: ['robot', {}], c1: '#0e7f76', c2: '#ff6fb5', blurb: 'Help Granny Gertie smash the Toastinator\'s army of evil toaster-bots!', how: 'Drag to move Granny\'s hover-skate. Tap to launch BOLT-9\'s bolt-ball. Catch the power-ups!' }
  ];
  const gameById = id => GAMES.find(g => g.id === id);

  /* ================= SCHEDULE ================= */
  /* ONE schedule for the whole site: the home "Today on TZ" strip, the TV Guide
     page, the show list and every show page all read from DAY[], so times always agree.
     48 half-hour slots (0 = 12:00am). 12am-6am is the rerun marathon.
     Letters: H/R/S/N/C = the five shows, Z = Zilla's Toon Block. New episodes air 4-6pm. */
  const SPECIALS = {
    Z: { name: 'Zilla\'s Toon Block', c1: '#000', c2: '#99ff00', art: ['zilla', {}] },
    M: { name: 'Midnight Rerun Marathon', c1: '#000', c2: '#cc66ff', art: ['zilla', {}] }
  };
  const SCHED_KEY = { H: 'space-hamster-squad', R: 'robo-and-granny', S: 'skate-rat', N: 'noodle-express', C: 'cosmo-cowpokes' };
  //                6am         9am         12pm        3pm         6pm         9pm
  const DAY = ('MMMMMMMMMMMM' + 'NSHRCZ' + 'NSZRHC' + 'ZNSRHC' + 'ZZHRSN' + 'CZHSRN' + 'CZSHRN').split('');
  const PRIME0 = 32, PRIME1 = 36; // 4:00pm - 6:00pm = brand-new episodes
  function slotShow(slot) { const k = DAY[(slot + 48) % 48]; return SPECIALS[k] || showById(SCHED_KEY[k]); }
  function slotTime(slot) {
    const h = Math.floor(((slot + 48) % 48) / 2), m = slot % 2 ? '30' : '00';
    return `${h % 12 || 12}:${m}${h < 12 ? 'am' : 'pm'}`;
  }
  function nowSlot() { const d = new Date(); return d.getHours() * 2 + (d.getMinutes() >= 30 ? 1 : 0); }
  // derive each show's air times from DAY
  SHOWS.forEach(sh => {
    sh.slots = DAY.map((k, i) => SCHED_KEY[k] === sh.id ? i : -1).filter(i => i >= 0);
    sh.prime = sh.slots.find(i => i >= PRIME0 && i <= PRIME1);
    sh.time = slotTime(sh.prime);
    sh.reruns = sh.slots.filter(i => i !== sh.prime).map(slotTime);
  });

  /* ================= ARCADE SHELL =================
     Shared by every game: canvas, title screen, high-score table w/ initials,
     particles, floating text, screen shake, flashes, chiptune music. */
  function hiTable(ctx, id, defaults) {
    const key = 'hs.' + id;
    return {
      list() { return ctx.store.get(key, defaults.map(r => r.slice())); },
      qualifies(s) { const l = this.list(); return s > 0 && (l.length < 5 || s > l[l.length - 1][1]); },
      add(n, s) { const l = this.list(); const row = [n, s, Date.now()]; l.push(row); l.sort((a, b) => b[1] - a[1]); l.length = Math.min(l.length, 5); ctx.store.set(key, l); return { list: l, rank: l.indexOf(row) }; },
      best() { return this.list()[0][1]; }
    };
  }
  function hsHtml(list, hi) {
    return `<table class="tz-hs">${list.map((r, i) => `<tr class="${i === hi ? 'me' : ''}"><td>${i + 1}.</td><td>${esc(r[0])}</td><td>${Number(r[1]).toLocaleString()}</td></tr>`).join('')}</table>`;
  }

  const CRED = '<div class="tz-cred">&copy; 2003 ToonZilla Interactive &nbsp;&bull;&nbsp; Made with FlashPlay 6</div>';
  function arcade(stage, ctx, G) {
    const W = 640, H = 400;
    stage.classList.add('site-toonzilla', 'tz-stage');
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H; canvas.className = 'tz-cv';
    stage.appendChild(canvas);
    const c = canvas.getContext('2d');
    const ov = document.createElement('div'); ov.className = 'tz-ov'; stage.appendChild(ov);
    const hs = hiTable(ctx, G.id, G.defaults);
    const g = { ctx, c, canvas, stage, W, H, state: 'title', score: 0, t: 0, parts: [], floats: [], sh: 0, shA: 0, fl: 0, flC: '#fff', s: {}, banner: null };
    try { document.fonts.load('16px "Press Start 2P"'); document.fonts.load('20px "Luckiest Guy"'); } catch (e) { }

    g.shake = (a, t = 0.3) => { g.shA = Math.max(g.shA, a); g.sh = Math.max(g.sh, t); };
    g.flash = (col = '#fff', t = 0.12) => { g.fl = t; g.flC = col; };
    g.burst = (x, y, col, n = 12, sp = 160, o = {}) => {
      for (let i = 0; i < n; i++) {
        const a = o.ang != null ? o.ang + rnd(-o.spread || -0.5, o.spread || 0.5) : rnd(0, Math.PI * 2);
        const v = rnd(sp * 0.3, sp);
        g.parts.push({ x, y, vx: Math.cos(a) * v + (o.vx || 0), vy: Math.sin(a) * v + (o.vy || 0), life: rnd(0.35, 0.8) * (o.life || 1), max: 0.8 * (o.life || 1),
          col: Array.isArray(col) ? pick(col) : col, size: rnd(2, 5) * (o.size || 1), grav: o.grav || 0, shape: o.shape || 'sq', rot: rnd(0, 6), vr: rnd(-10, 10) });
      }
    };
    g.pop = (x, y, txt, col = '#fff', size = 18) => g.floats.push({ x, y, txt, col, size, life: 1 });
    g.add = (n, x, y, col) => { g.score += n; if (x != null) g.pop(x, y, '+' + n, col || '#ffe600', 16); };
    g.say = (txt, sub, col = '#ffe600', t = 1.8) => { g.banner = { txt, sub, col, t, max: t }; };
    g.txt = (str, x, y, size, col, align = 'center', font = 'Luckiest Guy', stroke = '#000') => {
      c.font = `${size}px "${font}"`; c.textAlign = align; c.textBaseline = 'middle';
      if (stroke) { c.lineWidth = Math.max(3, size / 5); c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(str, x, y); }
      c.fillStyle = col; c.fillText(str, x, y);
    };

    let stops = [];
    const music = (on, list) => {
      stops.forEach(f => f()); stops = [];
      const L = list || G.music;
      if (on && L) stops = L.map(m => ctx.sfx.loop(m.notes, m));
    };
    ctx.cleanup(() => music(false));
    g.music = music;

    const start = () => {
      g.score = 0; g.t = 0; g.parts.length = 0; g.floats.length = 0; g.banner = null; g.s = {};
      G.init(g); g.state = 'play'; ov.innerHTML = ''; ov.className = 'tz-ov';
      ctx.sfx.play('C5 E5 G5 C6', { tempo: 600, vol: 0.08 });
      music(true);
      if (G.onStart) G.onStart(g);
    };
    g.over = (msg) => {
      if (g.state !== 'play') return;
      g.state = 'dying'; music(false);
      ctx.timeout(() => showOver(msg), 1300);
    };

    function showTitle() {
      ov.className = 'tz-ov on';
      ov.innerHTML = `<div class="tz-panel" style="--ac:${G.accent}">
        <div class="tz-pl">
          <div class="tz-zl">ZILLA'S ARCADE PRESENTS</div><div class="tz-gt">${G.title}</div>
          <div class="tz-help">${G.help}</div>
          <button class="tz-big tz-go">&#9654; PLAY!</button>
        </div>
        <div class="tz-pr"><div class="tz-hst">&#9733; HIGH SCORES &#9733;</div>${hsHtml(hs.list(), -1)}</div>
      </div>${CRED}`;
      ov.querySelector('.tz-go').onclick = start;
    }
    function showOver(msg) {
      g.state = 'over';
      const q = hs.qualifies(g.score);
      ov.className = 'tz-ov on dim';
      ov.innerHTML = `<div class="tz-panel tz-over" style="--ac:${G.accent}">
        <div class="tz-pl">
          <div class="tz-gt">${msg || 'GAME OVER'}</div>
          <div class="tz-score">SCORE <b>${g.score.toLocaleString()}</b></div>
          <div class="tz-entry"></div>
        </div>
        <div class="tz-pr"><div class="tz-hst">&#9733; HIGH SCORES &#9733;</div><div class="tz-hsw">${hsHtml(hs.list(), -1)}</div></div>
      </div>${CRED}`;
      const entry = ov.querySelector('.tz-entry');
      const after = () => {
        entry.innerHTML = `<div class="tz-btns"><button class="tz-big tz-go">&#8635; PLAY AGAIN</button><button class="tz-big tz-alt" data-go="/games">ARCADE</button></div>`;
        entry.querySelector('.tz-go').onclick = start;
      };
      if (q) {
        ctx.sfx.win();
        const last = (ctx.store.get('ini', 'AAA') + 'AAA').slice(0, 3).split('');
        let cur = 0;
        entry.innerHTML = `<div class="tz-nu blink">NEW HIGH SCORE! Enter your initials:</div>
          <div class="tz-ini">${[0, 1, 2].map(i => `<div class="tz-slot"><button data-i="${i}" data-d="1">&#9650;</button><b data-i="${i}">${last[i]}</b><button data-i="${i}" data-d="-1">&#9660;</button></div>`).join('')}
          <button class="tz-big tz-ok">OK!</button></div>`;
        const paint = () => entry.querySelectorAll('.tz-slot b').forEach((b, i) => { b.textContent = last[i]; b.classList.toggle('cur', i === cur); });
        const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        entry.querySelectorAll('.tz-slot button').forEach(b => b.onclick = () => {
          const i = +b.dataset.i; cur = i;
          last[i] = A[(A.indexOf(last[i]) + (+b.dataset.d) + A.length) % A.length];
          ctx.sfx.tone(600 + A.indexOf(last[i]) * 15, 0.05, { vol: 0.08 }); paint();
        });
        entry.querySelectorAll('.tz-slot b').forEach(b => b.onclick = () => { cur = +b.dataset.i; paint(); });
        paint();
        const ok = () => {
          const name = last.join('');
          ctx.store.set('ini', name);
          const r = hs.add(name, g.score);
          ov.querySelector('.tz-hsw').innerHTML = hsHtml(r.list, r.rank);
          ctx.sfx.coin();
          ctx.award('legend', '🕹️', 'Arcade Legend (high score!)');
          if (r.rank === 0) { ctx.confetti(60); }
          keyIni = null;
          after();
        };
        entry.querySelector('.tz-ok').onclick = ok;
        keyIni = (e) => {
          const k = e.key.toUpperCase();
          if (k.length === 1 && A.includes(k)) { last[cur] = k; cur = Math.min(2, cur + 1); paint(); ctx.sfx.click(); }
          else if (e.key === 'Backspace') { cur = Math.max(0, cur - 1); paint(); }
          else if (e.key === 'Enter') ok();
          else return;
          e.preventDefault();
        };
      } else { ctx.sfx.lose(); after(); }
      if (G.onOver) G.onOver(g);
    }
    let keyIni = null;

    // ---- input ----
    const P = (e) => ctx.toLocal(canvas, e);
    canvas.addEventListener('pointerdown', e => {
      e.preventDefault();
      try { canvas.setPointerCapture(e.pointerId); } catch (er) { }
      if (g.state === 'play' && G.down) G.down(g, P(e), e);
    });
    canvas.addEventListener('pointermove', e => { if (g.state === 'play' && G.move) G.move(g, P(e), e); });
    const up = e => { if (g.state === 'play' && G.up) G.up(g, P(e), e); };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    const typing = e => e.target && (e.target.tagName === 'INPUT' || e.target.isContentEditable);
    ctx.on(window, 'keydown', e => {
      if (typing(e) || !stage.isConnected) return;
      if (keyIni) { keyIni(e); return; }
      if ((g.state === 'title' || g.state === 'over') && (e.key === 'Enter') && ov.querySelector('.tz-go')) { start(); e.preventDefault(); return; }
      if (g.state === 'play' && G.key) { if (G.key(g, e.key, true) !== false && /^(Arrow|\s)/.test(e.key === ' ' ? ' ' : e.key)) e.preventDefault(); }
    });
    ctx.on(window, 'keyup', e => { if (!typing(e) && g.state === 'play' && G.key) G.key(g, e.key, false); });

    // ---- loop ----
    G.init(g);
    showTitle();
    if (ctx.params && ctx.params.tzdebug) window.__tzg = g;
    ctx.raf((dt) => {
      g.t += dt;
      if (g.state === 'play') G.update(g, dt);
      else if (G.idle) G.idle(g, dt);
      for (let i = g.parts.length - 1; i >= 0; i--) {
        const p = g.parts[i]; p.life -= dt;
        if (p.life <= 0) { g.parts.splice(i, 1); continue; }
        p.vy += p.grav * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.985; p.rot += p.vr * dt;
      }
      for (let i = g.floats.length - 1; i >= 0; i--) { const f = g.floats[i]; f.life -= dt * 1.1; f.y -= 40 * dt; if (f.life <= 0) g.floats.splice(i, 1); }
      c.save();
      if (g.sh > 0) { g.sh -= dt; const a = g.shA * Math.min(1, g.sh / 0.3); c.translate(rnd(-a, a), rnd(-a, a)); } else g.shA = 0;
      G.draw(g, c);
      for (const p of g.parts) {
        c.globalAlpha = clamp(p.life / p.max * 1.4, 0, 1); c.fillStyle = p.col;
        if (p.shape === 'c') { c.beginPath(); c.arc(p.x, p.y, p.size, 0, 7); c.fill(); }
        else { c.save(); c.translate(p.x, p.y); c.rotate(p.rot); c.fillRect(-p.size / 2, -p.size / 2, p.size, p.size); c.restore(); }
      }
      c.globalAlpha = 1;
      for (const f of g.floats) { c.globalAlpha = clamp(f.life * 1.5, 0, 1); g.txt(f.txt, f.x, f.y, f.size, f.col); }
      c.globalAlpha = 1;
      c.restore();
      if (g.fl > 0) { g.fl -= dt; c.globalAlpha = clamp(g.fl * 5, 0, 0.7); c.fillStyle = g.flC; c.fillRect(0, 0, W, H); c.globalAlpha = 1; }
      if (g.state !== 'title') {
        if (G.hud) G.hud(g, c);
        if (g.banner) {
          const b = g.banner; b.t -= dt;
          const k = b.max - b.t, sc = k < 0.2 ? 0.4 + k * 3 : 1;
          c.save(); c.translate(W / 2, H / 2 - 30); c.scale(sc, sc); c.globalAlpha = clamp(b.t * 3, 0, 1);
          g.txt(b.txt, 0, 0, 44, b.col); if (b.sub) g.txt(b.sub, 0, 40, 18, '#fff');
          c.restore(); c.globalAlpha = 1;
          if (b.t <= 0) g.banner = null;
        }
      }
    });
    return g;
  }

  /* little helpers used by game renderers */
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  function circ(c, x, y, r, fill, stroke, lw) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 2; c.strokeStyle = stroke; c.stroke(); } }
  function ell(c, x, y, rx, ry, fill, stroke, lw) { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = lw || 2; c.strokeStyle = stroke; c.stroke(); } }
  function hud(g, c, items) {
    // items: [text, x, align]
    for (const [t, x, al, col] of items) {
      c.font = '13px "Press Start 2P"'; c.textAlign = al || 'left'; c.textBaseline = 'top';
      c.fillStyle = '#000'; c.fillText(t, x + 2, 10); c.fillStyle = col || '#fff'; c.fillText(t, x, 8);
    }
  }

  /* ================= GAME 1: SPACE HAMSTER SQUAD (side-scrolling shooter) ================= */
  function drawHamShip(c, x, y, t) {
    const fl = 10 + Math.sin(t * 40) * 4;
    c.fillStyle = '#ff7a00'; c.beginPath(); c.moveTo(x - 22, y - 7); c.lineTo(x - 30 - fl, y + 2); c.lineTo(x - 22, y + 10); c.fill();
    c.fillStyle = '#ffe600'; c.beginPath(); c.moveTo(x - 22, y - 3); c.lineTo(x - 24 - fl * 0.7, y + 2); c.lineTo(x - 22, y + 7); c.fill();
    c.strokeStyle = '#111'; c.lineWidth = 2; c.fillStyle = '#e8262b';
    c.beginPath(); c.moveTo(x - 14, y - 6); c.lineTo(x - 26, y - 18); c.lineTo(x - 2, y - 8); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - 14, y + 10); c.lineTo(x - 26, y + 22); c.lineTo(x - 2, y + 12); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(x - 24, y - 6); c.quadraticCurveTo(x + 8, y - 12, x + 30, y + 2); c.quadraticCurveTo(x + 8, y + 16, x - 24, y + 10); c.closePath();
    c.fillStyle = '#ffd23f'; c.fill(); c.lineWidth = 2.5; c.stroke();
    c.fillStyle = '#e8262b'; c.beginPath(); c.moveTo(x + 18, y - 3); c.quadraticCurveTo(x + 26, y + 2, x + 18, y + 7); c.quadraticCurveTo(x + 30, y + 2, x + 18, y - 3); c.fill();
    c.fillStyle = '#fff'; c.fillRect(x - 14, y + 4, 18, 2);
    circ(c, x - 2, y - 10, 12, 'rgba(170,225,255,.55)', '#111', 2);
    circ(c, x - 9, y - 17, 3.5, '#f5a742', '#111', 1); circ(c, x + 5, y - 17, 3.5, '#f5a742', '#111', 1);
    circ(c, x - 2, y - 9, 7.5, '#f5a742', '#111', 1.2);
    ell(c, x - 1, y - 6, 4.5, 3, '#fff1d6');
    circ(c, x - 5, y - 11, 1.5, '#111'); circ(c, x + 1.5, y - 11, 1.5, '#111');
    circ(c, x - 1.5, y - 7.5, 1.3, '#ff6f91');
    c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 2; c.beginPath(); c.arc(x - 2, y - 10, 9, 3.6, 4.4); c.stroke();
  }
  function drawCat(c, x, y, r, col, t, mode) {
    c.lineWidth = 2; c.strokeStyle = '#111';
    if (mode !== 'boss') {
      ell(c, x + r * 0.1, y + r * 0.7, r * 1.3, r * 0.42, '#9aa6c8', '#111', 2);
      for (let i = -1; i <= 1; i++) circ(c, x + r * 0.1 + i * r * 0.65, y + r * 0.78, r * 0.11, (Math.floor(t * 8) + i) & 1 ? '#ffe600' : '#38f2ff');
    }
    c.fillStyle = col;
    for (const sg of [-1, 1]) { c.beginPath(); c.moveTo(x + sg * r * 0.85, y - r * 0.35); c.lineTo(x + sg * r * 0.75, y - r * 1.2); c.lineTo(x + sg * r * 0.2, y - r * 0.8); c.closePath(); c.fill(); c.stroke(); }
    circ(c, x, y - r * 0.1, r * 0.85, col, '#111', 2);
    const ey = y - r * 0.22;
    for (const ex of [x - r * 0.4, x + r * 0.2]) { ell(c, ex, ey, r * 0.2, r * 0.25, '#9dff3c', '#111', 1.5); c.fillStyle = '#111'; c.fillRect(ex - r * 0.05, ey - r * 0.18, r * 0.1, r * 0.36); }
    if (mode === 'angry' || mode === 'boss') { c.beginPath(); c.moveTo(x - r * 0.68, y - r * 0.6); c.lineTo(x - r * 0.18, y - r * 0.42); c.moveTo(x + r * 0.45, y - r * 0.6); c.lineTo(x + r * 0.02, y - r * 0.42); c.lineWidth = Math.max(2, r * 0.1); c.stroke(); }
    c.fillStyle = '#ff8fd0'; c.beginPath(); c.moveTo(x - r * 0.2, y + r * 0.1); c.lineTo(x, y + r * 0.1); c.lineTo(x - r * 0.1, y + r * 0.22); c.fill();
    c.lineWidth = Math.max(1.5, r * 0.06); c.beginPath(); c.moveTo(x - r * 0.4, y + r * 0.3); c.quadraticCurveTo(x - r * 0.1, y + r * 0.52, x + r * 0.2, y + r * 0.3); c.stroke();
    c.lineWidth = 1; c.beginPath(); c.moveTo(x - r * 0.5, y + r * 0.15); c.lineTo(x - r * 1.05, y + r * 0.05); c.moveTo(x - r * 0.5, y + r * 0.25); c.lineTo(x - r * 1.05, y + r * 0.32); c.stroke();
    if (mode === 'boss') {
      c.fillStyle = '#ffd23f'; c.lineWidth = 2.5; c.beginPath();
      c.moveTo(x - r * 0.5, y - r * 0.82); c.lineTo(x - r * 0.45, y - r * 1.35); c.lineTo(x - r * 0.2, y - r * 1.05); c.lineTo(x, y - r * 1.5); c.lineTo(x + r * 0.2, y - r * 1.05); c.lineTo(x + r * 0.45, y - r * 1.35); c.lineTo(x + r * 0.5, y - r * 0.82); c.closePath(); c.fill(); c.stroke();
      circ(c, x + r * 0.2, ey, r * 0.32, null, '#ffd23f', 3);
    }
  }
  const HAM_BOSS_MUSIC = [
    { notes: 'A4 C5 E5 A5 G#5 E5 C5 B4 A4 C5 E5 A5 B5 G#5 E5 D5', tempo: 440, type: 'square', vol: 0.035 },
    { notes: 'A2 A2 A3 A2 F2 F2 F3 F2 D2 D2 D3 D2 E2 E2 E3 E2', tempo: 440, type: 'sawtooth', vol: 0.05 }
  ];
  function hamWave(n) {
    const q = []; let t = 0;
    const groups = n === 1 ? 3 : 2 + n;
    const kinds = n === 1 ? ['drone'] : n === 2 ? ['drone', 'drone', 'diver'] : n === 3 ? ['drone', 'gunner', 'diver'] : ['drone', 'diver', 'gunner', 'rock'];
    for (let i = 0; i < groups; i++) {
      const kind = i === 0 ? 'drone' : pick(kinds);
      if (kind === 'drone') { const y = rnd(70, 330), amp = rnd(20, n === 1 ? 35 : 60), cnt = n === 1 ? 4 : 5; for (let k = 0; k < cnt; k++) q.push({ t: t + k * 0.32, type: 'drone', y, amp }); t += n === 1 ? 2.4 : 1.7; }
      else if (kind === 'diver') { for (let k = 0; k < 3; k++) q.push({ t: t + k * 0.5, type: 'diver', y: rnd(50, 350) }); t += 1.9; }
      else if (kind === 'gunner') { q.push({ t, type: 'gunner', y: rnd(80, 320) }); t += 1.5; }
      else { for (let k = 0; k < 2; k++) q.push({ t: t + k * 0.8, type: 'rock', y: rnd(60, 340) }); t += 1.6; }
    }
    return q;
  }
  function hamSpawn(s, e, diff) {
    const f = { type: e.type, x: 680, y: e.y, by: e.y, t: 0, hitT: 0, amp: e.amp || 0, ph: rnd(0, 6) };
    if (e.type === 'drone') Object.assign(f, { hp: 1, r: 14, vx: -150 * diff, pts: 100, col: '#ff5fa2' });
    if (e.type === 'diver') Object.assign(f, { hp: 2, r: 15, vx: -170, pts: 150, col: '#ff3c5c', stop: rnd(420, 540), mode: 0 });
    if (e.type === 'gunner') Object.assign(f, { hp: 6, r: 22, vx: -120, pts: 300, col: '#b05cff', stop: rnd(500, 570), fire: 1.2, life: 11 });
    if (e.type === 'rock') Object.assign(f, { hp: 8, r: 26, vx: -80 * diff, vy: rnd(-30, 30), pts: 250, col: '#a0703a', rot: 0 });
    s.foes.push(f);
  }
  function hamNextWave(g) {
    const s = g.s;
    s.wave++;
    if (s.wave === 6) {
      s.boss = { x: 780, y: 200, t: 0, pat: 0, patT: 2.5, hitT: 0, laser: null, dying: 0, burst: 0, burstT: 0 };
      s.boss.max = s.boss.hp = Math.round(150 * (1 + s.loop * 0.5));
      g.say('WARNING!', 'EMPEROR MEOWZOR APPROACHES!', '#ff3c5c', 2.6);
      g.ctx.sfx.play('A4 - A4 - A4 - A4', { tempo: 380, type: 'sawtooth', vol: 0.07 });
      g.music(true, HAM_BOSS_MUSIC);
      return;
    }
    s.q = hamWave(s.wave); s.qt = 0; s.waveDelay = 1.8;
    g.say('WAVE ' + (s.wave + s.loop * 5), pick(['Here kitty kitty...', 'Cheeks loaded!', 'Squad, ASSEMBLE!', 'Meow-ch!', 'Fur-ocious!']));
    g.ctx.sfx.play('C5 G5 C6', { tempo: 500, vol: 0.07 });
  }
  function hamKill(g, f) {
    const s = g.s;
    g.add(f.pts, f.x, f.y - 14);
    g.burst(f.x, f.y, [f.col, '#fff', '#ffe600'], f.r > 20 ? 30 : 16, f.r > 20 ? 280 : 200);
    g.shake(f.r > 20 ? 7 : 3, 0.25);
    g.ctx.sfx.noise(0.25, { freq: 1600, sweep: 150, vol: 0.12 });
    g.ctx.sfx.tone(f.r > 20 ? 140 : 260, 0.18, { type: 'square', slide: 60, vol: 0.06 });
    const drop = { drone: 0.07, diver: 0.15, gunner: 0.6, rock: 0.45 }[f.type];
    if (Math.random() < drop) { const r = Math.random(); s.items.push({ x: f.x, y: f.y, t: 0, type: r < 0.45 ? 'P' : r < 0.65 ? 'S' : r < 0.8 ? 'B' : '$' }); }
    else if (Math.random() < 0.25) s.items.push({ x: f.x, y: f.y, t: 0, type: '$' });
  }
  function hamHit(g) {
    const s = g.s; if (s.inv > 0 || s.dead) return;
    if (s.shield) { s.shield = 0; s.inv = 1.2; g.burst(s.x, s.y, '#38f2ff', 26, 220); g.ctx.sfx.tone(900, 0.3, { type: 'sine', slide: 200, vol: 0.15 }); g.shake(5); return; }
    s.lives--; s.pow = Math.max(1, s.pow - 1); s.inv = 2.5;
    g.burst(s.x, s.y, ['#ffd23f', '#ff7a00', '#fff', '#f5a742'], 40, 300); g.shake(12, 0.5); g.flash('#ff3c5c', 0.2); g.ctx.sfx.hit();
    s.eb.length = 0;
    if (s.lives <= 0) { s.dead = true; g.burst(s.x, s.y, ['#ffd23f', '#e8262b', '#fff'], 60, 380); g.over(); }
    else g.pop(s.x, s.y - 30, 'OUCH!', '#ff3c5c', 20);
  }
  function hamBossDie(g) {
    const B = g.s.boss; B.dying = 2.4; B.hp = 0; g.s.eb.length = 0; B.laser = null;
    g.ctx.sfx.play('C4 G3 E3 C3:2', { tempo: 260, type: 'sawtooth', vol: 0.1 }); g.shake(9, 2.2); g.music(false);
  }
  function hamBomb(g) {
    const s = g.s; if (s.bombs <= 0 || s.dead) { g.ctx.sfx.error(); return; }
    s.bombs--; s.eb.length = 0; g.flash('#ffe600', 0.35); g.shake(14, 0.6);
    g.ctx.sfx.noise(0.9, { freq: 700, sweep: 60, vol: 0.4 }); g.ctx.sfx.tone(120, 0.6, { type: 'sawtooth', slide: 40, vol: 0.15 });
    for (const f of s.foes) { f.hp -= 10; if (f.hp <= 0) hamKill(g, f); }
    s.foes = s.foes.filter(f => f.hp > 0);
    if (s.boss && !s.boss.dying) { s.boss.hp -= 12; if (s.boss.hp <= 0) hamBossDie(g); }
    for (let i = 0; i < 40; i++) g.burst(rnd(0, 640), rnd(0, 400), ['#ffe600', '#ffb000', '#fff'], 1, 60, { size: 2 });
    g.pop(320, 200, 'CHEESE BOMB!', '#ffe600', 32);
  }
  const HAM = {
    id: 'space-hamster', accent: '#ffd23f', title: 'SPACE HAMSTER SQUAD',
    help: '<b>Drag anywhere</b> to fly Captain Nibbles &mdash; blasters fire on their own!<br>Grab <b class="y">P</b> power-ups, <b class="c">S</b> shields &amp; <b class="o">B</b> Cheese Bombs (tap the orange CHEESE button).<br>Survive 5 waves, then defeat <b>Emperor Meowzor!</b>',
    defaults: [['ZIL', 30000], ['NIB', 20000], ['SQK', 12000], ['MEW', 6000], ['TOM', 2000]],
    music: [
      { notes: 'E5 - E5 G5 - E5 D5 C5 - C5 E5 - D5 C5 B4 - E5 - E5 G5 - A5 G5 E5 - D5 E5 - G5 A5 B5 -', tempo: 360, type: 'square', vol: 0.035 },
      { notes: 'A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 G2 G3 A2 A3 A2 A3 A2 A3 A2 A3 F2 F3 F2 F3 G2 G3 E2 E3', tempo: 360, type: 'triangle', vol: 0.09 }
    ],
    init(g) {
      Object.assign(g.s, { x: 110, y: 200, lives: 3, inv: 3, pow: 1, shield: 0, bombs: 2, fireT: 0, pb: [], eb: [], foes: [], items: [], wave: 0, loop: 0, q: [], qt: 0, boss: null, waveDelay: 1.0, drag: null, keys: {}, stars: [], planetX: 520, dead: false });
      for (let i = 0; i < 90; i++) g.s.stars.push({ x: rnd(0, 640), y: rnd(0, 400), z: pick([1, 1, 2, 2, 3]) });
    },
    idle(g, dt) { const s = g.s; for (const st of s.stars) { st.x -= st.z * st.z * 30 * dt; if (st.x < 0) { st.x = 640; st.y = rnd(0, 400); } } s.y = 200 + Math.sin(g.t * 2) * 40; },
    update(g, dt) {
      // gentle start (wave 1 ~0.8x speed), ramps to full speed by wave 4, then harder each loop
      const s = g.s, diff = Math.min(1, 0.8 + Math.max(0, s.wave - 1) * 0.07) + s.loop * 0.35 + Math.max(0, s.wave - 4) * 0.05;
      for (const st of s.stars) { st.x -= st.z * st.z * 30 * dt; if (st.x < 0) { st.x = 640; st.y = rnd(0, 400); } }
      s.planetX -= 6 * dt; if (s.planetX < -200) s.planetX = 840;
      if (s.dead) return;
      const k = s.keys, sp = 300 * dt;
      if (k.ArrowUp || k.w) s.y -= sp; if (k.ArrowDown || k.s) s.y += sp; if (k.ArrowLeft || k.a) s.x -= sp; if (k.ArrowRight || k.d) s.x += sp;
      s.x = clamp(s.x, 30, 600); s.y = clamp(s.y, 40, 380);
      s.inv = Math.max(0, s.inv - dt);
      // auto-fire
      s.fireT -= dt;
      if (s.fireT <= 0) {
        s.fireT = s.pow >= 4 ? 0.11 : 0.15;
        const shot = (dy, a) => s.pb.push({ x: s.x + 28, y: s.y + 2 + dy, vx: Math.cos(a) * 640, vy: Math.sin(a) * 640 });
        if (s.pow === 1) shot(0, 0);
        else if (s.pow === 2) { shot(-6, 0); shot(6, 0); }
        else if (s.pow === 3) { shot(-6, 0); shot(6, 0); shot(0, -0.18); shot(0, 0.18); }
        else { shot(0, 0); shot(-9, 0); shot(9, 0); shot(0, -0.22); shot(0, 0.22); }
        g.ctx.sfx.tone(1100, 0.04, { type: 'square', vol: 0.022, slide: 500 });
      }
      for (let i = s.pb.length - 1; i >= 0; i--) { const b = s.pb[i]; b.x += b.vx * dt; b.y += b.vy * dt; if (b.x > 660 || b.y < -10 || b.y > 410) s.pb.splice(i, 1); }
      // waves
      if (!s.boss) {
        if (s.q.length) { s.qt += dt; while (s.q.length && s.q[0].t <= s.qt) hamSpawn(s, s.q.shift(), diff); }
        else if (!s.foes.length) { s.waveDelay -= dt; if (s.waveDelay <= 0) hamNextWave(g); }
      }
      const shoot = (x, y, a, v) => s.eb.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v });
      // foes
      for (let i = s.foes.length - 1; i >= 0; i--) {
        const f = s.foes[i]; f.t += dt; f.hitT -= dt;
        if (f.type === 'drone') { f.x += f.vx * dt; f.y = f.by + Math.sin(f.t * 3 + f.ph) * f.amp; }
        else if (f.type === 'diver') {
          if (f.mode === 0) { f.x += f.vx * dt; if (f.x < f.stop) { f.mode = 1; f.t = 0; } }
          else if (f.mode === 1) { f.y += (s.y - f.y) * dt * 2; f.x += Math.sin(f.t * 60) * 0.8; if (f.t > 0.7) { f.mode = 2; const a = Math.atan2(s.y - f.y, s.x - f.x); f.vx = Math.cos(a) * 300 * diff; f.vy = Math.sin(a) * 300 * diff; g.ctx.sfx.tone(300, 0.2, { type: 'sawtooth', slide: 900, vol: 0.04 }); } }
          else { f.x += f.vx * dt; f.y += f.vy * dt; if (Math.random() < 0.6) g.burst(f.x + 10, f.y, '#ff3c5c', 1, 30); }
        } else if (f.type === 'gunner') {
          if (f.x > f.stop) f.x += f.vx * dt; else { f.y += (s.y - f.y) * dt * 0.8; f.life -= dt; if (f.life < 0) f.stop = -999; }
          f.fire -= dt;
          if (f.fire <= 0 && f.x < 620) { f.fire = 1.6 / diff; const a = Math.atan2(s.y - f.y, s.x - f.x); [-0.2, 0, 0.2].forEach(d => shoot(f.x - 20, f.y, a + d, 170 * diff)); g.ctx.sfx.tone(500, 0.08, { type: 'square', slide: 250, vol: 0.04 }); }
        } else if (f.type === 'rock') { f.x += f.vx * dt; f.y += f.vy * dt; if (f.y < 30 || f.y > 370) f.vy *= -1; f.rot = (f.rot || 0) + dt * 2; }
        if (f.x < -60 || f.y < -80 || f.y > 480) s.foes.splice(i, 1);
      }
      // boss
      const B = s.boss;
      if (B) {
        B.t += dt; B.hitT -= dt;
        if (B.dying > 0) {
          B.dying -= dt;
          if (Math.random() < 0.35) { g.burst(B.x + rnd(-80, 80), B.y + rnd(-45, 45), ['#ffe600', '#ff7a00', '#fff', '#b05cff'], 14, 220); g.ctx.sfx.noise(0.2, { freq: 900, vol: 0.12 }); }
          B.y += 30 * dt;
          if (B.dying <= 0) {
            const bonus = 5000 * (s.loop + 1);
            g.burst(B.x, B.y, ['#ffe600', '#ff7a00', '#fff', '#b05cff', '#9dff3c'], 90, 450); g.flash('#fff', 0.45); g.shake(16, 0.7);
            g.add(bonus, B.x - 60, B.y); g.ctx.sfx.win();
            g.ctx.award('meowzor', '🐹', 'Defeated Emperor Meowzor');
            g.say('MEOWZOR DEFEATED!', '+' + bonus + '  &  1-UP!', '#9dff3c', 3.2);
            s.lives = Math.min(5, s.lives + 1); s.loop++; s.wave = 0; s.waveDelay = 3.6; s.boss = null;
            g.music(true);
          }
        } else {
          if (B.x > 520) B.x -= 90 * dt;
          else if (!B.laser) B.y = 200 + Math.sin(B.t * 0.8) * 110;
          B.patT -= dt;
          const rage = B.hp < B.max / 2;
          if (B.patT <= 0 && B.x <= 520 && !B.laser) {
            B.pat = (B.pat + 1) % 4; B.patT = rage ? 1.9 : 2.7;
            if (B.pat === 0) { for (let j = -5; j <= 5; j++) shoot(B.x - 60, B.y, Math.PI + j * 0.16, 180 * diff); g.ctx.sfx.tone(300, 0.2, { type: 'square', slide: 120, vol: 0.06 }); }
            if (B.pat === 1) { B.burst = rage ? 8 : 5; B.burstT = 0; }
            if (B.pat === 2) { for (let j = 0; j < 4; j++) s.foes.push({ type: 'drone', x: B.x - 40, y: B.y, by: clamp(B.y + (j - 1.5) * 60, 50, 350), t: 0, hitT: 0, amp: 25, ph: j, hp: 1, r: 14, vx: -170 * diff, pts: 100, col: '#ff5fa2' }); g.ctx.sfx.play('E5 C5 A4', { tempo: 600, vol: 0.06 }); }
            if (B.pat === 3) { B.laser = { t: 0 }; g.ctx.sfx.tone(200, 0.9, { type: 'sawtooth', slide: 1200, vol: 0.05 }); }
          }
          if (B.burst > 0) { B.burstT -= dt; if (B.burstT <= 0) { B.burstT = 0.13; B.burst--; shoot(B.x - 50, B.y, Math.atan2(s.y - B.y, s.x - B.x + 50), 260 * diff); g.ctx.sfx.tone(700, 0.05, { vol: 0.04 }); } }
          if (B.laser) {
            const L = B.laser; L.t += dt;
            if (L.t > 1.1 && L.t < 1.8) { if (Math.abs(s.y - B.y) < 14) hamHit(g); if (Math.random() < 0.5) g.burst(rnd(0, B.x - 60), B.y + rnd(-10, 10), '#ff3c5c', 1, 60); if (L.t - dt <= 1.1) { g.shake(6, 0.8); g.ctx.sfx.noise(0.8, { filter: 'bandpass', freq: 600, sweep: 2000, vol: 0.2 }); } }
            if (L.t > 1.8) B.laser = null;
          }
        }
      }
      // enemy bullets
      for (let i = s.eb.length - 1; i >= 0; i--) {
        const b = s.eb[i]; b.x += b.vx * dt; b.y += b.vy * dt;
        if (b.x < -10 || b.x > 650 || b.y < -10 || b.y > 410) { s.eb.splice(i, 1); continue; }
        if ((b.x - s.x) ** 2 + (b.y - s.y) ** 2 < 8 * 8) { s.eb.splice(i, 1); hamHit(g); }
      }
      // player bullets vs foes / boss
      for (let i = s.pb.length - 1; i >= 0; i--) {
        const b = s.pb[i]; let hit = false;
        for (const f of s.foes) {
          if (f.hp > 0 && (b.x - f.x) ** 2 + (b.y - f.y) ** 2 < (f.r + 5) ** 2) { f.hp--; f.hitT = 0.07; hit = true; if (f.hp <= 0) hamKill(g, f); break; }
        }
        if (!hit && B && !B.dying && B.x < 660 && ((b.x - B.x) / 80) ** 2 + ((b.y - B.y) / 50) ** 2 < 1) {
          B.hp--; if (B.hitT < -0.08) B.hitT = 0.05; hit = true; g.score += 10;
          if (B.hp <= 0) hamBossDie(g);
        }
        if (hit) { s.pb.splice(i, 1); g.burst(b.x, b.y, '#ffe600', 3, 90); }
      }
      s.foes = s.foes.filter(f => f.hp > 0);
      // body collisions
      for (const f of s.foes) if ((f.x - s.x) ** 2 + (f.y - s.y) ** 2 < (f.r + 4) ** 2) { hamHit(g); if (f.type !== 'rock') { f.hp = 0; hamKill(g, f); } }
      s.foes = s.foes.filter(f => f.hp > 0);
      if (B && !B.dying && ((s.x - B.x) / 75) ** 2 + ((s.y - B.y) / 45) ** 2 < 1) hamHit(g);
      // items
      for (let i = s.items.length - 1; i >= 0; i--) {
        const it = s.items[i]; it.t += dt; it.x -= 70 * dt; it.y += Math.sin(it.t * 4) * 0.6;
        if (it.x < -20) { s.items.splice(i, 1); continue; }
        if ((it.x - s.x) ** 2 + (it.y - s.y) ** 2 < 30 * 30) {
          s.items.splice(i, 1);
          if (it.type === 'P') { if (s.pow < 4) { s.pow++; g.pop(it.x, it.y, 'POWER UP!', '#ffe600', 18); } else g.add(500, it.x, it.y); g.ctx.sfx.play('C5 E5 G5 C6', { tempo: 900, vol: 0.08 }); }
          else if (it.type === 'S') { s.shield = 1; g.pop(it.x, it.y, 'SHIELD!', '#38f2ff', 18); g.ctx.sfx.sparkle(); }
          else if (it.type === 'B') { if (s.bombs < 3) s.bombs++; else g.add(300); g.pop(it.x, it.y, '+1 BOMB!', '#ff9a1f', 18); g.ctx.sfx.coin(); }
          else { g.add(50, it.x, it.y); g.ctx.sfx.coin(); }
          g.burst(it.x, it.y, '#fff', 10, 120);
        }
      }
    },
    draw(g, c) {
      const s = g.s, t = g.t;
      const gr = c.createLinearGradient(0, 0, 0, 400); gr.addColorStop(0, '#07031c'); gr.addColorStop(1, '#2a1460');
      c.fillStyle = gr; c.fillRect(-20, -20, 680, 440);
      const neb = c.createRadialGradient(200, 120, 10, 200, 120, 220); neb.addColorStop(0, 'rgba(255,95,162,.25)'); neb.addColorStop(1, 'rgba(255,95,162,0)');
      c.fillStyle = neb; c.fillRect(0, 0, 640, 400);
      const px = s.planetX;
      circ(c, px, 320, 70, '#ff5fa2'); circ(c, px - 20, 300, 14, '#e0478a'); circ(c, px + 25, 340, 9, '#e0478a'); circ(c, px + 10, 290, 6, '#e0478a');
      c.save(); c.translate(px, 320); c.rotate(-0.3); c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.beginPath(); c.ellipse(0, 0, 110, 22, 0, 0.15, Math.PI - 0.15, true); c.stroke(); c.restore();
      for (const st of s.stars) { c.fillStyle = st.z === 3 ? '#fff' : st.z === 2 ? '#aab' : '#667'; c.fillRect(st.x, st.y, st.z === 3 ? 8 : st.z, st.z === 3 ? 2 : st.z); }
      // items
      for (const it of s.items) {
        if (it.type === '$') { c.save(); c.translate(it.x, it.y); c.rotate(it.t * 3); ell(c, 0, 0, 5, 9, '#333', '#111', 1); c.fillStyle = '#eee'; c.fillRect(-1, -7, 2, 14); c.restore(); continue; }
        const col = { P: '#ffd23f', S: '#38f2ff', B: '#ff9a1f' }[it.type];
        const p = 1 + Math.sin(it.t * 8) * 0.1;
        c.save(); c.translate(it.x, it.y); c.scale(p, p);
        rr(c, -13, -13, 26, 26, 8); c.fillStyle = col; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#fff'; c.stroke();
        g.txt(it.type, 0, 2, 18, '#111', 'center', 'Luckiest Guy', null);
        c.restore();
      }
      // foes
      for (const f of s.foes) {
        const col = f.hitT > 0 ? '#fff' : f.col;
        if (f.type === 'rock') {
          c.save(); c.translate(f.x, f.y); c.rotate(f.rot || 0);
          circ(c, 0, 0, f.r, f.hitT > 0 ? '#fff' : '#a0703a', '#111', 2.5);
          c.strokeStyle = '#6b4520'; c.lineWidth = 2;
          for (let j = 0; j < 6; j++) { c.beginPath(); c.arc(rnd(-1, 1) + Math.cos(j) * 8, Math.sin(j * 2) * 8, 10 + j, j, j + 2.2); c.stroke(); }
          c.restore();
        } else drawCat(c, f.x, f.y, f.r, col, t, f.type === 'diver' || f.type === 'gunner' ? 'angry' : '');
        if (f.type === 'gunner') { c.fillStyle = '#555'; c.fillRect(f.x - f.r - 14, f.y + f.r * 0.5, 16, 6); }
      }
      // boss
      const B = s.boss;
      if (B) {
        if (B.laser && !B.dying) {
          const L = B.laser;
          if (L.t < 1.1) { c.strokeStyle = `rgba(255,60,92,${0.4 + 0.4 * Math.sin(t * 40)})`; c.lineWidth = 2; c.setLineDash([10, 8]); c.beginPath(); c.moveTo(B.x - 60, B.y); c.lineTo(0, B.y); c.stroke(); c.setLineDash([]); circ(c, B.x - 62, B.y, 6 + L.t * 12, 'rgba(255,60,92,.7)'); }
          else { const w = 13 + Math.sin(t * 60) * 3; c.fillStyle = 'rgba(255,60,92,.85)'; c.fillRect(0, B.y - w, B.x - 55, w * 2); c.fillStyle = '#fff'; c.fillRect(0, B.y - w * 0.35, B.x - 55, w * 0.7); }
        }
        ell(c, B.x + 10, B.y + 30, 100, 28, B.hitT > 0 ? '#fff' : '#7d88b0', '#111', 3);
        ell(c, B.x + 10, B.y + 24, 80, 12, '#5c668c');
        for (let j = -3; j <= 3; j++) circ(c, B.x + 10 + j * 26, B.y + 36, 5, (Math.floor(t * 6) + j) & 1 ? '#ffe600' : '#ff3cac', '#111', 1);
        c.beginPath(); c.arc(B.x, B.y + 18, 62, Math.PI, 0); c.fillStyle = 'rgba(160,220,255,.3)'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#111'; c.stroke();
        drawCat(c, B.x, B.y + 2, 36, B.hitT > 0 ? '#fff' : '#b05cff', t, 'boss');
        c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 3; c.beginPath(); c.arc(B.x, B.y + 18, 54, 3.5, 4.2); c.stroke();
      }
      // bullets
      for (const b of s.pb) { c.fillStyle = '#fff'; rr(c, b.x - 8, b.y - 2.5, 16, 5, 2.5); c.fill(); c.fillStyle = '#ffe600'; c.fillRect(b.x - 12, b.y - 1.5, 6, 3); }
      for (const b of s.eb) { circ(c, b.x, b.y, 6.5, '#ff5fa2', '#111', 1.5); c.strokeStyle = '#fff'; c.lineWidth = 1; c.beginPath(); c.arc(b.x, b.y, 4, t * 10, t * 10 + 2); c.stroke(); }
      // player
      if (!s.dead && (s.inv <= 0 || Math.floor(t * 14) % 2)) {
        drawHamShip(c, s.x, s.y, t);
        if (s.shield) { circ(c, s.x, s.y, 30, 'rgba(56,242,255,.18)', `rgba(56,242,255,${0.6 + 0.3 * Math.sin(t * 10)})`, 2.5); }
      }
      if (g.state === 'play') {
        // Cheese Bomb button: beveled 2003-Flash style square with a drawn cheese wedge
        c.globalAlpha = s.bombs ? 1 : 0.45;
        c.fillStyle = '#ff9a1f'; c.fillRect(12, 324, 64, 64);
        c.fillStyle = '#ffd08a'; c.fillRect(12, 324, 64, 4); c.fillRect(12, 324, 4, 64);
        c.fillStyle = '#a34f00'; c.fillRect(12, 384, 64, 4); c.fillRect(72, 324, 4, 64);
        c.strokeStyle = '#000'; c.lineWidth = 2; c.strokeRect(11, 323, 66, 66);
        c.beginPath(); c.moveTo(24, 368); c.lineTo(64, 368); c.lineTo(64, 344); c.closePath(); c.fillStyle = '#ffe600'; c.fill(); c.stroke();
        circ(c, 54, 360, 3, '#e0a800'); circ(c, 44, 364, 2, '#e0a800'); circ(c, 58, 352, 2, '#e0a800');
        c.globalAlpha = 1;
        g.txt('x' + s.bombs, 80, 380, 14, '#fff');
      }
    },
    hud(g, c) {
      const s = g.s;
      hud(g, c, [['SCORE ' + g.score, 12], [s.boss ? 'BOSS!' : 'WAVE ' + Math.max(1, s.wave + s.loop * 5), 628, 'right', '#ffd23f']]);
      for (let i = 0; i < s.lives; i++) { circ(c, 22 + i * 22, 40, 8, '#f5a742', '#111', 1.5); circ(c, 17 + i * 22, 33, 3, '#f5a742', '#111', 1); circ(c, 27 + i * 22, 33, 3, '#f5a742', '#111', 1); }
      for (let i = 0; i < 4; i++) { c.fillStyle = i < s.pow ? '#ffe600' : 'rgba(255,255,255,.2)'; c.fillRect(560 + i * 17, 30, 13, 7); }
      const B = s.boss;
      if (B && B.x < 640) {
        c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(170, 32, 300, 14);
        c.fillStyle = B.hp < B.max / 2 ? '#ff3c5c' : '#b05cff'; c.fillRect(172, 34, 296 * Math.max(0, B.hp) / B.max, 10);
        g.txt('EMPEROR MEOWZOR', 320, 56, 13, '#fff');
      }
    },
    down(g, p) { const s = g.s; if (Math.hypot(p.x - 44, p.y - 356) < 44) { hamBomb(g); return; } s.drag = { sx: p.x, sy: p.y, ox: s.x, oy: s.y }; },
    move(g, p) {
      const s = g.s, d = s.drag; if (!d) return;
      s.x = clamp(d.ox + (p.x - d.sx) * 1.3, 30, 600); s.y = clamp(d.oy + (p.y - d.sy) * 1.3, 40, 380);
      d.ox = s.x - (p.x - d.sx) * 1.3; d.oy = s.y - (p.y - d.sy) * 1.3;
    },
    up(g) { g.s.drag = null; },
    key(g, k, d) { g.s.keys[k] = d; if (d && (k === 'b' || k === 'x' || k === ' ')) hamBomb(g); }
  };

  /* ================= GAME 2: SKATE RAT (side-scrolling skate runner) ================= */
  const GY = 330;
  const TRICKS = [['KICKFLIP', 100, 0.32, 'flip'], ['HEELFLIP', 100, 0.32, 'flip'], ['POP SHUV-IT', 80, 0.28, 'shuv'], ['360 FLIP', 200, 0.42, 'both'],
    ['CHEESE GRAB', 150, 0.38, 'grab'], ['RAT-TAIL GRAB', 160, 0.4, 'grab'], ['IMPOSSIBLE', 250, 0.48, 'imp'], ['DOUBLE KICKFLIP', 300, 0.52, 'flip2'], ['SEWER SPIN 540', 400, 0.62, 'spin']];
  const GRINDS = ['50-50 GRIND', 'BOARDSLIDE', 'NOSEGRIND', 'CROOKED GRIND', 'TAILSLIDE'];
  function srJump(g) {
    const s = g.s; if (s.air || s.stun > 0 || s.dead) return;
    s.vy = -560; s.air = true; s.rail = null; s.hold = true; s.holdT = 0; s.landT = 0;
    g.ctx.sfx.jump(); g.burst(150, s.y, '#ddd', 6, 80, { grav: 300 });
  }
  function srTrick(g) {
    const s = g.s;
    if (!s.air) { srJump(g); return; }
    if (s.trick || s.stun > 0 || s.dead) return;
    // time left before landing (ignoring held-jump float)
    const G = 1700, h = GY - s.y, tl = (s.vy + Math.sqrt(Math.max(0, s.vy * s.vy + 2 * G * h))) / G;
    const fit = TRICKS.filter(T => T[2] < tl * 0.92);
    const T = fit.length ? pick(fit.slice(-4)) : TRICKS[2];
    s.trick = { name: T[0], pts: T[1], dur: T[2], kind: T[3], t: 0 };
    g.ctx.sfx.tone(500, 0.12, { type: 'triangle', slide: 1100, vol: 0.08 });
  }
  function srCombo(g, name, pts) {
    const s = g.s;
    if (!s.combo) s.combo = { names: [], pts: 0 };
    s.combo.names.push(name); s.combo.pts += pts;
    g.pop(150, s.y - 70, name, '#8be01a', 15);
  }
  function srSketchy(g) {
    // trick nearly finished when we touched down: count it, at half value
    const s = g.s, tr = s.trick;
    if (tr && tr.t / tr.dur >= 0.7) { s.trick = null; srCombo(g, 'SKETCHY ' + tr.name, Math.round(tr.pts / 2)); return true; }
    return false;
  }
  function srBail(g) {
    const s = g.s;
    s.combo = null; s.trick = null; s.stun = 0.9;
    g.pop(150, s.y - 70, 'BAIL!', '#ff3c5c', 26); g.shake(6); g.ctx.sfx.splat();
    g.burst(150, s.y - 10, ['#ddd', '#9aa3ad'], 12, 160, { grav: 500 });
  }
  function srCrash(g, o) {
    const s = g.s;
    if (s.inv > 0 || s.dead) return;
    s.lives--; s.inv = 2.2; s.stun = Math.max(s.stun, 0.9); s.combo = null; s.trick = null;
    o.hit = true; o.vy = -380; o.vr = rnd(-10, 10);
    g.shake(11, 0.45); g.flash('#ff3c5c', 0.15); g.ctx.sfx.hit();
    g.burst(160, s.y - 20, ['#ff7a00', '#fff', '#9aa3ad'], 26, 260, { grav: 600 });
    if (s.lives <= 0) { s.dead = true; g.say('WIPEOUT!', null, '#ff3c5c', 1.3); g.over('WIPEOUT!'); }
    else g.pop(150, s.y - 80, 'SLAM!', '#ff3c5c', 26);
  }
  function srSpawn(g) {
    const s = g.s, X = 700, O = (o) => s.objs.push(Object.assign({ x: X, y: GY }, o));
    // first ~30s: only low obstacles, rails and cheese; the tricky stuff unlocks with distance
    const opts = s.dist < 6000 ? ['cone', 'cone', 'rail', 'rail', 'ramp', 'cheese', 'cheese'] : ['cone', 'cone', 'can', 'hydrant', 'rail', 'rail', 'railcone', 'ramp', 'cheese', 'double'];
    if (s.dist > 9000) opts.push('pigeon', 'pigeon', 'railcan');
    const P = pick(opts);
    let w = 60;
    if (P === 'cone') O({ type: 'ob', kind: 'cone', w: 22, h: 30 });
    else if (P === 'can') O({ type: 'ob', kind: 'can', w: 30, h: 44 });
    else if (P === 'hydrant') O({ type: 'ob', kind: 'hyd', w: 24, h: 34 });
    else if (P === 'pigeon') O({ type: 'ob', kind: 'pigeon', w: 30, h: 20, y: GY - 72 - rnd(0, 26), vx: -90 });
    else if (P === 'double') { O({ type: 'ob', kind: 'cone', w: 22, h: 30 }); O({ type: 'ob', kind: 'cone', w: 22, h: 30, x: X + 230 + s.speed * 0.2 }); w = 280 + s.speed * 0.2; }
    else if (P === 'rail' || P === 'railcone' || P === 'railcan') {
      w = rnd(200, 340);
      O({ type: 'rail', w, y: GY - 46 });
      for (let i = 0; i < 3; i++) O({ type: 'cheese', x: X + w * (i + 1) / 4, y: GY - 96 });
      if (P === 'railcone') { O({ type: 'ob', kind: 'cone', w: 22, h: 30, x: X + w + 70 }); w += 100; }
      if (P === 'railcan') { O({ type: 'ob', kind: 'can', w: 30, h: 44, x: X + w * 0.5 }); }
    } else if (P === 'ramp') {
      O({ type: 'ramp', w: 70, h: 30 });
      for (let i = 0; i < 5; i++) O({ type: 'cheese', x: X + 150 + i * 46, y: GY - 120 - Math.sin(i / 4 * Math.PI) * 70 });
      w = 380;
    } else { for (let i = 0; i < 5; i++) O({ type: 'cheese', x: X + i * 40, y: GY - 90 }); w = 200; }
    s.next = w + rnd(200, 360) + s.speed * 0.45 + (s.dist < 6000 ? 140 : 0);
  }
  function drawSkateboard(c, x, y, under) {
    c.fillStyle = '#111'; rr(c, x - 22, y - 6, 44, 6, 3); c.fill();
    c.fillStyle = under ? '#ff7a00' : '#333'; rr(c, x - 20, y - 5, 40, 3, 1.5); c.fill();
    if (under) { c.fillStyle = '#8be01a'; c.fillRect(x - 6, y - 5, 12, 3); }
    circ(c, x - 13, y + 2, 3.5, '#ff7a00', '#111', 1.5); circ(c, x + 13, y + 2, 3.5, '#ff7a00', '#111', 1.5);
  }
  function drawRat(c, x, y, s, t) {
    c.save(); c.translate(x, y);
    if (s.stun > 0 && !s.dead) c.rotate(Math.sin(t * 30) * 0.4);
    const tr = s.trick, p = tr ? tr.t / tr.dur : 0;
    const crouch = s.air ? (tr && tr.kind === 'grab' ? 8 : 3) : (s.rail ? 4 : Math.sin(t * 8) * 1.2);
    if (tr && tr.kind === 'spin') c.scale(Math.cos(p * Math.PI * 3) || 0.01, 1);
    // board
    c.save(); c.translate(0, -4 + (tr ? Math.sin(p * Math.PI) * 8 : 0));
    let under = false;
    if (s.rail) c.rotate(-0.08);
    if (tr) {
      if (tr.kind === 'flip') { const k = Math.cos(p * Math.PI * 2); c.scale(1, k); under = k < 0; }
      else if (tr.kind === 'flip2') { const k = Math.cos(p * Math.PI * 4); c.scale(1, k); under = k < 0; }
      else if (tr.kind === 'shuv') c.scale(Math.cos(p * Math.PI * 2), 1);
      else if (tr.kind === 'both') { const k = Math.cos(p * Math.PI * 2); c.scale(k, k); under = k < 0; }
      else if (tr.kind === 'imp') { c.translate(0, -16); c.rotate(p * Math.PI * 2); c.translate(0, 16); }
      else if (tr.kind === 'grab') c.translate(0, -10);
    }
    if (!(s.stun > 0 && s.dead)) drawSkateboard(c, 0, 4, under);
    c.restore();
    c.translate(0, crouch);
    c.strokeStyle = '#111'; c.lineWidth = 2;
    // tail
    c.lineWidth = 5; c.beginPath(); c.moveTo(-10, -18); c.quadraticCurveTo(-30, -16 + Math.sin(t * 10) * 6, -38, -34 + Math.sin(t * 7) * 4); c.stroke();
    c.lineWidth = 3; c.strokeStyle = '#f3a0b0'; c.stroke();
    c.strokeStyle = '#111';
    // legs
    c.lineWidth = 4; c.beginPath(); c.moveTo(-6, -16); c.lineTo(-10, -6); c.moveTo(6, -16); c.lineTo(10, -6); c.stroke();
    // body
    ell(c, 0, -24, 12, 13, '#8be01a', '#111', 2.5);
    // arm
    c.lineWidth = 4; c.beginPath(); c.moveTo(4, -28);
    if (tr && tr.kind === 'grab') c.lineTo(6, -8); else if (s.air) c.lineTo(18, -40); else c.lineTo(16, -22);
    c.stroke();
    // head
    c.save(); c.translate(4, -42);
    circ(c, -8, -10, 7, '#9aa3ad', '#111', 2); circ(c, -8, -10, 3.5, '#ffb3c4');
    circ(c, 6, -12, 7, '#9aa3ad', '#111', 2); circ(c, 6, -12, 3.5, '#ffb3c4');
    c.beginPath(); c.moveTo(-12, 0); c.quadraticCurveTo(-10, -10, 2, -10); c.quadraticCurveTo(12, -8, 22, 2); c.quadraticCurveTo(12, 8, 0, 8); c.quadraticCurveTo(-12, 8, -12, 0); c.fillStyle = '#9aa3ad'; c.fill(); c.lineWidth = 2.5; c.stroke();
    circ(c, 22, 2, 3, '#ff7f9f', '#111', 1.5);
    circ(c, 6, -2, 3.2, '#fff', '#111', 1); circ(c, 7, -2, 1.6, '#111');
    c.fillStyle = '#fff'; c.fillRect(14, 6, 3, 4);
    // backwards cap
    c.fillStyle = '#ff7a00'; c.beginPath(); c.moveTo(-12, -4); c.quadraticCurveTo(-8, -16, 6, -12); c.lineTo(6, -6); c.closePath(); c.fill(); c.lineWidth = 2; c.stroke();
    c.beginPath(); c.moveTo(-11, -6); c.lineTo(-22, -3); c.lineTo(-11, -1); c.closePath(); c.fill(); c.stroke();
    c.restore();
    c.restore();
  }
  const SKATE = {
    id: 'skate-rat', accent: '#8be01a', title: 'SKATE RAT',
    help: 'Tap the <b>LEFT side</b> to ollie (hold for big air). Tap the <b>RIGHT side</b> in mid-air for tricks!<br>Land on <b>rails</b> to grind. Chain tricks before touching down for <b>COMBO MULTIPLIERS</b> &mdash; but land a trick halfway and you\'ll <b>BAIL!</b> Dodge cones, cans &amp; pigeons.',
    defaults: [['RIZ', 15000], ['DAV', 10000], ['CHD', 6000], ['SK8', 3000], ['TOM', 1000]],
    music: [
      { notes: 'E4 E4 G4 A4 - A4 G4 E4 D4 D4 E4 G4 - B4 A4 G4', tempo: 340, type: 'square', vol: 0.035 },
      { notes: 'E2 E2 E3 E2 E2 E2 E3 E2 C2 C2 C3 C2 D2 D2 D3 D2', tempo: 340, type: 'sawtooth', vol: 0.045 }
    ],
    init(g) {
      Object.assign(g.s, { y: GY, vy: 0, air: false, rail: null, speed: 250, dist: 0, lives: 3, inv: 0, stun: 0, objs: [], next: 350, trick: null, combo: null, landT: 0, hold: false, holdT: 0, bgx: 0, distAcc: 0, dead: false, best: 0 });
      const b = g.s.blds = [], n = g.s.near = [];
      for (let x = 0; x < 1000;) { const w = rnd(50, 110); b.push({ x, w, h: rnd(30, 95) }); x += w + rnd(0, 10); }
      for (let x = 0; x < 1200;) { const w = rnd(80, 150); n.push({ x, w, h: rnd(90, 170), c: pick(['#2a1240', '#341650', '#22103a']) }); x += w + rnd(20, 60); }
    },
    idle(g, dt) { g.s.bgx += 180 * dt; },
    update(g, dt) {
      const s = g.s;
      s.speed = Math.min(520, 220 + Math.max(0, s.dist - 3000) * 0.0055);
      const v = s.dead ? s.speed * 0.3 : s.speed;
      s.bgx += v * dt; s.dist += v * dt;
      s.distAcc += v * dt * 0.02; if (s.distAcc >= 1) { g.score += Math.floor(s.distAcc); s.distAcc %= 1; }
      s.inv = Math.max(0, s.inv - dt); s.stun = Math.max(0, s.stun - dt);
      s.next -= v * dt; if (s.next <= 0 && !s.dead) srSpawn(g);
      // objects
      for (let i = s.objs.length - 1; i >= 0; i--) {
        const o = s.objs[i];
        o.x += (-v + (o.vx || 0)) * dt;
        if (o.hit) { o.y += o.vy * dt; o.vy += 1200 * dt; o.rot = (o.rot || 0) + o.vr * dt; o.x += 200 * dt; }
        if (o.x + (o.w || 20) < -120 || o.y > 600) s.objs.splice(i, 1);
      }
      // trick progress
      if (s.trick) { s.trick.t += dt; if (s.trick.t >= s.trick.dur) { srCombo(g, s.trick.name, s.trick.pts); s.trick = null; g.ctx.sfx.tone('A5', 0.08, { type: 'square', vol: 0.05 }); } }
      // physics
      if (s.air) {
        const grav = (s.hold && s.vy < 0 && s.holdT < 0.24) ? 850 : 1700;
        s.holdT += dt;
        const py = s.y;
        s.vy += grav * dt; s.y += s.vy * dt;
        if (s.vy > 0) for (const o of s.objs) {
          if (o.type === 'rail' && 150 > o.x - 6 && 150 < o.x + o.w - 4 && py <= o.y + 8 && s.y >= o.y) {
            s.y = o.y; s.vy = 0; s.air = false;
            if (s.trick && !srSketchy(g)) { srBail(g); s.air = true; break; }
            s.rail = o; srCombo(g, pick(GRINDS), 50); g.ctx.sfx.noise(0.15, { filter: 'highpass', freq: 3000, vol: 0.15 }); break;
          }
        }
        if (s.air && s.y >= GY) {
          s.y = GY; s.vy = 0; s.air = false; s.landT = 0;
          if (s.trick && !srSketchy(g)) srBail(g);
          else { g.burst(150, GY, '#ccc', 8, 90, { grav: 200 }); g.ctx.sfx.tone(110, 0.08, { type: 'square', vol: 0.08 }); if (s.combo) g.ctx.sfx.tone('E6', 0.1, { type: 'sine', vol: 0.06 }); }
        }
      } else if (s.rail) {
        const o = s.rail; s.y = o.y;
        if (s.combo) s.combo.pts += 160 * dt;
        if (Math.random() < 0.7) g.burst(150 + rnd(-14, 14), s.y + 2, ['#ffe600', '#ff7a00', '#fff'], 1, 140, { ang: Math.PI * 0.85, spread: 0.6, grav: 400, size: 0.7 });
        if (Math.random() < 0.08) g.ctx.sfx.noise(0.08, { filter: 'highpass', freq: 4000, vol: 0.06 });
        if (150 > o.x + o.w || o.hit) { s.rail = null; s.air = true; s.vy = 0; s.hold = false; }
      } else {
        // on ground: ramps + banking
        for (const o of s.objs) if (o.type === 'ramp' && !o.used && 150 > o.x + 14 && 150 < o.x + o.w) {
          o.used = true; s.vy = -820; s.air = true; s.hold = false; s.y = GY - 10; s.landT = 0;
          g.pop(150, GY - 80, 'BIG AIR!', '#38f2ff', 20); g.ctx.sfx.boing(); break;
        }
        if (s.combo && !s.air) {
          s.landT += dt;
          if (s.landT > 0.6) {
            const n = s.combo.names.length, tot = Math.round(s.combo.pts) * Math.min(n, 10);
            g.add(tot); g.pop(320, 150, (n > 1 ? n + 'x COMBO! ' : '') + '+' + tot, n >= 3 ? '#ffe600' : '#fff', n >= 3 ? 28 : 20);
            if (n >= 3) { g.ctx.sfx.play('C5 E5 G5 C6', { tempo: 800, vol: 0.08 }); g.burst(320, 150, ['#ffe600', '#8be01a', '#ff7a00'], 30, 260); }
            else g.ctx.sfx.coin();
            if (n >= 5) g.ctx.award('combo', '🛹', 'Skate Rat: 5x Sick Combo!');
            s.best = Math.max(s.best, n);
            s.combo = null;
          }
        }
      }
      // collisions
      const rx0 = 142, rx1 = 158, ry0 = s.y - 40, ry1 = s.y - 2;
      for (const o of s.objs) {
        if (o.hit) continue;
        if (o.type === 'ob') { const top = o.y - o.h; if (o.x + 5 < rx1 && o.x + o.w - 5 > rx0 && top + 7 < ry1 && o.y > ry0) srCrash(g, o); }
        else if (o.type === 'cheese' && !o.got && Math.abs(o.x - 150) < 30 && Math.abs(o.y - (s.y - 24)) < 38) {
          o.got = true; o.hit = true; o.vy = -10; o.vr = 0; o.y = -999; g.add(25, 150, s.y - 60, '#ffe600'); g.ctx.sfx.coin(); g.burst(150, s.y - 30, '#ffe600', 8, 120);
        }
      }
    },
    draw(g, c) {
      const s = g.s, t = g.t;
      const sky = c.createLinearGradient(0, 0, 0, GY); sky.addColorStop(0, '#2b1055'); sky.addColorStop(0.55, '#ff4f8b'); sky.addColorStop(1, '#ffb347');
      c.fillStyle = sky; c.fillRect(-20, -20, 680, GY + 20);
      circ(c, 470, 190, 70, '#ffe66b');
      c.fillStyle = '#ff4f8b'; for (let i = 0; i < 5; i++) c.fillRect(390, 180 + i * 14, 160, 3 + i);
      // far skyline
      const off1 = -(s.bgx * 0.15) % 1000;
      c.fillStyle = '#5a2370';
      for (const k of [0, 1000]) for (const b of s.blds) c.fillRect(b.x + off1 + k, GY - 30 - b.h, b.w, b.h + 30);
      // near buildings
      const off2 = -(s.bgx * 0.45) % 1200;
      for (const k of [0, 1200]) for (const b of s.near) {
        const bx = b.x + off2 + k; if (bx > 660 || bx + b.w < -20) continue;
        c.fillStyle = b.c; c.fillRect(bx, GY - b.h, b.w, b.h);
        c.fillStyle = '#ffd86b';
        for (let wy = GY - b.h + 12; wy < GY - 20; wy += 22) for (let wx = bx + 10; wx < bx + b.w - 14; wx += 20) if (((wx * 7 + wy * 3) | 0) % 5 < 2) c.fillRect(wx, wy, 9, 11);
      }
      // ground
      c.fillStyle = '#7b7f8a'; c.fillRect(-20, GY, 680, 50);
      c.fillStyle = '#a9adb8'; c.fillRect(-20, GY, 680, 6);
      c.fillStyle = '#2d2d36'; c.fillRect(-20, GY + 46, 680, 70);
      c.strokeStyle = '#5d616b'; c.lineWidth = 2;
      const o3 = -(s.bgx % 90);
      for (let x = o3; x < 660; x += 90) { c.beginPath(); c.moveTo(x, GY + 6); c.lineTo(x - 10, GY + 46); c.stroke(); }
      c.fillStyle = '#ffe600'; const o4 = -(s.bgx % 120); for (let x = o4; x < 660; x += 120) c.fillRect(x, GY + 66, 60, 5);
      // objects
      for (const o of s.objs) {
        c.save();
        if (o.hit && o.type !== 'cheese') { c.translate(o.x + o.w / 2, o.y - o.h / 2); c.rotate(o.rot || 0); c.translate(-(o.x + o.w / 2), -(o.y - o.h / 2)); }
        if (o.type === 'rail') {
          c.fillStyle = '#555'; for (let px = o.x + 10; px < o.x + o.w; px += 70) c.fillRect(px, o.y, 6, GY - o.y);
          c.fillStyle = '#ddd'; rr(c, o.x, o.y - 5, o.w, 7, 3); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke();
          c.fillStyle = '#fff'; c.fillRect(o.x + 4, o.y - 4, o.w - 8, 2);
        } else if (o.type === 'ramp') {
          c.beginPath(); c.moveTo(o.x, GY); c.quadraticCurveTo(o.x + o.w * 0.7, GY - 4, o.x + o.w, GY - o.h); c.lineTo(o.x + o.w, GY); c.closePath();
          c.fillStyle = '#c47a2c'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2.5; c.stroke();
        } else if (o.type === 'cheese') {
          if (o.got) { c.restore(); continue; }
          const bob = Math.sin(t * 5 + o.x * 0.05) * 3;
          c.beginPath(); c.moveTo(o.x - 11, o.y + 7 + bob); c.lineTo(o.x + 11, o.y + 7 + bob); c.lineTo(o.x + 11, o.y - 3 + bob); c.lineTo(o.x - 11, o.y + 1 + bob); c.closePath();
          c.fillStyle = '#ffd23f'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke();
          circ(c, o.x + 3, o.y + 3 + bob, 2, '#e0a800'); circ(c, o.x - 4, o.y + 4 + bob, 1.5, '#e0a800');
        } else if (o.kind === 'cone') {
          c.beginPath(); c.moveTo(o.x, o.y); c.lineTo(o.x + o.w / 2, o.y - o.h); c.lineTo(o.x + o.w, o.y); c.closePath(); c.fillStyle = '#ff7a00'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke();
          c.fillStyle = '#fff'; c.fillRect(o.x + 6, o.y - 17, o.w - 12, 5); c.fillStyle = '#111'; c.fillRect(o.x - 3, o.y - 3, o.w + 6, 4);
        } else if (o.kind === 'can') {
          c.fillStyle = '#6c7a89'; rr(c, o.x, o.y - o.h, o.w, o.h, 3); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke();
          c.strokeStyle = '#4b5663'; for (let k = 6; k < o.w; k += 7) { c.beginPath(); c.moveTo(o.x + k, o.y - o.h + 8); c.lineTo(o.x + k, o.y - 3); c.stroke(); }
          c.fillStyle = '#8a98a8'; rr(c, o.x - 3, o.y - o.h - 5, o.w + 6, 7, 3); c.fill(); c.strokeStyle = '#111'; c.stroke();
          c.fillStyle = '#7cff4f'; c.fillRect(o.x + 5, o.y - o.h - 9, 6, 4);
        } else if (o.kind === 'hyd') {
          c.fillStyle = '#e8262b'; rr(c, o.x + 3, o.y - o.h + 6, o.w - 6, o.h - 6, 4); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke();
          circ(c, o.x + o.w / 2, o.y - o.h + 6, o.w / 2 - 3, '#e8262b', '#111', 2); c.fillStyle = '#e8262b'; c.fillRect(o.x - 2, o.y - o.h + 14, o.w + 4, 7); c.strokeRect(o.x - 2, o.y - o.h + 14, o.w + 4, 7);
        } else if (o.kind === 'pigeon') {
          const fl = Math.sin(t * 20) * 8, cx = o.x + 15, cy = o.y - 10;
          ell(c, cx, cy, 14, 9, '#8a8fa8', '#111', 2); circ(c, cx - 12, cy - 6, 6, '#8a8fa8', '#111', 2);
          c.fillStyle = '#ffb000'; c.beginPath(); c.moveTo(cx - 18, cy - 7); c.lineTo(cx - 24, cy - 5); c.lineTo(cx - 18, cy - 3); c.fill();
          circ(c, cx - 13, cy - 7, 1.5, '#111');
          c.fillStyle = '#6a6f88'; c.beginPath(); c.moveTo(cx - 2, cy - 2); c.lineTo(cx + 8, cy - 2 - 10 - fl); c.lineTo(cx + 12, cy - 2); c.closePath(); c.fill(); c.stroke();
        }
        c.restore();
      }
      // rat
      if (s.inv <= 0 || Math.floor(t * 14) % 2) drawRat(c, 150, s.y, s, t);
      if (g.state === 'play') {
        // beveled 2003-Flash touch hints (whole left / right halves are live)
        c.globalAlpha = 0.55;
        for (const [bx, col] of [[10, '#8be01a'], [510, '#ff7a00']]) {
          c.fillStyle = col; c.fillRect(bx, 340, 120, 50);
          c.fillStyle = '#fff'; c.fillRect(bx, 340, 120, 4); c.fillRect(bx, 340, 4, 50);
          c.fillStyle = '#000'; c.fillRect(bx, 386, 120, 4); c.fillRect(bx + 116, 340, 4, 50);
        }
        c.globalAlpha = 1;
        g.txt('JUMP', 70, 366, 20, '#fff', 'center', 'Luckiest Guy', '#000');
        g.txt('TRICK', 570, 366, 20, '#fff', 'center', 'Luckiest Guy', '#000');
      }
    },
    hud(g, c) {
      const s = g.s;
      hud(g, c, [['SCORE ' + g.score, 12], [Math.floor(s.dist / 10) + 'm', 628, 'right', '#8be01a']]);
      for (let i = 0; i < 3; i++) { c.globalAlpha = i < s.lives ? 1 : 0.25; drawSkateboard(c, 30 + i * 50, 44, false); }
      c.globalAlpha = 1;
      if (s.combo) {
        const n = s.combo.names;
        const line = (n.length > 3 ? '... + ' : '') + n.slice(-3).join(' + ');
        g.txt(line, 320, 70, 15, '#fff');
        g.txt(Math.round(s.combo.pts) + ' x ' + Math.min(n.length, 10), 320, 94, 26, n.length >= 3 ? '#ffe600' : '#8be01a');
      }
      if (s.trick) g.txt(s.trick.name + '!', 150, s.y - 96, 14, '#38f2ff');
    },
    down(g, p) { if (p.x < 320) srJump(g); else srTrick(g); },
    up(g) { g.s.hold = false; },
    key(g, k, d) {
      if (k === ' ' || k === 'ArrowUp' || k === 'z') { if (d) srJump(g); else g.s.hold = false; }
      else if (d && (k === 'ArrowRight' || k === 'x' || k === 'ArrowDown')) srTrick(g);
    }
  };

  /* ================= GAME 3: NOODLE SNAKE ================= */
  const NC = 20, NCOLS = 24, NROWS = 20, PADX = 560, PADY = 292;
  function nsTurn(g, d) {
    const s = g.s; const last = s.q.length ? s.q[s.q.length - 1] : s.dir;
    if ((d[0] === -last[0] && d[1] === -last[1]) || (d[0] === last[0] && d[1] === last[1])) return;
    if (s.q.length < 3) { s.q.push(d); g.ctx.sfx.tone(420, 0.03, { type: 'square', vol: 0.03 }); }
  }
  function nsFree(s, x, y) {
    if (x < 0 || y < 0 || x >= NCOLS || y >= NROWS || s.walls.has(x + ',' + y)) return false;
    if (s.body.some(b => b[0] === x && b[1] === y)) return false;
    if (s.food && s.food.x === x && s.food.y === y) return false;
    if (s.bonus && s.bonus.x === x && s.bonus.y === y) return false;
    return true;
  }
  function nsPlace(s, minD = 3) {
    const h = s.body[0];
    for (let n = 0; n < 500; n++) { const x = ri(0, NCOLS - 1), y = ri(0, NROWS - 1); if (nsFree(s, x, y) && Math.abs(x - h[0]) + Math.abs(y - h[1]) >= minD) return { x, y }; }
    for (let x = 0; x < NCOLS; x++) for (let y = 0; y < NROWS; y++) if (nsFree(s, x, y)) return { x, y };
    return { x: 0, y: 0 };
  }
  function nsStep(g) {
    const s = g.s;
    if (s.q.length) s.dir = s.q.shift();
    const h = s.body[0], nx = h[0] + s.dir[0], ny = h[1] + s.dir[1];
    const grow = s.grow > 0;
    const self = s.body.some((b, i) => (i < s.body.length - 1 || grow) && b[0] === nx && b[1] === ny);
    if (nx < 0 || ny < 0 || nx >= NCOLS || ny >= NROWS || s.walls.has(nx + ',' + ny) || self) {
      s.dead = true; s.stepT = 1;
      const cx = h[0] * NC + NC / 2, cy = h[1] * NC + NC / 2;
      g.burst(cx, cy, ['#ffd86b', '#fff3c4', '#e8262b'], 50, 300, { grav: 300 });
      s.body.forEach((b, i) => { if (i % 2 === 0) g.burst(b[0] * NC + 10, b[1] * NC + 10, '#ffd86b', 3, 120, { grav: 200 }); });
      g.shake(12, 0.5); g.flash('#ff3c5c', 0.2); g.ctx.sfx.splat();
      g.over('SPLAT!');
      return;
    }
    s.prev = s.body.map(b => b.slice());
    s.body.unshift([nx, ny]);
    if (grow) s.grow--; else s.body.pop();
    const cx = nx * NC + NC / 2, cy = ny * NC + NC / 2;
    const f = s.food;
    if (f && f.x === nx && f.y === ny) {
      const mul = s.chili > 0 ? 2 : 1;
      if (f.type === 'chili') { s.chili = 4.5; g.add(20 * mul, cx, cy - 12, '#ff7a00'); g.ctx.sfx.whoosh(); g.flash('#ff7a00', 0.12); g.pop(cx, cy - 34, 'TURBO!', '#ff7a00', 18); }
      else { s.grow += 2; g.add(10 * s.level * mul, cx, cy - 12); s.streak++; g.ctx.sfx.tone(440 + Math.min(s.streak, 12) * 40, 0.07, { vol: 0.1 }); g.ctx.sfx.tone(880 + Math.min(s.streak, 12) * 80, 0.1, { vol: 0.07, delay: 0.06 }); }
      g.burst(cx, cy, ['#ffd86b', '#e8262b', '#fff'], 14, 150);
      s.eaten++;
      s.food = null;
      if (s.eaten % 6 === 0) {
        s.level++; s.rate = Math.min(12, s.rate + (s.level <= 3 ? 0.6 : 0.9));
        for (let k = 0; k < 2; k++) {
          const st = nsPlace(s, 6), horiz = Math.random() < 0.5;
          for (let j = 0; j < 3; j++) { const x = st.x + (horiz ? j : 0), y = st.y + (horiz ? 0 : j); if (nsFree(s, x, y)) s.walls.add(x + ',' + y); }
        }
        g.say('LEVEL ' + s.level, 'Faster noodles! Watch the chopsticks!', '#ffcf33', 1.6);
        g.ctx.sfx.play('G5 C6 E6 G6', { tempo: 700, vol: 0.07 });
      }
      s.food = Object.assign(nsPlace(s), { type: Math.random() < 0.15 ? 'chili' : 'bowl' });
      if (!s.bonus && Math.random() < 0.3) s.bonus = Object.assign(nsPlace(s, 5), { t: 6 });
    }
    const b = s.bonus;
    if (b && b.x === nx && b.y === ny) {
      s.grow += 1; g.add(50 * s.level, cx, cy - 12, '#ffcf33'); g.ctx.sfx.sparkle(); g.burst(cx, cy, ['#ffcf33', '#fff'], 24, 200); s.bonus = null;
      g.pop(cx, cy - 36, 'GOLDEN!', '#ffcf33', 18);
    }
    if (s.body.length >= 25 && !s.award25) { s.award25 = true; g.ctx.award('noodle', '🍜', 'Noodle Snake: 25 noodles long!'); g.pop(cx, cy - 30, 'MEGA NOODLE!', '#38f2ff', 20); }
  }
  function nsBowl(c, cx, cy, t) {
    c.strokeStyle = '#ffd86b'; c.lineWidth = 2.5;
    for (let k = -1; k <= 1; k++) { c.beginPath(); c.moveTo(cx - 6 + k * 3, cy - 1); c.quadraticCurveTo(cx - 3 + k * 3, cy - 9 + Math.sin(t * 6 + k) * 2, cx + k * 3, cy - 2); c.stroke(); }
    c.strokeStyle = '#8b5a2b'; c.lineWidth = 2; c.beginPath(); c.moveTo(cx + 2, cy - 2); c.lineTo(cx + 10, cy - 12); c.moveTo(cx + 5, cy - 1); c.lineTo(cx + 12, cy - 10); c.stroke();
    c.beginPath(); c.arc(cx, cy - 1, 9, 0, Math.PI); c.closePath(); c.fillStyle = '#e8262b'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 1.5; c.stroke();
    c.fillStyle = '#fff'; c.fillRect(cx - 5, cy + 2, 10, 2);
  }
  function nsChili(c, cx, cy) {
    c.beginPath(); c.moveTo(cx - 7, cy - 4); c.quadraticCurveTo(cx + 2, cy + 12, cx + 9, cy + 6); c.quadraticCurveTo(cx + 2, cy + 2, cx - 1, cy - 6); c.closePath();
    c.fillStyle = '#ff2a1a'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 1.5; c.stroke();
    c.strokeStyle = '#2fbf2f'; c.lineWidth = 3; c.beginPath(); c.moveTo(cx - 4, cy - 5); c.lineTo(cx - 6, cy - 9); c.stroke();
  }
  const NOODLE = {
    id: 'noodle-snake', accent: '#ffcf33', title: 'NOODLE SNAKE',
    help: '<b>Swipe</b> anywhere on the game, or use the big <b>D-pad</b>, to steer Noodle.<br>Slurp <b class="y">noodle bowls</b> to grow. <b class="r">Chili</b> = <b>TURBO + double points</b>. Grab golden dumplings before they vanish!<br>Don\'t crash into walls, chopsticks or your own noodle-y tail!',
    defaults: [['NDL', 3000], ['DMP', 2000], ['WSB', 1200], ['SLP', 600], ['TOM', 250]],
    music: [
      { notes: 'A4 C5 D5 E5 G5 E5 D5 C5 D5 E5 G5 A5 G5 E5 D5 -', tempo: 300, type: 'triangle', vol: 0.09 },
      { notes: 'A2 - E3 - A2 - E3 - D3 - A2 - E3 - E2 -', tempo: 300, type: 'square', vol: 0.03 }
    ],
    init(g) {
      const body = [[8, 10], [7, 10], [6, 10], [5, 10]];
      Object.assign(g.s, { body, prev: body.map(b => b.slice()), dir: [1, 0], q: [], stepT: 0, rate: 5, grow: 0, food: null, bonus: null, chili: 0, eaten: 0, level: 1, walls: new Set(), dead: false, press: null, swipe: null, pad: false, streak: 0, award25: false });
      g.s.food = Object.assign(nsPlace(g.s), { type: 'bowl' });
    },
    idle(g, dt) { const s = g.s; s.stepT += dt * 4; if (s.stepT >= 1) { s.stepT = 0; const h = s.body[0]; const tries = [[1, 0], [0, 1], [-1, 0], [0, -1]]; const d = s.body.length && Math.random() < 0.7 ? s.dir : pick(tries); const nx = h[0] + d[0], ny = h[1] + d[1]; if (nx > 1 && ny > 1 && nx < NCOLS - 2 && ny < NROWS - 2 && !s.body.some(b => b[0] === nx && b[1] === ny)) { s.dir = d; s.prev = s.body.map(b => b.slice()); s.body.unshift([nx, ny]); s.body.pop(); } else s.dir = pick(tries); } },
    update(g, dt) {
      const s = g.s;
      if (s.dead) return;
      s.chili = Math.max(0, s.chili - dt);
      if (s.press) { s.press.t -= dt; if (s.press.t <= 0 && !s.pad) s.press = null; }
      if (s.bonus) { s.bonus.t -= dt; if (s.bonus.t <= 0) s.bonus = null; }
      s.stepT += dt * s.rate * (s.chili > 0 ? 1.6 : 1);
      while (s.stepT >= 1 && !s.dead) { s.stepT -= 1; nsStep(g); }
      if (s.chili > 0 && Math.random() < 0.6) { const h = s.body[0]; g.burst(h[0] * NC + 10 - s.dir[0] * 8, h[1] * NC + 10 - s.dir[1] * 8, ['#ff7a00', '#ffe600', '#ff2a1a'], 1, 60, { size: 1.3 }); }
    },
    draw(g, c) {
      const s = g.s, t = g.t;
      for (let y = 0; y < NROWS; y++) for (let x = 0; x < NCOLS; x++) { c.fillStyle = (x + y) & 1 ? '#3a0d10' : '#47141b'; c.fillRect(x * NC, y * NC, NC, NC); }
      // walls (chopsticks)
      for (const k of s.walls) {
        const [x, y] = k.split(',').map(Number);
        c.fillStyle = '#8b5a2b'; rr(c, x * NC + 1, y * NC + 1, NC - 2, NC - 2, 4); c.fill(); c.strokeStyle = '#111'; c.lineWidth = 1.5; c.stroke();
        c.fillStyle = '#c48a4a'; c.fillRect(x * NC + 4, y * NC + 4, NC - 8, 3);
      }
      // food
      if (s.food) {
        const cx = s.food.x * NC + 10, cy = s.food.y * NC + 10 + Math.sin(t * 5) * 1.5;
        if (s.food.type === 'chili') nsChili(c, cx, cy); else nsBowl(c, cx, cy, t);
      }
      if (s.bonus) {
        const b = s.bonus, cx = b.x * NC + 10, cy = b.y * NC + 10, p = 1 + Math.sin(t * 10) * 0.12;
        circ(c, cx, cy, 14 * p, 'rgba(255,207,51,.25)');
        c.beginPath(); c.arc(cx, cy + 3, 9, Math.PI, 0); c.closePath(); c.fillStyle = '#ffcf33'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 1.5; c.stroke();
        c.beginPath(); c.moveTo(cx - 4, cy - 4); c.lineTo(cx - 2, cy - 7); c.moveTo(cx, cy - 5); c.lineTo(cx, cy - 8); c.moveTo(cx + 4, cy - 4); c.lineTo(cx + 2, cy - 7); c.stroke();
        c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(cx, cy, 13, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (b.t / 6)); c.stroke();
      }
      // noodle body (interpolated)
      const f = clamp(s.stepT, 0, 1);
      const pts = s.body.map((b, i) => { const p = s.prev[i] || s.prev[s.prev.length - 1] || b; return [(p[0] + (b[0] - p[0]) * f) * NC + 10, (p[1] + (b[1] - p[1]) * f) * NC + 10]; });
      if (pts.length) {
        c.lineCap = 'round'; c.lineJoin = 'round';
        const path = () => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); };
        path(); c.strokeStyle = '#7a4a00'; c.lineWidth = 17; c.stroke();
        path(); c.strokeStyle = s.chili > 0 ? '#ffa640' : '#ffd86b'; c.lineWidth = 12; c.stroke();
        c.save(); c.translate(-2, -2); path(); c.strokeStyle = 'rgba(255,248,210,.8)'; c.lineWidth = 3; c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]); c.restore();
        const [hx, hy] = pts[0], d = s.dir, px = -d[1], py = d[0];
        circ(c, hx, hy, 11, s.chili > 0 ? '#ff7a00' : '#ffd86b', '#7a4a00', 2.5);
        if (Math.sin(t * 6) > 0.6 && !s.dead) { c.strokeStyle = '#e8262b'; c.lineWidth = 2; c.beginPath(); c.moveTo(hx + d[0] * 10, hy + d[1] * 10); c.lineTo(hx + d[0] * 17, hy + d[1] * 17); c.lineTo(hx + d[0] * 20 + px * 3, hy + d[1] * 20 + py * 3); c.moveTo(hx + d[0] * 17, hy + d[1] * 17); c.lineTo(hx + d[0] * 20 - px * 3, hy + d[1] * 20 - py * 3); c.stroke(); }
        for (const sg of [-1, 1]) {
          const ex = hx + px * 5 * sg + d[0] * 3, ey = hy + py * 5 * sg + d[1] * 3;
          circ(c, ex, ey, 4, '#fff', '#111', 1);
          if (s.dead) { c.strokeStyle = '#111'; c.beginPath(); c.moveTo(ex - 2, ey - 2); c.lineTo(ex + 2, ey + 2); c.moveTo(ex + 2, ey - 2); c.lineTo(ex - 2, ey + 2); c.stroke(); }
          else circ(c, ex + d[0] * 1.5, ey + d[1] * 1.5, 2, '#111');
        }
      }
      // side panel
      const pg = c.createLinearGradient(480, 0, 640, 0); pg.addColorStop(0, '#7a0c12'); pg.addColorStop(1, '#a3121a');
      c.fillStyle = pg; c.fillRect(480, 0, 160, 400);
      c.fillStyle = '#ffcf33'; c.fillRect(480, 0, 4, 400);
      g.txt('NOODLE', 560, 26, 26, '#ffcf33'); g.txt('SNAKE', 560, 52, 20, '#fff');
      // d-pad
      c.save(); c.translate(PADX, PADY);
      circ(c, 0, 0, 82, 'rgba(0,0,0,.25)');
      const btn = (dx, dy, rot, on) => {
        c.save(); c.translate(dx, dy);
        rr(c, -25, -25, 50, 50, 10); c.fillStyle = on ? '#ffcf33' : '#2b0a0d'; c.fill(); c.strokeStyle = '#ffcf33'; c.lineWidth = 3; c.stroke();
        c.rotate(rot); c.fillStyle = on ? '#2b0a0d' : '#ffcf33'; c.beginPath(); c.moveTo(0, -11); c.lineTo(11, 7); c.lineTo(-11, 7); c.closePath(); c.fill();
        c.restore();
      };
      const pr = s.press && s.press.d;
      btn(0, -54, 0, pr && pr[1] === -1); btn(0, 54, Math.PI, pr && pr[1] === 1); btn(-54, 0, -Math.PI / 2, pr && pr[0] === -1); btn(54, 0, Math.PI / 2, pr && pr[0] === 1);
      circ(c, 0, 0, 12, '#2b0a0d', '#ffcf33', 2);
      c.restore();
    },
    hud(g, c) {
      const s = g.s;
      c.font = '11px "Press Start 2P"'; c.textAlign = 'center'; c.textBaseline = 'top';
      c.fillStyle = '#ffcf33'; c.fillText('SCORE', 560, 72); c.fillStyle = '#fff'; c.font = '15px "Press Start 2P"'; c.fillText(String(g.score), 560, 88);
      c.font = '9px "Press Start 2P"'; c.fillStyle = '#ffcf33'; c.fillText('LEN', 525, 116); c.fillText('LVL', 595, 116);
      c.font = '13px "Press Start 2P"'; c.fillStyle = '#fff'; c.fillText(String(s.body.length), 525, 130); c.fillText(String(s.level), 595, 130);
      if (s.chili > 0) g.txt('TURBO x2!', 560, 168, 18, '#ff7a00');
    },
    down(g, p) {
      const s = g.s;
      if (p.x >= 480) {
        const dx = p.x - PADX, dy = p.y - PADY;
        if (Math.hypot(dx, dy) < 120 && p.y > 150) { s.pad = true; padDir(g, dx, dy); }
      } else s.swipe = { x: p.x, y: p.y };
    },
    move(g, p) {
      const s = g.s;
      if (s.pad) { padDir(g, p.x - PADX, p.y - PADY); return; }
      if (!s.swipe) return;
      const dx = p.x - s.swipe.x, dy = p.y - s.swipe.y;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > 14) { nsTurn(g, Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)]); s.swipe = { x: p.x, y: p.y }; }
    },
    up(g) { g.s.swipe = null; g.s.pad = false; },
    key(g, k, d) {
      if (!d) return;
      const m = { ArrowUp: [0, -1], w: [0, -1], ArrowDown: [0, 1], s: [0, 1], ArrowLeft: [-1, 0], a: [-1, 0], ArrowRight: [1, 0], d: [1, 0] }[k];
      if (m) { nsTurn(g, m); g.s.press = { d: m, t: 0.15 }; }
    }
  };
  function padDir(g, dx, dy) {
    if (Math.hypot(dx, dy) < 10) return;
    const d = Math.abs(dx) > Math.abs(dy) ? [Math.sign(dx), 0] : [0, Math.sign(dy)];
    const s = g.s;
    if (!s.press || s.press.d[0] !== d[0] || s.press.d[1] !== d[1]) { s.press = { d, t: 0.15 }; nsTurn(g, d); }
  }

  /* ================= GAME 4: ROBO BASH (brick breaker) ================= */
  const RB_LEVELS = [
    ['............', '111111111111', '1*11111111*1', '222222222222', '111111111111'],
    ['2..222222..2', '21.111111.12', '21.1*11*1.12', '21.111111.12', '2..333333..2'],
    ['.3.3.3.3.3.3', '3.3.3.3.3.3.', 'X2X2X**X2X2X', '111111111111', '1.1.1.1.1.1.'],
    ['....3333....', '..32222223..', '.3211*11123.', '.3211111123.', '..32222223..', '..XX....XX..'],
    ['3*3*3*3*3*3*', '222222222222', 'XXX......XXX', '111111111111', '1111*11*1111', '222222222222']
  ];
  const RB_COL = { 1: '#20c5b5', 2: '#ff6fb5', 3: '#b05cff' };
  const PY = 368, BR = 7;
  function rbLoad(g) {
    const s = g.s; s.bricks = [];
    RB_LEVELS[s.level].forEach((row, r) => row.split('').forEach((ch, col) => {
      if (ch === '.') return;
      const b = { x: 8 + col * 52, y: 44 + r * 24, w: 48, h: 20, hitT: 0 };
      if (ch === 'X') Object.assign(b, { steel: true, hp: 1e9 });
      else if (ch === '*') Object.assign(b, { hp: 1, max: 1, power: true });
      else Object.assign(b, { hp: +ch + (s.loopN && +ch < 3 ? 1 : 0), max: +ch + (s.loopN && +ch < 3 ? 1 : 0) });
      s.bricks.push(b);
    }));
    s.balls = []; s.caps = []; s.lasers = []; s.stuck = true; s.combo = 0;
    s.v = Math.min(520, (s.level === 0 && !s.loopN ? 250 : 290 + s.level * 18) + s.loopN * 60);
  }
  function rbLaunch(g) {
    const s = g.s; if (!s.stuck || s.clearT > 0 || s.dead) return;
    s.stuck = false; const a = rnd(-0.35, 0.35);
    s.balls = [{ x: s.px, y: PY - BR - 1, vx: Math.sin(a) * s.v, vy: -Math.cos(a) * s.v, tr: [] }];
    g.ctx.sfx.tone(300, 0.15, { type: 'square', slide: 900, vol: 0.08 });
  }
  function rbHit(g, b, bx, by) {
    const s = g.s;
    if (b.steel) { g.ctx.sfx.tone(1600, 0.05, { type: 'square', vol: 0.05 }); g.burst(bx, by, '#fff', 4, 100); b.hitT = 0.08; return; }
    b.hp--; b.hitT = 0.1; s.combo++;
    const pts = 50 * Math.min(s.combo, 10);
    g.ctx.sfx.tone(380 + Math.min(s.combo, 16) * 55, 0.07, { type: 'square', vol: 0.07 });
    s.v = Math.min(600, s.v + (s.level === 0 && !s.loopN ? 1.5 : 3));
    if (b.hp <= 0) {
      b.dead = true; g.add(pts, b.x + 24, b.y + 8);
      g.burst(b.x + 24, b.y + 10, [b.power ? '#ffe600' : RB_COL[b.max] || '#fff', '#c9d3e3', '#fff', '#333'], 16, 220, { grav: 500 });
      g.shake(s.combo > 4 ? 5 : 2, 0.15);
      if (b.power || Math.random() < 0.11) { const r = Math.random(); s.caps.push({ x: b.x + 24, y: b.y + 10, type: r < 0.27 ? 'W' : r < 0.52 ? 'M' : r < 0.75 ? 'L' : r < 0.93 ? 'S' : '+' }); }
      if (s.combo === 5 || s.combo === 10 || s.combo === 15) { g.pop(320, 220, 'COMBO x' + s.combo + '!', '#ffe600', 26); g.ctx.sfx.sparkle(); }
    } else g.score += 10;
  }
  const RB_CAP = { W: ['#38f2ff', 'WIDE'], M: ['#ff6fb5', 'MULTI'], L: ['#ff3b3b', 'LASER'], S: ['#7cff4f', 'SLOW'], '+': ['#ffe600', '1-UP'] };
  const ROBO = {
    id: 'robo-bash', accent: '#ff6fb5', title: 'ROBO BASH',
    help: '<b>Drag</b> to slide Granny\'s hover-skate. <b>Tap</b> to launch BOLT-9\'s bolt-ball.<br>Smash every evil toaster-bot! Steel bots can\'t be broken. Catch power-ups: <b class="c">WIDE</b> <b class="p">MULTI</b> <b class="r">LASER</b> <b class="g">SLOW</b> <b class="y">1-UP</b>',
    defaults: [['GRN', 25000], ['BLT', 15000], ['TST', 9000], ['GRT', 4000], ['TOM', 1500]],
    music: [
      { notes: 'C5 E5 G5 E5 F5 A5 G5 E5 C5 E5 G5 C6 B5 G5 F5 D5', tempo: 300, type: 'square', vol: 0.035 },
      { notes: 'C3 G2 C3 G2 F2 C3 F2 C3 C3 G2 C3 G2 G2 D3 G2 B2', tempo: 300, type: 'triangle', vol: 0.1 }
    ],
    init(g) {
      Object.assign(g.s, { px: 320, pw: 112, lives: 3, level: 0, loopN: 0, wide: 0, laser: 0, slow: 0, combo: 0, stuck: true, clearT: 0, dead: false, squash: 0, laserT: 0, keys: {}, drag: false });
      rbLoad(g);
    },
    idle(g) { g.s.px = 320 + Math.sin(g.t * 1.5) * 150; },
    update(g, dt) {
      const s = g.s;
      const k = s.keys; if (k.ArrowLeft || k.a) s.px -= 480 * dt; if (k.ArrowRight || k.d) s.px += 480 * dt;
      s.pw += ((s.wide > 0 ? 160 : 112) - s.pw) * Math.min(1, dt * 10);
      s.px = clamp(s.px, s.pw / 2, 640 - s.pw / 2);
      s.wide = Math.max(0, s.wide - dt); s.slow = Math.max(0, s.slow - dt); s.laser = Math.max(0, s.laser - dt); s.squash = Math.max(0, s.squash - dt);
      for (const b of s.bricks) b.hitT -= dt;
      if (s.clearT > 0) {
        s.clearT -= dt;
        if (s.clearT <= 0) { s.level++; if (s.level >= RB_LEVELS.length) { s.level = 0; s.loopN++; } rbLoad(g); g.say('LEVEL ' + (s.level + 1 + s.loopN * RB_LEVELS.length), 'Tap to launch!', '#ff6fb5', 1.5); }
        return;
      }
      // lasers
      if (s.laser > 0 && !s.stuck) {
        s.laserT -= dt;
        if (s.laserT <= 0) { s.laserT = 0.28; s.lasers.push({ x: s.px - s.pw / 2 + 8, y: PY - 6 }, { x: s.px + s.pw / 2 - 8, y: PY - 6 }); g.ctx.sfx.tone(1400, 0.05, { type: 'sawtooth', slide: 700, vol: 0.03 }); }
      }
      for (let i = s.lasers.length - 1; i >= 0; i--) {
        const L = s.lasers[i]; L.y -= 620 * dt; let hit = false;
        for (const b of s.bricks) if (!b.dead && L.x > b.x && L.x < b.x + b.w && L.y > b.y && L.y < b.y + b.h) { rbHit(g, b, L.x, L.y); hit = true; break; }
        if (hit || L.y < 30) s.lasers.splice(i, 1);
      }
      // balls
      const sp = s.v * (s.slow > 0 ? 0.65 : 1);
      for (let i = s.balls.length - 1; i >= 0; i--) {
        const B = s.balls[i];
        const m = Math.hypot(B.vx, B.vy) || 1; B.vx = B.vx / m * sp; B.vy = B.vy / m * sp;
        if (Math.abs(B.vy) < sp * 0.2) { B.vy = Math.sign(B.vy || -1) * sp * 0.2; }
        const steps = Math.ceil(sp * dt / 4);
        for (let st = 0; st < steps; st++) {
          const ox = B.x, oy = B.y;
          B.x += B.vx * dt / steps; B.y += B.vy * dt / steps;
          if (B.x < BR) { B.x = BR; B.vx = Math.abs(B.vx); g.ctx.sfx.tone(900, 0.02, { vol: 0.03 }); }
          if (B.x > 640 - BR) { B.x = 640 - BR; B.vx = -Math.abs(B.vx); g.ctx.sfx.tone(900, 0.02, { vol: 0.03 }); }
          if (B.y < 30 + BR) { B.y = 30 + BR; B.vy = Math.abs(B.vy); g.ctx.sfx.tone(900, 0.02, { vol: 0.03 }); }
          if (B.vy > 0 && B.y + BR >= PY - 6 && oy + BR <= PY + 4 && B.x > s.px - s.pw / 2 - BR - 6 && B.x < s.px + s.pw / 2 + BR + 6) {
            const rel = clamp((B.x - s.px) / (s.pw / 2), -1, 1), a = rel * 1.05;
            B.vx = Math.sin(a) * sp; B.vy = -Math.cos(a) * sp; B.y = PY - 6 - BR;
            s.combo = 0; s.squash = 0.15;
            g.ctx.sfx.tone(220, 0.1, { type: 'sine', slide: 440, vol: 0.15 });
            g.burst(B.x, PY - 6, '#38f2ff', 5, 90);
          }
          for (const b of s.bricks) {
            if (b.dead) continue;
            const nx = clamp(B.x, b.x, b.x + b.w), ny = clamp(B.y, b.y, b.y + b.h);
            if ((B.x - nx) ** 2 + (B.y - ny) ** 2 < BR * BR) {
              if (ox < b.x || ox > b.x + b.w) B.vx = ox < b.x ? -Math.abs(B.vx) : Math.abs(B.vx);
              else B.vy = oy < b.y ? -Math.abs(B.vy) : Math.abs(B.vy);
              B.x = ox; B.y = oy;
              rbHit(g, b, nx, ny);
              break;
            }
          }
        }
        B.tr.push([B.x, B.y]); if (B.tr.length > 8) B.tr.shift();
        if (B.y > 420) s.balls.splice(i, 1);
      }
      s.bricks = s.bricks.filter(b => !b.dead);
      if (s.stuck) { /* ball sits on paddle */ }
      else if (!s.balls.length) {
        s.lives--; g.shake(9, 0.4); g.flash('#ff3c5c', 0.15); g.ctx.sfx.play('E4 C4 A3', { tempo: 400, type: 'sawtooth', vol: 0.08 });
        s.caps = []; s.lasers = []; s.wide = 0; s.laser = 0; s.slow = 0;
        if (s.lives <= 0) { s.dead = true; g.over(); return; }
        s.stuck = true; g.pop(320, 260, 'OOPS! ' + s.lives + ' LEFT', '#ff6fb5', 22);
      }
      // capsules
      for (let i = s.caps.length - 1; i >= 0; i--) {
        const cp = s.caps[i]; cp.y += 140 * dt;
        if (cp.y > PY - 20 && cp.y < PY + 16 && Math.abs(cp.x - s.px) < s.pw / 2 + 20) {
          s.caps.splice(i, 1); const nm = RB_CAP[cp.type];
          g.pop(cp.x, PY - 30, nm[1] + '!', nm[0], 20); g.ctx.sfx.play('C5 E5 G5 C6', { tempo: 900, vol: 0.08 }); g.burst(cp.x, PY - 10, nm[0], 16, 160);
          if (cp.type === 'W') s.wide = 12;
          else if (cp.type === 'L') { s.laser = 8; s.laserT = 0; }
          else if (cp.type === 'S') s.slow = 8;
          else if (cp.type === '+') s.lives = Math.min(6, s.lives + 1);
          else if (cp.type === 'M') { const add = []; for (const B of s.balls) for (const da of [-0.45, 0.45]) { if (s.balls.length + add.length >= 7) break; const a = Math.atan2(B.vx, -B.vy) + da; add.push({ x: B.x, y: B.y, vx: Math.sin(a) * sp, vy: -Math.abs(Math.cos(a)) * sp, tr: [] }); } s.balls.push(...add); }
        } else if (cp.y > 420) s.caps.splice(i, 1);
      }
      if (!s.bricks.some(b => !b.steel) && s.clearT <= 0) {
        s.clearT = 2; s.balls = []; s.caps = []; s.lasers = [];
        const bonus = 1000 * (s.level + 1) + s.lives * 250;
        g.add(bonus); g.say('LEVEL CLEAR!', '+' + bonus + ' BONUS', '#7cff4f', 1.9); g.ctx.sfx.win(); g.burst(320, 200, ['#ff6fb5', '#20c5b5', '#ffe600', '#fff'], 60, 320);
        if (s.level >= 1 || s.loopN) g.ctx.award('robo', '🤖', 'Robo Bash: Toaster Smasher');
      }
    },
    draw(g, c) {
      const s = g.s, t = g.t;
      const bg = c.createLinearGradient(0, 0, 0, 400); bg.addColorStop(0, '#04302e'); bg.addColorStop(1, '#0b5e58');
      c.fillStyle = bg; c.fillRect(-20, -20, 680, 440);
      c.strokeStyle = 'rgba(255,111,181,.09)'; c.lineWidth = 2;
      for (let x = -400; x < 640; x += 40) { c.beginPath(); c.moveTo(x, 30); c.lineTo(x + 400, 430); c.moveTo(x + 400, 30); c.lineTo(x, 430); c.stroke(); }
      c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(-20, -20, 680, 50);
      c.fillStyle = '#ff6fb5'; c.fillRect(0, 28, 640, 2);
      // bricks
      for (const b of s.bricks) {
        const col = b.steel ? '#8a93a6' : b.power ? `hsl(${50 + Math.sin(t * 8) * 10},100%,${55 + Math.sin(t * 8) * 10}%)` : RB_COL[Math.min(3, b.hp)] || '#20c5b5';
        rr(c, b.x, b.y, b.w, b.h, 5); c.fillStyle = b.hitT > 0 ? '#fff' : col; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2; c.stroke();
        c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(b.x + 4, b.y + 3, b.w - 8, 2);
        if (b.steel) { for (const [dx, dy] of [[5, 5], [43, 5], [5, 15], [43, 15]]) circ(c, b.x + dx, b.y + dy, 1.6, '#555'); continue; }
        c.fillStyle = '#111'; c.fillRect(b.x + 12, b.y - 2, 10, 3); c.fillRect(b.x + 27, b.y - 2, 10, 3);
        c.fillStyle = '#13283a'; rr(c, b.x + 12, b.y + 7, 24, 9, 3); c.fill();
        c.fillStyle = '#ff3b3b'; c.fillRect(b.x + 15, b.y + 10, 5, 3); c.fillRect(b.x + 28, b.y + 10, 5, 3);
        if (b.hp < b.max) { c.strokeStyle = '#111'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(b.x + 6, b.y + 4); c.lineTo(b.x + 10, b.y + 10); c.lineTo(b.x + 7, b.y + 16); c.stroke(); }
      }
      // capsules
      for (const cp of s.caps) {
        const nm = RB_CAP[cp.type];
        rr(c, cp.x - 18, cp.y - 8, 36, 16, 8); c.fillStyle = nm[0]; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke();
        g.txt(cp.type, cp.x, cp.y + 1, 14, '#111', 'center', 'Luckiest Guy', null);
      }
      for (const L of s.lasers) { c.fillStyle = '#ff3b3b'; c.fillRect(L.x - 2, L.y - 10, 4, 14); c.fillStyle = '#fff'; c.fillRect(L.x - 1, L.y - 8, 2, 10); }
      // paddle: Granny's hover-skate
      const px = s.px, pw = s.pw, sq = s.squash > 0 ? 3 : 0;
      ell(c, px, PY + 14, pw / 2 - 6, 4 + Math.sin(t * 20) * 1.5, 'rgba(56,242,255,.5)');
      if (s.laser > 0) { c.fillStyle = '#ff3b3b'; c.fillRect(px - pw / 2 + 4, PY - 14, 8, 10); c.fillRect(px + pw / 2 - 12, PY - 14, 8, 10); }
      // granny head
      circ(c, px, PY - 24 + sq, 5, '#e6e6ee', '#111', 1.5);
      circ(c, px, PY - 14 + sq, 10, '#e6e6ee', '#111', 1.5);
      circ(c, px, PY - 11 + sq, 7.5, '#ffd4b0', '#111', 1.2);
      circ(c, px - 3, PY - 12 + sq, 2.6, 'rgba(255,255,255,.7)', '#111', 1); circ(c, px + 3, PY - 12 + sq, 2.6, 'rgba(255,255,255,.7)', '#111', 1);
      rr(c, px - pw / 2, PY - 6 + sq, pw, 14 - sq, 7); c.fillStyle = '#ff6fb5'; c.fill(); c.strokeStyle = '#111'; c.lineWidth = 2.5; c.stroke();
      c.fillStyle = '#fff'; c.fillRect(px - pw / 2 + 10, PY - 3 + sq, pw - 20, 2);
      for (let i = 0; i < 4; i++) circ(c, px - pw / 2 + 14 + i * (pw - 28) / 3, PY + 3, 2.2, (Math.floor(t * 6) + i) & 1 ? '#ffe600' : '#38f2ff');
      // balls
      const drawBall = (x, y) => {
        circ(c, x, y, BR + 3, 'rgba(56,242,255,.25)');
        circ(c, x, y, BR, '#e8f0ff', '#111', 2);
        c.save(); c.translate(x, y); c.rotate(t * 8); c.strokeStyle = '#596377'; c.lineWidth = 1.5; c.beginPath();
        for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; c.lineTo(Math.cos(a) * 3.5, Math.sin(a) * 3.5); } c.closePath(); c.stroke(); c.restore();
      };
      for (const B of s.balls) { B.tr.forEach((p, i) => { c.globalAlpha = i / B.tr.length * 0.4; circ(c, p[0], p[1], BR * i / B.tr.length, '#38f2ff'); }); c.globalAlpha = 1; drawBall(B.x, B.y); }
      if (s.stuck && s.clearT <= 0 && !s.dead) {
        drawBall(px, PY - 6 - BR - 20 + 0);
        if (g.state === 'play' && Math.floor(t * 3) % 2) g.txt('TAP TO LAUNCH!', 320, 300, 22, '#ffe600');
      }
    },
    hud(g, c) {
      const s = g.s;
      hud(g, c, [['SCORE ' + g.score, 12], ['LEVEL ' + (s.level + 1 + s.loopN * RB_LEVELS.length), 628, 'right', '#ff6fb5']]);
      for (let i = 0; i < s.lives; i++) circ(c, 330 + i * 18 - s.lives * 9, 15, 6, '#ff6fb5', '#fff', 1.5);
      const tags = []; if (s.wide > 0) tags.push(['WIDE', s.wide, '#38f2ff']); if (s.laser > 0) tags.push(['LASER', s.laser, '#ff3b3b']); if (s.slow > 0) tags.push(['SLOW', s.slow, '#7cff4f']);
      tags.forEach((tg, i) => g.txt(tg[0] + ' ' + Math.ceil(tg[1]), 70 + i * 100, 388, 13, tg[2]));
    },
    down(g, p) { const s = g.s; s.drag = true; s.dx = p.x; s.px = clamp(p.x, s.pw / 2, 640 - s.pw / 2); },
    move(g, p) { const s = g.s; if (s.drag) s.px = clamp(p.x, s.pw / 2, 640 - s.pw / 2); },
    up(g) { const s = g.s; if (s.drag && s.stuck) rbLaunch(g); s.drag = false; },
    key(g, k, d) { g.s.keys[k] = d; if (d && (k === ' ' || k === 'ArrowUp')) rbLaunch(g); }
  };
  const GAME_DEFS = { 'space-hamster': HAM, 'skate-rat': SKATE, 'noodle-snake': NOODLE, 'robo-bash': ROBO };

  /* ================= PAGE CHROME ================= */
  // little clip-art icons (flat fills, thick black outlines) instead of emoji in the chrome
  const IC_OL = 'stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  const ICONS = {
    home: `<g ${IC_OL}><path d="M4 12 V21 H20 V12" fill="#ffff00"/><path d="M2 13 L12 3 L22 13Z" fill="#ff3300"/><rect x="10" y="15" width="5" height="6" fill="#0066ff"/></g>`,
    games: `<g ${IC_OL}><rect x="3" y="15" width="18" height="6" fill="#666"/><path d="M12 15 V8" stroke-width="3"/><circle cx="12" cy="7" r="4" fill="#ff0000"/><circle cx="18" cy="13" r="2" fill="#ffff00"/></g>`,
    shows: `<g ${IC_OL}><path d="M8 3 L12 7 L16 3" fill="none"/><rect x="2" y="7" width="20" height="14" fill="#999"/><rect x="4" y="9" width="12" height="10" fill="#33ccff"/><circle cx="19" cy="11" r="1" fill="#000"/><circle cx="19" cy="16" r="1" fill="#000"/></g>`,
    toonmaker: `<g ${IC_OL}><path d="M4 20 L6 14 L17 3 L21 7 L10 18Z" fill="#ffcc00"/><path d="M4 20 L6 14 L10 18Z" fill="#ffcc99"/><path d="M15 5 L19 9" fill="none"/></g>`,
    gallery: `<g ${IC_OL}><rect x="2" y="4" width="20" height="16" fill="#cc9933"/><rect x="5" y="7" width="14" height="10" fill="#99ccff"/><path d="M5 17 L10 11 L13 14 L15 12 L19 17Z" fill="#33cc00" stroke-width="1.5"/></g>`,
    downloads: `<g ${IC_OL}><path d="M3 3 H18 L21 6 V21 H3Z" fill="#3366ff"/><rect x="7" y="3" width="9" height="6" fill="#ccc"/><rect x="6" y="13" width="12" height="8" fill="#fff"/></g>`,
    star: `<path d="M12 2 L15 9 L22 9 L16.5 13.5 L18.5 21 L12 16.5 L5.5 21 L7.5 13.5 L2 9 L9 9Z" fill="#ffff00" ${IC_OL}/>`,
    news: `<g ${IC_OL}><rect x="3" y="4" width="16" height="16" fill="#fff"/><path d="M19 8 H21 V18 Q21 20 19 20" fill="#ccc"/><rect x="6" y="7" width="10" height="4" fill="#ff0066" stroke-width="1"/><path d="M6 14 H16 M6 17 H13" fill="none" stroke-width="1.5"/></g>`,
    dice: `<g ${IC_OL}><rect x="3" y="3" width="18" height="18" fill="#fff"/><circle cx="8" cy="8" r="1.6" fill="#000"/><circle cx="12" cy="12" r="1.6" fill="#000"/><circle cx="16" cy="16" r="1.6" fill="#000"/></g>`,
    clock: `<g ${IC_OL}><circle cx="12" cy="12" r="9" fill="#fff"/><path d="M12 6 V12 H16" fill="none"/></g>`
  };
  const ic = (k, cls = 'tz-ic16') => svg(ICONS[k], '0 0 24 24', cls);
  // classic thin toolbar nav: small bold white text on black, each item lights up in its own color
  const NAV = [['/games', 'Games', '#ffcc00'], ['/shows', 'Shows', '#33ccff'], ['/video', 'Video', '#ff3333'],
    ['/schedule', 'Schedule', '#99ff00'], ['/toonmaker', 'Toon Maker', '#ff66cc'], ['/downloads', 'Downloads', '#cc99ff']];
  // blocky checkerboard logo: one letter per square, alternating black/white
  const logoRow = (word, off) => word.split('').map((ch, i) => `<i class="${(i + off) % 2 ? 'w' : 'b'}">${ch}</i>`).join('');
  function header(active) {
    return `<div class="tz-head">
      <div class="tz-logo" data-go="/"><div class="tz-lrow">${logoRow('TOON', 0)}</div><div class="tz-lrow">${logoRow('ZILLA', 1)}</div></div>
      <div class="tz-tool">
        <div class="tz-ttop"><span>ToonZilla.com &raquo; ${active === '/' || !active ? 'Home' : (NAV.find(n => n[0] === active) || ['', 'Home'])[1]}</span><a data-go="/">Home</a> | <a data-go="/gallery">Toon Gallery</a> | <a class="tz-par">Parents</a></div>
        <nav class="tz-nav">${NAV.map(([p, l, col]) => `<a data-go="${p}" style="--nc:${col}" class="${active === p ? 'on' : ''}">${l}</a>`).join('')}</nav>
      </div>
    </div>`;
  }
  function footer(ctx) {
    return `<div class="tz-foot">
      <div class="tz-fl">[ <a data-go="/">Home</a> | <a data-go="/games">Games</a> | <a data-go="/shows">Shows</a> | <a data-go="/video">Video</a> | <a data-go="/schedule">Schedule</a> | <a data-go="/toonmaker">Toon Maker</a> | <a data-go="/downloads">Downloads</a> | <a data-go="/sitemap">Site Map</a> | <a class="tz-par">Parents</a> | <a class="tz-wm">E-mail the Webmaster</a> ]</div>
      <div>&copy; 2003 ToonZilla Network. A Toon Company. All Rights Reserved. <a class="tz-par">Privacy Policy</a> | <a class="tz-par">Terms of Use</a></div>
      <div class="tz-best">Visitors: ${ctx.counter(310772)} &nbsp; Best viewed at 800x600 &bull; <u>FlashPlay 6</u> required</div>
    </div>`;
  }
  function shell(page, ctx, active, inner) {
    page.innerHTML = `${header(active)}<div class="tz-body">${inner}</div>${footer(ctx)}`;
    page.querySelectorAll('.tz-wm').forEach(a => a.onclick = () => mailWin(ctx, 'E-mail the Webmaster', 'webmaster@toonzilla.com', 'Dear Webmaster, your site is cool! Please add more '));
    page.querySelectorAll('.tz-nav a').forEach(a => a.addEventListener('pointerdown', () => ctx.setStatus('http://www.toonzilla.com' + a.dataset.go + '/index.html')));
    page.querySelectorAll('.tz-par').forEach(a => a.onclick = () => ctx.alert('<b>Note to Parents:</b><br>ToonZilla.com never asks kids for their real name, address or phone number. Ask a grown-up before you download anything!'));
  }
  const bar = (title, extra = '') => `<div class="tz-bar">${title}${extra}</div>`;
  // "Click to play" game thumbnail, 100x75 like the real thing
  const thumb = (gm, label = 'Click to play') => `<div class="tz-g100" data-go="/games/${gm.id}" title="opens in a new window"><div class="tz-th" style="--c1:${gm.c1};--c2:${gm.c2}">${art(gm.art[0], gm.art[1])}</div><b>${gm.name}</b><u>${label}</u></div>`;

  /* ================= HOME ================= */
  const ZILLA_LINES = ['RAWR! That means "hi" in lizard!', 'Don\'t touch the screen! ...Okay, you can touch it.', 'I\'m 50 feet tall on the inside.', 'Have you tried Skate Rat? It\'s RAD!', 'My favorite channel is me!', 'Stay tuned, toon fans!', 'Bzzzt! Bad reception! Wiggle my antennas!', 'I ate a remote once. It was channel-licious.', 'Hehehe, that tickles!'];
  const MATCHUPS = [
    [['Captain Nibbles', 'hamster', {}], ['Granny Gertie', 'granny', {}]],
    [['BOLT-9', 'robot', {}], ['Sheriff Tex', 'cowboy', {}]],
    [['Rizzo Ratbone', 'rat', {}], ['Noodle', 'snake', {}]],
    [['Emperor Meowzor', 'meowzor', {}], ['Zilla', 'zilla', {}]],
    [['Dumpster Dave', 'raccoon', {}], ['Slick Gloop', 'alien', {}]]
  ];
  // "What's On Now / Up Next" strip; reads the same DAY[] as the TV Guide and show pages
  function schedStrip() {
    const now = nowSlot();
    const it = (i) => { const sl = (now + i) % 48, sh = slotShow(sl), isNew = sl >= PRIME0 && sl <= PRIME1;
      return `<a ${sh.id ? `data-go="/shows/${sh.id}"` : 'data-go="/schedule"'} style="--c2:${sh.c2}"><small>${slotTime(sl)}</small> ${sh.name}${isNew ? ' <b class="tz-nw">NEW</b>' : ''}</a>`; };
    return `<div class="tz-sched"><span class="tz-schl">WHAT'S ON NOW:</span>${it(0)}<span class="tz-schl up">UP NEXT:</span>${it(1)}${it(2)}<a class="tz-schm" data-go="/schedule">Full Schedule &raquo;</a></div>`;
  }
  // Splash page: "Click here to ENTER", once per browser session (skipped for ?nointro test loads)
  function splash(page, ctx, enter) {
    ctx.setTitle('Welcome to ToonZilla.com!');
    page.innerHTML = `<div class="tz-splash">
      <div class="tz-splogo">${logoRow('TOON', 0)}<br>${logoRow('ZILLA', 1)}</div>
      <div class="tz-spz">${art('zilla')}</div>
      <button class="tz-enter">CLICK HERE TO ENTER &raquo;</button>
      <p>Requires <b>FlashPlay 6</b>. <a class="tz-getfp">Get it here!</a><br><a class="tz-low">Low bandwidth version (no Flash)</a> &nbsp;|&nbsp; <a data-go="/sitemap">Site Map</a></p>
      <small>Best viewed at 800x600 in SkyWave Explorer 6.0 &bull; &copy; 2003 ToonZilla Network. A Toon Company.</small>
    </div>`;
    const go = () => { try { sessionStorage.setItem('tz.entered', '1'); } catch (e) { } ctx.sfx.play('C5 E5 G5 C6', { tempo: 600, vol: 0.08 }); enter(); };
    page.querySelector('.tz-enter').onclick = go;
    page.querySelector('.tz-low').onclick = go;
    page.querySelector('.tz-getfp').onclick = () => ctx.alert('<b>FlashPlay 6 is already installed!</b><br>You are good to go. Click ENTER!');
  }
  function home(page, ctx) {
    let entered = /nointro/.test(location.search) || ctx.params.enter;
    try { entered = entered || sessionStorage.getItem('tz.entered'); } catch (e) { entered = true; }
    if (!entered) { splash(page, ctx, () => homeMain(page, ctx)); return; }
    homeMain(page, ctx);
  }
  function homeMain(page, ctx) {
    ctx.setTitle('ToonZilla.com - Toons, Games & More!');
    const slides = [...GAMES.map(gm => ({ go: '/games/' + gm.id, c1: gm.c1, c2: gm.c2, art: gm.art, title: gm.name, blurb: gm.blurb, btn: 'PLAY NOW!', tag: 'FREE GAME!' })),
      { go: '/toonmaker', c1: '#ff0099', c2: '#ffff00', art: ['zilla', {}], title: 'Toon Maker', blurb: 'Build your own cartoon character from 50+ crazy parts and hang it in the Toon Gallery!', btn: 'MAKE A TOON!', tag: 'CREATE!' }];
    shell(page, ctx, '/', `
      ${schedStrip()}
      <div class="tz-hrow">
        <div class="tz-car">
          <div class="tz-track">${slides.map((sl, i) => `<div class="tz-slide${i ? '' : ' on'}" style="--c1:${sl.c1};--c1b:${shade(sl.c1, 1.45)};--c2:${sl.c2}">
            <div class="tz-sart">${art(sl.art[0], sl.art[1])}</div>
            <div class="tz-stxt"><em class="blink">${sl.tag}</em><h2>${sl.title}</h2><p>${sl.blurb}</p><button class="tz-btn" data-go="${sl.go}">${sl.btn} &#9658;</button></div>
          </div>`).join('')}</div>
          <button class="tz-arr l">&#9668;</button><button class="tz-arr r">&#9658;</button>
          <div class="tz-dots">${slides.map((_, i) => `<i data-i="${i}">${i + 1}</i>`).join('')}</div>
        </div>
        <div class="tz-gcol tz-box">${bar('GAMES', '<a data-go="/games">more &raquo;</a>')}<div class="tz-g4">${GAMES.map(gm => thumb(gm)).join('')}</div></div>
      </div>
      <div class="tz-h">${bar('SHOWS', '<a data-go="/shows">all shows &raquo;</a>')}</div>
      <div class="tz-pods">${SHOWS.map(sh => `<div class="tz-pod" data-go="/shows/${sh.id}" style="--c1:${sh.c1};--c2:${sh.c2}"><div class="tz-pin">${art(sh.art[0], sh.art[1])}</div><b>${sh.name}</b><small>New @ ${sh.time}</small></div>`).join('')}</div>
      <div class="tz-row3">
        <div class="tz-news tz-box">${bar('ZILLA NEWS', '<span>updated 12/05/03</span>')}<ul>
          <li><b>12/05</b> <i class="tz-nu blink">NEW!</i> Space Hamster Squad wins "Best Hamster Show" for the 3rd year!</li>
          <li><b>12/01</b> <i class="tz-nu blink">NEW!</i> NEW GAME: <a data-go="/games/robo-bash">Robo Bash</a> is here! Smash those toasters!</li>
          <li><b>11/28</b> Over 9,000 toons made in the <a data-go="/toonmaker">Toon Maker</a>. See them in the <a data-go="/gallery">Toon Gallery</a>!</li>
          <li><b>11/20</b> New <a data-go="/video">video clips</a> and <a data-go="/downloads">buddy icons</a>. Zilla did it himself.</li></ul></div>
        <div class="tz-box tz-zbox">${bar('ZILLA SAYS...')}<div class="tz-zin"><div class="tz-bub">Hi! I'm <b>Zilla</b>! Poke me!</div><div class="tz-mascot">${art('zilla')}</div></div></div>
        <div class="tz-box tz-poll">${bar('WHO WOULD WIN?')}<div class="tz-pollb"></div></div>
        <div class="tz-box tz-nl">${bar('ZILLA-MAIL')}<div>Get Zilla's newsletter!<input class="tz-nli" placeholder="your screen name" maxlength="16"><button class="tz-btn sm tz-nlb">Sign Up!</button></div></div>
      </div>`);

    // ---- banner rotator (instant swap, like a GIF ad rotator) ----
    const sl = page.querySelectorAll('.tz-slide'), dots = page.querySelectorAll('.tz-dots i');
    let cur = 0, timer = 0;
    const show = (i, snd) => { cur = (i + slides.length) % slides.length; sl.forEach((d, k) => d.classList.toggle('on', k === cur)); dots.forEach((d, k) => d.classList.toggle('on', k === cur)); timer = 0; if (snd) ctx.sfx.click(); };
    show(0);
    page.querySelector('.tz-arr.l').onclick = () => show(cur - 1, true);
    page.querySelector('.tz-arr.r').onclick = () => show(cur + 1, true);
    dots.forEach(d => d.onclick = () => show(+d.dataset.i, true));
    ctx.interval(() => { if (++timer >= 6) show(cur + 1); }, 1000);
    const car = page.querySelector('.tz-car'); let sx = null;
    car.addEventListener('pointerdown', e => { sx = e.clientX; });
    car.addEventListener('pointerup', e => { if (sx != null && Math.abs(e.clientX - sx) > 40) show(cur + (e.clientX < sx ? 1 : -1), true); sx = null; });

    // ---- Zilla mascot ----
    const mascot = page.querySelector('.tz-mascot'), bub = page.querySelector('.tz-bub');
    let pokes = 0;
    mascot.addEventListener('pointerdown', () => {
      pokes++;
      mascot.classList.remove('wig'); void mascot.offsetWidth; mascot.classList.add('wig');
      ctx.sfx.tone(140, 0.35, { type: 'sawtooth', slide: 60, vol: 0.12 }); ctx.sfx.tone(260, 0.2, { type: 'square', slide: 520, vol: 0.05, delay: 0.05 });
      bub.innerHTML = pokes >= 10 ? '<b>OKAY OKAY!</b> Here, take a sticker!' : pick(ZILLA_LINES);
      if (pokes === 10) { ctx.award('zilla', '📺', 'Zilla Tickler (poked Zilla 10x)'); ctx.confetti(40); }
    });

    // ---- newsletter ----
    page.querySelector('.tz-nlb').onclick = () => {
      const v = page.querySelector('.tz-nli').value.trim();
      if (!v) { ctx.sfx.error(); ctx.alert('Type a screen name first! (NOT your real name!)'); return; }
      ctx.sfx.ding(); ctx.toast(`<b>Welcome to Zilla-Mail, ${esc(v)}!</b><br>Watch your inbox for RAWRs.`);
      page.querySelector('.tz-nl > div:last-child').innerHTML = `<b>THANKS ${esc(v)}!</b><br>You're on the list!`;
    };

    // ---- poll ----
    const pb = page.querySelector('.tz-pollb');
    let mi = (new Date().getDate()) % MATCHUPS.length;
    const drawPoll = () => {
      const m = MATCHUPS[mi], votes = ctx.store.get('poll' + mi, null);
      const base = [[412, 389], [233, 301], [520, 498], [610, 777], [150, 162]][mi];
      if (votes == null) {
        pb.innerHTML = `<div class="tz-vs">${m.map((c, i) => `<button class="tz-vbtn" data-i="${i}"><span>${art(c[1], c[2])}</span><b>${c[0]}</b></button>${i === 0 ? '<em>VS</em>' : ''}`).join('')}</div><small>Tap to vote!</small>`;
        pb.querySelectorAll('.tz-vbtn').forEach(b => b.onclick = () => {
          ctx.store.set('poll' + mi, +b.dataset.i); ctx.sfx.coin();
          ctx.award('voter', '🗳️', 'Voted in Who Would Win?');
          drawPoll();
        });
      } else {
        const cnt = base.map((v, i) => v + (i === votes ? 1 : 0)), tot = cnt[0] + cnt[1];
        pb.innerHTML = `<div class="tz-res">${m.map((c, i) => `<div class="tz-rrow ${i === votes ? 'me' : ''}"><span class="tz-rart">${art(c[1], c[2])}</span><div class="tz-rbar"><b>${c[0]}</b><div><i style="width:${Math.round(cnt[i] / tot * 100)}%"></i></div></div><em>${Math.round(cnt[i] / tot * 100)}%</em></div>`).join('')}</div>
          <small>${tot.toLocaleString()} votes</small> <a class="tz-next">Next matchup &raquo;</a>`;
        pb.querySelector('.tz-next').onclick = () => { mi = (mi + 1) % MATCHUPS.length; ctx.sfx.click(); drawPoll(); };
      }
    };
    drawPoll();
  }

  /* ================= SCHEDULE ================= */
  function schedule(page, ctx) {
    ctx.setTitle('ToonZilla.com - TV Schedule');
    const now = nowSlot();
    const cell = sl => {
      const sh = slotShow(sl), isNew = sl >= PRIME0 && sl <= PRIME1;
      return `<td class="tz-gcell ${sl === now ? 'now' : ''}" style="--c1:${sh.c1};--c2:${sh.c2}" ${sh.id ? `data-go="/shows/${sh.id}"` : ''}><small>${slotTime(sl)}</small><b>${sh.name}</b>${sl === now ? '<em class="blink">ON NOW</em>' : isNew ? '<em class="tz-nw">NEW!</em>' : ''}</td>`;
    };
    let rows = '';
    for (let r = 0; r < 6; r++) {
      rows += `<tr><th>${['Morning', 'Late AM', 'Lunch', 'After School', 'Prime Toon', 'Night'][r]}</th>`;
      for (let k = 0; k < 6; k++) rows += cell(12 + r * 6 + k);
      rows += '</tr>';
    }
    rows += `<tr><th>Overnight</th><td colspan="6" class="tz-gcell ${now < 12 ? 'now' : ''}" style="--c1:#000;--c2:#cc66ff"><small>12:00am - 6:00am</small><b>Zilla's Midnight Rerun Marathon</b>${now < 12 ? '<em class="blink">ON NOW</em>' : ''}</td></tr>`;
    shell(page, ctx, '/schedule', `<h1 class="tz-ph">TV SCHEDULE <small>${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} &bull; Eastern/Pacific</small></h1>
      <table class="tz-guide">${rows}</table>
      <div class="tz-legend tz-box">${bar('BRAND-NEW EPISODES WEEKDAYS 4-6PM!')}<div>${SHOWS.map(sh => `<a data-go="/shows/${sh.id}"><i style="background:${sh.c1};border-color:${sh.c2}"></i>${sh.name}</a> <b>${sh.time}</b>`).join(' &nbsp;|&nbsp; ')}</div></div>
      <p class="tz-note">Check local listings. Schedule subject to change if Zilla eats the satellite again.</p>`);
  }

  /* ================= ARCADE ================= */
  function games(page, ctx) {
    ctx.setTitle('ToonZilla.com - Zilla\'s Arcade');
    shell(page, ctx, '/games', `
      <div class="tz-ph">GAMES <small>4 FREE online games starring your favorite ToonZilla toons! <i class="tz-nu blink">NEW!</i> Robo Bash</small></div>
      <div class="tz-glist">${GAMES.map(gm => {
        const best = hiTable(ctx, gm.id, GAME_DEFS[gm.id].defaults).list()[0];
        return `<div class="tz-gcard tz-box" style="--c1:${gm.c1};--c2:${gm.c2}">
          ${thumb(gm)}
          <div class="tz-gci"><b>${gm.name}</b>${gm.id === 'robo-bash' ? ' <i class="tz-nu blink">NEW!</i>' : ''}<p>${gm.blurb}</p>
          <div class="tz-gcb"><button class="tz-btn sm tz-open" data-g="${gm.id}">PLAY &#9658;</button><span class="tz-hi">HI ${esc(best[0])} ${Number(best[1]).toLocaleString()}</span></div><small class="tz-ow">Click to play! (opens in a new window)</small></div>
        </div>`; }).join('')}</div>
      <div class="tz-soon tz-box">${bar('COMING SOON!')}<div><span class="tz-soart">${art('cowboy')}</span><span><b>Cosmo Cowpokes: LASER LASSO!</b><br>Yee-haw! Rope runaway asteroids with Sheriff Tex. Coming Spring 2004. Maybe. If Zilla finishes it. <span class="under-construction">UNDER CONSTRUCTION</span></span></div></div>`);
    page.querySelectorAll('.tz-open').forEach(b => b.onclick = e => { e.stopPropagation(); popGame(ctx, b.dataset.g); });
  }
  // fake window.open(): a little "Opening new window..." blip, then the bare pop-up player page
  function popGame(ctx, id) {
    ctx.sfx.click(); ctx.setStatus('Opening page http://www.toonzilla.com/games/' + id + '.html...');
    ctx.toast('<b>Opening new window...</b><br>Please disable your pop-up blocker!');
    ctx.timeout(() => ctx.go('/games/' + id), 450);
  }
  // Games "open in a new window": the game page is a bare pop-up player with no site nav,
  // just a title bar, the game, instructions underneath and a "Close Window" link.
  function gamePage(page, ctx) {
    const id = ctx.path.replace(/^\/games\//, '').replace(/\/$/, '');
    const gm = gameById(id);
    if (!gm) { games(page, ctx); return; }
    const G = GAME_DEFS[id];
    ctx.setTitle('ToonZilla Games :: ' + gm.name + ' - SkyWave Explorer');
    const sh = showById(gm.show);
    page.innerHTML = `<div class="tz-pop" style="--c1:${gm.c1};--c2:${gm.c2}">
      <div class="tz-poph"><span class="tz-mini">${logoRow('TZ', 0)}</span><b>ToonZilla Games :: ${gm.name}</b><a class="tz-close" data-go="/games">[X] Close Window</a></div>
      <div class="tz-gp">
        <div class="tz-gside">
          <div class="tz-gsart">${art(gm.art[0], gm.art[1])}</div>
          <p><b>HOW TO PLAY:</b><br>${gm.how}</p>
          <div class="tz-gbest">TOP SCORE<br><b class="tz-gb"></b></div>
          <a data-go="/shows/${sh.id}">${sh.name} website &raquo;</a>
        </div>
        <div class="tz-gmain"></div>
      </div>
      <div class="tz-popf">Having trouble? You need <u>FlashPlay 6</u> or higher. &bull; More games: ${GAMES.filter(x => x.id !== id).map(x => `<a data-go="/games/${x.id}">${x.name}</a>`).join(' | ')} &bull; &copy; 2003 ToonZilla Network</div>
    </div>`;
    const paintBest = () => { const b = hiTable(ctx, id, G.defaults).list()[0]; page.querySelector('.tz-gb').textContent = b[0] + ' ' + Number(b[1]).toLocaleString(); };
    paintBest();
    ctx.timeout(() => { const fe = page.querySelector('.flash-embed'); if (fe) fe.scrollIntoView({ block: 'center', behavior: 'auto' }); }, 700);
    ctx.flash(page.querySelector('.tz-gmain'), { width: 640, height: 400, title: gm.name, bg: gm.c1, color: gm.c2, playLabel: 'Click to Play!' }).then(stage => {
      arcade(stage, ctx, Object.assign({}, G, { onOver: () => ctx.timeout(paintBest, 100) }));
    });
  }

  /* ================= VIDEO ================= */
  function video(page, ctx) {
    ctx.setTitle('ToonZilla.com - Video');
    const clips = SHOWS.flatMap((sh, si) => sh.eps.slice(0, 2).map((ep, k) => ({ sh, ep, ch: sh.chars[k], len: `0:${String(28 + ((si * 7 + k * 13) % 30)).padStart(2, '0')}` })));
    shell(page, ctx, '/video', `<h1 class="tz-ph">VIDEO <small>Watch clips from your favorite toons! Requires ToonPlayer 7 &bull; 56k OK</small></h1>
      <div class="tz-vgrid">${clips.map((c, i) => `<div class="tz-g100 tz-clip" data-i="${i}"><div class="tz-th" style="--c1:${c.sh.c1};--c2:${c.sh.c2}">${art(c.ch[1], c.ch[2])}<em>&#9658; ${c.len}</em></div><b>${c.ep[0]}</b><u>${c.sh.name}</u></div>`).join('')}</div>
      <p class="tz-note">Clips too slow? Try the <a data-go="/schedule">TV Schedule</a> and watch it on actual TV!</p>`);
    page.querySelectorAll('.tz-clip').forEach(el => el.onclick = () => {
      const c = clips[+el.dataset.i]; ctx.sfx.click();
      const w = ctx.window({ title: 'ToonPlayer - ' + c.ep[0], width: 280, cls: 'site-toonzilla tz-win', html: `<div class="tz-vp"><div class="tz-vscr" style="--c1:${c.sh.c1}"><div class="tz-vart">${art(c.ch[1], c.ch[2])}</div><div class="tz-vcap">Buffering... 0%</div></div><div class="tz-dlbar"><i></i></div><small class="tz-vt">0:00 / ${c.len}</small></div>` });
      const cap = w.body.querySelector('.tz-vcap'), barI = w.body.querySelector('.tz-dlbar i'), vt = w.body.querySelector('.tz-vt');
      const total = +c.len.split(':')[1]; let buf = 0, t = 0;
      const lines = [c.ep[1], c.ch[3], 'RAWR! (Zilla says hi)', c.sh.tag];
      const iv = ctx.interval(() => {
        if (!w.el.isConnected) { clearInterval(iv); return; }
        if (buf < 100) { buf = Math.min(100, buf + rnd(8, 22)); cap.textContent = 'Buffering... ' + Math.round(buf) + '%'; return; }
        t += 0.5; barI.style.width = Math.min(100, t / total * 100) + '%';
        vt.textContent = `0:${String(Math.floor(t)).padStart(2, '0')} / ${c.len}`;
        cap.textContent = lines[Math.floor(t / 4) % lines.length];
        if (t >= total) { clearInterval(iv); cap.textContent = 'THE END! Thanks for watching ToonZilla!'; ctx.sfx.ding(); }
      }, 500);
    });
  }

  /* ================= SHOWS ================= */
  function shows(page, ctx) {
    ctx.setTitle('ToonZilla.com - Shows');
    shell(page, ctx, '/shows', `<h1 class="tz-ph">ALL TOONZILLA SHOWS <small>Click on a show to visit its OFFICIAL WEBSITE!</small></h1>
      <div class="tz-slist">${SHOWS.map(sh => `<div class="tz-scard tz-box" data-go="/shows/${sh.id}" style="--c1:${sh.c1};--c2:${sh.c2};--c3:${sh.c3}">
        ${bar(sh.name)}
        <div class="tz-scin"><div class="tz-scart">${art(sh.art[0], sh.art[1])}</div>
        <div><em>${sh.tag}</em><p>${sh.desc}</p><small><b>NEW episodes weekdays ${sh.time}</b> &bull; <a>Visit the ${sh.name} website &raquo;</a></small></div></div>
      </div>`).join('')}</div>`);
  }
  // Each show is its own little MICROSITE: own header, own look and font, own nav,
  // no global ToonZilla toolbar. Back via "<< Back to ToonZilla.com" or the mini logo.
  const MS_LOOK = {
    'space-hamster-squad': { font: "'VT323', monospace", fs: 20, fun: 'Real hamsters can stuff their cheeks with food half their body size. Captain Nibbles can fit 11 lasers.' },
    'robo-and-granny': { font: "'Courier New', Courier, monospace", fs: 14, fun: 'BOLT-9\'s voice is made by talking through a desk fan. Granny\'s voice is made by an actual granny.' },
    'skate-rat': { font: "Impact, 'Arial Black', 'Luckiest Guy', sans-serif", fs: 17, fun: 'Every trick in Skate Rat was drawn by a real skater. He fell down 412 times.' },
    'noodle-express': { font: "'Bubblegum Sans', 'Comic Neue', sans-serif", fs: 17, fun: 'Noodle is 3,000 animated noodles long. The animators had to draw every single one. They are tired.' },
    'cosmo-cowpokes': { font: "Georgia, 'Times New Roman', serif", fs: 15, fun: 'Sparky neighs in binary. 01001110 01000101 01001001 01000111 01001000 = NEIGH!' }
  };
  function showPage(page, ctx) {
    const parts = ctx.path.replace(/^\/shows\//, '').replace(/\/$/, '').split('/');
    const id = parts[0], sub = parts[1] || '';
    const sh = showById(id);
    if (!sh) { shows(page, ctx); return; }
    const L = MS_LOOK[id];
    ctx.setTitle(sh.name + ' - Official Site - ToonZilla.com');
    const seen = ctx.store.get('seen', []);
    if (!seen.includes(id)) { seen.push(id); ctx.store.set('seen', seen); }
    const gm = sh.game && gameById(sh.game);
    const base = '/shows/' + id;
    const MSNAV = [['', 'Home'], ['characters', 'Characters'], ['episodes', 'Episodes'], [gm ? 'game' : 'nogame', 'Play the Game'], ['wallpapers', 'Wallpapers']];
    const profile = (ch) => {
      ctx.sfx.pop();
      ctx.window({ title: ch[0] + ' - Character Profile', width: 250, cls: 'site-toonzilla tz-win', html: `<div class="tz-prof" style="--c1:${sh.c1};--c2:${sh.c2}"><div class="tz-pfart">${art(ch[1], ch[2])}</div><b>${ch[0]}</b><p>${ch[3]}</p><small>from <i>${sh.name}</i>, weekdays ${sh.time} on ToonZilla</small></div>` });
    };
    let body = '';
    if (sub === 'characters') {
      body = `<div class="tz-msh2">MEET THE CHARACTERS</div><p class="tz-msc">Click on a character to learn more! (opens in a new window)</p>
        <div class="tz-mschars">${sh.chars.map((ch, i) => `<div class="tz-mschar" data-c="${i}"><div class="tz-cart">${art(ch[1], ch[2])}</div><b>${ch[0]}</b><u>Profile &raquo;</u></div>`).join('')}</div>`;
    } else if (sub === 'episodes') {
      body = `<div class="tz-msh2">EPISODE GUIDE</div><p class="tz-msc">Click an episode title for the scoop! Scroll down for more episodes.</p>
        <div class="tz-epbox">${sh.eps.map((ep, i) => `<div class="tz-ep"><div class="tz-eph"><span>#${101 + i}</span><b>"${ep[0]}"</b><i>[+]</i></div><p>${ep[1]}</p></div>`).join('')}</div>`;
    } else {
      body = `<div class="tz-banner">
          <div class="tz-bart">${art(sh.chars[0][1], sh.chars[0][2])}</div>
          <div class="tz-btxt"><em>${sh.tag}</em><p>${sh.desc}</p>
            <div class="tz-bbtm">
              ${gm ? `<button class="tz-btn tz-open" data-g="${gm.id}">PLAY ${gm.name.toUpperCase()} &#9658;</button>` : '<span class="tz-btn off">Game coming soon!</span>'}
              <div class="tz-air"><b class="tz-nw">NEW</b> Weekdays <b>${sh.time}</b><br>Reruns: ${sh.reruns.join(', ')}</div>
            </div>
          </div>
        </div>
        <div class="tz-msrow">
          <div class="tz-msbox"><div class="tz-msh2">CLICK ON A CHARACTER TO LEARN MORE!</div><div class="tz-mschars sm">${sh.chars.map((ch, i) => `<div class="tz-mschar" data-c="${i}"><div class="tz-cart">${art(ch[1], ch[2])}</div><b>${ch[0]}</b></div>`).join('')}</div></div>
          <div class="tz-msbox"><div class="tz-msh2">FUN FACT!</div><p>${L.fun}</p><a class="tz-friend">Send this page to a friend!</a></div>
        </div>`;
    }
    page.innerHTML = `<div class="tz-ms tz-ms-${id}" style="--c1:${sh.c1};--c1b:${shade(sh.c1, 1.4)};--c2:${sh.c2};--c3:${sh.c3};--msf:${L.font};--msfs:${L.fs}px">
      <div class="tz-msload">Loading ${sh.name}...<div class="tz-dlbar"><i></i></div></div>
      <div class="tz-mshead">
        <a class="tz-back" data-go="/shows"><span class="tz-mini">${logoRow('TZ', 0)}</span>&laquo; Back to ToonZilla.com</a>
        <div class="tz-mslogo"><h1>${sh.name}</h1><small>The Official Website</small></div>
        <div class="tz-msart">${art(sh.chars[2][1], sh.chars[2][2])}</div>
      </div>
      <nav class="tz-msnav">${MSNAV.map(([k, l]) => `<a data-k="${k}" class="${k === sub ? 'on' : ''}">${l}</a>`).join('')}</nav>
      <div class="tz-msbody">${body}</div>
      <div class="tz-msfoot">[ <a data-go="${base}">${sh.name} Home</a> | <a data-go="${base}/characters">Characters</a> | <a data-go="${base}/episodes">Episodes</a> | <a data-go="/">ToonZilla.com Main Page</a> | <a data-go="/sitemap">Site Map</a> ]<br>&copy; 2003 ToonZilla Network. A Toon Company. All Rights Reserved. ${sh.name} and all related characters are made up.</div>
    </div>`;
    // fake "Loading..." interstitial, like a Flash microsite preloader
    const ld = page.querySelector('.tz-msload'); ld.querySelector('i').style.width = '100%';
    ctx.timeout(() => ld.remove(), 450);
    page.querySelectorAll('.tz-msnav a').forEach(a => {
      a.onpointerdown = () => ctx.setStatus('http://www.toonzilla.com/shows/' + id + '/' + (a.dataset.k || 'index') + '.html');
      a.onclick = () => {
        const k = a.dataset.k;
        if (k === 'game') popGame(ctx, gm.id);
        else if (k === 'nogame') ctx.alert('<b>Coming soon!</b><br>The ' + sh.name + ' game is still being built. Zilla promises. Check back Spring 2004!');
        else if (k === 'wallpapers') ctx.go('/downloads');
        else ctx.go(base + (k ? '/' + k : ''));
      };
    });
    page.querySelectorAll('.tz-mschar').forEach(el => el.onclick = () => profile(sh.chars[+el.dataset.c]));
    page.querySelectorAll('.tz-open').forEach(b => b.onclick = () => popGame(ctx, b.dataset.g));
    page.querySelectorAll('.tz-ep').forEach(ep => ep.querySelector('.tz-eph').onclick = () => { ep.classList.toggle('open'); ep.querySelector('i').textContent = ep.classList.contains('open') ? '[-]' : '[+]'; ctx.sfx.pop(); });
    const fr = page.querySelector('.tz-friend'); if (fr) fr.onclick = () => mailWin(ctx, 'Send this page to a friend!', 'your friend\'s e-mail', `Check out the ${sh.name} website at www.toonzilla.com! It's RAWR-some!`);
    if (SHOWS.every(s => seen.includes(s.id))) ctx.award('couch', '🛋️', 'Couch Potato (visited every show)');
  }
  // period "e-mail" form in a pop-up window (webmaster / send to a friend)
  function mailWin(ctx, title, toLabel, msg) {
    ctx.sfx.click();
    const w = ctx.window({ title, width: 280, cls: 'site-toonzilla tz-win', html: `<div class="tz-mail"><label>To: <input class="to" placeholder="${toLabel}"></label><label>Message:<textarea rows="3">${msg}</textarea></label><p>Remember: never give out your real name, address or phone number online!</p><button class="xp-btn send">Send!</button> <button class="xp-btn cancel">Cancel</button></div>` });
    w.body.querySelector('.cancel').onclick = () => w.close();
    w.body.querySelector('.send').onclick = () => { ctx.sfx.ding(); w.close(); ctx.toast('<b>Message sent!</b><br>Zilla will deliver it personally. RAWR!'); };
  }

  /* ================= TOON MAKER (viewBox 0 0 200 200) ================= */
  const TO = 'stroke="#111" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"';
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16);
    const f = v => Math.max(0, Math.min(255, Math.round(v * k)));
    return '#' + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => f(v).toString(16).padStart(2, '0')).join('');
  }
  const star = (cx, cy, r, fill) => { let p = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; p += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr2).toFixed(1) + ' ' + (cy + Math.sin(a) * rr2).toFixed(1); } return `<path d="${p}Z" fill="${fill}"/>`; };
  const TM = {
    bg: [
      ['Checkers', () => { let r = '<rect width="200" height="200" fill="#fff"/>'; for (let y = 0; y < 10; y++) for (let x = 0; x < 10; x++) if ((x + y) & 1) r += `<rect x="${x * 20}" y="${y * 20}" width="20" height="20" fill="#111"/>`; return r; }],
      ['Space', () => `<rect width="200" height="200" fill="#14103a"/>${[[20, 30], [170, 20], [150, 90], [30, 140], [180, 170], [90, 15], [60, 80]].map(([x, y]) => star(x, y, 6, '#fff')).join('')}<circle cx="168" cy="150" r="22" fill="#ff5fa2"/>`],
      ['Sunburst', () => { let r = '<rect width="200" height="200" fill="#ffd23f"/>'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, b = a + Math.PI / 12; r += `<path d="M100 100 L${100 + Math.cos(a) * 200} ${100 + Math.sin(a) * 200} L${100 + Math.cos(b) * 200} ${100 + Math.sin(b) * 200}Z" fill="#ff7a1f"/>`; } return r; }],
      ['City', () => `<rect width="200" height="200" fill="#ff8a5c"/><rect width="200" height="80" fill="#ff4f8b"/><circle cx="150" cy="70" r="30" fill="#ffe66b"/><path d="M0 200 V120 H30 V90 H60 V130 H80 V70 H115 V110 H140 V95 H170 V125 H200 V200Z" fill="#2a1240"/>`],
      ['Slime', () => `<rect width="200" height="200" fill="#b05cff"/><path d="M0 0 H200 V30 Q190 60 180 30 Q170 20 160 40 Q150 80 140 35 Q120 25 110 45 Q100 70 90 35 Q70 25 60 50 Q50 75 40 35 Q25 25 15 55 Q8 70 0 40Z" fill="#7cff4f" stroke="#111" stroke-width="3"/>`],
      ['Polka', () => { let r = '<rect width="200" height="200" fill="#ff6fb5"/>'; for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) r += `<circle cx="${x * 44 + (y & 1 ? 22 : 0) + 10}" cy="${y * 44 + 12}" r="9" fill="#fff" opacity=".7"/>`; return r; }],
      ['Stage', () => `<rect width="200" height="200" fill="#3a0d10"/><path d="M0 0 H60 Q40 100 0 200Z M200 0 H140 Q160 100 200 200Z" fill="#e8262b" stroke="#111" stroke-width="3"/><ellipse cx="100" cy="190" rx="90" ry="20" fill="#ffe66b" opacity=".4"/>`]
    ],
    legs: [
      ['Sneakers', (C, D) => `<g ${TO}><path d="M86 165 L82 188 M114 165 L118 188" fill="none" stroke-width="7"/><path d="M66 192 Q66 180 82 182 L90 186 Q92 196 80 196 Z" fill="#e8262b"/><path d="M134 192 Q134 180 118 182 L110 186 Q108 196 120 196 Z" fill="#e8262b"/><path d="M70 192 h18 M112 192 h18" stroke="#fff" stroke-width="3"/></g>`],
      ['Wheels', (C, D) => `<g ${TO}><rect x="70" y="170" width="60" height="8" rx="4" fill="#666"/><circle cx="74" cy="184" r="12" fill="#333"/><circle cx="126" cy="184" r="12" fill="#333"/><circle cx="74" cy="184" r="4" fill="#ffd23f"/><circle cx="126" cy="184" r="4" fill="#ffd23f"/></g>`],
      ['Tentacles', (C, D) => `<g ${TO} fill="none">${[70, 90, 110, 130].map((x, i) => `<path d="M${x} 160 Q${x + (i % 2 ? 14 : -14)} 175 ${x} 185 Q${x - (i % 2 ? 10 : -10)} 193 ${x + (i % 2 ? 10 : -10)} 196" stroke-width="13"/><path d="M${x} 160 Q${x + (i % 2 ? 14 : -14)} 175 ${x} 185 Q${x - (i % 2 ? 10 : -10)} 193 ${x + (i % 2 ? 10 : -10)} 196" stroke="${D}" stroke-width="7"/>`).join('')}</g>`],
      ['Chicken', () => `<g ${TO} fill="none" stroke="#ff9a1f" stroke-width="5"><path d="M88 160 L84 186 M84 186 L70 194 M84 186 L84 197 M84 186 L96 194 M112 160 L116 186 M116 186 L104 194 M116 186 L116 197 M116 186 L130 194"/></g>`],
      ['Rocket', () => `<g ${TO}><path d="M78 168 Q100 215 122 168Z" fill="#ff7a00"/><path d="M88 168 Q100 198 112 168Z" fill="#ffe600" stroke="none"/><rect x="76" y="160" width="48" height="12" rx="4" fill="#9aa6b8"/></g>`],
      ['Springs', () => `<g ${TO} fill="none"><path d="M86 162 l-8 4 l16 4 l-16 4 l16 4 l-16 4 l8 4 M114 162 l-8 4 l16 4 l-16 4 l16 4 l-16 4 l8 4" stroke="#9aa6b8" stroke-width="4"/><rect x="72" y="188" width="24" height="8" rx="4" fill="#38b6ff"/><rect x="104" y="188" width="24" height="8" rx="4" fill="#38b6ff"/></g>`]
    ],
    body: [
      ['Roundy', (C, D) => `<g ${TO}><path d="M62 135 L42 150 M138 135 L158 120" fill="none" stroke-width="7"/><circle cx="40" cy="152" r="7" fill="${C}"/><circle cx="160" cy="118" r="7" fill="${C}"/><ellipse cx="100" cy="145" rx="40" ry="30" fill="${C}"/><ellipse cx="100" cy="150" rx="22" ry="17" fill="#fff" opacity=".45" stroke="none"/></g>`],
      ['Boxy', (C, D) => `<g ${TO}><path d="M64 130 L44 152 M136 130 L156 152" fill="none" stroke-width="7"/><circle cx="42" cy="155" r="7" fill="${C}"/><circle cx="158" cy="155" r="7" fill="${C}"/><rect x="62" y="116" width="76" height="54" rx="10" fill="${C}"/><path d="M62 138 H138" stroke="${D}" stroke-width="6"/></g>`],
      ['Pear', (C, D) => `<g ${TO}><path d="M72 130 L52 145 M128 130 L148 145" fill="none" stroke-width="7"/><circle cx="50" cy="147" r="7" fill="${C}"/><circle cx="150" cy="147" r="7" fill="${C}"/><path d="M80 115 Q100 108 120 115 Q150 150 130 170 Q100 180 70 170 Q50 150 80 115Z" fill="${C}"/><circle cx="100" cy="135" r="3" fill="#111" stroke="none"/><circle cx="100" cy="150" r="3" fill="#111" stroke="none"/></g>`],
      ['Muscles', (C, D) => `<g ${TO}><path d="M60 125 Q38 110 34 92 M140 125 Q162 110 166 92" fill="none" stroke-width="16"/><path d="M60 125 Q38 110 34 92 M140 125 Q162 110 166 92" fill="none" stroke="${C}" stroke-width="10"/><circle cx="34" cy="88" r="10" fill="${C}"/><circle cx="166" cy="88" r="10" fill="${C}"/><path d="M56 116 H144 L124 172 H76Z" fill="${C}"/><path d="M100 124 V146 M84 130 Q92 136 100 130 Q108 136 116 130" fill="none" stroke="${D}" stroke-width="3"/></g>`],
      ['Robot', (C, D) => `<g ${TO}><path d="M64 130 H44 V150 M136 130 H156 V110" fill="none" stroke="#9aa6b8" stroke-width="7"/><path d="M38 150 h12 M150 110 h12" stroke-width="5"/><rect x="62" y="114" width="76" height="58" rx="6" fill="${C}"/><rect x="76" y="124" width="48" height="30" rx="4" fill="#e8f9ff"/><circle cx="88" cy="139" r="6" fill="#ff5fa2"/><circle cx="108" cy="139" r="6" fill="#ffd23f"/><path d="M118 130 v18" stroke-width="3"/></g>`],
      ['Cape', (C, D) => `<g ${TO}><path d="M66 120 Q40 160 50 190 H150 Q160 160 134 120Z" fill="#e8262b"/><path d="M66 132 L48 142 M134 132 L152 142" fill="none" stroke-width="7"/><ellipse cx="100" cy="145" rx="34" ry="28" fill="${C}"/>${star(100, 145, 12, '#ffd23f')}</g>`]
    ],
    head: [
      ['Round', (C) => `<circle cx="100" cy="75" r="48" fill="${C}" ${TO}/>`],
      ['Square', (C) => `<rect x="52" y="28" width="96" height="92" rx="18" fill="${C}" ${TO}/>`],
      ['Bean', (C) => `<ellipse cx="100" cy="72" rx="40" ry="53" fill="${C}" ${TO}/>`],
      ['Blob', (C) => `<path d="M58 60 Q50 30 80 28 Q100 14 122 28 Q152 30 146 64 Q158 96 132 112 Q100 126 70 112 Q42 96 58 60Z" fill="${C}" ${TO}/>`],
      ['Pointy', (C) => `<path d="M100 16 Q112 16 150 104 Q156 120 140 120 L60 120 Q44 120 50 104 Q88 16 100 16Z" fill="${C}" ${TO}/>`],
      ['TV Head', (C) => `<g ${TO}><path d="M84 32 L70 10 M116 32 L132 8" fill="none"/><circle cx="70" cy="10" r="5" fill="#ff3cac"/><circle cx="132" cy="8" r="5" fill="#ffe600"/><rect x="46" y="30" width="108" height="88" rx="16" fill="${C}"/><rect x="56" y="40" width="80" height="68" rx="12" fill="#bff7ff"/><circle cx="145" cy="56" r="4" fill="#111"/><circle cx="145" cy="72" r="4" fill="#111"/></g>`],
      ['Monster', (C) => `<g ${TO}><path d="M62 40 L56 14 L80 32 M138 40 L144 14 L120 32" fill="${C}"/><path d="M52 70 Q52 26 100 26 Q148 26 148 70 Q148 120 100 120 Q52 120 52 70Z" fill="${C}"/><path d="M60 104 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10" fill="none" stroke-width="3"/></g>`]
    ],
    eyes: [
      ['Googly', () => `<g ${TO}><circle cx="80" cy="66" r="15" fill="#fff"/><circle cx="120" cy="66" r="15" fill="#fff"/><circle cx="84" cy="70" r="6" fill="#111"/><circle cx="116" cy="62" r="6" fill="#111"/></g>`],
      ['Sleepy', (C, D) => `<g ${TO}><circle cx="80" cy="68" r="12" fill="#fff"/><circle cx="120" cy="68" r="12" fill="#fff"/><circle cx="80" cy="72" r="5" fill="#111" stroke="none"/><circle cx="120" cy="72" r="5" fill="#111" stroke="none"/><path d="M67 68 A13 13 0 0 1 93 68Z M107 68 A13 13 0 0 1 133 68Z" fill="${D}"/></g>`],
      ['Cyclops', () => `<g ${TO}><circle cx="100" cy="64" r="22" fill="#fff"/><circle cx="100" cy="66" r="11" fill="#38b6ff"/><circle cx="100" cy="66" r="5" fill="#111" stroke="none"/><circle cx="96" cy="62" r="2.5" fill="#fff" stroke="none"/></g>`],
      ['Angry', () => `<g ${TO}><circle cx="80" cy="70" r="11" fill="#fff"/><circle cx="120" cy="70" r="11" fill="#fff"/><circle cx="82" cy="72" r="5" fill="#111"/><circle cx="118" cy="72" r="5" fill="#111"/><path d="M64 52 L94 62 M136 52 L106 62" stroke-width="7"/></g>`],
      ['Shades', () => `<g ${TO}><path d="M60 58 H140 M98 62 h4"/><rect x="62" y="56" width="34" height="22" rx="8" fill="#111"/><rect x="104" y="56" width="34" height="22" rx="8" fill="#111"/><path d="M68 62 l8 0 M110 62 l8 0" stroke="#fff" stroke-width="3"/></g>`],
      ['Starry', () => `<g stroke="#111" stroke-width="3" stroke-linejoin="round">${star(80, 66, 15, '#ffe600')}${star(120, 66, 15, '#ffe600')}</g>`],
      ['Hypno', () => `<g ${TO}><circle cx="80" cy="66" r="14" fill="#fff"/><circle cx="120" cy="66" r="14" fill="#fff"/><path d="M80 66 m0 -2 a2 2 0 1 1 -2 2 a4 4 0 1 1 6 -2 a7 7 0 1 1 -10 3 a10 10 0 1 1 13 -6 M120 66 m0 -2 a2 2 0 1 1 -2 2 a4 4 0 1 1 6 -2 a7 7 0 1 1 -10 3 a10 10 0 1 1 13 -6" fill="none" stroke-width="2"/></g>`],
      ['Bug Eyes', () => `<g ${TO}><path d="M78 52 L70 30 M122 52 L130 30" fill="none"/><circle cx="70" cy="28" r="12" fill="#fff"/><circle cx="130" cy="28" r="12" fill="#fff"/><circle cx="72" cy="30" r="5" fill="#111"/><circle cx="128" cy="30" r="5" fill="#111"/></g>`]
    ],
    mouth: [
      ['Grin', () => `<g ${TO}><path d="M74 92 Q100 120 126 92Z" fill="#7a0f2a"/><path d="M78 94 H122 L118 100 H82Z" fill="#fff" stroke-width="2"/></g>`],
      ['Fangs', () => `<g ${TO}><path d="M76 96 Q100 108 124 96" fill="none"/><path d="M84 99 l4 10 l4 -8 M108 101 l4 8 l4 -10" fill="#fff" stroke-width="2.5"/></g>`],
      ['Shocked', () => `<ellipse cx="100" cy="100" rx="11" ry="14" fill="#7a0f2a" ${TO}/>`],
      ['Tongue', () => `<g ${TO}><path d="M76 94 Q100 112 124 94" fill="none"/><path d="M98 102 Q96 122 108 120 Q118 116 112 100Z" fill="#ff6f91"/></g>`],
      ['Bucky', () => `<g ${TO}><path d="M78 94 Q100 104 122 94" fill="none"/><rect x="90" y="98" width="10" height="14" rx="2" fill="#fff" stroke-width="2.5"/><rect x="100" y="98" width="10" height="14" rx="2" fill="#fff" stroke-width="2.5"/></g>`],
      ['Zigzag', () => `<path d="M74 98 l7 -7 l7 7 l7 -7 l7 7 l7 -7 l7 7 l7 -7" fill="none" ${TO}/>`],
      ['Smirk', () => `<g ${TO}><path d="M82 100 Q104 104 122 88" fill="none"/><path d="M118 92 l6 0" /></g>`],
      ['Whiskers', () => `<g ${TO}><path d="M92 92 L100 98 L108 92Z" fill="#ff8fd0"/><path d="M100 98 V104 M88 106 Q100 112 112 106 M70 96 L40 90 M70 102 L40 106 M130 96 L160 90 M130 102 L160 106" fill="none" stroke-width="3"/></g>`]
    ],
    extra: [
      ['None', () => ''],
      ['Cap', () => `<g ${TO}><path d="M60 42 Q64 10 100 10 Q136 10 140 42Z" fill="#38b6ff"/><path d="M60 42 Q40 44 34 52 Q60 54 80 44Z" fill="#38b6ff"/><circle cx="100" cy="11" r="4" fill="#fff"/></g>`],
      ['Crown', () => `<path d="M66 34 L62 4 L82 20 L100 0 L118 20 L138 4 L134 34Z" fill="#ffd23f" ${TO}/>`],
      ['Bow', () => `<g ${TO}><path d="M130 30 L110 14 L112 44Z M130 30 L150 14 L148 44Z" fill="#ff5fa2"/><circle cx="130" cy="30" r="7" fill="#ff5fa2"/></g>`],
      ['Antennae', () => `<g ${TO}><path d="M86 30 Q80 10 70 4 M114 30 Q120 10 130 4" fill="none"/><circle cx="70" cy="4" r="7" fill="#7cff4f"/><circle cx="130" cy="4" r="7" fill="#7cff4f"/></g>`],
      ['Horns', () => `<g ${TO}><path d="M70 36 Q50 20 58 0 Q70 20 84 28Z M130 36 Q150 20 142 0 Q130 20 116 28Z" fill="#fff4dc"/></g>`],
      ['Propeller', () => `<g ${TO}><path d="M66 40 Q66 14 100 14 Q134 14 134 40Z" fill="#ffe600"/><path d="M66 40 Q66 14 100 14 L100 40Z" fill="#e8262b"/><path d="M100 14 V4" /><path d="M100 4 Q80 -2 72 4 Q80 10 100 4 Q120 -2 128 4 Q120 10 100 4Z" fill="#38b6ff"/></g>`],
      ['Headphones', () => `<g ${TO}><path d="M50 74 Q50 16 100 16 Q150 16 150 74" fill="none" stroke-width="7"/><rect x="40" y="64" width="18" height="28" rx="7" fill="#e8262b"/><rect x="142" y="64" width="18" height="28" rx="7" fill="#e8262b"/></g>`]
    ],
    color: ['#5fd13b', '#ff5fa2', '#38b6ff', '#ffd23f', '#b05cff', '#ff7a1f', '#e8262b', '#20c5b5', '#9aa3ad', '#f2e6d0', '#7a4a1d', '#3b3b4f']
  };
  const TM_TABS = [['head', 'Head', '1'], ['eyes', 'Eyes', '2'], ['mouth', 'Mouth', '3'], ['body', 'Body', '4'], ['legs', 'Legs', '5'], ['color', 'Color', '6'], ['extra', 'Hats', '7'], ['bg', 'Backdrop', '8']];
  const TOON_NAMES = ['Blobby McGee', 'Sir Wigglesworth', 'Captain Pickles', 'Zorp', 'Mr. Noodleface', 'Princess Bonk', 'Doctor Snorkel', 'Lil\' Gizmo', 'Fuzzbutt', 'Professor Wobble', 'Turbo Tina', 'Gloopy Gus'];
  function randToon() { const o = {}; for (const k of ['head', 'eyes', 'mouth', 'body', 'legs', 'extra', 'bg']) o[k] = ri(0, TM[k].length - 1); o.color = ri(0, TM.color.length - 1); return o; }
  function toonSVG(o, cls) {
    const C = TM.color[o.color] || TM.color[0], D = shade(C, 0.7);
    const P = (k) => (TM[k][o[k]] || TM[k][0])[1](C, D);
    return svg(P('bg') + P('legs') + P('body') + P('head') + P('eyes') + P('mouth') + P('extra'), '0 0 200 200', cls || 'tz-toon');
  }
  function toonmaker(page, ctx) {
    ctx.setTitle('ToonZilla.com - Toon Maker');
    let cfg = ctx.store.get('draft', null) || { head: 0, eyes: 0, mouth: 0, body: 0, legs: 0, color: 0, extra: 0, bg: 0 };
    let tab = 'head';
    shell(page, ctx, '/toonmaker', `
      <div class="tz-tm">
        <div class="tz-tml">
          <div class="tz-tmprev"></div>
          <a class="tz-tmgal" data-go="/gallery">${ic('gallery')} Toon Gallery (${ctx.store.get('gallery', []).length})</a>
        </div>
        <div class="tz-tmr">
          <h1 class="tz-tmh"><span>TOON MAKER</span> <small>Mix &amp; match to make your own cartoon star! <i class="tz-nu blink">NEW PARTS!</i></small></h1>
          <div class="tz-tabs">${TM_TABS.map(([k, l, n]) => `<button data-k="${k}"><span>${n}</span>${l}</button>`).join('')}</div>
          <div class="tz-opts"></div>
          <div class="tz-tmfoot"><button class="tz-btn rnd">${ic('dice')} RANDOM!</button><button class="tz-btn alt save">${ic('downloads')} SAVE TO GALLERY</button><button class="tz-btn sm wht clr">Start over</button></div>
        </div>
      </div>`);
    const prev = page.querySelector('.tz-tmprev'), opts = page.querySelector('.tz-opts');
    const paint = (bounce) => {
      prev.innerHTML = toonSVG(cfg);
      if (bounce) { prev.classList.remove('boing'); void prev.offsetWidth; prev.classList.add('boing'); }
      ctx.store.set('draft', cfg);
      page.querySelectorAll('.tz-tabs button').forEach(b => b.classList.toggle('on', b.dataset.k === tab));
      opts.classList.toggle('col', tab === 'color');
      if (tab === 'color') opts.innerHTML = TM.color.map((c, i) => `<button class="tz-sw ${cfg.color === i ? 'on' : ''}" data-i="${i}" style="background:${c}"></button>`).join('');
      else opts.innerHTML = TM[tab].map((p, i) => `<button class="tz-opt ${cfg[tab] === i ? 'on' : ''}" data-i="${i}">${toonSVG(Object.assign({}, cfg, { [tab]: i }), 'tz-mini')}<small>${p[0]}</small></button>`).join('');
    };
    page.querySelector('.tz-tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.k; ctx.sfx.click(); paint(); };
    opts.onclick = e => { const b = e.target.closest('button'); if (!b) return; cfg[tab] = +b.dataset.i; ctx.sfx.pop(); paint(true); };
    page.querySelector('.rnd').onclick = () => { cfg = randToon(); ctx.sfx.boing(); paint(true); };
    page.querySelector('.clr').onclick = () => { cfg = { head: 0, eyes: 0, mouth: 0, body: 0, legs: 0, color: 0, extra: 0, bg: 0 }; ctx.sfx.whoosh(); paint(true); };
    page.querySelector('.save').onclick = async () => {
      const name = await ctx.prompt('Name your toon!', pick(TOON_NAMES));
      if (name == null) return;
      const gal = ctx.store.get('gallery', []);
      gal.unshift({ cfg: Object.assign({}, cfg), name: (name.trim() || 'Mystery Toon').slice(0, 20), t: Date.now() });
      ctx.store.set('gallery', gal.slice(0, 30));
      ctx.sfx.win(); ctx.confetti(50);
      ctx.award('toonmaker', '🎨', 'Toon Maker: created a toon');
      const go = await ctx.confirm(`<b>${esc(name || 'Your toon')}</b> was added to the Toon Gallery!<br>Go see it now?`);
      if (go) ctx.go('/gallery');
    };
    paint();
  }
  function gallery(page, ctx) {
    ctx.setTitle('ToonZilla.com - Toon Gallery');
    const draw = () => {
      const gal = ctx.store.get('gallery', []);
      shell(page, ctx, '/gallery', `<h1 class="tz-ph">THE TOON GALLERY <small>${gal.length} toon${gal.length === 1 ? '' : 's'} on display</small></h1>
        ${gal.length ? `<div class="tz-gal">${gal.map((it, i) => `<div class="tz-frame" data-i="${i}">${toonSVG(it.cfg)}<b>${esc(it.name)}</b><small>${new Date(it.t).toLocaleDateString()}</small></div>`).join('')}</div>`
          : `<div class="tz-empty"><span>${art('zilla')}</span><div><b>The gallery is empty!</b><br>Zilla is lonely. Go make a toon and it will hang right here.<br><button class="tz-btn" data-go="/toonmaker">${ic('toonmaker')} MAKE A TOON</button></div></div>`}
        <div class="tz-galex tz-box">${bar('ZILLA\'S PICKS OF THE WEEK')}<div> ${[0, 1, 2].map(k => { const r = randToonSeed(k); return `<span>${toonSVG(r)}</span>`; }).join('')} <em>&larr; made by toon fans like YOU! Send yours in!</em></div></div>`);
      page.querySelectorAll('.tz-frame').forEach(f => f.onclick = () => {
        const it = gal[+f.dataset.i]; ctx.sfx.pop();
        const w = ctx.window({ title: it.name + '.toon', width: 230, cls: 'site-toonzilla tz-win', html: `<div class="tz-gw">${toonSVG(it.cfg)}<b>${esc(it.name)}</b><div><button class="xp-btn ed">Edit</button> <button class="xp-btn del">Delete</button></div></div>` });
        w.body.querySelector('.ed').onclick = () => { ctx.store.set('draft', it.cfg); w.close(); ctx.go('/toonmaker'); };
        w.body.querySelector('.del').onclick = async () => {
          w.close();
          if (await ctx.confirm(`Really delete <b>${esc(it.name)}</b>? This cannot be undone!`)) { const g2 = ctx.store.get('gallery', []); g2.splice(+f.dataset.i, 1); ctx.store.set('gallery', g2); ctx.sfx.splat(); draw(); }
        };
      });
    };
    draw();
  }
  function randToonSeed(k) { const d = new Date().getDate() + k * 7; const o = {}; ['head', 'eyes', 'mouth', 'body', 'legs', 'extra', 'bg'].forEach((key, j) => o[key] = (d * (j + 3) + k) % TM[key].length); o.color = (d + k * 5) % TM.color.length; return o; }

  /* ================= DOWNLOADS ================= */
  const ICON_TXT = ['BRB', 'LOL', 'RAWR!', 'sk8 or die', 'SQUAD!', 'beep boop', 'yee-haw', 'SLURP', ':-)', 'g2g', 'ROFL', 'meow?'];
  const ICON_CH = [['zilla', {}, '#111'], ['hamster', {}, '#2a1460'], ['zilla', {}, '#ff3cac'], ['rat', {}, '#8be01a'], ['hamster', { fur: '#f4f4f4', suit: '#38f2ff', cape: '#2a6bff', glasses: true }, '#ffd23f'], ['robot', {}, '#ff6fb5'], ['cowboy', {}, '#14204a'], ['snake', {}, '#a3121a'], ['dumpling', {}, '#38b6ff'], ['raccoon', {}, '#ff7a00'], ['granny', {}, '#20c5b5'], ['meowzor', {}, '#111']];
  function wallpaperSVG(sh, i) {
    const c = sh.chars[i % 3];
    let rays = ''; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; rays += `<path d="M110 50 L${110 + Math.cos(a) * 160} ${50 + Math.sin(a) * 160} L${110 + Math.cos(a + 0.3) * 160} ${50 + Math.sin(a + 0.3) * 160}Z" fill="${sh.c2}" opacity=".25"/>`; }
    return svg(`<rect width="160" height="100" fill="${sh.c1}"/>${rays}
      <svg x="74" y="8" width="86" height="88" viewBox="0 0 100 100">${ART[c[1]](c[2])}</svg>
      <text x="7" y="72" font-family="Luckiest Guy" font-size="12" fill="${sh.c2}" stroke="#111" stroke-width=".8">${sh.name.split(' ').slice(0, 2).join(' ')}</text>
      <text x="7" y="86" font-family="Luckiest Guy" font-size="9" fill="#fff">${sh.name.split(' ').slice(2).join(' ') || 'ToonZilla'}</text>
      <text x="8" y="14" font-family="Luckiest Guy" font-size="7" fill="#fff" opacity=".8">TOONZILLA.COM</text>`, '0 0 160 100', 'tz-wp');
  }
  function downloads(page, ctx) {
    ctx.setTitle('ToonZilla.com - Free Downloads');
    const wps = SHOWS.map((sh, i) => ({ sh, i })).concat([{ sh: Object.assign({}, SHOWS[0], { name: 'Zilla Loves You', chars: [['Zilla', 'zilla', {}]], c1: '#111', c2: '#5fd13b' }), i: 0 }]);
    shell(page, ctx, '/downloads', `<h1 class="tz-ph">FREE DOWNLOADS! <small>Tap anything to download it to your computer!</small></h1>
      <h2 class="tz-h2">${ic('gallery')} DESKTOP WALLPAPERS <small>800x600 &amp; 1024x768</small></h2>
      <div class="tz-wps">${wps.map((w, k) => `<button class="tz-wpb" data-k="${k}">${wallpaperSVG(w.sh, w.i)}<small>${w.sh.name}</small></button>`).join('')}</div>
      <h2 class="tz-h2">${ic('star')} SKYCHAT BUDDY ICONS <i class="tz-nu blink">NEW!</i> <small>Be the coolest kid on your buddy list!</small></h2>
      <div class="tz-icons">${ICON_CH.map((ic, k) => `<button class="tz-ic ${k % 3 === 0 ? 'bob' : k % 3 === 1 ? 'spin' : ''}" data-k="${k}" style="--bg:${ic[2]}">${svg(`<rect width="64" height="64" fill="${ic[2]}"/><svg x="6" y="2" width="52" height="52" viewBox="0 0 100 100">${ART[ic[0]](ic[1])}</svg><text x="32" y="60" text-anchor="middle" font-family="Luckiest Guy" font-size="${ICON_TXT[k].length > 6 ? 9 : 12}" fill="#fff" stroke="#111" stroke-width=".8">${ICON_TXT[k]}</text>`, '0 0 64 64', 'tz-icsvg')}</button>`).join('')}</div>
      <p class="tz-note">Ask your parents before downloading anything! ToonZilla is not responsible if your computer becomes 100% more awesome.</p>`);
    const fakeDl = (file, size, done) => {
      ctx.sfx.click();
      const w = ctx.window({ title: 'File Download', width: 300, cls: 'site-toonzilla tz-win', html: `<div class="tz-dl"><div class="tz-dlic">${svg('<g stroke="#000" stroke-width="1.5"><path d="M6 4 H20 L26 10 V34 H6Z" fill="#fff"/><path d="M20 4 V10 H26" fill="#ddd"/><path d="M34 19 H44 M40 15 L44 19 L40 23" fill="none" stroke="#0a0" stroke-width="3"/><path d="M52 10 H62 L65 14 H78 V34 H52Z" fill="#fc0"/></g>', '0 0 80 38', 'tz-dlsvg')}</div><p>Saving:<br><b>${file}</b> from www.toonzilla.com</p><div class="tz-dlbar"><i></i></div><small class="tz-dlt">Estimated time left: calculating...</small></div>` });
      let p = 0; const bar = w.body.querySelector('.tz-dlbar i'), tx = w.body.querySelector('.tz-dlt');
      const iv = ctx.interval(() => {
        if (!w.el.isConnected) { clearInterval(iv); return; }
        p = Math.min(100, p + rnd(4, 13)); bar.style.width = p + '%';
        tx.textContent = `${Math.round(size * p / 100)} KB of ${size} KB copied (${(rnd(3.2, 5.6)).toFixed(1)} KB/sec)`;
        if (p >= 100) {
          clearInterval(iv); ctx.sfx.ding();
          w.body.innerHTML = `<div class="tz-dl"><div class="tz-dlic">${svg('<rect x="2" y="2" width="20" height="20" fill="#0a0" stroke="#000" stroke-width="1.5"/><path d="M6 12 L10 16 L18 7" fill="none" stroke="#fff" stroke-width="3"/>', '0 0 24 24', 'tz-ic24')}</div><p><b>Download Complete!</b><br>Saved to C:\\My Documents\\My Pictures\\${file}</p><button class="xp-btn">Close</button></div>`;
          w.body.querySelector('button').onclick = () => w.close();
          done && done();
        }
      }, 140);
    };
    page.querySelectorAll('.tz-wpb').forEach(b => b.onclick = () => {
      const w = wps[+b.dataset.k]; const fn = w.sh.name.toLowerCase().replace(/[^a-z]+/g, '_') + '_800x600.bmp';
      fakeDl(fn, ri(380, 1400), () => ctx.award('download', '💾', 'Downloaded a ToonZilla wallpaper'));
    });
    page.querySelectorAll('.tz-ic').forEach(b => b.onclick = () => {
      const k = +b.dataset.k;
      fakeDl('buddy_' + ICON_TXT[k].toLowerCase().replace(/[^a-z0-9]+/g, '') + '.gif', ri(4, 18), () => {
        ctx.toast(`<b>New buddy icon!</b><br>Your SkyChat buddies will see "${ICON_TXT[k]}"`);
        ctx.award('download', '💾', 'Downloaded a ToonZilla wallpaper');
      });
    });
  }

  /* ================= REGISTER ================= */
  Web.registerSite({
    id: 'toonzilla',
    domain: 'toonzilla.com',
    title: 'ToonZilla.com - Toons, Games & More!',
    favicon: '📺',
    bookmark: { label: 'ToonZilla', order: 5 },
    width: 800,
    stickerCount: 10,
    blurb: 'Cartoons, Flash games, and the Toon Maker! RAWR!',
    keywords: 'cartoons,toons,tv,games,arcade,flash,space,hamster,skate,snake,robot,granny,toon maker,wallpapers,buddy icons,zilla',
    pages: {
      '/': home,
      '/schedule': schedule,
      '/games': games,
      '/games/*': gamePage,
      '/video': video,
      '/sitemap': sitemap,
      '/shows': shows,
      '/shows/*': showPage,
      '/toonmaker': toonmaker,
      '/gallery': gallery,
      '/downloads': downloads
    }
  });
})();
