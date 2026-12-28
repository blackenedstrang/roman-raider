# Put Roman Raider on the internet

The game is a set of static files. The free plan of Cloudflare is enough. The setup is the same as for Bee Stinger, but without a database. After the setup, each push to `main` puts a new version online.

## Set it up one time

1. Open <https://dash.cloudflare.com> and sign in.
2. Open **Workers & Pages** and select **Create application**.
3. Select **GitHub**. Give Cloudflare access to the `roman-raider` repository, and select it.
4. Fill in the form:

   | Field | Value |
   |---|---|
   | Name | `roman-raider` |
   | Git branch | `main` |
   | Build command | `npm run build` |
   | Deploy command | `npx wrangler deploy` |
   | Root directory | leave it empty |

   The name must be the same as `name` in `wrangler.jsonc`.
5. Select **Save and Deploy**, wait for the build, and open the address of the Worker.

If the build fails with a message about Node, open **Settings > Build** and add the build variable `NODE_VERSION` with the value `22`.

## Versions

The newest version is at the main address. Each older version has its own address, for example `/v0.1/`. A touch on the version number on the title page opens the list.

To start the next version:

1. Check out the release commit of the version that is online, and run `npm ci` and `npm run build`.
2. Run `node tools/archive.mjs 0.1 2026-12-28 "Short text for the list"`. This copies the build to `versions/v0.1` and adds it to `versions/list.json`.
3. Set the new version number in `package.json`.
4. Open a pull request. Merge it into `main` when the check is green.

All versions on one address share the saved progress of the player. The game keeps parts of the progress that it does not know, so an old version does not destroy them.

## Updates and the iPad

- The game stores itself for play without the internet. It looks for a new version at the start, when it comes back to the front, and every 20 minutes. It loads the new version only on the menu, never in a battle.
- To put the game on the Home Screen, open the address in Safari, touch **Share**, and then **Add to Home Screen**.
- `public/_headers` asks search engines not to list the page. Anyone who knows the address can play. The game sends nothing to a server, and the progress stays on the device.
