# Roman Raider

- `docs/SPEC.md` describes the whole game and the decisions behind it. Read it before you change anything. Each pull request that changes what the game does, how it looks, or how it is built also changes `docs/SPEC.md`: the rule, the decision with its reason, and the table of versions.
- The designer and first player is a child. `docs/DESIGN.md` holds the wishes of the designer. Do not change what stands there without them. Keep it free of blood and of any request for personal data.
- `src/sim` holds the rules and imports nothing from `view`, `ui`, or `three`. Every mission must be winnable by the robot in `tests/play.test.ts`.
- All models, sounds, and textures are made in code. Do not add asset files.
- Each milestone is one pull request. Before it: `npm test`, `npm run build`, `npm run e2e`. Merge only when CI is green.
- Before the next version starts, archive the last one as `docs/DEPLOY.md` describes. Files in `versions/v*` never change.
- A thing of the armory has its rules in `src/sim/gear.ts` and its picture in `src/view/wardrobe.ts`. `tests/campaign.ts` checks that the gold of the campaign is enough.
- Figures: `src/view/sculpt.ts` (heads), `body.ts`, `armor.ts`, `helmets.ts`, `arms.ts` (weapons, shields, capes), `beasts.ts` (horses, elephants), `men.ts` (puts a person together), `rig.ts` (moves them). `build.ts` has the tools for shapes and `material.ts` the surfaces.
- The story is in `src/ui/story.ts`, its room in `src/view/throne.ts`, and the endless battle in `src/sim/forever.ts`.
- Online: `src/online` (names, code, merge rule, lists, sync) is shared by the game and the Worker in `src/server`, and imports no page and no `three`. The game never waits for the server. Never put a database into the `previews` of `wrangler.jsonc`. A new field of the online copy must be allowed to miss in `checkCloud`, because finished versions send their form for ever. Pages: `src/ui/online.ts`.
- Look at your work: `npx vite --port 5199`, then `node dev/shot.mjs "/dev/scene.html?m=bandits&t=20&yaw=0" out.png`. `/dev/figure.html?who=legion&turn=2.6` shows one figure from near. `node dev/pages.mjs <folder>` takes pictures of the map and the armory, `node dev/story.mjs <folder>` of the story and the endless battle, and `node dev/online.mjs <folder>` of the name, the lists, the code, and the settings.
- Write texts for players in short, simple English.
