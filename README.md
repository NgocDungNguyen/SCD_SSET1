# Duo Sharing — cinematic web slides

Ha Linh (Marketing) × June Nguyen (IT) · RMIT Vietnam.
A 82-slide, clicker-driven web presentation with game-style level transitions.
No build step needed: `index.html` is self-contained and loads `img/`, `vid/`, `fonts/` and `th/` next to it.

## Deploy on GitHub Pages
Settings → Pages → Deploy from a branch → `main` / root. The site opens at `https://<user>.github.io/TBS_SSET/`.

## Controls
| Key | Action |
|---|---|
| → / Space / PgDn / click | next (or next step inside a slide) |
| ← / PgUp / right-click | back |
| G | slide overview |
| F | fullscreen |
| B | blackout |
| S | sound effects on/off |
| M / K | mute / pause the current video |
| 1–82 + Enter | jump to slide (also `#12` in the URL) |
| H | show/hide on-screen buttons |

## Structure
1. Welcome (10 s camera through the letters) → Table of contents "Our Journey Today"
2. Seven levels, each opened by an arcade-cabinet divider: Who are we? · Why RMIT? · RMIT Learning Experiences · Real class experiences · Life at RMIT · Advices · Q&A
3. Thank you → Q&A

Linh's slides use the violet world, June's the red world, shared slides the neutral gold world.

## Source
`source/` holds the engine (`engine.js`, `lib.js`), special slides (`special.js`), slide content (`content_a.js`, `content_b.js`), deck order (`deck.js`) and styles. Rebuild the single `index.html` with:

```
python3 source/build.py
```
