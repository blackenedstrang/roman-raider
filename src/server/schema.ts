/**
 * The table of the online progress. This is the only place that describes it.
 * The Worker makes it itself when it is missing, so nobody has to run a migration.
 * To change a table that already holds data, add a new statement that also works on the old table.
 */
import { LISTS } from '../online/ranking';

export const SCHEMA = [
  // One row for each player. `code_hash` is the SHA-256 of the secret code; the code itself is not stored.
  // `save` is a CloudSave of src/online/merge.ts as JSON. `shared` is 1 after a second device used the code.
  // Each list of the best Romans has its number (scoreOf in src/online/ranking.ts) and the time when the player came there.
  // Both come from `save`, and one statement writes all of them, so a list never differs from the progress.
  `CREATE TABLE IF NOT EXISTS players (
    id TEXT PRIMARY KEY,
    code_hash TEXT NOT NULL UNIQUE,
    name TEXT NOT NULL,
    save TEXT NOT NULL,
    shared INTEGER NOT NULL DEFAULT 0,
    ${LISTS.map((l) => `${l} INTEGER NOT NULL, ${l}_at INTEGER NOT NULL,`).join('\n    ')}
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL
  ) WITHOUT ROWID`,
  ...LISTS.map((l) => `CREATE INDEX IF NOT EXISTS best_${l} ON players (${l} DESC, ${l}_at) WHERE ${l} > 0`),
];
