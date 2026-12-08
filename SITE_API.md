# SkyWave Explorer — Site API

The app is a mock early-2000s web browser (landscape, mobile). Each "website" is a plain JS file
`sites/<id>/site.js` + `sites/<id>/style.css`, already linked from `index.html`. No build step,
no modules, no external network requests, no image files required (use CSS, inline SVG, emoji, canvas).

## Registering

```js
(function () {
  Web.registerSite({
    id: 'mysite',                       // matches folder name; page root gets class "page site-mysite"
    domain: 'mysite.com',               // shown as http://www.mysite.com/...
    title: 'MySite.com - Tagline!',     // window/tab title (ctx.setTitle to change per page)
    favicon: '💖',                       // one emoji
    bookmark: { label: 'MySite', order: 3 },
    width: 800,                         // design width in px (default 800). Page is scaled to fit the phone.
    stickerCount: 4,                    // how many distinct stickers this site can award (for the Sticker Book)
    pages: {
      '/': (page, ctx) => { page.innerHTML = `...`; },
      '/games': (page, ctx) => { ... },
      '/games/*': (page, ctx) => { ... ctx.path ... }   // prefix wildcard
    }
  });
})();
```

## Layout reality (IMPORTANT)
- Pages are designed at a fixed width (800px), like a 2003 site, and uniformly scaled to fit.
- On a landscape phone the visible content area is roughly **800 x 330 design px** — short!
  Pages scroll vertically, which is fine, but keep headers compact and put the fun near the top.
- Pages should fill at least the visible height (the shell sets `min-height` on the page root); set your
  background on the root via CSS `.site-mysite { background: ... }`.
- All CSS **must be scoped** under `.site-<id>` so sites never collide.
- **Read STYLE_GUIDE.md before styling anything.** Pages must look like real 2000–2004 sites, not polished modern ones.
- Fonts available (bundled): 'Fredoka' (400-700, avoid: it reads as modern), 'Comic Neue' (400,700), 'Press Start 2P', 'Pacifico',
  'Luckiest Guy', 'Lobster', 'VT323', 'Bubblegum Sans'. Plus web-safe fallbacks (Verdana, Georgia, Trebuchet MS, Impact...).
  Always put a bundled font first, since phones lack Comic Sans/Trebuchet.
- Touch is the primary input. Use pointer events (`pointerdown/move/up`), not mouse-only or hover-only interactions.
  Tap targets >= 36 design px.

## Links
Any element with `data-go` navigates: `data-go="/games"` (same site) or `data-go="pixiepetz.net/shop"` (other site).
Or call `ctx.go('/games')`.

## ctx (passed to every page)
| member | what |
|---|---|
| `ctx.path`, `ctx.params` | current path and query params (`/search?q=x` -> `{q:'x'}`) |
| `ctx.store.get(key, default)` / `.set(key, val)` / `.del(key)` | localStorage, JSON, namespaced per site |
| `ctx.sfx` | synth sounds: `click pop coin sparkle jump boing hit splat whoosh error ding win lose imMsg`; `tone(freq,dur,{type,vol,slide,delay})`; `play("C5 E5 G5:2", {tempo,type,vol})`; `loop(notes, opts)` returns `stop()` |
| `ctx.cleanup(fn)` | run when leaving the page |
| `ctx.interval(fn,ms)`, `ctx.timeout(fn,ms)` | auto-cleared on navigation |
| `ctx.raf((dt, now) => {...})` | game loop, dt in seconds (capped 0.05), auto-stopped on navigation, returns stop(); return `false` to stop |
| `ctx.on(target, type, fn, opts)` | addEventListener auto-removed on navigation (use for window/document listeners) |
| `ctx.flash(container, {width, height, title, bg, color, playLabel})` | inserts a Flash-style game embed with a fake "Loading..." preloader and "Click to Play" button. Returns `Promise<stage>`: a `position:relative` div exactly width x height (design px) to build your game in. Has a Full Screen button; it auto-goes full screen on small phones. **Design games at 640x400 or smaller** (or e.g. 720x400). |
| `ctx.toLocal(el, event)` | pointer event -> `{x,y}` in `el`'s own unscaled px (handles all scaling/fullscreen). ALWAYS use this for pointer coordinates on canvas/stage. |
| `ctx.alert(msg)`, `ctx.confirm(msg)`, `ctx.prompt(msg, default)` | Windows XP style dialogs, return Promises |
| `ctx.window({title, html, width, cls})` | draggable pop-up mini window over the browser -> `{el, body, close}` |
| `ctx.award(id, emoji, label)` | grant a sticker into the global Sticker Book (once per id). Award stickers for meaningful achievements. |
| `ctx.toast(html)` | small notification |
| `ctx.counter()` | returns HTML for a retro hit counter |
| `ctx.sparkles(colors?)` | sparkle trail following the finger/cursor on this page |
| `ctx.confetti(n)` | confetti burst |
| `ctx.setTitle(t)`, `ctx.setStatus(t)` | browser title / status bar text |
| `ctx.relayout()` | call if you change page height in a way ResizeObserver might miss (rarely needed) |

Shared CSS classes from the shell you may use: `.gel-btn` (+ `.green .pink .orange .big`) chunky 2003 web button,
`.xp-btn`, `.hit-counter`, `.blink`, `.rainbow-text`, `.under-construction`. `<marquee>` works too.

## Games
- Canvas: size the canvas to the stage (`canvas.width = 640` etc, CSS width/height 100%). Map input with `ctx.toLocal(canvas, e)`.
- Use `ctx.raf` for the loop. Show a start/instructions screen, score, game over + "Play Again", and save high scores with `ctx.store`.
- Every game should be winnable/fun in 1-3 minutes and fully playable by touch alone.

## Rules
- Original names/characters only. These are affectionate *parody homages* to the genre of 2000s kids' sites —
  never use real brand names, logos, characters or trademarks (no Barbie, PBS, Polly Pocket, Neopets, Nick, Cartoon Network, Club Penguin, etc).
- Don't touch files outside your own `sites/<id>/` folder.

## Directory metadata
Also set `blurb: 'One-line description'` and `keywords: 'comma,separated,search,words'` on your site def —
Askaroo! (the home page / search engine) lists every site using these.

## Testing
`node tools/shot.mjs '<url-hash>' /path/out.png [--w 844 --h 390] [--tap x,y ...] [--wait ms] [--eval 'js']`
loads `index.html?nointro#<url-hash>` in headless Chrome at a landscape phone size, performs taps
(CSS px of the phone screen), waits, saves a screenshot and prints console errors. Example:
`node tools/shot.mjs 'pixiepetz.net/' /tmp/x.png`. Use a scratch directory for screenshots.
Each call is an independent browser, so parallel use is fine.

## Full screen note
When a game goes full screen its stage is moved into `#gameHolder`, which gets the class `site-<id>`,
so selectors like `.site-<id> .my-thing` still apply. Rules that target only the page root, such as
`.site-<id> > .x` or `.page.site-<id>`, will not.
