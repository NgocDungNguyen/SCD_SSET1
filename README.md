# Duo Sharing — cinematic web slides

Ha Linh (Marketing) × June Nguyen (IT) · RMIT Vietnam.
An 83-slide, clicker-driven web presentation with game-style level transitions.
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
| S | sound on/off (effects + music) |
| M / K | mute / pause the current video |
| 1–83 + Enter | jump to slide (also `#12` in the URL) |
| H | show/hide on-screen buttons |

## Structure
1. Welcome (10 s camera through the letters) → **Players incoming** (pixel intro: split sky — June on a jetpack through the clouds, Ha Linh sliding down a rainbow → both descend, umbrella opens, they land at the RMIT campus and wave, ~11 s, then waits on the waving players until you press →) → Table of contents "Our Journey Today" (each → makes the two players hop to the next node; after Q&A they leap off and drop back onto 01, then → opens level 01)
2. Seven levels, each opened by an arcade-cabinet divider: Who are we? · Why RMIT? · RMIT Learning Experiences · Real class experiences · Life at RMIT · Advices · Q&A
3. Thank you → Q&A

Linh's slides use the violet world, June's the red world, shared slides the neutral gold world.

## Source
Pixel chibi characters (drawn entirely in code) live in `source/pixel.js` / `pixel.css`; they also run into each person's own content slides and act out the topic (coding on a screen, VEX robot, trophy, mic, charts, phone likes, clock, ideas… table in `source/deck.js` → `CAMEO`; click one to make it jump and talk), and appear on the level map, About Us badges, Thank-you and the interactive Q&A (click a character).

`source/` holds the engine (`engine.js`, `lib.js`), special slides (`special.js`), slide content (`content_a.js`, `content_b.js`), deck order (`deck.js`) and styles. Rebuild the single `index.html` with:

```
python3 source/build.py
```

## Sound
Welcome and the pixel intro have their own music beds (synthesised live with WebAudio, no files): a cinematic pad for Welcome, an arcade chiptune + hall ambience for the intro, with jetpack, rainbow-slide, umbrella-wind and landing effects. Arcade cabinet dividers play a coin-insert + coin-drop. Other slides are silent except the Q&A, which loops `audio/qa-lofi.mp3` at 50% volume. Code: `source/audio.js`.
