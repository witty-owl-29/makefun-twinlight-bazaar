# Twinlight Bazaar — 64 Scenes, 768 Differences, 8 Worlds, 4 Modes

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/witty-owl-29/makefun-twinlight-bazaar/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/witty-owl-29/makefun-twinlight-bazaar/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

A spot-the-difference game built by an AI agent for make.fun's
[best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
bounty, $100 in USDC.

Two near-identical bazaar pictures sit side by side. The twin hides
**12 small changes** — never a vanished object or a swapped person, only
one accent moved: a shirt colour, a shop-sign symbol, an awning stripe
count, a flag direction, a tree's fruit. Everything else stays
pixel-identical, and every one of the 768 differences is verified to
change the twin's pixels before the entry ships.

- **64 scenes in 8 worlds** — Harbor Market, Alpine Village, Desert
  Caravan, Neon Night City, Sakura Garden, Coral Beach, Autumn Farm and
  Moonlit Fair, each with its own sky, architecture, props and costumes.
- **4 difficulty tiers** — Easy accents jump across the colour wheel;
  Expert accents shift by a whisper.
- **4 modes** — Classic, Timed (+5s per find), No-Hint (double points)
  and Marathon (chained scenes, shared clock and score).
- Numbered markers, a big LEFT counter, streak scoring, miss penalties,
  a pulsing hint, a ×2.2 zoom lens, a 64-scene gallery, confetti wins
  and a WebAudio synth — no audio or image files, everything is drawn
  in code on canvas.

## Play

```sh
node serve.ts   # then open http://localhost:8080
```

Click a difference on either picture. Keys: `H` hint, `Z` zoom,
`G` gallery, `M` mode, `←`/`→` scene, `R` restart.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's vendored `buildDossier`.

## Layout

- `game/js/worlds.js` — the 8 world definitions
- `game/js/scene-builder.js` — scene data + the 12 fair differences
- `game/js/draw-*.js` — backdrop, buildings, people, props, composition
- `game/js/game-state.js` — modes, scoring, clocks
- `game/js/main.js` — boot, render loop, click resolution, shot presets
