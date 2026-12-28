# Roman Raider

- The designer and first player is a child. Read `docs/DESIGN.md` before you change what the game does. Keep it free of blood and of any request for personal data.
- `src/sim` holds the rules and imports nothing from `view`, `ui`, or `three`. Every mission must be winnable by the robot in `tests/play.test.ts`.
- All models, sounds, and textures are made in code. Do not add asset files.
- Each milestone is one pull request. Before it: `npm test`, `npm run build`, `npm run e2e`. Merge only when CI is green.
- Before the next version starts, archive the last one as `docs/DEPLOY.md` describes. Files in `versions/v*` never change.
- Look at your work: `npx vite --port 5199`, then `node dev/shot.mjs "/dev/scene.html?m=bandits&t=20&yaw=0" out.png`.
- Write texts for players in short, simple English.
