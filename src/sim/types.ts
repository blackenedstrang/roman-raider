/**
 * The rules of the game. Nothing in src/sim knows the 3D library or the page, so the tests can play whole missions.
 *
 * The ground is the plane x/z in meters. An angle `yaw` looks to (sin yaw, cos yaw). A raid goes toward +z.
 */
export type Side = 0 | 1;

export type Kind =
  | 'hero' | 'king' | 'eagle' | 'legion' | 'archer' | 'rider'
  | 'sword' | 'spear' | 'bow' | 'shield' | 'brute' | 'horseman' | 'elephant' | 'siege' | 'boss';

export type Act =
  | 'idle' | 'move' | 'windup' | 'strike' | 'recover' | 'stagger' | 'down' | 'dead'
  | 'roll' | 'throw' | 'special' | 'cheer';

export type MoveName = 'slam' | 'spin' | 'charge' | 'leap' | 'volley' | 'summon' | 'fire';

export interface Unit {
  id: number;
  kind: Kind;
  side: Side;
  x: number; z: number; y: number;
  vx: number; vz: number; vy: number;
  /** Push from a hit. It fades quickly. */
  kx: number; kz: number;
  yaw: number;
  r: number;
  hp: number; maxHp: number;
  speed: number; dmg: number; reach: number;
  act: Act;
  /** Seconds in the act, and how long the act lasts. */
  at: number; dur: number;
  cool: number;
  think: number;
  target: number;
  asleep: boolean;
  /** Stands on a wall and does not walk. */
  post: boolean;
  /** Seconds of red flash after a hit, for the view. */
  flash: number;
  blocking: boolean;
  /** Tries to walk around a thing that stands in the way. */
  slide: number; slideDir: number;
  trampled: number;
  /** Seconds that a rider still gallops on after his blow. */
  gallop: number;
  /** Seconds that the unit still burns or is cold. */
  burn: number; cold: number;
  slot: number;
  gone: boolean;
  /** The empire of an enemy. In the endless battle each wave comes from another one. */
  empire: string;
  /** The special move that a boss makes now. */
  move: MoveName | null;
  boss: BossDef | null;
  phase2: boolean;
  summons: number;
  tx: number; tz: number;
}

export interface BossDef {
  id: string; name: string; hp: number; dmg: number; speed: number; scale: number;
  body: 'man' | 'rider' | 'elephant';
  moves: MoveName[];
  guards: Kind[];
}

export interface Box { x0: number; x1: number; z0: number; z1: number; h: number; low?: boolean }
export interface Ring { hw: number; z0: number; z1: number; gateHp: number }
export interface Gate { ring: number; z: number; hp: number; maxHp: number; side: Side; box: Box; shake: number }

export interface Shot {
  id: number; side: Side; kind: 'arrow' | 'pilum' | 'bolt' | 'boulder';
  x: number; y: number; z: number; vx: number; vy: number; vz: number;
  dmg: number; life: number; age: number; stuck: boolean; hits: number[]; pierce: number;
}
export interface Danger {
  id: number; shape: 'circle' | 'line'; kind: 'slam' | 'arrows' | 'boulder' | 'charge' | 'fire';
  x: number; z: number; r: number; yaw: number; len: number; t: number; dur: number; dmg: number; side: Side; by: number;
}
export interface Loot { id: number; kind: 'coin' | 'gem' | 'bread'; value: number; x: number; y: number; z: number; vx: number; vy: number; vz: number; age: number }
export interface Chest { x: number; z: number; open: boolean; gold: number }
export interface Pot { x: number; z: number; alive: boolean }
export interface Ballista { x: number; z: number; yaw: number; pitch: number; cool: number }
export interface Horse { x: number; z: number; yaw: number; speed: number; y: number; vy: number; state: 'free' | 'ridden' | 'coming'; stuck: number }
export interface Ram { x: number; z: number; ring: number; t: number; moving: boolean; hit: number }

export type Order = 'follow' | 'charge' | 'wall';

export interface Input {
  /** Move on the stick: x to the right, y forward, seen from the camera. */
  mx: number; my: number;
  camYaw: number; camPitch: number;
  attack: boolean; shield: boolean; dodge: boolean; pilum: boolean; fury: boolean; use: boolean;
  order: Order | null;
}
export const noInput = (): Input => ({ mx: 0, my: 0, camYaw: 0, camPitch: 0, attack: false, shield: false, dodge: false, pilum: false, fury: false, use: false, order: null });

export interface HeroStats {
  maxHp: number; dmg: number; guard: number; horseSpeed: number; furyGain: number; pilumDmg: number; pilums: number;
  /** More damage when the horse runs enemies over. */
  trample: number;
  power: Power | null;
}
/** What a magic sword does: fire burns, ice makes slow, and lightning jumps to the next enemies. */
export type Power = 'fire' | 'ice' | 'lightning';
export interface ArmyStats { legion: number; archers: number; riders: number; level: number }

export type Theme = 'forest' | 'coast' | 'desert' | 'marble' | 'snow' | 'steppe' | 'rome' | 'night' | 'dark';

export interface Group { x: number; z: number; kinds: Partial<Record<Kind, number>> }
export interface Wave { kinds: Partial<Record<Kind, number>>; boss?: string; empire?: string }
export interface Mission {
  id: string;
  type: 'raid' | 'defend' | 'endless';
  /** How old the king is: 0 strong, 1 gray, 2 too old to fight. */
  king: 0 | 1 | 2;
  name: string; empire: string; theme: Theme;
  /** What the king says before the mission. */
  words: string;
  level: number;
  gold: number;
  boss: string | null;
  rings: Ring[];
  groups: Group[];
  wallBows: number;
  barricades: { x: number; z: number; hw: number }[];
  chests: { x: number; z: number }[];
  pots: { x: number; z: number }[];
  ram: boolean;
  waves: Wave[];
}

export type EventKind =
  | 'swing' | 'hit' | 'heavy' | 'block' | 'parry' | 'hurt' | 'kill' | 'shoot' | 'throw' | 'stick' | 'boom' | 'slam'
  | 'coin' | 'gem' | 'bread' | 'chest' | 'gatehit' | 'gatebreak' | 'mount' | 'dismount' | 'whistle' | 'jump' | 'land' | 'roll'
  | 'fury' | 'furyend' | 'order' | 'bossin' | 'bossdown' | 'roar' | 'wave' | 'waveclear' | 'down' | 'respawn' | 'reinforce'
  | 'flag' | 'won' | 'lost' | 'bolt' | 'guardbreak' | 'message' | 'trample' | 'boon' | 'gallop' | 'zap';
export interface Ev { k: EventKind; x: number; y: number; z: number; n: number; s: string }
