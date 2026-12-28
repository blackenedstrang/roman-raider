/** Draws the icons of the home screen: `node tools/make_icons.mjs`. */
import { chromium } from '@playwright/test';
const comb = Array.from({ length: 15 }, (_, i) => { const a = -100 + i * 14.3; return `<path d="M-16 -136 L-26 -236 L26 -236 L16 -136z" transform="translate(256 262) rotate(${a})" fill="${i % 2 ? '#d8322a' : '#b01f1a'}"/>`; }).join('');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><radialGradient id="b" cx=".5" cy=".35"><stop offset="0" stop-color="#ffdf8a"/><stop offset=".55" stop-color="#d8881c"/><stop offset="1" stop-color="#7a1c10"/></radialGradient><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#8a5a10"/><stop offset=".35" stop-color="#ffe9a0"/><stop offset=".6" stop-color="#eab43a"/><stop offset="1" stop-color="#8a5210"/></linearGradient></defs>
<rect width="512" height="512" fill="url(#b)"/>${Array.from({ length: 16 }, (_, i) => `<path d="M256 262L236 -200h40z" transform="rotate(${i * 22.5} 256 262)" fill="#fff" opacity=".13"/>`).join('')}${comb}
<path d="M112 250a144 150 0 0 1 288 0l8 74-34 116-52 22-24-122 14-50H200l14 50-24 122-52-22-34-116z" fill="url(#g)" stroke="#4a1c08" stroke-width="12" stroke-linejoin="round"/>
<path d="M150 292h84l18 26v124h-40l-34-86zM362 292h-84l-18 26v124h40l34-86z" fill="#2a0f0a"/><path d="M106 250h300v30H106z" fill="#fff0b8" stroke="#4a1c08" stroke-width="9"/>
<path d="M240 262h32v170l-16 26-16-26z" fill="url(#g)" stroke="#4a1c08" stroke-width="9"/><circle cx="196" cy="322" r="11" fill="#ffb03a"/><circle cx="316" cy="322" r="11" fill="#ffb03a"/></svg>`;
const b = await chromium.launch();
for (const s of [180, 192, 512]) { const p = await b.newPage({ viewport: { width: s, height: s } }); await p.setContent(`<body style="margin:0">${svg.replace('<svg ', `<svg width="${s}" height="${s}" style="display:block" `)}`); await p.screenshot({ path: `public/icons/icon-${s}.png` }); }
await b.close();
