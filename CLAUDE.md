# Roman Raider

- The designer and first player is a child. Read `docs/DESIGN.md` before you change what the game does. Keep it free of blood and of any request for personal data.
- `src/sim` holds the rules and imports nothing from `view`, `ui`, or `three`. Every mission must be winnable by the robot in `tests/play.test.ts`.
- All models, sounds, and textures are made in code. Do not add asset files.
- Each milestone is one pull request. Before it: `npm test`, `npm run build`, `npm run e2e`. Merge only when CI is green.
- Before the next version starts, archive the last one as `docs/DEPLOY.md` describes. Files in `versions/v*` never change.
- A thing of the armory has its rules in `src/sim/gear.ts` and its picture in `src/view/wardrobe.ts`. `tests/campaign.ts` checks that the gold of the campaign is enough.
- The story is in `src/ui/story.ts`, its room in `src/view/throne.ts`, and the endless battle in `src/sim/forever.ts`.
- Look at your work: `npx vite --port 5199`, then `node dev/shot.mjs "/dev/scene.html?m=bandits&t=20&yaw=0" out.png`. `node dev/pages.mjs <folder>` takes pictures of the map and the armory, and `node dev/story.mjs <folder>` of the story and the endless battle.
- Write texts for players in short, simple English.
