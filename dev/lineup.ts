import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { look } from '../src/view/look';
import { Elephant, Man, Steed, type ManAct } from '../src/view/rig';
const r = new THREE.WebGLRenderer({ antialias: true }); r.setSize(innerWidth, innerHeight); document.body.append(r.domElement);
r.toneMapping = THREE.ACESFilmicToneMapping; r.shadowMap.enabled = true;
const s = new THREE.Scene(); s.background = new THREE.Color(0x9fc4e0);
s.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment()).texture; s.environmentIntensity = 0.5;
const sun = new THREE.DirectionalLight(0xfff0d8, 3); sun.position.set(5, 9, 8); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12 }); s.add(sun, new THREE.HemisphereLight(0xbfdcff, 0x8a7a55, 1));
const g = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x7f9a52 })); g.rotation.x = -Math.PI / 2; g.receiveShadow = true; s.add(g);
const cam = new THREE.PerspectiveCamera(35, innerWidth / innerHeight, 0.1, 100);
const q = new URLSearchParams(location.search), page = q.get('p') ?? '0';
const looks = [look({ capeKind: 'plain', helmet: 'centurion' }), look({}), look({ armor: 'muscle', armorColor: 0xe0ac3c, helmet: 'corinth', helmetColor: 0xe0ac3c, shield: 'hoplon', weapon: 'spear', capeKind: 'eagle' }),
  look({ armor: 'fur', armorColor: 0x6d4c30, tunic: 0x55613a, helmet: 'horned', beard: 0xb0642a, weapon: 'bigaxe', shield: 'none', wide: 1.2 }), look({ armor: 'leather', armorColor: 0x7a4a26, tunic: 0x4d6b3a, helmet: 'hood', helmetColor: 0x44552f, weapon: 'bow' }),
  look({ armor: 'scales', armorColor: 0xd8a83a, helmet: 'nemes', helmetColor: 0x2456a8, trim: 0xf0c040, weapon: 'khopesh', shield: 'sun', tunic: 0xf0ead8, skin: 0x9a6238 }), look({ armor: 'plate', armorColor: 0x35303c, helmet: 'skull', helmetColor: 0xd8d0c0, weapon: 'flame', shield: 'spiked', shieldColor: 0x2a2030, capeKind: 'rags', cape: 0x401010 }),
  look({ armor: 'robe', tunic: 0x6a2a8a, helmet: 'crown', beard: 0xd8d8d8, hair: 0xd0d0d0, capeKind: 'fur', cape: 0x8a1020, weapon: 'staff', weaponColor: 0xffd060, shield: 'none' }), look({ helmet: 'lion', helmetColor: 0xc98a3a, crest: 0x8a4a1a, armor: 'chain', shield: 'lion', weapon: 'hammer', weaponColor: 0x9aa4ae, capeKind: 'wings', cape: 0xffffff })];
const acts: ManAct[] = ['stand', 'run', 'swing1', 'swing3', 'aim', 'block', 'wind', 'throw', 'cheer'];
if (page === '0' || page === '1' || page === '3') { looks.forEach((l, i) => { const m = new Man(l); for (let k = 0; k < 60; k++) m.pose({ act: page === '1' ? acts[i]! : 'stand', t: page === '1' ? 0.22 : 0, dur: 0.4, speed: page === '1' && i === 1 ? 6 : 0, step: 0.9, mounted: false, guard: false, big: i === 3 }, 0.03); m.root.position.set((i - 4) * 1.35, 0, 0); m.root.rotation.y = page === '3' ? Math.PI : page === '1' ? 0.7 : 0.15; s.add(m.root); }); cam.position.set(0, 1.9, 13); cam.lookAt(0, 1.05, 0); }
else { const h = (['none', 'gold', 'dark', 'mail'] as const).map((a, i) => new Steed({ coat: [0x6b3f22, 0xf0ece4, 0x1c181c, 0x8a5a30][i]!, mane: [0x1e120a, 0xffffff, 0x300808, 0xe8d8a0][i]!, cloth: 0xa8231c, trim: 0xe0ac3c, armor: a, extra: (['none', 'wings', 'flame', 'horn'] as const)[i]! }));
  h.forEach((x, i) => { for (let k = 0; k < 60; k++) x.pose(i === 1 ? 12 : i * 1.5, 0.9, 0, 0.03); x.root.position.set((i - 2.1) * 2.9, 0, 0); x.root.rotation.y = 0.9; s.add(x.root); const m = new Man(looks[i]!); for (let k = 0; k < 60; k++) m.pose({ act: i === 1 ? 'swing1' : 'stand', t: 0.2, dur: 0.4, speed: 0, step: 0, mounted: true, guard: false, big: false }, 0.03); m.root.position.set((i - 2.1) * 2.9, 0.62, 0); m.root.rotation.y = 0.9; s.add(m.root); });
  const e = new Elephant(0x6a2a8a, 0xe0ac3c); for (let k = 0; k < 60; k++) e.pose(0, 0, 'walk', 0, 0.03); e.root.position.set(6.4, 0, -2.5); e.root.rotation.y = -0.3; s.add(e.root); cam.position.set(0.8, 3, 15); cam.lookAt(0.8, 1.6, 0); }
r.render(s, cam); (window as never as { ready: boolean }).ready = true;
