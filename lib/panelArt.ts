// Large drawings for the navy panel beside a written answer (answerBlock in lib/blocks.ts).
// Colours (fa-*) and looping motion (an-*) are shared with the cards in lib/cardArt.ts; panel-only styles (ap-*)
// are in app/globals.css. Words are drawn from an attribute, so they stay out of site search and llms-full.txt,
// and they never sit on a part that moves. Figures are examples, not client data.
import { an, badge, badgeBlue, bill, draw, flow, o, p, r, sign, size, at } from './cardArt';

interface PanelArt {
  /** Said by screen readers in place of the drawing. */
  alt: string;
  height: number;
  svg: string;
  labels: Array<[x: number, y: number, text: string, style?: string, size?: number]>;
}

const card = (x: number, y: number, w: number, h: number) => r(x, y, w, h, 'ap-card', 16);
const step = (index: number) => Math.min(index + 1, 5);
const grow = (x: number, y: number, w: number, h: number, cls: string, i = 0) => an('grow', r(x, y, w, h, cls, h / 2), step(i));
const number = (x: number, y: number) => o(x, y, 17, 'fa-blue');
const tile = (x: number, y: number, w: number, h: number) => r(x, y, w, h, 'ap-row', 12);
const customer = (x: number, y: number) => at(x, y, o(0, 0, 14, 'fa-soft') + size(0.75, sign('person')));

const SALES = [52, 70, 46, 84, 64, 98, 116];
const PAID = [['Cash', 120, 'fa-blue'], ['Card', 110, 'ap-sky'], ['UPI', 200, 'fa-green'], ['Bank', 78, 'ap-navy']] as const;
const DUES = ['32 days', '18 days', '6 days'];

const CHECKS = ['Place', 'Size', 'Cost'];
const option = (x: number, scores: number[], good: boolean[], cls: string) => card(x, 0, 268, 214)
  + scores.map((score, i) => {
    const y = 82 + i * 48;
    return r(x + 88, y - 6, 116, 12, 'fa-soft', 6) + grow(x + 88, y - 6, score, 12, cls, i)
      + at(x + 234, y, an('pop', o(0, 0, 14, good[i] ? 'fa-green' : 'ap-mute') + size(0.7, sign(good[i] ? 'tick' : 'minus', 'fa-tick')), step(i + 1)));
  }).join('');

const OURS = ['Feasibility', 'Website', 'Software', 'App', 'Marketing'];
const THEIRS = ['Registration', 'Licences', 'Tax filing', 'Bank report'];
const duties = (x: number, items: string[], cls: string) => card(x, 0, 244, 326)
  + p(`M${x + 16} 0h212a16 16 0 0 1 16 16v38H${x}V16a16 16 0 0 1 16-16z`, cls)
  + items.map((_, i) => draw(`m${x + 22} ${88 + i * 50} 6 6 11-13`, step(i), 'fa-green-line')).join('');

const PANELS = {
  ownerReport: {
    alt: 'Example report for a shop owner: sales and profit for the day, a sales chart for the week, customers with money due and how payments came in',
    height: 370,
    svg: card(0, 0, 336, 250) + p('M20 228H316', 'fa-rule')
      + SALES.map((h, i) => `<rect class="${i === 6 ? 'fa-blue' : 'ap-sky'} an-bar an-${step(i)}" x="${24 + i * 42}" y="${227 - h}" width="17" height="${h}" rx="3"/><rect class="fa-green an-bar an-${step(i)}" x="${43 + i * 42}" y="${227 - Math.round(h * 0.42)}" width="13" height="${Math.round(h * 0.42)}" rx="3"/>`).join('')
      + card(352, 0, 208, 250)
      + DUES.map((_, i) => tile(364, 58 + i * 60, 184, 52) + `<rect class="ap-hi ap-hi-${i + 1}" x="364" y="${58 + i * 60}" width="184" height="52" rx="12"/>` + customer(389, 84 + i * 60) + r(414, 70 + i * 60, [96, 74, 86][i], 8, 'fa-soft', 4)).join('')
      + card(0, 266, 560, 104)
      + PAID.map(([, w, cls], i) => grow(20 + PAID.slice(0, i).reduce((sum, part) => sum + part[1] + 4, 0), 306, w, 14, cls, i) + o(27 + i * 132, 345, 6, cls)).join(''),
    labels: [
      [20, 28, 'Sales today'], [20, 62, '₹48,250', 'b', 34], [316, 28, 'Profit', 'r'], [316, 60, '₹11,640', 'r g', 25],
      [368, 32, 'Who owes you'], ...DUES.map((days, i): [number, number, string] => [414, 95 + i * 60, days]),
      [20, 288, 'Money received'], ...PAID.map(([name], i): [number, number, string] => [40 + i * 132, 345, name]),
    ],
  },
  appOrWebsite: {
    alt: 'A website for customers who visit once or twice, an installable web app in the middle, and an app for customers who come back every week',
    height: 346,
    svg: flow('M316 135H404') + card(0, 14, 316, 242)
      + p('M16 14h284a16 16 0 0 1 16 16v18H0V30a16 16 0 0 1 16-16z', 'fa-soft') + p('M20 31h.1M34 31h.1M48 31h.1')
      + r(20, 66, 276, 78, 'ap-row', 10) + draw('M38 90h96') + draw('M38 106h64', 2, 'fa-rule') + r(38, 118, 58, 15, 'fa-green', 7)
      + at(236, 105, an('bob', p('M-34 28-8-10 8 10l10-12 20 30z', 'fa-blue') + o(20, -18, 8, 'fa-green')))
      + [20, 116, 212].map((x, i) => r(x, 158, 84, 80, 'ap-row', 10) + r(x + 12, 170, 60, 26, 'fa-soft', 5) + draw(`M${x + 12} 211h48`, i + 2) + p(`M${x + 12} 224h30`, 'fa-rule')).join('')
      + at(360, 135, an('pop', r(-27, -27, 54, 54, 'fa-green fa-ring', 15) + p('M0-12V6M-8-1l8 8 8-8M-12 14h24', 'fa-tick'), 2))
      + r(404, 0, 156, 278, 'ap-card', 26) + p('M468 14h28')
      + r(418, 30, 128, 92, 'fa-soft', 12) + draw('M428 104c18-30 40 0 54-26s30-20 52-30', 2, 'ap-white')
      + at(488, 74, an('hop', p('M0 18S-15 4-15-7a15 15 0 0 1 30 0C15 4 0 18 0 18z', 'fa-green fa-ring') + o(0, -7, 4.5, 'ap-card')))
      + at(418, 134, an('bob', r(0, 0, 128, 48, 'fa-blue', 12) + at(22, 24, size(0.9, sign('bell', 'ap-white'))) + p('M44 18h66M44 31h42', 'ap-white'), 2))
      + [0, 1, 2, 3, 4, 5].map((i) => r(418 + (i % 3) * 46, 194 + Math.floor(i / 3) * 40, 36, 30, i === 4 ? 'fa-green' : 'ap-row', 9)).join(''),
    labels: [[158, 286, 'Website', 'c w', 20], [158, 314, 'A few visits', 'c s'], [360, 184, 'Web app', 'c w xs'], [476, 302, 'App', 'c w', 20], [476, 330, 'Every week', 'c s']],
  },
  openingDay: {
    alt: 'Billing, a stock list and customer details, the three things a new shop needs on opening day',
    height: 548,
    svg: flow('M88 176v30a22 22 0 0 0 22 22h148a22 22 0 0 1 22 22v26') + flow('M472 176v30a22 22 0 0 1-22 22H302a22 22 0 0 0-22 22') + flow('M280 176v74')
      + card(0, 0, 176, 178) + card(192, 0, 176, 178) + card(384, 0, 176, 178)
      + bill(54, 22, 68, 94, draw('M13 18h30') + draw('M13 32h42', 2, 'fa-rule') + draw('M13 46h42', 3, 'fa-rule') + r(13, 62, 42, 16, 'fa-soft', 4)) + badge(124, 98, 'rupee', 2)
      + p('M216 74h128M216 124h128')
      + [[226, 44, 'fa-blue'], [262, 44, 'fa-soft'], [298, 44, 'fa-green'], [226, 94, 'fa-green'], [262, 94, 'fa-blue'], [298, 94, 'fa-soft']].map(([x, y, cls], i) => an('stack', r(Number(x), Number(y), 30, 28, String(cls), 5) + p(`M${Number(x) + 15} ${y}v9`, 'ap-white'), step(i))).join('')
      + r(408, 26, 128, 94, 'fa-paper', 10) + o(442, 60, 20) + at(442, 60, sign('person')) + draw('M474 50h44') + draw('M474 66h30', 2, 'fa-rule') + draw('M424 100h92', 3, 'fa-rule')
      + p('M92 530h376', 'ap-ground')
      + r(130, 330, 300, 200, 'ap-row', 6) + r(154, 396, 142, 94, 'ap-sky', 8) + p('M225 396v94M154 443h142', 'ap-white')
      + at(190, 474, an('bob', p('M-14 16v-10a14 14 0 0 1 28 0v10z', 'fa-green') + o(0, -16, 9, 'ap-card'))) + r(330, 396, 76, 134, 'fa-blue', 6) + r(342, 408, 52, 62, 'ap-sky', 4) + o(394, 486, 4, 'fa-green')
      + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => p(`M${116 + i * 41} 326h41v26a20.5 20.5 0 0 1-41 0z`, i % 2 ? 'ap-card' : 'fa-green')).join('')
      + r(108, 276, 344, 52, 'fa-blue fa-ring', 12)
      + at(80, 320, an('blink', p('M0-13C2-3 3-2 13 0 3 2 2 3 0 13-2 3-3 2-13 0-3-2-2-3 0-13z', 'fa-green'))) + at(486, 366, an('blink', p('M0-13C2-3 3-2 13 0 3 2 2 3 0 13-2 3-3 2-13 0-3-2-2-3 0-13z', 'fa-green'), 3)),
    labels: [[88, 153, 'Billing', 'c'], [280, 153, 'Stock list', 'c'], [472, 153, 'Customers', 'c'], [280, 302, 'Opening day', 'c w', 23]],
  },
  compareOptions: {
    alt: 'Two options checked against the same questions of place, size and cost before any money is paid',
    height: 318,
    svg: option(0, [104, 88, 96], [true, true, true], 'fa-green') + option(292, [92, 46, 34], [true, false, false], 'fa-blue')
      + card(0, 230, 560, 88) + badgeBlue(44, 274, 'eye') + flow('M204 274H336') + p('m332 266 8 8-8 8', 'fa-green-line an-nudge') + badge(384, 274, 'rupee'),
    labels: [[20, 34, 'Option A', 'b', 20], [312, 34, 'Option B', 'b', 20], ...[0, 292].flatMap((x) => CHECKS.map((name, i): [number, number, string] => [x + 20, 82 + i * 48, name])), [72, 274, 'Study first'], [416, 274, 'Then pay']],
  },
  firstSteps: {
    alt: 'Three steps in order: check the idea, register the business, then plan the website, software and marketing together',
    height: 372,
    svg: flow('M268 72H292') + flow('M426 144V176')
      + card(0, 0, 268, 144) + number(36, 36) + [0, 1, 2].map((i) => draw(`m28 ${80 + i * 22} 4 4 8-9`, i + 1, 'fa-green-line') + p(`M54 ${80 + i * 22}h${[84, 62, 74][i]}`, 'fa-rule')).join('')
      + at(212, 96, an('scan', p('m16 16 14 14', 'fa-handle') + o(0, 0, 21, 'fa-glass')))
      + card(292, 0, 268, 144) + number(328, 36) + r(320, 66, 136, 62, 'ap-row', 8) + draw('M334 84h70') + draw('M334 98h96', 2, 'fa-rule') + draw('M334 112h54', 3, 'fa-rule') + badge(500, 96, 'tick', 3)
      + card(0, 176, 560, 196) + number(36, 212)
      + [18, 198, 378].map((x) => tile(x, 246, 164, 110)).join('')
      + r(64, 260, 72, 50, 'fa-paper', 7) + p('M64 274h72M74 267h.1M82 267h.1') + r(74, 283, 24, 16, 'fa-green an-pop', 3) + draw('M106 285h20', 2) + p('M106 297h14', 'fa-rule')
      + r(244, 260, 72, 50, 'fa-paper', 7) + [16, 26, 34].map((h, i) => `<rect class="${i === 2 ? 'fa-green' : 'fa-blue'} an-bar an-${i + 1}" x="${257 + i * 17}" y="${303 - h}" width="11" height="${h}" rx="2"/>`).join('')
      + p('M430 278h14l26-14v44l-26-14h-14z', 'fa-blue') + p('m440 296 4 14h8l-3-13') + draw('M480 274c6 7 6 17 0 24', 1, 'fa-green-line') + draw('M491 266c10 12 10 28 0 40', 2, 'fa-green-line'),
    labels: [[36, 36, '1', 'c w'], [328, 36, '2', 'c w'], [36, 212, '3', 'c w'], [64, 36, 'Check the idea'], [356, 36, 'Register'], [64, 212, 'Plan these together'], [100, 334, 'Website', 'c'], [280, 334, 'Software', 'c'], [460, 334, 'Marketing', 'c']],
  },
  whoDoesWhat: {
    alt: 'Docking Station covers the feasibility report, website, software, app and marketing. Your CA covers registration, licences, tax filing and the bank report',
    height: 326,
    svg: duties(0, OURS, 'fa-blue') + duties(316, THEIRS, 'fa-green')
      + flow('M244 238H316') + at(260, 136, an('waveX', r(0, 0, 40, 54, 'fa-paper', 6) + p('M10 14h20M10 25h20', 'fa-rule') + p('m11 39 5 5 10-11', 'fa-green-line'))),
    labels: [[122, 28, 'Docking Station', 'c w'], [438, 28, 'Your CA', 'c'], ...OURS.map((name, i): [number, number, string] => [54, 88 + i * 50, name]), ...THEIRS.map((name, i): [number, number, string] => [370, 88 + i * 50, name])],
  },
} satisfies Record<string, PanelArt>;

export type PanelName = keyof typeof PANELS;

/** Navy panel with one drawing, 560 units wide. */
export function artPanel(name: PanelName) {
  const { alt, height, svg, labels }: PanelArt = PANELS[name];
  const words = labels.map(([x, y, text, style = '', fontSize = 17]) =>
    `<span class="ap-word${style.split(' ').map((s) => s && ` ap-${s}`).join('')}" data-word="${text}" style="left:${((x / 560) * 100).toFixed(2)}%;top:${((y / height) * 100).toFixed(2)}%;--s:${fontSize}"></span>`).join('');
  return `<figure class="ap-panel"><div class="ap-canvas" role="img" aria-label="${alt}"><svg class="ss-feature-art ap-art" viewBox="0 0 560 ${height}" fill="none" aria-hidden="true">${svg}</svg>${words}</div></figure>`;
}
