# SkyWave Explorer

A landscape mobile app that's a mock 2003 web browser. You dial up and get an XP-era browser.
The bookmark bar leads to parody homages of the kids' websites we grew up on, each with its own Flash-style games.

| Bookmark | Homage to... | Highlights |
|---|---|---|
| 🦘 **Askaroo!** (home) | kid search portals | search, joke of the day, poll, weather, site directory |
| 💖 **DollyDazzle.com** | fashion-doll sites | Dress-Up Studio, Closet, Pony Prance, Cupcake Café, Runway Rhythm, quiz, fan club |
| 🐸 **PuddleKids.org** | public-TV kids' sites | clickable neighborhood, shows, Memory Match, Paint Party, Firefly Count, Letter Bug Pop, sing-along |
| 🐚 **PocketPals.com** | tiny compact playsets | opening compact, Room Designer, Mall Dash, Pool Puzzle, Sundae Stack, bracelet maker |
| 🥚 **PixiePetz.net** | virtual pet sites | adopt and care for pets, shops, Pixie Points, Berry Bonanza, daily wheel |
| 📺 **ToonZilla.com** | cartoon channel sites | arcade with shooter, skate runner, snake and brick breaker; Toon Maker |
| 🟢 **SlimeTime.com** | orange-splat kids' TV sites | Slime the Principal, Gross Burger, Goop Drop, Gak Lab, awards |
| ❄️ **SnowballIsland.com** | snowy virtual worlds | walkable rooms, chat bubbles, Sled Dash, Ice Fishing, Cocoa Rush, igloo, gift shop |
| 🍰 **PipsqueakPlaza.com** | little-town puzzle games | town hub, Sugarplum Cake Works conveyor bakery, Schoolhouse Pairs, Pip Shop Makeover face-guessing puzzle |

Browser features:
- Back, forward, refresh and home buttons, and an address bar. Typed searches go to Askaroo, and unknown URLs show the classic "page cannot be displayed" error.
- A favorites and history menu.
- A **Sticker Book** that collects stickers you win across every site.
- A **SkyChat buddy list** with buddies who sign on and IM you.
- A status bar with a loading progress bar and a mute toggle.
- The game player has a fake "Loading..." preloader and full-screen mode.

All sounds are synthesized live with WebAudio, and all art is CSS, SVG, emoji or canvas. There are no image or audio files, and the app runs fully offline.

## Phone vs. iPad
- **Phones (landscape):** the browser fills the whole screen and the browser controls shrink to leave room for the page.
- **iPad and larger screens:** the browser becomes a window on an XP-style desktop. It has a Start menu, a taskbar with quick-launch icons, a tray clock, desktop shortcuts to every site, and working minimize, maximize and close buttons. Close disconnects you back to the dial-up screen. Sites are scaled up to fit the bigger window, so games usually fit without going full screen.
- Both lock to landscape. On iPad, portrait shows the "turn your device sideways" screen.

## Run it
```
npm start            # python3 -m http.server 8080
```
Open http://localhost:8080 on your computer. On your phone, open `http://<your-computer-ip>:8080` while on the same Wi-Fi.

## Install on a phone
It's a PWA with a landscape-locked fullscreen manifest and an offline service worker.
- **Android / Chrome:** menu ▸ *Add to Home screen* / *Install app*.
- **iPhone / Safari:** Share ▸ *Add to Home Screen*. iOS ignores the orientation lock, so portrait shows a "turn your device sideways" screen.

Installing needs HTTPS (or localhost). Any static host works, e.g. GitHub Pages or Netlify.

To ship it in the app stores, wrap the folder with Capacitor (`npx cap init`, set `webDir` to this folder, `npx cap add ios/android`).
Then lock orientation to landscape in Xcode / AndroidManifest.

## Develop
- Each site is `sites/<id>/site.js` + `style.css`. See **SITE_API.md** for the contract and **STYLE_GUIDE.md** for the early-2000s look.
- `node tools/shot.mjs 'pixiepetz.net/' out.png --tap 400,200` takes a headless landscape-phone screenshot and smoke test (needs Chrome).
- Deep link without the dial-up intro: `index.html?nointro#toonzilla.com/games`.
- When you change files, bump `VERSION` in `sw.js` so installed copies update.

Every brand, character and site here is original. They're affectionate parodies of a genre, not copies of real products.
