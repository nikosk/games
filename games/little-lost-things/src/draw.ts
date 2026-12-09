// Tiny helpers that return SVG strings.
export const p = (d: string, fill: string, more = '') => `<path d="${d}" fill="${fill}" ${more}/>`;
export const l = (d: string, stroke: string, w = 4, more = '') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
export const c = (x: number, y: number, r: number, fill: string, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
export const e = (x: number, y: number, rx: number, ry: number, fill: string, rot = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${rot ? `transform="rotate(${rot} ${x} ${y})"` : ''}/>`;
export const r = (x: number, y: number, w: number, h: number, rx: number, fill: string, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" ${more}/>`;
export const at = (x: number, y: number, s: number, body: string, rot = 0, flip = false) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})">${body}</g>`;
export const many = (n: number, f: (i: number) => string) => Array.from({ length: n }, (_, i) => f(i)).join('');
/** Repeatable scatter value from 0 to 1. */
export const rnd = (i: number) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

export const star = (x: number, y: number, size: number, fill: string, n = 5, inner = .48) => p('M' + Array.from({ length: n * 2 }, (_, i) => {
  const a = -Math.PI / 2 + i * Math.PI / n, q = i % 2 ? size * inner : size;
  return `${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}`;
}).join('L') + 'Z', fill, `stroke="${fill}" stroke-width="${size * .18}" stroke-linejoin="round"`);

export const flake = (x: number, y: number, s: number, col = '#fff') => l(many(6, (i) => {
  const a = i * Math.PI / 3, f = (q: number, t: number) => `${(x + Math.cos(a + t) * q).toFixed(1)} ${(y + Math.sin(a + t) * q).toFixed(1)}`;
  return `M${x} ${y}L${f(s, 0)}M${f(s * .6, 0)}L${f(s * .85, .35)}M${f(s * .6, 0)}L${f(s * .85, -.35)}`;
}), col, Math.max(2, s * .12));

export type Kind = 'bear' | 'bunny' | 'fox' | 'cat' | 'pig' | 'koala' | 'mouse' | 'raccoon' | 'cow' | 'frog';
const fur: Record<Kind, [string, string]> = {
  bear: ['#a8673f', '#e3b98d'], bunny: ['#f4e9dc', '#eeb0a8'], fox: ['#dd7440', '#fbe9d4'], cat: ['#6d5348', '#d8b9a0'], pig: ['#f1b3a7', '#e48f8a'],
  koala: ['#a9b7bd', '#e4e8e6'], mouse: ['#c9b5a5', '#efb9ae'], raccoon: ['#8d8f9a', '#eceae4'], cow: ['#b5683e', '#f3d9c4'], frog: ['#7fb069', '#c9dfa2'],
};
type Look = { shirt?: string; pants?: string; left?: Pose; right?: Pose; hat?: Hat; hatColor?: string; scarf?: string; apron?: boolean; sleepy?: boolean; flip?: boolean; hold?: string };
type Pose = 'down' | 'up' | 'out' | 'front';
type Hat = 'beanie' | 'chef' | 'party' | 'santa' | 'straw';

/** An animal friend with its feet at 0,0. About 210 units tall. */
export function animal(x: number, y: number, s: number, kind: Kind, look: Look = {}) {
  const [f, light] = fur[kind], ink = '#3b2b2a', shirt = look.shirt ?? '#c8533f', pants = look.pants ?? '#3f4a5c';
  const arm = (side: -1 | 1, pose: Pose = 'down') => {
    const [hx, hy] = { down: [53, -46], up: [66, -130], out: [72, -78], front: [16, -62] }[pose] as [number, number];
    return l(`M${side * 30} -90Q${side * 52} ${pose === 'up' ? -92 : -76} ${side * hx} ${hy}`, shirt, 21) + c(side * hx, hy, 11.5, f);
  };
  const ears: Record<Kind, string> = {
    bear: many(2, (i) => c(i ? 43 : -43, -186, 20, f) + c(i ? 43 : -43, -185, 10, light)),
    bunny: many(2, (i) => e(i ? 24 : -24, -222, 16, 48, f, i ? 10 : -10) + e(i ? 24 : -24, -218, 7, 34, light, i ? 10 : -10)),
    fox: p('M-54 -160L-50 -216Q-28 -210 -8 -192ZM54 -160L50 -216Q28 -210 8 -192Z', f) + p('M-46 -180L-44 -205L-26 -194ZM46 -180L44 -205L26 -194Z', ink),
    cat: p('M-55 -160L-48 -212Q-28 -208 -10 -194ZM55 -160L48 -212Q28 -208 10 -194Z', f) + p('M-46 -180L-43 -201L-26 -193ZM46 -180L43 -201L26 -193Z', light),
    pig: p('M-52 -170L-52 -212Q-28 -210 -14 -192ZM52 -170L52 -212Q28 -210 14 -192Z', f) + p('M-52 -211L-50 -184L-34 -203ZM52 -211L50 -184L34 -203Z', light),
    koala: many(2, (i) => c(i ? 58 : -58, -174, 27, f) + c(i ? 58 : -58, -173, 16, light)),
    mouse: many(2, (i) => c(i ? 48 : -48, -192, 30, f) + c(i ? 48 : -48, -191, 20, light)),
    raccoon: many(2, (i) => c(i ? 42 : -42, -188, 19, f) + c(i ? 42 : -42, -188, 10, '#4b4a55')),
    cow: many(2, (i) => e(i ? 66 : -66, -165, 24, 13, f, i ? -18 : 18) + e(i ? 65 : -65, -164, 13, 7, light, i ? -18 : 18) + l(i ? 'M26 -192Q42 -198 36 -214' : 'M-26 -192Q-42 -198 -36 -214', '#f2e3c6', 11)),
    frog: many(2, (i) => c(i ? 30 : -30, -193, 19, f)),
  };
  const eyeY = kind === 'frog' ? -195 : -150, eyeX = kind === 'frog' ? 30 : 24;
  const eyes = look.sleepy ? l(`M${-eyeX - 7} ${eyeY}q7 7 14 0M${eyeX - 7} ${eyeY}q7 7 14 0`, ink, 3.5) : c(-eyeX, eyeY, 5, ink) + c(eyeX, eyeY, 5, ink) + c(-eyeX + 1.7, eyeY - 2, 1.6, '#fff') + c(eyeX + 1.7, eyeY - 2, 1.6, '#fff');
  const face: Partial<Record<Kind, string>> = {
    fox: p('M-57 -146Q-30 -150 0 -128Q30 -150 57 -146Q54 -101 0 -101Q-54 -101 -57 -146Z', light),
    raccoon: p('M-54 -150Q-40 -168 -8 -150Q-18 -128 -46 -130ZM54 -150Q40 -168 8 -150Q18 -128 46 -130Z', '#4b4a55') + e(0, -128, 22, 16, light),
    cow: p('M-12 -198Q-18 -165 0 -140Q18 -165 12 -198Z', light) + e(0, -122, 34, 18, '#f0c0ae'),
    pig: e(0, -134, 19, 13, light), bear: e(0, -131, 24, 18, light), frog: '',
  };
  const eyesOn = kind === 'raccoon' ? c(-25, -150, 8, '#f6f2ea') + c(25, -150, 8, '#f6f2ea') : kind === 'frog' ? c(-30, -194, 12, '#fff8e8') + c(30, -194, 12, '#fff8e8') : '';
  const nose = kind === 'pig' ? e(-7, -134, 3, 4.5, '#a8534f') + e(7, -134, 3, 4.5, '#a8534f')
    : kind === 'koala' ? e(0, -138, 11, 15, '#454350') : kind === 'cow' ? e(-10, -124, 3, 4, '#a05a48') + e(10, -124, 3, 4, '#a05a48')
      : kind === 'frog' ? '' : e(0, -139, 7, 5, kind === 'bunny' || kind === 'mouse' ? '#d4706d' : ink);
  const mouth = kind === 'frog' ? l('M-22 -135Q0 -117 22 -135', '#426b3c', 3.5) : kind === 'pig' || kind === 'koala' ? l('M-7 -117q7 6 14 0', ink, 3) : kind === 'cow' ? '' : l('M-8 -129q4 5 8 0q4 5 8 0', ink, 2.8);
  const hatColor = look.hatColor ?? '#345b70';
  const hat = look.hat ? ({
    beanie: p('M-52 -172Q-46 -218 0 -218Q46 -218 52 -172Z', hatColor) + r(-57, -182, 114, 20, 10, '#f3ead8') + c(0, -222, 15, '#f3ead8'),
    santa: p('M-52 -172Q-40 -222 18 -226Q66 -222 80 -168Q50 -196 48 -172Z', hatColor) + r(-57, -182, 114, 20, 10, '#f7f1e6') + c(80, -166, 13, '#f7f1e6'),
    chef: p('M-36 -184L-40 -214Q-62 -232 -36 -246Q-20 -268 0 -252Q24 -268 38 -246Q62 -230 40 -214L36 -184Z', '#fbf6ea') + l('M-14 -192V-212M14 -192V-212', '#ddd2c0', 3),
    party: p('M-30 -186L0 -258L30 -186Q0 -174 -30 -186Z', hatColor) + l('M-20 -206L12 -226M-26 -190L22 -206', '#fbe8b4', 5) + c(0, -258, 10, '#fbe8b4'),
    straw: e(0, -184, 76, 15, '#e8c577') + p('M-40 -184Q-36 -226 0 -226Q36 -226 40 -184Z', '#f0d188') + r(-40, -196, 80, 11, 3, '#c9604d'),
  })[look.hat] : '';
  const tail = kind === 'fox' ? p('M20 -40Q96 -20 92 -104Q60 -76 24 -66Z', f) + p('M92 -104Q94 -82 88 -66Q76 -80 72 -82Z', light) : kind === 'raccoon' ? l('M24 -40Q76 -24 82 -82', f, 24) + l('M58 -42L66 -28M72 -62L86 -58', '#4b4a55', 8) : kind === 'cat' ? l('M26 -40Q78 -30 68 -88', f, 12) : '';
  return `<g class="friend" transform="translate(${x} ${y}) scale(${look.flip ? -s : s} ${s})"><g class="bob">${e(0, 0, 50, 8, '#3a203022')}${tail}${ears[kind]}
    ${r(-30, -46, 25, 42, 8, pants)}${r(5, -46, 25, 42, 8, pants)}${e(-20, -4, 19, 10, ink)}${e(20, -4, 19, 10, ink)}
    ${p('M-33 -108Q-46 -50 -35 -32H35Q46 -50 33 -108Z', shirt)}${look.apron ? p('M-22 -98H22L28 -24H-28Z', '#f8efdd') + l('M-13 -50H13', '#d9c9ae', 4) : ''}
    ${look.left === 'front' ? '' : arm(-1, look.left)}${look.right === 'front' ? '' : arm(1, look.right)}
    ${e(0, -148, 58, 48, f)}${face[kind] ?? ''}${eyesOn}${eyes}${e(-39, -133, 9, 6, '#e8796f88')}${e(39, -133, 9, 6, '#e8796f88')}${nose}${mouth}
    ${look.scarf ? r(-40, -110, 80, 18, 9, look.scarf) + r(16, -102, 18, 44, 6, look.scarf) : ''}${hat}
    ${look.left === 'front' ? arm(-1, 'front') : ''}${look.right === 'front' ? arm(1, 'front') : ''}${look.hold ?? ''}</g></g>`;
}
