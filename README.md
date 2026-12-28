# Roman Raider

A 3D game for the iPad and the PC. You are a Roman soldier with a horse and an army. You raid the castles of other empires, protect the castle of your king, and collect gold for loads of accessories. In the end the old king gives you his crown, and you protect your kingdom forever. [docs/DESIGN.md](docs/DESIGN.md) holds the wishes of the young designer, and [docs/SPEC.md](docs/SPEC.md) describes the whole game, the decisions, and what comes next.

The player gives an invented name. The progress is on the device and, when there is internet, also on the server, so a secret code brings it to another device, and **Best Romans** shows who came the farthest.

The game runs in the browser and works without the internet after the first visit. Older versions stay online, for example at `/v0.1/`. [docs/DEPLOY.md](docs/DEPLOY.md) shows how to put it on Cloudflare.

## Controls

| Touch | Keyboard and mouse | Action |
|---|---|---|
| Left thumb | W, A, S, D | Move |
| Drag on the right side | Mouse, or the arrow keys | Look around |
| Sword | Left mouse button or J | Swing. Three quick blows make a strong one. Hold it to go on |
| Shield | Right mouse button, Shift, or K | Block. A block just before the blow lands stuns the enemy |
| Round arrow | Space | Roll away. On the horse: jump over stakes |
| Spear | F or the middle mouse button | Throw a spear at the enemy in front, also on a wall |
| Flame | R | Fury of Rome, when the orange bar is full |
| Horse or whistle | E | Call the horse, get on, get off |
| Flag | Q, or 1, 2, 3 | Order for the army: follow, charge, shield wall |
| Two lines | Esc or P | Pause |

## Work on the game

You need Node 22.12 or newer.

```sh
npm ci
npm run dev       # play while you work
npm test          # rules, and a robot that plays the missions without pictures
npm run build     # type check and build into dist/
npm run preview   # serve dist/ on http://localhost:4173
npm run single    # the whole game in one HTML file: single/roman-raider.html
npm run e2e       # browser tests (once before: npx playwright install chromium)
```

| Folder | Content |
|---|---|
| `src/sim` | The rules. They know no 3D library and no page. `tuning.ts` holds the numbers, `missions.ts` the castles |
| `src/view` | The 3D pictures with Three.js. All models are made in code. This part reads the rules and never changes them |
| `src/ui` | Touch and keys, the signs on the screen, the pages |
| `src/audio` | Sounds and music, computed at run time |
| `src/core` | Saved progress |
| `src/online` | Name, secret code, and the rule that brings two copies of the progress together. The game and the server share it |
| `src/server` | The Cloudflare Worker for `/api/` and its table. `npm run dev` and `npm run preview` run it with a database in the memory |
| `dev` | Pages for pictures of the models and of one moment of a mission. They are not in the build |
| `versions` | Finished versions. They never change |

The font Cinzel is from [Fontsource](https://fontsource.org/fonts/cinzel) under the SIL Open Font License 1.1.
