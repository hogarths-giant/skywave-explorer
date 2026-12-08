# SkyWave Explorer: look and feel

The goal is for every page to look like a real kids' website from **2000 to 2004**, the way it actually
looked at 800x600 on a CRT: built by a small web team, with sliced GIF headers, table layouts, and too much going on.
It should not look like a modern site in a retro costume. If something looks smooth, airy, softly shadowed, rounded
or tastefully spaced, it is wrong. Clashing, crowded, blocky and a little ugly is right. It should still be cute and readable.

## Typography
- **Body text**: `Verdana, Arial, sans-serif` at 11–13 design px. Also `Arial`, `Tahoma`→`Verdana`, `'Times New Roman'`, `Georgia`.
  Small, dense text is period-correct.
- **Comic Sans stand-in**: `'Comic Neue', 'Comic Sans MS'`. Use it heavily on kids' sites, bold.
- **"GIF" headings and logos**: imitate image text. Use `'Arial Black', Impact, 'Luckiest Guy'`, or bold Comic Neue,
  Georgia italic or Times bold, with a **hard** outline and a hard offset shadow. Stack 1px `text-shadow`s with
  no blur, e.g. `text-shadow: 2px 2px 0 #000, -1px -1px 0 #000, 1px -1px 0 #000, -1px 1px 0 #000`. Banded or
  2-stop gradient fills are fine, glows are fine, and WordArt-style is welcome.
- **Avoid `Fredoka`.** Its rounded geometric look is the strongest "2020s" tell. Remove it from site CSS.
  Use `Pacifico` and `Lobster` only for a logo wordmark, not for headings or buttons.
- `Press Start 2P` / `VT323` work for arcade and computer bits.
- No letter-spacing finesse and no font-weight 500/600. Use either regular or bold.

## Shapes, depth, color
- **Border radius**: default 0. At most 6–10px on the odd "tab" or "bubble". Avoid pill shapes, except on a deliberately Aqua gel button.
- **Shadows**: **no blurred box-shadows.** Use hard offset shadows (`3px 3px 0 #000`) or nothing.
  Use bevels instead: `border: 3px outset #ccc`, `ridge`, `groove`, `inset`, and 1–2px solid black outlines.
- **Gradients**: no subtle or modern gradients. Allowed are flat fills, hard-stop bands, or an obvious 2-color
  "glossy GIF button" look (top half lighter with a hard line at 50%).
- **Color**: saturated, web-safe-ish hex (`#FF00FF #33CCFF #FFFF00 #00CC00 #FF6600 #6633CC #000080`).
  Clashing is OK. Avoid modern muted pastels and `rgba` translucency layers.
- **Backgrounds**: **visible tiled patterns** such as stars, hearts, dots, checkerboards, clouds or bubbles. Use small
  `url("data:image/svg+xml,...")` tiles or `repeating-*-gradient`s, with obvious repetition and a fixed solid color behind.
- No `backdrop-filter`, no `filter: blur`, no glassmorphism.

## Layout
- A fixed-width page (≈760–800) built like a table layout: a header banner, a row of nav "image buttons",
  a left or right column of boxes with a colored title bar, and a main content cell. 1px or 2px borders around everything.
- Spacing is tight. Use 4–8px padding, not 20–30px. Fit lots on screen.
- Period furniture (use some on each site, not all): `<marquee>`, blinking "NEW!", hit counter,
  "Best viewed in 800x600", "Under Construction", webring / "Link to us!" badges (88x31 buttons),
  guestbook, "Sign up for our newsletter!", `<hr>` lines, "© 2003 ... All Rights Reserved. Privacy Policy | Parents".
- Text links: blue `#0000EE` underlined, visited purple `#551A8B`, in body copy.

## Motion
- GIF-like motion uses `steps()` animation, blinking, spinning and bouncing. Avoid smooth eased transitions on UI.
  Hover and press states should be instant: swap colors and invert bevels (`outset` to `inset`).

## Imagery
- Modern Apple emoji are glossy and a big modern tell. Keep them **small and occasional**, like 16px icons next to
  links. For nav buttons, mascots and headers, prefer clip-art made of inline SVG: flat fills, 2–3 colors,
  thick black outlines, maybe one hard highlight. Unicode symbols (★ ♥ ☺ » ♪ ✿) are great.
- **Flash games** (inside `ctx.flash` stages) can stay vector-smooth with gradients, since real Flash looked like that.
  Even so, they work better with chunky outlines, bold cartoon fonts and a bright palette. Game *menus and HUDs* should look like 2003 Flash:
  beveled buttons, Arial Black / Comic text with outlines, and a "© 2003" or "Loading..." flavor.

## Don't break
- Touch targets ≥ 36 design px, readable contrast, and everything playable by touch.
- On a landscape phone the visible area is about 800x330 design px, so put the main action and its buttons near the top.

## Feel and navigation (just as important as the look)
Each site should mirror how its real vintage original *worked*, not just its colors.
- Splash or Flash intro pages with "Skip Intro >>", shown only once per session.
- Image-map and mystery-meat navigation: illustrated scenes and unlabeled icons, with labels in the status bar.
- Sections that are their own microsites, with inconsistent nav and "<< Back to Main Page" links.
- Pop-up windows (`ctx.window`) for games, bios, printables and legal pages.
- Duplicated plain text links at the bottom ("[ Home | Games | Club ]"), a Site Map page, guestbooks,
  "Send to a friend", member-only gates, "Coming soon!" dead ends and Loading... interstitials.
- No modern patterns: no hamburger menus, hover-lift cards, sticky headers, hero + CTA sections or blurred modals.
