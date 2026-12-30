// Drawings for the feature, product and project cards (lib/blocks.ts; lib/panelArt.ts shares the parts), built from the small set of parts below.
// Colours (fa-*, pa-*) and looping motion (an-*) are in app/globals.css. Every drawing looks finished when
// it stands still, because visitors who ask for less motion see it that way.
// Letters and numbers are drawn as lines, not text, so they stay out of site search and llms-full.txt.

// ---------- Basic marks ----------
export const at = (x: number, y: number, inner: string) => `<g transform="translate(${x} ${y})">${inner}</g>`;
const turn = (degrees: number, inner: string) => `<g transform="rotate(${degrees})">${inner}</g>`;
export const size = (scale: number, inner: string) => `<g transform="scale(${scale})">${inner}</g>`;
/** at() with a size. */
const put = (x: number, y: number, scale: number, inner: string) => `<g transform="translate(${x} ${y}) scale(${scale})">${inner}</g>`;
export const p = (d: string, cls = 'fa-line') => `<path class="${cls}" d="${d}"/>`;
export const r = (x: number, y: number, w: number, h: number, cls = 'fa-soft', rx = 3) =>
  `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`;
export const o = (x: number, y: number, radius: number, cls = 'fa-soft') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${radius}"/>`;
/** Loop wrapper: name is an an-* motion, step (2 to 5) starts it later. */
export const an = (name: string, inner: string, step = 1) => `<g class="an-${name}${step > 1 ? ` an-${step}` : ''}">${inner}</g>`;
/** A line that draws itself. */
export const draw = (d: string, step = 1, cls = 'fa-line') =>
  `<path class="${cls} an-draw${step > 1 ? ` an-${step}` : ''}" pathLength="1" d="${d}"/>`;
export const flow = (d: string) => p(d, 'fa-flow an-flow');
/** Part that moves a little when the card is hovered. */
const lift = (x: number, y: number, inner: string) => at(x, y, `<g class="fa-move fa-lift">${inner}</g>`);
const slide = (x: number, y: number, inner: string) => at(x, y, `<g class="fa-move fa-slide">${inner}</g>`);
/** Lines of writing. */
const lines = (x: number, y: number, widths: number[], gap = 12) =>
  widths.map((w, i) => draw(`M${x} ${y + i * gap}h${w}`, i + 1, i % 2 ? 'fa-rule' : 'fa-line')).join('');

// ---------- Signs, centred on 0,0 and about 18 wide ----------
const GLYPH = {
  tick: 'm-8 0 5 6L8-6',
  rupee: 'M-6-8H6M-6-3H6M-3-8a5 5 0 0 1 0 10h-3L4 9',
  plus: 'M0-8V8M-8 0H8',
  heart: 'M0 8C-13 0-9-8-4-8c2 0 4 2 4 4 0-2 2-4 4-4 5 0 9 8-4 16z',
  star: 'M0-9 2.7-3.4l6.1.8-4.4 4.3 1 6.1L0 4.9l-5.4 2.9 1-6.1-4.4-4.3 6.1-.8z',
  clock: 'M0-8V1l6 3',
  lock: 'M-4-1v-4a4 4 0 0 1 8 0v4M-7-1H7v9H-7z',
  bolt: 'M2-9-6 2h5l-1 7 8-11H1z',
  loop: 'M7-3A8 8 0 0 0-7-3M-7 3A8 8 0 0 0 7 3M8-9v6H2M-8 9V3h6',
  percent: 'M6-7-6 7M-5-5h.1M5 5h.1',
  play: 'M-4-7 7 0-4 7z',
  back: 'M-2-8-7-3l5 5M-7-3h9a5 5 0 0 1 0 10h-5',
  up: 'M0 8V-8M-6-2l6-6 6 6',
  down: 'M0-8V8M-6 2l6 6 6-6',
  right: 'M-8 0H8M2-6l6 6-6 6',
  pin: 'M0 9S-7 3-7-2a7 7 0 0 1 14 0c0 5-7 11-7 11zM0-2h.1',
  bell: 'M-8 4H8C5 2 6-1 5-4a5 5 0 0 0-10 0c-1 3 0 6-3 8zM-1 8.5h2',
  call: 'M-8-7h4l2 5-2 1.5a10 10 0 0 0 4.5 4.5L2 2l5 2v4C-1 9-8 1-8-7z',
  person: 'M0-1a4 4 0 1 0-.1 0zM-8 9a8 8 0 0 1 16 0',
  ask: 'M-5-4a5 5 0 1 1 7 4.5c-2 1-2 2-2 3.5M0 9h.1',
  letterA: 'M-7 8 0-8 7 8M-4 3h8',
  minus: 'M-8 0H8',
  code: 'm-5-6-6 6 6 6M5-6l6 6-6 6',
  send: 'M-9 0 9-8 3 9-1 2z',
  eye: 'M-10 0s4-6 10-6 10 6 10 6-4 6-10 6-10-6-10-6zM0 0h.1',
};
type Glyph = keyof typeof GLYPH;
export const sign = (name: Glyph, cls = 'fa-line') => p(GLYPH[name], cls);

/** Round green badge with a white sign. */
export const badge = (x: number, y: number, name: Glyph, step = 4) =>
  lift(x, y, an('pop', o(0, 0, 19, 'fa-green fa-ring') + sign(name, 'fa-tick'), step));
/** The same badge in blue, for a second sign in one drawing. */
export const badgeBlue = (x: number, y: number, name: Glyph, step = 2) =>
  at(x, y, an('pop', o(0, 0, 16, 'fa-blue fa-ring') + size(0.85, sign(name, 'fa-tick')), step));
const coin = (x: number, y: number, step = 1) =>
  at(x, y, an('pop', o(0, 0, 13, 'fa-green fa-ring') + size(0.65, sign('rupee', 'fa-tick')), step));

// ---------- Things to draw on ----------
const sheet = (x: number, y: number, w = 84, h = 104, inner = '') => at(x, y, r(0, 0, w, h, 'fa-paper', 8) + inner);
const browser = (x: number, y: number, w = 136, h = 94, inner = '') =>
  at(x, y, r(0, 0, w, h, 'fa-paper', 8) + p(`M8 0h${w - 16}a8 8 0 0 1 8 8v10H0V8a8 8 0 0 1 8-8z`, 'fa-soft')
    + p(`M8 0h${w - 16}a8 8 0 0 1 8 8v10H0V8a8 8 0 0 1 8-8zM11 9h.1M20 9h.1M29 9h.1`) + inner);
const phone = (x: number, y: number, inner = '', w = 56, h = 108) =>
  at(x, y, r(0, 0, w, h, 'fa-paper', 10) + p(`M${w / 2 - 6} 8h12`) + inner);
const monitor = (x: number, y: number, w = 112, h = 76, inner = '') =>
  at(x, y, p(`M${w / 2} ${h}v16M${w / 2 - 18} ${h + 17}h36`) + r(0, 0, w, h, 'fa-paper', 8) + inner);
const calendar = (x: number, y: number, w = 92, h = 86, inner = '') =>
  at(x, y, r(0, 0, w, h, 'fa-paper', 8) + p(`M8 0h${w - 16}a8 8 0 0 1 8 8v14H0V8a8 8 0 0 1 8-8z`, 'fa-blue')
    + p(`M22-6V6M${w - 22}-6V6`) + inner);
/** Day squares for a calendar; on is the day that is marked. */
const days = (x: number, y: number, cols: number, rows: number, on: number[]) =>
  Array.from({ length: cols * rows }, (_, i) => r(x + (i % cols) * 16, y + Math.floor(i / cols) * 16, 10, 10,
    on.includes(i) ? `fa-green an-pop an-${2 + (i % 4)}` : 'fa-soft', 2.5)).join('');
const bubble = (x: number, y: number, w: number, h: number, inner = '', cls = 'fa-paper', step = 1) =>
  at(x, y, an('bob', p(`M8 0h${w - 16}a8 8 0 0 1 8 8v${h - 16}a8 8 0 0 1-8 8H22l-10 9v-9H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z`, cls) + inner, step));
const bubbleRight = (x: number, y: number, w: number, h: number, inner = '', cls = 'fa-green', step = 1) =>
  at(x, y, an('bob', p(`M8 0h${w - 16}a8 8 0 0 1 8 8v${h - 16}a8 8 0 0 1-8 8h-4v9l-10-9H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8z`, cls) + inner, step));
/** Bill with a torn lower edge. */
export const bill = (x: number, y: number, w: number, h: number, inner = '') => {
  const teeth = Math.round(w / 12);
  return at(x, y, p(`M0 0h${w}v${h}${`l${-w / teeth / 2}-6 ${-w / teeth / 2} 6`.repeat(teeth)}z`, 'fa-paper') + inner);
};
const ticket = (x: number, y: number, w: number, h: number, inner = '') =>
  at(x, y, p(`M6 0h${w - 12}a6 6 0 0 1 6 6v${h / 2 - 12}a6 6 0 0 0 0 12v${h / 2 - 12}a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6v${-(h / 2 - 12)}a6 6 0 0 0 0-12V6a6 6 0 0 1 6-6z`, 'fa-paper') + inner);

// ---------- Charts ----------
const bars = (x: number, y: number, heights: number[], w = 11, gap = 7) =>
  p(`M${x - 4} ${y}h${heights.length * (w + gap) - gap + 8}`, 'fa-rule') + heights.map((h, i) =>
    r(x + i * (w + gap), y - h, w, h, `${i === heights.length - 1 ? 'fa-green' : i % 2 ? 'fa-blue' : 'fa-soft'} an-bar${i ? ` an-${Math.min(i + 1, 5)}` : ''}`, 2)).join('');
const trend = (x: number, y: number, d: string, step = 2) => at(x, y, draw(d, step, 'fa-green-line'));
const ring = (x: number, y: number, radius: number) => at(x, y, o(0, 0, radius, 'pa-bar')
  + draw(`M0 ${-radius}A${radius} ${radius} 0 1 1 ${-radius} 0`, 1, 'pa-bar pa-bar-g')
  + draw(`M0 ${-radius}A${radius} ${radius} 0 0 1 ${radius} 0`, 3, 'pa-bar pa-bar-b'));

// ---------- People, places and things ----------
const person = (x: number, y: number, cls = 'fa-blue', step = 1) =>
  at(x, y, an('bob', p('M-17 34a17 17 0 0 1 34 0z', cls) + o(0, 4, 10, 'fa-paper'), step));
const doctor = (x: number, y: number) =>
  at(x, y, p('M-22 42a22 22 0 0 1 44 0z', 'fa-paper') + p('M-8 22v7a7 7 0 0 0 14 0v-7') + an('pop', o(12, 33, 3.5, 'fa-green'), 2) + o(0, 4, 12, 'fa-paper') + p('M-12 3a12 12 0 0 1 24 0c-8 0-12-2-15-5-2 3-5 5-9 5z', 'fa-blue'));
const lens = (x: number, y: number) =>
  slide(x, y, an('scan', p('m16 16 15 15', 'fa-handle') + o(0, 0, 21, 'fa-glass') + draw('m-9 1 6 6 12-13', 4, 'fa-green-line')));
const gear = (x: number, y: number, radius = 14, cls = 'fa-soft') => at(x, y, an('spin',
  Array.from({ length: 8 }, (_, i) => turn(i * 45, r(-3.5, -radius - 6, 7, 10, 'fa-blue', 2))).join('')
  + o(0, 0, radius, 'fa-paper') + o(0, 0, radius * 0.4, cls)));
const parcel = (x: number, y: number, w = 32, h = 26, step = 1) =>
  at(x, y, an('pop', r(0, 0, w, h, 'fa-paper', 3) + r(w / 2 - 4, 1.3, 8, h * 0.45, 'fa-green', 1), step));
const bottle = (x: number, y: number) => at(x, y, r(8, 0, 32, 13, 'fa-blue', 3) + r(0, 13, 48, 62, 'fa-paper', 9)
  + r(1.3, 28, 45.4, 30, 'fa-soft', 0) + at(24, 43, an('pop', sign('plus', 'fa-green-line'), 2)));
const capsule = (x: number, y: number, angle = -40, step = 1) => at(x, y, turn(angle, an('pop',
  r(-20, -8, 40, 16, 'fa-paper', 8) + p('M-12-8H0V8h-12a8 8 0 0 1 0-16z', 'fa-green'), step)));
const tube = (x: number, y: number, level: number, cls = 'fa-green', step = 1) => at(x, y,
  p('M0 4h18v50a9 9 0 0 1-18 0z', 'fa-paper') + p(`M2 ${54 - level}h14v${level}a7 7 0 0 1-14 0z`, `${cls} an-bar an-${step}`) + p('M-4 3h26'));
const flask = (x: number, y: number) => at(x, y, p('M16 0v28L0 66a7 7 0 0 0 6 10h48a7 7 0 0 0 6-10L44 28V0z', 'fa-paper')
  + p('M10 50h40l7 17a5 5 0 0 1-4 7H7a5 5 0 0 1-4-7z', 'fa-green') + p('M11 0h38') + an('rise', o(26, 43, 4) + o(37, 36, 3), 2) + o(24, 62, 3, 'fa-box'));
const tooth = (x: number, y: number) => at(x, y, p('M36 8C22-4 0 0 0 24c0 18 8 24 11 44 2 14 11 14 13 0 2-10 4-18 12-18s10 8 12 18c2 14 11 14 13 0 3-20 11-26 11-44C72 0 50-4 36 8z', 'fa-paper') + draw('M14 26c0-8 4-12 10-13', 1, 'fa-rule'));
const sparkle = (x: number, y: number, step = 1) => at(x, y, an('blink', p('M0-9C1-2 2-1 9 0 2 1 1 2 0 9-1 2-2 1-9 0-2-1-1-2 0-9z', 'fa-green'), step));
const cross = (x: number, y: number, s = 1, cls = 'fa-green') => at(x, y, size(s, an('beat', p('M-4-12h8v8h8v8H4v8h-8V4h-8v-8h8z', cls))));
const house = (x: number, y: number, inner = '') => at(x, y, p('M8 34v44h72V34', 'fa-paper') + p('M44 0 0 36h88z', 'fa-soft') + p('M44 0 0 36h88z') + inner);
const block = (x: number, y: number, cols: number, rows: number, cls = 'fa-paper') => at(x, y, r(0, 0, cols * 16 + 8, rows * 16 + 24, cls, 4)
  + Array.from({ length: cols * rows }, (_, i) => r(8 + (i % cols) * 16, 9 + Math.floor(i / cols) * 16, 8, 8, (i * 5) % 7 === 3 ? `fa-green an-blink an-${2 + (i % 4)}` : cls === 'fa-paper' ? 'fa-soft' : 'fa-box', 2)).join('')
  + r(cols * 8 - 2, rows * 16 + 10, 12, 14, 'fa-blue', 2));
const awning = (x: number, y: number, w: number) => {
  const n = Math.round(w / 16), s = w / n;
  return at(x, y, Array.from({ length: n }, (_, i) => p(`M${i * s} 0h${s}v16a${s / 2} ${s / 2} 0 0 1-${s} 0z`, i % 2 ? 'fa-paper' : 'fa-blue')).join('') + p(`M0 0h${w}`));
};
const shop = (x: number, y: number, w = 108, h = 84, inner = '') => at(x, y, r(6, 6, w - 12, h - 6, 'fa-paper', 3)
  + r(16, 34, w - 58, h - 50, 'fa-soft', 3) + r(w - 36, 34, 20, h - 34, 'fa-blue', 2) + inner) + awning(x, y, w);
const hospital = (x: number, y: number, inner = '') => at(x, y, r(0, 32, 124, 60, 'fa-paper', 4) + r(36, 0, 52, 92, 'fa-paper', 4)
  + cross(62, 22) + [9, 97].map((a) => r(a, 44, 18, 12) + r(a, 66, 18, 12)).join('') + r(47, 46, 12, 10) + r(65, 46, 12, 10) + r(52, 68, 20, 24, 'fa-blue', 2) + inner);
const shelf = (x: number, y: number, w: number, rows: number, inner = '') => at(x, y,
  p(`M0 0v${rows * 34 + 6}M${w} 0v${rows * 34 + 6}`) + Array.from({ length: rows }, (_, i) => p(`M0 ${(i + 1) * 34}h${w}`)).join('') + inner);
const printer = (x: number, y: number, inner = '') => at(x, y, r(22, 0, 72, 30, 'fa-paper', 3) + r(0, 24, 116, 46, 'fa-paper', 8) + r(1.3, 40, 113.4, 9, 'fa-soft', 0)
  + o(100, 33, 3.5, 'fa-green an-blink') + an('feed', r(20, 52, 76, 44, 'fa-paper', 3) + at(20, 52, inner)));
const pin = (x: number, y: number, cls = 'fa-green', step = 1) => at(x, y, an('hop', p('M0 0S-15-15-15-26a15 15 0 0 1 30 0C15-15 0 0 0 0z', cls) + o(0, -26, 5.5, 'pa-fill-white'), step));
const mapSheet = (x: number, y: number, w = 132, h = 84) => at(x, y, p(`M0 8 ${w / 3} 0l${w / 3} 8 ${w / 3}-8v${h - 8}l-${w / 3} 8-${w / 3}-8L0 ${h}z`, 'fa-paper')
  + p(`M${w / 3} 0v${h - 8}l${w / 3} 8V8z`, 'fa-soft') + p(`M${w / 3} 0v${h - 8}M${(w * 2) / 3} 8v${h - 8}`));
const bed = (x: number, y: number) => at(x, y, p('M0 0v52M0 40h112M112 52V30a10 10 0 0 0-10-10H40v20') + p('M40 20h62a10 10 0 0 1 10 10v10H40z', 'fa-soft') + p('M40 20h62a10 10 0 0 1 10 10v10H40z') + r(8, 24, 26, 14, 'fa-green an-pop', 6));
const palm = (x: number, y: number) => at(x, y, p('M0 74c4-24 2-44-4-60') + an('wave', p('M-4 14c-10-12-24-10-30 0 12-4 20-2 30 0zM-4 14c0-14 12-22 24-16-10 2-16 8-24 16zM-4 14c12-6 24 0 26 12-8-8-16-10-26-12zM-4 14c-12 0-20 10-18 20 4-10 10-16 18-20z', 'fa-green')));
const cup = (x: number, y: number) => at(x, y, p('M0 0h62v24a24 24 0 0 1-24 24H24A24 24 0 0 1 0 24z', 'fa-paper') + p('M62 6h6a10 10 0 0 1 0 20h-7M-8 56h78') + p('M2 14h58v10a22 22 0 0 1-22 22H24A22 22 0 0 1 2 24z', 'fa-soft')
  + an('rise', p('M18-8c-5-6 5-9 0-16M32-8c-5-6 5-9 0-16M46-8c-5-6 5-9 0-16', 'fa-green-line')));
const suitcase = (x: number, y: number) => at(x, y, p('M18 0v-8a5 5 0 0 1 5-5h14a5 5 0 0 1 5 5v8') + r(0, 0, 60, 46, 'fa-blue', 8) + p('M16 0v46M44 0v46', 'pa-white'));
const crane = (x: number, y: number) => at(x, y, p('M0 98V4M12 98V4M0 88l12-14L0 60l12-14L0 32l12-14M-18 14h92M6-4l-20 18M6-4l58 18') + r(-24, 14, 16, 12, 'fa-blue', 2) + an('bob', p('M58 14v24') + r(48, 38, 20, 13, 'fa-green', 2)));
const extinguisher = (x: number, y: number) => at(x, y, p('M4 26C-14 30-18 44-16 66') + r(0, 20, 34, 70, 'fa-blue', 10) + r(9, 8, 16, 13, 'fa-paper', 3) + p('M8 6h22M20 0l12-2') + r(6, 42, 22, 22, 'pa-fill-white', 3) + p('M17 47c5 5 5 13 0 13s-5-6 0-13z', 'fa-green an-pop'));
const goldBar = (x: number, y: number, step = 1) => at(x, y, an('pop', p('M8 0h32l8 18H0z', 'fa-paper') + p('M12 4h24l3 7H9z', 'fa-green'), step));
const goldRing = (x: number, y: number) => at(x, y, o(0, 0, 18, 'pa-bar pa-bar-g') + an('pop', p('m-9-27 5-7h8l5 7-9 10z', 'fa-paper'), 2));
const coins = (x: number, y: number, n: number, step = 1) => at(x, y, Array.from({ length: n }, (_, i) =>
  `<g class="an-stack an-${Math.min(i + step, 5)}">${r(0, -i * 10 - 10, 36, 10, i % 2 ? 'fa-paper' : 'pa-coin', 5)}</g>`).join(''));
const camera = (x: number, y: number) => at(x, y, r(0, 0, 76, 50, 'fa-paper', 8) + p('M76 18 98 6v38L76 32z', 'fa-blue') + o(16, -12, 12, 'fa-paper') + o(46, -14, 14, 'fa-paper') + an('spin', p('M16-19v14M9-12h14')) + an('spin', p('M46-22v16M38-14h16')) + o(14, 14, 4, 'fa-green an-blink') + r(24, 24, 38, 14, 'fa-soft', 4));
const picture = (x: number, y: number, w: number, h: number, cls = 'fa-soft') => at(x, y, r(0, 0, w, h, cls, 4) + o(w * 0.72, h * 0.3, 4, 'fa-green an-pop') + p(`M4 ${h - 4} ${w * 0.35} ${h * 0.45} ${w * 0.55} ${h * 0.7} ${w * 0.68} ${h * 0.55} ${w - 4} ${h - 4}z`, 'fa-blue'));
const stars = (x: number, y: number, n = 5, gap = 17) => Array.from({ length: n }, (_, i) => at(x + i * gap, y, an('pop', size(0.8, sign('star', 'fa-green')), Math.min(i + 1, 5)))).join('');
const bell = (x: number, y: number) => at(x, y, an('swing', p('M-28 26h56c-9-8-7-20-9-32a19 19 0 0 0-38 0c-2 12 0 24-9 32z', 'fa-paper') + p('M-20 14h40l3 12h-46z', 'fa-soft') + p('M-28 26h56') + p('M0-25v-6') + p('M-7 27a7 7 0 0 0 14 0z', 'fa-green')));
const padlock = (x: number, y: number) => at(x, y, p('M-12 0v-10a12 12 0 0 1 24 0V0') + r(-19, 0, 38, 30, 'fa-blue', 6) + an('pop', p('M0 11v8', 'pa-white'), 2));
const store = (x: number, y: number) => at(x, y, p('M0 8v54c0 6 14 10 32 10s32-4 32-10V8', 'fa-paper') + p('M0 26c0 6 14 10 32 10s32-4 32-10M0 44c0 6 14 10 32 10s32-4 32-10') + '<ellipse class="fa-soft" cx="32" cy="8" rx="32" ry="9"/><ellipse class="fa-line" cx="32" cy="8" rx="32" ry="9"/>' + o(12, 24, 2.5, 'fa-green an-blink') + o(12, 42, 2.5, 'fa-green an-blink an-3'));
const truck = (x: number, y: number) => at(x, y, an('bob', r(0, 0, 64, 40, 'fa-paper', 5) + p('M64 12h18l14 14v14H64z', 'fa-soft') + p('M64 12h18l14 14v14H64zM80 13v13h15') + sizeBadge(32, 20)) + o(20, 42, 8, 'fa-stop') + o(78, 42, 8, 'fa-stop'));
function sizeBadge(x: number, y: number) { return at(x, y, size(0.8, sign('right', 'fa-green-line'))); }
const megaphone = (x: number, y: number) => at(x, y, an('swing', p('M10 40v16a7 7 0 0 0 14 0V42') + p('M0 16h18l40-18v52L18 38H0a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5z', 'fa-paper') + p('M0 16h18v22H0a5 5 0 0 1-5-5V21a5 5 0 0 1 5-5z', 'fa-blue')) + an('blink', p('M68 10l12-6M70 24h14M68 38l12 6', 'fa-green-line'), 2));
const barcode = (x: number, y: number, h = 22) => p(`M${x} ${y}v${h}M${x + 12} ${y}v${h}M${x + 25} ${y}v${h}`) + p(`M${x + 6} ${y}v${h}M${x + 18} ${y}v${h}M${x + 31} ${y}v${h}`, 'fa-rule');
const pack = (x: number, y: number, h = 26, cls = 'fa-soft') => r(x, y - h, 18, h, cls, 3);
const paw = (x: number, y: number) => at(x, y, an('beat', p('M0 2c12 0 22 12 20 22-2 8-12 6-20 6s-18 2-20-6C-22 14-12 2 0 2z', 'fa-blue') + o(-24, 0, 7, 'fa-blue') + o(-10, -14, 8, 'fa-blue') + o(10, -14, 8, 'fa-blue') + o(24, 0, 7, 'fa-blue')));
const glasses = (x: number, y: number, s = 1) => at(x, y, size(s, o(-32, 0, 24, 'fa-glass') + o(32, 0, 24, 'fa-glass') + p('M-9-4c5-7 13-7 18 0M-56-4l-8-10M56-4l8-10', 'pa-ink') + draw('M-44-4l12-10M20-4l12-10', 1, 'fa-green-line')));
const leaf = (x: number, y: number, angle: number, step = 1) => at(x, y, turn(angle, an('pop', p('M0 0c-14-10-14-26 0-38 14 12 14 28 0 38z', 'fa-green'), step) + p('M0 6v-30', 'pa-white-thin')));
const idCard = (x: number, y: number, w = 84, h = 54, inner = '') => at(x, y, r(0, 0, w, h, 'fa-paper', 7) + o(20, 20, 7, 'fa-blue') + p('M8 42a12 12 0 0 1 24 0z', 'fa-blue') + lines(42, 18, [28, 20], 14) + inner);
const pulse = (x: number, y: number, w: number, step = 1) => at(x, y, draw(`M0 0h${w * 0.3}l5-13 9 26 7-20 4 7H${w}`, step, 'fa-green-line'));
const till = (x: number, y: number, inner = '') => at(x, y, r(16, 0, 52, 26, 'fa-blue', 4) + p('M24 12h24', 'pa-white') + p('M8 34h84l8 30H0z', 'fa-soft') + p('M8 34h84l8 30H0z') + p('M24 44h.1M38 44h.1M52 44h.1M66 44h.1M22 54h.1M37 54h.1M52 54h.1M67 54h.1') + an('feed', r(-4, 64, 108, 24, 'fa-paper', 4) + p('M42 76h16') + inner));
const globe = (x: number, y: number, radius: number) => at(x, y, o(0, 0, radius, 'fa-paper') + p(`M${-radius} 0h${radius * 2}M0 ${-radius}c${radius * 0.8} ${radius * 0.6} ${radius * 0.8} ${radius * 1.4} 0 ${radius * 2}M0 ${-radius}c${-radius * 0.8} ${radius * 0.6} ${-radius * 0.8} ${radius * 1.4} 0 ${radius * 2}`));
const checks = (x: number, y: number, widths: number[], done: number, gap = 20) => widths.map((w, i) =>
  (i < done ? draw(`m${x} ${y + i * gap} 4 5 9-10`, i + 1, 'fa-green-line') : r(x, y - 6 + i * gap, 12, 12, 'fa-box', 3)) + p(`M${x + 24} ${y + i * gap}h${w}`, i < done ? 'fa-line' : 'fa-rule')).join('');
const board = (x: number, y: number, inner = '') => sheet(x, y, 88, 100, inner) + r(x + 26, y - 6, 36, 13, 'fa-blue', 5);
const arrowRight = (x: number, y: number) => at(x, y, p('m0-7 7 7-7 7', 'fa-green-line an-nudge'));
const node = (x: number, y: number, radius: number, inner: string, step = 1) => at(x, y, an('pop', o(0, 0, radius, 'fa-paper') + inner, step));
const bulb = (x: number, y: number) => at(x, y, p('M-10 24v-6c-8-5-13-11-13-20a23 23 0 0 1 46 0c0 9-5 15-13 20v6z', 'fa-paper') + p('M-10 24h20M-7 31h14') + p('M-6 18v-14l6-6 6 6v14', 'fa-green-line') + an('blink', p('M0-33v-8M27-20l6-5M-27-20l-6-5', 'fa-green-line')));
const rollOf = (x: number, y: number, cls = 'fa-soft') => at(x, y, r(0, 0, 60, 24, cls, 12) + p('M12 0h36a12 12 0 0 1 0 24H12a12 12 0 0 1 0-24zM48 6a6 6 0 0 0 0 12'));
const drop = (x: number, y: number, cls: string, step = 1) => at(x, y, an('drip', p('M0-15C8-4 11 0 11 6a11 11 0 0 1-22 0c0-6 3-10 11-21z', cls), step));

// ---------- Feature and product card drawings (240 by 132) ----------
export const CARD_ART = {
  // Search and AI visibility
  listings: shop(44, 26, 104, 84) + slide(136, 14, r(0, 0, 66, 56, 'fa-paper', 8) + r(8, 9, 14, 14, 'fa-blue', 4) + lines(28, 13, [26, 18], 10) + stars(14, 42, 4, 13)),
  aiSearch: browser(44, 12, 136, 94, r(14, 30, 78, 16, 'fa-soft', 8) + p('M22 38h34') + lines(14, 60, [72, 84, 50])) + lift(168, 40, an('pop', o(0, 0, 21, 'fa-green fa-ring') + p('M0-12C1-3 3-1 12 0 3 1 1 3 0 12-1 3-3 1-12 0-3-1-1-3 0-12z', 'pa-fill-white'), 3)) + sparkle(194, 74, 4),
  localMaps: mapSheet(50, 26) + flow('M66 86c20-24 40 0 56-24') + pin(94, 62) + lift(160, 62, size(0.8, pin(0, 0, 'fa-blue', 3))),
  reviews: bubble(48, 16, 110, 56, stars(18, 22) + p('M18 40h52', 'fa-rule')) + bubbleRight(128, 72, 66, 30, p('M14 15h36', 'pa-white'), 'fa-blue', 3),
  audit: browser(40, 12, 132, 94, checks(16, 38, [44, 34, 40], 2)) + lens(162, 76),
  growthReport: sheet(58, 6, 92, 106, lines(14, 18, [40, 26]) + bars(18, 92, [16, 26, 36, 48], 10, 7)) + badge(160, 40, 'up'),
  // Brand, video and content
  brandKit: sheet(48, 18, 74, 86, at(37, 34, an('pop', p('M0-18 18 0 0 18-18 0z', 'fa-blue') + o(0, 0, 7, 'fa-green'))) + p('M18 66h38')) + slide(130, 26, r(0, 0, 62, 70, 'fa-paper', 8) + [['fa-blue', 8, 8], ['fa-green', 34, 8], ['fa-soft', 8, 36], ['pa-mid', 34, 36]].map(([c, a, b], i) => r(+a, +b, 20, 24, `${c} an-pop an-${i + 2}`, 4)).join('')),
  videoShoot: camera(64, 38) + p('M102 88v8M102 94 82 114M102 94l20 20') + sparkle(186, 28, 2),
  aiVideo: r(46, 18, 126, 80, 'fa-paper', 9) + at(46, 18, r(8, 8, 110, 50, 'fa-soft', 5) + at(63, 33, an('pop', o(0, 0, 17, 'fa-blue') + sign('play', 'pa-white'))) + p('M12 69h100', 'fa-rule') + draw('M12 69h60', 1, 'fa-green-line')) + sparkle(182, 24) + sparkle(196, 46, 3),
  reels: phone(70, 4, r(6, 16, 44, 62, 'fa-soft', 5) + at(28, 46, an('pop', o(0, 0, 13, 'fa-blue') + size(0.7, sign('play', 'fa-tick')))) + p('M14 90h28')) + slide(136, 22, an('bob', r(0, 0, 44, 40, 'fa-paper', 6) + picture(5, 5, 34, 30))) + badge(168, 88, 'heart'),
  twoLanguages: bubble(46, 14, 72, 54, at(36, 27, an('pop', sign('letterA', 'fa-green-line')))) + bubbleRight(116, 48, 76, 48, [12, 22, 32, 42, 52, 62].map((x, i) => `<path class="pa-white an-bar an-${Math.min(i + 1, 5)}" d="M${x} ${24 - [5, 11, 15, 8, 13, 5][i]}v${[10, 22, 30, 16, 26, 10][i]}"/>`).join(''), 'fa-blue', 2),
  printDesign: sheet(50, 20, 62, 84, picture(8, 8, 46, 36) + lines(10, 58, [42, 28], 12)) + at(126, 14, r(0, 0, 70, 44, 'fa-blue', 5) + p('M16 16h38M16 28h22', 'pa-white') + p('M16 44v52M54 44v52')) + sparkle(120, 12, 3),
  // Websites and portals
  companySite: browser(44, 10, 150, 98, picture(12, 28, 58, 42) + lines(80, 34, [54, 40], 12) + an('pop', r(80, 56, 40, 14, 'fa-green', 7), 3) + r(12, 78, 36, 10) + r(56, 78, 36, 10) + r(100, 78, 36, 10)),
  multiLocation: browser(46, 44, 148, 66, r(12, 28, 34, 26) + r(57, 28, 34, 26) + r(102, 28, 34, 26)) + pin(75, 42) + pin(120, 42, 'fa-blue', 2) + pin(165, 42, 'fa-green', 3),
  multilingual: globe(104, 58, 40) + bubbleRight(136, 14, 56, 36, at(28, 18, size(0.85, sign('letterA', 'pa-white'))), 'fa-green', 2) + bubble(44, 70, 48, 30, p('M12 15h24'), 'fa-paper', 3),
  customerPortal: browser(40, 14, 122, 90, o(61, 42, 11, 'fa-blue') + p('M43 72a18 18 0 0 1 36 0z', 'fa-blue')) + lift(166, 66, padlock(0, 0)),
  partnerPortal: browser(72, 34, 96, 72, checks(14, 34, [38, 30], 2)) + node(54, 30, 17, size(0.9, sign('person')), 1) + node(188, 30, 17, size(0.9, sign('person')), 3) + flow('M54 50v22h16') + flow('M188 50v22h-18'),
  fastMobile: phone(66, 4, r(8, 18, 40, 24) + lines(10, 54, [34, 26, 34], 11)) + badge(156, 44, 'bolt') + an('blink', p('M136 76h36M136 88h24M136 100h14', 'fa-green-line'), 2),
  // Mobile apps
  customerApp: phone(92, 4, Array.from({ length: 6 }, (_, i) => r(9 + (i % 2) * 21, 20 + Math.floor(i / 2) * 22, 16, 16, i === 3 ? 'fa-green an-pop' : 'fa-soft', 4)).join('') + p('M18 96h20')) + bubble(156, 20, 44, 30, at(22, 15, size(0.7, sign('heart', 'fa-green')))) + at(62, 78, an('bob', p('M-16-8h32l-3 28h-26z', 'fa-paper') + p('M-7-8a7 7 0 0 1 14 0'), 3)),
  fieldApp: phone(118, 4, checks(9, 32, [16, 16, 16], 2)) + person(72, 52) + p('M48 90h52') + pin(72, 44, 'fa-green', 2),
  webApp: phone(62, 4, r(8, 20, 16, 16) + r(31, 20, 16, 16) + r(8, 44, 16, 16) + an('pop', r(30, 43, 18, 18, 'fa-green', 4), 2)) + slide(136, 28, r(0, 0, 58, 58, 'fa-paper', 12) + at(29, 26, an('nudgeDown', sign('down', 'fa-green-line'))) + p('M16 44h26')),
  connectedSystems: store(88, 40) + monitor(38, 8, 44, 30, p('M10 15h22')) + phone(172, 6, '', 26, 46) + flow('M60 56v16h26') + flow('M184 54v18h-30'),
  notifications: phone(92, 4, r(7, 22, 42, 18) + p('M13 31h18') + an('pop', r(7, 46, 42, 18, 'fa-green', 4), 2) + p('M13 55h24', 'pa-white') + r(7, 70, 42, 18)) + put(178, 46, 0.7, bell(0, 0)) + bubble(44, 38, 38, 28, p('M9 14h20'), 'fa-paper', 3),
  storeLaunch: phone(70, 4, an('rise', p('M28 26c12 10 12 26 8 38H20c-4-12-4-28 8-38z', 'fa-blue') + o(28, 44, 5, 'pa-fill-white') + p('M20 56 12 68h8M36 56l8 12h-8', 'fa-green')) + p('M28 74v10M20 78v4M36 78v4', 'fa-green-line')) + badge(160, 54, 'loop'),
  // Booking and online stores
  appointment: calendar(56, 18, 92, 88, days(14, 32, 4, 3, [6])) + badge(158, 90, 'clock'),
  reservations: bed(58, 48) + calendar(130, 6, 62, 50, days(10, 28, 3, 1, [1])) + p('M46 108h140', 'fa-rule'),
  onlineStore: browser(40, 16, 132, 90, [12, 50, 88].map((x, i) => r(x, 30, 32, 28) + p(`M${x} 68h22`) + p(`M${x} 78h14`, i === 1 ? 'fa-green-line' : 'fa-rule')).join('')) + lift(168, 74, an('pop', p('M-20-8h40l-4 34h-32z', 'fa-blue') + p('M-9-8a9 9 0 0 1 18 0'), 3)),
  serviceOrdering: node(62, 58, 18, lines(-8, -6, [16, 10], 10)) + flow('M84 58h20') + node(124, 58, 18, p('M-9-4h18l-3 13H-6zM-5-4a5 5 0 0 1 10 0'), 2) + flow('M146 58h18') + badge(186, 58, 'tick', 3) + p('M44 92h34M106 92h34M170 92h30', 'fa-rule'),
  checkout: r(48, 26, 116, 72, 'fa-paper', 9) + at(48, 26, r(1.3, 14, 113.4, 14, 'fa-blue', 0) + r(14, 40, 22, 16, 'fa-soft', 3) + lines(46, 46, [40, 26], 10)) + badge(166, 88, 'tick'),
  orderAlerts: bell(104, 54) + bubbleRight(136, 14, 58, 32, at(29, 16, size(0.7, sign('tick', 'pa-white'))), 'fa-blue', 2) + parcel(38, 80, 34, 28, 3),
  // Customer engagement
  ownNumber: phone(62, 4, o(28, 38, 12, 'fa-blue') + at(28, 38, size(0.6, sign('call', 'fa-tick'))) + p('M14 62h28M18 74h20')) + bubble(130, 22, 64, 38, p('M12 14h40') + p('M12 25h26', 'fa-rule')) + bubbleRight(142, 72, 52, 26, at(26, 13, size(0.7, sign('tick', 'pa-white'))), 'fa-green', 3),
  autoConfirm: bubble(46, 12, 96, 40, p('M14 14h60') + p('M14 27h40', 'fa-rule')) + bubbleRight(88, 64, 100, 38, p('M14 19h46', 'pa-white') + at(80, 19, an('pop', size(0.7, sign('tick', 'fa-tick')), 3)), 'fa-green', 2),
  repeatBooking: calendar(48, 18, 84, 82, days(12, 32, 4, 3, [1, 9])) + at(164, 58, an('spin', size(2.2, sign('loop', 'fa-green-line pa-thin')))),
  sendReports: sheet(56, 12, 70, 94, r(12, 12, 24, 8, 'fa-blue') + lines(12, 34, [46, 34, 46, 28])) + lift(160, 56, an('fly', size(2, sign('send', 'fa-paper pa-thin')))) + an('blink', p('M130 78h16M126 90h12', 'fa-green-line')),
  feedback: at(120, 58, o(0, 0, 38, 'fa-paper') + o(-13, -8, 4, 'fa-blue') + o(13, -8, 4, 'fa-blue') + draw('M-18 10c8 14 28 14 36 0', 1, 'fa-green-line')) + sparkle(178, 26, 2) + bubble(44, 12, 34, 26, at(17, 13, size(0.6, sign('heart', 'fa-green')))) + badge(172, 86, 'star'),
  retention: at(96, 60, o(0, 0, 36, 'pa-ring') + an('spin', o(0, -36, 7, 'fa-green') + o(31, 18, 7, 'fa-blue') + o(-31, 18, 7, 'fa-soft')) + at(0, -12, size(0.9, person(0, 0)))) + bubble(144, 30, 52, 38, lines(11, 14, [30, 20], 11), 'fa-paper', 2),
  // Business software
  dashboards: monitor(56, 8, 128, 84, r(9, 10, 46, 28) + trend(14, 32, 'M0 0 10-9l9 5 14-13') + ring(92, 38, 17) + r(9, 48, 46, 8) + bars(14, 78, [6, 12, 9, 16], 6, 5)),
  serviceAmc: calendar(44, 22, 78, 80, checks(12, 40, [26, 26], 1)) + gear(154, 48, 17) + sheet(146, 74, 48, 34, p('M10 12h28') + p('M10 22h16', 'fa-rule')),
  documents: p('M46 26h42l8 10h72a6 6 0 0 1 6 6v58a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6z', 'fa-soft') + an('rise', sheet(72, 8, 76, 60, lines(12, 16, [50, 36, 44])), 1) + p('M46 48h128v52a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6z', 'fa-paper') + p('M96 78h28') + badge(172, 94, 'lock'),
  workflow: r(42, 40, 40, 32, 'fa-paper', 7) + p('M52 56h20') + flow('M84 56h14') + gear(120, 56, 15) + flow('M142 56h14') + an('pop', r(158, 40, 40, 32, 'fa-green', 7), 3) + at(178, 56, sign('tick', 'fa-tick')) + p('M62 74v18h116V76', 'fa-dash'),
  inventoryBilling: shelf(46, 18, 78, 2, parcel(8, 8, 28, 25) + parcel(42, 8, 28, 25, 2) + parcel(8, 42, 28, 25, 3) + r(42, 42, 28, 25, 'fa-soft', 3)) + p('M46 90v16M124 90v16') + bill(138, 22, 52, 80, lines(10, 14, [32, 22, 32], 12) + at(26, 58, sign('rupee', 'fa-green-line'))),
  integrations: node(120, 56, 20, gear(0, 0, 8)) + node(60, 26, 15, size(0.8, sign('code')), 2) + node(180, 26, 15, lines(-6, -5, [12, 8], 9), 3) + node(60, 90, 15, size(0.7, sign('call')), 4) + node(180, 90, 15, size(0.7, sign('rupee')), 5) + flow('M76 34 100 46') + flow('M164 34 140 46') + flow('M76 82 100 68') + flow('M164 82 140 68'),
  // Business analytics
  ownerDashboard: phone(72, 4, p('M12 24h18') + bars(11, 62, [12, 20, 30], 8, 5) + ring(28, 84, 9)) + slide(136, 20, r(0, 0, 60, 34, 'fa-paper', 7) + size(1, trend(10, 26, 'M0 0 12-9l10 5 18-13'))) + coin(166, 84, 3),
  margins: ring(92, 58, 30) + at(92, 58, sign('percent')) + slide(142, 30, lines(0, 4, [48, 34, 42, 24], 18)),
  stockInsight: shelf(46, 22, 84, 2, pack(8, 32, 24, 'fa-green') + pack(32, 32, 18) + pack(56, 32, 26, 'fa-blue') + pack(8, 66, 22) + pack(32, 66, 26) + pack(56, 66, 20, 'fa-green')) + p('M46 94v14M130 94v14') + lens(162, 58),
  marketingSources: p('M66 20h108l-40 42v34l-28 12V62z', 'fa-paper') + p('M80 30h80l-18 19H98z', 'fa-soft') + an('drip', o(96, 8, 5, 'fa-blue') + o(120, 4, 5, 'fa-green') + o(144, 8, 5, 'fa-soft')) + coin(168, 90, 3),
  openChecks: shop(42, 34, 92, 74) + slide(142, 14, r(0, 0, 54, 88, 'fa-paper', 7) + checks(9, 20, [14, 14, 14], 2, 24)),
  monthlyReview: calendar(44, 14, 72, 66, days(12, 30, 3, 2, [5])) + sheet(116, 34, 72, 74, lines(12, 16, [48, 32]) + trend(14, 62, 'M0 0 12-10l10 4 22-16', 3)),
  // Digital marketing
  marketingPlan: at(98, 58, o(0, 0, 42, 'fa-paper') + o(0, 0, 29) + o(0, 0, 16, 'fa-paper') + an('beat', o(0, 0, 6, 'fa-green'))) + slide(98, 58, an('scan', p('M2-2 62-40', 'pa-ink') + p('m58-38 4-14 14-6-4 14z', 'fa-green'))),
  mapsAndAi: browser(40, 14, 116, 88, r(12, 30, 92, 15, 'fa-soft', 7) + lines(12, 58, [52, 66, 40], 11)) + lift(168, 62, pin(0, 0)) + sparkle(190, 28, 3),
  socialMedia: node(120, 58, 22, size(1.2, sign('person'))) + node(66, 28, 15, size(0.7, sign('heart', 'fa-green')), 2) + node(174, 28, 15, size(0.65, sign('play', 'fa-blue')), 3) + node(66, 90, 15, p('M-7-4H7M-7 3H2'), 4) + node(174, 90, 15, size(0.65, sign('star', 'fa-green')), 5) + p('M80 36 102 47M160 36 138 47M80 82l22-11M160 82l-22-11', 'fa-dash'),
  videoAndDesign: r(44, 34, 92, 68, 'fa-paper', 7) + at(44, 34, r(1.3, 1.3, 89.4, 15, 'fa-blue', 5) + p('M18 2 10 16M42 2l-8 14M66 2l-8 14', 'pa-white') + at(46, 42, an('pop', o(0, 0, 15) + size(0.8, sign('play', 'fa-green'))))) + slide(150, 12, an('bob', turn(14, r(0, 0, 14, 62, 'fa-paper', 3) + p('M0 62h14L7 80z', 'fa-green') + r(0, 0, 14, 12, 'fa-blue', 3)), 2)),
  paidPromotion: megaphone(64, 34) + coin(172, 84, 3) + coin(154, 94, 2),
  whatsappReviews: bubble(46, 14, 88, 44, p('M14 15h56') + p('M14 29h34', 'fa-rule')) + bubbleRight(100, 66, 92, 36, stars(18, 18, 5, 14).replaceAll('fa-green', 'pa-fill-white'), 'fa-green', 2) + badgeBlue(158, 28, 'bell'),
  // Social media management
  accountSetup: r(48, 14, 144, 92, 'fa-paper', 9) + at(48, 14, p('M9 0h126a9 9 0 0 1 9 9v25H0V9a9 9 0 0 1 9-9z', 'fa-soft') + an('pop', o(32, 36, 17, 'fa-blue fa-ring') + at(32, 36, size(0.8, sign('person', 'fa-tick')))) + lines(60, 48, [50, 32]) + r(14, 70, 34, 12, 'fa-green', 6) + r(56, 70, 34, 12, 'fa-soft', 6)),
  contentCalendar: calendar(52, 16, 124, 92, picture(12, 32, 28, 22) + r(48, 32, 28, 22) + r(84, 32, 28, 22, 'fa-green an-pop an-2') + r(12, 62, 28, 22, 'fa-blue an-pop an-3') + picture(48, 62, 28, 22) + r(84, 62, 28, 22)),
  postsStories: sheet(48, 14, 74, 92, o(16, 14, 6, 'fa-blue') + p('M28 14h26') + picture(8, 27, 58, 40) + at(16, 79, size(0.6, sign('heart', 'fa-green'))) + p('M30 79h22', 'fa-rule')) + [0, 1, 2].map((i) => at(154, 26 + i * 33, an('pop', o(0, 0, 13, i === 1 ? 'pa-ring' : 'pa-ring pa-ring-g') + o(0, 0, 8, i === 1 ? 'fa-green' : 'fa-blue'), i + 2))).join('') + p('M176 26h16M176 59h16M176 92h16', 'fa-rule'),
  shortVideos: phone(96, 4, r(6, 16, 44, 74, 'fa-blue', 5) + at(28, 48, an('pop', sign('play', 'pa-fill-white'))) + p('M14 80h28', 'pa-white')) + p('M46 34h36v46H46zM46 46h8M46 58h8M46 70h8M74 46h8M74 58h8M74 70h8') + sparkle(174, 30, 2) + badge(174, 84, 'heart'),
  publishing: calendar(46, 18, 80, 76, days(12, 32, 4, 2, [2]) + p('M12 68h40', 'fa-rule')) + at(158, 52, an('fly', size(2.2, sign('send', 'fa-paper pa-thin')))) + badge(134, 94, 'tick'),
  socialReport: sheet(50, 8, 94, 102, at(20, 22, size(0.8, sign('eye'))) + p('M38 22h38') + at(20, 44, size(0.7, sign('heart', 'fa-green'))) + p('M38 44h26', 'fa-rule') + bars(16, 90, [12, 20, 28, 22], 11, 6)) + bubble(144, 34, 50, 34, at(25, 17, size(0.8, sign('ask')))),

  // Healthcare
  hospitals: hospital(58, 14) + p('M42 106h156'),
  multiSpeciality: node(120, 58, 23, cross(0, 0)) + node(62, 30, 17, size(0.9, sign('heart')), 2) + node(178, 30, 17, size(0.9, sign('eye')), 3) + node(62, 90, 17, size(0.24, tooth(-36, -36)), 4) + node(178, 90, 17, p('M-8 5C-8-6 0-10 0-4M8 5C8-6 0-10 0-4M-8 5c5 3 6-1 6-4M8 5C3 8 2 4 2 1'), 5) + p('M78 38l20 9M162 38l-20 9M78 82l20-11M162 82l-20-11', 'fa-dash'),
  dental: tooth(70, 18) + sparkle(154, 24) + sparkle(170, 48, 3) + badge(156, 86, 'tick'),
  skinCare: at(98, 58, p('M-30-6a30 34 0 0 1 60 0c0 24-14 40-30 40S-30 18-30-6z', 'fa-paper') + p('M-30-4c0-22 12-38 30-38s30 14 30 38c-12-2-20-8-26-18-8 10-18 16-34 18z', 'fa-blue') + p('M-12 4h.1M12 4h.1') + draw('M-9 17c5 6 13 6 18 0', 1, 'fa-green-line')) + sparkle(144, 26, 2) + slide(146, 62, r(0, 12, 44, 32, 'fa-paper', 6) + r(4, 0, 36, 12, 'fa-blue', 4) + r(1.3, 22, 41.4, 10, 'fa-soft', 0)),
  ayurveda: at(82, 54, p('M52-26 28 14', 'fa-handle') + p('M-6 0h84c0 26-14 40-28 44v8H22v-8C8 40-6 26-6 0z', 'fa-paper') + p('M2 12h68c-4 14-12 22-20 26H22C12 34 4 24 2 12z', 'fa-soft')) + leaf(76, 44, -36) + leaf(98, 40, -6, 2) + leaf(174, 58, 30, 3),
  veterinary: at(104, 58, o(0, 0, 44, 'fa-paper') + size(1.05, paw(0, 0))) + badge(160, 88, 'heart') + badgeBlue(158, 26, 'bell'),
  laboratories: flask(56, 22) + tube(134, 34, 26, 'fa-blue') + tube(166, 34, 38, 'fa-green', 3) + p('M46 104h148', 'fa-rule'),
  pharmacies: bottle(72, 20) + capsule(150, 40) + capsule(164, 78, 20, 3) + p('M58 98h126', 'fa-rule'),
  homeCare: house(54, 24, cross(44, 56, 1.1)) + lift(172, 100, pin(0, 0, 'fa-blue')) + flow('M136 104h26') + p('M46 104h104'),
  // Retail and trade
  hardwareStore: shelf(48, 14, 88, 2, at(18, 10, r(0, 6, 22, 18, 'fa-blue', 2) + p('M2 6a9 9 0 0 1 18 0')) + parcel(50, 8, 30, 25, 2) + r(10, 52, 26, 7, 'fa-green an-pop') + r(10, 60, 26, 7, 'fa-soft') + r(44, 60, 34, 7, 'fa-green an-pop an-2') + r(48, 52, 26, 7, 'fa-soft')) + p('M48 88v20M136 88v20') + slide(168, 60, an('swing', p('M0 0v44', 'fa-handle') + p('M-18-12h28c6 0 8 4 10 10H-18z', 'fa-blue'))),
  opticalShop: glasses(116, 56) + sparkle(186, 22, 3) + p('M70 100h92', 'fa-rule') + sparkle(48, 20),
  printSignage: printer(62, 6, r(8, 8, 26, 24, 'fa-green', 3) + p('M42 14h24M42 26h16')),
  counterShop: shop(44, 22, 100, 86) + bill(154, 34, 42, 62, lines(8, 12, [26, 18], 11) + at(21, 42, size(0.9, sign('rupee', 'fa-green-line')))),
  // Hospitality
  stays: r(54, 8, 46, 38, 'fa-paper', 4) + p('M77 8v38M54 27h46') + o(148, 28, 13, 'fa-green an-beat') + bed(62, 56) + p('M46 108h146', 'fa-rule'),
  resorts: o(156, 34, 15, 'fa-green an-beat') + palm(92, 24) + p('M44 98c12-8 24-8 36 0s24 8 36 0 24-8 36 0 24 8 40 0') + an('waveX', p('M56 110c10-6 20-6 30 0s20 6 30 0 20-6 30 0', 'fa-rule')),
  cafes: cup(66, 46) + lift(174, 74, pin(0, 0, 'fa-blue')) + p('M160 84h28', 'fa-rule'),
  tours: mapSheet(44, 14, 120, 78) + flow('M60 74c16-30 44 4 56-34') + pin(118, 40) + slide(142, 66, suitcase(0, 0)),
  roomPages: browser(42, 10, 140, 98, r(12, 28, 74, 46) + put(20, 44, 0.5, bed(0, 0)) + lines(96, 34, [32, 24, 32]) + an('pop', r(96, 66, 32, 13, 'fa-green', 6), 3) + p('M12 86h54', 'fa-rule')) + sparkle(194, 22),
  reservationPath: calendar(42, 26, 64, 62, days(11, 30, 3, 2, [4])) + flow('M112 58h28') + arrowRight(140, 58) + lift(176, 58, an('swing', o(0, -14, 13, 'fa-paper') + p('M0-1v30M0 14h9M0 24h9') + o(0, -14, 4, 'fa-green'))),
  guestEnquiries: bubble(48, 12, 74, 52, at(37, 26, an('pop', size(1.3, sign('ask', 'fa-green-line'))))) + bubbleRight(104, 58, 86, 44, p('M14 15h54M14 28h34', 'pa-white'), 'fa-blue', 2),
  directBooking: mapSheet(42, 30, 118, 76) + lift(100, 78, size(1.3, pin(0, 0))) + slide(136, 8, r(0, 0, 60, 34, 'fa-paper', 7) + stars(13, 17, 4, 12)),
  guestFollowUps: phone(66, 4, r(7, 20, 36, 16) + an('pop', r(13, 42, 36, 16, 'fa-green', 4), 2) + r(7, 64, 36, 16) + p('M13 28h18M13 72h22') + p('M20 50h20', 'pa-white')) + at(164, 52, an('swing', o(0, -16, 14, 'fa-paper') + o(0, -16, 5, 'fa-green') + p('M0-2v44M0 28h11M0 40h11'))),
  // Professional and property services
  construction: block(122, 26, 4, 4) + crane(66, 14) + p('M42 114h160'),
  architecture: r(44, 28, 134, 78, 'fa-soft', 6) + p('M50 28h122a6 6 0 0 1 6 6v66a6 6 0 0 1-6 6H50a6 6 0 0 1-6-6V34a6 6 0 0 1 6-6z') + draw('M64 90V62l24-18 24 18v28zM80 90V74h16v16', 1) + p('M124 90h34M124 78h20', 'fa-rule') + slide(150, 14, an('swing', p('M0 0-14 52M0 0l14 52', 'pa-ink') + o(0, 0, 6, 'fa-green'), 2)),
  financeGold: coins(56, 104, 4) + coins(98, 104, 6, 2) + goldBar(142, 86) + goldBar(150, 66, 3) + at(166, 36, an('pop', size(1.3, sign('percent', 'fa-green-line')), 4)) + p('M44 106h156'),
  fireSafety: extinguisher(74, 16) + slide(130, 14, r(0, 0, 60, 88, 'fa-paper', 7) + checks(10, 22, [18, 18, 18], 2, 22)),
  // Industries hub
  healthcareSector: at(104, 58, size(2.5, an('beat', p('M0 14C-22 0-15-14-7-14c4 0 7 3 7 7 0-4 3-7 7-7C15-14 22 0 0 14z', 'fa-paper pa-thin')))) + pulse(62, 60, 84) + badge(164, 86, 'plus'),
  retailSector: shop(66, 18, 118, 88) + lift(56, 84, an('pop', p('M-14-8h28l-3 30h-22z', 'fa-green') + p('M-6-8a6 6 0 0 1 12 0'), 2)) + p('M36 108h168'),
  hospitalitySector: cup(48, 46) + slide(136, 60, suitcase(0, 0)) + o(166, 22, 12, 'fa-green an-beat') + p('M40 108h160', 'fa-rule'),
  propertySector: block(50, 14, 3, 4) + block(110, 30, 2, 3, 'fa-soft') + slide(150, 66, an('bob', p('M16 0v-6a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v6') + r(0, 0, 50, 36, 'fa-blue', 6) + p('M0 16h50', 'pa-white-thin') + r(21, 12, 8, 9, 'fa-green', 2))) + p('M38 108h164'),

  // Clinic software
  frontDesk: person(66, 24, 'fa-green', 1) + person(104, 24, 'fa-blue', 2) + p('M42 60h92v46H42z', 'fa-paper') + p('M42 60h92v12H42z', 'fa-soft') + p('M36 60h104') + slide(150, 24, ticket(0, 0, 48, 62, at(24, 18, sign('person')) + p('M12 46h24', 'fa-green-line'))),
  doctorDesk: doctor(76, 30) + p('M40 74h72') + browser(112, 18, 84, 72, pulse(10, 38, 62) + lines(12, 56, [40], 10)) + p('M52 74v32M100 74v32') + p('M44 106h112', 'fa-rule'),
  pharmacyDesk: bottle(56, 24) + slide(118, 14, sheet(0, 0, 72, 90, at(18, 20, sign('rupee', 'fa-green-line')) + p('M34 20h24') + lines(12, 42, [48, 32, 40], 14))) + capsule(120, 98, -14, 3),
  labResults: tube(56, 30, 34, 'fa-green') + tube(86, 30, 22, 'fa-blue', 2) + sheet(120, 10, 74, 98, lines(12, 18, [48, 30]) + pulse(12, 58, 50, 3) + p('M12 82h22', 'fa-rule')) + p('M46 104h64', 'fa-rule'),
  homeVisits: house(44, 28, r(34, 48, 20, 30, 'fa-blue', 2) + cross(44, 22, 0.7)) + doctor(164, 64) + p('M36 106h166'),
  ownerView: monitor(52, 8, 136, 84, lines(12, 16, [34], 10) + trend(12, 66, 'M0 0 20-14l16 8 20-22 18 8', 2) + ring(108, 40, 15) + p('M12 74h76', 'fa-rule')),
  messages: phone(58, 4, cross(28, 34, 0.8) + p('M14 58h28M18 70h20')) + bubble(124, 14, 70, 38, p('M12 14h44') + p('M12 25h28', 'fa-rule')) + slide(128, 66, an('bob', r(0, 0, 62, 40, 'fa-paper', 5) + p('m2 4 29 20L60 4', 'fa-green-line'), 3)),
  sharedDesk: monitor(44, 14, 100, 70, at(26, 24, size(0.9, sign('person'))) + at(52, 24, size(0.9, sign('person', 'fa-green-line'))) + at(78, 24, size(0.9, sign('person'))) + p('M16 50h68', 'fa-rule')) + lift(150, 44, r(0, 0, 44, 60, 'fa-paper', 7) + Array.from({ length: 9 }, (_, i) => o(11 + (i % 3) * 11, 20 + Math.floor(i / 3) * 13, 3.6, i === 4 ? 'fa-green an-pop an-3' : 'fa-blue')).join('')),
  exports: sheet(46, 14, 72, 92, r(10, 12, 52, 12, 'fa-blue') + p('M10 38h52M10 54h52M10 70h52M36 26v58', 'fa-rule')) + flow('M124 58h22') + arrowRight(146, 58) + [0, 1, 2].map((i) => at(162, 12 + i * 34, an('pop', r(0, 0, 32, 26, i === 1 ? 'fa-green' : 'fa-paper', 5) + p('M8 10h16M8 17h9', i === 1 ? 'pa-white-thin' : 'fa-line'), i + 2))).join(''),
  departments: block(48, 30, 3, 3) + p('M108 56h20M128 24v66M128 24h14M128 57h14M128 90h14') + [24, 57, 90].map((y, i) => at(168, y, an('pop', r(-24, -13, 48, 26, 'fa-paper', 6) + o(-12, 0, 5, i === 1 ? 'fa-green' : 'fa-blue') + p('M-1 0h16'), i + 1))).join(''),
  feesBySpeciality: sheet(56, 8, 96, 102, [24, 50, 76].map((y, i) => o(18, y, 7, i === 1 ? 'fa-green' : 'fa-blue') + draw(`M34 ${y}h26`, i + 1) + p(`M70 ${y}h12`, 'fa-green-line')).join('')) + badge(162, 80, 'rupee'),
  onePatientFile: p('M48 24h40l8 10h66a6 6 0 0 1 6 6v60a6 6 0 0 1-6 6H54a6 6 0 0 1-6-6z', 'fa-paper') + p('M49.3 40h117.4v14H49.3z', 'fa-soft') + at(76, 78, sign('person')) + lines(98, 70, [48, 34, 42], 12) + badge(168, 32, 'plus'),
  privateNotes: sheet(56, 10, 80, 98, lines(14, 20, [52, 38, 46]) + p('M14 60h52M14 74h36', 'fa-dash')) + lift(156, 66, padlock(0, 0)),
  medicinesBySpeciality: r(42, 14, 104, 22, 'fa-paper', 11) + at(56, 25, o(0, 0, 5, 'fa-line') + p('m4 4 4 4')) + draw('M72 25h48', 1) + [0, 1, 2].map((i) => at(42, 46 + i * 22, r(0, 0, 104, 17, i ? 'fa-paper' : 'fa-soft', 5) + p('M12 8.5h40', i ? 'fa-rule' : 'fa-line') + r(76, 4, 18, 9, i ? 'fa-soft' : 'fa-green an-pop', 4))).join('') + lift(152, 30, size(0.9, bottle(0, 0))),
  figuresBySpeciality: at(56, 12, r(0, 0, 132, 92, 'fa-paper', 8) + bars(20, 64, [22, 34, 28, 46, 40], 13, 7) + [26, 46, 66, 86, 106].map((x, i) => o(x, 78, 4, i % 2 ? 'fa-blue' : 'fa-green')).join('')) + badge(188, 26, 'plus'),
  // Pharmacy software
  gstBilling: bill(70, 6, 82, 100, lines(12, 18, [58, 40, 58, 32], 13) + p('M12 72h58', 'fa-dash') + p('M12 84h22') + p('M48 84h22', 'fa-green-line')) + badge(162, 50, 'percent'),
  expiry: put(48, 30, 0.94, bottle(0, 0)) + calendar(112, 26, 78, 74, days(12, 30, 4, 2, [6]) + p('M12 64h30', 'fa-rule')) + p('M100 66h6', 'fa-dash'),
  purchaseChecks: board(52, 12, checks(14, 28, [34, 28, 34], 3, 22)) + parcel(144, 70, 46, 36, 2) + badge(166, 48, 'tick'),
  movers: pack(56, 98, 30, 'fa-soft') + pack(82, 98, 52, 'fa-blue an-bar') + pack(108, 98, 76, 'fa-green an-bar an-2') + p('M46 98h94') + at(168, 40, an('bob', sign('up', 'fa-green-line'))) + at(168, 80, an('bob', sign('down', 'fa-line'), 3)),
  licenceReminders: sheet(54, 14, 104, 78, p('M26 20h52') + p('M20 34h64M20 46h42', 'fa-rule') + an('pop', o(82, 58, 9, 'fa-green'), 2) + p('m77 66-3 16 8-4 8 4-3-16', 'fa-blue')) + put(176, 34, 0.6, bell(0, 0)),
  outlets: shop(40, 60, 54, 46) + shop(148, 60, 54, 46) + phone(100, 4, bars(9, 56, [12, 22, 32], 8, 5) + p('M12 72h20'), 42, 92) + flow('M68 54V32h26') + flow('M176 54V32h-28'),
  // Hospital software
  onlyParts: [0, 1, 2, 3, 4, 5].map((i) => at(50 + (i % 3) * 48, 16 + Math.floor(i / 3) * 48, r(0, 0, 40, 40, i === 2 || i === 4 ? 'fa-box' : 'fa-paper', 8) + r(8, 14, 24, 13, i === 2 || i === 4 ? 'fa-soft' : `fa-green an-pop an-${2 + (i % 4)}`, 6.5) + o(i === 2 || i === 4 ? 15 : 25, 20.5, 4.5, 'pa-fill-white'))).join(''),
  severalJobs: at(120, 26, size(1.2, person(0, 0))) + flow('M96 60 66 74') + flow('M144 60l30 14') + r(42, 78, 48, 30, 'fa-paper', 6) + at(66, 93, size(0.8, sign('call'))) + an('pop', r(150, 78, 48, 30, 'fa-green', 6), 3) + at(174, 93, size(0.8, sign('rupee', 'fa-tick'))),
  dayOnPhone: phone(92, 4, at(28, 28, size(0.8, sign('person'))) + put(9, 46, 0.33, bed(0, 0)) + bars(12, 94, [10, 18, 14, 24], 6, 3)) + sparkle(168, 26) + o(60, 40, 14, 'fa-green an-beat') + p('M60 14v-6M60 72v-6M34 40h-6M84 40h-4M42 22l-4-4M78 22l4-4M42 58l-4 4M78 58l4 4', 'fa-green-line') + coin(172, 82, 3),
  outPatients: calendar(42, 16, 70, 66, days(10, 30, 3, 2, [3])) + ticket(76, 58, 56, 46, at(28, 23, an('pop', sign('person', 'fa-green-line')))) + doctor(170, 38) + p('M140 82h60'),
  emergency: at(56, 32, an('bob', p('M0 10a6 6 0 0 1 6-6h72v52H0z', 'fa-paper') + p('M78 16h22l18 20v20H78z', 'fa-soft') + p('M78 16h22l18 20v20H78zM98 18v18h18') + cross(38, 30) + an('blink', r(50, -6, 18, 10, 'fa-blue', 4)))) + o(82, 90, 11, 'fa-stop') + o(152, 90, 11, 'fa-stop') + p('M42 102h156', 'fa-rule') + an('blink', p('M106 18l-6-8M128 18l6-8', 'fa-green-line'), 2),
  wards: [0, 1, 2, 3].map((i) => at(48 + (i % 2) * 78, 12 + Math.floor(i / 2) * 52, r(0, 0, 68, 44, i === 1 ? 'fa-soft' : 'fa-paper', 7) + put(9, 13, 0.42, bed(0, 0)) + o(59, 9, 4, `${i === 2 ? 'fa-blue' : 'fa-green'} an-blink an-${i + 2}`))).join(''),
  nursing: board(50, 12, checks(14, 26, [36, 28], 2, 18) + pulse(12, 76, 62, 3)) + at(170, 44, p('M-20 46a20 20 0 0 1 40 0z', 'fa-blue') + o(0, 8, 13, 'fa-paper') + p('M-14 0l3-15h22l3 15z', 'fa-paper') + p('M0-11v8M-4-7h8', 'fa-green-line')) + p('M144 92h52'),
  theatre: at(92, 14, p('M0-10v14') + p('M-32 22a32 20 0 0 1 64 0z', 'fa-blue') + an('blink', p('M-18 30l-6 18M0 30v18M18 30l6 18', 'fa-green-line'))) + at(44, 66, p('M0 14h96v10H0z', 'fa-soft') + p('M0 14h96v10H0zM20 24v18M76 24v18') + o(12, 7, 6, 'fa-paper') + p('M22 13c4-10 50-10 66 0z', 'fa-paper')) + browser(148, 32, 50, 46, pulse(6, 33, 38, 2)) + p('M173 78v30M160 108h26'),
  pharmacyLabXray: put(44, 26, 0.8, bottle(0, 0)) + tube(98, 32, 32, 'fa-green', 2) + at(132, 16, r(0, 0, 60, 80, 'fa-blue', 7) + p('M30 12v56M14 24c8-4 24-4 32 0M12 38c8-4 28-4 36 0M14 52c8-4 24-4 32 0', 'pa-white') + an('sweep', r(4, 6, 52, 8, 'pa-glow'))) + p('M42 104h152', 'fa-rule'),
  stayBill: put(42, 54, 0.78, bed(0, 0)) + flow('M98 48V30h28') + bill(136, 10, 60, 94, [18, 34, 50].map((y, i) => o(13, y, 4, i === 1 ? 'fa-green' : 'fa-blue') + draw(`M24 ${y}h24`, i + 1)).join('') + p('M10 64h40', 'fa-dash') + p('M28 78h20', 'fa-green-line')) + p('M42 104h80', 'fa-rule'),
  insurance: sheet(48, 14, 74, 92, lines(12, 20, [50, 36, 44, 28])) + lift(154, 58, an('pop', p('M0-40c12 8 22 10 34 10 0 32-8 52-34 68-26-16-34-36-34-68 12 0 22-2 34-10z', 'fa-paper') + p('M0-28c8 5 15 7 23 8-1 20-7 34-23 45z', 'fa-soft') + cross(0, -2), 2)),
  dutyRoster: calendar(44, 16, 98, 88, [0, 1, 2].map((i) => o(14, 36 + i * 18, 5, i === 1 ? 'fa-green' : 'fa-blue') + r(26 + i * 10, 31 + i * 18, 40 - i * 6, 10, i === 1 ? 'fa-green an-pop an-2' : 'fa-soft', 5)).join('')) + at(170, 36, an('swing', p('M8-20A20 20 0 1 0 8 20 24 24 0 0 1 8-20z', 'fa-blue'))) + coin(168, 84, 3),
  // Laboratory software
  tokens: ticket(52, 22, 84, 66, at(26, 32, an('pop', sign('person', 'fa-green-line'))) + p('M48 14v38', 'fa-dash') + p('M58 26h14M58 38h14')) + badge(150, 88, 'clock') + badgeBlue(156, 30, 'plus'),
  deskBilling: monitor(42, 14, 88, 60, lines(12, 18, [44, 30, 38], 13)) + bill(140, 22, 54, 76, lines(10, 14, [34, 22], 11) + at(27, 50, sign('rupee', 'fa-green-line'))) + p('M134 108h60', 'fa-rule'),
  barcodeTubes: tube(58, 14, 40, 'fa-green') + tube(86, 14, 28, 'fa-blue', 2) + p('M46 58h70v44H46z', 'fa-paper') + p('M46 72h70', 'fa-rule') + slide(132, 34, r(0, 0, 60, 46, 'fa-paper', 6) + barcode(14, 12) + an('sweepX', p('M8 6v34', 'fa-green-line'))),
  homeCollection: house(34, 27, r(34, 48, 20, 30, 'fa-blue', 2)) + tube(128, 42, 32, 'fa-green', 2) + phone(156, 10, pin(22, 48, 'fa-green', 2) + p('M12 60h20') + at(22, 78, size(0.7, sign('call'))), 44, 94) + p('M30 106h118'),
  signedReport: sheet(60, 6, 92, 104, r(14, 14, 26, 8, 'fa-blue') + p('M14 36h40M14 50h40M14 64h40', 'fa-rule') + p('M64 36h14M64 64h14') + p('M64 50h14', 'fa-green-line') + draw('M14 90c8-14 10 8 18-4s8 8 22-2', 3)) + badge(162, 82, 'tick'),
  sentOutside: tube(52, 38, 34, 'fa-green') + flow('M80 66h36') + arrowRight(116, 66) + block(136, 22, 3, 3) + badge(170, 22, 'clock') + p('M42 106h152', 'fa-rule'),
  partnerCentres: block(98, 8, 2, 2) + node(56, 88, 16, size(0.18, flask(-28, -40))) + node(120, 96, 16, size(0.75, sign('plus', 'fa-green-line')), 2) + node(184, 88, 16, size(0.7, sign('rupee')), 3) + flow('M92 48 68 72') + flow('M118 66v12') + flow('M146 48l24 24'),
  reagentStock: shelf(46, 16, 96, 2, [8, 36, 64].map((x, i) => at(x, 8, r(5, 0, 12, 7, 'fa-blue', 2) + r(0, 7, 22, 19, 'fa-paper', 4) + r(2, 15, 18, 9, i === 1 ? 'fa-soft' : 'fa-green', 2))).join('') + parcel(10, 42, 32, 25, 2) + parcel(52, 42, 32, 25, 3)) + p('M46 90v18M142 90v18') + badge(166, 64, 'loop'),
  labOwnerView: browser(46, 10, 148, 98, bars(18, 82, [18, 30, 24, 42], 11, 7) + ring(116, 44, 15) + p('M96 78h38', 'fa-rule')) + badgeBlue(48, 96, 'clock'),
  // Store software
  liveStock: shelf(44, 18, 80, 2, parcel(8, 8, 28, 25) + parcel(44, 8, 28, 25, 2) + parcel(8, 42, 28, 25, 3) + p('M46 48h22M46 58h14', 'fa-dash')) + p('M44 92v16M124 92v16') + phone(142, 10, ring(24, 34, 11) + lines(10, 60, [28, 18, 24], 11), 48, 96),
  suppliers: truck(42, 38) + sheet(146, 14, 50, 70, checks(8, 20, [14, 14], 2, 20) + p('M8 56h32', 'fa-rule')) + p('M36 92h166', 'fa-rule'),
  reorder: r(56, 24, 72, 80, 'fa-paper', 6) + r(57.3, 78, 69.4, 25, 'fa-soft an-bar', 4) + p('M56 62h72', 'fa-dash') + p('M66 14h52') + badge(158, 46, 'bell') + at(158, 88, an('nudge', sign('loop', 'fa-green-line'))),
  customerView: at(76, 26, size(1.2, person(0, 0))) + slide(116, 16, r(0, 0, 78, 76, 'fa-paper', 8) + at(16, 18, size(0.6, sign('heart', 'fa-green'))) + p('M30 18h36') + at(16, 38, size(0.6, sign('clock'))) + p('M30 38h24', 'fa-rule') + at(16, 58, size(0.6, sign('call', 'fa-green-line'))) + p('M30 58h30')) + p('M48 104h146', 'fa-rule'),
  staffSignIn: idCard(48, 32, 92, 60) + p('M94 32V8') + lift(162, 62, padlock(0, 0)),
  counterStock: till(44, 18) + flow('M148 40h14') + arrowRight(160, 40) + parcel(174, 26, 30, 26, 2) + parcel(160, 66, 38, 30, 3),
  startWithTrade: at(76, 58, an('swing', p('M0-8v54', 'fa-handle') + p('M-24-24h38c7 0 10 6 12 14h-50z', 'fa-blue'))) + at(148, 30, [0, 1, 2].map((i) => r(-34 + (i % 2) * 12, i * 24, 30, 20, i === 1 ? 'fa-green an-pop' : 'fa-paper', 3) + r(2 + (i % 2) * 12, i * 24, 30, 20, 'fa-soft', 3)).join('')) + p('M44 106h152'),
  clearPurpose: at(84, 58, o(0, 0, 38, 'fa-paper') + o(0, 0, 23) + o(0, 0, 9, 'fa-green an-beat')) + flow('M126 58h20') + arrowRight(146, 58) + bill(160, 24, 38, 66, lines(8, 14, [22, 14], 11) + at(19, 46, size(0.9, sign('rupee', 'fa-green-line')))),
  lookBeyond: sheet(46, 26, 62, 78, lines(10, 16, [40, 28, 36])) + bulb(154, 46) + flow('M112 62h12') + p('M134 104h40', 'fa-rule'),
  // Billing software
  quoteToBill: sheet(42, 18, 62, 84, p('M12 16h24') + p('M12 32h38M12 46h28M12 60h34', 'fa-dash')) + flow('M110 58h18') + arrowRight(128, 58) + bill(142, 14, 58, 88, lines(10, 16, [38, 26, 38], 13) + at(29, 64, sign('rupee', 'fa-green-line'))),
  returns: parcel(48, 40, 66, 54) + badge(116, 40, 'back') + slide(140, 24, bill(0, 0, 54, 76, lines(10, 16, [34, 24], 12) + p('M18 54h18', 'fa-green-line'))) + p('M42 104h154', 'fa-rule'),
  everyPayment: r(44, 44, 84, 54, 'fa-paper', 7) + r(45.3, 54, 81.4, 11, 'fa-blue', 0) + p('M56 82h26') + slide(114, 8, r(0, 0, 46, 88, 'fa-paper', 8) + [[8, 16], [26, 16], [8, 34]].map(([x, y]) => r(x, y, 12, 12, 'fa-blue', 2)).join('') + r(26, 34, 12, 12, 'fa-green an-pop an-2', 2) + p('M12 62h22', 'fa-rule')) + coin(182, 36, 3) + coin(182, 76, 4),
  cashDrawer: till(70, 12, coin(-2, 12, 2) + coin(86, 12, 3)),
  // Print shop software
  jobQuotation: sheet(48, 12, 80, 96, r(12, 12, 24, 32) + p('M44 16h24M44 28h16') + p('M12 58h56M12 72h40', 'fa-rule') + p('M48 86h20', 'fa-green-line')) + slide(140, 28, an('bob', r(0, 0, 18, 72, 'fa-soft', 3) + p('M3 0h12a3 3 0 0 1 3 3v66a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3V3a3 3 0 0 1 3-3zM0 14h8M0 26h5M0 38h8M0 50h5M0 62h8'))) + badge(182, 62, 'rupee'),
  jobCards: [0, 1, 2, 3].map((i) => at(44 + i * 40, 20 + (i % 2) * 6, r(0, 0, 32, 48, i === 3 ? 'fa-soft' : 'fa-paper', 5) + p('M7 12h18') + p('M7 22h12', 'fa-rule') + (i < 3 ? at(16, 36, an('pop', size(0.6, sign('tick', 'fa-green-line')), i + 2)) : o(16, 36, 4, 'fa-blue an-blink')))).join('') + draw('M50 94h104', 1, 'fa-green-line') + p('M160 94h30', 'fa-dash') + o(154, 94, 6, 'fa-stop'),
  designApproval: sheet(48, 10, 88, 98, picture(10, 10, 68, 44) + p('M10 68h40', 'fa-rule') + draw('M10 86c8-12 10 6 18-4s8 6 20-2', 2)) + slide(134, 62, an('scan', turn(35, r(-6, -46, 12, 42, 'fa-blue', 3) + p('M-6-4h12L0 10z', 'fa-green')))) + badge(174, 34, 'tick'),
  paperPlatesInk: at(44, 74, [0, 1, 2].map((i) => r(0, i * 10, 74, 9, i === 1 ? 'fa-soft' : 'fa-paper', 2)).join('')) + rollOf(50, 42) + drop(144, 48, 'fa-blue') + drop(172, 48, 'fa-green', 2) + drop(158, 86, 'pa-mid', 3),
  outsideWork: put(36, 44, 0.62, printer(0, 0)) + flow('M112 72h12') + put(128, 50, 0.76, truck(0, 0)) + at(164, 26, an('pop', o(0, 0, 15, 'fa-green fa-ring') + size(0.75, sign('clock', 'fa-tick')))) + p('M36 102h166', 'fa-rule'),
  advances: bill(54, 12, 76, 94, lines(12, 18, [52, 34], 13) + r(12, 46, 52, 11, 'fa-soft', 5) + `<rect class="fa-green an-grow" x="12" y="46" width="32" height="11" rx="5"/>` + p('M12 74h20') + p('M44 74h20', 'fa-green-line')) + coin(156, 40, 2) + coin(176, 62, 3) + coin(154, 84, 4),
  buying: at(66, 34, p('M-20-14h12l14 52h56l12-36H0', 'fa-line') + p('M2 2h70L62 34H10z', 'fa-soft') + o(16, 54, 7, 'fa-stop') + o(56, 54, 7, 'fa-stop') + an('drip', r(18, -22, 20, 20, 'fa-green', 3) + r(42, -16, 18, 14, 'fa-blue', 3))) + sheet(152, 22, 48, 64, checks(8, 22, [8, 8], 1, 20)),
  wastage: at(48, 20, [0, 1, 2, 3].map((i) => r(i * 5, i * 6, 72, 54, i === 3 ? 'fa-paper' : 'fa-soft', 4)).join('') + p('M15 45h72', 'fa-dash') + p('M27 32h30')) + at(160, 58, p('M-18-14h36l-4 46h-28z', 'fa-paper') + p('M-23-14h46M-7-14v-7H7v7') + an('drip', p('m-9-38 12-4 4 11-12 4z', 'fa-green')) + p('M-6-2 -4 20M6-2 4 20', 'fa-rule')),
  jobEarned: at(80, 96, p('M40-84v84M18 0h44') + an('tilt', p('M-4-72h88') + p('M-4-72l-14 34h28zM84-72 70-38h28z', 'fa-rule') + p('M-20-38h32a16 16 0 0 1-32 0z', 'fa-green') + p('M68-38h32a16 16 0 0 1-32 0z', 'fa-blue') + coin(-4, -52) + r(75, -59, 18, 20, 'fa-paper', 2))),
  // WhatsApp shop
  chatCatalogue: phone(60, 2, picture(7, 18, 42, 28) + p('M9 54h24') + picture(7, 62, 42, 28), 56, 112) + bubble(128, 18, 66, 40, r(8, 8, 22, 24) + p('M38 14h18') + p('M38 26h12', 'fa-green-line')) + bubbleRight(134, 72, 56, 26, p('M12 13h30', 'pa-white'), 'fa-green', 3),
  orderList: sheet(76, 8, 88, 102, [20, 42, 64, 86].map((y, i) => r(10, y - 7, 14, 14, i === 1 ? 'fa-green' : 'fa-soft', 3) + draw(`M34 ${y}h${[40, 30, 40, 24][i]}`, i + 1)).join('')) + bubble(38, 24, 32, 24, p('M8 12h16')) + bubble(38, 66, 32, 24, p('M8 12h16'), 'fa-paper', 3) + badge(174, 88, 'tick'),
  orderUpdates: parcel(48, 24, 38, 32) + put(100, 26, 0.68, truck(0, 0)) + put(172, 26, 0.4, house(0, 0)) + p('M58 84h126', 'pa-bar') + draw('M58 84h126', 1, 'pa-bar pa-bar-g') + [58, 121, 184].map((x) => o(x, 84, 8, 'fa-stop')).join(''),
  repeatOrders: at(86, 58, an('spin', size(4, sign('loop', 'fa-green-line pa-hair')))) + parcel(70, 45, 32, 26) + slide(142, 24, r(0, 0, 52, 72, 'fa-paper', 8) + lines(10, 18, [32, 22], 12) + an('pop', r(10, 46, 32, 14, 'fa-green', 7), 3)),
  offers: at(86, 58, an('swing', p('M-34-6-6-34h34a6 6 0 0 1 6 6V6L6 34a6 6 0 0 1-8 0l-32-32a6 6 0 0 1 0-8z', 'fa-paper') + o(20, -20, 5, 'fa-blue') + size(1.3, sign('percent', 'fa-green-line')))) + bubble(140, 24, 54, 40, at(27, 20, size(0.9, sign('heart', 'fa-green'))), 'fa-paper', 2) + sparkle(160, 90, 4),
  billingLink: bubble(42, 18, 56, 40, p('M12 14h32') + p('M12 26h20', 'fa-rule')) + flow('M70 74v20h40') + flow('M104 38h26') + bill(136, 10, 54, 60, lines(10, 14, [34, 22], 11) + p('M28 42h16', 'fa-green-line')) + parcel(118, 80, 34, 28, 2) + parcel(158, 80, 34, 28, 3),
  // WhatsApp automation
  bookingConfirmed: calendar(46, 20, 82, 80, at(41, 50, an('pop', o(0, 0, 18, 'fa-green') + sign('tick', 'fa-tick')))) + bubble(136, 24, 60, 40, p('M12 14h36') + p('M12 26h22', 'fa-rule'), 'fa-paper', 2),
  reminders: at(92, 58, o(0, 0, 36, 'fa-paper') + p('M0-22V0l14 9') + p('M-26-32l-10 8M26-32l10 8M-20 30l-8 12M20 30l8 12')) + put(162, 50, 0.85, bell(0, 0)),
  billsReports: monitor(40, 16, 82, 58, p('M12 16h36') + p('M12 28h50M12 40h40', 'fa-rule')) + an('fly', sheet(112, 40, 38, 48, p('M9 14h20') + p('M9 25h14', 'fa-green-line'))) + phone(160, 12, bubble(6, 22, 28, 20, p('M7 10h14')) + p('M10 64h18', 'fa-rule'), 40, 88),
  reviewRequest: phone(64, 4, at(28, 34, o(0, 0, 13, 'fa-soft') + p('M-5-3h.1M5-3h.1M-6 4c3 4 9 4 12 0')) + p('M12 62h32') + an('pop', r(12, 76, 32, 13, 'fa-green', 6), 3)) + slide(130, 34, r(0, 0, 68, 42, 'fa-paper', 7) + stars(12, 16, 4, 14) + p('M12 31h30', 'fa-rule')),
  enquiryList: browser(38, 12, 48, 38, p('M10 28h26')) + bubble(40, 66, 44, 28, p('M10 14h24')) + flow('M92 32h22') + flow('M92 80h22') + sheet(122, 10, 72, 94, [20, 42, 64].map((y, i) => at(16, y, size(0.6, sign('person', i === 1 ? 'fa-green-line' : 'fa-line'))) + draw(`M32 ${y}h${[28, 20, 28][i]}`, i + 1)).join('') + p('M12 82h34', 'fa-rule')),
  workAutomation: gear(86, 46, 22) + gear(130, 78, 14, 'fa-green') + slide(154, 14, r(0, 0, 48, 62, 'fa-paper', 6) + checks(8, 20, [8, 8], 2, 22)) + p('M56 104h130', 'fa-rule'),
  // Loan software
  goldLoans: goldRing(76, 68) + goldBar(46, 90) + sheet(118, 10, 74, 96, at(20, 22, size(0.8, sign('person'))) + p('M36 22h24') + lines(12, 46, [50, 34, 42], 13)) + p('M100 60h12', 'fa-dash'),
  interestRules: [28, 56, 84].map((y, i) => p(`M50 ${y}h92`, 'pa-bar') + p(`M50 ${y}h${[60, 34, 74][i]}`, 'pa-bar pa-bar-g') + at(50 + [60, 34, 74][i], y, an(i % 2 ? 'nudgeBack' : 'nudgeFar', o(0, 0, 9, 'fa-stop'), i + 1))).join('') + badge(176, 56, 'percent'),
  emiPlan: calendar(44, 14, 104, 90, [0, 1, 2, 3, 4, 5].map((i) => at(20 + (i % 3) * 32, 40 + Math.floor(i / 3) * 28, o(0, 0, 10, i < 4 ? 'fa-green' : 'fa-soft') + (i < 4 ? an('pop', size(0.55, sign('tick', 'fa-tick')), i + 1) : ''))).join('')) + coin(172, 42, 3) + coin(172, 76, 4),
  duesReminders: sheet(48, 10, 80, 96, [22, 46, 70].map((y, i) => o(16, y, 6, i === 1 ? 'fa-green' : 'fa-blue') + p(`M30 ${y}h${[34, 26, 34][i]}`, i === 1 ? 'fa-line' : 'fa-rule')).join('')) + bubble(140, 16, 54, 36, at(27, 18, size(0.8, sign('rupee', 'fa-green-line'))), 'fa-paper', 2) + put(166, 86, 0.55, bell(0, 0)),
  loanClosed: sheet(50, 10, 78, 96, lines(12, 20, [52, 36, 44], 14) + at(39, 74, an('pop', turn(-10, r(-26, -10, 52, 20, 'fa-green', 4) + size(0.7, sign('tick', 'fa-tick'))), 3))) + goldRing(164, 74) + flow('M134 40h14'),
  loanReports: at(46, 14, r(0, 0, 104, 88, 'fa-paper', 8) + bars(16, 72, [18, 30, 24, 40], 13, 8) + trend(18, 34, 'M0 0 20-12l20 6 24-16', 3)) + coins(158, 102, 5) + p('M42 104h156', 'fa-rule'),
  // About page
  engineeringTeam: person(74, 26, 'fa-green') + person(166, 26, 'fa-green', 3) + put(120, 14, 1.25, person(0, 0, 'fa-blue', 2)) + p('M40 60h160v46H40z', 'fa-paper') + p('M40 60h160v11H40z', 'fa-soft') + p('M34 60h172') + at(120, 89, sign('code', 'fa-green-line')) + p('M58 89h26M156 89h26', 'fa-rule'),
  ownProducts: shop(40, 24, 100, 84) + browser(118, 38, 84, 62, cross(20, 40, 0.8) + bars(40, 54, [10, 18, 26], 8, 5)) + p('M34 108h172'),
  afterLaunch: at(92, 58, o(0, 0, 38, 'fa-paper') + size(1.3, person(0, -10)) + p('M-26-4a26 26 0 0 1 52 0') + r(-31, -6, 10, 18, 'fa-green', 5) + r(21, -6, 10, 18, 'fa-green', 5)) + gear(160, 38, 15) + badge(158, 88, 'tick'),
  // Business software company page
  businessSoftware: browser(42, 12, 128, 88, r(10, 28, 26, 48) + p('M17 38h12M17 50h12M17 62h12') + bars(50, 74, [14, 26, 20, 34], 10, 7)) + gear(178, 78, 15),
  websitesPortals: monitor(42, 14, 116, 74, picture(10, 10, 48, 32) + lines(68, 18, [36, 26], 12) + p('M10 56h60', 'fa-rule')) + phone(158, 34, r(6, 18, 26, 20) + p('M9 50h20'), 38, 74),
  mobileApps: turnedPhone(82, 10, -8) + phone(118, 6, r(8, 20, 40, 26) + p('M10 60h30') + an('pop', r(10, 78, 36, 14, 'fa-green', 7), 2)),
  digitalMarketing: megaphone(52, 36) + slide(148, 58, r(0, 0, 50, 46, 'fa-paper', 7) + bars(10, 36, [8, 15, 24], 7, 5)) + badge(172, 28, 'heart', 3),
  ourProducts: at(74, 34, p('M46 0 92 22 46 44 0 22z', 'fa-soft') + p('M46 0 92 22 46 44 0 22zM0 22v36l46 22 46-22V22M46 44v36') + an('rise', at(46, -14, o(0, 0, 13, 'fa-green fa-ring') + size(0.75, sign('plus', 'fa-tick'))), 2)) + sparkle(184, 26, 3) + sparkle(56, 28),

  // Products hub and product introductions
  nexus: monitor(40, 8, 120, 80, r(9, 10, 22, 60) + cross(20, 24, 0.55) + p('M15 42h10M15 54h10') + pulse(40, 26, 68) + bars(46, 68, [10, 18, 14, 24], 9, 6)) + lift(152, 44, doctor(20, 12)) + p('M146 100h52'),
  hospitalSoftware: at(0, 0, hospital(38, 14)) + phone(160, 28, put(6, 22, 0.24, bed(0, 0)) + bars(8, 62, [8, 14, 20], 6, 3), 40, 78) + p('M34 107h170'),
  pharmaSense: bottle(48, 30) + monitor(108, 12, 86, 62, barcode(12, 12, 16) + p('M52 18h22') + p('M12 44h40', 'fa-rule') + p('M60 44h14', 'fa-green-line')) + capsule(98, 98, -12, 3),
  labSoftware: flask(42, 28) + sheet(116, 10, 74, 96, lines(12, 20, [50, 34], 13) + p('M12 48h28M12 62h28', 'fa-rule') + p('M50 48h12M50 62h12', 'fa-green-line') + draw('M12 82c6-10 8 6 14-3s8 6 16-1', 3)) + p('M36 107h72', 'fa-rule'),
  storeSoftware: shelf(40, 16, 78, 2, parcel(6, 8, 30, 25) + parcel(42, 8, 30, 25, 2) + parcel(6, 42, 30, 25, 3) + r(42, 42, 30, 25, 'fa-soft', 3)) + p('M40 88v20M118 88v20') + monitor(130, 32, 68, 50, checks(10, 17, [18, 18], 2, 17)),
  billingSoftware: till(50, 14) + slide(158, 10, bill(0, 0, 40, 66, lines(8, 14, [24, 16], 11) + at(20, 46, size(0.9, sign('rupee', 'fa-green-line'))))),
  printSoftware: printer(42, 6, picture(8, 7, 32, 28) + p('M48 14h20M48 26h12')) + drop(178, 32, 'fa-blue') + drop(178, 70, 'fa-green', 2),
  loanSoftware: coins(46, 104, 5) + sheet(92, 12, 66, 92, at(33, 26, sign('percent', 'fa-green-line')) + lines(12, 52, [42, 28, 36], 13)) + goldRing(180, 80) + p('M40 106h162', 'fa-rule'),
  whatsappShop: phone(54, 2, r(7, 18, 42, 30) + at(28, 33, p('M-9-5H9L6 9H-6zM-5-5a5 5 0 0 1 10 0', 'fa-green-line')) + p('M9 60h24') + r(7, 72, 42, 24), 56, 112) + bubble(122, 16, 72, 40, p('M12 14h46') + p('M12 26h28', 'fa-rule')) + bubbleRight(130, 70, 62, 28, at(31, 14, size(0.7, sign('tick', 'pa-white'))), 'fa-green', 3),
  whatsappAuto: bubble(40, 28, 64, 48, p('M12 17h38') + p('M12 31h24', 'fa-rule')) + flow('M108 52h12') + gear(142, 52, 16) + flow('M166 52h8') + arrowRight(172, 52) + at(192, 52, an('pop', o(0, 0, 11, 'fa-green') + size(0.6, sign('tick', 'fa-tick')), 3)) + p('M60 100h120', 'fa-rule'),
};

function turnedPhone(x: number, y: number, angle: number) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})">${r(-18, 0, 50, 98, 'fa-soft', 10)}${p('M-8 0h30a10 10 0 0 1 10 10v78a10 10 0 0 1-10 10H-8a10 10 0 0 1-10-10V10A10 10 0 0 1-8 0z')}</g>`;
}

// ---------- Project card drawings (520 by 176), standing on one ground line ----------
const ground = p('M10 158h500');
const scene = (...parts: string[]) => ground + parts.join('');
const clinic = (x: number) => at(x, 66, hospital(0, 0));
const tree = (x: number) => p(`M${x} 158v-24`) + at(x, 124, an('pop', o(0, 0, 15, 'fa-green')));
const office = (x: number, y: number, inner: string) => at(x, y, monitor(0, 0, 144, 92, inner));

export const PROJECT_CARD_ART = {
  clinicSearch: scene(clinic(34), tree(18), office(196, 48, r(12, 12, 90, 15, 'fa-soft', 7) + p('M20 19.5h40') + lines(12, 42, [70, 90, 54], 13)), lens(330, 112), mapSheet(384, 62, 114, 78), pin(422, 104), pin(466, 116, 'fa-blue', 3)),
  buildersSite: scene(put(56, 34, 1.26, crane(0, 0)), block(116, 70, 4, 4), office(222, 44, picture(12, 12, 58, 40) + lines(82, 20, [48, 34], 13) + r(12, 64, 34, 14) + r(54, 64, 34, 14) + r(96, 64, 34, 14, 'fa-green an-pop an-2')), pin(414, 82), at(394, 92, r(0, 0, 104, 52, 'fa-paper', 8) + r(10, 10, 18, 18, 'fa-blue', 4) + lines(38, 16, [50, 34], 12) + stars(18, 41, 5, 14)), p('M446 144v14')),
  architectAi: scene(at(26, 60, r(0, 0, 130, 98, 'fa-soft', 6) + p('M6 0h118a6 6 0 0 1 6 6v86a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6z') + draw('M18 82V44l34-26 34 26v38zM42 82V58h20v24', 1) + p('M96 82h22M96 66h14', 'fa-rule')), at(164, 40, an('swing', p('M0 0-18 74M0 0l18 74', 'pa-ink') + o(0, 0, 7, 'fa-green'), 2)), browser(208, 34, 164, 110, r(14, 30, 70, 62) + p('M24 84V60l25-18 25 18v24z') + lines(98, 40, [50, 36, 50, 28], 14)), p('M290 144v14'), flow('M378 90h14'), bubble(402, 44, 96, 62, sparkle(18, 20, 2) + p('M36 20h44') + p('M16 38h62', 'fa-rule')), person(450, 124)),
  studioShoot: scene(house(24, 80), camera(150, 74), p('M188 124v8M188 130l-26 28M188 130l26 28'), office(278, 44, r(12, 12, 120, 56, 'fa-blue', 5) + at(72, 40, an('pop', sign('play', 'pa-fill-white'))) + p('M12 80h120', 'fa-rule') + draw('M12 80h70', 1, 'fa-green-line')), phone(440, 48, r(7, 18, 44, 46) + at(29, 41, size(0.9, sign('play', 'fa-green'))) + at(16, 80, size(0.6, sign('heart', 'fa-green'))) + p('M28 80h20'), 58, 110)),
  studioCalendar: scene(calendar(34, 48, 142, 108, picture(12, 34, 32, 26) + r(54, 34, 32, 26, 'fa-green an-pop an-2') + picture(96, 34, 32, 26) + r(12, 70, 32, 26) + picture(54, 70, 32, 26) + r(96, 70, 32, 26, 'fa-blue an-pop an-4')), flow('M184 102h26'), arrowRight(210, 102), phone(232, 48, r(7, 18, 44, 50, 'fa-blue', 5) + at(29, 43, an('pop', sign('play', 'pa-fill-white'))) + p('M10 82h30'), 58, 110), browser(312, 62, 116, 82, picture(12, 28, 40, 40) + lines(62, 34, [40, 28, 34], 13)), p('M370 144v14'), at(468, 82, an('bob', o(0, 0, 21, 'fa-green fa-ring') + sign('heart', 'fa-tick'))), at(470, 132, an('bob', o(0, 0, 15, 'fa-blue fa-ring') + size(0.8, sign('star', 'fa-tick')), 3))),
  apartmentsPromo: scene(block(34, 54, 5, 5), tree(146), at(30, 130, `<g transform="scale(1 .5)">${awning(0, 0, 104)}</g>`), camera(176, 78), p('M214 128v4M214 130l-24 28M214 130l24 28'), phone(314, 46, r(7, 18, 46, 52) + put(12, 40, 0.32, bed(0, 0)) + at(18, 84, size(0.7, sign('heart', 'fa-green'))) + p('M32 84h18'), 60, 112), r(396, 60, 98, 62, 'fa-paper', 7), picture(406, 70, 78, 42), p('M420 122v36M470 122v36')),
  stayPages: scene(house(26, 80), block(122, 54, 2, 5), browser(182, 36, 178, 108, r(12, 28, 72, 40) + put(22, 40, 0.44, bed(0, 0)) + r(94, 28, 72, 40, 'fa-soft') + p('M108 60V46l22-12 22 12v14z') + p('M12 80h40M94 80h40') + an('pop', r(12, 90, 34, 11, 'fa-green', 5), 2) + an('pop', r(94, 90, 34, 11, 'fa-green', 5), 3)), p('M271 144v14'), flow('M366 90h12'), bubble(388, 34, 104, 44, p('M14 16h70') + p('M14 29h42', 'fa-rule')), at(414, 122, an('swing', o(0, 0, 20, 'fa-green fa-ring') + sign('call', 'fa-tick'))), at(468, 122, r(-24, -17, 48, 34, 'fa-paper', 5) + p('m-22-14 22 16 22-16'))),
  opticalLaunch: scene(shop(28, 58, 150, 100), put(80, 112, 0.42, glasses(0, 0)), at(236, 82, o(0, 0, 40, 'fa-paper') + size(0.5, glasses(0, 0))), p('M236 122v36'), r(296, 54, 88, 104, 'fa-paper', 7), [0, 1, 2, 3].map((i) => r(308 + (i % 2) * 34, 66 + Math.floor(i / 2) * 34, 28, 28, `${['fa-blue', 'fa-green', 'fa-soft', 'pa-mid'][i]} an-pop an-${i + 2}`, 5)).join(''), p('M308 144h40', 'fa-rule'), browser(400, 66, 100, 76, put(50, 40, 0.42, glasses(0, 0)) + p('M26 62h48', 'fa-rule')), p('M450 142v16'), sparkle(200, 46, 3)),
  trainingVideos: scene(clinic(28), office(188, 46, r(10, 10, 124, 60, 'fa-soft', 5) + doctor(72, 27) + p('M12 82h120', 'fa-rule') + draw('M12 82h76', 1, 'fa-green-line')), at(332, 56, an('pop', o(0, 0, 20, 'fa-green fa-ring') + sign('play', 'fa-tick'), 2)), person(378, 124), person(424, 124, 'fa-green', 2), person(470, 124, 'fa-blue', 3), bubble(394, 60, 70, 34, [14, 24, 34, 44, 54].map((x, i) => p(`M${x} ${17 - [4, 8, 11, 6, 4][i]}v${[8, 16, 22, 12, 8][i]}`, `fa-line an-bar an-${i + 1}`)).join(''))),
  hardwareCatalogue: scene(shop(24, 58, 142, 100), put(66, 112, 0.6, p('M0-8v44', 'fa-handle') + p('M-24-24h38c7 0 10 6 12 14h-50z', 'fa-blue')), browser(186, 36, 168, 108, [12, 64, 116].map((x, i) => r(x, 28, 40, 32, i === 1 ? 'fa-green an-pop an-2' : 'fa-soft') + r(x, 68, 40, 28, i === 2 ? 'fa-blue an-pop an-3' : 'fa-soft')).join('')), p('M270 144v14'), flow('M360 92h16'), sheet(386, 46, 62, 90, checks(9, 24, [18, 18, 18], 3, 22)), p('M417 136v22'), bubbleRight(440, 34, 62, 34, at(31, 17, size(0.8, sign('tick', 'pa-white'))), 'fa-green', 3)),
  goldLoanSite: scene(at(26, 62, p('M0 30 62 0l62 30z', 'fa-soft') + p('M0 30 62 0l62 30zM10 84h104M4 95h116M20 34v46M48 34v46M76 34v46M104 34v46') + coin(62, 18, 2)), office(178, 44, trend(14, 44, 'M0 0 26-14l20 8 30-22', 1) + p('M14 58h70', 'fa-rule') + r(98, 12, 34, 62) + p('M106 26h18M106 40h.1M115 40h.1M124 40h.1M106 52h.1M115 52h.1M124 52h.1M106 64h.1M115 64h.1M124 64h.1')), goldBar(340, 140), goldBar(364, 122, 2), goldBar(388, 140, 3), pin(470, 98), pin(438, 118, 'fa-blue', 3), p('M426 128h76', 'fa-rule')),
  homeDoctorApp: scene(house(30, 80, cross(44, 56)), flow('M128 142h52'), arrowRight(180, 142), put(228, 98, 1.4, doctor(0, 0)), phone(290, 38, checks(10, 34, [22, 22], 2, 22) + pulse(8, 82, 48, 3) + an('pop', r(10, 98, 44, 13, 'fa-green', 6), 4), 64, 120), bill(382, 56, 68, 96, lines(12, 20, [44, 30, 44], 14) + at(34, 74, sign('rupee', 'fa-green-line'))), at(478, 92, an('pop', o(0, 0, 19, 'fa-green fa-ring') + sign('tick', 'fa-tick'), 5))),
  patientApp: scene(put(58, 105, 1.55, person(0, 0, 'fa-green')), phone(112, 38, r(10, 28, 44, 46, 'fa-paper', 6) + r(10, 28, 44, 12, 'fa-blue', 5) + days(19, 46, 2, 1, [1]) + p('M20 65h24', 'fa-rule') + lines(12, 86, [38, 26], 12), 64, 120), flow('M184 100h30'), store(222, 86), flow('M294 100h28'), hospital(336, 66), at(254, 50, an('pop', o(0, 0, 18, 'fa-green fa-ring') + size(0.9, sign('lock', 'fa-tick')), 3)), tree(484)),
  printStorefront: scene(printer(26, 62, picture(8, 6, 32, 26) + p('M48 14h20')), browser(168, 34, 178, 110, Array.from({ length: 8 }, (_, i) => r(12 + (i % 4) * 40, 28 + Math.floor(i / 4) * 38, 32, 28, i === 2 ? 'fa-green an-pop an-2' : i === 5 ? 'fa-blue an-pop an-4' : 'fa-soft')).join('')), p('M257 144v14'), at(366, 66, r(0, 0, 66, 44, 'fa-paper', 6) + r(1.3, 9, 63.4, 9, 'fa-blue', 0) + p('M10 32h22')), at(400, 134, sign('down', 'fa-green-line an-nudge')), bubble(444, 44, 58, 40, at(29, 20, size(0.9, sign('person')))), picture(446, 106, 54, 38)),
  printBilling: scene(printer(24, 62, p('M12 14h50M12 26h30')), till(164, 70), bill(286, 48, 76, 102, lines(12, 20, [50, 34, 50, 28], 14) + p('M12 82h22') + p('M46 82h18', 'fa-green-line')), flow('M370 98h18'), arrowRight(388, 98), shelf(408, 60, 88, 2, rollOf(12, 9) + r(14, 44, 60, 7, 'fa-green an-pop an-2') + r(14, 53, 60, 7, 'fa-soft') + r(14, 61, 60, 6, 'fa-blue')), p('M408 134v24M496 134v24')),
  clinicBooking: scene(phone(40, 38, days(11, 30, 3, 3, [4]) + an('pop', r(10, 92, 44, 14, 'fa-green', 7), 3), 64, 120), bubble(118, 44, 76, 40, p('M14 14h46') + p('M14 27h28', 'fa-rule')), flow('M120 124h76'), arrowRight(196, 124), office(220, 44, r(10, 10, 124, 14, 'fa-soft', 4) + Array.from({ length: 12 }, (_, i) => r(12 + (i % 4) * 31, 32 + Math.floor(i / 4) * 18, 25, 12, i === 6 ? 'fa-green an-pop an-4' : i % 5 ? 'fa-soft' : 'fa-blue', 3)).join('')), clinic(382)),
  drivingSchool: scene(browser(26, 34, 158, 110, [28, 54, 80].map((y, i) => r(12, y, 134, 20, i === 1 ? 'fa-soft' : 'fa-box', 4) + p(`M22 ${y + 10}h44`) + (i === 1 ? an('pop', r(108, y + 4, 30, 12, 'fa-green', 6), 2) : r(108, y + 4, 30, 12, 'fa-soft', 6))).join('')), p('M105 144v14'), flow('M192 100h20'), an('drive', at(236, 106, p('M0 44V28a8 8 0 0 1 7-8l19-3L42 0h44l20 18 16 3a9 9 0 0 1 8 9v14z', 'fa-paper') + p('M34 18 46 5h16v13zM68 5h15l14 13H68z', 'fa-soft') + r(50, -12, 26, 11, 'fa-green', 3) + o(30, 44, 11, 'fa-stop') + o(100, 44, 11, 'fa-stop'))), p('M404 158V64') + an('swing', o(404, 62, 20, 'fa-green fa-ring') + at(404, 62, sign('up', 'fa-tick'))), p('m452 158 10-34h8l10 34z', 'fa-blue'), p('M456 144h20', 'pa-white'), tree(500)),
  clinicMessages: scene(clinic(30), bottle(170, 82), flow('M230 110h24'), office(258, 44, bubble(14, 12, 66, 28, p('M12 14h40')) + bubbleRight(58, 48, 72, 26, p('M12 13h40', 'pa-white'), 'fa-green', 2)), phone(424, 40, bubble(7, 24, 42, 26, p('M9 13h22')) + an('pop', r(9, 66, 40, 18, 'fa-green', 5), 3) + p('M16 75h20', 'pa-white') + at(28, 100, size(0.5, sign('call'))), 58, 118), sparkle(496, 60, 3)),
  hardwareQuotes: scene(shop(24, 58, 142, 100), at(60, 114, r(0, 0, 24, 18, 'fa-blue', 2) + p('M2 0a10 10 0 0 1 20 0')), phone(190, 38, bubble(8, 24, 46, 30, p('M9 10h28') + p('M9 20h16', 'fa-rule')) + an('pop', r(12, 70, 42, 30, 'fa-green', 6), 2) + p('M20 80h26M20 90h16', 'pa-white-thin'), 64, 120), flow('M262 98h26'), arrowRight(288, 98), sheet(310, 42, 88, 108, checks(12, 26, [18, 18, 18], 3, 24) + p('M58 26h16M58 50h16M58 74h16', 'fa-green-line') + p('M12 94h60', 'fa-rule')), at(422, 118, [0, 1, 2].map((i) => r(i * 10, 28 - i * 14, 60 - i * 4, 12, i === 1 ? 'fa-green an-pop' : 'fa-paper', 3)).join('')), at(456, 68, an('pop', o(0, 0, 19, 'fa-green fa-ring') + sign('rupee', 'fa-tick'), 4))),
  clinicNexus: scene(clinic(28), flow('M160 120h18'), office(186, 44, r(8, 9, 22, 74) + cross(19, 22, 0.55) + p('M14 42h10M14 54h10M14 66h10') + pulse(42, 28, 86) + bars(48, 78, [14, 26, 20, 34, 28], 10, 6)), [[372, 70, 'fa-blue'], [434, 70, 'fa-green'], [372, 122, 'fa-green'], [434, 122, 'fa-blue']].map(([x, y], i) => at(+x, +y, an('pop', r(-24, -22, 54, 44, 'fa-paper', 8) + at(3, 0, [size(0.38, tooth(-36, -36)), size(0.42, bottle(-24, -38)), size(0.38, flask(-30, -38)), size(0.38, house(-44, -40))][i]), i + 2))).join(''), tree(490)),
  directorsFigures: scene(clinic(26), monitor(178, 40, 176, 96, lines(14, 16, [40], 12) + bars(18, 76, [18, 32, 26, 44], 14, 8) + ring(132, 38, 18) + p('M112 74h42', 'fa-rule')), person(404, 124), person(454, 124, 'fa-green', 2), coin(404, 86, 3), bubble(434, 58, 60, 38, trend(12, 27, 'M0 0 10-8l8 4 16-13', 3))),
  pharmacyStock: scene(shelf(30, 48, 130, 3, [10, 38, 66, 94].map((x, i) => pack(x, 33, [24, 20, 26, 22][i], i === 2 ? 'fa-green an-pop' : 'fa-blue') + pack(x, 67, [22, 26, 20, 24][i], 'fa-soft') + pack(x, 101, [26, 22, 24, 20][i], i === 1 ? 'fa-green an-pop an-3' : 'fa-soft')).join('')), office(196, 44, p('M72 10v72', 'fa-dash') + bars(14, 62, [18, 28, 38], 11, 5) + r(86, 50, 11, 12) + r(103, 54, 11, 8) + r(120, 48, 11, 14) + at(38, 76, size(0.6, sign('up', 'fa-green-line'))) + at(108, 76, size(0.6, sign('clock')))), lens(368, 92), bottle(418, 82), capsule(486, 144, -10, 2)),
  clinicMarketing: scene(clinic(28), megaphone(178, 78), phone(284, 44, r(7, 18, 44, 40) + cross(29, 38, 0.9) + at(16, 76, size(0.7, sign('heart', 'fa-green'))) + p('M30 76h18') + p('M10 92h32', 'fa-rule'), 58, 114), mapSheet(362, 72, 100, 72), pin(412, 108), at(478, 62, an('pop', o(0, 0, 20, 'fa-green fa-ring') + sign('up', 'fa-tick'), 4))),
  clinicSocial: scene(clinic(28), phone(190, 40, r(7, 18, 46, 54, 'fa-blue', 5) + at(30, 45, an('pop', sign('play', 'pa-fill-white'))) + at(16, 88, size(0.7, sign('heart', 'fa-green'))) + p('M30 88h20'), 60, 118), bubble(266, 52, 64, 36, at(20, 18, size(0.7, sign('heart', 'fa-green'))) + p('M34 18h18')), person(302, 124), browser(352, 48, 104, 90, r(10, 28, 84, 28) + cross(52, 42, 0.8) + lines(10, 68, [60, 40], 11)), p('M404 138v20'), at(482, 78, an('bob', o(0, 0, 18, 'fa-green fa-ring') + sign('star', 'fa-tick'), 2)), tree(486)),
};
