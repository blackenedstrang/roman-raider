import { svg } from './dom';
const G = '#ffd56a', D = '#5a2a10', W = '#fff6e0', R = '#d8322a', S = '#dfe6ec';
const I = {
  sword: `<path d="M39 5 43 9 21 33 15 27z" fill="${S}" stroke="${D}" stroke-width="2"/><path d="M39 5 41 7 18 30 15 27z" fill="#fff"/><path d="M10 25 23 38" stroke="${G}" stroke-width="5" stroke-linecap="round"/><path d="M15 33 7 41" stroke="#8a4a22" stroke-width="5" stroke-linecap="round"/><circle cx="6.500" cy="41.500" r="3.500" fill="${G}"/>`,
  shield: `<path d="M8 7h32v18c0 9-8 15-16 18C16 40 8 34 8 25z" fill="${R}" stroke="${G}" stroke-width="3"/><circle cx="24" cy="22" r="5" fill="${G}"/><path d="M24 10v7M24 27v9M12 14l7 5M36 14l-7 5M13 30l6-5M35 30l-6-5" stroke="${G}" stroke-width="2.500" stroke-linecap="round"/>`,
  horse: `<path d="M14 43c-1-9 2-13 6-17-5 2-9 3-12 1-2-2-1-5 2-7l10-9 1-6 5 5c9 1 14 9 14 18 0 7-2 11-2 15z" fill="#a8642f" stroke="${D}" stroke-width="2"/><path d="M26 10c9 1 14 9 14 18 0 7-2 11-2 15h-6c3-9 3-23-6-33z" fill="${D}"/><circle cx="20" cy="17" r="2" fill="#fff"/><circle cx="20" cy="17" r="1" fill="#000"/>`,
  whistle: `<path d="M6 18h20l4-5h5v6a12 12 0 1 1-20 5H6z" fill="${G}" stroke="${D}" stroke-width="2"/><circle cx="24" cy="29" r="5" fill="${D}"/><path d="M38 8l4-4M41 14h5M34 7V2" stroke="${W}" stroke-width="2.500" stroke-linecap="round"/>`,
  pilum: `<path d="M5 43 32 16" stroke="#b07a45" stroke-width="4" stroke-linecap="round"/><path d="M29 14 43 5 34 19z" fill="${S}" stroke="${D}" stroke-width="2"/><path d="M5 43l-1-8 6-6 1 7 7 1-6 6z" fill="${R}"/>`,
  roll: `<path d="M38 13A17 17 0 1 0 41 27" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round"/><path d="M41 5v12H29z" fill="${G}"/><circle cx="24" cy="24" r="6" fill="${G}"/>`,
  jump: `<path d="M8 40c4-22 24-26 31-6" fill="none" stroke="${W}" stroke-width="4" stroke-dasharray="4 5" stroke-linecap="round"/><path d="M24 4l11 13H28v10h-8V17h-7z" fill="${G}" stroke="${D}" stroke-width="2"/>`,
  fury: `<path d="M25 3c3 9 14 14 14 27a15 15 0 0 1-30 0c0-7 4-10 5-16 4 2 5 5 6 8 4-6 5-11 5-19z" fill="#ff7a1c" stroke="#7a1a05" stroke-width="2"/><path d="M24 21c2 5 7 8 7 14a7 7 0 0 1-14 0c0-6 5-8 7-14z" fill="#ffe27a"/>`,
  follow: `<path d="M22 5h3v39h-3z" fill="#b07a45"/><path d="M8 11h31v14l-5-3-5 3-5-3-6 3-5-3-5 3z" fill="#2f9a50" stroke="${G}" stroke-width="2"/><circle cx="23.500" cy="6" r="4" fill="${G}"/>`,
  charge: `<path d="M22 5h3v39h-3z" fill="#b07a45"/><path d="M8 11h31v14l-5-3-5 3-5-3-6 3-5-3-5 3z" fill="${R}" stroke="${G}" stroke-width="2"/><path d="M15 17h12l-3-3 3 3-3 3" stroke="${W}" stroke-width="2.500" fill="none"/><circle cx="23.500" cy="6" r="4" fill="${G}"/>`,
  wall: `<g stroke="${G}" stroke-width="2" fill="#3466c0"><path d="M3 14h13v24H3zM17.500 14h13v24h-13zM32 14h13v24H32z"/></g><g fill="${G}"><circle cx="9.500" cy="26" r="3"/><circle cx="24" cy="26" r="3"/><circle cx="38.500" cy="26" r="3"/></g>`,
  ballista: `<path d="M24 6v34" stroke="#b07a45" stroke-width="5"/><path d="M5 20c8-9 30-9 38 0" fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round"/><path d="M5 20l19 14 19-14" fill="none" stroke="${W}" stroke-width="2"/><path d="M24 2l5 9H19z" fill="${S}"/>`,
  leave: `<path d="M8 6h20v36H8z" fill="#7a4a26" stroke="${G}" stroke-width="2"/><path d="M22 24h20M34 16l8 8-8 8" fill="none" stroke="${W}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  coin: `<circle cx="24" cy="24" r="19" fill="#e8a820" stroke="#8a5a10" stroke-width="2"/><circle cx="24" cy="24" r="14" fill="${G}"/><path d="M17 31c0-8 2-15 7-15s7 7 7 15zM19 18l5-5 5 5" fill="#b87a14"/>`,
  pause: `<path d="M14 9h7v30h-7zM27 9h7v30h-7z" fill="${W}"/>`,
  star: `<path d="M24 4l6 13 14 2-10 10 2.500 14L24 36l-12.500 7L14 29 4 19l14-2z" fill="${G}" stroke="#8a5a10" stroke-width="2"/>`,
  nostar: `<path d="M24 4l6 13 14 2-10 10 2.500 14L24 36l-12.500 7L14 29 4 19l14-2z" fill="rgba(0,0,0,.35)" stroke="#8a6a40" stroke-width="2"/>`,
  eagle: `<path d="M24 9c3 0 4 2 4 4 5-1 11-3 17-8-1 11-7 17-14 19l2 8-6-3-3 8-3-8-6 3 2-8C10 22 4 16 3 5c6 5 12 7 17 8 0-2 1-4 4-4z" fill="${G}" stroke="#8a5a10" stroke-width="1.500"/>`,
  lock: `<path d="M14 21v-6a10 10 0 0 1 20 0v6" fill="none" stroke="#9a8a70" stroke-width="5"/><rect x="9" y="20" width="30" height="22" rx="4" fill="#6a5a48" stroke="#3a2a1c" stroke-width="2"/><circle cx="24" cy="30" r="4" fill="#2a1c10"/>`,
  heart: `<path d="M24 42C8 31 4 23 6 15c3-9 14-9 18-1 4-8 15-8 18 1 2 8-2 16-18 27z" fill="${R}" stroke="#5a0a0a" stroke-width="2"/>`,
  castle: `<path d="M6 42V16h5v5h5v-5h5v5h6v-5h5v5h5v-5h5v26z" fill="#d8c8a4" stroke="${D}" stroke-width="2"/><path d="M19 42V33a5 5 0 0 1 10 0v9z" fill="${D}"/><path d="M24 16V4l11 4-11 4" fill="${R}" stroke="${D}" stroke-width="1.500"/>`,
  helmet: `<path d="M10 14C12 5 36 5 38 14l-3 3H13z" fill="${R}" stroke="${D}" stroke-width="2"/><path d="M11 30c-1-12 4-17 13-17s14 5 13 17l-2 12h-6l1-12-6-2-6 2 1 12h-6z" fill="${S}" stroke="${D}" stroke-width="2"/><path d="M11 27h26" stroke="${G}" stroke-width="3"/>`,
  armor: `<path d="M9 12l9-5c2 4 10 4 12 0l9 5-3 9 1 20H11l1-20z" fill="${S}" stroke="${D}" stroke-width="2"/><path d="M12 22h24M12 28h24M11.500 34h25" stroke="${D}" stroke-width="1.500"/><circle cx="24" cy="16" r="3" fill="${G}"/>`,
  cape: `<path d="M16 7h16l7 34c-5 3-9-1-15 1s-10 2-15-1z" fill="${R}" stroke="${D}" stroke-width="2"/><path d="M20 12l-4 27M28 12l4 27M24 12v28" stroke="#8a1610" stroke-width="2"/><circle cx="16" cy="8" r="4" fill="${G}"/><circle cx="32" cy="8" r="4" fill="${G}"/>`,
  saddle: `<path d="M6 16c8-7 28-7 36 0l-3 21c-9 4-21 4-30 0z" fill="${R}" stroke="${G}" stroke-width="3"/><path d="M14 14c4 7 16 7 20 0l1-5c-6 5-16 5-22 0z" fill="#8a5a30" stroke="${D}" stroke-width="2"/><circle cx="24" cy="29" r="4" fill="${G}"/>`,
  paint: `<path d="M24 5C12 5 4 13 4 24s9 19 20 19c5 0 5-4 3-7s0-6 4-6h6c4 0 7-3 7-8C44 12 35 5 24 5z" fill="#e8c890" stroke="${D}" stroke-width="2"/><circle cx="14" cy="18" r="4" fill="${R}"/><circle cx="24" cy="12" r="4" fill="${G}"/><circle cx="34" cy="17" r="4" fill="#3a6ad0"/><circle cx="13" cy="29" r="4" fill="#3f9a50"/>`,
  bow: `<path d="M12 5c22 6 26 26 24 37" fill="none" stroke="#a8642f" stroke-width="5" stroke-linecap="round"/><path d="M12 5 36 42" stroke="${W}" stroke-width="2"/><path d="M7 41 38 12" stroke="${G}" stroke-width="3"/><path d="M42 8l-3 10-7-7z" fill="${S}" stroke="${D}" stroke-width="1.500"/>`,
  crown: `<path d="M5 14l10 9 9-16 9 16 10-9-4 25H9z" fill="${G}" stroke="#8a5a10" stroke-width="2"/><circle cx="24" cy="31" r="4" fill="${R}"/><circle cx="14" cy="31" r="2.500" fill="#3a6ad0"/><circle cx="34" cy="31" r="2.500" fill="#3a6ad0"/>`,
};
export type Icon = keyof typeof I;
export const icon = (k: Icon, cls = ''): SVGSVGElement => svg(I[k], '0 0 48 48', cls);
