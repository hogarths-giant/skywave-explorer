/* Askaroo! — the browser's home page. A Fruitiger-Aero kids' web portal + search engine. */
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

  function dayIndex(n) { const d = new Date(); return (d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate()) % n; }

  function directory() {
    return Object.values(Web.sites).filter(s => s.id !== 'askaroo' && !s.hidden)
      .sort((a, b) => (a.bookmark?.order ?? 99) - (b.bookmark?.order ?? 99));
  }

  function header(q) {
    return `
      <div class="ak-top">
        <div class="ak-logo" data-go="/"><span class="ak-roo">🦘</span><span class="ak-word">Ask<b>aroo</b><i>!</i></span></div>
        <form class="ak-search" onsubmit="return false">
          <input type="text" class="ak-q" placeholder="Hop to it! Ask me anything..." value="${(q || '').replace(/"/g, '&quot;')}">
          <button class="gel-btn green ak-btn">Search!</button>
        </form>
      </div>`;
  }

  function wireSearch(page, ctx) {
    const inp = page.querySelector('.ak-q');
    const goSearch = () => { const v = inp.value.trim(); if (v) ctx.go('/search?q=' + encodeURIComponent(v)); };
    page.querySelector('.ak-btn').onclick = goSearch;
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); goSearch(); } });
  }

  function home(page, ctx) {
    const sites = directory();
    const j = JOKES[dayIndex(JOKES.length)];
    const temps = [72, 68, 81, 59, 77];
    const votes = ctx.store.get('poll', null);
    page.innerHTML = `
      <div class="ak-sky"><div class="ak-bubble b1"></div><div class="ak-bubble b2"></div><div class="ak-bubble b3"></div><div class="ak-grass"></div></div>
      <div class="ak-wrap">
        ${header('')}
        <div class="ak-tabs"><span class="on">Web</span><span>Images</span><span>Kids</span><span>Games</span><span>News</span><span>Shopping</span></div>
        <div class="ak-cols">
          <div class="ak-main">
            <div class="glass ak-cool">
              <h2>&#11088; Cool Sites for Kids <small>Updated daily!</small></h2>
              <div class="ak-grid">
                ${sites.map(s => `<div class="ak-site" data-go="${s.domain}/"><span class="ak-fav">${s.favicon}</span><b>${s.bookmark?.label || s.title}</b><small>${s.blurb || ''}</small></div>`).join('')}
              </div>
            </div>
            <div class="ak-row2">
              <div class="glass ak-joke">
                <h3>&#128514; Joke of the Day</h3>
                <p>${j[0]}</p>
                <button class="gel-btn ak-reveal">Tell me!</button>
                <p class="ak-punch hidden">${j[1]}</p>
              </div>
              <div class="glass ak-poll">
                <h3>&#128202; Kid Poll</h3>
                <p>What's the BEST after-school snack?</p>
                <div class="ak-opts"></div>
              </div>
            </div>
          </div>
          <div class="ak-side">
            <div class="glass ak-weather">
              <h3>&#9728;&#65039; My Weather</h3>
              <div class="ak-wx">${['☀️', '⛅', '🌧️', '⛅', '☀️'].map((w, i) => `<div><small>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}</small><span>${w}</span><b>${temps[i]}&deg;</b></div>`).join('')}</div>
            </div>
            <div class="glass ak-fact">
              <h3>&#129300; Did You Know?</h3>
              <p>${FACTS[dayIndex(FACTS.length)]}</p>
            </div>
          </div>
        </div>
        <div class="ak-foot">
          <marquee scrollamount="3">&#9733; NEW! Adopt a Pixie Pet today! &#9733; Snowball Island is open for sledding! &#9733; Slime somebody on SlimeTime! &#9733; Don't forget to sign our guestbook! &#9733;</marquee>
          <div>You are visitor # ${ctx.counter(48211)} &nbsp;|&nbsp; Make Askaroo! your home page &nbsp;|&nbsp; &copy; 2003 Askaroo Inc. <span class="ak-badge">Best viewed at 800x600</span></div>
        </div>
      </div>`;
    wireSearch(page, ctx);
    page.querySelector('.ak-reveal').onclick = (e) => { ctx.sfx.boing(); e.target.remove(); page.querySelector('.ak-punch').classList.remove('hidden'); };

    // poll
    const opts = ['Pizza Rolls 🍕', 'Fruit Snacks 🍬', 'Ants on a Log 🐜', 'Juice Box 🧃'];
    const base = [312, 488, 97, 251];
    const pollEl = page.querySelector('.ak-opts');
    const drawPoll = () => {
      const v = ctx.store.get('poll', null);
      if (v == null) {
        pollEl.innerHTML = opts.map((o, i) => `<label class="ak-opt"><input type="radio" name="akp" value="${i}"> ${o}</label>`).join('') + `<button class="gel-btn ak-vote">Vote!</button>`;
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

    ctx.sparkles(['#fff', '#bff', '#9f9']);
  }

  function search(page, ctx) {
    const q = (ctx.params.q || '').trim();
    const words = q.toLowerCase().split(/\W+/).filter(Boolean);
    const sites = directory();
    const scored = sites.map(s => {
      const hay = (s.title + ' ' + (s.blurb || '') + ' ' + (s.keywords || '') + ' ' + s.domain).toLowerCase();
      const score = words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0);
      return { s, score };
    });
    let results = scored.filter(r => r.score > 0).sort((a, b) => b.score - a.score).map(r => r.s);
    const fallback = !results.length;
    if (fallback) results = sites.slice().sort(() => Math.random() - .5).slice(0, 4);
    ctx.setTitle('Askaroo! Search: ' + q);
    page.innerHTML = `
      <div class="ak-sky"><div class="ak-grass"></div></div>
      <div class="ak-wrap ak-results-page">
        ${header(q)}
        <div class="ak-stats">Results <b>1 - ${results.length}</b> of about <b>${(results.length * 13729).toLocaleString()}</b> for <b>${q.replace(/</g, '&lt;')}</b>. (0.${Math.floor(Math.random() * 90 + 10)} seconds)</div>
        ${fallback ? `<div class="ak-nores">Askaroo couldn't find "<b>${q.replace(/</g, '&lt;')}</b>"... but Roo thinks you might like these!</div>` : ''}
        <div class="ak-results">
          ${results.map(s => `
            <div class="ak-result">
              <a data-go="${s.domain}/">${s.favicon} ${s.title}</a>
              <p>${s.blurb || ''} ${s.keywords ? '... ' + s.keywords.split(',').slice(0, 5).join(', ') + ' ...' : ''}</p>
              <cite>www.${s.domain}/ - ${Math.floor(Math.random() * 40 + 8)}k - <span>Cached</span> - <span>Similar pages</span></cite>
            </div>`).join('')}
        </div>
        <div class="ak-pager">A${'a'.repeat(Math.min(8, results.length + 2))}skaroo! &nbsp; <b>1</b> <u>2</u> <u>3</u> <u>Next &raquo;</u></div>
      </div>`;
    wireSearch(page, ctx);
  }

  Web.registerSite({
    id: 'askaroo',
    domain: 'askaroo.com',
    title: 'Askaroo! - Hop to it!',
    favicon: '🦘',
    bookmark: { label: 'Askaroo!', order: 0 },
    blurb: 'The search engine for kids!',
    pages: { '/': home, '/search': search }
  });
})();
