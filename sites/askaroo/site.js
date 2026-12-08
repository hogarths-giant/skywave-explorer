/* Askaroo! — the browser's home page. A circa-2001 kids' search portal parody: a "type your
   question" box with the mascot beside it, a dense category directory (bold category links with
   tiny subcategory links), Cool Sites of the Day, weather, poll, hit counter. */
(function () {
  const JOKES = [
    ['Why did the computer go to the doctor?', 'It had a virus!'],
    ['What do you call a dinosaur that is sleeping?', 'A dino-snore!'],
    ['Why was the math book sad?', 'It had too many problems.'],
    ['What do you get when you cross a snowman and a vampire?', 'Frostbite!'],
    ['Why did the cookie go to the nurse?', 'Because it felt crummy!'],
    ['What has ears but cannot hear?', 'A cornfield!'],
    ['Why can\'t you trust an atom?', 'They make up everything!']
  ];
  const FACTS = [
    'A group of flamingos is called a "flamboyance"!',
    'Octopuses have THREE hearts.',
    'Honey never spoils. Archaeologists found 3000-year-old honey that was still good!',
    'A day on Venus is longer than a year on Venus.',
    'Sea otters hold hands when they sleep so they don\'t float away.',
    'Bananas are berries, but strawberries aren\'t!'
  ];
  // Directory: drill-down categories. Each category/subcategory is a canned keyword search.
  // `at` = cross-listed subcategories from another category (shown with an "@", portal-style).
  const CATS = [
    { id: 'games', t: 'Games & Arcade', ic: 'joy', q: 'games', subs: [['Flash Games', 'flash'], ['Puzzles', 'puzzle'], ['Memory Games', 'memory'], ['Arcade', 'arcade']], at: [['arts', 'Dress Up']] },
    { id: 'animals', t: 'Animals & Pets', ic: 'paw', q: 'pets', subs: [['Virtual Pets', 'virtual pet'], ['Penguins', 'penguin'], ['Frogs', 'frog'], ['Ponies', 'pony']], at: [] },
    { id: 'toons', t: 'Toons, TV & Movies', ic: 'tv', q: 'tv', subs: [['Cartoons', 'cartoons'], ['TV Shows', 'shows'], ['Toon Maker', 'toon maker']], at: [['games', 'Flash Games']] },
    { id: 'arts', t: 'Arts & Style', ic: 'paint', q: 'dress up', subs: [['Dress Up', 'dress up'], ['Fashion', 'fashion'], ['Painting', 'paint'], ['Music', 'music']], at: [] },
    { id: 'homework', t: 'Homework Help', ic: 'book', q: 'learning', subs: [['Reading', 'letters'], ['Spelling', 'spelling'], ['Math', 'counting'], ['Science', 'science']], at: [] },
    { id: 'web', t: 'Around the Web', ic: 'globe', q: 'virtual world', subs: [['Virtual Worlds', 'virtual world'], ['Chat', 'chat'], ['Cooking', 'cake'], ['Gross Stuff', 'gross']], at: [['animals', 'Penguins']] }
  ];
  const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const catById = id => CATS.find(c => c.id === id);
  const subBySlug = (c, sl) => c.subs.find(([t]) => slug(t) === sl);
  const ASKED = ['Where can I adopt a virtual pet?', 'How do penguins go sledding?', 'Where can I bake a cake?', 'What is the grossest game?', 'Where can I play dress up?'];
  const TOP_SEARCHES = ['slime', 'penguins', 'dress up', 'cake', 'virtual pet', 'cartoons', 'frog'];
  const CITY = 'Kangaroo Valley';
  // question words kids type that shouldn't count as matches
  const STOP = new Set('a an the is are am was do does did can could i me my you your we how what where when why who which to of in on at for and or with about it its be get find there any some want like lets let'.split(' '));

  function dayIndex(n) { const d = new Date(); return (d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % n; }
  function weekIndex(n) { return Math.floor(Date.now() / 6048e5) % n; }
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const sq = q => '/search?q=' + encodeURIComponent(q);

  function directory() {
    return Object.values(Web.sites).filter(s => s.id !== 'askaroo' && !s.hidden)
      .sort((a, b) => (a.bookmark?.order ?? 99) - (b.bookmark?.order ?? 99));
  }
  const hay = s => (s.title + ' ' + (s.blurb || '') + ' ' + (s.keywords || '') + ' ' + s.domain).toLowerCase();
  const terms = q => q.toLowerCase().split(/\W+/).filter(w => w.length > 1 && !STOP.has(w))
    .map(w => w.length > 4 && w.endsWith('s') ? w.slice(0, -1) : w);
  function matches(sites, q) {
    const words = terms(q);
    return sites.map(s => ({ s, score: words.reduce((n, w) => n + (hay(s).includes(w) ? 1 : 0), 0) }))
      .filter(r => r.score > 0).sort((a, b) => b.score - a.score).map(r => r.s);
  }
  // the most recently added site (highest bookmark order) gets a blinking NEW!
  const newest = sites => sites.reduce((m, s) => (s.bookmark?.order ?? 0) > (m?.bookmark?.order ?? -1) ? s : m, null);
  const label = s => s.bookmark?.label || s.title;

  /* ---------- clip-art (inline SVG, flat fills, thick outlines) ---------- */
  const ROO = `<svg class="ak-roo" viewBox="0 0 64 64" width="56" height="56" aria-hidden="true">
    <g stroke="#000" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" fill="#c8762e">
      <path d="M20 44 C10 48 4 54 1 62 L9 62 C12 56 16 53 24 51 Z"/>
      <path d="M22 53 C13 45 16 28 28 24 C37 22 41 31 41 41 C41 51 34 57 22 53 Z"/>
      <ellipse cx="33" cy="42" rx="6" ry="9" fill="#ffd9a0"/>
      <path d="M28 46 Q33 51 38 46" fill="none"/>
      <path d="M26 53 L49 57 L49 62 L22 62 Z"/>
      <path d="M27 27 L31 18 L41 20 L39 30 Z" stroke="none"/>
      <path d="M36 32 L45 33 L44 37" fill="none"/>
      <path d="M31 11 L28 0 L36 8 Z"/><path d="M37 9 L40 0 L42 10 Z"/>
      <ellipse cx="46" cy="19" rx="8" ry="5"/>
      <ellipse cx="37" cy="16" rx="9" ry="8"/>
      <path d="M40 19 L46 19 L46 24 Z" stroke="none"/>
    </g>
    <circle cx="40" cy="14" r="2.2" fill="#000"/><circle cx="40.7" cy="13.3" r=".8" fill="#fff"/>
    <circle cx="53" cy="17.5" r="2" fill="#000"/>
    <path d="M47 22 Q50 24 52 21" fill="none" stroke="#000" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`;
  const ICON = {
    joy: '<rect x="2" y="7" width="20" height="11" rx="3" fill="#cc0000"/><path d="M6 10v5M3.5 12.5h5" stroke="#fff" stroke-width="2"/><circle cx="16" cy="11" r="1.6" fill="#ffcc00"/><circle cx="19" cy="14" r="1.6" fill="#ffcc00"/>',
    paw: '<ellipse cx="12" cy="16" rx="5" ry="4" fill="#996633"/><circle cx="6" cy="10" r="2.3" fill="#996633"/><circle cx="10" cy="6.5" r="2.3" fill="#996633"/><circle cx="14.5" cy="6.5" r="2.3" fill="#996633"/><circle cx="18.5" cy="10" r="2.3" fill="#996633"/>',
    tv: '<rect x="2" y="6" width="20" height="14" fill="#666"/><rect x="5" y="9" width="11" height="8" fill="#33ccff"/><path d="M8 2l4 4 4-4" fill="none" stroke="#000" stroke-width="1.5"/><circle cx="19" cy="11" r="1.3" fill="#ffcc00"/>',
    paint: '<path d="M12 3C6 3 2 7 2 12s4 9 9 9c2 0 2-2 1-3s0-3 2-3h3c3 0 5-2 5-5 0-4-4-7-10-7z" fill="#ffcc66"/><circle cx="7" cy="11" r="1.8" fill="#cc0000"/><circle cx="10" cy="7" r="1.8" fill="#0033cc"/><circle cx="15" cy="7" r="1.8" fill="#009900"/>',
    book: '<path d="M3 4h8v16H3z" fill="#0033cc"/><path d="M13 4h8v16h-8z" fill="#3399ff"/><path d="M11 4h2v16h-2z" fill="#fff"/>',
    globe: '<circle cx="12" cy="12" r="9" fill="#3399ff"/><path d="M7 7c3 0 3 3 5 3s1 4-2 4-1 4-3 4M15 4c0 3 3 2 4 5s-2 3-1 6" fill="#33cc33"/>'
  };
  const icon = k => `<svg class="ak-ico" viewBox="0 0 24 24" width="22" height="22"><g stroke="#000" stroke-width="1.5">${ICON[k]}</g></svg>`;
  const WX = {
    sun: `<svg class="ak-sun" viewBox="0 0 24 24" width="22" height="22"><g stroke="#000" stroke-width="1.5"><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" stroke="#ff9900" stroke-width="2.5"/><circle cx="12" cy="12" r="5.5" fill="#ffee00"/></g></svg>`,
    cloud: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 18h14a4 4 0 0 0 0-8 5 5 0 0 0-9.5-1A4 4 0 0 0 5 18z" fill="#fff" stroke="#000" stroke-width="1.5"/></svg>`,
    part: `<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="9" cy="8" r="5" fill="#ffee00" stroke="#000" stroke-width="1.5"/><path d="M6 20h13a3.5 3.5 0 0 0 0-7 4.5 4.5 0 0 0-8.5-1A3.5 3.5 0 0 0 6 20z" fill="#fff" stroke="#000" stroke-width="1.5"/></svg>`,
    rain: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 14h14a4 4 0 0 0 0-8 5 5 0 0 0-9.5-1A4 4 0 0 0 5 14z" fill="#ccc" stroke="#000" stroke-width="1.5"/><g class="ak-drops" stroke="#0066ff" stroke-width="2"><path d="M7 16l-1 3M12 16l-1 3M17 16l-1 3"/></g></svg>`
  };

  /* ---------- shared chrome ---------- */
  // Full header (logo row + Roo's question box) on the "ask" pages; a compact one elsewhere.
  function header(q, compact) {
    const d = new Date();
    const date = d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) + ', 2003';
    const logo = `<td class="ak-logo" data-go="/"><div class="ak-word">Ask<span>a</span><span>r</span><span>o</span><span>o</span><i>!</i></div><div class="ak-tag">for KIDS</div></td>`;
    if (compact) return `
      <table class="ak-head ak-chead" cellspacing="0"><tr>
        ${logo}
        <td class="ak-csearch"><form class="ak-search"><input type="text" class="ak-q" placeholder="Ask Roo a question..." value="${esc(q || '')}" autocomplete="off"><button type="submit" class="ak-go">Ask!</button></form></td>
      </tr></table>`;
    return `
      <table class="ak-head" cellspacing="0"><tr>
        ${logo}
        <td class="ak-util"><u data-go="/parents">Parents</u> | <u data-go="/teachers">Teachers</u> | <u class="ak-pop" data-pop="help">Help</u><br><b>${date}</b></td>
      </tr></table>
      <div class="ak-ask">
        ${ROO}
        <div class="ak-bubble">
          <b>Hi! I'm Roo.</b> Type your question and click <b>Ask!</b>
          <form class="ak-search">
            <input type="text" class="ak-q" placeholder="Where can I play games?" value="${esc(q || '')}" autocomplete="off">
            <button type="submit" class="ak-go">Ask!</button>
          </form>
          <div class="ak-eg"><b>Kids are asking:</b> ${ASKED.slice(0, 3).map(t => `<u data-go="${sq(t)}">${t}</u>`).join(' &nbsp;')}</div>
        </div>
      </div>`;
  }
  function navbar() {
    const items = [['Ask Roo', '/', 'r'], ['Directory', '/dir', 'b'], ['Games', '/dir/games', 'g'], ['Pets', '/dir/animals', 'y'],
      ['Toons', '/dir/toons', 'r'], ['Homework', '/dir/homework', 'b'], ['Site Map', '/sitemap', 'g']];
    return `<div class="ak-nav">${items.map(([t, g, c]) => `<span class="ak-nb ${c}" data-go="${g}">${t}</span>`).join('')}</div>`;
  }
  function crumbs(trail) {
    return `<div class="ak-crumbs"><u data-go="/">Askaroo!</u> ${trail.map(([t, g]) => '&gt; ' + (g ? `<u data-go="${g}">${t}</u>` : `<b>${t}</b>`)).join(' ')}</div>`;
  }
  function footer(ctx) {
    return `
      <div class="ak-foot">
        <hr>
        <div class="ak-textnav">[ <u data-go="/">Home</u> | <u data-go="/dir">Directory</u> | <u data-go="/">Ask Roo</u> | <u data-go="/suggest">Suggest a Site</u> | <u data-go="/sitemap">Site Map</u> | <u data-go="/parents">Parents</u> | <u class="ak-pop" data-pop="help">Help</u> ]</div>
        <div class="ak-badges">
          <span class="ak-88 b1"><b>ASKAROO!</b><i>KIDS SAFE</i></span>
          <span class="ak-88 b2"><b>800x600</b><i>best viewed</i></span>
          <span class="ak-88 b3"><b>&#9829; LINK</b><i>TO US!</i></span>
          <span class="ak-88 b4"><b>SkyWave</b><i>EXPLORER 6</i></span>
          <span class="ak-cnt">You are visitor #<br>${ctx.counter(48211)}</span>
        </div>
        <div class="ak-legal">Copyright &copy; 2003 Askaroo Inc. All Rights Reserved. <u class="ak-pop" data-pop="privacy">Privacy Policy</u> | <u class="ak-pop" data-pop="mail">E-mail the Webmaster</u><br>Every site is checked by a real grown-up! Best viewed at 800x600 in SkyWave Explorer 6.0.</div>
      </div>`;
  }
  // little pop-up windows, like window.open() did
  const POPS = {
    help: ['Askaroo! Help', `<p><b>How do I use Askaroo!?</b></p><p>1. Type a question in Roo's box, like <i>"Where can I play dress up?"</i></p><p>2. Click <b>Ask!</b></p><p>3. Roo shows you answers. Click one to go there!</p><p>You can also look around the <b>Directory</b>. Click a category, then a smaller category, until you find a cool site.</p>`],
    privacy: ['Privacy Policy', `<p><b>Askaroo! Privacy Policy</b> (last updated 3/14/2003)</p><p>Askaroo! does not collect your name, address, phone number or e-mail. Ever!</p><p>Askaroo! uses "cookies" to remember your weather city and how you voted in the poll. Cookies are tiny text files. They are not the yummy kind.</p><p>Questions? Ask a grown-up to e-mail the webmaster.</p>`],
    mail: ['E-mail the Webmaster', `<p>To: <u>webmaster@askaroo.com</u></p><p>Ask a grown-up to help you write an e-mail! The webmaster answers e-mail every Tuesday.</p>`],
    jokes: ['More Jokes!', JOKES.map(([q, a]) => `<p><b>Q:</b> ${q}<br><b>A:</b> <span style="color:#cc0000">${a}</span></p>`).join('<hr>')]
  };
  function wireCommon(page, ctx) {
    const inp = page.querySelector('.ak-q');
    page.querySelector('.ak-search').addEventListener('submit', e => {
      e.preventDefault(); const v = inp.value.trim(); inp.blur();
      if (v) { ctx.sfx.click(); ctx.go(sq(v)); } else { ctx.sfx.error(); ctx.toast('Type a question for Roo first!'); }
    });
    page.addEventListener('click', e => {
      // remember clicked sites so their links turn "visited" purple
      const a = e.target.closest('[data-dom]');
      if (a) { const v = ctx.store.get('visited', []); if (!v.includes(a.dataset.dom)) { v.push(a.dataset.dom); ctx.store.set('visited', v); } }
      const p = e.target.closest('.ak-pop');
      if (p && POPS[p.dataset.pop]) { ctx.sfx.click(); const [title, html] = POPS[p.dataset.pop]; ctx.window({ title, html: `<div class="ak-popbody">${html}</div>`, width: 320, cls: 'site-askaroo' }); }
    });
    page.querySelectorAll('[data-go]').forEach(el => {
      const g = el.dataset.go; el.addEventListener('pointerenter', () => ctx.setStatus('http://www.' + (g.includes('.com') || g.includes('.net') || g.includes('.org') ? g : 'askaroo.com' + g)));
    });
  }
  const vis = (ctx, s) => ctx.store.get('visited', []).includes(s.domain) ? ' vis' : '';
  const box = (cls, title, body, color) => `<div class="ak-box ${cls}"><div class="ak-bt ${color || ''}">${title}</div><div class="ak-bb">${body}</div></div>`;
  const siteRow = (ctx, s, nw) => `<div class="ak-site" data-go="${s.domain}/" data-dom="${s.domain}"><span class="ak-fav">${s.favicon}</span><div><a class="ak-a${vis(ctx, s)}">${esc(label(s))}</a>${s === nw ? ' <b class="ak-new ak-blink">NEW!</b>' : ''} <small>- ${esc(s.blurb || '')}</small></div></div>`;
  const listing = (ctx, s, nw) => `
    <div class="ak-result" data-go="${s.domain}/" data-dom="${s.domain}">
      <span class="ak-fav">${s.favicon}</span> <a class="ak-a${vis(ctx, s)}">${esc(s.title)}</a>${s === nw ? ' <b class="ak-new ak-blink">NEW!</b>' : ''} - ${esc(s.blurb || '')}
      <cite>http://www.${s.domain}/</cite>
    </div>`;
  const shell = (ctx, body, q, compact, cls) => `<div class="ak-wrap ${cls || ''}">${header(q, compact)}${navbar()}${body}${footer(ctx)}</div>`;

  /* ---------- home ---------- */
  function home(page, ctx) {
    const sites = directory();
    const nw = newest(sites);
    const pick = sites.length ? sites[weekIndex(sites.length)] : null;
    const j = JOKES[dayIndex(JOKES.length)];
    const city = ctx.store.get('city', CITY);
    const seed = [...city].reduce((a, c) => a + c.charCodeAt(0), 0) + dayIndex(97);
    const kinds = ['sun', 'part', 'rain', 'cloud', 'sun'];
    const fc = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((d, i) => ({ d, k: kinds[(seed + i * 3) % 5], t: 55 + (seed * (i + 3)) % 30 }));
    // "Cool Sites of the Day": newest first, then a daily rotation of the rest
    const rest = sites.filter(s => s !== nw); const off = dayIndex(rest.length || 1);
    const cool = (nw ? [nw] : []).concat(rest.slice(off), rest.slice(0, off));

    page.innerHTML = shell(ctx, `
        <table class="ak-cols" cellspacing="0"><tr>
          <td class="ak-mid">
            <div class="ak-dirhead"><b>Askaroo! Kids' Directory</b> <small>${sites.length} cool sites checked by grown-ups &bull; <u data-go="/dir">More categories &raquo;</u></small></div>
            <table class="ak-dir" cellspacing="0">${[0, 2, 4].map(r => `<tr>${CATS.slice(r, r + 2).map(c => `
              <td>${icon(c.ic)}<div><a class="ak-cat" data-go="/dir/${c.id}">${c.t}</a> <small class="ak-n">(${matches(sites, c.q).length})</small><div class="ak-subs">${c.subs.map(([st]) => `<u data-go="/dir/${c.id}/${slug(st)}">${st}</u>`).join(', ')}...</div></div></td>`).join('')}</tr>`).join('')}
            </table>
            ${box('ak-cool', 'Cool Sites of the Day', `<div class="ak-list">${cool.map(s => siteRow(ctx, s, nw)).join('')}</div>`, 'red')}
            <table class="ak-pair" cellspacing="0"><tr>
              <td>${box('ak-joke', 'Joke of the Day', `<p><b>Q:</b> ${j[0]}</p><p class="ak-punch"><b>A:</b> ${j[1]}</p><button class="ak-btn ak-reveal">Tell me!</button> <u class="ak-pop" data-pop="jokes">More jokes</u>`, 'green')}</td>
              <td>${box('ak-fact', 'Did You Know?', `<p>${FACTS[dayIndex(FACTS.length)]}</p><u class="ak-more">Another fact &raquo;</u>`, 'blue')}</td>
            </tr></table>
          </td>
          <td class="ak-right">
            ${pick ? box('ak-pick', 'Kids\' Pick of the Week', `<div class="ak-site" data-go="${pick.domain}/" data-dom="${pick.domain}"><span class="ak-fav">${pick.favicon}</span><div><a class="ak-a${vis(ctx, pick)}">${esc(label(pick))}</a><small>${esc(pick.blurb || '')}</small><small class="ak-stars">&#9733;&#9733;&#9733;&#9733;&#9733; Roo says: Hop on over!</small></div></div>`, 'yellow') : ''}
            ${box('ak-weather', 'My Weather', `
              <div class="ak-city"><b>${esc(city)}</b> <u class="ak-chg">change</u></div>
              <table class="ak-wx" cellspacing="0"><tr>${fc.map(f => `<td><small>${f.d}</small>${WX[f.k]}<b>${f.t}&deg;</b></td>`).join('')}</tr></table>`, 'blue')}
            ${box('ak-poll', 'Kid Poll', `<p>What's the BEST after-school snack?</p><div class="ak-opts"></div>`, 'red')}
            ${box('ak-top', 'Top Searches', `<ol>${TOP_SEARCHES.slice(0, 5).map(t => `<li data-go="${sq(t)}"><u>${t}</u></li>`).join('')}</ol>`, 'green')}
            ${box('ak-news', 'Know a cool site?', `<p>Tell Roo about it! If a grown-up says OK, we'll add it to Askaroo!</p><button class="ak-btn" data-go="/suggest">Suggest a Site</button>`, 'yellow')}
          </td>
        </tr></table>
        <div class="ak-ticker"><b class="ak-blink">NEW!</b><marquee scrollamount="3">${nw ? `&#9733; ${esc(label(nw))} just opened! ${esc(nw.blurb || '')} ` : ''}&#9733; Adopt a Pixie Pet today! &#9733; Snowball Island is open for sledding! &#9733; Slime somebody on SlimeTime! &#9733; Don't forget to sign our guestbook! &#9733;</marquee></div>`, '');
    wireCommon(page, ctx);

    page.querySelector('.ak-reveal').onclick = (e) => { ctx.sfx.boing(); e.target.remove(); page.querySelector('.ak-punch').classList.add('on'); };
    let fi = dayIndex(FACTS.length);
    page.querySelector('.ak-more').onclick = () => { ctx.sfx.pop(); fi = (fi + 1) % FACTS.length; page.querySelector('.ak-fact p').textContent = FACTS[fi]; };
    page.querySelector('.ak-chg').onclick = async () => {
      const v = await ctx.prompt('Enter your city or ZIP code:', city);
      if (v && v.trim()) { ctx.store.set('city', v.trim().slice(0, 18)); ctx.go('/'); }
    };

    // poll
    const opts = ['Pizza Rolls', 'Fruit Snacks', 'Ants on a Log', 'Juice Box'];
    const base = [312, 488, 97, 251];
    const pollEl = page.querySelector('.ak-opts');
    const drawPoll = () => {
      const v = ctx.store.get('poll', null);
      if (v == null) {
        pollEl.innerHTML = opts.map((o, i) => `<label class="ak-opt"><input type="radio" name="akp" value="${i}"> ${o}</label>`).join('') + `<button class="ak-btn ak-vote">Vote!</button>`;
        pollEl.querySelector('.ak-vote').onclick = () => {
          const c = pollEl.querySelector('input:checked'); if (!c) { ctx.sfx.error(); return; }
          ctx.store.set('poll', +c.value); ctx.sfx.coin(); drawPoll();
        };
      } else {
        const counts = base.map((b, i) => b + (i === v ? 1 : 0)); const tot = counts.reduce((a, b) => a + b, 0);
        pollEl.innerHTML = opts.map((o, i) => `<div class="ak-res"><span>${o}</span><div class="ak-barw"><div style="width:${counts[i] / tot * 100}%"></div></div><b>${Math.round(counts[i] / tot * 100)}%</b></div>`).join('') + `<small>${tot} votes. Thanks for voting!</small>`;
      }
    };
    drawPoll();
  }

  /* ---------- directory: /dir, /dir/<cat>, /dir/<cat>/<sub> ---------- */
  function dir(page, ctx) {
    const sites = directory(); const nw = newest(sites);
    const [, , cid, sid] = ctx.path.replace(/\/+$/, '').split('/');
    const cat = cid && catById(cid);
    const sub = cat && sid && subBySlug(cat, sid);
    let body;
    if (!cat || (sid && !sub)) {
      // top level: every category with all its subcategories, plus Sites A to Z
      ctx.setTitle('Askaroo! Directory');
      const az = sites.slice().sort((a, b) => label(a).localeCompare(label(b)));
      body = `${crumbs([['Directory']])}
        <table class="ak-cols" cellspacing="0"><tr><td class="ak-mid">
          <p class="ak-intro">Click on a category to find cool sites. Every site has been checked by a real grown-up!</p>
          <table class="ak-dir ak-dirbig" cellspacing="0">${[0, 2, 4].map(r => `<tr>${CATS.slice(r, r + 2).map(c => `
            <td>${icon(c.ic)}<div><a class="ak-cat" data-go="/dir/${c.id}">${c.t}</a> <small class="ak-n">(${matches(sites, c.q).length})</small><ul>${c.subs.map(([st, q]) => `<li><u data-go="/dir/${c.id}/${slug(st)}">${st}</u> <small>(${matches(sites, q).length})</small></li>`).join('')}</ul></div></td>`).join('')}</tr>`).join('')}
          </table>
        </td><td class="ak-right">
          ${box('ak-az', 'Sites A to Z', `<div class="ak-scroll"><ul>${az.map(s => `<li data-go="${s.domain}/" data-dom="${s.domain}"><u class="${vis(ctx, s)}">${esc(label(s))}</u></li>`).join('')}</ul></div>`, 'red')}
        </td></tr></table>`;
    } else {
      const q = sub ? sub[1] : cat.q;
      const found = matches(sites, q);
      ctx.setTitle('Askaroo! Directory > ' + cat.t + (sub ? ' > ' + sub[0] : ''));
      const subLinks = cat.subs.map(([st, sq2]) => {
        const here = sub && st === sub[0];
        return `<li>${here ? `<b>${st}</b>` : `<a data-go="/dir/${cat.id}/${slug(st)}"><b>${st}</b></a>`} <small>(${matches(sites, sq2).length})</small></li>`;
      }).concat(cat.at.map(([oc, st]) => `<li><a data-go="/dir/${oc}/${slug(st)}"><b>${st}</b></a>@</li>`)).join('');
      body = `${crumbs(sub ? [['Directory', '/dir'], [cat.t, '/dir/' + cat.id], [sub[0]]] : [['Directory', '/dir'], [cat.t]])}
        <table class="ak-cols" cellspacing="0"><tr><td class="ak-mid">
          <div class="ak-cathead">${icon(cat.ic)}<b>${sub ? sub[0] : cat.t}</b></div>
          ${box('ak-subcats', 'Categories', `<ul class="ak-subgrid">${subLinks}</ul>`, 'blue')}
          ${box('ak-listings', `Site Listings <small>(${found.length})</small>`, found.length ? found.map(s => listing(ctx, s, nw)).join('') :
            `<div class="ak-uc"><span class="ak-ucsign">&#9888; UNDER CONSTRUCTION &#9888;</span><p>There are no sites in <b>${sub ? sub[0] : cat.t}</b> yet. This section is coming soon!</p><p>Know a good one? <u data-go="/suggest?c=${cat.id}">Suggest a Site</u></p></div>`, 'green')}
          <p class="ak-suggest">Don't see your favorite site? <u data-go="/suggest?c=${cat.id}">Suggest a Site</u> for this category.</p>
        </td><td class="ak-right">
          ${box('ak-other', 'Other Categories', `<ul>${CATS.filter(c => c !== cat).map(c => `<li data-go="/dir/${c.id}"><u>${c.t}</u></li>`).join('')}</ul>`, 'red')}
          ${box('ak-tips', 'Roo\'s Tip', `<p>A <b>@</b> next to a category means it lives in another part of the Directory.</p>`, 'yellow')}
        </td></tr></table>`;
    }
    page.innerHTML = shell(ctx, body, '', true, 'ak-inner');
    wireCommon(page, ctx);
  }

  /* ---------- search results (the "Roo found answers" page) ---------- */
  function search(page, ctx) {
    const q = (ctx.params.q || '').trim();
    const pg = Math.max(1, +ctx.params.p || 1);
    const sites = directory();
    let results = q ? matches(sites, q) : [];
    const fallback = !results.length;
    if (fallback) results = sites.slice().sort(() => Math.random() - .5).slice(0, 4);
    const nw = newest(sites);
    const related = TOP_SEARCHES.filter(t => t !== q.toLowerCase()).slice(0, 3);
    const pageLink = n => n === pg ? `<b>${n}</b>` : `<u data-go="${sq(q)}&p=${n}">${n}</u>`;
    ctx.setTitle('Askaroo! Search: ' + q);
    const main = pg > 1
      ? `<div class="ak-nores"><b>Sorry! That's all Roo could find for "${esc(q)}".</b> Try asking a different way, or <u data-go="${sq(q)}">&lt;&lt; go back to page 1</u>.</div>`
      : `${fallback
          ? `<div class="ak-nores"><b>Roo couldn't find "${esc(q)}"...</b> Check your spelling, or try asking a different way. Here are some cool sites instead!</div>`
          : box('ak-answers', 'Roo has found answers to these questions:', results.slice(0, 3).map(s => `
              <div class="ak-qa" data-go="/answer?q=${encodeURIComponent(q)}&s=${s.id}"><span class="ak-qm">?</span><span>Where can I find <b>${esc(terms(q).join(' '))}</b> on <a>${esc(label(s))}</a>?</span><button class="ak-btn">Ask!</button></div>`).join(''), 'blue')}
        <div class="ak-rhead">${fallback ? 'Roo\'s Picks' : 'Kids\' Web Sites'} for <b>${esc(q)}</b>:</div>
        <div class="ak-results">
          ${results.map((s, i) => `
            <div class="ak-result" data-go="${s.domain}/" data-dom="${s.domain}">
              <b>${i + 1}.</b> <a class="ak-a${vis(ctx, s)}">${esc(s.title)}</a>${s === nw ? ' <b class="ak-new ak-blink">NEW!</b>' : ''}
              <p>${esc(s.blurb || '')} ${s.keywords ? '<b>...</b> ' + esc(s.keywords.split(',').slice(0, 6).join(', ')) + ' <b>...</b>' : ''}</p>
              <cite>http://www.${s.domain}/ &nbsp;<span class="ak-ok">&#10004; Kid-Safe</span></cite>
            </div>`).join('')}
        </div>`;
    page.innerHTML = shell(ctx, `
        <div class="ak-stats"><span>You asked: <b>${esc(q)}</b></span><span>Sites <b>1 - ${results.length}</b> of about <b>${(results.length * 13729).toLocaleString()}</b> (0.${Math.floor(Math.random() * 90 + 10)} seconds)</span></div>
        <table class="ak-cols" cellspacing="0"><tr>
          <td class="ak-mid">
            ${main}
            <div class="ak-pager"><span class="ak-pw">A${'<em>a</em>'.repeat(Math.min(8, results.length + 2))}skaroo<i>!</i></span><div>Result Page: ${[1, 2, 3, 4].map(pageLink).join(' ')} ${pg < 4 ? `<u data-go="${sq(q)}&p=${pg + 1}">Next &raquo;</u>` : ''}</div></div>
          </td>
          <td class="ak-right">
            ${box('ak-rel', 'Kids also asked:', `<ul>${ASKED.filter(t => t !== q).slice(0, 4).map(t => `<li data-go="${sq(t)}"><u>${t}</u></li>`).join('')}${related.map(t => `<li data-go="${sq(t)}"><u>${t}</u></li>`).join('')}</ul>`, 'green')}
            ${box('ak-tips', 'Roo\'s Search Tips', `<p>&bull; Type a whole question, like <i>"Where can I play games?"</i></p><p>&bull; Check your spelling!</p><p>&bull; Never give out your real name or address online.</p>`, 'yellow')}
          </td>
        </tr></table>`, q, false, 'ak-rpage');
    wireCommon(page, ctx);
  }

  /* ---------- answer page: Roo's answer to one question ---------- */
  function answer(page, ctx) {
    const q = (ctx.params.q || '').trim();
    const sites = directory();
    const s = sites.find(x => x.id === ctx.params.s) || sites[0];
    if (!s) { ctx.go('/'); return; }
    const others = matches(sites, q).filter(x => x !== s).slice(0, 3);
    ctx.setTitle('Askaroo! Answer: ' + label(s));
    page.innerHTML = shell(ctx, `
        ${crumbs([['Your question', sq(q)], ['Roo\'s Answer']])}
        <table class="ak-cols" cellspacing="0"><tr><td class="ak-mid">
          ${box('ak-ans', 'Roo\'s Answer', `
            <p class="ak-youasked">You asked: <b>"${esc(q)}"</b></p>
            <div class="ak-ansrow"><span class="ak-bigfav">${s.favicon}</span><div>
              <p><b>${esc(label(s))}</b> is a great place for that! ${esc(s.blurb || '')}</p>
              <cite>http://www.${s.domain}/</cite>
            </div></div>
            <div class="ak-ansbtns"><button class="ak-btn ak-goto" data-go="${s.domain}/" data-dom="${s.domain}">Take me there! &raquo;</button>
              <span class="ak-helpful">Was this answer helpful? <button class="ak-btn ak-yn" data-v="1">Yes</button> <button class="ak-btn ak-yn" data-v="0">No</button></span></div>`, 'blue')}
          <p><u data-go="${sq(q)}">&lt;&lt; Back to Roo's answers</u></p>
        </td><td class="ak-right">
          ${others.length ? box('ak-rel', 'Roo also found:', `<ul>${others.map(o => `<li data-go="/answer?q=${encodeURIComponent(q)}&s=${o.id}"><u>${esc(label(o))}</u></li>`).join('')}</ul>`, 'green') : ''}
        </td></tr></table>`, q, true, 'ak-rpage');
    wireCommon(page, ctx);
    page.querySelectorAll('.ak-yn').forEach(b => b.onclick = () => {
      ctx.sfx[b.dataset.v === '1' ? 'ding' : 'pop']();
      b.parentNode.innerHTML = b.dataset.v === '1' ? '<b>Thanks! Roo is happy! :)</b>' : '<b>Sorry! Roo will try harder next time.</b>';
    });
  }

  /* ---------- Suggest a Site form ---------- */
  function suggest(page, ctx) {
    ctx.setTitle('Askaroo! - Suggest a Site');
    const pre = ctx.params.c || '';
    page.innerHTML = shell(ctx, `
        ${crumbs([['Suggest a Site']])}
        <form class="ak-form">
          <table class="ak-formtbl" cellspacing="0">
            <tr><td colspan="4" class="ak-formhd"><b>Know a cool site for kids?</b> Fill out this form and click <b>Submit</b>. A grown-up at Askaroo! will check it out. (Fields with <span class="ak-req">*</span> are required.)</td></tr>
            <tr><th>Site name<span class="ak-req">*</span></th><td><input name="n" maxlength="40"></td>
                <th>Web address<span class="ak-req">*</span></th><td><input name="u" value="http://www." maxlength="60"></td></tr>
            <tr><th>Category</th><td><select name="c">${CATS.map(c => `<option value="${c.id}"${c.id === pre ? ' selected' : ''}>${c.t}</option>`).join('')}</select></td>
                <th>Your first name</th><td><input name="f" maxlength="20"></td></tr>
            <tr><th>Why is it cool?</th><td colspan="3"><input name="w" maxlength="120"></td></tr>
            <tr><td colspan="4" class="ak-formbtns"><button type="submit" class="ak-btn">Submit</button> <button type="reset" class="ak-btn ak-grey">Clear Form</button> <small>Remember: never type your last name, address or phone number!</small></td></tr>
          </table>
        </form>`, '', true, 'ak-inner');
    wireCommon(page, ctx);
    const f = page.querySelector('.ak-form');
    f.addEventListener('submit', async e => {
      e.preventDefault();
      const n = f.n.value.trim(), u = f.u.value.trim();
      if (!n || u.length < 12) { ctx.sfx.error(); await ctx.alert('Oops! Please fill in the site name and web address.'); return; }
      ctx.sfx.win();
      const list = ctx.store.get('suggested', []); list.push(n); ctx.store.set('suggested', list.slice(-20));
      await ctx.alert(`Thank you${f.f.value.trim() ? ', ' + esc(f.f.value.trim()) : ''}! Roo will hop over to "${esc(n)}" and take a look. (It can take 2-3 weeks.)`);
      ctx.go('/');
    });
  }

  /* ---------- Site Map ---------- */
  function sitemap(page, ctx) {
    ctx.setTitle('Askaroo! - Site Map');
    page.innerHTML = shell(ctx, `
        ${crumbs([['Site Map']])}
        <div class="ak-map">
          <ul>
            <li><u data-go="/">Askaroo! Home</u>
              <ul><li><u data-go="/">Ask Roo a Question</u></li><li>Joke of the Day / <u class="ak-pop" data-pop="jokes">More Jokes</u></li><li>Did You Know?</li><li>My Weather</li><li>Kid Poll</li></ul></li>
            <li><u data-go="/dir">Kids' Directory</u>
              <ul>${CATS.map(c => `<li><u data-go="/dir/${c.id}">${c.t}</u><ul>${c.subs.map(([st]) => `<li><u data-go="/dir/${c.id}/${slug(st)}">${st}</u></li>`).join('')}</ul></li>`).join('')}</ul></li>
            <li><u data-go="/suggest">Suggest a Site</u></li>
            <li><u data-go="/parents">Parents' Guide</u></li>
            <li><u data-go="/teachers">Teachers' Corner</u> <small>(coming soon!)</small></li>
            <li><u class="ak-pop" data-pop="help">Help</u> | <u class="ak-pop" data-pop="privacy">Privacy Policy</u></li>
          </ul>
        </div>`, '', true, 'ak-inner');
    wireCommon(page, ctx);
  }

  /* ---------- Parents' Guide (plain text page) + Teachers (dead end) ---------- */
  function parents(page, ctx) {
    ctx.setTitle('Askaroo! - Parents\' Guide');
    page.innerHTML = shell(ctx, `
        ${crumbs([['Parents\' Guide']])}
        <div class="ak-text">
          <h3>A Note to Parents</h3>
          <p>Askaroo! is a search engine and directory made just for kids ages 7 to 12. Every site in the Askaroo! Directory is reviewed by our editors (real grown-ups!) before it is added.</p>
          <h3>Safety Tips for Surfing the Web</h3>
          <ul><li>Put the computer in a family room, not a bedroom.</li><li>Teach kids never to give out their full name, address, phone number or school.</li><li>Surf together! Ask your kids to show you their favorite sites.</li><li>Agree on how long kids can be online each day.</li></ul>
          <h3>Make Askaroo! your home page</h3>
          <p>In SkyWave Explorer, click <b>Tools</b>, then <b>Internet Options</b>, then type <b>www.askaroo.com</b> in the Home Page box.</p>
          <p><u data-go="/">&lt;&lt; Back to Askaroo!</u></p>
        </div>`, '', true, 'ak-inner');
    wireCommon(page, ctx);
  }
  function teachers(page, ctx) {
    ctx.setTitle('Askaroo! - Teachers\' Corner');
    page.innerHTML = shell(ctx, `
        ${crumbs([['Teachers\' Corner']])}
        <div class="ak-uc ak-ucbig"><span class="ak-ucsign">&#9888; UNDER CONSTRUCTION &#9888;</span>
          <p><b>The Teachers' Corner is coming soon!</b></p><p>Lesson plans, printable worksheets and Web scavenger hunts. Check back in Fall 2003!</p>
          <p><u data-go="/">&lt;&lt; Back to Main Page</u></p></div>`, '', true, 'ak-inner');
    wireCommon(page, ctx);
  }

  Web.registerSite({
    id: 'askaroo',
    domain: 'askaroo.com',
    title: 'Askaroo! - Hop to it!',
    favicon: '🦘',
    bookmark: { label: 'Askaroo!', order: 0 },
    blurb: 'The search engine for kids!',
    pages: { '/': home, '/search': search, '/answer': answer, '/dir': dir, '/dir/*': dir, '/suggest': suggest, '/sitemap': sitemap, '/parents': parents, '/teachers': teachers }
  });
})();
