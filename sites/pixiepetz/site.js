/* PixiePetz.net — adopt a magical pet in the world of Glimmerglen! (virtual-pet site homage) */
(function () {
  /* ================= DATA ================= */
  const SPECIES = {
    fluffkin: { n: 'Fluffkin', d: 'A puffball of pure fluff with teeny wings. Loves naps and Cloud Pancakes.' },
    zapper: { n: 'Zapper', d: 'Crackles with static when excited. Please do NOT rub on carpet.' },
    mossbit: { n: 'Mossbit', d: 'A gentle forest critter with a mossy shell. Sprouts a new leaf every spring.' },
    glowfin: { n: 'Glowfin', d: 'Swims through the air like it\'s water. Its antenna glows when happy!' },
    emberling: { n: 'Emberling', d: 'A teeny dragon with a toasty tail. Makes perfect marshmallows.' },
    starmew: { n: 'Starmew', d: 'A cosmic kitty who fell off a shooting star. Purrs in sparkles.' }
  };
  const SP_KEYS = Object.keys(SPECIES);
  const COLORS = {
    blue: { n: 'Sky Blue', m: '#62bbff', d: '#2a6fc0', l: '#c4e8ff' },
    pink: { n: 'Bubblegum', m: '#ff90c9', d: '#cc4688', l: '#ffd6ec' },
    yellow: { n: 'Lemon', m: '#ffd94e', d: '#c98f0c', l: '#fff3b8' },
    green: { n: 'Mint', m: '#72e2a2', d: '#2a9a5d', l: '#cdf8de' },
    purple: { n: 'Grape', m: '#b382ff', d: '#6a3cc0', l: '#e4d3ff' },
    ember: { n: 'Ember', m: '#ff8048', d: '#c23f0d', l: '#ffcdb0' },
    shadow: { n: 'Midnight', m: '#545a8c', d: '#25274c', l: '#9aa0d6' }
  };
  const COL_KEYS = Object.keys(COLORS);

  const FOODS = [
    { id: 'apple', e: '🍎', n: 'Glimmer Apple', p: 15, f: 10, h: 0, d: 'Crunchy and just a little bit sparkly.' },
    { id: 'candy', e: '🍬', n: 'Bubble Pop Candy', p: 20, f: 5, h: 10, d: 'Pops in your mouth! Pets go wild.' },
    { id: 'muffin', e: '🧁', n: 'Berry Muffin', p: 30, f: 20, h: 2, d: 'Fresh from Chef Pierre\'s oven.' },
    { id: 'egg', e: '🍳', n: 'Sunny Omelette', p: 45, f: 25, h: 0, d: 'Wait... whose egg is this?' },
    { id: 'pancake', e: '🥞', n: 'Cloud Pancakes', p: 60, f: 35, h: 3, d: 'A Fluffkin favorite. Extra syrup!' },
    { id: 'pizza', e: '🍕', n: 'Pixie Pizza', p: 80, f: 45, h: 5, d: 'Topped with glitter-cheese.' },
    { id: 'soup', e: '🍲', n: 'Moonbeam Soup', p: 100, f: 60, h: 0, d: 'Glows faintly in the dark.' },
    { id: 'sundae', e: '🍨', n: 'Starfruit Sundae', p: 150, f: 50, h: 20, d: 'The fanciest dessert in Glimmerglen.' }
  ];
  const TOYS = [
    { id: 'ball', e: '🎾', n: 'Bouncy Ball', p: 50, h: 12, a: 'bounce', d: 'Boing boing boing!' },
    { id: 'duck', e: '🦆', n: 'Squeaky Duck', p: 80, h: 15, a: 'wiggle', d: 'SQUEAK. Your parents will love it.' },
    { id: 'yoyo', e: '🪀', n: 'Yo-Yo', p: 110, h: 18, a: 'bounce', d: 'Walk the Fluffkin!' },
    { id: 'puzzle', e: '🧩', n: 'Puzzle Cube', p: 140, h: 20, a: 'wiggle', d: 'Makes pets 10% smarter. Probably.' },
    { id: 'drum', e: '🥁', n: 'Tiny Drum', p: 180, h: 24, a: 'dance', d: 'Ba-dum-TSS!' },
    { id: 'kite', e: '🪁', n: 'Rainbow Kite', p: 250, h: 28, a: 'spin', d: 'Catches the Glimmerglen breeze.' },
    { id: 'teddy', e: '🧸', n: 'Snuggle Bear', p: 320, h: 32, a: 'hug', d: 'For cuddles during thunderstorms.' },
    { id: 'wand', e: '🪄', n: 'Magic Wand', p: 500, h: 45, a: 'spin', d: 'Makes everything sparkle. EVERYTHING.' }
  ];
  const ITEMS = {}; FOODS.forEach(i => ITEMS[i.id] = Object.assign({ kind: 'food' }, i)); TOYS.forEach(i => ITEMS[i.id] = Object.assign({ kind: 'toy' }, i));

  const PET_NAMES = ['Sparkles', 'Mr. Wiggles', 'Puddin', 'Zippy', 'Bubbles', 'Captain Fuzz', 'Noodle', 'Twinkie', 'Biscuit', 'Glimmer', 'Pickles', 'Sir Fluffington', 'Mochi', 'Kiwi', 'Waffles', 'Jellybean'];

  const NEIGHBORS = [
    { u: 'xX_DrAgOnLoRd_Xx', n: 'DESTROYER', sp: 'emberling', c: 'shadow', age: 488, q: 'my emberling is the STRONGEST. dont even try.' },
    { u: 'glitterpony4ever', n: 'Princess Sparkle', sp: 'starmew', c: 'pink', age: 302, q: 'shes wearing her invisible tiara today!!! <3 <3' },
    { u: 'MossbitMama', n: 'Sprout', sp: 'mossbit', c: 'green', age: 731, q: 'Please remember to water your Mossbits, everyone.' },
    { u: 'sk8erkid_2002', n: 'Kickflip', sp: 'zapper', c: 'yellow', age: 155, q: 'zapper + skateboard = 4000 volts of RAD' },
    { u: 'cheezwhiz11', n: 'Cheddar', sp: 'fluffkin', c: 'yellow', age: 64, q: 'i named him cheddar bc he is orange-ish. close enough' },
    { u: 'lilmissbubblez', n: 'Bloop', sp: 'glowfin', c: 'blue', age: 412, q: 'bloop bloop!! (that means hi in glowfin)' },
    { u: 'ninja_pancake', n: 'Shadowstep', sp: 'starmew', c: 'shadow', age: 220, q: 'you did not see my pet. it was never here.' },
    { u: 'HomeworkIsLame', n: 'Procrastinator', sp: 'mossbit', c: 'purple', age: 19, q: 'i will feed him later. probably.' },
    { u: 'Zapper_Fan_No1', n: 'Volt', sp: 'zapper', c: 'blue', age: 590, q: 'ZAPPERS RULE everything else drools (no offense)' },
    { u: 'princess_kayleigh', n: 'Cupcake', sp: 'fluffkin', c: 'pink', age: 341, q: 'she won 3rd place in the pet show!!!!' },
    { u: 'BigTimeTommy88', n: 'Toasty', sp: 'emberling', c: 'ember', age: 97, q: 'he set my homework on fire. good boy.' },
    { u: 'aquagurl_95', n: 'Marina', sp: 'glowfin', c: 'purple', age: 266, q: 'glowfins are the prettiest pets in all of glimmerglen fact' }
  ];

  const THREADS = [
    { t: 'OMG my Glowfin turned INVISIBLE?!?', posts: [['cheezwhiz11', 'i logged in and my glowfin is GONE. i can only see her eyes. HELP'], ['ninja_pancake', 'its prob the midnight color lol'], ['MossbitMama', 'Try turning up the brightness on your monitor, sweetie.'], ['cheezwhiz11', 'omg it worked. she was there the whole time :)']] },
    { t: 'PLZ GIVE ME PIXIE POINTS I AM POOR', posts: [['HomeworkIsLame', 'i spent all mine on a magic wand. my pet is starving. plz send 5000 PP'], ['Zapper_Fan_No1', 'play berry bonanza like the rest of us'], ['glitterpony4ever', 'u can spin the wheel of wishes every day!! :D'], ['HomeworkIsLame', 'i got Aww Shucks. this is the worst day of my life']] },
    { t: 'best berry bonanza strategy??', posts: [['sk8erkid_2002', 'i just stay in the middle and pray'], ['BigTimeTommy88', 'GOLDEN BERRIES are worth 5. ignore everything else lol'], ['lilmissbubblez', 'whatever u do DONT catch the rotten ones. they smell through the screen']] },
    { t: 'Is the Lucky Mushroom rigged???', posts: [['xX_DrAgOnLoRd_Xx', '9 days in a row it just SNEEZED ON ME'], ['MossbitMama', 'The Lucky Mushroom has feelings too. Try saying please.'], ['xX_DrAgOnLoRd_Xx', '...i said please and got 300 PP. what']] },
    { t: 'Rate my pet name: Sir Fluffington III', posts: [['princess_kayleigh', 'what happened to the first two'], ['aquagurl_95', '10/10 very royal'], ['ninja_pancake', 'we dont talk about Sir Fluffington II']] },
    { t: 'my mom says i have to get off the computer in 5 min', posts: [['lilmissbubblez', 'NOOOO i was about to beat my fluffkin flap score'], ['sk8erkid_2002', 'same. my sister needs the phone line'], ['lilmissbubblez', 'brb dinner']] },
    { t: 'RUMOR: there is a RAINBOW Fluffkin???', posts: [['glitterpony4ever', 'my cousins friend saw one on the wheel of wishes!!'], ['Zapper_Fan_No1', 'fake. i spun 400 times'], ['MossbitMama', 'You can only spin once a day, dear.'], ['Zapper_Fan_No1', 'i have 400 accounts']] }
  ];
  const REPLIES = ['lol same', 'OMG that happened to me 2!!', '^^ this', 'can i have PP?? jk lol', 'my pet says hi!! :)', 'FIRST!!1! ...wait', 'cool story bro', 'this thread is so random XD'];

  const NEWS = [
    ['Dec 2, 2002', '🪽', 'NEW GAME: Fluffkin Flap!', 'Flap through the Thornstalk Forest and earn Pixie Points! How far can YOUR Fluffkin fly? Rumor has it the forest goes on forever...'],
    ['Nov 25, 2002', '🎡', 'The Wheel of Wishes is spinning!', 'Visit the Wheel of Wishes once a day for free Pixie Points, snacks and toys. Jackpot is 1,000 PP!'],
    ['Nov 18, 2002', '🧸', 'Toy Shop restocked', 'Zed the Zapper has restocked Magic Wands. Please stop asking him if they are real. (They are.)'],
    ['Nov 11, 2002', '🍓', 'Beware the Rotten Berries', 'Berry Bonanza season is here. Our scientists remind you: rotten berries are NOT a snack.'],
    ['Nov 4, 2002', '🔧', 'Server maintenance Tuesday', 'The Pixies will be oiling the hamster wheels that power our servers. Pets will not get hungry during this time. Probably.'],
    ['Oct 31, 2002', '🎃', 'Spooky Pet Show winners', 'Congrats to Cupcake the Bubblegum Fluffkin for 3rd place! 1st place was a Midnight Starmew nobody could see.']
  ];

  const HUNGER_RATE = 18, HAPPY_RATE = 22; // points lost per hour

  /* ================= HELPERS ================= */
  let C = null, PAGE = null;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const clamp = (v, a = 0, b = 100) => Math.max(a, Math.min(b, v));
  const rnd = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const fmt = n => Math.floor(n).toLocaleString('en-US');
  const today = () => new Date().toDateString();
  const $ = (s, r) => (r || PAGE).querySelector(s);
  const $$ = (s, r) => Array.from((r || PAGE).querySelectorAll(s));

  const user = () => C.store.get('user', null);
  const pts = () => C.store.get('pp', 0);
  const inv = () => C.store.get('inv', {});
  const setInv = v => C.store.set('inv', v);
  const daily = () => C.store.get('daily', {});

  function decay(p) {
    const now = Date.now(), h = Math.max(0, (now - (p.t || now)) / 3600000);
    p.hunger = clamp(p.hunger - h * HUNGER_RATE); p.happy = clamp(p.happy - h * HAPPY_RATE); p.t = now;
    return p;
  }
  function pets() { const a = C.store.get('pets', []); a.forEach(decay); return a; }
  function savePets(a) { C.store.set('pets', a); }
  function activeIdx() { const a = C.store.get('pets', []); const i = C.store.get('active', 0); return a.length ? Math.min(i, a.length - 1) : -1; }
  function activePet() { const a = pets(); const i = activeIdx(); return i >= 0 ? a[i] : null; }
  function updatePet(fn) { const a = pets(); const i = activeIdx(); if (i < 0) return null; fn(a[i]); savePets(a); return a[i]; }
  function moodOf(p) { return p.hunger < 35 ? 'hungry' : p.happy < 35 ? 'bored' : 'happy'; }
  function hungerLabel(v) { return v >= 85 ? 'Stuffed' : v >= 60 ? 'Full' : v >= 35 ? 'Peckish' : v >= 15 ? 'Hungry' : 'STARVING!'; }
  function happyLabel(v) { return v >= 85 ? 'Ecstatic' : v >= 60 ? 'Happy' : v >= 35 ? 'Content' : v >= 15 ? 'Bored' : 'Miserable'; }
  function diary(p, s) { p.diary = [{ t: Date.now(), s }].concat(p.diary || []).slice(0, 8); }
  function ageDays(p) { return Math.floor((Date.now() - p.born) / 86400000); }

  function addPP(n) {
    if (!user()) return;
    const v = C.store.set('pp', Math.max(0, pts() + n));
    if (PAGE) { const e = PAGE.querySelector('.pp-pts'); if (e) { e.textContent = fmt(v); const w = e.parentNode; w.classList.remove('bump'); void w.offsetWidth; w.classList.add('bump'); } }
    if (v >= 5000) C.award('rich', '💰', 'PixiePetz: 5,000 Pixie Points!');
    return v;
  }
  function addItem(id, n = 1) { const v = inv(); v[id] = (v[id] || 0) + n; if (v[id] <= 0) delete v[id]; setInv(v); }

  /* ================= PET ART (inline SVG) ================= */
  const INK = '#2b1b3a';
  function face(cx, cy, gap, mood, noCheeks) {
    let eyes = '', mouth = '', extra = '';
    const E = s => cx + s * gap;
    if (mood === 'joy' || mood === 'eat') {
      eyes = [-1, 1].map(s => `<path d="M${E(s) - 5} ${cy + 1} Q${E(s)} ${cy - 6} ${E(s) + 5} ${cy + 1}" fill="none" stroke="${INK}" stroke-width="2.8" stroke-linecap="round"/>`).join('');
      mouth = mood === 'eat' ? `<ellipse cx="${cx}" cy="${cy + 11}" rx="7" ry="6" fill="#7a2140" stroke="${INK}" stroke-width="2" class="pp-chew"/>` :
        `<path d="M${cx - 7} ${cy + 7} Q${cx} ${cy + 19} ${cx + 7} ${cy + 7} Z" fill="#d83a68" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    } else if (mood === 'bored') {
      eyes = `<g class="pp-eyes">` + [-1, 1].map(s => `<path d="M${E(s) - 5} ${cy} Q${E(s)} ${cy + 6} ${E(s) + 5} ${cy} Z" fill="${INK}"/><path d="M${E(s) - 6} ${cy} H${E(s) + 6}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`).join('') + `</g>`;
      mouth = `<path d="M${cx - 6} ${cy + 12} Q${cx - 3} ${cy + 9} ${cx} ${cy + 12} T${cx + 6} ${cy + 12}" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round"/>`;
      noCheeks = true;
    } else if (mood === 'hungry') {
      eyes = `<g class="pp-eyes">` + [-1, 1].map(s => `<ellipse cx="${E(s)}" cy="${cy}" rx="4.8" ry="6" fill="${INK}"/><circle cx="${E(s) + 1.5}" cy="${cy - 2.2}" r="1.9" fill="#fff"/>`).join('') + `</g>` +
        [-1, 1].map(s => `<path d="M${E(s) - s * 4} ${cy - 13} L${E(s) + s * 6} ${cy - 9}" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>`).join('');
      mouth = `<ellipse cx="${cx}" cy="${cy + 12}" rx="4" ry="4.8" fill="#7a2140" stroke="${INK}" stroke-width="1.8"/>`;
      extra = `<path d="M${E(1) + 3} ${cy + 5} q2 5 0 7 q-2 -2 0 -7z" fill="#7fd0ff" stroke="none"/>`;
    } else {
      eyes = `<g class="pp-eyes">` + [-1, 1].map(s => `<ellipse cx="${E(s)}" cy="${cy}" rx="4.5" ry="5.8" fill="${INK}"/><circle cx="${E(s) + 1.5}" cy="${cy - 2.2}" r="1.8" fill="#fff"/>`).join('') + `</g>`;
      mouth = `<path d="M${cx - 6} ${cy + 8} Q${cx} ${cy + 15} ${cx + 6} ${cy + 8}" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`;
    }
    const cheeks = noCheeks ? '' : [-1, 1].map(s => `<ellipse cx="${cx + s * (gap + 8)}" cy="${cy + 7}" rx="5" ry="3" fill="#ff5f9e" opacity=".45" stroke="none"/>`).join('');
    return `<g class="pp-face">${cheeks}${eyes}${mouth}${extra}</g>`;
  }
  function fluffPath(cx, cy, r, n, b) {
    let d = '';
    for (let i = 0; i < n; i++) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2, am = (a0 + a1) / 2;
      const p = a => [(cx + r * Math.cos(a)).toFixed(1), (cy + r * Math.sin(a)).toFixed(1)];
      if (!i) d += `M${p(a0).join(' ')}`;
      d += ` Q${(cx + (r + b) * Math.cos(am)).toFixed(1)} ${(cy + (r + b) * Math.sin(am)).toFixed(1)} ${p(a1).join(' ')}`;
    }
    return d + 'Z';
  }
  function starPts(cx, cy, R, r) {
    const pt = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; pt.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); } return pt.join(' ');
  }
  const BODY = {
    fluffkin(c, m) {
      return `<g class="pp-wingL"><path d="M36 62 Q8 40 10 68 Q20 78 36 70Z" fill="#fff"/></g><g class="pp-wingR"><path d="M84 62 Q112 40 110 68 Q100 78 84 70Z" fill="#fff"/></g>
        <ellipse cx="46" cy="30" rx="7" ry="18" transform="rotate(-14 46 30)" fill="${c.m}"/><ellipse cx="46" cy="31" rx="3.4" ry="12" transform="rotate(-14 46 30)" fill="${c.l}" stroke="none"/>
        <ellipse cx="74" cy="30" rx="7" ry="18" transform="rotate(14 74 30)" fill="${c.m}"/><ellipse cx="74" cy="31" rx="3.4" ry="12" transform="rotate(14 74 30)" fill="${c.l}" stroke="none"/>
        <ellipse cx="47" cy="101" rx="9" ry="5" fill="${c.d}"/><ellipse cx="73" cy="101" rx="9" ry="5" fill="${c.d}"/>
        <path d="${fluffPath(60, 69, 31, 15, 5)}" fill="${c.m}"/>
        <ellipse cx="60" cy="80" rx="17" ry="12" fill="${c.l}" stroke="none"/>
        <ellipse cx="48" cy="52" rx="8" ry="4" fill="#fff" opacity=".45" stroke="none" transform="rotate(-25 48 52)"/>
        <path d="M54 39 Q58 28 66 35" fill="none"/>
        ${face(60, 64, 11, m)}`;
    },
    zapper(c, m, col) {
      const a = col === 'yellow' ? '#7fe3ff' : '#ffe14d';
      return `<polygon points="76,92 96,76 88,72 106,56 97,52 113,26 88,49 96,53 80,67 88,71 70,84" fill="${a}" stroke="#d49a00"/>
        <ellipse cx="58" cy="88" rx="24" ry="18" fill="${c.m}"/>
        <rect x="43" y="94" width="10" height="13" rx="5" fill="${c.d}"/><rect x="63" y="94" width="10" height="13" rx="5" fill="${c.d}"/>
        <polygon points="36,42 29,6 55,31" fill="${c.m}"/><polygon points="38,35 34,16 48,31" fill="${c.l}" stroke="none"/>
        <polygon points="80,42 87,6 61,31" fill="${c.m}"/><polygon points="78,35 82,16 68,31" fill="${c.l}" stroke="none"/>
        <ellipse cx="58" cy="55" rx="27" ry="23" fill="${c.m}"/>
        <ellipse cx="58" cy="90" rx="13" ry="9" fill="${c.l}" stroke="none"/>
        <circle cx="36" cy="64" r="5" fill="${a}" stroke="none"/><circle cx="80" cy="64" r="5" fill="${a}" stroke="none"/>
        <polygon points="56,33 63,33 59,39 64,39 54,48 57,40 52,40" fill="${a}" stroke="#d49a00" stroke-width="1"/>
        ${face(58, 55, 11, m, true)}`;
    },
    mossbit(c, m) {
      return `<path d="M17 86 Q15 34 60 32 Q105 34 103 86 Z" fill="${c.d}"/>
        <path d="M30 50 L45 58 L60 48 L75 58 L90 50 M45 58 L44 76 M75 58 L76 76" fill="none" stroke="${c.l}" stroke-width="2" opacity=".5"/>
        <ellipse cx="40" cy="45" rx="12" ry="6" fill="#7bd36b" stroke="none"/><ellipse cx="76" cy="41" rx="13" ry="6" fill="#8ee07a" stroke="none"/><ellipse cx="96" cy="66" rx="5" ry="9" fill="#7bd36b" stroke="none"/><ellipse cx="22" cy="68" rx="4" ry="7" fill="#8ee07a" stroke="none"/>
        <path d="M60 33 Q58 21 62 12" fill="none" stroke="#3c9a3c" stroke-width="3"/>
        <path class="pp-leaf" d="M62 14 Q74 3 81 12 Q70 21 62 14Z" fill="#8ee07a" stroke="#3c9a3c" stroke-width="2"/><path class="pp-leaf" d="M61 19 Q47 10 43 19 Q52 26 61 19Z" fill="#7bd36b" stroke="#3c9a3c" stroke-width="2"/>
        <ellipse cx="34" cy="101" rx="11" ry="7" fill="${c.m}"/><ellipse cx="86" cy="101" rx="11" ry="7" fill="${c.m}"/>
        <ellipse cx="60" cy="80" rx="30" ry="24" fill="${c.m}"/>
        <ellipse cx="60" cy="93" rx="18" ry="9" fill="${c.l}" stroke="none"/>
        ${face(60, 76, 11, m)}`;
    },
    glowfin(c, m) {
      return `<path d="M60 46 Q58 22 78 16" fill="none" stroke-width="2.5"/>
        <circle class="pp-glow" cx="80" cy="15" r="12" fill="#fff7a0" opacity=".5" stroke="none"/><circle cx="80" cy="15" r="6" fill="#fff38a" stroke="#e0b000" stroke-width="2"/>
        <path d="M86 70 Q114 44 114 58 Q104 70 114 86 Q110 96 86 76Z" fill="${c.l}"/>
        <path d="M42 46 Q58 26 76 46" fill="${c.l}"/>
        <path d="M30 58 Q16 46 10 52 M28 67 Q12 64 8 71 M30 76 Q17 81 14 89" fill="none" stroke="#ff7fb6" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="57" cy="69" rx="32" ry="26" fill="${c.m}"/>
        <ellipse cx="58" cy="82" rx="19" ry="10" fill="${c.l}" stroke="none"/>
        <path class="pp-fin" d="M46 92 Q38 106 52 104 Q56 98 54 92Z" fill="${c.l}"/><path class="pp-fin" d="M68 92 Q76 106 62 104 Q58 98 60 92Z" fill="${c.l}"/>
        <ellipse cx="44" cy="56" rx="7" ry="3.5" fill="#fff" opacity=".45" stroke="none" transform="rotate(-25 44 56)"/>
        <circle class="pp-bub" cx="96" cy="34" r="3" fill="none" stroke="#9fe0ff" stroke-width="1.5"/><circle class="pp-bub b2" cx="104" cy="24" r="2" fill="none" stroke="#9fe0ff" stroke-width="1.5"/>
        ${face(55, 67, 11, m)}`;
    },
    emberling(c, m) {
      return `<g class="pp-wingL"><path d="M40 66 Q12 38 7 56 Q14 58 12 66 Q20 64 22 74 Q30 70 40 78Z" fill="${c.d}"/></g>
        <g class="pp-wingR"><path d="M80 66 Q108 38 113 56 Q106 58 108 66 Q100 64 98 74 Q90 70 80 78Z" fill="${c.d}"/></g>
        <path d="M76 96 Q100 102 104 82" fill="none" stroke="${c.m}" stroke-width="7" stroke-linecap="round"/>
        <g class="pp-flame"><path d="M104 60 Q115 72 109 81 Q104 87 98 81 Q93 72 104 60Z" fill="#ffb020" stroke="#ff5a1f" stroke-width="2"/><path d="M104 69 Q108 76 104 81 Q100 76 104 69Z" fill="#fff3a0" stroke="none"/></g>
        <ellipse cx="48" cy="104" rx="8" ry="5" fill="${c.d}"/><ellipse cx="72" cy="104" rx="8" ry="5" fill="${c.d}"/>
        <ellipse cx="60" cy="84" rx="22" ry="20" fill="${c.m}"/>
        <ellipse cx="60" cy="89" rx="13" ry="13" fill="${c.l}" stroke="none"/><path d="M50 84 H70 M49 90 H71 M51 96 H69" stroke="${c.m}" stroke-width="1.5" opacity=".6"/>
        <path d="M45 34 L40 18 L53 29Z" fill="#fff2c0" stroke="#c9a050" stroke-width="2"/><path d="M75 34 L80 18 L67 29Z" fill="#fff2c0" stroke="#c9a050" stroke-width="2"/>
        <ellipse cx="60" cy="51" rx="25" ry="22" fill="${c.m}"/>
        <circle cx="56" cy="62" r="1.3" fill="${c.d}" stroke="none"/><circle cx="64" cy="62" r="1.3" fill="${c.d}" stroke="none"/>
        ${face(60, 48, 10, m)}`;
    },
    starmew(c, m) {
      return `<path d="M78 98 Q106 94 100 60" fill="none" stroke="${c.m}" stroke-width="7" stroke-linecap="round"/>
        <polygon class="pp-twinkle" points="${starPts(100, 52, 11, 5)}" fill="#ffe14d" stroke="#e0a000" stroke-width="2"/>
        <ellipse cx="60" cy="88" rx="22" ry="18" fill="${c.m}"/>
        <ellipse cx="50" cy="104" rx="7" ry="5" fill="${c.l}"/><ellipse cx="70" cy="104" rx="7" ry="5" fill="${c.l}"/>
        <polygon points="35,44 33,12 56,31" fill="${c.m}"/><polygon points="38,38 37,20 50,31" fill="${c.l}" stroke="none"/>
        <polygon points="85,44 87,12 64,31" fill="${c.m}"/><polygon points="82,38 83,20 70,31" fill="${c.l}" stroke="none"/>
        <ellipse cx="60" cy="56" rx="29" ry="25" fill="${c.m}"/>
        <ellipse cx="60" cy="90" rx="12" ry="9" fill="${c.l}" stroke="none"/>
        <polygon points="${starPts(60, 38, 5.5, 2.4)}" fill="#ffe14d" stroke="none"/>
        <path d="M38 64 L22 60 M38 68 L22 70 M82 64 L98 60 M82 68 L98 70" stroke="${c.d}" stroke-width="1.5"/>
        ${face(60, 57, 11, m)}`;
    }
  };
  function petSVG(sp, col, mood = 'happy', opts = {}) {
    const c = COLORS[col] || COLORS.blue;
    const body = (BODY[sp] || BODY.fluffkin)(c, mood, col);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" class="pp-svg sp-${sp}">${opts.noShadow ? '' : '<ellipse cx="60" cy="112" rx="30" ry="5" fill="rgba(0,0,0,.15)"/>'}<g class="pp-bod" stroke="${c.d}" stroke-width="2.5" stroke-linejoin="round">${body}</g></svg>`;
  }
  const imgCache = {};
  function petImg(sp, col, mood = 'happy') {
    const k = sp + col + mood; if (imgCache[k]) return imgCache[k];
    const im = new Image(); im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(petSVG(sp, col, mood, { noShadow: true }));
    return imgCache[k] = im;
  }
  function eggSVG(col, cracks) {
    const c = COLORS[col] || COLORS.blue;
    const cr = ['M60 30 L54 42 L62 50 L56 60', 'M38 70 L48 66 L46 78 L58 76', 'M82 64 L72 70 L78 80 L68 86 L74 96'].slice(0, cracks)
      .map(d => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
    return `<svg viewBox="0 0 120 120" class="pp-egg-svg"><ellipse cx="60" cy="114" rx="30" ry="5" fill="rgba(0,0,0,.15)"/>
      <path d="M60 10 C88 10 100 58 100 78 C100 102 82 113 60 113 C38 113 20 102 20 78 C20 58 32 10 60 10Z" fill="${c.l}" stroke="${c.d}" stroke-width="3"/>
      <path d="M22 70 L32 62 L42 70 L52 62 L62 70 L72 62 L82 70 L92 62 L99 68" fill="none" stroke="${c.m}" stroke-width="6" stroke-linejoin="round"/>
      <circle cx="48" cy="40" r="7" fill="${c.m}"/><circle cx="72" cy="34" r="5" fill="${c.m}"/><circle cx="74" cy="92" r="8" fill="${c.m}"/><circle cx="42" cy="92" r="5" fill="${c.m}"/>
      <ellipse cx="44" cy="28" rx="6" ry="10" fill="#fff" opacity=".6" transform="rotate(25 44 28)"/>${cr}</svg>`;
  }

  /* ================= SHELL ================= */
  const NAV = [['/', '🏠', 'Home'], ['/mypet', '💖', 'My Pets'], ['/adopt', '🥚', 'Adopt'], ['/inventory', '🎒', 'Items'],
    ['/shop/food', '🍰', 'Food Shop'], ['/shop/toys', '🧸', 'Toy Shop'], ['/games', '🎮', 'Games'], ['/wheel', '🎡', 'Wheel'],
    ['/mushroom', '🍄', 'Mushroom'], ['/neighborhood', '🏘️', 'Neighbors'], ['/board', '💬', 'Boards'], ['/news', '📰', 'News']];

  function clock() { const d = new Date(); let h = d.getHours(); const ap = h >= 12 ? 'pm' : 'am'; h = h % 12 || 12; return `GST ${h}:${String(d.getMinutes()).padStart(2, '0')} ${ap}`; }
  function statusHTML() {
    const u = user();
    if (!u) return `<span>👋 Welcome, Guest! You are <b>not logged in</b>.</span><a class="pp-join-link" data-go="/">Join FREE!</a><span class="pp-clock">${clock()}</span>`;
    const p = activePet();
    return `<span>👤 <b>${esc(u.name)}</b></span><span class="pp-ppw">💰 <b class="pp-pts">${fmt(pts())}</b> PP</span>
      <span class="pp-act" data-go="/mypet">Active Pet: ${p ? `<i class="pp-mini">${petSVG(p.species, p.color, moodOf(p), { noShadow: true })}</i><b>${esc(p.name)}</b>` : '<b>none</b> <u>adopt one!</u>'}</span>
      <span class="pp-clock">${clock()}</span>`;
  }
  function sidePetHTML() {
    const p = user() && activePet();
    if (!p) return `<div class="pp-sp-empty" data-go="${user() ? '/adopt' : '/'}">🥚<br>${user() ? 'Adopt a pet!' : 'Join to adopt!'}</div>`;
    return `<div class="pp-sp-pic" data-go="/mypet">${petSVG(p.species, p.color, moodOf(p))}</div><b>${esc(p.name)}</b>
      <div class="pp-sp-bar" title="Hunger"><span>🍖</span><div><i style="width:${p.hunger}%"></i></div></div>
      <div class="pp-sp-bar hp" title="Happiness"><span>😊</span><div><i style="width:${p.happy}%"></i></div></div>`;
  }
  function refreshChrome() {
    const s = $('.pp-status'); if (s) s.innerHTML = statusHTML();
    const sp = $('.pp-sidepet'); if (sp) sp.innerHTML = sidePetHTML();
  }
  function shell(title, inner, active) {
    C.setTitle('PixiePetz.net - ' + title);
    PAGE.innerHTML = `
      <div class="pp-top">
        <div class="pp-logo" data-go="/"><span class="pp-logo-egg">🥚</span><span class="pp-lw">Pixie<b>Petz</b></span><small>.net</small></div>
        <div class="pp-tag">~*~ the magical pet world of <b>Glimmerglen</b> ~*~</div>
        <div class="pp-stars"><i>✦</i><i>✧</i><i>✦</i><i>✧</i><i>✦</i></div>
      </div>
      <div class="pp-status">${statusHTML()}</div>
      <div class="pp-body">
        <nav class="pp-side">
          <div class="pp-navh">✦ Explore ✦</div>
          <div class="pp-nav">${NAV.map(n => `<a data-go="${n[0]}" class="${n[0] === active ? 'on' : ''}"><span>${n[1]}</span>${n[2]}</a>`).join('')}</div>
          <div class="pp-navh">✦ Active Pet ✦</div>
          <div class="pp-sidepet">${sidePetHTML()}</div>
          <div class="pp-badge88">Best viewed in<br><b>SkyWave 5.0</b></div>
        </nav>
        <main class="pp-main">${inner}</main>
      </div>
      <div class="pp-foot">&copy; 2002 PixiePetz.net &middot; All pets are imaginary &middot; Pets never run away, promise! &middot; ${C.counter(210554)}
        ${user() ? '&middot; <a class="pp-logout">Log out</a>' : ''}</div>`;
    C.interval(() => { const c = $('.pp-clock'); if (c) c.textContent = clock(); }, 15000);
    const lo = $('.pp-logout');
    if (lo) lo.onclick = async () => {
      if (await C.confirm('Log out and ERASE your PixiePetz account? Your pets will go live on a nice farm in the clouds. Forever.', 'Log Out')) {
        ['user', 'pp', 'pets', 'active', 'inv', 'daily', 'hs', 'replies', 'hugs', 'plays'].forEach(k => C.store.del(k));
        C.go('/');
      }
    };
    return $('.pp-main');
  }
  function joinBox(big) {
    return `<div class="pp-box pp-joinbox ${big ? 'big' : ''}"><div class="pp-boxh">🌟 Join PixiePetz — it's FREE!</div>
      <div class="pp-boxb"><p>Pick a username to start your adventure in Glimmerglen. You'll get <b>1,000 Pixie Points</b> and a free egg!</p>
      <div class="pp-joinrow"><input class="pp-uname" type="text" maxlength="16" placeholder="CoolKid2002" autocomplete="off"><button class="gel-btn green big pp-joinbtn">Create Account!</button></div>
      <small>* Ask your parents before signing up for websites! No real names please.</small></div></div>`;
  }
  function wireJoin(root) {
    const btn = $('.pp-joinbtn', root); if (!btn) return;
    const inp = $('.pp-uname', root);
    const go = async () => {
      const v = inp.value.replace(/[^\w\- ]/g, '').trim().slice(0, 16);
      if (v.length < 3) { C.sfx.error(); await C.alert('Your username needs at least 3 letters or numbers!', 'Oops!'); return; }
      C.store.set('user', { name: v, joined: Date.now() });
      C.store.set('pp', 1000); C.store.set('inv', { apple: 2, muffin: 1, ball: 1 });
      C.sfx.win(); C.confetti(70);
      C.toast(`<span style="font-size:22px">🥚</span> <b>Welcome to Glimmerglen, ${esc(v)}!</b>`);
      C.timeout(() => C.go('/adopt'), 700);
    };
    btn.onclick = go;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); go(); } });
  }
  function gate(main) {
    if (user()) return false;
    main.innerHTML = `<div class="pp-gate"><div class="pp-gate-pets">${['fluffkin', 'glowfin', 'starmew'].map((s, i) => petSVG(s, ['pink', 'blue', 'purple'][i], 'hungry')).join('')}</div>
      <p><b>Hold on there, stranger!</b> You need a PixiePetz account to do that.</p></div>${joinBox()}`;
    wireJoin(main);
    return true;
  }
  function box(title, body, cls = '') { return `<div class="pp-box ${cls}"><div class="pp-boxh">${title}</div><div class="pp-boxb">${body}</div></div>`; }

  // floating text / particles in DOM (inside a positioned container)
  function floatText(parent, x, y, html, cls = '') {
    const d = document.createElement('div'); d.className = 'pp-float ' + cls; d.innerHTML = html;
    d.style.left = x + 'px'; d.style.top = y + 'px'; parent.appendChild(d); setTimeout(() => d.remove(), 1300);
  }
  function burst(parent, x, y, chars, n = 8) {
    for (let i = 0; i < n; i++) {
      const d = document.createElement('div'); d.className = 'pp-part'; d.textContent = pick(chars);
      const a = Math.random() * Math.PI * 2, r = rnd(40, 90);
      d.style.left = x + 'px'; d.style.top = y + 'px';
      d.style.setProperty('--dx', Math.cos(a) * r + 'px'); d.style.setProperty('--dy', (Math.sin(a) * r - 30) + 'px');
      d.style.animationDelay = Math.random() * .1 + 's';
      parent.appendChild(d); setTimeout(() => d.remove(), 1200);
    }
  }
  const squeak = () => { C.sfx.tone(900, .08, { type: 'sine', slide: 1500, vol: .2 }); C.sfx.tone(1100, .1, { type: 'sine', slide: 1700, vol: .2, delay: .12 }); };
  const giggle = () => C.sfx.play('E6 G6 E6 G6:2', { tempo: 900, type: 'sine', vol: .12 });
  const munch = () => [0, .18, .36].forEach(d => C.sfx.tone(rnd(160, 240), .08, { type: 'square', vol: .07, delay: d }));

  /* ================= HOME ================= */
  function home(page, ctx) {
    if (!user()) {
      const main = shell('Adopt a Magical Pet!', `
        <div class="pp-hero">
          <div class="pp-hero-txt"><h1>Adopt your very own <span>magical pet!</span></h1>
            <p>Feed them, play with them, dress up your page, and earn <b>Pixie Points</b> playing games. Over <b>2,000,000</b> pets live in Glimmerglen!</p></div>
          <div class="pp-parade">${SP_KEYS.map((s, i) => `<div class="pp-pp" style="animation-delay:${-i * .3}s" data-sp="${s}">${petSVG(s, COL_KEYS[i])}<small>${SPECIES[s].n}</small></div>`).join('')}</div>
        </div>
        ${joinBox(true)}
        <div class="pp-cols2">${box('📰 Latest News', NEWS.slice(0, 3).map(newsLine).join(''))}${box('🎮 Games that pay!', '<ul class="pp-ul"><li>🍓 Berry Bonanza</li><li>✨ Glow Memory</li><li>🪽 Fluffkin Flap</li><li>🎡 Wheel of Wishes (daily!)</li><li>🍄 Lucky Mushroom (daily!)</li></ul>')}</div>`, '/');
      wireJoin(main);
      $$('.pp-pp', main).forEach(el => el.onclick = () => { ctx.sfx.boing(); el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); });
      ctx.sparkles(['#fff', '#ffe14d', '#ff9ad5', '#9fe8ff']);
      return;
    }
    const p = activePet(), d = daily(), u = user();
    const spot = NEIGHBORS[new Date().getDate() % NEIGHBORS.length];
    const main = shell('Home', `
      <div class="pp-cols2 home">
        ${box(`💖 Welcome back, ${esc(u.name)}!`, p ? `<div class="pp-welcome"><div class="pp-wpet pp-idle" data-go="/mypet">${petSVG(p.species, p.color, moodOf(p))}</div>
          <div><p><b>${esc(p.name)}</b> is feeling <b class="m-${moodOf(p)}">${moodOf(p) === 'happy' ? 'happy :)' : moodOf(p) === 'hungry' ? 'HUNGRY :(' : 'bored... :|'}</b></p>
          <p class="pp-small">Hunger: ${hungerLabel(p.hunger)} &middot; Mood: ${happyLabel(p.happy)}</p>
          <button class="gel-btn pink" data-go="/mypet">Visit ${esc(p.name)} &raquo;</button></div></div>` :
          `<div class="pp-welcome"><div class="pp-wpet">${eggSVG('pink', 0)}</div><div><p>You don't have a pet yet!</p><button class="gel-btn green" data-go="/adopt">Adopt one FREE &raquo;</button></div></div>`)}
        ${box('📅 Daily Freebies', `<div class="pp-dailies">
          <div data-go="/wheel" class="${d.wheel === today() ? 'done' : ''}"><span>🎡</span><b>Wheel of Wishes</b><small>${d.wheel === today() ? '✔ Spun today' : 'Spin now!'}</small></div>
          <div data-go="/mushroom" class="${d.mush === today() ? 'done' : ''}"><span>🍄</span><b>Lucky Mushroom</b><small>${d.mush === today() ? '✔ Picked today' : 'Tap it!'}</small></div>
          <div data-go="/games"><span>🎮</span><b>Play Games</b><small>Earn PP!</small></div></div>`)}
      </div>
      <div class="pp-cols2">
        ${box('📰 Glimmerglen Times', NEWS.slice(0, 3).map(newsLine).join('') + '<a class="pp-more" data-go="/news">more news &raquo;</a>')}
        ${box('🏆 Pet of the Day', `<div class="pp-potd" data-go="/neighborhood"><div class="pp-idle">${petSVG(spot.sp, spot.c)}</div><div><b>${esc(spot.n)}</b><br><small>${COLORS[spot.c].n} ${SPECIES[spot.sp].n}<br>owned by <u>${esc(spot.u)}</u></small><p class="pp-small">"${esc(spot.q)}"</p></div></div>`)}
      </div>
      <marquee class="pp-marq" scrollamount="3">✦ NEW: Fluffkin Flap now pays 12 PP per Thornstalk! ✦ The Toy Shop has Magic Wands in stock! ✦ Remember: feed your pets every day! ✦ Have you spun the Wheel of Wishes today? ✦</marquee>`, '/');
    ctx.sparkles(['#fff', '#ffe14d', '#ff9ad5', '#9fe8ff']);
  }
  function newsLine(n) { return `<div class="pp-newsl"><span>${n[1]}</span><div><b>${esc(n[2])}</b><small>${n[0]}</small></div></div>`; }

  /* ================= ADOPT ================= */
  function adopt(page, ctx) {
    const main = shell('Adopt a Pet', '', '/adopt');
    if (gate(main)) return;
    const list = pets();
    if (list.length >= 3) {
      main.innerHTML = box('🏡 Your nest is full!', `<p>You already have <b>3 pets</b> — that's the most any Glimmerglen family can care for!</p>
        <div class="pp-row3">${list.map(p => `<div class="pp-mini-card" data-go="/mypet">${petSVG(p.species, p.color, moodOf(p))}<b>${esc(p.name)}</b></div>`).join('')}</div>`);
      return;
    }
    const sel = { sp: pick(SP_KEYS), col: pick(COL_KEYS), g: pick(['girl', 'boy']), name: '' };
    main.innerHTML = `<div class="pp-pghead"><h2>🥚 The Adoption Agency</h2><span>Pet ${list.length + 1} of 3</span></div>
      <div class="pp-adopt">
        <div class="pp-ad-prev"><div class="pp-ad-big pp-idle"></div><div class="pp-ad-info"></div></div>
        <div class="pp-ad-opts">
          <div class="pp-step"><b>1.</b> Pick a species</div>
          <div class="pp-ad-sp"></div>
          <div class="pp-step"><b>2.</b> Pick a color</div>
          <div class="pp-ad-col">${COL_KEYS.map(k => `<button class="pp-sw" data-c="${k}" style="background:${COLORS[k].m};border-color:${COLORS[k].d}" title="${COLORS[k].n}"></button>`).join('')}</div>
          <div class="pp-step"><b>3.</b> Name &amp; gender</div>
          <div class="pp-ad-name"><input class="pp-pname" maxlength="14" placeholder="Name your pet!" autocomplete="off"><button class="pp-dice" title="Random name">🎲</button>
            <button class="pp-g" data-g="girl">♀ Girl</button><button class="pp-g" data-g="boy">♂ Boy</button></div>
          <button class="gel-btn green big pp-adopt-go">🥚 Adopt Me!</button>
        </div>
      </div>`;
    const draw = () => {
      $('.pp-ad-big', main).innerHTML = petSVG(sel.sp, sel.col, 'happy');
      $('.pp-ad-info', main).innerHTML = `<b>${COLORS[sel.col].n} ${SPECIES[sel.sp].n}</b><small>${SPECIES[sel.sp].d}</small>`;
      $('.pp-ad-sp', main).innerHTML = SP_KEYS.map(s => `<button class="pp-spt ${s === sel.sp ? 'on' : ''}" data-s="${s}">${petSVG(s, sel.col, 'happy', { noShadow: true })}<small>${SPECIES[s].n}</small></button>`).join('');
      $$('.pp-sw', main).forEach(b => b.classList.toggle('on', b.dataset.c === sel.col));
      $$('.pp-g', main).forEach(b => b.classList.toggle('on', b.dataset.g === sel.g));
    };
    draw();
    const bigBounce = () => { const b = $('.pp-ad-big', main); b.classList.remove('pp-a-bounce'); void b.offsetWidth; b.classList.add('pp-a-bounce'); };
    main.addEventListener('click', e => {
      const s = e.target.closest('.pp-spt'), c = e.target.closest('.pp-sw'), g = e.target.closest('.pp-g');
      if (s) { sel.sp = s.dataset.s; ctx.sfx.pop(); draw(); bigBounce(); }
      if (c) { sel.col = c.dataset.c; ctx.sfx.sparkle(); draw(); bigBounce(); }
      if (g) { sel.g = g.dataset.g; ctx.sfx.click(); draw(); }
    });
    const inp = $('.pp-pname', main);
    $('.pp-dice', main).onclick = () => { inp.value = pick(PET_NAMES); ctx.sfx.boing(); };
    $('.pp-adopt-go', main).onclick = async () => {
      const name = inp.value.replace(/[<>]/g, '').trim().slice(0, 14);
      if (!name) { ctx.sfx.error(); await ctx.alert('Your new pet needs a name!', 'Name, please!'); return; }
      const a = pets();
      if (a.some(p => p.name.toLowerCase() === name.toLowerCase())) { ctx.sfx.error(); await ctx.alert('You already have a pet named ' + esc(name) + '!', 'Oops'); return; }
      const p = { id: Date.now(), species: sel.sp, color: sel.col, gender: sel.g, name, hunger: 70, happy: 75, t: Date.now(), born: Date.now(), diary: [] };
      diary(p, 'Today I hatched! Everything is so sparkly and new!');
      a.push(p); savePets(a); ctx.store.set('active', a.length - 1);
      hatch(main, p, a.length);
    };
  }
  function hatch(main, p, count) {
    main.innerHTML = `<div class="pp-hatch"><h2>Your egg is ready!</h2><div class="pp-hatch-stage"><div class="pp-eggw">${eggSVG(p.color, 0)}</div></div><p class="pp-hint">👆 Tap the egg to help it hatch!</p></div>`;
    let taps = 0, done = false;
    const stg = $('.pp-hatch-stage', main), eg = $('.pp-eggw', main);
    stg.addEventListener('pointerdown', e => {
      if (done) return;
      taps++;
      C.sfx.tone(300 + taps * 120, .12, { type: 'square', vol: .1 }); C.sfx.hit();
      eg.innerHTML = eggSVG(p.color, Math.min(3, taps));
      eg.classList.remove('wob'); void eg.offsetWidth; eg.classList.add('wob');
      burst(stg, stg.offsetWidth / 2, 110, ['✦', '·', '✧'], 5);
      if (taps >= 4) {
        done = true;
        eg.classList.add('poof');
        C.timeout(() => {
          C.sfx.win(); C.confetti(90);
          stg.innerHTML = `<div class="pp-born">${petSVG(p.species, p.color, 'joy')}</div>`;
          burst(stg, stg.offsetWidth / 2, 110, ['✨', '💖', '⭐', '🌟'], 14);
          $('.pp-hatch h2', main).innerHTML = `Say hello to <span>${esc(p.name)}</span>!`;
          $('.pp-hint', main).innerHTML = `${p.gender === 'girl' ? 'She' : 'He'}'s a ${COLORS[p.color].n} ${SPECIES[p.species].n}! <button class="gel-btn pink" data-go="/mypet">Go to My Pets &raquo;</button>`;
          C.award('adopt', '🥚', 'PixiePetz: Hatched your first pet!');
          if (count >= 3) C.award('family', '🏡', 'PixiePetz: Full Nest (3 pets)');
          refreshChrome();
        }, 350);
      }
    });
  }

  /* ================= MY PET ================= */
  const THOUGHTS = {
    happy: ['Today was the BEST day ever! I love my owner!', 'I saw a butterfly and chased it for 3 hours. Worth it.', 'I am the luckiest pet in all of Glimmerglen.', 'I practiced my dance moves. I am getting really good.'],
    hungry: ['My tummy is rumbling louder than a Zapper thunderstorm...', 'I dreamed about Cloud Pancakes again. Sigh.', 'Is it dinner time? It feels like dinner time. It\'s ALWAYS dinner time.'],
    bored: ['I counted all the clouds. There were 47. Now what?', 'Nobody wants to play with me... *sniff*', 'I stared at the wall for a while. The wall did not stare back.']
  };
  function mypet(page, ctx) {
    const main = shell('My Pets', '', '/mypet');
    if (gate(main)) return;
    let list = pets();
    if (!list.length) { main.innerHTML = box('💖 My Pets', `<div class="pp-welcome"><div class="pp-wpet">${eggSVG('purple', 1)}</div><div><p>You don't have any pets yet! An egg is waiting for you at the Adoption Agency.</p><button class="gel-btn green" data-go="/adopt">Adopt a Pet &raquo;</button></div></div>`); return; }
    savePets(list);
    const ai = activeIdx();
    let p = list[ai];
    let mood = moodOf(p), override = null, overrideT = 0, lastCuddle = 0;
    main.innerHTML = `
      <div class="pp-tabs">${list.map((q, i) => `<button class="pp-tab ${i === ai ? 'on' : ''}" data-i="${i}"><i>${petSVG(q.species, q.color, moodOf(q), { noShadow: true })}</i>${esc(q.name)}</button>`).join('')}
        ${list.length < 3 ? `<button class="pp-tab add" data-go="/adopt"><i>🥚</i>+ Adopt</button>` : ''}</div>
      <div class="pp-petgrid">
        <div class="pp-scene">
          <div class="pp-sky"><i class="c1">☁️</i><i class="c2">☁️</i><span class="pp-sun"></span></div>
          <div class="pp-ground"></div>
          <div class="pp-bubble"></div>
          <div class="pp-big pp-idle"><div class="pp-react">${petSVG(p.species, p.color, mood)}</div></div>
          <div class="pp-fx"></div>
          <div class="pp-tapnote">👆 tap ${p.gender === 'girl' ? 'her' : 'him'} for cuddles!</div>
        </div>
        <div class="pp-info">
          <table class="pp-tbl">
            <tr><th>Name</th><td><b>${esc(p.name)}</b> ${p.gender === 'girl' ? '<span class="g-girl">♀</span>' : '<span class="g-boy">♂</span>'}</td><th>Age</th><td>${ageDays(p)} days</td></tr>
            <tr><th>Species</th><td>${COLORS[p.color].n} ${SPECIES[p.species].n}</td><th>Mood</th><td class="pp-moodcell"></td></tr>
          </table>
          <div class="pp-meter hunger"><label>🍖 Hunger <b class="v"></b></label><div class="bar"><i></i></div></div>
          <div class="pp-meter happy"><label>😊 Happiness <b class="v"></b></label><div class="bar"><i></i></div></div>
          <div class="pp-act-h">🍽️ Feed <small>(tap food)</small></div><div class="pp-chips food"></div>
          <div class="pp-act-h">🎈 Play <small>(tap a toy)</small></div><div class="pp-chips toys"></div>
        </div>
      </div>
      ${box(`📔 ${esc(p.name)}'s Diary`, '<div class="pp-diary"></div>', 'pp-diarybox')}`;
    const big = $('.pp-big', main), react = $('.pp-react', main), fx = $('.pp-fx', main), bub = $('.pp-bubble', main);
    const scene = $('.pp-scene', main);
    const save = () => { const a = pets(); a[ai] = p; savePets(a); };
    const face = m => { react.innerHTML = petSVG(p.species, p.color, m); };
    const say = (t, ms = 2200) => { bub.textContent = t; bub.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => bub.classList.remove('on'), ms); };
    const anim = cls => { react.className = 'pp-react'; void react.offsetWidth; react.classList.add('pp-a-' + cls); };
    const setOverride = (m, ms) => { override = m; overrideT = Date.now() + ms; face(m); };
    const drawMeters = () => {
      const h = $('.pp-meter.hunger', main), j = $('.pp-meter.happy', main);
      h.querySelector('i').style.width = p.hunger + '%'; h.querySelector('.v').textContent = `${Math.round(p.hunger)}% · ${hungerLabel(p.hunger)}`;
      j.querySelector('i').style.width = p.happy + '%'; j.querySelector('.v').textContent = `${Math.round(p.happy)}% · ${happyLabel(p.happy)}`;
      h.classList.toggle('low', p.hunger < 35); j.classList.toggle('low', p.happy < 35);
      $('.pp-moodcell', main).innerHTML = `<b class="m-${mood}">${mood === 'happy' ? '😊 Happy' : mood === 'hungry' ? '😫 Hungry' : '😐 Bored'}</b>`;
    };
    const drawDiary = () => {
      const th = THOUGHTS[mood][(p.id + new Date().getHours()) % THOUGHTS[mood].length];
      $('.pp-diary', main).innerHTML = `<p class="pp-today"><b>Dear Diary,</b> ${esc(th)} <i>~ ${esc(p.name)}</i></p>` +
        (p.diary || []).slice(0, 4).map(d => `<p><small>${new Date(d.t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} ${new Date(d.t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}</small> ${esc(d.s)}</p>`).join('');
    };
    const drawChips = () => {
      const v = inv();
      const foods = FOODS.filter(f => v[f.id]), toys = TOYS.filter(t => v[t.id]);
      $('.pp-chips.food', main).innerHTML = foods.length ? foods.map(f => `<button class="pp-chip" data-f="${f.id}" title="${f.n}">${f.e}<b>${v[f.id]}</b></button>`).join('') : `<span class="pp-none">No food! <a data-go="/shop/food">Visit the Food Shop &raquo;</a></span>`;
      $('.pp-chips.toys', main).innerHTML = toys.length ? toys.map(t => `<button class="pp-chip" data-t="${t.id}" title="${t.n}">${t.e}</button>`).join('') : `<span class="pp-none">No toys! <a data-go="/shop/toys">Visit the Toy Shop &raquo;</a></span>`;
    };
    drawMeters(); drawDiary(); drawChips();
    say(pick({ happy: ['Hi hi hi!! :D', 'I missed you!', 'Yay, you\'re back!'], hungry: ['I\'m soooo hungry...', 'Food? Pleeease?'], bored: ['*yawn* so bored...', 'Can we play?'] }[mood]), 2600);

    ctx.interval(() => {
      decay(p); save();
      const m = moodOf(p);
      if (override && Date.now() > overrideT) { override = null; face(m); }
      if (m !== mood) { mood = m; if (!override) face(m); drawDiary(); refreshChrome(); }
      drawMeters();
    }, 1000);

    main.querySelector('.pp-tabs').addEventListener('click', e => {
      const t = e.target.closest('.pp-tab[data-i]'); if (!t) return;
      ctx.store.set('active', +t.dataset.i); ctx.go('/mypet', { replace: true });
    });
    big.addEventListener('pointerdown', e => {
      const now = Date.now();
      const r = scene.getBoundingClientRect(), lp = ctx.toLocal(scene, e);
      giggle(); anim('hug'); setOverride('joy', 1100);
      burst(fx, lp.x, lp.y - 10, ['💖', '💕', '💗'], 5);
      if (now - lastCuddle > 3000) { p.happy = clamp(p.happy + 2); save(); drawMeters(); }
      lastCuddle = now;
      if (Math.random() < .4) say(pick(['Hehehe!', 'That tickles!', 'I love you!', '*purrrr*', 'Again! Again!']));
      void r;
    });
    $('.pp-info', main).addEventListener('click', e => {
      const fb = e.target.closest('[data-f]'), tb = e.target.closest('[data-t]');
      if (fb) {
        const f = ITEMS[fb.dataset.f];
        if (p.hunger >= 98) { ctx.sfx.error(); say(`I'm stuffed! I can't eat another bite!`); anim('wiggle'); return; }
        addItem(f.id, -1);
        p.hunger = clamp(p.hunger + f.f); p.happy = clamp(p.happy + f.h);
        diary(p, `${pick(['Yum!', 'Nom nom!', 'Delicious!', 'Mmmm!'])} I ate a ${f.n}.`);
        save(); munch(); anim('eat'); setOverride('eat', 900);
        C.timeout(() => setOverride('joy', 900), 900);
        const sr = scene.offsetWidth / 2;
        floatText(fx, sr - 10, 60, f.e, 'food');
        C.timeout(() => burst(fx, sr, 150, ['✦', '·', '*'], 6), 300);
        C.timeout(() => { say(pick(['Yummy! Thank you!', 'Nom nom nom!', 'That hit the spot!', 'More please! jk... unless?'])); ctx.sfx.coin(); }, 700);
        floatText(fx, sr + 40, 90, `+${f.f} 🍖`, 'stat');
        if (p.hunger >= 100) C.award('fed', '🍰', 'PixiePetz: Full Tummy!');
        mood = moodOf(p); drawMeters(); drawChips(); drawDiary(); refreshChrome();
      }
      if (tb) {
        const t = ITEMS[tb.dataset.t];
        const plays = (ctx.store.get('plays', {})[p.id] || []).filter(x => Date.now() - x < 90000);
        if (plays.length >= 4) { ctx.sfx.error(); say('*yawwwn* I\'m too tired to play... maybe in a minute?'); anim('wiggle'); return; }
        plays.push(Date.now()); const pl = ctx.store.get('plays', {}); pl[p.id] = plays; ctx.store.set('plays', pl);
        p.happy = clamp(p.happy + t.h); p.hunger = clamp(p.hunger - 2);
        diary(p, `I played with my ${t.n}! ${pick(['SO much fun!', 'Best toy ever!', 'Wheee!', 'I want to play again!'])}`);
        save(); anim(t.a); setOverride('joy', 1400);
        const sr = scene.offsetWidth / 2;
        const toyEl = document.createElement('div'); toyEl.className = 'pp-toyfx t-' + t.a; toyEl.textContent = t.e; fx.appendChild(toyEl); setTimeout(() => toyEl.remove(), 1500);
        ({ ball: () => { ctx.sfx.boing(); C.timeout(() => ctx.sfx.boing(), 350); }, duck: squeak, yoyo: () => { ctx.sfx.whoosh(); C.timeout(() => ctx.sfx.whoosh(), 400); },
          puzzle: () => { [0, .1, .2, .3].forEach(d => ctx.sfx.tone(800, .03, { type: 'square', vol: .06, delay: d })); C.timeout(() => ctx.sfx.ding(), 500); },
          drum: () => ctx.sfx.play('C3 C3 G3 C3:2', { tempo: 500, type: 'square', vol: .15 }), kite: () => { ctx.sfx.whoosh(); C.timeout(() => ctx.sfx.sparkle(), 500); },
          teddy: () => { giggle(); ctx.sfx.sparkle(); }, wand: () => { ctx.sfx.sparkle(); C.timeout(() => ctx.sfx.win(), 300); } })[t.id]();
        C.timeout(() => burst(fx, sr, 110, t.id === 'wand' ? ['✨', '⭐', '🌟', '💫'] : ['💖', '✨', '💕'], 9), 350);
        floatText(fx, sr + 40, 90, `+${t.h} 😊`, 'stat');
        C.timeout(() => say(pick(['Wheee!', 'Again! Again!', 'Best. Toy. EVER.', 'You\'re the best owner!', 'Hahaha!'])), 500);
        mood = moodOf(p); drawMeters(); drawDiary(); refreshChrome();
      }
    });
  }

  /* ================= SHOPS & INVENTORY ================= */
  function shop(kind) {
    return (page, ctx) => {
      const food = kind === 'food';
      const main = shell(food ? 'Food Shop' : 'Toy Shop', '', food ? '/shop/food' : '/shop/toys');
      if (gate(main)) return;
      const items = food ? FOODS : TOYS;
      const keeper = food ? { sp: 'mossbit', c: 'ember', n: 'Chef Pierre', hat: '👨‍🍳', hello: ['Bonjour! Fresh food, hot from ze oven!', 'Your pet looks hungry, non?', 'Everything ees delicious, I promise!'] } :
        { sp: 'zapper', c: 'purple', n: 'Zed', hat: '🧢', hello: ['Yo! Best toys in Glimmerglen!', 'Toys are 100% zap-proof. Mostly.', 'Got a Magic Wand? You NEED a Magic Wand.'] };
      main.innerHTML = `<div class="pp-shophead ${kind}">
          <div class="pp-keeper pp-idle">${petSVG(keeper.sp, keeper.c)}<span class="pp-hat">${keeper.hat}</span></div>
          <div class="pp-shopsay"><b>${food ? '🍰 Pierre\'s Pastry Palace' : '🧸 Zed\'s Toy Box'}</b><p class="pp-say">${keeper.n}: "${pick(keeper.hello)}"</p></div>
          <div class="pp-shopbal">You have<br><b class="pp-bal">${fmt(pts())}</b><br>PP</div>
        </div>
        <div class="pp-shopgrid">${items.map(it => `<div class="pp-item" data-id="${it.id}"><div class="pp-iemo">${it.e}</div><b>${it.n}</b>
          <small>${it.d}</small><div class="pp-ieff">${food ? `+${it.f} 🍖${it.h ? ` +${it.h} 😊` : ''}` : `+${it.h} 😊 &middot; reusable!`}</div>
          <div class="pp-ibuy"><span class="pp-price">${it.p} PP</span><button class="gel-btn ${food ? 'orange' : 'pink'}">Buy</button></div><div class="pp-own"></div></div>`).join('')}</div>`;
      const drawOwn = () => { const v = inv(); $$('.pp-item', main).forEach(c => { const n = v[c.dataset.id] || 0; c.querySelector('.pp-own').textContent = n ? `You own: ${n}` : ''; }); $('.pp-bal', main).textContent = fmt(pts()); };
      drawOwn();
      const say = t => { const s = $('.pp-say', main); s.textContent = keeper.n + ': "' + t + '"'; s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop'); };
      main.addEventListener('click', e => {
        const b = e.target.closest('.pp-ibuy button'); if (!b) return;
        const card = b.closest('.pp-item'), it = ITEMS[card.dataset.id];
        if (!food && inv()[it.id]) { ctx.sfx.error(); say(`You already have a ${it.n}! Toys last forever, friend.`); return; }
        if (pts() < it.p) { ctx.sfx.error(); say(pick(['Not enough Pixie Points, sweetie!', 'Come back with more PP! Try ze games!', 'Ooh, too expensive for you today.'])); card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); return; }
        addPP(-it.p); addItem(it.id); ctx.sfx.coin();
        const r = card.getBoundingClientRect(), mr = main.getBoundingClientRect(), s = ctx.scale;
        floatText(main, (r.left - mr.left) / s + 50, (r.top - mr.top) / s + 20, `-${it.p} PP`, 'neg');
        card.classList.remove('bought'); void card.offsetWidth; card.classList.add('bought');
        say(pick(['Merci! Enjoy!', 'Great choice!', 'Your pet will LOVE it!', 'Pleasure doing business!']));
        drawOwn();
      });
    };
  }
  function inventory(page, ctx) {
    const main = shell('Inventory', '', '/inventory');
    if (gate(main)) return;
    const draw = () => {
      const v = inv(), p = activePet();
      const own = Object.keys(v).filter(k => ITEMS[k] && v[k] > 0).map(k => ITEMS[k]);
      const sect = (kind, title) => {
        const its = own.filter(i => i.kind === kind);
        return `<div class="pp-invh">${title}</div>` + (its.length ? `<div class="pp-invgrid">${its.map(i => `<div class="pp-inv" data-id="${i.id}"><span>${i.e}</span><b>${i.n}</b><small>${kind === 'food' ? 'x' + v[i.id] : 'toy'}</small>
          ${p ? `<button class="gel-btn ${kind === 'food' ? 'orange' : 'pink'}">${kind === 'food' ? 'Feed' : 'Play'}</button>` : ''}</div>`).join('')}</div>` :
          `<p class="pp-none">Nothing here yet! <a data-go="/shop/${kind === 'food' ? 'food' : 'toys'}">Go shopping &raquo;</a></p>`);
      };
      main.innerHTML = `<div class="pp-pghead"><h2>🎒 My Inventory</h2><span>${p ? `Using items on: <b>${esc(p.name)}</b>` : 'Adopt a pet to use items!'}</span></div>
        ${sect('food', '🍽️ Food')}${sect('toy', '🎈 Toys')}`;
    };
    draw();
    main.addEventListener('click', e => {
      const b = e.target.closest('.pp-inv button'); if (!b) return;
      const it = ITEMS[b.closest('.pp-inv').dataset.id];
      let msg = '';
      const p = updatePet(p => {
        if (it.kind === 'food') {
          if (p.hunger >= 98) { msg = 'full'; return; }
          addItem(it.id, -1); p.hunger = clamp(p.hunger + it.f); p.happy = clamp(p.happy + it.h); diary(p, `Yum! I ate a ${it.n}.`);
        } else { p.happy = clamp(p.happy + Math.round(it.h / 2)); diary(p, `I played with my ${it.n}!`); }
      });
      if (!p) return;
      if (msg === 'full') { ctx.sfx.error(); ctx.toast(`<b>${esc(p.name)}</b> is too full to eat!`); return; }
      it.kind === 'food' ? munch() : ctx.sfx.boing();
      ctx.toast(`<i class="pp-toastpet">${petSVG(p.species, p.color, 'joy', { noShadow: true })}</i><span><b>${esc(p.name)}</b> ${it.kind === 'food' ? 'gobbled up the' : 'loved the'} ${it.n}! ${it.e}</span>`);
      refreshChrome(); draw();
    });
  }

  /* ================= GAMES: shared ================= */
  function mkCanvas(stage, W, H) { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; cv.className = 'pp-cv'; stage.appendChild(cv); return cv; }
  function overlay(stage, html) { const o = document.createElement('div'); o.className = 'pp-gov'; o.innerHTML = `<div class="pp-govc">${html}</div>`; stage.appendChild(o); return o; }
  function titleScreen(stage, o) {
    const ov = overlay(stage, `<h1>${o.title}</h1><div class="pp-gi">${o.icon || ''}</div><p>${o.how}</p><button class="pp-gbtn">▶ ${o.btn || 'Start!'}</button>`);
    ov.querySelector('.pp-gbtn').onclick = () => { C.sfx.pop(); ov.remove(); o.start(); };
    return ov;
  }
  function gameOver(stage, ctx, o) {
    const hs = ctx.store.get('hs', {}); const best = Math.max(hs[o.key] || 0, o.score); const isNew = o.score > (hs[o.key] || 0) && o.score > 0;
    hs[o.key] = best; ctx.store.set('hs', hs);
    const pp = Math.min(o.cap, Math.round(o.score * o.rate));
    const logged = !!user();
    if (logged && pp > 0) addPP(pp);
    pp > 0 ? ctx.sfx.win() : ctx.sfx.lose();
    const ov = overlay(stage, `<h1>${o.head || 'Game Over!'}</h1>${o.sub ? `<p>${o.sub}</p>` : ''}
      <div class="pp-gscore">Score: <b>${o.score}</b> ${isNew ? '<span class="pp-newhs">NEW HIGH SCORE!</span>' : `<small>(best ${best})</small>`}</div>
      <div class="pp-gpp">${pp <= 0 ? 'No points this time...' : logged ? `+${pp} Pixie Points!` : `You'd earn ${pp} PP — <u>join PixiePetz</u> to keep them!`}</div>
      <div class="pp-gbtns"><button class="pp-gbtn again">↻ Play Again</button><button class="pp-gbtn alt">Back to Games</button></div>`);
    ov.querySelector('.again').onclick = () => { ctx.sfx.pop(); ov.remove(); o.again(); };
    ov.querySelector('.alt').onclick = () => ctx.go('/games');
    if (pp >= 200) ctx.confetti(50);
  }
  function gamePage(key, title, how, cap, mount, bg) {
    return (page, ctx) => {
      const hs = ctx.store.get('hs', {});
      const main = shell(title, `<div class="pp-pghead"><h2>${title}</h2><span>🏆 Your best: <b>${hs[key] || 0}</b> &nbsp;·&nbsp; Earn up to <b>${cap} PP</b> per game!</span></div>
        <div class="pp-flash"></div><div class="pp-how">${how} <a data-go="/games">&laquo; back to Games Room</a></div>`, '/games');
      ctx.flash($('.pp-flash', main), { width: 640, height: 400, title, bg, color: '#fff' }).then(stage => { stage.classList.add('pp-stage'); mount(stage, ctx); });
      ctx.timeout(() => { const w = $('.flash-wrap', main); if (w) w.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 450);
    };
  }
  function games(page, ctx) {
    const hs = ctx.store.get('hs', {}), p = user() && activePet();
    const G = [['/games/berry', 'Berry Bonanza', '🍓🧺', 'Catch falling berries in your basket. Dodge the rotten ones!', 'berry', 'g1'],
      ['/games/memory', 'Glow Memory', '✨🃏', 'Flip the glowing cards and match the pets. 3 rounds!', 'memory', 'g2'],
      ['/games/flap', 'Fluffkin Flap', '🪽☁️', 'Tap to flap through the Thornstalk Forest!', 'flap', 'g3']];
    const main = shell('Games Room', `<div class="pp-pghead"><h2>🎮 Games Room</h2><span>Play games, earn <b>Pixie Points</b>!</span></div>
      <div class="pp-gamegrid">${G.map(g => `<div class="pp-gcard ${g[5]}" data-go="${g[0]}"><div class="pp-gthumb">${g[2]}</div><b>${g[1]}</b><small>${g[3]}</small><div class="pp-gfoot"><span>Best: ${hs[g[4]] || 0}</span><button class="gel-btn green">Play!</button></div></div>`).join('')}</div>
      <div class="pp-cols2">${box('📅 Daily Freebies', `<div class="pp-dailies"><div data-go="/wheel"><span>🎡</span><b>Wheel of Wishes</b><small>once a day</small></div><div data-go="/mushroom"><span>🍄</span><b>Lucky Mushroom</b><small>once a day</small></div></div>`)}
        ${box('💡 Game Tip', `<p>${p ? `${esc(p.name)} says: ` : ''}"Golden berries are worth 5 points! And in Fluffkin Flap, little taps are better than big panicky ones."</p>`)}</div>`, '/games');
    void main;
  }

  /* ================= GAME 1: BERRY BONANZA ================= */
  function drawStraw(g, x, y, r) {
    g.fillStyle = '#ff3b55'; g.strokeStyle = '#9c1030'; g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, y + r * 1.15); g.bezierCurveTo(x - r * 1.4, y + r * .2, x - r * 1.1, y - r * .9, x, y - r * .7); g.bezierCurveTo(x + r * 1.1, y - r * .9, x + r * 1.4, y + r * .2, x, y + r * 1.15); g.fill(); g.stroke();
    g.fillStyle = '#ffe98a'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + [-5, 4, 0, -3, 5][i] * r / 12, y + [-2, -3, 4, 8, 6][i] * r / 12, 1.4, 0, 7); g.fill(); }
    g.fillStyle = '#3fbf4a'; g.beginPath(); g.moveTo(x - r * .7, y - r * .7); g.lineTo(x, y - r * .35); g.lineTo(x + r * .7, y - r * .7); g.lineTo(x, y - r * 1.05); g.closePath(); g.fill();
  }
  function drawBlue(g, x, y, r) {
    [[-.45, .25], [.45, .25], [0, -.35]].forEach(([dx, dy]) => { g.fillStyle = '#4a5bff'; g.strokeStyle = '#1e2580'; g.lineWidth = 2; g.beginPath(); g.arc(x + dx * r, y + dy * r, r * .58, 0, 7); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(x + dx * r - 3, y + dy * r - 3, 2.2, 0, 7); g.fill(); });
  }
  function drawGold(g, x, y, r, t) {
    g.save(); g.globalAlpha = .35 + .2 * Math.sin(t * 8); g.fillStyle = '#fff6a0'; g.beginPath(); g.arc(x, y, r * 1.7, 0, 7); g.fill(); g.restore();
    g.fillStyle = '#ffd21f'; g.strokeStyle = '#b07800'; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.beginPath(); g.arc(x - 4, y - 4, 3, 0, 7); g.fill();
  }
  function drawRotten(g, x, y, r, t) {
    g.fillStyle = '#6d6b2a'; g.strokeStyle = '#3a3410'; g.lineWidth = 2; g.beginPath(); g.ellipse(x, y, r * 1.05, r * .85, 0, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#8a4f2a'; g.beginPath(); g.arc(x - 4, y + 2, 4, 0, 7); g.arc(x + 5, y - 3, 3, 0, 7); g.fill();
    g.strokeStyle = 'rgba(120,150,40,.7)'; g.lineWidth = 2; for (let i = -1; i <= 1; i++) { g.beginPath(); g.moveTo(x + i * 7, y - r - 2); g.quadraticCurveTo(x + i * 7 + 4 * Math.sin(t * 6 + i), y - r - 9, x + i * 7, y - r - 16); g.stroke(); }
    g.fillStyle = '#222'; for (let i = 0; i < 2; i++) { const a = t * 7 + i * 3; g.beginPath(); g.arc(x + Math.cos(a) * r * 1.5, y + Math.sin(a * 1.3) * r * 1.1, 1.8, 0, 7); g.fill(); }
  }
  function gBerry(stage, ctx) {
    const W = 640, H = 400, cv = mkCanvas(stage, W, H), g = cv.getContext('2d');
    const pet = user() && activePet(); const img = pet ? petImg(pet.species, pet.color) : petImg('fluffkin', 'pink');
    const bg = document.createElement('canvas'); bg.width = W; bg.height = H; const b = bg.getContext('2d');
    let gr = b.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#7fd0ff'); gr.addColorStop(.7, '#e8fbff'); b.fillStyle = gr; b.fillRect(0, 0, W, H);
    b.fillStyle = '#fff59a'; b.beginPath(); b.arc(560, 60, 34, 0, 7); b.fill();
    b.fillStyle = '#fff'; [[90, 70], [300, 45], [450, 95]].forEach(([x, y]) => { b.beginPath(); b.arc(x, y, 20, 0, 7); b.arc(x + 22, y - 8, 24, 0, 7); b.arc(x + 46, y, 18, 0, 7); b.fill(); });
    b.fillStyle = '#8fdc6a'; b.beginPath(); b.ellipse(150, H - 20, 300, 120, 0, Math.PI, 0); b.fill(); b.fillStyle = '#6cc94c'; b.beginPath(); b.ellipse(520, H - 10, 280, 110, 0, Math.PI, 0); b.fill();
    for (let i = 0; i < 7; i++) { const x = 30 + i * 100, y = H - 70; b.fillStyle = '#3e9e3a'; b.beginPath(); b.arc(x, y, 26, 0, 7); b.arc(x + 24, y + 6, 22, 0, 7); b.fill(); b.fillStyle = '#ff3b55'; [[-8, -8], [10, -2], [22, 10], [-2, 8]].forEach(([dx, dy]) => { b.beginPath(); b.arc(x + dx, y + dy, 3.5, 0, 7); b.fill(); }); }
    b.fillStyle = '#4fb83a'; b.fillRect(0, H - 30, W, 30);
    let S;
    const reset = () => { S = { mode: 'play', bx: W / 2, tx: W / 2, items: [], fx: [], score: 0, lives: 3, time: 60, spawn: .5, el: 0, shake: 0, combo: 0, t: 0, squash: 0 }; };
    reset(); S.mode = 'title';
    const move = e => { const p = ctx.toLocal(cv, e); S.tx = clamp(p.x, 50, W - 50); };
    cv.addEventListener('pointerdown', move); cv.addEventListener('pointermove', move);
    const end = () => { if (S.mode !== 'play') return; S.mode = 'over'; gameOver(stage, ctx, { key: 'berry', score: S.score, rate: 4, cap: 600, sub: S.lives <= 0 ? 'Too many rotten berries! Yuck!' : 'Time\'s up!', again: () => reset() }); if (S.score >= 60) ctx.award('berry', '🍓', 'PixiePetz: Berry Bonanza Champ (60+)'); };
    const fxText = (x, y, s, c) => S.fx.push({ k: 't', x, y, s, c, life: 1 });
    const fxBits = (x, y, c, n) => { for (let i = 0; i < n; i++) S.fx.push({ k: 'p', x, y, vx: rnd(-140, 140), vy: rnd(-220, -60), c, life: rnd(.5, .9) }); };
    titleScreen(stage, { title: 'Berry Bonanza', icon: '🍓 🫐 🧺', how: 'Drag anywhere to move your basket.<br>🍓 = 1 &nbsp; 🫐 = 2 &nbsp; <b style="color:#ffd21f">● golden</b> = 5 &nbsp;·&nbsp; Avoid the <b>rotten</b> berries! 60 seconds.', start: () => reset() });
    ctx.raf(dt => {
      S.t += dt;
      if (S.mode === 'play') {
        S.el += dt; S.time -= dt; if (S.time <= 0) { S.time = 0; end(); }
        S.bx += (S.tx - S.bx) * Math.min(1, dt * 16);
        S.spawn -= dt;
        if (S.spawn <= 0) {
          S.spawn = Math.max(.3, .8 - S.el * .008) * rnd(.7, 1.3);
          const r = Math.random(), rotP = Math.min(.32, .14 + S.el * .003);
          const type = r < .05 ? 'gold' : r < .05 + rotP ? 'rot' : r < .7 ? 'straw' : 'blue';
          S.items.push({ type, x: rnd(30, W - 30), y: -20, vy: (110 + S.el * 3.2 + rnd(0, 70)) * (type === 'gold' ? 1.3 : 1), ph: rnd(0, 6), r: 13 });
        }
        for (const it of S.items) {
          it.y += it.vy * dt; it.x += Math.sin(S.t * 2.5 + it.ph) * 30 * dt;
          if (!it.dead && it.y > H - 92 && it.y < H - 62 && Math.abs(it.x - S.bx) < 52) {
            it.dead = true; S.squash = .2;
            if (it.type === 'rot') { S.lives--; S.combo = 0; S.shake = .35; ctx.sfx.splat(); fxBits(it.x, it.y, '#6d6b2a', 12); fxText(it.x, it.y - 20, 'YUCK!', '#6d6b2a'); if (S.lives <= 0) end(); }
            else {
              S.combo++; const v = { straw: 1, blue: 2, gold: 5 }[it.type] * (S.combo >= 10 ? 2 : 1); S.score += v;
              it.type === 'gold' ? ctx.sfx.sparkle() : ctx.sfx.tone(700 + Math.min(S.combo, 15) * 50, .07, { type: 'sine', vol: .15 });
              fxBits(it.x, it.y, { straw: '#ff3b55', blue: '#4a5bff', gold: '#ffd21f' }[it.type], 8); fxText(it.x, it.y - 20, '+' + v + (S.combo >= 10 ? ' x2!' : ''), '#fff');
            }
          }
          if (it.y > H + 20) { it.dead = true; if (it.type !== 'rot' && !it.caught) S.combo = 0; }
        }
        S.items = S.items.filter(i => !i.dead);
      }
      S.shake = Math.max(0, S.shake - dt); S.squash = Math.max(0, S.squash - dt);
      for (const f of S.fx) { f.life -= dt; if (f.k === 'p') { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 600 * dt; } else f.y -= 40 * dt; }
      S.fx = S.fx.filter(f => f.life > 0);
      // draw
      g.save(); if (S.shake) g.translate(rnd(-6, 6) * S.shake * 3, rnd(-6, 6) * S.shake * 3);
      g.drawImage(bg, 0, 0);
      for (const it of S.items) { if (it.type === 'straw') drawStraw(g, it.x, it.y, it.r); else if (it.type === 'blue') drawBlue(g, it.x, it.y, it.r); else if (it.type === 'gold') drawGold(g, it.x, it.y, it.r, S.t); else drawRotten(g, it.x, it.y, it.r, S.t); }
      const bx = S.bx, by = H - 70, sq = S.squash * 2;
      if (img.complete && img.naturalWidth) g.drawImage(img, bx - 34, by - 58 + sq * 10, 68, 68);
      g.fillStyle = '#c98a3e'; g.strokeStyle = '#7a4a14'; g.lineWidth = 3;
      g.beginPath(); g.moveTo(bx - 54 - sq * 8, by); g.lineTo(bx + 54 + sq * 8, by); g.lineTo(bx + 40, by + 44); g.lineTo(bx - 40, by + 44); g.closePath(); g.fill(); g.stroke();
      g.strokeStyle = '#a06a28'; g.lineWidth = 2; for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(bx - 54 + i * 3.5, by + i * 11); g.lineTo(bx + 54 - i * 3.5, by + i * 11); g.stroke(); }
      for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(bx + i * 15, by); g.lineTo(bx + i * 11, by + 44); g.stroke(); }
      g.fillStyle = '#e0a45a'; g.strokeStyle = '#7a4a14'; g.lineWidth = 3; g.beginPath(); g.ellipse(bx, by, 56 + sq * 8, 7, 0, 0, 7); g.fill(); g.stroke();
      for (const f of S.fx) {
        g.globalAlpha = Math.min(1, f.life * 2);
        if (f.k === 'p') { g.fillStyle = f.c; g.beginPath(); g.arc(f.x, f.y, 4, 0, 7); g.fill(); }
        else { g.font = '700 22px Fredoka, sans-serif'; g.textAlign = 'center'; g.lineWidth = 4; g.strokeStyle = 'rgba(0,0,0,.5)'; g.strokeText(f.s, f.x, f.y); g.fillStyle = f.c; g.fillText(f.s, f.x, f.y); }
        g.globalAlpha = 1;
      }
      g.restore();
      // HUD
      g.font = '700 22px Fredoka, sans-serif'; g.textAlign = 'left'; g.lineWidth = 5; g.strokeStyle = '#7a1030'; g.fillStyle = '#fff';
      g.strokeText('Score: ' + S.score, 14, 32); g.fillText('Score: ' + S.score, 14, 32);
      g.textAlign = 'center'; const tt = '⏱ ' + Math.ceil(S.time); g.strokeStyle = S.time < 10 ? '#c00' : '#1a4a8a'; g.strokeText(tt, W / 2, 32); g.fillText(tt, W / 2, 32);
      g.textAlign = 'right'; g.font = '22px sans-serif'; g.fillText('❤️'.repeat(Math.max(0, S.lives)) + '🖤'.repeat(3 - Math.max(0, S.lives)), W - 12, 32);
      if (S.combo >= 5 && S.mode === 'play') { g.textAlign = 'left'; g.font = '700 16px Fredoka, sans-serif'; g.strokeStyle = '#a05a00'; g.fillStyle = '#ffe14d'; const s = `Combo ${S.combo}${S.combo >= 10 ? ' — DOUBLE POINTS!' : ''}`; g.strokeText(s, 14, 56); g.fillText(s, 14, 56); }
    });
  }

  /* ================= GAME 2: GLOW MEMORY ================= */
  function gMemory(stage, ctx) {
    const ROUNDS = [{ c: 4, r: 3, t: 45 }, { c: 4, r: 4, t: 60 }, { c: 5, r: 4, t: 80 }];
    const root = document.createElement('div'); root.className = 'pp-mem'; stage.appendChild(root);
    root.innerHTML = `<div class="pp-memhud"><span class="r"></span><span class="tm"></span><span class="sc"></span></div><div class="pp-memgrid"></div><div class="pp-memstars">${'<i>✦</i>'.repeat(14)}</div>`;
    $$('.pp-memstars i', root).forEach(i => { i.style.left = rnd(0, 100) + '%'; i.style.top = rnd(0, 100) + '%'; i.style.animationDelay = rnd(0, 3) + 's'; });
    const grid = root.querySelector('.pp-memgrid');
    let S = null;
    const hud = () => { root.querySelector('.r').textContent = `Round ${S.round + 1}/3`; root.querySelector('.tm').textContent = `⏱ ${Math.ceil(S.time)}`; root.querySelector('.tm').classList.toggle('low', S.time < 10); root.querySelector('.sc').textContent = `Score: ${S.score}`; };
    const startRound = () => {
      const R = ROUNDS[S.round], pairs = R.c * R.r / 2;
      const combos = []; SP_KEYS.forEach(s => COL_KEYS.forEach(c => combos.push([s, c])));
      combos.sort(() => Math.random() - .5);
      let faces;
      if (S.round === 0) faces = SP_KEYS.slice().sort(() => Math.random() - .5).slice(0, pairs).map(s => [s, pick(COL_KEYS)]);
      else faces = combos.slice(0, pairs);
      const deck = faces.concat(faces).map((f, i) => ({ f, k: f.join('-'), i })).sort(() => Math.random() - .5);
      const cw = Math.min(120, (600 - (R.c - 1) * 10) / R.c), ch = Math.min(100, (340 - (R.r - 1) * 8) / R.r);
      grid.style.gridTemplateColumns = `repeat(${R.c}, ${cw}px)`; grid.style.gridAutoRows = ch + 'px';
      grid.innerHTML = deck.map((d, i) => `<div class="pp-card" data-i="${i}" data-k="${d.k}"><div class="pp-cin"><div class="pp-cback"><i></i></div><div class="pp-cface c-${d.f[1]}">${petSVG(d.f[0], d.f[1], 'happy', { noShadow: true })}</div></div></div>`).join('');
      S.time = R.t; S.open = []; S.left = pairs; S.lock = false; S.mode = 'play';
      // peek
      const cards = $$('.pp-card', grid);
      S.lock = true; S.peek = true; cards.forEach(c => c.classList.add('up'));
      ctx.sfx.whoosh();
      setTimeout(() => { if (!root.isConnected) return; cards.forEach(c => c.classList.remove('up')); S.lock = false; S.peek = false; }, 1500);
      hud();
    };
    const begin = () => { S = { round: 0, score: 0, time: 0, mode: 'play', streak: 0, moves: 0 }; startRound(); };
    grid.addEventListener('pointerdown', e => {
      const c = e.target.closest('.pp-card'); if (!c || !S || S.mode !== 'play' || S.lock || c.classList.contains('up')) return;
      c.classList.add('up'); ctx.sfx.tone(600 + S.open.length * 200, .06, { type: 'sine', vol: .15 }); S.open.push(c);
      if (S.open.length === 2) {
        const [a, b] = S.open; S.open = []; S.moves++;
        if (a.dataset.k === b.dataset.k) {
          S.streak++; S.score += 10 + Math.min(4, S.streak - 1) * 5; S.left--;
          setTimeout(() => { a.classList.add('match'); b.classList.add('match'); ctx.sfx.sparkle(); }, 250);
          if (S.streak > 1) { const r = b.getBoundingClientRect(), rr = root.getBoundingClientRect(); floatText(root, (r.left - rr.left) * root.offsetWidth / rr.width + 20, (r.top - rr.top) * root.offsetHeight / rr.height, `Streak x${S.streak}!`, 'stat'); }
          hud();
          if (!S.left) {
            S.mode = 'between'; const bonus = Math.ceil(S.time) * 2; S.score += bonus; hud();
            setTimeout(() => {
              if (!root.isConnected) return;
              if (S.round >= 2) { S.mode = 'over'; ctx.award('memory', '✨', 'PixiePetz: Glow Memory Master'); gameOver(stage, ctx, { key: 'memory', head: '✨ You Win! ✨', sub: `All 3 rounds cleared! Time bonus +${bonus}`, score: S.score, rate: 1.5, cap: 700, again: begin }); return; }
              ctx.sfx.win();
              const ov = overlay(stage, `<h1>Round ${S.round + 1} Clear!</h1><p>Time bonus: <b>+${bonus}</b></p><div class="pp-gscore">Score: <b>${S.score}</b></div><button class="pp-gbtn">Next Round ▶</button>`);
              ov.querySelector('.pp-gbtn').onclick = () => { ov.remove(); ctx.sfx.pop(); S.round++; startRound(); };
            }, 700);
          }
        } else {
          S.streak = 0; S.lock = true;
          setTimeout(() => { if (!root.isConnected) return; a.classList.add('no'); b.classList.add('no'); ctx.sfx.tone(200, .15, { type: 'triangle', vol: .15 }); }, 350);
          setTimeout(() => { if (!root.isConnected) return; a.classList.remove('up', 'no'); b.classList.remove('up', 'no'); S.lock = false; }, 900);
        }
      }
    });
    ctx.raf(dt => {
      if (!S || S.mode !== 'play' || S.peek) return;
      S.time -= dt; if (Math.ceil(S.time) !== Math.ceil(S.time + dt)) hud();
      if (S.time <= 0) { S.time = 0; S.mode = 'over'; hud(); gameOver(stage, ctx, { key: 'memory', head: '⏰ Time\'s Up!', sub: `You reached round ${S.round + 1}.`, score: S.score, rate: 1.5, cap: 700, again: begin }); }
    });
    titleScreen(stage, { title: 'Glow Memory', icon: '✨🃏✨', how: 'Tap the glowing cards to flip them and find matching pets.<br>Peek at the start — remember where they are! 3 rounds, beat the clock.', start: begin });
  }

  /* ================= GAME 3: FLUFFKIN FLAP ================= */
  function gFlap(stage, ctx) {
    const W = 640, H = 400, GROUND = H - 34, cv = mkCanvas(stage, W, H), g = cv.getContext('2d');
    const pet = user() && activePet();
    const col = pet ? pet.color : 'pink';
    const img = petImg('fluffkin', col), imgJoy = petImg('fluffkin', col, 'joy'), imgSad = petImg('fluffkin', col, 'hungry');
    const far = document.createElement('canvas'); far.width = W * 2; far.height = H; const f = far.getContext('2d');
    // far layer: mountains + castle
    f.fillStyle = '#c59ce8'; for (let k = 0; k < 2; k++) { f.beginPath(); f.moveTo(k * W, GROUND); for (let x = 0; x <= W; x += 80) f.lineTo(k * W + x, GROUND - 90 - 50 * Math.abs(Math.sin(x * .013))); f.lineTo(k * W + W, GROUND); f.fill(); }
    f.fillStyle = '#a27bd0'; const castle = x => { f.fillRect(x, GROUND - 150, 26, 150); f.fillRect(x + 40, GROUND - 120, 50, 120); f.fillRect(x + 104, GROUND - 170, 24, 170); [[x + 13, 150], [x + 116, 170]].forEach(([cx, h]) => { f.beginPath(); f.moveTo(cx - 18, GROUND - h); f.lineTo(cx, GROUND - h - 40); f.lineTo(cx + 18, GROUND - h); f.fill(); }); };
    castle(300); castle(300 + W);
    let S;
    const reset = () => { S = { mode: 'ready', y: H / 2, vy: 0, pillars: [], stars: [], fx: [], score: 0, spawn: 0, sx: 0, t: 0, rot: 0, squash: 0, dead: 0 }; };
    reset(); S.mode = 'title';
    const flap = () => {
      if (S.mode === 'ready') S.mode = 'play';
      if (S.mode !== 'play') return;
      S.vy = -330; S.squash = .15; ctx.sfx.tone(520, .09, { type: 'sine', slide: 820, vol: .14 });
      for (let i = 0; i < 3; i++) S.fx.push({ x: 140, y: S.y + 10, vx: rnd(-120, -40), vy: rnd(-20, 60), life: .5, c: '#fff' });
    };
    cv.addEventListener('pointerdown', e => { e.preventDefault(); flap(); });
    const die = () => {
      if (S.mode !== 'play') return;
      S.mode = 'dead'; S.dead = 0; ctx.sfx.hit(); ctx.sfx.lose(); S.vy = -200;
      if (S.score >= 10) ctx.award('flap', '🪽', 'PixiePetz: Fluffkin Flap Ace (10+)');
    };
    titleScreen(stage, { title: 'Fluffkin Flap', icon: '🪽☁️🍄', how: 'Tap anywhere to flap your Fluffkin\'s tiny wings!<br>Fly through the gaps in the Thornstalks. Grab ✨ stars for bonus points.', btn: 'Let\'s Fly!', start: () => reset() });
    ctx.raf(dt => {
      S.t += dt;
      const speed = 165 + Math.min(85, S.score * 4);
      if (S.mode === 'ready') { S.y = H / 2 + Math.sin(S.t * 4) * 10; }
      if (S.mode === 'play' || S.mode === 'dead') {
        S.vy += 1150 * dt; S.y += S.vy * dt;
        if (S.y < 18) { S.y = 18; S.vy = 0; }
      }
      if (S.mode === 'play') {
        S.sx += speed * dt;
        S.spawn -= dt;
        if (S.spawn <= 0) {
          S.spawn = 1.55;
          const gap = Math.max(118, 158 - S.score * 2.2);
          const gy = rnd(70 + gap / 2, GROUND - 40 - gap / 2);
          S.pillars.push({ x: W + 20, gy, gap, passed: false });
          if (Math.random() < .45) S.stars.push({ x: W + 20 + 32, y: gy + rnd(-gap / 4, gap / 4), got: false });
        }
        for (const p of S.pillars) {
          p.x -= speed * dt;
          if (!p.passed && p.x + 64 < 150 - 16) { p.passed = true; S.score++; ctx.sfx.coin(); }
          if (150 + 15 > p.x && 150 - 15 < p.x + 64 && (S.y - 15 < p.gy - p.gap / 2 || S.y + 15 > p.gy + p.gap / 2)) die();
        }
        for (const s of S.stars) {
          s.x -= speed * dt;
          if (!s.got && Math.hypot(s.x - 150, s.y - S.y) < 30) { s.got = true; S.score += 1; ctx.sfx.sparkle(); for (let i = 0; i < 10; i++) S.fx.push({ x: s.x, y: s.y, vx: rnd(-160, 160), vy: rnd(-160, 160), life: .6, c: '#ffe14d' }); S.fx.push({ txt: '+1 ✨', x: s.x, y: s.y - 10, vx: 0, vy: -50, life: 1, c: '#fff' }); }
        }
        S.pillars = S.pillars.filter(p => p.x > -80); S.stars = S.stars.filter(s => s.x > -30 && !s.got);
        if (S.y > GROUND - 16) { S.y = GROUND - 16; die(); }
      }
      if (S.mode === 'dead') {
        S.dead += dt; if (S.y > GROUND - 16) { S.y = GROUND - 16; S.vy = 0; }
        if (S.dead > .9 && !S.shown) { S.shown = true; S.mode = 'over'; gameOver(stage, ctx, { key: 'flap', score: S.score, rate: 12, cap: 600, sub: pick(['Bonk! Right into a Thornstalk.', 'Ouch! Fluffkins are bouncy, luckily.', 'So close! (maybe)']), again: () => reset() }); }
      }
      S.squash = Math.max(0, S.squash - dt);
      for (const p of S.fx) { p.life -= dt; p.x += p.vx * dt; p.y += p.vy * dt; } S.fx = S.fx.filter(p => p.life > 0);
      const tr = S.mode === 'play' || S.mode === 'dead' ? Math.max(-.5, Math.min(1.2, S.vy / 500)) : 0; S.rot += (tr - S.rot) * Math.min(1, dt * 10);
      // draw
      const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#5b4bd1'); gr.addColorStop(.5, '#ff8fc8'); gr.addColorStop(1, '#ffd59a'); g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 20; i++) { const x = (i * 97 - S.sx * .05) % W; g.fillRect((x + W) % W, (i * 53) % 140, 2, 2); }
      g.fillStyle = '#fff4b0'; g.beginPath(); g.arc(500, 120, 40, 0, 7); g.fill();
      const fx = -(S.sx * .2) % W; g.drawImage(far, fx, 0); g.drawImage(far, fx + W * 2, 0);
      g.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 4; i++) { const x = ((i * 220 - S.sx * .45) % (W + 200) + W + 200) % (W + 200) - 100, y = 60 + i * 40 % 120; g.beginPath(); g.arc(x, y, 18, 0, 7); g.arc(x + 20, y - 8, 22, 0, 7); g.arc(x + 42, y, 16, 0, 7); g.fill(); }
      for (const p of S.pillars) {
        const top = p.gy - p.gap / 2, bot = p.gy + p.gap / 2;
        [[0, top], [bot, GROUND]].forEach(([y0, y1]) => {
          g.fillStyle = '#3e9a4a'; g.strokeStyle = '#1f5a28'; g.lineWidth = 3; g.fillRect(p.x + 8, y0, 48, y1 - y0); g.strokeRect(p.x + 8, y0, 48, y1 - y0);
          g.fillStyle = '#2f7d3a'; for (let y = y0 + 10; y < y1 - 6; y += 22) { g.beginPath(); g.moveTo(p.x + 8, y); g.lineTo(p.x - 2, y + 6); g.lineTo(p.x + 8, y + 12); g.fill(); g.beginPath(); g.moveTo(p.x + 56, y + 8); g.lineTo(p.x + 66, y + 14); g.lineTo(p.x + 56, y + 20); g.fill(); }
        });
        // mushroom caps at gap edges
        [[top, -1], [bot, 1]].forEach(([y, s]) => {
          g.fillStyle = '#ff4d6d'; g.strokeStyle = '#9c1030'; g.lineWidth = 3; g.beginPath(); g.ellipse(p.x + 32, y, 40, 16, 0, s < 0 ? 0 : Math.PI, s < 0 ? Math.PI : Math.PI * 2); g.closePath(); g.fill(); g.stroke();
          g.fillStyle = '#fff'; [-20, 0, 20].forEach((dx, i) => { g.beginPath(); g.arc(p.x + 32 + dx, y - s * (i === 1 ? 9 : 5), 4, 0, 7); g.fill(); });
        });
      }
      for (const s of S.stars) { g.save(); g.translate(s.x, s.y); g.rotate(S.t * 2); g.fillStyle = '#ffe14d'; g.strokeStyle = '#c98f0c'; g.lineWidth = 2; g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 5 : 12; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke(); g.restore(); }
      g.fillStyle = '#5ac74a'; g.fillRect(0, GROUND, W, H - GROUND); g.fillStyle = '#48a83a'; for (let x = -(S.sx % 30); x < W; x += 30) { g.beginPath(); g.moveTo(x, GROUND); g.lineTo(x + 15, GROUND + 8); g.lineTo(x + 30, GROUND); g.fill(); }
      g.fillStyle = '#7a4a14'; g.fillRect(0, H - 8, W, 8);
      for (const p of S.fx) { g.globalAlpha = Math.min(1, p.life * 2); if (p.txt) { g.font = '700 20px Fredoka, sans-serif'; g.textAlign = 'center'; g.fillStyle = p.c; g.strokeStyle = '#7a4a14'; g.lineWidth = 4; g.strokeText(p.txt, p.x, p.y); g.fillText(p.txt, p.x, p.y); } else { g.fillStyle = p.c; g.beginPath(); g.arc(p.x, p.y, 3.5, 0, 7); g.fill(); } g.globalAlpha = 1; }
      const im = S.mode === 'dead' || S.mode === 'over' ? imgSad : S.squash > 0 ? imgJoy : img;
      g.save(); g.translate(150, S.y); g.rotate(S.rot * .6 + (S.mode === 'dead' ? S.dead * 8 : 0)); const sq = S.squash * 2;
      if (im.complete && im.naturalWidth) g.drawImage(im, -30 * (1 + sq), -32 * (1 - sq), 60 * (1 + sq), 60 * (1 - sq)); g.restore();
      g.textAlign = 'center'; g.font = '44px "Luckiest Guy", Fredoka, sans-serif'; g.lineWidth = 7; g.strokeStyle = '#5b2a8a'; g.fillStyle = '#fff';
      if (S.mode !== 'title') { g.strokeText(S.score, W / 2, 58); g.fillText(S.score, W / 2, 58); }
      if (S.mode === 'ready') { g.font = '28px "Luckiest Guy", Fredoka, sans-serif'; g.lineWidth = 6; const s = 'TAP TO FLAP!'; g.strokeText(s, W / 2, H / 2 + 80); g.fillText(s, W / 2, H / 2 + 80); }
    });
  }

  /* ================= WHEEL OF WISHES ================= */
  const PRIZES = [
    { l: '100', e: '💰', pp: 100, c: '#ff5fa2', w: 18 }, { l: '', e: '🍎', item: 'apple', c: '#ffd23f', w: 14 },
    { l: '250', e: '💰', pp: 250, c: '#4fc3ff', w: 13 }, { l: '', e: '😢', pp: 0, c: '#9b8cff', w: 12 },
    { l: '500', e: '💰', pp: 500, c: '#5fe08a', w: 8 }, { l: '', e: '🦆', item: 'duck', c: '#ff9a3d', w: 10 },
    { l: '50', e: '💰', pp: 50, c: '#ff6b6b', w: 21 }, { l: '1000', e: '⭐', pp: 1000, c: '#ffe14d', w: 4 }
  ];
  function wheel(page, ctx) {
    const main = shell('Wheel of Wishes', '', '/wheel');
    if (gate(main)) return;
    const seg = i => { const a0 = (i * 45 - 22.5) * Math.PI / 180, a1 = (i * 45 + 22.5) * Math.PI / 180; return `M0 0 L${(100 * Math.sin(a0)).toFixed(2)} ${(-100 * Math.cos(a0)).toFixed(2)} A100 100 0 0 1 ${(100 * Math.sin(a1)).toFixed(2)} ${(-100 * Math.cos(a1)).toFixed(2)}Z`; };
    const spun = daily().wheel === today();
    main.innerHTML = `<div class="pp-pghead"><h2>🎡 The Wheel of Wishes</h2><span>One FREE spin every day!</span></div>
      <div class="pp-wheelwrap">
        <div class="pp-wheel-area">
          <div class="pp-pointer">▼</div>
          <svg class="pp-wheel" viewBox="-110 -110 220 220"><circle r="108" fill="#5b2a8a"/>
            ${PRIZES.map((p, i) => `<path d="${seg(i)}" fill="${p.c}" stroke="#fff" stroke-width="2"/>`).join('')}
            ${PRIZES.map((p, i) => `<g transform="rotate(${i * 45})"><text y="-70" text-anchor="middle" font-size="20">${p.e}</text><text y="-48" text-anchor="middle" class="pp-wt">${p.l}</text></g>`).join('')}
            ${Array.from({ length: 16 }, (_, i) => `<circle cx="${(104 * Math.sin(i * Math.PI / 8)).toFixed(1)}" cy="${(-104 * Math.cos(i * Math.PI / 8)).toFixed(1)}" r="3.2" class="pp-bulb ${i % 2 ? 'b' : ''}"/>`).join('')}
            <circle r="20" fill="#ffe14d" stroke="#5b2a8a" stroke-width="4"/><text y="7" text-anchor="middle" font-size="18">✨</text></svg>
          <div class="pp-fxw"></div>
        </div>
        <div class="pp-wheel-side">
          <p class="pp-wmsg">${spun ? '🌙 The Wheel is resting! You already spun today. Come back tomorrow for another wish!' : 'Make a wish and give it a spin! Every slice is a surprise... (well, except the sad one).'}</p>
          <button class="gel-btn pink big pp-spin" ${spun ? 'disabled' : ''}>${spun ? 'Come back tomorrow!' : '✨ SPIN! ✨'}</button>
          <table class="pp-tbl pp-prizes"><tr><th colspan="2">Possible prizes</th></tr>
            <tr><td>💰</td><td>50, 100, 250 or 500 PP</td></tr><tr><td>⭐</td><td><b>1,000 PP JACKPOT!</b></td></tr><tr><td>🍎 🦆</td><td>A Glimmer Apple or Squeaky Duck</td></tr><tr><td>😢</td><td>Aww, shucks! Nothing.</td></tr></table>
        </div>
      </div>`;
    const wh = $('.pp-wheel', main), btn = $('.pp-spin', main), ptr = $('.pp-pointer', main);
    let rot = 0;
    btn.onclick = () => {
      if (daily().wheel === today()) return;
      const d = daily(); d.wheel = today(); ctx.store.set('daily', d);
      btn.disabled = true; btn.textContent = 'Spinning...';
      const tot = PRIZES.reduce((n, p) => n + p.w, 0); let r = Math.random() * tot, idx = 0;
      for (; idx < PRIZES.length; idx++) { r -= PRIZES[idx].w; if (r < 0) break; }
      idx = Math.min(idx, 7);
      const target = 360 * 6 + ((-idx * 45) % 360 + 360) % 360 + rnd(-16, 16);
      const start = rot, dur = 5000, t0 = performance.now(); let lastSeg = Math.floor((rot + 22.5) / 45);
      ctx.sfx.whoosh();
      ctx.raf((dt, now) => {
        const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 4);
        rot = start + (target - start) * e; wh.style.transform = `rotate(${rot}deg)`;
        const sg = Math.floor((rot + 22.5) / 45);
        if (sg !== lastSeg) { lastSeg = sg; ctx.sfx.tone(1300, .025, { type: 'square', vol: .06 }); ptr.classList.remove('tick'); void ptr.offsetWidth; ptr.classList.add('tick'); }
        if (t >= 1) { result(idx); return false; }
      });
    };
    const result = i => {
      const p = PRIZES[i]; const fx = $('.pp-fxw', main); const msg = $('.pp-wmsg', main);
      ctx.award('wheel', '🎡', 'PixiePetz: Made a Wish on the Wheel');
      if (p.item) { addItem(p.item); ctx.sfx.win(); msg.innerHTML = `🎉 You won a <b>${ITEMS[p.item].n}</b> ${p.e}! It's in your <a data-go="/inventory">inventory</a>.`; burst(fx, 130, 130, ['✨', p.e, '⭐'], 12); }
      else if (p.pp) { addPP(p.pp); p.pp >= 500 ? (ctx.sfx.win(), ctx.confetti(p.pp >= 1000 ? 120 : 60)) : ctx.sfx.coin(); msg.innerHTML = `${p.pp >= 1000 ? '⭐ <b>JACKPOT!!!</b> ⭐ ' : '🎉 '}You won <b>${fmt(p.pp)} Pixie Points</b>!`; burst(fx, 130, 130, ['💰', '✨', '⭐'], p.pp >= 500 ? 18 : 10); }
      else { ctx.sfx.lose(); msg.innerHTML = '😢 <b>Aww, shucks!</b> The wheel gives you... a sympathetic look. Better luck tomorrow!'; }
      btn.textContent = 'Come back tomorrow!';
      refreshChrome();
    };
  }

  /* ================= LUCKY MUSHROOM ================= */
  function mushroom(page, ctx) {
    const main = shell('Lucky Mushroom', '', '/mushroom');
    if (gate(main)) return;
    const done = daily().mush === today();
    main.innerHTML = `<div class="pp-pghead"><h2>🍄 The Lucky Mushroom Glade</h2><span>Free daily prize!</span></div>
      <div class="pp-glade ${done ? 'sleep' : ''}">
        ${Array.from({ length: 10 }, (_, i) => `<i class="pp-ff" style="left:${8 + i * 9}%;top:${15 + (i * 37) % 55}%;animation-delay:${-i * .7}s"></i>`).join('')}
        <div class="pp-trees"></div>
        <div class="pp-shroom">
          <svg viewBox="0 0 160 160"><ellipse cx="80" cy="150" rx="46" ry="7" fill="rgba(0,0,0,.25)"/>
            <path d="M60 92 Q56 140 64 148 L96 148 Q104 140 100 92Z" fill="#fff4dc" stroke="#7a4a14" stroke-width="4"/>
            <path d="M12 94 Q14 20 80 18 Q146 20 148 94 Q80 110 12 94Z" fill="#ff3d5a" stroke="#8a1028" stroke-width="4"/>
            <circle cx="50" cy="56" r="11" fill="#fff"/><circle cx="96" cy="44" r="13" fill="#fff"/><circle cx="122" cy="74" r="8" fill="#fff"/><circle cx="30" cy="82" r="6" fill="#fff"/><circle cx="80" cy="78" r="7" fill="#fff"/>
            <g class="pp-sface">${done ? '<path d="M68 124 q5 4 10 0 M84 124 q5 4 10 0" stroke="#2b1b3a" stroke-width="3" fill="none" stroke-linecap="round"/><text x="104" y="114" font-size="14" fill="#fff">z z</text>' :
        '<ellipse cx="71" cy="120" rx="4" ry="6" fill="#2b1b3a"/><ellipse cx="89" cy="120" rx="4" ry="6" fill="#2b1b3a"/><path d="M73 134 Q80 140 87 134" stroke="#2b1b3a" stroke-width="3" fill="none" stroke-linecap="round"/>'}</g></svg>
        </div>
        <div class="pp-gfx"></div>
        <div class="pp-glabel">${done ? '💤 The Lucky Mushroom is napping. Come back tomorrow!' : '👆 Tap the Lucky Mushroom 3 times!'}</div>
      </div>`;
    if (done) return;
    const sh = $('.pp-shroom', main), lab = $('.pp-glabel', main), fx = $('.pp-gfx', main);
    let taps = 0, fin = false;
    sh.addEventListener('pointerdown', () => {
      if (fin) return;
      taps++; ctx.sfx.tone(220 + taps * 120, .25, { type: 'sine', slide: 500 + taps * 200, vol: .25 });
      sh.classList.remove('squish'); void sh.offsetWidth; sh.classList.add('squish');
      burst(fx, 400, 130, ['✦', '·', '✧'], 4 + taps * 2);
      lab.textContent = ['', 'It\'s wiggling...', 'It\'s glowing!! One more!', ''][taps];
      if (taps >= 3) {
        fin = true; const d = daily(); d.mush = today(); ctx.store.set('daily', d);
        sh.classList.add('glow');
        C.timeout(() => {
          const r = Math.random();
          sh.classList.add('poof');
          if (r < .25) { ctx.sfx.tone(800, .4, { type: 'sawtooth', slide: 200, vol: .1 }); C.timeout(() => ctx.sfx.splat(), 200); lab.innerHTML = '🤧 <b>ACHOO!</b> The mushroom sneezed on you. That\'s it. That\'s the prize.'; burst(fx, 400, 130, ['💧', '💦'], 10); }
          else if (r < .45) { const it = pick(FOODS.slice(0, 6)); addItem(it.id); ctx.sfx.win(); lab.innerHTML = `🎁 A <b>${it.n}</b> ${it.e} popped out! (Added to your inventory)`; burst(fx, 400, 130, [it.e, '✨'], 12); }
          else { const v = pick([25, 50, 75, 100, 150, 200, 300]); addPP(v); ctx.sfx.coin(); C.timeout(() => ctx.sfx.sparkle(), 150); lab.innerHTML = `✨ The Lucky Mushroom gives you <b>${v} Pixie Points</b>! ✨`; burst(fx, 400, 130, ['💰', '✨', '⭐'], 14); }
          refreshChrome();
        }, 500);
      }
    });
  }

  /* ================= NEIGHBORHOOD ================= */
  function neighborhood(page, ctx) {
    const mine = user() ? pets() : [];
    const hugs = ctx.store.get('hugs', {});
    const main = shell('The Neighborhood', `<div class="pp-pghead"><h2>🏘️ The Neighborhood</h2><span>Meet pets from all over Glimmerglen!</span></div>
      ${mine.length ? `<div class="pp-invh">⭐ Your Pets</div><div class="pp-gal mine">${mine.map(p => `<div class="pp-gc" data-go="/mypet"><div class="pp-gpic">${petSVG(p.species, p.color, moodOf(p))}</div><b>${esc(p.name)}</b><small>${COLORS[p.color].n} ${SPECIES[p.species].n}</small><small class="own">owned by <u>${esc(user().name)}</u> (you!)</small></div>`).join('')}</div>` : ''}
      <div class="pp-invh">🌈 Pets in the Neighborhood</div>
      <div class="pp-gal">${NEIGHBORS.map((n, i) => `<div class="pp-gc" data-n="${i}"><div class="pp-gpic">${petSVG(n.sp, n.c, 'happy')}</div><b>${esc(n.n)}</b><small>${COLORS[n.c].n} ${SPECIES[n.sp].n}</small><small class="own">owned by <u>${esc(n.u)}</u></small><span class="pp-hugs">💗 ${(hugs[i] || 0) + 3 + i * 7 % 20}</span></div>`).join('')}</div>`, '/neighborhood');
    main.addEventListener('click', e => {
      const c = e.target.closest('[data-n]'); if (!c) return;
      const i = +c.dataset.n, n = NEIGHBORS[i];
      ctx.sfx.pop();
      const w = ctx.window({ title: `${n.u}'s Pet Page`, width: 300, cls: 'pp-win', html: `<div class="pp-wpp"><div class="pp-wpic pp-idle">${petSVG(n.sp, n.c, 'happy')}</div><div><b class="pp-wname">${esc(n.n)}</b><br><small>${COLORS[n.c].n} ${SPECIES[n.sp].n}<br>Age: ${n.age} days</small></div></div>
        <div class="pp-wq">"${esc(n.q)}"<br><small>— ${esc(n.u)}</small></div><button class="xp-btn pp-hug">💗 Send a Hug</button>` });
      w.body.querySelector('.pp-hug').onclick = () => {
        const h = ctx.store.get('hugs', {}); h[i] = (h[i] || 0) + 1; ctx.store.set('hugs', h);
        giggle(); w.body.querySelector('.pp-wpic').innerHTML = petSVG(n.sp, n.c, 'joy');
        w.body.querySelector('.pp-hug').textContent = '💗 Hug sent! (' + h[i] + ')';
        c.querySelector('.pp-hugs').textContent = '💗 ' + (h[i] + 3 + i * 7 % 20);
        if (Object.values(h).reduce((a, b) => a + b, 0) >= 5) ctx.award('hugs', '💗', 'PixiePetz: Good Neighbor (5 hugs)');
      };
    });
  }

  /* ================= MESSAGE BOARD ================= */
  const avatarFor = u => { const n = NEIGHBORS.find(x => x.u === u); return n ? petSVG(n.sp, n.c, 'happy', { noShadow: true }) : petSVG('fluffkin', 'blue', 'happy', { noShadow: true }); };
  function board(page, ctx) {
    const rep = ctx.store.get('replies', {});
    shell('Message Boards', `<div class="pp-pghead"><h2>💬 Glimmerglen Chat Boards</h2><span>Be nice! No spamming! No asking for passwords!</span></div>
      <table class="pp-board"><tr><th>Topic</th><th>Started by</th><th>Replies</th><th>Last post</th></tr>
      ${THREADS.map((t, i) => { const n = t.posts.length - 1 + (rep[i] || []).length; const last = (rep[i] || []).length ? user()?.name || 'you' : t.posts[t.posts.length - 1][0]; return `<tr data-go="/board/${i}"><td><span class="pp-ticon">${i < 2 ? '🔥' : '📄'}</span><a>${esc(t.t)}</a></td><td>${esc(t.posts[0][0])}</td><td class="c">${n}</td><td><small>by ${esc(last)}</small></td></tr>`; }).join('')}
      </table><p class="pp-small">💡 Tip: tap a topic to read it. Moderated by the Pixie Council.</p>`, '/board');
  }
  function thread(page, ctx) {
    const i = parseInt(ctx.path.split('/')[2], 10);
    const t = THREADS[i];
    if (!t) { shell('Message Boards', box('Oops!', '<p>That thread was eaten by a hungry Mossbit. <a data-go="/board">Back to boards</a></p>'), '/board'); return; }
    const draw = () => {
      const rep = ctx.store.get('replies', {})[i] || [];
      const u = user(), p = u && activePet();
      const posts = t.posts.map(([who, txt], k) => `<div class="pp-post"><div class="pp-pav"><i>${avatarFor(who)}</i><b>${esc(who)}</b><small>Posts: ${(who.length * 137 + who.charCodeAt(0) * 7) % 900 + 12}</small></div><div class="pp-ptxt"><small>Posted ${k === 0 ? 'Nov 30, 2002' : 'Dec ' + (k + 1) + ', 2002'}</small><p>${esc(txt)}</p></div></div>`).join('') +
        rep.map(r => `<div class="pp-post me"><div class="pp-pav"><i>${r.sp ? petSVG(r.sp, r.c, 'happy', { noShadow: true }) : '🙂'}</i><b>${esc(r.u)}</b><small>Newbie</small></div><div class="pp-ptxt"><small>Posted just now-ish</small><p>${esc(r.s)}</p></div></div>`).join('');
      const main = shell('Boards: ' + t.t, `<div class="pp-pghead"><h2>💬 ${esc(t.t)}</h2><a class="pp-back" data-go="/board">&laquo; All topics</a></div>
        <div class="pp-thread">${posts}</div>
        <div class="pp-replybox">${u ? `<b>Post a reply:</b> <div class="pp-reps">${REPLIES.map(r => `<button class="xp-btn">${esc(r)}</button>`).join('')}</div>` : '<b>Join PixiePetz to post replies!</b> <a data-go="/">Join now &raquo;</a>'}</div>`, '/board');
      $$('.pp-reps button', main).forEach(b => b.onclick = () => {
        const all = ctx.store.get('replies', {}); all[i] = (all[i] || []).concat({ u: u.name, s: b.textContent, sp: p && p.species, c: p && p.color }).slice(-6); ctx.store.set('replies', all);
        ctx.sfx.imMsg(); draw();
        C.timeout(() => { const v = PAGE.querySelector('.pp-post.me:last-of-type'); if (v) v.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 50);
      });
    };
    draw();
  }

  /* ================= NEWS ================= */
  function news(page, ctx) {
    shell('News', `<div class="pp-pghead"><h2>📰 The Glimmerglen Times</h2><span>All the news that's fit to sparkle</span></div>
      ${NEWS.map(n => `<div class="pp-news"><div class="pp-nemo">${n[1]}</div><div><h3>${esc(n[2])}</h3><small>${n[0]} &middot; posted by <b>The Pixie Council</b></small><p>${esc(n[3])}</p></div></div>`).join('')}
      <div class="pp-uc"><span class="under-construction"><span>🚧 Pet Show page UNDER CONSTRUCTION 🚧</span></span></div>`, '/news');
  }

  /* ================= REGISTER ================= */
  const W8 = fn => (page, ctx) => { C = ctx; PAGE = page; fn(page, ctx); };
  Web.registerSite({
    id: 'pixiepetz',
    domain: 'pixiepetz.net',
    title: 'PixiePetz.net - Adopt a Magical Pet!',
    favicon: '🥚',
    bookmark: { label: 'PixiePetz', order: 4 },
    width: 800,
    stickerCount: 9,
    blurb: 'Adopt, feed and play with your very own magical virtual pet!',
    keywords: 'pets,virtual pet,adopt,pixie,glimmerglen,games,points,fluffkin,shop,feed,berry,memory,flap,wheel',
    pages: {
      '/': W8(home),
      '/adopt': W8(adopt),
      '/mypet': W8(mypet),
      '/shop/food': W8(shop('food')),
      '/shop/toys': W8(shop('toys')),
      '/inventory': W8(inventory),
      '/games': W8(games),
      '/games/berry': W8(gamePage('berry', 'Berry Bonanza', '🍓 Drag your basket left and right to catch berries. 10 in a row = DOUBLE POINTS! Every point = 4 PP.', 600, gBerry, 'linear-gradient(#ff7aa8,#ff3b55)')),
      '/games/memory': W8(gamePage('memory', 'Glow Memory', '✨ Find all the matching pets before time runs out. Streaks give bonus points!', 700, gMemory, 'linear-gradient(#3a2a8a,#140c40)')),
      '/games/flap': W8(gamePage('flap', 'Fluffkin Flap', '🪽 Tap to flap! Every Thornstalk you pass = 12 PP. Your Fluffkin matches your active pet\'s color!', 600, gFlap, 'linear-gradient(#5b4bd1,#ff8fc8)')),
      '/wheel': W8(wheel),
      '/mushroom': W8(mushroom),
      '/neighborhood': W8(neighborhood),
      '/board': W8(board),
      '/board/*': W8(thread),
      '/news': W8(news)
    }
  });
})();
