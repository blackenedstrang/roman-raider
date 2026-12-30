# Put Roman Raider on the internet

The game is a set of static files with a small API for the online progress and the lists of the best Romans. The free plan of Cloudflare is enough for a small number of players. The setup is the same as for Bee Stinger. After the setup, each push to `main` puts a new version online.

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
   | Non-production branch deploy command | `npx wrangler preview` |
   | Root directory | leave it empty |

   The name must be the same as `name` in `wrangler.jsonc`. If a field does not show, look for it later in **Settings > Build** of the Worker.

   **Do not keep `npx wrangler versions upload` as the command for the other branches.** Cloudflare fills it in, and with it the preview of a pull request uses the real database. You can also turn off the builds of the other branches: the checks on GitHub do not need them.
5. Select **Save and Deploy**, wait for the build, and open the address of the Worker.

If the build fails with a message about Node, open **Settings > Build** and add the build variable `NODE_VERSION` with the value `22`.

## The site still shows the old version

A finished build does not always bring the newest version online. The page of the build shows its commit and its log.

- **The commit is an old one.** The button **Retry build** builds the same commit again, not the newest one. The next merge into `main` starts a build of the newest commit.
- **The log ends with `wrangler versions upload` or `wrangler preview`.** These commands do not change the main address. Set the deploy command to `npx wrangler deploy` and the branch to `main`.
- **There is no build for the newest commit.** Then Cloudflare does not hear about new commits. If it does, it shows its build next to the commit on GitHub. Open the [app of Cloudflare on GitHub](https://github.com/apps/cloudflare-workers-and-pages), select **Configure**, and allow it to use this repository. Then open **Settings > Build** of the Worker and connect the repository, again if necessary. The next merge into `main` starts a build.
- **The build is red.** Read the end of the log. A message about D1 or about permissions means that the token of the build needs more rights (see the next section).

To see which version is live, look at the title page of the game: it shows the number of the version.

## The database

The API is one Worker script, `src/server/worker.ts`. It runs only for addresses that start with `/api/`. Its data is in the D1 database `roman-raider`. The binding with the id of the database is in `wrangler.jsonc`. The id is not a secret: it opens nothing without your Cloudflare account.

- The Worker makes the table itself at the first call. You do not have to run anything.
- With the command `npx wrangler preview`, the preview of a pull request has no database, so it cannot change the real one. Its API answers 503, and the game goes on without it.
- If a deployment fails with a message about D1 or about permissions, open **My Profile > API Tokens** in the dashboard, and add **Account > D1 > Edit** to the token of the build.

After the deployment, open `https://<your address>/api/scores?list=campaign`. An answer that starts with `{"top":` shows that the API and the database work. The answer `no_database` shows that the binding is missing. `try_later` and `busy` go away by themselves in most cases.

### Look at the players, and change or delete one

Only you can do this, because it needs your Cloudflare account. Open the database in the dashboard (**Storage & Databases > D1 > roman-raider**), select **Console**, and run one of these lines.

Show the players, the newest first. `campaign` is 100 for each won battle and 1 for each star:

```sql
SELECT id, name, campaign, normal, hard, datetime(updated_at / 1000, 'unixepoch') AS last FROM players ORDER BY updated_at DESC LIMIT 40;
```

Give a player with a bad name another one. The game takes it at its next start:

```sql
UPDATE players SET name = 'Brave Iron Eagle' WHERE id = 'PLAYER_ID';
```

Delete a player with the progress and the places in the lists. The progress on the device stays there:

```sql
DELETE FROM players WHERE id = 'PLAYER_ID';
```

### Limits

- For each internet address (for IPv6, for each /64 network): 120 calls a minute, and 10 a minute that make a player or use a code. For all players of one Cloudflare location together: 20 new players a minute. The numbers are in `wrangler.jsonc`, and Cloudflare counts approximately.
- The free plan has its own limits for each day. When one is reached, the API stops until the next day, and the game goes on with the progress on the device.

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
- Safari and the icon on the Home Screen each keep their own progress. To bring it from one to the other, or to a second device, open **Settings** in the first one and write down the secret code. Touch **I have a code** on the name page of the second one, or **Use a code** in its settings.

## Who can see what

- Anyone who knows the address can play. `public/_headers` asks search engines not to list the page.
- The game asks for a fun name and not for the real one, but it cannot know if somebody types a real name. So choose the name together with your child.
- The database holds the name, the progress, the counts of beaten enemies and castles, a random number for the player and for each device, the times of the first and the last change, and a hash of the secret code. The code itself is only on the device.
- The database holds no internet address, and the logs are off. For the limits, the Worker gives Cloudflare a hash of the address and the date, and does not store it. Cloudflare itself sees the address of each visitor, as each web host does.
- Anyone who can open the game can see the names and the places in **Best Romans**. Anyone who knows the secret code of a player can load and change the progress of that player.
- **Settings > Delete my online data** in the game deletes the player with everything from the database. D1 keeps older states for some days, so that the owner can restore them.
