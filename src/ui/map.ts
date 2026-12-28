import { isOpen, MISSIONS, nextMission } from '../sim/missions';
import type { Mission } from '../sim/types';
import { h, svg } from './dom';
import { icon } from './icons';
import { stars } from './pages';

type Go = () => void;
/** The places on the map, in a picture of 1000 x 560. */
const AT: Record<string, [number, number]> = { bandits: [366, 150], gauls: [214, 196], night: [382, 262], carthage: [372, 428], egypt: [742, 478], siege: [500, 312], sparta: [592, 352], vikings: [420, 66], persia: [900, 318], dark: [742, 128] };
const tree = (x: number, y: number) => `<path d="M${x} ${y}l-7 14h14zM${x} ${y + 7}l-9 15h18z" fill="#6f8a4a" stroke="#4a5a2c" stroke-width="1"/>`;
const hill = (x: number, y: number, s = 1, snow = false) => `<path d="M${x - 20 * s} ${y + 18 * s}L${x} ${y - 14 * s}L${x + 20 * s} ${y + 18 * s}z" fill="#b0895a" stroke="#6a4a28" stroke-width="1.500"/><path d="M${x} ${y - 14 * s}l${7 * s} ${11 * s}-${4 * s} ${2 * s}-${3 * s}-${4 * s}-${4 * s} ${5 * s}-${3 * s}-${4 * s}z" fill="${snow ? '#fff' : '#e8d4a8'}"/>`;
const wave = (x: number, y: number) => `<path d="M${x} ${y}q6-6 12 0t12 0t12 0" fill="none" stroke="#5a93a0" stroke-width="2" opacity=".7"/>`;
const ship = (x: number, y: number) => `<g stroke="#4a2c14" stroke-width="1.500"><path d="M${x - 20} ${y}h40c-3 10-9 13-20 13s-17-3-20-13z" fill="#8a5a30"/><path d="M${x} ${y}v-28"/><path d="M${x + 1} ${y - 27}c14 5 15 17 1 23z" fill="#c8362a"/></g>`;
const pyramid = (x: number, y: number, s: number) => `<path d="M${x} ${y - 24 * s}l${24 * s} ${24 * s}h-${48 * s}z" fill="#e8c070" stroke="#8a6228" stroke-width="1.500"/><path d="M${x} ${y - 24 * s}l${24 * s} ${24 * s}h-${16 * s}z" fill="#c89a4a"/>`;

function land(): SVGSVGElement {
  const route = MISSIONS.map((m) => AT[m.id]!), dots = route.map(([x, y], i) => (i ? `Q${(x + route[i - 1]![0]) / 2 + (i % 2 ? 26 : -26)} ${(y + route[i - 1]![1]) / 2 - 24} ${x} ${y}` : `M${x} ${y}`)).join('');
  return svg(`<defs><radialGradient id="ld" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#f4dfae"/><stop offset="1" stop-color="#d9b678"/></radialGradient><radialGradient id="se" cx=".5" cy=".5" r=".75"><stop offset="0" stop-color="#9fc9c6"/><stop offset="1" stop-color="#6fa3ac"/></radialGradient></defs>
    <rect width="1000" height="560" fill="url(#se)"/>
    <g fill="none" stroke="#4f8894" stroke-width="16" opacity=".25" stroke-linejoin="round"><use href="#eu"/><use href="#af"/></g>
    <g fill="url(#ld)" stroke="#7a5228" stroke-width="3" stroke-linejoin="round">
      <path id="eu" d="M-5 118C24 112 40 122 62 132 84 140 108 126 122 112 134 92 160 84 186 88 214 92 238 78 268 72 292 66 304 48 330 44 340 24 352 10 362-5H1005V565H886C872 520 862 470 846 424 838 398 812 386 782 388 748 392 722 384 700 372 676 362 664 348 668 326 674 308 690 298 706 290 690 282 664 286 644 278 632 272 620 280 616 294 622 312 626 334 618 356 614 376 602 386 590 380 576 372 570 350 560 332 546 308 528 286 510 268 494 252 478 240 460 236 446 234 440 244 446 258 458 280 484 298 504 316 516 328 512 342 500 336 494 352 490 368 476 376 466 372 470 356 468 340 446 320 420 298 398 272 384 252 366 240 344 246 320 256 296 258 280 270 262 286 260 312 244 334 226 358 190 372 156 366 120 360 96 374 66 352 44 334 52 296 48 262 56 240 92 240 124 236 150 226 146 196 126 176 104 160 62 160 34 152 14 148 4 146-5 146Z"/>
      <path id="af" d="M-5 446C60 424 126 436 186 424 254 412 318 402 368 402 396 402 406 418 400 434 412 456 452 462 494 464 546 468 566 446 606 452 664 462 722 474 792 466 842 462 868 492 886 565H-5Z"/>
      <path d="M418 384c16-8 38-8 50-4-2 12-10 20-22 22-14-2-24-8-28-18zM330 300c10-6 16 4 14 18s-10 28-16 22-8-30 2-40zM640 412c18-6 40-4 52 0-14 8-40 10-52 0zM770 420c12-8 28-8 36-4-8 10-24 14-36 4z"/>
      <path d="M150 20c14-14 34-18 48-8s8 26-4 40-34 18-46 10-10-30 2-42z"/>
    </g>
    ${[[250, 120], [276, 134], [300, 118], [170, 140], [196, 124], [540, 150], [566, 164], [590, 146], [640, 96], [460, 120], [486, 108], [664, 210], [96, 300], [120, 316]].map(([x, y]) => tree(x!, y!)).join('')}
    ${hill(330, 198, 1, true)}${hill(410, 210, 0.9, true)}${hill(436, 198, 0.75, true)}${hill(560, 236, 0.8)}${hill(800, 230, 1.1)}${hill(836, 246, 0.9)}${hill(700, 80, 1)}${hill(790, 92, 1.2)}${hill(480, 36, 1, true)}${hill(520, 50, 0.8, true)}${hill(160, 500, 1)}${hill(200, 516, 0.8)}${hill(860, 180, 1)}
    ${pyramid(690, 520, 1.1)}${pyramid(664, 528, 0.7)}${pyramid(800, 530, 0.8)}
    ${[[100, 400], [300, 370], [540, 400], [620, 430], [730, 430], [20, 60], [70, 210], [256, 30], [560, 300], [430, 330]].map(([x, y]) => wave(x!, y!)).join('')}${ship(250, 384)}${ship(532, 432)}
    <path d="${dots}" fill="none" stroke="#9c1a16" stroke-width="3.500" stroke-dasharray="3 10" stroke-linecap="round" opacity=".8"/>
    <g transform="translate(930 90)" stroke="#6a4520" stroke-width="1.500"><circle r="30" fill="#f4dfae"/><path d="M0-40 7 0 0 40-7 0z" fill="#9c1a16"/><path d="M-40 0 0-7 40 0 0 7z" fill="#e0ac3c"/></g>
    <rect x="6" y="6" width="988" height="548" fill="none" stroke="#7a4a20" stroke-width="6"/><rect x="14" y="14" width="972" height="532" fill="none" stroke="#e0ac3c" stroke-width="2"/>`, '0 0 1000 560', 'land');
}

export function mapPage(o: { won: Record<string, number>; gold: number; news: boolean; pick: (m: Mission) => void; armory: Go; back: Go; rank: string; best: number; reign: Go | null; board: Go | null }): HTMLElement {
  const next = nextMission(o.won);
  const places = MISSIONS.map((m, i) => {
    const open = isOpen(m.id, o.won), had = o.won[m.id] ?? 0, [x, y] = AT[m.id]!;
    return h(`button.place${m === next ? '.next' : ''}${open ? '' : '.shut'}${m.type === 'raid' ? '' : '.home'}`, { type: 'button', disabled: !open, style: `left:${x / 10}%;top:${y / 5.6}%`, 'aria-label': open ? m.name : 'Not open yet', onclick: () => o.pick(m) },
      h('i', null, icon(!open ? 'lock' : m.type === 'raid' ? 'castle' : 'shield')), h('b', null, `${i + 1}`), h('span', null, open ? m.name : '?'), had ? stars(had) : null);
  });
  return h('div.page.map', null, h('div.chart', null, land(), ...places),
    h('div.bar1', null, h('button.btn2.quiet', { type: 'button', onclick: o.back }, 'Back'), h('div.rank', null, icon(o.reign ? 'crown' : 'eagle'), o.rank), h('div.gold', null, icon('coin'), String(o.gold))),
    h('div.bar2', null, o.reign && o.best ? h('div.best', null, `Record: ${o.best} ${o.best === 1 ? 'wave' : 'waves'}`) : null, o.board ? h('button.btn2.quiet', { type: 'button', onclick: o.board }, 'Best Romans') : null, h(`button.btn2${o.news ? '.new' : ''}`, { type: 'button', onclick: o.armory }, 'Armory'), next && isOpen(next.id, o.won) ? h('button.go', { type: 'button', onclick: () => o.pick(next) }, 'Next battle') : null, o.reign ? h('button.go', { type: 'button', onclick: o.reign }, 'Defend your kingdom') : null));
}
