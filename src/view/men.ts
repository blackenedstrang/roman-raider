import * as THREE from 'three';
import { armor, dressed } from './armor';
import { cape, shield, weapon } from './arms';
import { ARM_X, B, body, face, LEG_X, MAN_BONES } from './body';
import { Builder, shelf, type Level } from './build';
import { helmet } from './helmets';
import { lookKey, type Look } from './look';

export { B, MAN_BONES };
/** How big a head is, and the height of its middle. */
const HEAD = new THREE.Matrix4().makeScale(0.9, 0.9, 0.9).setPosition(0, 1.722, 0.004);

const keep = shelf([10, 40, 60]);
/** The whole person as one geometry. The level tells how exact it is. */
export const manGeometry = (l: Look, level: Level = 0): THREE.BufferGeometry => keep(lookKey(l), level, () => build(l, level));

function build(l: Look, level: Level): THREE.BufferGeometry {
  const b = new Builder(level), w = l.wide, open = l.helmet === 'none' || l.helmet === 'crown' || l.helmet === 'laurel';
  body(b, l, dressed(l));
  armor(b, l);
  b.bone = B.head;
  const from = b.parts.length;
  face(b, l, { hair: open });
  helmet(b, l);
  b.move(from, HEAD);
  cape(b, l);
  // Less light under the chin, under the arms, between the legs, and under the skirt.
  b.dim([[0, 1.72, 0.0, 0.12], [0, 1.4, 0, 0.17 * w], [0, 1.2, 0, 0.15 * w], [0, 0.94, 0, 0.17 * w], ...[1, -1].flatMap((s) => [[ARM_X * s * w, 1.32, 0, 0.055], [ARM_X * s * w, 1.05, 0, 0.045], [LEG_X * s, 0.72, 0, 0.08], [LEG_X * s, 0.34, 0, 0.055], [LEG_X * s, 0.0, 0.03, 0.07]] as [number, number, number, number][])]);
  weapon(b, l);
  shield(b, l);
  return b.build();
}
