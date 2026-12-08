/* PipsqueakPlaza.com - a little town of gumdrop critters called Pips, with three puzzle buildings.
   Original homage to the mid-2000s "little town of games" genre.
   Townsfolk: Dot, Mungo, Bixby, Tilly, Pudge, Nibs. Staff: Auntie Fig (Bakery), Mr. Tock (School House), Madame Bobbin (Pip Shop).
   The cake game (/bakery) lives in cakes.js as window.PipCakes. */
(function () {
  'use strict';
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ri = (a, b) => Math.floor(rnd(a, b + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const shade = (hex, f) => {
    const n = parseInt(hex.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(v => Math.max(0, Math.min(255, Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1)))));
    return '#' + ((1 << 24) | (c[0] << 16) | (c[1] << 8) | c[2]).toString(16).slice(1);
  };
  const svg = (inner, vb, cls = '', extra = '') => `<svg class="${cls}" viewBox="${vb}" ${extra}>${inner}</svg>`;
  const fmtT = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  /* =====================================================================
     THE PIPS: gumdrop critters. Drawn centered at 0,0; body -42..42, feet to ~49, hats up to ~-92.
     ===================================================================== */
  const SW = 'stroke="#000" stroke-linejoin="round"';
  const EYES = {
    dots: () => `<ellipse cx="-14" cy="-14" rx="5" ry="7" fill="#000"/><ellipse cx="14" cy="-14" rx="5" ry="7" fill="#000"/>
      <circle cx="-12.5" cy="-17" r="2" fill="#fff"/><circle cx="15.5" cy="-17" r="2" fill="#fff"/>`,
    googly: () => `<circle cx="-14" cy="-14" r="10" fill="#fff" ${SW} stroke-width="2.5"/><circle cx="14" cy="-14" r="10" fill="#fff" ${SW} stroke-width="2.5"/>
      <circle class="pp-pupil" cx="-12" cy="-12" r="5" fill="#000"/><circle class="pp-pupil" cx="16" cy="-12" r="5" fill="#000"/>
      <circle cx="-10.5" cy="-14" r="1.6" fill="#fff"/><circle cx="17.5" cy="-14" r="1.6" fill="#fff"/>`,
    happy: () => `<path d="M-22 -11 Q-14 -22 -6 -11 M6 -11 Q14 -22 22 -11" fill="none" stroke="#000" stroke-width="3.5" stroke-linecap="round"/>`,
    stars: () => [-14, 14].map(x => `<path d="${starPath(x, -14, 10, 4.5)}" fill="#FFE600" ${SW} stroke-width="2.2"/>`).join(''),
    specs: () => `<path d="M-4 -14 Q0 -18 4 -14 M-24 -16 L-34 -20 M24 -16 L34 -20" stroke="#000" stroke-width="2.5" fill="none"/>
      <circle cx="-14" cy="-14" r="10" fill="#E8FAFF" stroke="#000" stroke-width="3"/><circle cx="14" cy="-14" r="10" fill="#E8FAFF" stroke="#000" stroke-width="3"/>
      <circle cx="-13" cy="-13" r="3.5" fill="#000"/><circle cx="15" cy="-13" r="3.5" fill="#000"/>
      <path d="M-20 -19 l4 -3 M8 -19 l4 -3" stroke="#fff" stroke-width="2.5"/>`
  };
  const LIDR = { dots: [7, 9], googly: [11.5, 11.5] };
  const NOSES = {
    button: (c) => `<ellipse cx="0" cy="0" rx="4.5" ry="3.5" fill="${shade(c, .45)}"/>`,
    snout: () => `<ellipse cx="0" cy="0" rx="9" ry="6.5" fill="#FF9EC4" ${SW} stroke-width="2.5"/><ellipse cx="-3.5" cy="0" rx="1.8" ry="2.6" fill="#000"/><ellipse cx="3.5" cy="0" rx="1.8" ry="2.6" fill="#000"/>`,
    heart: () => `<path d="M0 7 C-12 -1 -8 -9 0 -4 C8 -9 12 -1 0 7Z" fill="#FF2255" ${SW} stroke-width="2"/>`,
    carrot: () => `<path d="M-3 -4 L19 1 L-3 6Z" fill="#FF8800" ${SW} stroke-width="2.2"/><path d="M5 -1 l1.5 3 M11 0 l1 2" stroke="#A04000" stroke-width="1.5"/>`,
    clown: () => `<circle cx="0" cy="0" r="7.5" fill="#FF2222" ${SW} stroke-width="2.5"/><circle cx="-2.5" cy="-2.5" r="2" fill="#fff"/>`
  };
  const MOUTHS = {
    smile: () => `<path d="M-11 10 Q0 20 11 10" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round"/>`,
    ooh: () => `<ellipse cx="0" cy="14" rx="5" ry="6.5" fill="#882020" ${SW} stroke-width="2.5"/>`,
    teeth: () => `<path d="M-12 9 Q0 27 12 9Z" fill="#882020" ${SW} stroke-width="2.5"/><path d="M-5 9.5 h10 v6 h-10Z M0 9.5 v6" fill="#fff" stroke="#000" stroke-width="1.5"/>`,
    tongue: () => `<path d="M-5 13 Q-6 25 0 25 Q6 25 5 13Z" fill="#FF6688" ${SW} stroke-width="2"/><path d="M-11 10 Q0 19 11 10" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round"/>`,
    stache: () => `<path d="M-5 16 Q0 20 5 16" stroke="#000" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <path d="M0 7 C-6 2 -17 4 -22 11 C-15 9 -8 13 0 10 C8 13 15 9 22 11 C17 4 6 2 0 7Z" fill="#6B3A12" ${SW} stroke-width="2"/>`
  };
  const HATS = {
    party: () => `<path d="M-17 -37 L0 -84 L17 -37Z" fill="#33CCFF" ${SW} stroke-width="3"/>
      <path d="M-11 -52 L11 -52 M-6 -67 L6 -67" stroke="#FFEE00" stroke-width="5"/>
      <circle cx="0" cy="-86" r="7" fill="#FF3399" ${SW} stroke-width="2.5"/>`,
    tophat: () => `<rect x="-17" y="-80" width="34" height="40" fill="#333" ${SW} stroke-width="3"/><rect x="-15.5" y="-53" width="31" height="8" fill="#FF3333"/>
      <rect x="-11" y="-76" width="5" height="20" fill="#777"/><ellipse cx="0" cy="-40" rx="29" ry="6" fill="#333" ${SW} stroke-width="3"/>`,
    bow: () => `<path d="M0 -44 L-27 -60 Q-33 -44 -27 -29Z" fill="#FF3399" ${SW} stroke-width="3"/><path d="M0 -44 L27 -60 Q33 -44 27 -29Z" fill="#FF3399" ${SW} stroke-width="3"/>
      <path d="M-22 -52 l8 6 M22 -52 l-8 6" stroke="#FF99CC" stroke-width="3"/><circle cx="0" cy="-44" r="7" fill="#FF66CC" ${SW} stroke-width="3"/>`,
    crown: () => `<path d="M-20 -37 L-23 -67 L-10 -54 L0 -73 L10 -54 L23 -67 L20 -37Z" fill="#FFCC00" ${SW} stroke-width="3"/>
      <circle cx="0" cy="-47" r="4.5" fill="#FF3333" ${SW} stroke-width="1.5"/><circle cx="-12" cy="-45" r="3" fill="#33AAFF" ${SW} stroke-width="1.5"/><circle cx="12" cy="-45" r="3" fill="#33AAFF" ${SW} stroke-width="1.5"/>`,
    beanie: () => `<path d="M-27 -33 C-27 -66 27 -66 27 -33Z" fill="#33CC33" ${SW} stroke-width="3"/><path d="M-9 -58 L-10 -36 M9 -58 L10 -36" stroke="#FFEE00" stroke-width="6"/>
      <rect x="-29" y="-39" width="58" height="7" fill="#FF3333" ${SW} stroke-width="2.5"/><path d="M0 -58 V-71" stroke="#000" stroke-width="3"/>
      <g class="pp-prop"><ellipse cx="-11" cy="-72" rx="11" ry="3.5" fill="#FF3333" ${SW} stroke-width="2"/><ellipse cx="11" cy="-72" rx="11" ry="3.5" fill="#3366FF" ${SW} stroke-width="2"/></g>`,
    chef: () => `<path d="M-20 -37 L-20 -56 C-36 -58 -32 -84 -14 -77 C-10 -93 10 -93 14 -77 C32 -84 36 -58 20 -56 L20 -37Z" fill="#fff" ${SW} stroke-width="3"/><path d="M-20 -44 H20" stroke="#000" stroke-width="2"/>`,
    grad: () => `<path d="M-16 -52 L-17 -38 L17 -38 L16 -52Z" fill="#222" ${SW} stroke-width="2.5"/><path d="M-36 -58 L0 -70 L36 -58 L0 -46Z" fill="#333" ${SW} stroke-width="3"/>
      <path d="M0 -58 L26 -52 L26 -38" stroke="#FFCC00" stroke-width="3" fill="none"/><rect x="22" y="-40" width="8" height="10" fill="#FFCC00" ${SW} stroke-width="1.5"/>`,
    sunhat: () => `<ellipse cx="0" cy="-40" rx="38" ry="9" fill="#FFE680" ${SW} stroke-width="3"/><path d="M-20 -40 C-20 -66 20 -66 20 -40Z" fill="#FFE680" ${SW} stroke-width="3"/>
      <rect x="-20" y="-50" width="40" height="7" fill="#FF66AA"/><circle cx="18" cy="-50" r="6" fill="#FF3366" ${SW} stroke-width="2"/><circle cx="18" cy="-50" r="2" fill="#FFEE00"/>`
  };
  const ACCS = {
    bowtie: () => `<path d="M0 32 L-15 24 L-15 40Z M0 32 L15 24 L15 40Z" fill="#FF2222" ${SW} stroke-width="2.5"/><rect x="-4" y="28" width="8" height="8" fill="#CC0000" ${SW} stroke-width="2"/>`,
    scarf: () => `<path d="M16 32 L30 50 L20 53 L9 35Z" fill="#3366FF" ${SW} stroke-width="2.5"/><path d="M-40 25 Q0 37 40 25 L40 33 Q0 45 -40 33Z" fill="#3366FF" ${SW} stroke-width="2.5"/>
      <path d="M-22 30 L-21 38 M0 32 L0 40 M22 30 L21 38" stroke="#fff" stroke-width="4"/>`,
    flower: () => [0, 72, 144, 216, 288].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(24 + Math.cos(r) * 6.5).toFixed(1)}" cy="${(27 + Math.sin(r) * 6.5).toFixed(1)}" r="5" fill="#fff" ${SW} stroke-width="1.8"/>`; }).join('') +
      `<circle cx="24" cy="27" r="4" fill="#FFCC00" ${SW} stroke-width="1.8"/>`,
    beads: () => { let s = ''; const cs = ['#FF3366', '#FFCC00', '#33CCFF', '#66DD33']; for (let i = 0; i < 9; i++) { const x = -28 + i * 7; s += `<circle cx="${x}" cy="${(26 + 9 * (1 - (x / 30) ** 2)).toFixed(1)}" r="4" fill="${cs[i % 4]}" ${SW} stroke-width="1.6"/>`; } return s; },
    badge: () => `<path d="${starPath(-21, 29, 10, 4.5)}" fill="#FFCC00" ${SW} stroke-width="2.2"/><circle cx="-21" cy="29" r="2.5" fill="#FF6600"/>`
  };
  function starPath(cx, cy, R, r, n = 5) {
    let d = '';
    for (let i = 0; i < n * 2; i++) { const a = -Math.PI / 2 + i * Math.PI / n, rr = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ' ' + (cy + Math.sin(a) * rr).toFixed(1); }
    return d + 'Z';
  }
  const BODY = 'M-40 36 C-44 4 -36 -40 0 -42 C36 -40 44 4 40 36 C24 44 -24 44 -40 36Z';
  const CREAM = '#F4E2C0';
  /* o: {color, eyes, nose, mouth, hat, acc, blink, blank} */
  function pip(o = {}) {
    const c = o.color || CREAM, dk = shade(c, .5), del = (-Math.random() * 5).toFixed(2) + 's';
    let s = `<g class="pp-feet"><ellipse class="pp-foot l" cx="-17" cy="41" rx="12" ry="7.5" fill="${dk}" ${SW} stroke-width="2.5"/>
      <ellipse class="pp-foot r" cx="17" cy="41" rx="12" ry="7.5" fill="${dk}" ${SW} stroke-width="2.5"/></g>
      <path d="${BODY}" fill="${c}" ${SW} stroke-width="3"/>
      <path d="M27 -30 C38 -14 41 10 38 33 C33 37 27 39 21 40 C30 18 32 -8 27 -30Z" fill="${shade(c, .82)}"/>
      <g fill="${shade(c, 1.45)}"><circle cx="8" cy="-35" r="1.6"/><circle cx="-31" cy="-6" r="1.6"/><circle cx="33" cy="6" r="1.4"/><circle cx="-25" cy="29" r="1.6"/><circle cx="-10" cy="36" r="1.4"/><circle cx="30" cy="-18" r="1.4"/></g>
      <path d="M-24 -30 C-30 -22 -32 -12 -31 -4" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
      <circle cx="-26" cy="-2" r="5" fill="#FF7799"/><circle cx="26" cy="-2" r="5" fill="#FF7799"/>`;
    if (o.acc) s += ACCS[o.acc](c);
    if (o.eyes) s += EYES[o.eyes](c);
    else if (o.blank) s += `<circle cx="-14" cy="-14" r="7" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="3 3"/><circle cx="14" cy="-14" r="7" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="3 3"/>`;
    if (o.blink !== false && LIDR[o.eyes]) {
      const [rx, ry] = LIDR[o.eyes];
      s += `<g class="pp-lid" style="animation-delay:${del}"><ellipse cx="-14" cy="-14" rx="${rx}" ry="${ry}" fill="${c}"/><ellipse cx="14" cy="-14" rx="${rx}" ry="${ry}" fill="${c}"/>
        <path d="M${-14 - rx} -14 h${rx * 2} M${14 - rx} -14 h${rx * 2}" stroke="#000" stroke-width="2.5"/></g>`;
    }
    if (o.nose) s += NOSES[o.nose](c);
    else if (o.blank) s += `<circle cx="0" cy="0" r="4" fill="none" stroke="#999" stroke-width="2" stroke-dasharray="3 2"/>`;
    if (o.mouth) s += MOUTHS[o.mouth](c);
    else if (o.blank) s += `<path d="M-9 12 H9" stroke="#999" stroke-width="2" stroke-dasharray="3 3"/>`;
    if (o.hat) s += HATS[o.hat](c);
    else if (!o.blank) s += `<path d="M-1 -41 C-6 -52 3 -59 9 -54 C12 -50 7 -46 4 -50" fill="none" stroke="#000" stroke-width="6.5" stroke-linecap="round"/>
      <path d="M-1 -41 C-6 -52 3 -59 9 -54 C12 -50 7 -46 4 -50" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`;
    return s;
  }
  const PIPVB = '-56 -96 112 150';
  const pipSvg = (o, cls = '', vb = PIPVB) => svg(pip(o), vb, cls);

  const FOLK = [
    { id: 'dot', name: 'Dot', color: '#FF66B2', eyes: 'googly', nose: 'button', mouth: 'smile', hat: 'bow', pitch: 620, age: 6,
      likes: 'Cupcakes, cartwheels, the color pink', game: 'Schoolhouse Pairs',
      lines: ['Hi hi! I\'m Dot!', 'I ate SIX cupcakes today. Shhh!', 'Wanna play Pairs with me?', 'Wheee! *cartwheel*'] },
    { id: 'mungo', name: 'Mungo', color: '#77DD22', eyes: 'dots', nose: 'snout', mouth: 'teeth', hat: 'beanie', pitch: 300, age: 7,
      likes: 'Jumping in puddles, burping the alphabet', game: 'Sugarplum Cake Works',
      lines: ['Mungo smash! ...gently.', 'My hat can FLY. Almost.', 'I can hop higher than a mailbox!', 'Oink oink! Just kidding.'] },
    { id: 'bixby', name: 'Bixby', color: '#33AAFF', eyes: 'specs', nose: 'button', mouth: 'ooh', acc: 'scarf', pitch: 450, age: 8,
      likes: 'Books, bugs, the number 7', game: 'Pip Shop Makeover',
      lines: ['Did you know clocks have hands but no arms?', 'I read FOUR books today.', 'Hmm... fascinating!', 'Madame Bobbin\'s puzzles are SO tricky.'] },
    { id: 'tilly', name: 'Tilly', color: '#FFD700', eyes: 'happy', nose: 'heart', mouth: 'tongue', acc: 'flower', pitch: 700, age: 5,
      likes: 'Flowers, singing, bubble baths', game: 'Schoolhouse Pairs',
      lines: ['La la laaa!', 'Smell my flower! It smells like sunshine.', 'Bleh! Hee hee!', 'I love you, new friend!'] },
    { id: 'pudge', name: 'Pudge', color: '#FF9922', eyes: 'dots', nose: 'clown', mouth: 'smile', hat: 'party', pitch: 380, age: 6,
      likes: 'Parties, knock-knock jokes, frosting', game: 'Sugarplum Cake Works',
      lines: ['Knock knock! ...Cake! Cake who? CAKE FOR ME!', 'Is it a party? It\'s ALWAYS a party!', 'Honk honk!', 'Have you tried the bakery?'] },
    { id: 'nibs', name: 'Nibs', color: '#FF4455', eyes: 'stars', nose: 'carrot', mouth: 'teeth', hat: 'crown', pitch: 520, age: 7,
      likes: 'Being in charge, carrots, shiny things', game: 'Pip Shop Makeover',
      lines: ['Bow before King Nibs! ...please?', 'I am the BEST at Pairs.', 'Carrot nose! Very fancy.', 'Ooh, sparkly!'] }
  ];
  const STAFF = [
    { id: 'fig', name: 'Auntie Fig', color: '#FFAA88', eyes: 'happy', nose: 'button', mouth: 'smile', hat: 'chef', acc: 'beads', job: 'Head Baker, Sugarplum Cake Works',
      likes: 'Sprinkles, early mornings, humming', game: 'Sugarplum Cake Works' },
    { id: 'tock', name: 'Mr. Tock', color: '#22CCBB', eyes: 'specs', nose: 'button', mouth: 'stache', hat: 'grad', acc: 'bowtie', job: 'Teacher, Pipsqueak School House',
      likes: 'Neat rows, the alphabet, being on time', game: 'Schoolhouse Pairs' },
    { id: 'bobbin', name: 'Madame Bobbin', color: '#F4F4F4', eyes: 'happy', nose: 'heart', mouth: 'smile', hat: 'sunhat', acc: 'beads', job: 'Owner, The Pip Shop',
      likes: 'Hats, mysteries, a good disguise', game: 'Pip Shop Makeover' }
  ];
  const voice = (ctx, p) => { const f = p.pitch || 500; ctx.sfx.tone(f, 0.08, { type: 'square', slide: f * 1.5, vol: 0.09 }); ctx.sfx.tone(f * 1.2, 0.1, { type: 'square', slide: f * 0.9, vol: 0.09, delay: 0.1 }); };

  /* =====================================================================
     SITE FRAME
     ===================================================================== */
  const ICONS = {
    home: '<path d="M2 9 L10 2 L18 9 M4 8 V18 H16 V8" fill="#FFEE00" stroke="#000" stroke-width="2"/><rect x="8" y="12" width="4" height="6" fill="#C33"/>',
    bakery: '<rect x="3" y="9" width="14" height="9" fill="#FF99CC" stroke="#000" stroke-width="2"/><rect x="6" y="4" width="8" height="5" fill="#fff" stroke="#000" stroke-width="2"/><circle cx="10" cy="3" r="2" fill="#F00"/>',
    pairs: '<rect x="2" y="4" width="9" height="12" fill="#3366FF" stroke="#000" stroke-width="2"/><rect x="9" y="3" width="9" height="12" fill="#FFF" stroke="#000" stroke-width="2"/><path d="M13.5 6 l1 2 2 .3 -1.5 1.5 .4 2 -1.9 -1 -1.9 1 .4 -2 -1.5 -1.5 2 -.3Z" fill="#F90"/>',
    shop: '<rect x="5" y="2" width="10" height="11" fill="#333" stroke="#000" stroke-width="2"/><rect x="5" y="9" width="10" height="3" fill="#F33"/><rect x="1" y="13" width="18" height="4" fill="#333" stroke="#000" stroke-width="2"/>',
    pips: '<path d="M2 16 C1 6 5 2 10 2 C15 2 19 6 18 16 C14 18 6 18 2 16Z" fill="#66DD33" stroke="#000" stroke-width="2"/><circle cx="7" cy="8" r="1.5"/><circle cx="13" cy="8" r="1.5"/>',
    book: '<rect x="3" y="2" width="14" height="16" fill="#33CC33" stroke="#000" stroke-width="2"/><path d="M6 6 h8 M6 9 h8 M6 12 h5" stroke="#fff" stroke-width="1.5"/>',
    map: '<path d="M1 4 L7 2 L13 4 L19 2 V16 L13 18 L7 16 L1 18Z" fill="#FFEE88" stroke="#000" stroke-width="2"/><path d="M7 2 V16 M13 4 V18" stroke="#000" stroke-width="1.2"/><circle cx="10" cy="9" r="2" fill="#F00"/>',
    parents: '<circle cx="10" cy="10" r="8" fill="#33CCFF" stroke="#000" stroke-width="2"/><rect x="9" y="8" width="2" height="7" fill="#fff"/><rect x="9" y="4" width="2" height="2" fill="#fff"/>'
  };
  const icon = k => svg(ICONS[k], '0 0 20 20', 'pp-ico');
  /* Main-site header: logo + "mystery meat" icon nav (no labels; names show in the status bar). */
  function head(on, o = {}) {
    const L = [['/', 'home', 'Town Square (Main Page)'], ['/bakery', 'bakery', 'Sugarplum Cake Works'], ['/pairs', 'pairs', 'School House - Pairs'], ['/shop', 'shop', 'The Pip Shop'],
      ['/pips', 'pips', 'Meet the Pips!'], ['/guestbook', 'book', 'Sign our Guestbook!'], ['/sitemap', 'map', 'Site Map'], ['/parents', 'parents', 'Parents & Teachers']];
    const word = 'Pipsqueak'.split('').map(c => `<i>${c}</i>`).join('');
    return `<div class="pp-top">
      <div class="pp-logo" data-go="/" data-tip="Pipsqueak Plaza - Main Page">${pipSvg(FOLK[0], 'pp-logopip')}<div class="pp-logotx"><div class="pp-word">${word}<b>Plaza</b><small>.com</small></div>
        <div class="pp-tag">~*~ The Sweetest Little Town on the Web! ~*~</div></div></div>
      ${o.nonav ? `<div class="pp-topad blink">&#9660; Click on the town to explore! &#9660;</div>` : `<div class="pp-nav">${L.map(l => `<a data-go="${l[0]}" data-tip="${l[2]}" class="${on === l[1] ? 'on' : ''}">${icon(l[1])}</a>`).join('')}</div>`}
    </div>`;
  }
  /* Each building is its own little microsite with its own banner. */
  function schoolHead() {
    return `<div class="pp-shead school"><div class="pp-sleft">${pipSvg(STAFF[1], 'pp-shpip')}<div><div class="pp-swd">Pipsqueak School House</div>
        <div class="pp-ssub">Mr. Tock's Classroom &bull; Room 1 &bull; Est. 1953</div></div></div>
      <div class="pp-slinks"><a data-go="/">&laquo; Back to Main Page</a><br><a data-go="/pairs">Schoolhouse Pairs</a> | <a class="pp-soon" data-what="Homework Helper">Homework Help</a> | <a class="pp-soon" data-what="Lunch Menu">Lunch Menu</a></div></div>`;
  }
  function shopHead() {
    return `<div class="pp-shead shop"><div class="pp-sleft">${pipSvg(STAFF[2], 'pp-shpip')}<div><div class="pp-swd">The Pip Shop</div>
        <div class="pp-ssub">Fine Hats, Bows &amp; Makeovers ~ Madame Bobbin, Prop.</div></div></div>
      <div class="pp-slinks"><a data-go="/">&laquo;&laquo; Back to the Plaza</a><br><a data-go="/shop">Makeover Game</a> | <a class="pp-soon" data-what="Hat Catalog">Hat Catalog</a> | <a class="pp-soon" data-what="Pip Shop Gift Certificates">Gift Certificates</a></div></div>`;
  }
  /* period quirks: status-bar tips, "coming soon" dead ends, Loading... interstitials */
  function wire(page, ctx) {
    page.querySelectorAll('[data-tip]').forEach(e => {
      const t = e.dataset.tip, url = e.dataset.go ? 'http://www.pipsqueakplaza.com' + e.dataset.go : '';
      const on = () => ctx.setStatus(url ? `${t}  -  ${url}` : t);
      e.addEventListener('pointerenter', on); e.addEventListener('pointerdown', on);
      e.addEventListener('pointerleave', () => ctx.setStatus('Done'));
    });
    page.querySelectorAll('.pp-soon').forEach(e => e.addEventListener('click', () => { ctx.sfx.error(); ctx.alert(`${e.dataset.what || 'This section'} is coming soon! Please check back later.\n\n- The Pipsqueak Plaza Webmaster`); }));
    page.querySelectorAll('.pp-tellfriend').forEach(e => e.addEventListener('click', () => tellFriend(ctx)));
  }
  function loadingGo(ctx, host, dest, label) {
    ctx.setStatus(`Opening page http://www.pipsqueakplaza.com${dest}...`);
    const d = document.createElement('div');
    d.className = 'pp-loading';
    d.innerHTML = `<b>Now Loading:</b> ${label}<div class="pp-lbar"><i></i></div><small>Please wait...</small>`;
    host.appendChild(d);
    ctx.timeout(() => ctx.go(dest), 1100);
  }
  function tellFriend(ctx) {
    ctx.sfx.click();
    const w = ctx.window({ title: 'Send this page to a Friend!', width: 280, cls: 'site-pipsqueak pp-pop', html: `<div class="pp-popb">
      <b>Tell a friend about Pipsqueak Plaza!</b><br><small>(Ask a grown-up first!)</small>
      <label>Your first name:<input type="text" maxlength="12"></label><label>Friend's e-mail:<input type="text"></label>
      <div class="pp-popbtns"><button class="xp-btn pp-send">Send!</button><button class="xp-btn pp-x">Cancel</button></div></div>` });
    w.body.querySelector('.pp-x').onclick = () => w.close();
    w.body.querySelector('.pp-send').onclick = () => { ctx.sfx.ding(); w.body.innerHTML = '<div class="pp-popb"><b>Your e-card was sent!</b><br>&#9993; Thank you for spreading the word about Pipsqueak Plaza!<br><br><button class="xp-btn pp-x">OK</button></div>'; w.body.querySelector('.pp-x').onclick = () => w.close(); };
  }
  function foot(ctx) {
    return `<div class="pp-foot">
      <div class="pp-flinks">[ <a data-go="/">Home</a> | <a data-go="/bakery">Bakery</a> | <a data-go="/pairs">Pairs</a> | <a data-go="/shop">Pip Shop</a> | <a data-go="/pips">Meet the Pips</a> | <a data-go="/guestbook">Guestbook</a> | <a data-go="/sitemap">Site Map</a> | <a data-go="/parents">Parents</a> | <a data-go="/parents">Privacy Policy</a> ]</div>
      <div class="pp-frow"><a class="pp-tellfriend">&#9993; Send this page to a friend!</a> &nbsp;|&nbsp; <a data-go="/parents">E-mail the Webmaster</a></div>
      <div class="pp-frow">You are visitor # ${ctx.counter(48213)} &nbsp; <span class="pp-bv">Best viewed at 800x600 with SkyWave Explorer 5.0</span></div>
      <div class="pp-copy">&copy; 2003 Gumdrop Lane Interactive. All Rights Reserved. Pipsqueak Plaza&trade; and The Pips&trade; are trademarks of Gumdrop Lane Interactive.<br>
      Grown-ups: please read our <a data-go="/parents">Privacy Policy</a>. No personal info is collected. Webmaster: webmaster@pipsqueakplaza.com</div>
    </div>`;
  }
  const box = (title, body, cls = '') => `<div class="pp-box ${cls}"><div class="pp-boxt">${title}</div><div class="pp-boxb">${body}</div></div>`;

  /* =====================================================================
     HOME: the town hub
     ===================================================================== */
  function scallops(x0, x1, y, r, fill) {
    let d = `M${x0} ${y - 6} H${x1} V${y}`;
    for (let x = x1; x > x0 + 0.1; x -= r * 2) d += ` A${r} ${r} 0 0 1 ${x - r * 2} ${y}`;
    return `<path d="${d}Z" fill="${fill}" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>`;
  }
  function stripes(x, y, w, h, n, c1, c2) {
    let s = '';
    const sw = w / n;
    for (let i = 0; i < n; i++) s += `<rect x="${x + i * sw}" y="${y}" width="${sw}" height="${h}" fill="${i % 2 ? c2 : c1}"/>`;
    let d = `M${x} ${y + h}`;
    for (let i = 0; i < n; i++) d += ` a${sw / 2} ${sw / 2.4} 0 0 0 ${sw} 0`;
    return s + `<path d="${d}" fill="${c1}"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#000" stroke-width="2.5"/>`;
  }
  function townScene() {
    const cloud = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-30 10 C-42 10 -42 -6 -28 -6 C-26 -20 -6 -22 0 -12 C6 -24 28 -20 26 -4 C40 -6 42 10 30 10Z" fill="#fff" stroke="#3399CC" stroke-width="2.5"/></g>`;
    let rays = '';
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; rays += `<path d="M${(Math.cos(a - .18) * 20).toFixed(1)} ${(Math.sin(a - .18) * 20).toFixed(1)} L${(Math.cos(a) * 32).toFixed(1)} ${(Math.sin(a) * 32).toFixed(1)} L${(Math.cos(a + .18) * 20).toFixed(1)} ${(Math.sin(a + .18) * 20).toFixed(1)}Z"/>`; }
    let ticks = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ticks += `<path d="M${(226 + Math.cos(a) * 12).toFixed(1)} ${(76 + Math.sin(a) * 12).toFixed(1)} L${(226 + Math.cos(a) * 14.5).toFixed(1)} ${(76 + Math.sin(a) * 14.5).toFixed(1)}"/>`; }
    let bricks = '';
    for (let y = 104; y < 176; y += 12) bricks += `<path d="M210 ${y} h10 M232 ${y + 6} h10"/>`;
    let drops = '';
    [[-30, 0], [-16, -.4], [0, -.8], [16, -1.2], [30, -.6], [-24, -1], [24, -.2]].forEach(([dx, d], i) => { drops += `<circle class="pp-drop" style="--dx:${dx}px;animation-delay:${d}s" cx="510" cy="150" r="${i % 2 ? 2.5 : 3}" fill="#66CCFF" stroke="#0066AA" stroke-width="1"/>`; });
    let flowers = '';
    [[16, 182], [196, 184], [258, 182], [456, 184], [552, 182], [774, 184]].forEach(([x, y], i) => { const c = ['#FF3399', '#FFEE00', '#FF6600', '#33CCFF'][i % 4]; flowers += `<g transform="translate(${x} ${y})"><path d="M0 0 V8" stroke="#228822" stroke-width="2"/><circle cx="-3" cy="-1" r="3" fill="${c}" stroke="#000"/><circle cx="3" cy="-1" r="3" fill="${c}" stroke="#000"/><circle cx="0" cy="-4" r="3" fill="${c}" stroke="#000"/><circle cx="0" cy="2" r="3" fill="${c}" stroke="#000"/><circle cx="0" cy="-1" r="2" fill="#FFF"/></g>`; });
    const lamp = x => `<g><path d="M${x} 186 V136" stroke="#333" stroke-width="4"/><rect x="${x - 7}" y="124" width="14" height="14" fill="#FFF799" stroke="#000" stroke-width="2.5"/><path d="M${x - 9} 124 L${x} 116 L${x + 9} 124Z" fill="#333" stroke="#000" stroke-width="2"/><rect x="${x - 5}" y="184" width="10" height="4" fill="#333"/></g>`;
    return `<svg class="pp-town" viewBox="0 0 784 240">
      <defs><pattern id="ppCobble" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#F5D9A0"/><path d="M0 0 H24 M0 6 H24 M6 0 V6 M18 6 V12" stroke="#D4A960" stroke-width="1.5"/></pattern></defs>
      <rect width="784" height="240" fill="#8FD8FF"/><rect y="70" width="784" height="40" fill="#A8E2FF"/><rect y="110" width="784" height="40" fill="#C2ECFF"/>
      <g class="pp-sun" transform="translate(744 34)"><g class="pp-spin" fill="#FFCC00" stroke="#CC7700" stroke-width="2">${rays}</g><circle r="18" fill="#FFEE33" stroke="#CC7700" stroke-width="2.5"/>
        <circle cx="-6" cy="-3" r="2.5"/><circle cx="6" cy="-3" r="2.5"/><path d="M-7 5 Q0 11 7 5" stroke="#000" stroke-width="2" fill="none"/></g>
      <g class="pp-drift">${cloud(170, 26, .9)}${cloud(430, 18, .7)}${cloud(640, 40, .8)}</g>
      <path d="M0 132 Q110 84 250 120 Q380 150 470 108 Q600 70 784 118 V240 H0Z" fill="#66CC44" stroke="#2E7D1E" stroke-width="3"/>
      <g fill="#44AA33" stroke="#1E5E12" stroke-width="2"><circle cx="40" cy="112" r="10"/><circle cx="56" cy="108" r="12"/><circle cx="500" cy="98" r="11"/><circle cx="540" cy="92" r="9"/></g>
      <path d="M0 168 Q200 140 400 162 Q600 182 784 152 V240 H0Z" fill="#88DD55" stroke="#2E7D1E" stroke-width="3"/>
      <rect y="186" width="784" height="54" fill="url(#ppCobble)"/><path d="M0 186 H784" stroke="#9C7430" stroke-width="3"/>
      ${flowers}

      <!-- tree -->
      <g class="pp-tree" data-say="tree"><rect x="470" y="128" width="12" height="58" fill="#8B5A2B" stroke="#000" stroke-width="2.5"/>
        <circle cx="462" cy="122" r="18" fill="#33AA33" stroke="#000" stroke-width="2.5"/><circle cx="490" cy="118" r="20" fill="#33AA33" stroke="#000" stroke-width="2.5"/><circle cx="476" cy="100" r="20" fill="#44BB44" stroke="#000" stroke-width="2.5"/>
        <circle cx="468" cy="96" r="4" fill="#FF3333" stroke="#000" stroke-width="1.5"/><circle cx="492" cy="112" r="4" fill="#FF3333" stroke="#000" stroke-width="1.5"/><circle cx="458" cy="124" r="4" fill="#FF3333" stroke="#000" stroke-width="1.5"/></g>

      <!-- BAKERY -->
      <g class="pp-bld" data-dest="/bakery" data-snd="bakery">
        <rect x="30" y="100" width="150" height="86" fill="#FF9FD0" stroke="#000" stroke-width="3"/>
        <path d="M30 120 H180" stroke="#FF77BB" stroke-width="2"/>
        <path d="M24 104 L186 104 L180 86 L30 86Z" fill="#7A3E1A" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
        ${scallops(24, 186, 108, 6.75, '#FFFFFF')}
        <rect x="62" y="62" width="96" height="24" fill="#FFF2CC" stroke="#000" stroke-width="3"/>${scallops(62, 158, 70, 6, '#FF77BB')}
        <rect x="78" y="40" width="64" height="22" fill="#FFCCE6" stroke="#000" stroke-width="3"/>${scallops(78, 142, 47, 4, '#FFFFFF')}
        <rect x="94" y="24" width="32" height="16" fill="#FFF" stroke="#000" stroke-width="3"/>
        <g stroke="#000" stroke-width="1.5"><rect x="100" y="12" width="4" height="12" fill="#33CCFF"/><rect x="116" y="12" width="4" height="12" fill="#FFEE00"/></g>
        <g class="pp-flame" fill="#FF9900" stroke="#CC3300" stroke-width="1"><path d="M102 11 q-3 -4 0 -8 q3 4 0 8Z"/><path d="M118 11 q-3 -4 0 -8 q3 4 0 8Z"/></g>
        <g fill="#FFEE00" stroke="#000" stroke-width="1"><circle cx="72" cy="76" r="2"/><circle cx="96" cy="80" r="2" fill="#33CCFF"/><circle cx="128" cy="76" r="2" fill="#66DD33"/><circle cx="148" cy="80" r="2"/><circle cx="92" cy="54" r="2" fill="#FF3333"/><circle cx="126" cy="56" r="2" fill="#33CCFF"/></g>
        <rect x="58" y="112" width="94" height="18" fill="#FFEE33" stroke="#000" stroke-width="2.5"/>
        <text x="105" y="126" class="pp-signtx" text-anchor="middle">BAKERY</text>
        ${stripes(36, 134, 52, 9, 6, '#FF3333', '#FFFFFF')}
        <rect x="40" y="146" width="44" height="30" fill="#CFF3FF" stroke="#000" stroke-width="2.5"/>
        <g stroke="#000" stroke-width="1.5"><path d="M46 174 l3 -10 h10 l3 10Z M66 174 l3 -10 h10 l3 10Z" fill="#33CCFF"/><path d="M45 164 q9 -12 18 0Z M65 164 q9 -12 18 0Z" fill="#FF77BB"/></g>
        <rect x="98" y="138" width="30" height="48" fill="#B5651D" stroke="#000" stroke-width="2.5"/><circle cx="113" cy="152" r="7" fill="#CFF3FF" stroke="#000" stroke-width="2"/><circle cx="123" cy="166" r="2" fill="#FFCC00" stroke="#000"/>
        <rect x="138" y="140" width="34" height="34" fill="#CFF3FF" stroke="#000" stroke-width="2.5"/><path d="M142 170 q13 -22 26 0Z" fill="#F5C070" stroke="#000" stroke-width="1.5"/><path d="M146 164 h18 M150 158 h10" stroke="#B5651D" stroke-width="2"/>
      </g>

      <!-- CLOCK TOWER -->
      <g class="pp-clocktower">
        <rect x="206" y="52" width="40" height="134" fill="#FFCC66" stroke="#000" stroke-width="3"/>
        <g stroke="#CC9933" stroke-width="1.5">${bricks}</g>
        <path d="M200 54 L226 8 L252 54Z" fill="#3366CC" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
        <path d="M226 8 V-2" stroke="#000" stroke-width="2"/><path class="pp-flag" d="M226 -2 l12 3 l-12 3Z" fill="#FF3333" stroke="#000" stroke-width="1"/>
        <circle cx="226" cy="76" r="17" fill="#FFFFFF" stroke="#000" stroke-width="3"/><g stroke="#000" stroke-width="2">${ticks}</g>
        <path class="pp-hh" d="M226 76 V67" stroke="#000" stroke-width="3.5" stroke-linecap="round"/>
        <path class="pp-mh" d="M226 76 V62" stroke="#CC0000" stroke-width="2.5" stroke-linecap="round"/><circle cx="226" cy="76" r="2.5"/>
        <path d="M216 186 V164 A10 10 0 0 1 236 164 V186Z" fill="#8B5A2B" stroke="#000" stroke-width="2.5"/>
        <rect x="218" y="106" width="16" height="20" fill="#3366CC" stroke="#000" stroke-width="2"/>
      </g>
      ${lamp(194)}

      <!-- SCHOOL HOUSE -->
      <g class="pp-bld" data-dest="/pairs" data-snd="school">
        <rect x="272" y="98" width="164" height="88" fill="#E8392E" stroke="#000" stroke-width="3"/>
        <g stroke="#B5241B" stroke-width="1.5"><path d="M272 116 H436 M272 134 H436 M272 152 H436 M272 170 H436"/></g>
        <rect x="340" y="22" width="28" height="34" fill="#FFF" stroke="#000" stroke-width="3"/>
        <g class="pp-bell"><path d="M347 50 Q347 32 354 32 Q361 32 361 50Z" fill="#FFCC00" stroke="#000" stroke-width="2"/><circle cx="354" cy="51" r="2.5" fill="#000"/></g>
        <path d="M334 24 L354 4 L374 24Z" fill="#4B4B8F" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
        <path d="M262 102 L354 50 L446 102Z" fill="#4B4B8F" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
        <path d="M290 90 L354 54 L418 90" fill="none" stroke="#6E6EB5" stroke-width="2"/>
        <circle cx="354" cy="80" r="11" fill="#CFF3FF" stroke="#000" stroke-width="2.5"/><path d="${starPath(354, 80, 7, 3)}" fill="#FFEE00" stroke="#000" stroke-width="1.5"/>
        <rect x="300" y="104" width="108" height="18" fill="#FFF" stroke="#000" stroke-width="2.5"/>
        <text x="354" y="118" class="pp-signtx sm" text-anchor="middle">SCHOOL HOUSE</text>
        <rect x="284" y="132" width="40" height="32" fill="#CFF3FF" stroke="#000" stroke-width="2.5"/><path d="M304 132 V164 M284 148 H324" stroke="#FFF" stroke-width="3"/><path d="M284 132 h40 v32 h-40Z" fill="none" stroke="#000" stroke-width="2.5"/>
        <rect x="384" y="132" width="40" height="32" fill="#2F5D3A" stroke="#8B5A2B" stroke-width="3"/><text x="404" y="153" class="pp-chalk" text-anchor="middle">A B C</text>
        <rect x="340" y="136" width="28" height="50" fill="#FFCC33" stroke="#000" stroke-width="2.5"/><path d="M354 136 V186" stroke="#000" stroke-width="2"/><circle cx="350" cy="162" r="1.8"/><circle cx="358" cy="162" r="1.8"/>
        <path d="M444 186 V64" stroke="#666" stroke-width="3"/><circle cx="444" cy="62" r="3" fill="#FFCC00" stroke="#000"/>
        <g class="pp-flag2"><path d="M446 66 h26 l-5 8 l5 8 h-26Z" fill="#33CCFF" stroke="#000" stroke-width="2"/><path d="M${452} 74 l3 -3 3 3 -3 3Z" fill="#FFEE00"/></g>
      </g>

      <!-- FOUNTAIN -->
      <g class="pp-fountain">
        <ellipse cx="510" cy="206" rx="46" ry="12" fill="#B8B8D8" stroke="#000" stroke-width="3"/>
        <ellipse cx="510" cy="202" rx="40" ry="8" fill="#66CCFF" stroke="#0066AA" stroke-width="2"/>
        <rect x="503" y="176" width="14" height="26" fill="#CFCFE8" stroke="#000" stroke-width="2.5"/>
        <path d="M490 176 Q510 186 530 176Z" fill="#CFCFE8" stroke="#000" stroke-width="2.5"/>
        ${drops}
        <rect class="pp-jet" x="507" y="150" width="6" height="26" fill="#99DDFF" stroke="#0066AA" stroke-width="1"/>
        <circle cx="510" cy="148" r="5" fill="#CFF3FF" stroke="#0066AA" stroke-width="1"/>
      </g>
      ${lamp(548)}

      <!-- PIP SHOP -->
      <g class="pp-bld" data-dest="/shop" data-snd="shop">
        <rect x="568" y="94" width="192" height="92" fill="#33CCBB" stroke="#000" stroke-width="3"/>
                <rect x="562" y="86" width="204" height="10" fill="#FFDD33" stroke="#000" stroke-width="3"/>
        <g transform="translate(664 46)"><rect x="-26" y="-36" width="52" height="40" fill="#333" stroke="#000" stroke-width="3"/><rect x="-24.5" y="-10" width="49" height="9" fill="#FF3399"/>
          <rect x="-20" y="-32" width="7" height="20" fill="#666"/><ellipse cx="0" cy="4" rx="44" ry="8" fill="#333" stroke="#000" stroke-width="3"/></g>
        <path d="M596 60 H732 L740 72 L732 84 H596 L588 72Z" fill="#FF3399" stroke="#000" stroke-width="3" stroke-linejoin="round"/>
        <text x="664" y="78" class="pp-signtx wh" text-anchor="middle">PIP SHOP</text>
        ${stripes(574, 98, 100, 10, 8, '#FFDD33', '#FFFFFF')}
        <rect x="578" y="114" width="92" height="62" fill="#CFF3FF" stroke="#000" stroke-width="2.5"/>
        <g transform="translate(606 152) scale(.3)">${pip({ color: CREAM, eyes: 'dots', nose: 'button', mouth: 'smile', hat: 'tophat', acc: 'bowtie', blink: false })}</g>
        <path d="M624 146 H666" stroke="#8B5A2B" stroke-width="3"/><g transform="translate(634 156) scale(.26)">${HATS.party()}</g><g transform="translate(656 156) scale(.26)">${HATS.crown()}</g>
        <rect x="628" y="160" width="32" height="12" fill="#FFEE33" stroke="#000" stroke-width="1.5"/><text x="644" y="169.5" class="pp-tiny" text-anchor="middle">SALE!</text>
        <rect x="684" y="122" width="34" height="64" fill="#FF6699" stroke="#000" stroke-width="2.5"/><rect x="690" y="128" width="22" height="22" fill="#CFF3FF" stroke="#000" stroke-width="2"/><circle cx="711" cy="158" r="2.5" fill="#FFCC00" stroke="#000"/>
        <rect x="726" y="116" width="28" height="38" fill="#CFF3FF" stroke="#000" stroke-width="2.5"/>
        <g transform="translate(740 140) scale(.22)">${HATS.bow()}</g><g transform="translate(740 152) scale(.22)">${HATS.beanie().replace('class="pp-prop"', '')}</g>
      </g>

      <g class="pp-birdg"></g>
      <g class="pp-walkers"></g>
    </svg>`;
  }

  /* Flash-style intro splash, once per browser session. */
  function introPage(page, ctx, done) {
    const word = 'Pipsqueak Plaza'.split('').map((c, i) => c === ' ' ? ' ' : `<i style="animation-delay:${2.2 + i * .08}s">${c}</i>`).join('');
    page.innerHTML = `<div class="pp-intro-pg"><div class="pp-ibox">
        <div class="pp-ihills"></div>
        ${FOLK.map((f, i) => `<div class="pp-idrop" style="left:${40 + i * 94}px;animation-delay:${.2 + i * .25}s">${pipSvg(f)}</div>`).join('')}
        <div class="pp-iword">${word}</div><div class="pp-isub">~ where every Pip has a place! ~</div>
        <button class="pp-enter">CLICK HERE TO ENTER &raquo;</button></div>
      <div class="pp-iunder"><a class="pp-skip">Skip Intro &gt;&gt;</a></div>
      <div class="pp-ireq">This site requires <b>FlashPlay 6</b> or higher. <a class="pp-getfl">Get it here!</a> &nbsp;|&nbsp; <a class="pp-lowbw">Low bandwidth version</a><br>
        &copy; 2003 Gumdrop Lane Interactive &nbsp; <span class="pp-bv">Best viewed at 800x600</span></div></div>`;
    ctx.setStatus('Loading intro.swf (148 KB)...');
    ctx.timeout(() => ctx.setStatus('Done'), 2300);
    const enter = () => { try { sessionStorage.setItem('pp.intro', '1'); } catch (e) { } ctx.sfx.play('C5 E5 G5 C6 E6:2', { tempo: 420, type: 'triangle', vol: .14 }); done(); };
    page.querySelector('.pp-enter').onclick = enter;
    page.querySelector('.pp-skip').onclick = enter;
    page.querySelector('.pp-getfl').onclick = () => ctx.alert('You already have FlashPlay 6 installed! Hooray!');
    page.querySelector('.pp-lowbw').onclick = () => { try { sessionStorage.setItem('pp.intro', '1'); } catch (e) { } ctx.go('/sitemap'); };
  }
  function homePage(page, ctx) {
    let seen = false;
    try { seen = !!sessionStorage.getItem('pp.intro'); } catch (e) { seen = true; }
    if (!seen && !ctx.params.skip) { introPage(page, ctx, () => { page.innerHTML = ''; hub(page, ctx); }); return; }
    hub(page, ctx);
  }
  function hub(page, ctx) {
    const met = ctx.store.get('town.met', []);
    const potd = FOLK[new Date().getDate() % FOLK.length];
    page.innerHTML = `<div class="pp-wrap">${head('home', { nonav: true })}
      <div class="pp-scenebox"><div class="pp-scene">${townScene()}<div class="pp-hint blink">&#9733; Tap a building to go inside! Tap a Pip to say hi! &#9733;</div></div></div>
      <div class="pp-under">^ Click on a building to go inside! Click a Pip to say hello! ^ &nbsp; <small>(Can't see the town? <a data-go="/sitemap">Use our text-only Site Map</a>)</small></div>
      <marquee class="pp-marq" scrollamount="4">&#9733; NEW!!! <b>Sugarplum Cake Works</b> is OPEN &mdash; bake cakes for the whole town! &#9733; Can YOU beat <b>Advanced Pairs</b>?? &#9733; Madame Bobbin has a mystery Pip hiding behind the curtain... &#9733; You have met <b class="pp-metn">${met.length}</b> of 6 Pips! &#9733;</marquee>
      <table class="pp-cols"><tr>
        <td class="pp-cl">${box('&#9835; Town Crier', `<div class="pp-scroll">
          <p><b class="pp-new blink">NEW!</b> <b>12/01/03</b> - The Bakery has a brand new cake machine! Auntie Fig says <i>"don't touch the big red button."</i></p>
          <p><b>11/22/03</b> - Mr. Tock added <b>Race the Clock</b> mode to Schoolhouse Pairs. Watch for the <b>Clock</b> tiles!</p>
          <p><b>11/09/03</b> - Somebody keeps hiding behind the curtain at the Pip Shop. Who could it be?!</p>
          <p><b>10/31/03</b> - Happy Halloween! Pudge dressed up as a cupcake. Again.</p><p><b>10/02/03</b> - Welcome to our NEW website!!! Sign the <a data-go="/guestbook">Guestbook</a>!</p></div>`)}
          ${box('&#9829; Pip Club', `<div class="pp-club"><b>MEMBERS ONLY!</b><br>Get your own Pip, a mailbox &amp; secret games!<br><button class="pp-play pp-join" data-go="/club">Sign Up Now! It's FREE!</button></div>`)}</td>
        <td class="pp-cm">${box('&#9733; Games in Town &#9733;', `
          ${[['/bakery', 'Sugarplum Cake Works', 'Bake, frost and box cakes on the conveyor belt before the orders pile up!', FOLK[4], 'bakery'],
             ['/pairs', 'Schoolhouse Pairs', 'Flip the tiles and find the matches. Watch out for the tricky Shuffle tiles!', STAFF[1], 'school'],
             ['/shop', 'Pip Shop Makeover', 'Dress up the mannequin to guess the mystery Pip. Pull the lever to check!', STAFF[2], 'shop']]
             .map(g => `<div class="pp-gamerow" data-go="${g[0]}">${pipSvg(Object.assign({}, g[3], { blink: false }), 'pp-gthumb')}<div><a data-go="${g[0]}"><b>${g[1]}</b></a><br><span>${g[2]}</span></div><button class="pp-play" data-go="${g[0]}">PLAY&nbsp;&raquo;</button></div>`).join('')}
          <div class="pp-meet">&raquo; <a data-go="/pips">Meet all the Pips!</a> &nbsp; &raquo; <a data-go="/parents">Grown-Ups</a></div>`)}</td>
        <td class="pp-cr">${box('Pip of the Day', `<div class="pp-potd">${pipSvg(potd, 'pp-potdpip')}<b>${potd.name}</b><br><small>Likes: ${potd.likes}</small></div>`)}
          <div class="pp-badges"><span class="pp-b88 a">SKYWAVE<br><b>NOW!</b></span><span class="pp-b88 b">KID<br>SAFE &#10003;</span><span class="pp-b88 c">LINK<br>TO US!</span></div></td>
      </tr></table>
      ${foot(ctx)}</div>`;

    wire(page, ctx);
    const scene = page.querySelector('.pp-scene'), svgEl = scene.querySelector('svg'), wg = svgEl.querySelector('.pp-walkers'), birdG = svgEl.querySelector('.pp-birdg');
    const NS = 'http://www.w3.org/2000/svg';

    // clock tower shows the real time
    const hh = svgEl.querySelector('.pp-hh'), mh = svgEl.querySelector('.pp-mh');
    const setClock = () => { const d = new Date(); hh.setAttribute('transform', `rotate(${(d.getHours() % 12) * 30 + d.getMinutes() / 2} 226 76)`); mh.setAttribute('transform', `rotate(${d.getMinutes() * 6 + d.getSeconds() / 10} 226 76)`); };
    setClock(); ctx.interval(setClock, 5000);

    function bubble(x, y, who, text) {
      scene.querySelectorAll('.pp-bub').forEach(b => b.remove());
      const b = document.createElement('div');
      b.className = 'pp-bub' + (y < 90 ? ' below' : '');
      b.innerHTML = (who ? `<b>${who}:</b> ` : '') + text;
      const left = Math.max(80, Math.min(704, x));
      b.style.left = left + 'px'; b.style.top = y + 'px';
      b.style.setProperty('--ax', (x - left) + 'px');
      scene.appendChild(b);
      ctx.timeout(() => b.remove(), 2800);
    }

    // buildings
    svgEl.querySelectorAll('.pp-bld').forEach(g => {
      g.addEventListener('click', () => {
        if (g.classList.contains('press')) return;
        g.classList.add('press');
        const k = g.dataset.snd;
        if (k === 'bakery') ctx.sfx.play('C5 E5 G5 C6', { tempo: 520, type: 'triangle', vol: .18 });
        else if (k === 'school') { svgEl.querySelector('.pp-bell').classList.add('ring'); ctx.sfx.play('E6 C6 E6 C6', { tempo: 420, type: 'sine', vol: .2 }); }
        else ctx.sfx.play('G5 B5 D6 G6', { tempo: 520, type: 'square', vol: .1 });
        loadingGo(ctx, scene, g.dataset.dest, { bakery: 'Sugarplum Cake Works', school: 'The School House', shop: 'The Pip Shop' }[k]);
      });
      const tip = () => ctx.setStatus({ bakery: 'Sugarplum Cake Works - bake cakes!', school: 'The School House - play Pairs!', shop: 'The Pip Shop - Makeover game!' }[g.dataset.snd] + '  -  http://www.pipsqueakplaza.com' + g.dataset.dest);
      g.addEventListener('pointerenter', tip); g.addEventListener('pointerdown', tip); g.addEventListener('pointerleave', () => ctx.setStatus('Done'));
    });
    svgEl.querySelector('.pp-clocktower').addEventListener('click', () => {
      const d = new Date(); const h = d.getHours() % 12 || 12;
      ctx.sfx.play('G4 E4 F4 C4:2', { tempo: 200, type: 'sine', vol: .25 });
      bubble(226, 50, 'Big Clock', `BONG! It's ${h}:${String(d.getMinutes()).padStart(2, '0')}!`);
    });
    svgEl.querySelector('.pp-fountain').addEventListener('click', () => { ctx.sfx.splat(); ctx.sfx.tone(900, .15, { type: 'sine', slide: 300, vol: .1, delay: .05 }); bubble(510, 150, '', '*splish splash!* You made a wish!'); });
    svgEl.querySelector('.pp-tree').addEventListener('click', e => { e.stopPropagation(); ctx.sfx.boing(); bubble(476, 84, '', 'An apple fell on your head! Bonk!'); });
    svgEl.querySelector('.pp-sun').addEventListener('click', () => { ctx.sfx.sparkle(); bubble(744, 56, 'Mr. Sun', 'Good day, sunshine!'); });

    // bird
    const bird = document.createElementNS(NS, 'g');
    bird.setAttribute('class', 'pp-bird');
    bird.innerHTML = `<rect x="-16" y="-14" width="32" height="28" fill="transparent"/><ellipse cx="0" cy="0" rx="10" ry="7" fill="#FF6633" stroke="#000" stroke-width="2"/><circle cx="8" cy="-4" r="5.5" fill="#FF6633" stroke="#000" stroke-width="2"/>
      <path d="M13 -5 l6 2 l-6 2Z" fill="#FFCC00" stroke="#000" stroke-width="1"/><circle cx="9.5" cy="-5" r="1.4"/>
      <path class="pp-wing w1" d="M-4 -2 L-8 -14 L4 -4Z" fill="#FFAA33" stroke="#000" stroke-width="1.5"/><path class="pp-wing w2" d="M-4 2 L-8 12 L4 3Z" fill="#FFAA33" stroke="#000" stroke-width="1.5"/>`;
    birdG.appendChild(bird);
    const B = { x: -40, y: 50, t: 0, wait: 2 };
    bird.addEventListener('click', () => { ctx.sfx.play('A6 C7 A6 C7', { tempo: 900, type: 'sine', vol: .12 }); bubble(B.x, B.y + 12, 'Tweety Pie', 'Tweet tweet! Cheep!'); B.v = 260; });

    // wandering Pips
    const walkers = FOLK.map((f, i) => {
      const g = document.createElementNS(NS, 'g');
      g.setAttribute('class', 'pp-walker');
      g.innerHTML = `<g class="pp-wflip"><g class="pp-whop"><rect x="-48" y="-60" width="96" height="112" fill="transparent"/>${pip(f)}</g></g>`;
      wg.appendChild(g);
      const w = { f, g, flip: g.firstChild, hopEl: g.firstChild.firstChild, x: 40 + i * 128 + rnd(-20, 20), y: rnd(198, 216), vx: rnd(18, 32) * (Math.random() < .5 ? -1 : 1), idle: rnd(0, 2), ph: rnd(0, 6), hop: 0, s: .4 };
      g.addEventListener('click', e => {
        e.stopPropagation();
        w.hop = 0.001; w.idle = 2.5;
        voice(ctx, f);
        bubble(w.x, w.y - 34, f.name, pick(f.lines));
        const m = ctx.store.get('town.met', []);
        if (!m.includes(f.id)) {
          m.push(f.id); ctx.store.set('town.met', m);
          const mn = page.querySelector('.pp-metn'); if (mn) mn.textContent = m.length;
          if (m.length >= FOLK.length) { ctx.award('town-friends', '🍬', 'Pipsqueak Pal: met every Pip in town'); ctx.sfx.win(); ctx.confetti(40); }
        }
      });
      return w;
    });
    let sortT = 0;
    ctx.raf((dt) => {
      for (const w of walkers) {
        let yo = 0;
        if (w.hop > 0) {
          w.hop += dt;
          yo = -Math.sin(Math.min(1, w.hop / .45) * Math.PI) * 26;
          if (w.hop >= .45) w.hop = 0;
        }
        if (w.idle > 0) {
          w.idle -= dt;
          w.g.classList.remove('walk');
          if (w.idle <= 0 && Math.random() < .4) w.vx = -w.vx;
        } else {
          w.x += w.vx * dt; w.ph += dt * 12;
          if (w.hop === 0) yo = -Math.abs(Math.sin(w.ph)) * 4;
          w.g.classList.add('walk');
          if (w.x < 24) { w.x = 24; w.vx = Math.abs(w.vx); }
          if (w.x > 760) { w.x = 760; w.vx = -Math.abs(w.vx); }
          if (Math.random() < dt * .25) w.idle = rnd(1, 3.5);
          if (Math.random() < dt * .08) w.y = Math.max(196, Math.min(218, w.y + rnd(-6, 6)));
        }
        w.g.setAttribute('transform', `translate(${w.x.toFixed(1)} ${(w.y + yo).toFixed(1)}) scale(${w.vx < 0 ? -w.s : w.s} ${w.s})`);
      }
      sortT += dt;
      if (sortT > 1) { sortT = 0; walkers.slice().sort((a, b) => a.y - b.y).forEach(w => wg.appendChild(w.g)); }
      // bird
      if (B.wait > 0) { B.wait -= dt; bird.setAttribute('transform', 'translate(-60 -60)'); }
      else {
        B.t += dt; B.x += (B.v || 90) * dt; B.y = 46 + Math.sin(B.t * 2.2) * 14;
        bird.setAttribute('transform', `translate(${B.x.toFixed(1)} ${B.y.toFixed(1)})`);
        if (B.x > 830) { B.x = -40; B.t = 0; B.v = 0; B.wait = rnd(5, 10); }
      }
    });
  }

  /* =====================================================================
     SCHOOLHOUSE PAIRS: memory game
     ===================================================================== */
  const O = 'stroke="#000" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"';
  const face = (y = 0, col = '#000') => `<circle cx="-7" cy="${y}" r="2.6" fill="${col}"/><circle cx="7" cy="${y}" r="2.6" fill="${col}"/><path d="M-6 ${y + 6} Q0 ${y + 11} 6 ${y + 6}" fill="none" stroke="${col}" stroke-width="2.5" stroke-linecap="round"/>`;
  function sunArt() { let r = ''; for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, p = (rr, aa) => `${(Math.cos(aa) * rr).toFixed(1)} ${(Math.sin(aa) * rr).toFixed(1)}`; r += `<path d="M${p(24, a - .22)} L${p(42, a)} L${p(24, a + .22)}Z" fill="#FF9900" ${O} stroke-width="2.5"/>`; } return r + `<circle r="26" fill="#FFDD00" ${O}/>` + face(-3) + `<circle cx="-15" cy="6" r="4" fill="#FF8866"/><circle cx="15" cy="6" r="4" fill="#FF8866"/>`; }
  const PICS = {
    cupcake: `<path d="M-24 4 L24 4 L17 38 L-17 38Z" fill="#33CCFF" ${O}/><path d="M-11 8 L-8 35 M0 8 V35 M11 8 L8 35" stroke="#0088CC" stroke-width="3"/>
      <path d="M-29 6 C-37 -8 -22 -18 -12 -14 C-10 -31 12 -31 13 -16 C24 -20 37 -8 29 6Z" fill="#FF77BB" ${O}/>
      <path d="M-16 -4 l4 -2 M2 -14 l3 3 M14 -3 l4 1 M-4 -1 l-2 3" stroke="#FFEE00" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M3 -36 q2 -8 9 -9" fill="none" stroke="#000" stroke-width="2.5"/><circle cx="3" cy="-31" r="7" fill="#FF2233" ${O} stroke-width="3"/>`,
    strawberry: `<path d="M0 40 C-34 22 -36 -14 -18 -20 C-8 -24 8 -24 18 -20 C36 -14 34 22 0 40Z" fill="#FF2244" ${O}/>
      <g fill="#FFEE66">${[[-14, -6], [0, -10], [14, -6], [-18, 8], [-4, 4], [10, 6], [20, 12], [-8, 18], [6, 20], [0, 30]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="1.8" ry="2.6"/>`).join('')}</g>
      <path d="M0 -20 L-17 -30 L-6 -22 L-10 -38 L0 -25 L10 -38 L6 -22 L17 -30Z" fill="#33BB33" ${O} stroke-width="3"/>`,
    sun: sunArt(),
    star: `<path d="${starPath(0, 2, 40, 18)}" fill="#FFCC00" ${O}/>${face(0)}`,
    balloon: `<path d="M0 22 Q6 32 -4 38 Q-10 42 -2 46" stroke="#000" stroke-width="2.5" fill="none"/><ellipse cx="0" cy="-10" rx="25" ry="30" fill="#FF3333" ${O}/>
      <path d="M-6 24 L6 24 L0 18Z" fill="#FF3333" ${O} stroke-width="3"/><ellipse cx="-10" cy="-22" rx="5" ry="10" fill="#fff" transform="rotate(25 -10 -22)"/>`,
    icecream: `<path d="M-17 6 L17 6 L0 46Z" fill="#E8A84A" ${O}/><path d="M-10 14 L4 32 M0 10 L10 22 M10 14 L-4 32 M0 10 L-10 22" stroke="#B5762A" stroke-width="2"/>
      <circle cx="0" cy="-4" r="18" fill="#77EEBB" ${O}/><circle cx="0" cy="-26" r="15" fill="#FF88CC" ${O}/><circle cx="2" cy="-43" r="5" fill="#FF2233" ${O} stroke-width="2.5"/>`,
    snail: `<path d="M-38 34 L30 34 C40 34 40 22 36 16 L34 2 C33 -4 28 -4 27 2 L24 24 Z" fill="#88DD44" ${O}/>
      <path d="M30 2 L26 -14 M34 2 L38 -12" stroke="#000" stroke-width="2.5"/><circle cx="26" cy="-16" r="4" fill="#000"/><circle cx="38" cy="-14" r="4" fill="#000"/>
      <circle cx="-6" cy="8" r="24" fill="#FF9933" ${O}/><path d="M-6 8 m4 0 a4 4 0 1 1 -6 -4 a9 9 0 1 1 -4 14 a15 15 0 1 1 22 -16" fill="none" stroke="#000" stroke-width="3"/>`,
    mushroom: `<path d="M-12 4 L-15 38 H15 L12 4Z" fill="#FFF2D0" ${O}/><path d="M-38 6 C-38 -38 38 -38 38 6Z" fill="#FF3333" ${O}/>
      <g fill="#fff" stroke="#000" stroke-width="2"><circle cx="-18" cy="-12" r="6"/><circle cx="6" cy="-22" r="7"/><circle cx="22" cy="-6" r="5"/><circle cx="-2" cy="-4" r="4"/></g>${face(20).replace(/r="2.6"/g, 'r="2"')}`,
    flower: `<path d="M0 10 V46 M0 34 Q14 22 22 30 Q12 40 0 34" fill="#33BB33" stroke="#000" stroke-width="3"/>
      ${[0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return `<circle cx="${(Math.cos(r) * 17).toFixed(1)}" cy="${(-8 + Math.sin(r) * 17).toFixed(1)}" r="12" fill="#FF66CC" ${O} stroke-width="3"/>`; }).join('')}
      <circle cx="0" cy="-8" r="11" fill="#FFDD00" ${O} stroke-width="3"/>${face(-9).replace(/r="2.6"/g, 'r="1.8"')}`,
    fish: `<path d="M18 0 L42 -18 L38 0 L42 18Z" fill="#FF6600" ${O}/><ellipse cx="-4" cy="0" rx="28" ry="20" fill="#FF9922" ${O}/>
      <path d="M-4 -18 Q4 -30 14 -16" fill="#FF6600" ${O} stroke-width="3"/><path d="M4 -8 Q10 0 4 8" fill="none" stroke="#000" stroke-width="2.5"/>
      <circle cx="-18" cy="-5" r="6" fill="#fff" stroke="#000" stroke-width="2.5"/><circle cx="-19" cy="-5" r="3"/><path d="M-30 8 q4 3 8 0" stroke="#000" stroke-width="2.5" fill="none"/>
      <circle cx="-38" cy="-24" r="4" fill="#CCF4FF" stroke="#3399CC" stroke-width="2"/><circle cx="-30" cy="-36" r="3" fill="#CCF4FF" stroke="#3399CC" stroke-width="2"/>`,
    apple: `<path d="M0 -18 C-12 -28 -36 -24 -34 4 C-32 30 -14 40 0 34 C14 40 32 30 34 4 C36 -24 12 -28 0 -18Z" fill="#77DD22" ${O}/>
      <path d="M0 -18 Q-2 -30 4 -38" stroke="#7A4A1A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M4 -30 Q18 -42 26 -30 Q14 -22 4 -30Z" fill="#228822" ${O} stroke-width="2.5"/>
      <ellipse cx="-18" cy="-6" rx="5" ry="9" fill="#CCFF99"/>`,
    bee: `<ellipse cx="-8" cy="-22" rx="11" ry="15" fill="#E8FAFF" ${O} stroke-width="3" transform="rotate(-20 -8 -22)"/><ellipse cx="12" cy="-22" rx="11" ry="15" fill="#E8FAFF" ${O} stroke-width="3" transform="rotate(20 12 -22)"/>
      <path d="M28 6 L42 8 L28 14Z" fill="#000"/><ellipse cx="2" cy="8" rx="30" ry="20" fill="#FFCC00" ${O}/>
      <path d="M0 -11 Q-5 8 0 27 M14 -9 Q10 8 14 25" stroke="#000" stroke-width="7" fill="none"/>
      <circle cx="-16" cy="2" r="3"/><path d="M-22 12 q4 4 8 0" stroke="#000" stroke-width="2.5" fill="none"/><path d="M-20 -10 Q-26 -24 -32 -26 M-14 -12 Q-16 -26 -12 -32" stroke="#000" stroke-width="2.5" fill="none"/>`,
    moon: `<path d="M12 -34 A36 36 0 1 0 12 34 A40 40 0 0 1 12 -34Z" fill="#FFEE66" ${O}/><path d="M-22 -6 q5 4 10 0" stroke="#000" stroke-width="2.5" fill="none"/><path d="M-20 10 q5 5 10 0" stroke="#000" stroke-width="2.5" fill="none"/>
      <path d="${starPath(28, -20, 10, 4.5)}" fill="#FFCC00" ${O} stroke-width="2.5"/><path d="${starPath(30, 20, 6, 2.6)}" fill="#FFCC00" ${O} stroke-width="2"/>`,
    kite: `<path d="M0 28 Q-10 36 0 42 Q10 48 2 56" stroke="#000" stroke-width="2.5" fill="none"/>
      <path d="M0 -42 L28 -8 L0 -8Z" fill="#FF3366" ${O} stroke-width="3"/><path d="M0 -42 L-28 -8 L0 -8Z" fill="#33CCFF" ${O} stroke-width="3"/>
      <path d="M0 28 L28 -8 L0 -8Z" fill="#FFDD00" ${O} stroke-width="3"/><path d="M0 28 L-28 -8 L0 -8Z" fill="#66DD33" ${O} stroke-width="3"/>
      <path d="M-6 38 l-7 -4 v8Z M6 38 l7 -4 v8Z" fill="#FF3366" stroke="#000" stroke-width="2"/>`,
    duck: `<path d="M-30 12 C-34 40 30 42 36 16 C38 6 30 4 22 10 C12 16 -10 8 -30 12Z" fill="#FFDD00" ${O}/><circle cx="-10" cy="-12" r="17" fill="#FFDD00" ${O}/>
      <path d="M-26 -12 L-42 -8 L-26 -3Z" fill="#FF8800" ${O} stroke-width="3"/><circle cx="-14" cy="-16" r="3"/><path d="M0 20 Q12 30 22 18" fill="none" stroke="#CC9900" stroke-width="3"/>
      <path d="M-44 36 H44" stroke="#3399FF" stroke-width="4"/>`,
    cherry: `<path d="M-14 16 Q-8 -18 10 -36 M14 12 Q14 -14 10 -36" stroke="#7A4A1A" stroke-width="4" fill="none"/><path d="M10 -36 Q26 -44 32 -30 Q20 -26 10 -36Z" fill="#33BB33" ${O} stroke-width="2.5"/>
      <circle cx="-14" cy="22" r="15" fill="#DD1133" ${O}/><circle cx="16" cy="18" r="15" fill="#DD1133" ${O}/><circle cx="-19" cy="17" r="4" fill="#fff"/><circle cx="11" cy="13" r="4" fill="#fff"/>`,
    rainbow: ['#FF3333', '#FF9900', '#FFEE00', '#33CC33', '#3399FF'].map((c, i) => `<path d="M${-40 + i * 7} 16 A${40 - i * 7} ${40 - i * 7} 0 0 1 ${40 - i * 7} 16" fill="none" stroke="${c}" stroke-width="7.5"/>`).join('') +
      `<g fill="#fff" stroke="#000" stroke-width="2.5"><circle cx="-40" cy="20" r="11"/><circle cx="-28" cy="24" r="9"/><circle cx="40" cy="20" r="11"/><circle cx="28" cy="24" r="9"/></g>`,
    pip: `<g transform="translate(0 6) scale(.78)">${pip({ color: '#22CCBB', eyes: 'dots', nose: 'button', mouth: 'smile', blink: false })}</g>`
  };
  const SPECIAL = {
    peek: { label: 'PEEK!', art: `<path d="${starPath(0, -6, 44, 30, 12)}" fill="#FFEE33" stroke="#FF9900" stroke-width="2"/><ellipse cx="0" cy="-6" rx="30" ry="18" fill="#fff" ${O}/><circle cx="0" cy="-6" r="12" fill="#3399FF" stroke="#000" stroke-width="2.5"/><circle cx="0" cy="-6" r="5.5"/><circle cx="4" cy="-10" r="3" fill="#fff"/>
      <path d="M-24 -18 l-6 -8 M-10 -23 l-3 -9 M10 -23 l3 -9 M24 -18 l6 -8" stroke="#000" stroke-width="3" stroke-linecap="round"/>` },
    clock: { label: '+TIME', art: `<path d="M-20 22 l-8 12 M20 22 l8 12" stroke="#000" stroke-width="5" stroke-linecap="round"/><circle cx="-20" cy="-28" r="10" fill="#FFCC00" ${O} stroke-width="3"/><circle cx="20" cy="-28" r="10" fill="#FFCC00" ${O} stroke-width="3"/>
      <circle cx="0" cy="-2" r="28" fill="#FF3333" ${O}/><circle cx="0" cy="-2" r="21" fill="#fff" stroke="#000" stroke-width="2.5"/><path d="M0 -2 V-16 M0 -2 H11" stroke="#000" stroke-width="3.5" stroke-linecap="round"/>` },
    shuffle: { label: 'MIX-UP', art: `<path d="M-26 -4 A26 26 0 0 1 20 -20" fill="none" stroke="#FF3399" stroke-width="9" stroke-linecap="round"/><path d="M12 -32 L30 -18 L10 -10Z" fill="#FF3399" ${O} stroke-width="2.5"/>
      <path d="M26 4 A26 26 0 0 1 -20 20" fill="none" stroke="#33AAFF" stroke-width="9" stroke-linecap="round"/><path d="M-12 32 L-30 18 L-10 10Z" fill="#33AAFF" ${O} stroke-width="2.5"/>${face(-4)}` }
  };
  const tileArt = k => SPECIAL[k] ? svg(SPECIAL[k].art + `<text x="0" y="44" class="pp-tlabel" text-anchor="middle">${SPECIAL[k].label}</text>`, '-50 -50 100 100') : svg(PICS[k], '-50 -50 100 100');
  const PAIR_LV = [
    { name: 'Beginner', cols: 4, rows: 3, time: 60 },
    { name: 'Intermediate', cols: 6, rows: 4, time: 120 },
    { name: 'Advanced', cols: 9, rows: 4, time: 180 }
  ];
  const pairBest = (ctx, lv, timed) => ctx.store.get(`pairs.best.${lv}${timed ? 't' : ''}`, null);

  function overlay(stage, html, cls = '') {
    let p = stage.querySelector('.pp-ov');
    if (!p) { p = document.createElement('div'); stage.appendChild(p); }
    p.className = 'pp-ov ' + cls;
    p.innerHTML = `<div class="pp-ovbox">${html}</div>`;
    return p;
  }
  const starsHtml = n => `<div class="pp-stars">${[0, 1, 2].map(i => `<span class="${i < n ? 'on' : ''}" style="animation-delay:${.2 + i * .25}s">&#9733;</span>`).join('')}</div>`;
  const jingle = ctx => ctx.sfx.play('C5 E5 G5 C6:2 G5 C6:3', { tempo: 380, type: 'square', vol: .12 });

  function pairsGame(stage, ctx) {
    stage.classList.add('pp-stage', 'pp-pairs');
    let timed = ctx.store.get('pairs.timed', false);
    let st = null;

    function menu() {
      st = null;
      stage.innerHTML = `<div class="pp-room">
        <div class="pp-board"><div class="pp-btitle">Schoolhouse Pairs</div><div class="pp-bsub">Flip two tiles. Find the twins!</div>
          <div class="pp-lvls">${PAIR_LV.map((L, i) => { const b = pairBest(ctx, i, timed); return `<button class="pp-btn pp-lvbtn c${i}" data-lv="${i}">${L.name}<small>${L.cols * L.rows} tiles &middot; Best: ${b ? b + ' moves' : '--'}</small></button>`; }).join('')}</div>
          <button class="pp-btn pp-timer ${timed ? 'on' : ''}">&#9200; Race the Clock: <b>${timed ? 'ON' : 'OFF'}</b></button></div>
        <div class="pp-guide"><b>Special Tiles!</b>
          <div>${tileArt('peek')}<span><b>Peek</b> - see all the tiles for a moment</span></div>
          <div>${tileArt('shuffle')}<span><b>Mix-Up</b> - uh oh! scrambles the tiles (Intermediate +)</span></div>
          <div>${tileArt('clock')}<span><b>+Time</b> - adds 20 seconds (Race the Clock only)</span></div></div>
        <div class="pp-teacher">${pipSvg(STAFF[1])}<div class="pp-say">Good morning, class! Pick a level!</div></div>
        <div class="pp-copy2">&copy;2003 Gumdrop Lane Interactive</div></div>`;
      stage.querySelectorAll('.pp-lvbtn').forEach(b => b.onclick = () => { ctx.sfx.click(); start(+b.dataset.lv); });
      stage.querySelector('.pp-timer').onclick = () => { timed = !timed; ctx.store.set('pairs.timed', timed); ctx.sfx.tone(timed ? 880 : 440, .08, { type: 'square', vol: .1 }); menu(); };
      stage.querySelector('.pp-teacher').onclick = () => { voice(ctx, { pitch: 260 }); stage.querySelector('.pp-say').textContent = pick(['Remember where you saw each picture!', 'No peeking... unless it\'s a Peek tile!', 'Ahem! Indoor voices, please.', 'Fewer moves = more stars!']); };
    }

    function start(lv) {
      const L = PAIR_LV[lv], n = L.cols * L.rows / 2;
      const specials = ['peek']; if (lv >= 1) specials.push('shuffle'); if (timed) specials.push('clock');
      const pics = shuffle(Object.keys(PICS)).slice(0, n - specials.length);
      const keys = shuffle([...pics, ...specials].flatMap(k => [k, k]));
      const gap = 6, GW = 620, GH = 344;
      const tw = Math.min((GW - (L.cols - 1) * gap) / L.cols, 108), th = Math.min((GH - (L.rows - 1) * gap) / L.rows, tw * 1.3);
      const ox = (640 - (L.cols * tw + (L.cols - 1) * gap)) / 2, oy = 48 + (GH - (L.rows * th + (L.rows - 1) * gap)) / 2;
      const slots = keys.map((_, i) => ({ x: ox + (i % L.cols) * (tw + gap), y: oy + Math.floor(i / L.cols) * (th + gap) }));
      stage.innerHTML = `<div class="pp-room play"><div class="pp-hud">
          <span class="pp-hudt">${L.name}</span><span>Moves: <b class="h-mv">0</b></span><span>Pairs: <b class="h-pr">0</b>/${n}</span>
          ${timed ? `<span class="pp-clockh">&#9200; <b class="h-tm">${fmtT(L.time)}</b></span>` : ''}<span class="pp-hbest">Best: ${pairBest(ctx, lv, timed) || '--'}</span>
          <button class="pp-btn sm h-menu">Menu</button></div><div class="pp-grid"></div></div>`;
      const grid = stage.querySelector('.pp-grid');
      st = { lv, L, n, moves: 0, found: 0, open: [], lock: false, time: L.time, running: true, pend: null, tiles: [] };
      const s = st;
      keys.forEach((k, i) => {
        const el = document.createElement('div');
        el.className = 'pp-tile' + (SPECIAL[k] ? ' sp' : '') + (tw < 70 ? ' small' : '');
        Object.assign(el.style, { left: slots[i].x + 'px', top: slots[i].y + 'px', width: tw + 'px', height: th + 'px' });
        el.innerHTML = `<div class="pp-card"><div class="pp-face pp-back"><span>&#9733;</span></div><div class="pp-face pp-front">${tileArt(k)}</div></div>`;
        const t = { k, el, slot: i, up: false, gone: false };
        el.addEventListener('pointerdown', e => { e.preventDefault(); tap(t); });
        grid.appendChild(el);
        s.tiles.push(t);
      });
      s.slots = slots;
      stage.querySelector('.h-menu').onclick = () => { ctx.sfx.click(); menu(); };
      ctx.sfx.whoosh();
    }
    const setUp = (t, up) => { t.up = up; t.el.classList.toggle('up', up); };
    const hud = () => { stage.querySelector('.h-mv').textContent = st.moves; stage.querySelector('.h-pr').textContent = st.found; };
    function floatText(t, txt, cls = '') {
      const f = document.createElement('div');
      f.className = 'pp-float ' + cls; f.textContent = txt;
      f.style.left = (st.slots[t.slot].x + parseFloat(t.el.style.width) / 2) + 'px'; f.style.top = st.slots[t.slot].y + 'px';
      stage.appendChild(f); setTimeout(() => f.remove(), 1200);
    }
    function tap(t) {
      const s = st;
      if (!s || !s.running || s.lock || t.up || t.gone) return;
      if (s.open.length === 2) { clearTimeout(s.pend); s.open.forEach(o => setUp(o, false)); s.open = []; }
      setUp(t, true); s.open.push(t);
      ctx.sfx.tone(700, .05, { type: 'square', slide: 1100, vol: .07 });
      if (s.open.length < 2) return;
      s.moves++; hud();
      const [a, b] = s.open;
      if (a.k === b.k) {
        s.open = []; s.lock = true;
        ctx.timeout(() => {
          if (st !== s) return;
          ctx.sfx.play('C6 E6 G6', { tempo: 900, type: 'triangle', vol: .16 });
          [a, b].forEach(x => { x.gone = true; x.el.classList.add('gone'); });
          s.found++; hud(); s.lock = false;
          floatText(b, SPECIAL[a.k] ? SPECIAL[a.k].label : pick(['Match!', 'Yay!', 'Super!', 'Twins!']));
          if (a.k === 'peek') peek(s);
          if (a.k === 'clock') { s.time += 20; ctx.sfx.coin(); floatText(a, '+20 sec!', 'big'); }
          if (a.k === 'shuffle') mixUp(s);
          if (s.found === s.n) win(s);
        }, 380);
      } else {
        s.pend = setTimeout(() => { if (st !== s) return; ctx.sfx.tone(220, .12, { type: 'triangle', slide: 160, vol: .12 }); s.open.forEach(o => setUp(o, false)); s.open = []; }, 950);
      }
    }
    ctx.cleanup(() => { if (st) clearTimeout(st.pend); });
    function peek(s) {
      s.lock = true; ctx.sfx.sparkle();
      const hidden = s.tiles.filter(t => !t.gone && !t.up);
      hidden.forEach(t => setUp(t, true));
      stage.querySelector('.pp-room').classList.add('peeking');
      ctx.timeout(() => { if (st !== s) return; hidden.forEach(t => { if (!t.gone) setUp(t, false); }); s.lock = false; stage.querySelector('.pp-room').classList.remove('peeking'); }, 1700);
    }
    function mixUp(s) {
      const movers = s.tiles.filter(t => !t.gone && !t.up);
      if (movers.length < 2) return;
      ctx.sfx.whoosh(); ctx.sfx.boing();
      const sl = shuffle(movers.map(t => t.slot));
      s.lock = true;
      movers.forEach((t, i) => { t.slot = sl[i]; t.el.classList.add('moving'); t.el.style.left = s.slots[t.slot].x + 'px'; t.el.style.top = s.slots[t.slot].y + 'px'; });
      ctx.timeout(() => { movers.forEach(t => t.el.classList.remove('moving')); if (st === s) s.lock = false; }, 700);
    }
    function win(s) {
      s.running = false;
      const ratio = s.moves / s.n, stars = ratio <= 1.5 ? 3 : ratio <= 2.2 ? 2 : 1;
      const key = `pairs.best.${s.lv}${timed ? 't' : ''}`, best = ctx.store.get(key, null), rec = !best || s.moves < best;
      if (rec) ctx.store.set(key, s.moves);
      ctx.award('pairs-win', '🃏', 'Schoolhouse Smarty: cleared a Pairs board');
      if (s.lv === 2) ctx.award('pairs-adv', '🎓', 'Memory Master: cleared Advanced Pairs');
      if (timed) ctx.award('pairs-clock', '⏰', 'Beat the Clock: won Pairs in Race the Clock mode');
      ctx.timeout(() => {
        jingle(ctx); ctx.confetti(60);
        overlay(stage, `<div class="pp-ovt">Gold Star!</div>${starsHtml(stars)}
          <p>You found all <b>${s.n}</b> pairs in <b>${s.moves}</b> moves${timed ? ` with <b>${fmtT(s.time)}</b> to spare` : ''}!</p>
          ${rec ? '<p class="pp-rec blink">NEW BEST SCORE!</p>' : `<p>Your best: ${best} moves</p>`}
          <div class="pp-ovbtns"><button class="pp-btn ag">Play Again</button><button class="pp-btn gr mn">Menu</button></div>
          <div class="pp-ovpip">${pipSvg(STAFF[1])}</div>`);
        stage.querySelector('.ag').onclick = () => { ctx.sfx.click(); start(s.lv); };
        stage.querySelector('.mn').onclick = () => { ctx.sfx.click(); menu(); };
      }, 500);
    }
    function timeUp(s) {
      s.running = false; s.lock = true; clearTimeout(s.pend);
      ctx.sfx.lose();
      s.tiles.forEach(t => { if (!t.gone) setUp(t, true); });
      ctx.timeout(() => {
        overlay(stage, `<div class="pp-ovt red">Time's Up!</div><p>You found <b>${s.found}</b> of <b>${s.n}</b> pairs.<br>Match the <b>+Time</b> clocks to get more seconds!</p>
          <div class="pp-ovbtns"><button class="pp-btn ag">Try Again</button><button class="pp-btn gr mn">Menu</button></div>`);
        stage.querySelector('.ag').onclick = () => { ctx.sfx.click(); start(s.lv); };
        stage.querySelector('.mn').onclick = () => { ctx.sfx.click(); menu(); };
      }, 1200);
    }
    let lastTick = 0;
    ctx.raf(dt => {
      const s = st;
      if (!s || !s.running || !timed) return;
      if (!s.lock) s.time -= dt;
      const el = stage.querySelector('.h-tm');
      if (el) { el.textContent = fmtT(s.time); el.parentNode.classList.toggle('low', s.time < 10); }
      const sec = Math.ceil(s.time);
      if (s.time < 6 && sec !== lastTick) { lastTick = sec; ctx.sfx.tone(1200, .03, { type: 'square', vol: .06 }); }
      if (s.time <= 0) timeUp(s);
    });
    menu();
  }

  /* =====================================================================
     PIP SHOP MAKEOVER: Mastermind-style dress-up deduction
     ===================================================================== */
  const COLORS = [['#FF66B2', 'Bubblegum'], ['#33AAFF', 'Blueberry'], ['#77DD22', 'Lime'], ['#FF9922', 'Orange'], ['#FFD700', 'Lemon']];
  const CATS = {
    color: { label: 'COLOR', opts: COLORS.map(c => c[0]), vb: '-50 -48 100 100' },
    hat: { label: 'HATS', opts: ['party', 'tophat', 'bow', 'crown', 'beanie'], vb: '-40 -96 80 80' },
    eyes: { label: 'EYES', opts: ['dots', 'googly', 'happy', 'stars', 'specs'], vb: '-30 -40 60 52' },
    nose: { label: 'NOSE', opts: ['button', 'snout', 'heart', 'clown', 'carrot'], vb: '-21 -20 42 40' },
    mouth: { label: 'MOUTH', opts: ['smile', 'ooh', 'teeth', 'tongue', 'stache'], vb: '-24 -4 48 40' },
    acc: { label: 'EXTRAS', opts: ['bowtie', 'scarf', 'flower', 'beads', 'badge'], vb: '-44 -4 88 64' }
  };
  const SHOP_LV = [
    { name: 'Beginner', cats: ['eyes', 'nose', 'mouth'], n: 3, stars: [4, 7] },
    { name: 'Intermediate', cats: ['hat', 'eyes', 'nose', 'mouth'], n: 4, stars: [6, 10] },
    { name: 'Advanced', cats: ['color', 'hat', 'eyes', 'nose', 'mouth'], n: 5, stars: [8, 13] },
    { name: 'Super Sleuth', cats: ['color', 'hat', 'eyes', 'nose', 'mouth', 'acc'], n: 5, stars: [10, 16] }
  ];
  const MYSTERY = ['Wiggles', 'Bunbun', 'Puddin', 'Fizzy', 'Lolly', 'Toffee', 'Sprinkles', 'Jellybean', 'Nugget', 'Muffin', 'Twinkle', 'Gumbo', 'Pickles', 'Noodle'];
  function selToPip(sel, opts = {}) {
    const o = Object.assign({ color: CREAM, blank: true }, opts);
    for (const c in sel) if (sel[c] != null) o[c] = CATS[c].opts[sel[c]];
    return o;
  }

  function shopGame(stage, ctx) {
    stage.classList.add('pp-stage', 'pp-shop');
    let g = null;
    function menu() {
      g = null;
      stage.innerHTML = `<div class="pp-shoproom">
        <div class="pp-shoptitle">Pip Shop<br><span>MAKEOVER</span></div>
        <div class="pp-howto"><b>A mystery Pip is hiding behind the curtain!</b><br>Dress up the mannequin to look just like it, then pull the lever.
          The light bulbs tell you <u>HOW MANY</u> things are right... but not <u>WHICH</u> ones! Can you figure it out?</div>
        <div class="pp-lvls shop">${SHOP_LV.map((L, i) => { const b = ctx.store.get('shop.best.' + i, null); return `<button class="pp-btn pp-lvbtn c${i}" data-lv="${i}">${L.name}<small>${L.cats.length} things &middot; ${L.n} choices &middot; Best: ${b ? b + ' tries' : '--'}</small></button>`; }).join('')}</div>
        <div class="pp-bobbin">${pipSvg(STAFF[2])}<div class="pp-say">Bonjour, darling! Pick a level!</div></div>
        <div class="pp-copy2">&copy;2003 Gumdrop Lane Interactive</div></div>`;
      stage.querySelectorAll('.pp-lvbtn').forEach(b => b.onclick = () => { ctx.sfx.click(); start(+b.dataset.lv); });
      stage.querySelector('.pp-bobbin').onclick = () => { voice(ctx, { pitch: 560 }); stage.querySelector('.pp-say').textContent = pick(['Change ONE thing at a time, darling. Very sneaky!', 'Tap an old guess to put it back on the mannequin!', 'Ooh la la, what a hat!', 'The bulbs never lie, sweetie.']); };
    }
    function start(lv) {
      const L = SHOP_LV[lv];
      const target = {}; L.cats.forEach(c => target[c] = ri(0, L.n - 1));
      g = { lv, L, target, sel: {}, guesses: [], done: false, name: pick(MYSTERY) };
      const rowH = Math.min(78, Math.floor(344 / L.cats.length)), bs = Math.min(54, rowH - 19);
      stage.innerHTML = `<div class="pp-shoproom play">
        <div class="pp-sbar"><span class="pp-sbt">Pip Shop Makeover</span><span>${L.name}</span><span>Tries: <b class="s-tries">0</b></span><button class="pp-btn sm s-menu">Menu</button></div>
        <div class="pp-booth"><div class="pp-target"></div><div class="pp-curt l"></div><div class="pp-curt r"></div><div class="pp-val"></div><div class="pp-qm">?</div></div>
        <div class="pp-hist"><div class="pp-histt">Your Tries <small>(tap to wear)</small></div><div class="pp-hlist"><div class="pp-hempty">No tries yet!</div></div></div>
        <div class="pp-manq"><div class="pp-mpip"></div><div class="pp-ped"></div></div>
        <div class="pp-bulbs">${L.cats.map(() => '<i></i>').join('')}</div>
        <div class="pp-result">Dress me up, then pull the lever!</div>
        <button class="pp-lever"><span class="pp-lhandle"></span>IS THIS IT?</button>
        <div class="pp-shelves">${L.cats.map(c => `<div class="pp-shelf" style="height:${rowH}px"><div class="pp-shl">${CATS[c].label}</div><div class="pp-opts">
          ${CATS[c].opts.slice(0, L.n).map((v, i) => `<button class="pp-opt" data-c="${c}" data-i="${i}" style="width:${bs}px;height:${bs}px">${svg(pip(c === 'color' ? { color: v, blink: false } : { color: CREAM, [c]: v, blink: false, blank: false }), CATS[c].vb)}</button>`).join('')}
          </div></div>`).join('')}</div>
        </div>`;
      stage.querySelectorAll('.pp-opt').forEach(b => b.addEventListener('pointerdown', e => {
        e.preventDefault(); if (g.done) return;
        const c = b.dataset.c, i = +b.dataset.i;
        g.sel[c] = g.sel[c] === i ? null : i;
        ctx.sfx.tone(500 + i * 90, .06, { type: 'triangle', vol: .14 });
        dress(true);
      }));
      stage.querySelector('.pp-lever').onclick = guess;
      stage.querySelector('.s-menu').onclick = () => { ctx.sfx.click(); menu(); };
      stage.querySelector('.pp-booth').onclick = () => { if (!g.done) { ctx.sfx.tone(800, .1, { type: 'sine', slide: 1200, vol: .1 }); const v = stage.querySelector('.pp-val'); v.textContent = pick(['Hee hee!', 'No peeking!', 'Guess who?', '*giggle*', 'I\'m shy!']); v.classList.remove('pop'); void v.offsetWidth; v.classList.add('pop'); } };
      dress(false);
    }
    function dress(bounce) {
      const m = stage.querySelector('.pp-mpip');
      m.innerHTML = pipSvg(selToPip(g.sel));
      if (bounce) { m.classList.remove('boing'); void m.offsetWidth; m.classList.add('boing'); }
      stage.querySelectorAll('.pp-opt').forEach(b => b.classList.toggle('on', g.sel[b.dataset.c] === +b.dataset.i));
      const ready = g.L.cats.every(c => g.sel[c] != null);
      stage.querySelector('.pp-lever').classList.toggle('ready', ready);
    }
    function guess() {
      if (!g || g.done || g.busy) return;
      const L = g.L, missing = L.cats.filter(c => g.sel[c] == null);
      const res = stage.querySelector('.pp-result');
      if (missing.length) { ctx.sfx.error(); res.innerHTML = `Pick some <b>${missing.map(c => CATS[c].label).join(' + ')}</b> first!`; return; }
      const key = L.cats.map(c => g.sel[c]).join(',');
      if (g.guesses.some(x => x.key === key)) { ctx.sfx.error(); res.innerHTML = 'You already tried that one! Change something!'; return; }
      const score = L.cats.filter(c => g.sel[c] === g.target[c]).length;
      g.guesses.push({ key, sel: Object.assign({}, g.sel), score });
      stage.querySelector('.s-tries').textContent = g.guesses.length;
      const lever = stage.querySelector('.pp-lever');
      lever.classList.add('pull'); g.busy = true;
      ctx.sfx.tone(160, .25, { type: 'sawtooth', slide: 90, vol: .08 });
      const bulbs = [...stage.querySelectorAll('.pp-bulbs i')];
      bulbs.forEach(b => b.className = '');
      res.innerHTML = 'Checking...';
      bulbs.forEach((b, i) => ctx.timeout(() => {
        b.className = i < score ? 'on' : 'off';
        if (i < score) ctx.sfx.tone(660 * Math.pow(1.122, i), .12, { type: 'square', vol: .1 }); else ctx.sfx.tone(140, .06, { type: 'triangle', vol: .08 });
      }, 350 + i * 220));
      ctx.timeout(() => {
        lever.classList.remove('pull'); g.busy = false;
        history();
        if (score === L.cats.length) solved();
        else res.innerHTML = `<b class="pp-n">${score}</b> right out of ${L.cats.length}!`;
      }, 400 + L.cats.length * 220);
    }
    function history() {
      const list = stage.querySelector('.pp-hlist');
      list.innerHTML = g.guesses.slice(-5).reverse().map((x, j) => {
        const idx = g.guesses.length - j;
        return `<button class="pp-hrow" data-i="${idx - 1}"><span class="pp-hn">#${idx}</span>${pipSvg(selToPip(x.sel, { blink: false }), 'pp-hpip', '-56 -92 112 140')}
          <span class="pp-hb">${g.L.cats.map((_, i) => `<i class="${i < x.score ? 'on' : ''}"></i>`).join('')}</span><b>${x.score}</b></button>`;
      }).join('');
      list.querySelectorAll('.pp-hrow').forEach(r => r.onclick = () => { if (g.done) return; ctx.sfx.pop(); g.sel = Object.assign({}, g.guesses[+r.dataset.i].sel); dress(true); });
    }
    function solved() {
      g.done = true;
      const L = g.L, n = g.guesses.length, lv = g.lv;
      const stars = n <= L.stars[0] ? 3 : n <= L.stars[1] ? 2 : 1;
      const best = ctx.store.get('shop.best.' + lv, null), rec = !best || n < best;
      if (rec) ctx.store.set('shop.best.' + lv, n);
      ctx.award('shop-win', '🎩', 'Pip Stylist: solved a Pip Shop Makeover');
      if (lv >= 2) ctx.award('shop-adv', '🔍', 'Super Sleuth: solved an Advanced Makeover');
      if (lv >= 1 && stars === 3) ctx.award('shop-sharp', '💡', 'Sharp Eye: 3 stars on Intermediate or harder');
      const booth = stage.querySelector('.pp-booth');
      booth.querySelector('.pp-target').innerHTML = pipSvg(selToPip(g.target, { blank: false }));
      booth.classList.add('open');
      stage.querySelector('.pp-result').innerHTML = `<b class="pp-n">YOU GOT IT!</b>`;
      ctx.sfx.whoosh();
      ctx.timeout(() => { jingle(ctx); ctx.confetti(70); voice(ctx, { pitch: 640 }); }, 500);
      ctx.timeout(() => {
        overlay(stage, `<div class="pp-ovt">Ta-da!</div><p>It was <b>${g.name}</b> all along!</p>${starsHtml(stars)}
          <p>You solved it in <b>${n}</b> ${n === 1 ? 'try' : 'tries'}!</p>${rec ? '<p class="pp-rec blink">NEW BEST SCORE!</p>' : `<p>Your best: ${best} tries</p>`}
          <div class="pp-ovbtns"><button class="pp-btn ag">Play Again</button>${lv < 3 ? '<button class="pp-btn or nx">Harder!</button>' : ''}<button class="pp-btn gr mn">Menu</button></div>
          <div class="pp-ovpip">${pipSvg(selToPip(g.target, { blank: false }))}</div>`, 'low');
        stage.querySelector('.ag').onclick = () => { ctx.sfx.click(); start(lv); };
        const nx = stage.querySelector('.nx'); if (nx) nx.onclick = () => { ctx.sfx.click(); start(lv + 1); };
        stage.querySelector('.mn').onclick = () => { ctx.sfx.click(); menu(); };
      }, 2600);
    }
    menu();
  }

  /* =====================================================================
     GAME PAGES (site frame + Flash embed + sidebar)
     ===================================================================== */
  function gamePage(page, ctx, o) {
    page.innerHTML = `<div class="pp-wrap ${o.on}">${o.head}
      <table class="pp-gtab"><tr><td class="pp-gmain"><div class="pp-gtitle">${o.title}</div><div class="pp-flash"></div></td>
      <td class="pp-gside">${o.side}</td></tr></table>${o.foot}</div>`;
    wire(page, ctx);
    ctx.flash(page.querySelector('.pp-flash'), { width: 640, height: 400, title: o.title, bg: o.bg, color: '#000', playLabel: 'Click to Play!' }).then(stage => o.game(stage, ctx));
  }
  function pairsPage(page, ctx) {
    const bests = PAIR_LV.map((L, i) => `<tr><td>${L.name}</td><td>${pairBest(ctx, i, false) || '--'}</td><td>${pairBest(ctx, i, true) || '--'}</td></tr>`).join('');
    gamePage(page, ctx, { on: 'pairs', head: schoolHead(), foot: `<div class="pp-sfoot">[ <a data-go="/">Main Page</a> | <a data-go="/pairs">Pairs</a> | <a data-go="/sitemap">Site Map</a> | <a data-go="/parents">Teachers</a> ]<br>School House pages &copy;2003 Gumdrop Lane Interactive</div>`, title: 'Schoolhouse Pairs', bg: '#FFCC33', game: pairsGame,
      side: box('How to Play', `Tap a tile to flip it. Find two that match! Use as few moves as you can.<br><br><b>Peek</b> tiles show you everything for a second. <b>Mix-Up</b> tiles scramble the board!`) +
        box('Best Scores', `<table class="pp-btab"><tr><th></th><th>Moves</th><th>&#9200;</th></tr>${bests}</table>`) +
        `<div class="pp-sidepip">${pipSvg(STAFF[1])}<small>Mr. Tock says: <i>"Practice makes perfect!"</i></small></div>` });
  }
  function shopPage(page, ctx) {
    const bests = SHOP_LV.map((L, i) => `<tr><td>${L.name}</td><td>${ctx.store.get('shop.best.' + i, null) || '--'}</td></tr>`).join('');
    gamePage(page, ctx, { on: 'shop', head: shopHead(), foot: `<div class="pp-sfoot">~ <a data-go="/">Return to Pipsqueak Plaza</a> ~ <a data-go="/sitemap">Site Map</a> ~ <a class="pp-tellfriend">Tell a Friend</a> ~<br>The Pip Shop &bull; 12 Gumdrop Lane &bull; Open 9 to 5, closed Sundays</div>`, title: 'Pip Shop Makeover', bg: '#33CCBB', game: shopGame,
      side: box('How to Play', `Tap the shelves to dress the mannequin. Pull the <b>lever</b>. Each lit bulb = one thing that matches the mystery Pip!<br><br><b>Tip:</b> change one thing at a time!`) +
        box('Fewest Tries', `<table class="pp-btab">${bests}</table>`) +
        `<div class="pp-sidepip">${pipSvg(STAFF[2])}<small>Madame Bobbin: <i>"Ooh la la!"</i></small></div>` });
  }

  /* =====================================================================
     MEET THE PIPS + PARENTS
     ===================================================================== */
  const FUNFACT = { dot: 'Dot can do 41 cartwheels in a row!', mungo: 'Mungo once ate a whole pie. With his FACE.', bixby: 'Bixby has read every book in the School House. Twice.',
    tilly: 'Tilly has a pet ladybug named Mrs. Spots.', pudge: 'Pudge knows 300 knock-knock jokes.', nibs: 'Nibs made his crown out of a cereal box.',
    fig: 'Auntie Fig has baked over 10,000 cakes!', tock: 'Mr. Tock has never been late. Not once. Ever.', bobbin: 'Madame Bobbin owns 212 hats.' };
  function bioWindow(ctx, p) {
    voice(ctx, { pitch: p.pitch || 420 });
    const w = ctx.window({ title: `${p.name} - Pip Profile`, width: 300, cls: 'site-pipsqueak pp-pop', html: `<div class="pp-bio">
      <table><tr><td class="pp-biopic">${pipSvg(p)}</td><td><div class="pp-bioname">${p.name}</div>
        ${p.job ? `<b>Job:</b> ${p.job}<br>` : `<b>Age:</b> ${p.age} &frac12;<br>`}<b>Likes:</b> ${p.likes}<br><b>Fave game:</b> ${p.game}</td></tr></table>
      <div class="pp-fact"><b>FUN FACT:</b> ${FUNFACT[p.id]}</div>
      <div class="pp-popbtns"><button class="xp-btn pp-pr">&#128424; Print</button><button class="xp-btn pp-x">Close Window</button></div></div>` });
    w.body.querySelector('.pp-x').onclick = () => { ctx.sfx.click(); w.close(); };
    w.body.querySelector('.pp-pr').onclick = () => { ctx.sfx.click(); ctx.alert('Printing "' + p.name + ' - Pip Profile" on HP DeskJet 840C...'); };
  }
  function pipsPage(page, ctx) {
    const all = FOLK.concat(STAFF);
    const cell = (p, i) => `<td class="pp-card2 ${p.job ? 'staff' : ''}" data-i="${i}">${pipSvg(p, 'pp-cpip')}<div class="pp-cname">${p.name}</div></td>`;
    page.innerHTML = `<div class="pp-wrap">${head('pips')}
      <div class="pp-pagett">&#9733; Meet the Pips! &#9733;</div>
      <p class="pp-intro">The Pips are little gumdrop folks who live in Pipsqueak Plaza. They come in every flavor!<br>
        <b>Click on a Pip to learn more!</b> <small>(opens in a new window)</small> <span class="pp-new blink">NEW!</span> Find them all walking around <a data-go="/">town</a>.</p>
      <table class="pp-cards"><tr>${FOLK.map(cell).join('')}</tr></table>
      <div class="pp-subt">~ The Grown-Up Pips ~</div>
      <table class="pp-cards staffrow"><tr>${STAFF.map((p, i) => cell(p, i + FOLK.length)).join('')}<td class="pp-fanart" colspan="3"><div class="pp-ct">Pip Fan Art Wall</div>
        Draw your favorite Pip and mail it to us! The best ones go up on the wall!<br><span class="under-construction">UNDER CONSTRUCTION</span></td></tr></table>
      <div class="pp-backlink"><a data-go="/">&laquo; Back to Main Page</a></div>
      ${foot(ctx)}</div>`;
    wire(page, ctx);
    page.querySelectorAll('.pp-card2').forEach(c => {
      const p = all[+c.dataset.i];
      c.addEventListener('pointerenter', () => ctx.setStatus(`Click to read about ${p.name}! (opens in a new window)`));
      c.addEventListener('click', () => {
        const s = c.querySelector('.pp-cpip'); s.classList.remove('hop'); void s.getBoundingClientRect(); s.classList.add('hop');
        bioWindow(ctx, p);
      });
    });
  }
  function sitemapPage(page, ctx) {
    page.innerHTML = `<div class="pp-wrap">${head('map')}
      <table class="pp-gtab"><tr><td class="pp-ptext">
        <div class="pp-pagett sm">Site Map</div>
        <p>Lost? Here is <b>everything</b> on Pipsqueak Plaza! (This is also our low-bandwidth, text-only version.)</p>
        <ul class="pp-map">
          <li><a data-go="/">Town Square (Main Page)</a>
            <ul><li><a data-go="/?skip=0">Flash Intro</a></li><li>Town Crier News</li><li>Pip of the Day</li></ul></li>
          <li><a data-go="/bakery">Sugarplum Cake Works</a> (the Bakery)<ul><li><a data-go="/bakery">Cake Works Game</a></li></ul></li>
          <li><a data-go="/pairs">The School House</a><ul><li><a data-go="/pairs">Schoolhouse Pairs</a> - Beginner / Intermediate / Advanced</li><li><a class="pp-soon" data-what="Homework Help">Homework Help</a> <i>(coming soon)</i></li><li><a class="pp-soon" data-what="Lunch Menu">Lunch Menu</a> <i>(coming soon)</i></li></ul></li>
          <li><a data-go="/shop">The Pip Shop</a><ul><li><a data-go="/shop">Pip Shop Makeover</a> - 4 levels</li><li><a class="pp-soon" data-what="Hat Catalog">Hat Catalog</a> <i>(coming soon)</i></li></ul></li>
          <li><a data-go="/pips">Meet the Pips!</a><ul>${FOLK.concat(STAFF).map(p => `<li>${p.name}</li>`).join('')}</ul></li>
          <li><a data-go="/club">Pip Club</a> <i>(members only)</i></li>
          <li><a data-go="/guestbook">Guestbook</a></li>
          <li><a data-go="/parents">Parents &amp; Teachers</a><ul><li><a data-go="/parents">Privacy Policy</a></li><li><a data-go="/parents">Downloads &amp; Printables</a></li></ul></li>
        </ul>
      </td></tr></table>${foot(ctx)}</div>`;
    wire(page, ctx);
    const intro = page.querySelector('[data-go="/?skip=0"]');
    intro.removeAttribute('data-go');
    intro.onclick = () => { try { sessionStorage.removeItem('pp.intro'); } catch (e) { } ctx.go('/'); };
  }
  const GB = [['Kayla', 9, 'i LOVE the pip shop!!!! i got it in 3 trys on beginer', '11/30/03'], ['Tyler', 8, 'pairs advanced is HARD. mungo is the best pip', '11/28/03'],
    ['Brianna &lt;3', 7, 'hi everyone!!!!!!!!! dot is soooo cute', '11/27/03'], ['Mom of 2', 34, 'My kids love this site. Thank you for no pop-up ads!', '11/20/03'],
    ['xXsk8rXx', 10, 'can u make a skateboard game plz', '11/19/03'], ['Emma', 6, 'i made a cake with 4 layrs', '11/15/03'], ['Zack', 9, 'FIRST!!! wait no', '10/03/03']];
  function guestbookPage(page, ctx) {
    const mine = ctx.store.get('gb', []);
    const entry = e => `<div class="pp-gbe"><b>${e[0]}</b> (age ${e[1]}) wrote on ${e[3]}:<br>${e[2]}</div>`;
    page.innerHTML = `<div class="pp-wrap">${head('book')}
      <table class="pp-gtab"><tr><td class="pp-ptext">
        <div class="pp-pagett sm">&#9998; Sign our Guestbook! &#9998;</div>
        <div class="pp-gbscroll">${mine.map(entry).join('')}${GB.map(entry).join('')}</div>
      </td><td class="pp-gside">${box('Sign It!', `<div class="pp-gbform"><label>First name only:<input class="g-n" type="text" maxlength="12"></label>
        <label>Age:<input class="g-a" type="text" maxlength="2" size="2"></label><label>Message:<textarea class="g-m" rows="3" maxlength="80"></textarea></label>
        <button class="xp-btn g-s">Submit</button><small>No last names or addresses please!</small></div>`)}</td></tr></table>${foot(ctx)}</div>`;
    wire(page, ctx);
    page.querySelector('.g-s').onclick = () => {
      const n = page.querySelector('.g-n').value.trim(), m = page.querySelector('.g-m').value.trim(), a = page.querySelector('.g-a').value.trim();
      if (!n || !m) { ctx.sfx.error(); ctx.alert('Please fill in your name and a message!'); return; }
      const esc = t => t.replace(/[<>&"]/g, c => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' }[c]));
      const d = new Date(), ds = `${d.getMonth() + 1}/${d.getDate()}/03`;
      mine.unshift([esc(n), esc(a || '?'), esc(m), ds]); ctx.store.set('gb', mine.slice(0, 20));
      ctx.sfx.ding(); ctx.alert('Thank you for signing our Guestbook!').then(() => ctx.go('/guestbook'));
    };
  }
  function clubPage(page, ctx) {
    page.innerHTML = `<div class="pp-clubpg"><div class="pp-clubbox">
      <div class="pp-clubt">&#9829; PIP CLUB &#9829;</div><div class="pp-clubs">MEMBERS ONLY AREA</div>
      <table><tr><td>Pip Name:</td><td><input type="text"></td></tr><tr><td>Password:</td><td><input type="password"></td></tr></table>
      <button class="xp-btn c-in">Log In</button> <button class="xp-btn c-up">Sign Up Now! It's FREE!</button>
      <p><small>Forgot your password? Ask a grown-up to e-mail us.</small></p>
      <a data-go="/">&laquo; Back to Main Page</a></div></div>`;
    page.querySelector('.c-in').onclick = () => { ctx.sfx.error(); ctx.alert('Sorry! That Pip Name was not found. Please try again.'); };
    page.querySelector('.c-up').onclick = () => { ctx.sfx.click(); ctx.alert('Pip Club sign-ups are full right now! Please check back soon.\n\n(Pip Club is COMING SOON!)'); };
  }
  function parentsPage(page, ctx) {
    page.innerHTML = `<div class="pp-wrap">${head('parents')}
      <table class="pp-gtab"><tr><td class="pp-ptext">
        <div class="pp-pagett sm">Parents' Corner</div>
        <p><b>Welcome, grown-ups!</b> Pipsqueak Plaza is a free online play place for children ages 4 to 9. Our games build memory, logic and fine-motor skills while kids have fun with the Pips.</p>
        <table class="pp-skills"><tr><th>Game</th><th>Skills</th><th>Ages</th></tr>
          <tr><td><a data-go="/bakery">Sugarplum Cake Works</a></td><td>Sequencing, following directions, visual matching</td><td>5+</td></tr>
          <tr><td><a data-go="/pairs">Schoolhouse Pairs</a></td><td>Short-term memory, concentration</td><td>4+</td></tr>
          <tr><td><a data-go="/shop">Pip Shop Makeover</a></td><td>Logical deduction, process of elimination</td><td>6+</td></tr></table>
        <p><b>Privacy Policy:</b> Pipsqueak Plaza does not collect names, e-mail addresses or any personal information from children. High scores and stickers are saved only on your own computer. We do not show pop-up ads. Ever. Pinky promise.</p>
        <p><b>System Requirements:</b> Windows 98/ME/2000/XP or Mac OS 9+, 64MB RAM, FlashPlay 6 plug-in, speakers recommended.</p>
        <p><b>Contact:</b> Questions? Write to <a>parents@pipsqueakplaza.com</a>. We read every letter!</p>
      </td><td class="pp-gside">
        ${box('Link to Us!', `Copy this button to your homepage:<br><span class="pp-b88 c big">PIPSQUEAK<br>PLAZA</span><br><small>&lt;a href="http://www.pipsqueakplaza.com"&gt;</small>`)}
        ${box('Free Downloads', `&raquo; <a>Pip Screensaver</a> (1.2 MB)<br>&raquo; <a>Desktop Wallpaper</a><br>&raquo; <a class="pp-color">Printable Coloring Page</a> <small>(new window)</small>`)}
      </td></tr></table>${foot(ctx)}</div>`;
    wire(page, ctx);
    page.querySelectorAll('.pp-ptext a:not([data-go]), .pp-gside a:not(.pp-color)').forEach(a => a.onclick = () => ctx.alert('Sorry! This feature is coming soon. Please check back later!'));
    page.querySelector('.pp-color').onclick = () => {
      ctx.sfx.click();
      const line = pip(Object.assign({}, FOLK[pick([0, 1, 4, 5])], { blink: false })).replace(/fill="#[0-9A-Fa-f]{6}"/g, 'fill="#fff"');
      const w = ctx.window({ title: 'coloring_page.html', width: 260, cls: 'site-pipsqueak pp-pop', html: `<div class="pp-colorpg"><b>Color the Pip!</b>${svg(line, PIPVB)}
        <small>www.pipsqueakplaza.com</small><div class="pp-popbtns"><button class="xp-btn pp-pr">Print</button><button class="xp-btn pp-x">Close</button></div></div>` });
      w.body.querySelector('.pp-x').onclick = () => w.close();
      w.body.querySelector('.pp-pr').onclick = () => ctx.alert('Printing coloring_page.html... Grab your crayons!');
    };
  }

  Web.registerSite({
    id: 'pipsqueak', domain: 'pipsqueakplaza.com', title: 'Pipsqueak Plaza - Fun & Games for Little Ones!', favicon: '🍰',
    bookmark: { label: 'Pipsqueak Plaza', order: 9 }, stickerCount: 11, // 7 here + 4 from cakes.js
    blurb: 'Bake cakes, match pairs and dress up Pips in the cutest town on the Web!',
    keywords: 'cake,bakery,memory,pairs,match,dress up,puzzle,pip,kids,games',
    pages: {
      '/': homePage,
      '/bakery': (page, ctx) => (window.PipCakes ? window.PipCakes(page, ctx) : (page.innerHTML = '<p>The Bakery is closed today!</p>')),
      '/pairs': pairsPage,
      '/shop': shopPage,
      '/pips': pipsPage,
      '/parents': parentsPage,
      '/sitemap': sitemapPage,
      '/guestbook': guestbookPage,
      '/club': clubPage
    }
  });
})();
