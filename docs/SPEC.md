# Roman Raider: specification

This document describes the game as it is now, the decisions behind it, and what comes next. It was written after version 1.0 from the finished game, and it covers version 1.2.

**Rule:** a change of what the game does, how it looks, or how it is built changes this document in the same pull request. If the game and this document differ, one of them has a bug.

## How to read it

- Plain text describes what is built.
- **[A]** marks a wish of the designer. A child designed the game in an interview (`docs/DESIGN.md`). Only the designer or the parent can change these points.
- **[P]** marks a proposal that filled a gap. It is built, and the designer or the parent can still change it.
- **[N]** marks something that is planned and not built.
- Numbers here show the idea. The true ones are in the code: `src/sim/tuning.ts` (fighters and chiefs), `src/sim/gear.ts` (armory and army), `src/sim/missions.ts` (battles), and `src/sim/forever.ts` (endless battle).

## 1. Intent

The player is a Roman soldier. They ride a horse, lead an army, raid the castles of other empires, and protect the castle of their king. The king gets old. In the end the player becomes the king and protects the kingdom forever. **[A]**

### Goals

1. The first minute is a battle, not a menu.
2. A fight needs skill: block, roll, throw, ride, and give orders. It is never only one button. **[P]**
3. Each battle brings something new: a machine, an enemy, a chief, or a thing for the armory.
4. The player always sees what gold is for.
5. It looks like a real 3D game and runs on an iPad in the browser.

### Not goals

- Real history. The empires borrow clothes and castles from it. **[P]**
- Playing together with other people at the same time, or a chat. Players see only the names and the places of others in the lists.
- Money, ads, and links to other pages.

### What the game never does

- It shows no blood. Beaten enemies fall over and leave gold. **[P]**
- It asks for no personal data. The player gives an invented name, and the page says so (section 13).
- It takes nothing away that the player owns. A lost battle still gives half of the gold that they found. **[P]**
- It never hurts the player with a strong blow that they could not see. A red mark on the ground shows it first. **[P]**

## 2. Story

The king gets older while the player wins. A scene in the throne room follows after some victories. The rank stands on the map.

| Scene | When | The king | Rank |
|---|---|---|---|
| Come closer, soldier | First start | Strong, with a brown beard | Soldier |
| You saved my life | After the Night Attack | Strong | Centurion |
| My hair is gray | After the Great Siege | Gray | General |
| I cannot lift my sword | After the Ice Giant | White hair, he does not fight anymore | Right hand of the king |
| Take my crown | After the Dark Emperor | He gives his crown away | King of Rome |

- A touch goes on, and **Skip** ends the scene. Each scene shows one time.
- A player who comes from an older version sees only the last scene that they reached.
- After the last scene the player owns the crown and wears it.

The texts are in `src/ui/story.ts`, and the room is in `src/view/throne.ts`.

## 3. The way through the game

1. **Title.** A robot plays a battle behind the menu, so there is always something to see. "Hail, *name*!" greets the player, and a touch on it changes the name. **Play** opens the first scene or the map.
   - The first time, **Play** asks for the name (section 13). After **OK** the story starts at once.
2. **Map.** Ten places in a row. A victory opens the next one. The player can play each open battle again. **Best Romans** opens the lists.
3. **Briefing.** The king says why, and the page shows the three stars.
4. **Battle.**
5. **Result.** Stars, gold, and the new things in the armory.
6. **Armory.** The hero stands on a stone and wears each thing at once.
7. After the crown the map also shows **Defend your kingdom**.

## 4. Controls

| Touch | Keyboard and mouse | Action |
|---|---|---|
| Left thumb | W, A, S, D | Move |
| Drag on the right side | Mouse, or the arrow keys | Look around |
| Sword | Left button or J | Swing. Hold it to go on |
| Shield | Right button, Shift, or K | Block |
| Round arrow | Space | Roll. On the horse: jump |
| Spear | F or the middle button | Throw a spear |
| Flame | R | Fury of Rome |
| Horse or whistle | E | Call the horse, get on, get off, use a big bow |
| Flag | Q, or 1, 2, 3 | Order for the army |
| Two lines | Esc or P | Pause |

- The iPad comes first, and a PC works too. **[P]** The game sees which one the player uses and shows the right hints.
- When nobody turns the camera for a moment, it moves behind the hero again.
- The first click in a battle locks the mouse, so it can turn without an end. A browser can report large jumps of the mouse at that moment, which no hand made. Until one second after the lock, a jump of more than 100 pixels does not turn the camera.
- The game needs a wide screen. A small device that stands upright shows "Turn your device to the side", and the battle waits.
- The first battle teaches the controls one after the other. Each lesson waits until the player did it. Later battles have one or two tips until the first victory.

## 5. The hero

| Action | Rule |
|---|---|
| Sword | Three quick blows. The third one is 1.8 times as strong, throws people over, and breaks a shield guard. The blow turns to an enemy near the hero |
| Shield | It holds a number of points, and strong blows cost more. An empty shield is broken for 2.5 seconds |
| Perfect block | A block in the last quarter of a second before the blow costs nothing, stuns the enemy, and gives fury. It does not work against arrows |
| Roll | Nothing can hurt the hero while they roll. The next roll comes after 0.75 seconds |
| Spears | Four at the start. One comes back every 3.6 seconds. They fly to the enemy in front, also on a wall, and never through a closed gate |
| Fury of Rome | Blows, kills, and perfect blocks fill the bar. A full bar gives 8 seconds: twice the damage, more reach, more speed, a quarter of the life back, and nothing can hurt the hero |
| Life | After 7 quiet seconds the life comes back up to half. Bread from beaten enemies heals more |

- The hero has 3 lives in a battle, and 2 on Hard. After a fall they come back at the last broken gate with some new soldiers.
- At most 3 soldiers on foot strike at the hero at the same time (4 on Hard). The others wait for their turn. Archers, riders, and chiefs do not count. So a crowd looks dangerous and stays fair.

### The horse **[A]**

- A whistle calls it from everywhere on the player's side of the walls.
- At a gallop it runs enemies over. Spear men who look at the horse hurt it, heavy enemies slow it down.
- A blow from the horse is stronger with more speed.
- It jumps over stakes, and over the red marks on the ground.
- A heavy blow throws the hero off.

## 6. The army **[A]**

Legionaries with swords, archers, and riders. The first army has 8 legionaries and 2 archers.

| Order | What the soldiers do | Protection |
|---|---|---|
| Follow me | They walk in two wings beside the hero and fight near them | A little |
| Charge | They run at all enemies and at the gate | None |
| Shield wall | They hold a tight block where the order came | Much, most of all against arrows |

- Half of the lost soldiers come back at each broken gate and after each fall of the hero. After a wave it is a bit more.
- A lost soldier is not lost for the next battle.
- The barracks in the armory train more soldiers and make all of them stronger: up to 16 legionaries, 8 archers, 6 riders, and training level 6.

## 7. Enemies

| Enemy | What it does | The answer |
|---|---|---|
| Swordsman | Simple blows | Anything |
| Spear man | Long reach, stops a galloping horse | Come from the side, or throw a spear |
| Archer | Shoots from far away and from walls | Spears, own archers, the shield |
| Shield man | Blocks all normal blows from the front | The third blow, the horse, or a blow from behind |
| Brute | Slow and strong. A red circle shows the blow | Leave the circle, then strike |
| Horseman | Gallops past, turns, and comes back | Block, or ride too |
| Elephant | Stamps on a big circle | Leave the circle, then strike |
| Catapult | Throws rocks at the gate, and later at the king | Ride out and destroy it first |

- Guards sleep until they see somebody. One who sees the fight wakes the others of the group.
- Enemies get 15 % more life and 9 % more damage with each battle. Hard adds 25 % to both.

### Chiefs

Each battle ends with a chief. A chief has some of seven moves: slam, spin, charge, leap, a rain of arrows, lines of fire, and a call for guards. Each move shows a red mark first. After a move the chief is open for a moment, and then a blow hits for 50 % more. Below half of the life the chief is faster.

## 8. The ten battles

| # | Battle | Empire | Land | Chief | New |
|---|---|---|---|---|---|
| 1 | The Bandit Fort | Bandits | Forest | Grix | Horse, army, gate |
| 2 | The Gaul Castle | Gauls | Forest | Vercan | Battering ram, big shields |
| 3 | The Night Attack | Bandits | Night | Grix the Angry | The first battle at the own castle, big bows |
| 4 | The Elephants of Carthage | Carthage | Coast | Hanno | Elephants |
| 5 | The Golden Pyramid | Egypt | Desert | Khefru | Two walls |
| 6 | The Great Siege | Carthage | Rome | The Black Rider | Catapults |
| 7 | The Shields of Sparta | Sparta | Marble | Leonax | Many shields |
| 8 | The Ice Giant | Vikings | Snow | Ragnar | The ice sword |
| 9 | The Riders of Persia | Persia | Steppe | Daraxes | A chief on a horse |
| 10 | The Dark Emperor | Dark | Dark | Malachar | The last battle, two walls |

- **A raid** (1, 2, 4, 5, 7 to 10): ride to the castle, break each gate, beat the guards, beat the chief, and raise the flag. The hero, the army, and a battering ram can break a gate. The ram rolls only when a friend is near and no enemy is. Fire pots explode. Three chests hide more gold.
- **A defense** (3 and 6): waves of enemies come to the own castle. The battle is lost when the king falls. Two big bows stand beside the gate. After each wave the soldiers repair a part of the gate, and the king gets some life back.
- **Three stars:** one for the victory, one for no lost life, and one for all chests (raid) or for a gate that never fell (defense).

## 9. The kingdom forever **[A]**

After the crown the player defends the own castle against waves that never end.

- **[P]** The golden eagle takes the place of the old king. When it falls, or when the player loses all lives, the reign ends.
- Each wave comes from another empire, and each fifth wave has a chief.
- **[P]** After each wave the player chooses one of three gifts: soldiers, a better sword, more life, a new gate, one more life, and others. There are 13 gifts, each with a limit. They last for one reign.
- The waves get stronger faster than the hero can, so each reign ends one day. A wave has at most 26 enemies and a chief, so an old iPad can draw it.
- Rome pays gold for each wave. The gold of a reign always stays, also when the player closes the page.
- The game keeps the longest reign, for Normal and for Hard.

## 10. Gold and the armory **[A]**

Gold comes from beaten enemies, chests, victories, and reigns. A first victory pays 120 to 1000 gold. The same victory again pays 40 % of it. Hard pays half more.

There are 71 things in 8 groups. The first thing of each group is free.

| Group | Things | What a better one does |
|---|---|---|
| Weapons | 11 | More damage. Three have magic: ice makes slow, fire burns on, lightning jumps to three more enemies |
| Helmets | 15 | More life |
| Armor | 9 | More life |
| Shields | 8 | The shield holds longer |
| Capes | 8 | The fury bar fills faster |
| Horses | 8 | More speed |
| Horse armor | 4 | The horse hits harder |
| Colors | 8 | Only the look: crest, tunic, shield, and horse cloth |

- Many things open after the victory over the empire that they come from.
- The gold of the campaign is enough for good gear, but not for everything. A robot in the tests buys only with the gold that it finds, and it must win all ten battles.

## 11. Look and sound

### Look

- All models, surfaces, and signs are made in code. There are no model files and no pictures.
- Each empire has its own clothes, shields, castle, and land (`src/view/empires.ts`, `castle.ts`, `themes.ts`).
- **Figures (new in 1.1).** People have faces with eyes, lids, noses, lips, ears, beards, and hair, hands with fingers, and muscles. Clothes have folds, threads, seams, and belts. Metal has scratches and dents, and mail has rings. Horses have muscles, a mane, a tail, hooves, and a full harness. The elephant has a trunk, ears, tusks, a cloth, and a wooden tower.
- **How a figure is built.** Many small pieces become one geometry with bones, so a figure is one draw call. Tubes and round shapes melt into each other where a body has no edge. Clothes and straps lie on the melted body. Dark corners are computed one time and stored in the colors.
- **Three levels of detail.** The hero, the king, and the chiefs have the finest one with up to about 65,000 triangles, and the horse of the hero in full armor has up to 77,000. Soldiers near the camera have a middle one with 15,000 to 25,000, and all others a simple one with 5,000 to 10,000. `tests/figures.test.ts` holds the limits. One figure at most changes its level in each picture, and the finer figures are made while the battle loads, so nobody sees a jump. A slow device uses the middle level for the hero, too, and draws the surfaces without their depth.
- Good light, soft shadows, dust, sparks, snow, and a short stop of the time on a strong blow.

### Sound

Swords, hooves, horns, crowds, and music are computed while the game runs (`src/audio/index.ts`). The music has moods: camp, throne room, battle, chief, and victory. Sound starts after the first touch, because browsers ask for that.

### Settings

Normal or Hard, sound, music, camera speed, shaking on or off, the online part (section 13), and **Delete progress** with a second question.

## 12. Saved progress on the device

The save is in the browser, under the key `roman-raider` (`src/core/save.ts`). It holds the gold, the stars of each battle, the owned and the worn things, the army, the longest reigns, the crown, the seen story scenes, some counts, and the settings.

- The game saves after each battle, each purchase, and each wave of a reign. It does not save the middle of a battle.
- All versions of the game share one save. A version keeps parts that it does not know, so an old version destroys nothing.
- Broken or missing parts get their first value. The game always starts.
- Safari and the icon on the Home Screen each have their own save. The secret code of section 13 brings them together.

## 13. Name, online progress, and the best Romans (new in 1.2)

The model is the online part of Bee Stinger. **The game never waits for the internet.** The device is the first place for each save, and the server has a copy. When the server is away, slow, or full, the game plays the same and sends the news later.

### The name

- Each new player gives a name before the first scene. A player from an older version gives one at the next **Play**. There is no way around it, and online saving can go off later in the settings.
- The page says "Pick a fun name. Do not use your real name." A dice makes one, for example "Brave Iron Eagle".
- A name has 2 to 18 letters, digits, spaces, hyphens, and apostrophes, at most 4 digits, and no word from a small list of bad words. The game and the server check it with the same code (`src/online/names.ts`).
- Two players can have the same name. The name opens nothing.

### The secret code

- Each player has one, for example `ROMA-7KQM-3XWP-9HTA`. The device of a new player chooses it by chance, and the server stores only its hash. It stands in the settings. It takes the place of a login: who has the code has the progress.
- **I have a code** on the name page, or **Use a code** in the settings, joins another device to the player. Both sides keep their best progress. The name, the gold, the clothes, and the difficulty come from the player of the code.
- If the device had a player of its own that no other device uses, that player goes away. So one child does not stand in the lists two times.

### When two copies come together

The game and the server share one rule (`src/online/merge.ts`):

| Part | Rule |
|---|---|
| Stars, longest reigns, army | The higher number |
| Crown, seen scenes, things of the armory | All that one side has |
| Gold, worn things, Normal or Hard | The side that changed last |
| Beaten enemies, taken castles | Each device counts alone, and the sum is the total |
| Sound, music, camera speed, shaking | Stay on the device, because an iPad and a PC need different values |

- **Only the button Delete progress deletes progress.** It raises a number in the copy (`gen`), and the copy with the higher number wins as a whole. So an old copy cannot bring deleted progress back.
- An empty or smaller save does not count as a deletion. The copy brings the rest back. This also means: **Delete progress** in a version before 1.2 empties the save, and version 1.2 brings it back at its next start.
- Things that both devices bought while they were apart all stay, but the gold comes from one side. The player can win a little gold through this and never loses a thing.
- The game sends 4 seconds after the last change, when the page goes away, at the start, when the page comes back, and when the internet comes back. A call without an answer counts as failed after 6 seconds, but only seconds in which the page can listen count. After a failure it tries again after 1 minute, then 2, 4, 8, and 16.

### Best Romans

| Side | Order | A row shows |
|---|---|---|
| Campaign | Won battles, then stars, then who was there first | Place, name, rank, battles of 10, stars |
| Kingdom | Longest reign on Normal, then who was there first | Place, name, waves |
| Kingdom, Hard | The same on Hard | Place, name, waves |

- Each side shows the best 20 and below them the own place. After place 1000 the own place shows "…".
- The page also shows how many enemies and castles the player took on all devices.
- The lists come from the stored progress. There is no call that sends a score.
- The server refuses what cannot happen: a victory without the one before it, a thing whose battle is not won, a crown without the last victory, a reign without a crown or with more than 200 waves. It cannot stop all cheating.

### Settings

- **Your secret code**, **Use a code**, and **Delete my online data** with a second question. That deletes the player, the progress, and the places in the lists from the server. The progress on the device stays, and nothing goes out any more, also from the other devices of the player, until somebody selects **Save it online**.

### The API

One Worker (`src/server/worker.ts`) answers `/api/*`, and one table in a D1 database holds the players (`src/server/schema.ts`). The Worker makes the table itself.

| Call | Code | What it does |
|---|---|---|
| `POST /api/player` | a new one | Makes a player. The same call two times makes only one player |
| `PUT /api/progress` | yes | Brings the copies together and stores the result |
| `PUT /api/name` | yes | Changes the name |
| `GET /api/scores?list=` | only for the own place | The best 20 of `campaign`, `normal`, or `hard` |
| `POST /api/recover` | yes | One more device joins |
| `DELETE /api/player` | yes | Deletes everything of the player |

- For each internet address: 120 calls a minute, and 10 that make a player or use a code. For all together: 20 new players a minute. A call has at most 8 KB.
- Without a database the API answers 503, and the game goes on. Previews of pull requests have none on purpose, if Cloudflare makes them with `npx wrangler preview` (`docs/DEPLOY.md`).
- The single HTML file has no online part: no name page, no lists, and no calls.
- **A field that comes into the copy later** must be allowed to miss in `checkCloud`, because finished versions send their form for ever.

## 14. Hosting, versions, and privacy

- The game is a set of static files on a Cloudflare Worker, and the same Worker answers `/api/`. Each push to `main` puts a new version online. `docs/DEPLOY.md` has the steps.
- The newest version is at the main address. Each finished version stays at its own address, for example `/v1.0/`. The version number on the title page opens the list.
- The game stores itself on the device at the first visit and then works without the internet. It looks for a new version at the start, when it comes back to the front, and every 20 minutes. It changes only on the menu, never in a battle.
- `npm run single` makes one HTML file that needs no server.
- The game talks only to its own address. It loads nothing from other pages, and it has no cookies and no statistics. `public/_headers` forbids other calls, and asks search engines not to list the page.
- **The server stores** the invented name, the progress, a random number for the player and for each device, the times of the first and the last change, and a hash of the secret code. It stores no internet address, no e-mail, and no age, and it writes no log.
- Anyone who can open the game can see the names and the places in the lists. Only the owner can change a bad name or delete a player from outside (`docs/DEPLOY.md`).

## 15. How it is built

| Part | Task | Limit |
|---|---|---|
| `src/sim` | The rules | Knows no 3D, no page, and no clock. The same start number gives the same battle |
| `src/view` | Pictures with Three.js | Reads the rules and never changes them |
| `src/ui` | Pages, signs on the screen, touch, and keys | Plain HTML, no framework |
| `src/audio` | Sound and music | No files |
| `src/core` | The save | |
| `src/online` | Names, secret code, merge rule, lists, and the calls to the server | No page and no 3D. The game and the server share it |
| `src/server` | The Worker for `/api/` and its table | Not in the page. Uses only `src/online` and `src/sim` |
| `src/main.ts` | Brings the parts together | |
| `tools` | Archive of versions, service worker, single file, and a stand-in for the D1 database, so `npm run dev` and the tests have the API | |
| `dev` | Pages and scripts that take pictures of models and battles | Not in the build |

The figures: `sculpt.ts` (heads), `body.ts` (body and bones), `armor.ts`, `helmets.ts`, `arms.ts` (weapons, shields, capes), `beasts.ts` (horses and elephants), `build.ts` (tools for shapes), `material.ts` (surfaces), `men.ts` (puts a person together), and `rig.ts` (moves them).

## 16. Decisions

| Decision | Reason |
|---|---|
| Three.js, TypeScript, and Vite | A browser game needs no installation on the iPad. Types find mistakes early |
| Rules apart from pictures | Tests play whole battles in seconds and without a screen |
| A robot plays the campaign in the tests | It shows after each change that every battle can be won and that the gold is enough |
| Everything made in code | No questions about rights, a small download, and each thing can have each color |
| One draw call for each figure | A whole battle with shadows needs only about 80 to 130 draw calls |
| Shapes that melt instead of finer single shapes | Shoulders, necks, and horse legs looked like stuck-on parts, also with more triangles |
| Dark corners stored in the colors | The effect costs nothing while the game runs. An effect over the whole picture costs time in each picture |
| The game lowers its own quality | A slow device draws fewer points, simpler figures, and simpler surfaces, and the player sets nothing. Without the simpler surfaces, version 1.1 needed about a quarter more time than 1.0 on a slow machine |
| Finished versions are stored as built files in `versions/` | An old version never changes and needs no old tools. The folder gets bigger with each version |
| All versions share one save | The player does not start again after an update |
| The whole game is stored on the device | It works in a car or on a plane |
| A golden eagle in the endless battle | The old king gave his crown away, so something else must need protection |
| Each reign ends one day | An endless game that nobody can lose is boring, and a record needs an end |
| A Worker and not Cloudflare Pages | Cloudflare recommends it for new projects, and an API can come later in the same place |
| No server before version 1.2 | The game had to be fun first |
| A secret code and not a login | A child needs no e-mail and no password, and the server knows nobody |
| The device chooses the code of a new player | When the answer of the server gets lost, the next try brings the same code. Otherwise the player would stand in the lists two times |
| The limit for a call counts single seconds | A slow device can be busy for more than 6 seconds while a battle or the room of the king loads. An answer that is there already must not count as lost |
| Each new player gives a name | The lists need one, and the parent asked for it. An invented name is enough |
| The lists have the side Campaign | The endless battle opens after ten victories. A new player gets a place after the first one |
| The lists come from the stored progress | A score cannot differ from the progress, and nobody can send only a score |
| Only a button deletes progress | The first plan read an empty save as a deletion. Then one old tab, or a browser that lost its store, could delete the progress on all devices |
| Beaten enemies count for each device alone | A sum of two totals would count the same enemy two times |
| The Worker makes its table itself | The owner has to run nothing |
| Server logs are off | They can hold the address of a visitor |
| Random numbers for names in Three.js come from the secure source of the browser | The security check of GitHub reports the other one. The report was fixed and not hidden (`secureNames` in `vite.config.ts`) |

## 17. Quality

Each milestone is one pull request. Before the merge, all of this is green:

- `npm test`: the rules, the armory, the story, the save, the figures, the archive of versions, the online part with a real SQLite, and the robot that wins the campaign from two different starts.
- `npm run build`: types and build.
- `npm run e2e`: a real browser plays with touch and mouse, buys, wins, opens all battles and old versions, starts without the internet, gives a name, brings the progress to a second device, and deletes the online data.
- The checks on GitHub: the same tests, and the security check.

**The game is right when**

- a new player rides, fights, and breaks a gate without help from an adult.
- every battle can be won with the things that the player can have at that point.
- the player always knows what to do next: a line of text and an arrow show it.
- nothing that the player owns gets lost through an update, the pause button, a closed page, a second device, or a server that is away.

**Not checked yet**

- The speed on a real iPad. All measurements come from a computer.
- The balance of the whole campaign on Hard with a real player.
- The API on Cloudflare itself. The tests use the same Worker with the SQLite of Node.

## 18. Versions

| Version | Content |
|---|---|
| 0.1 | The first raid: hero, horse, army, gate, chief, gold |
| 0.2 | The map, ten battles, battles at the own castle, all chiefs, the armory |
| 1.0 | The story with the old king, the crown, and the endless battle |
| 1.1 | New figures: more realistic and more detailed people, horses, and elephants. This document |
| 1.2 | Player name, progress on the server, secret code, and the lists of the best Romans ([issue #4](https://github.com/blackenedstrang/roman-raider/issues/4)) |

## 19. Open questions

1. Is Normal right for the first player, or too easy?
2. Which battle, enemy, or thing does the designer want next?
