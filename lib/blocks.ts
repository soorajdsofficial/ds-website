// Shared page blocks for data/pages.ts. Each one returns the same markup the current
// pages use, so new pages pick up the existing design. Text is plain text, not HTML.
import { BUILT_TO_ORDER } from './builtToOrder';
import { CARD_ART, PROJECT_CARD_ART } from './cardArt';
import { artPanel, type PanelName } from './panelArt';
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from './company';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const arrow =
  '<span class="sp-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>';

interface Heading {
  /** Unique id on the page, used to name the section. */
  id: string;
  title: string;
  /** End of the heading, shown in blue. */
  accent?: string;
  eyebrow?: string;
}

function head({ id, title, accent, eyebrow }: Heading) {
  return `<div class="sp-head">${eyebrow ? `<p class="sp-eyebrow">${escape(eyebrow)}</p>` : ''}<h2 id="${id}" class="sp-title">${escape(title)}${accent ? ` <span class="sp-c-blue">${escape(accent)}</span>` : ''}</h2></div>`;
}

/** Icon from the shared 6-column, 4-row sprite (0 to 23). */
function icon(index: number) {
  const x = (index % 6) * 20;
  const y = ((Math.floor(index / 6) * 100) / 3).toFixed(6);
  return `<span class="png-icon" data-icon="${index}" aria-hidden="true" style="background-position:${x}% ${y}%"></span>`;
}

/** Page header: photo, H1 and, where the page has them, a short intro and a button (or a ctaButtons row). */
export function heroBlock({ image, title, lead, button, actions = '' }: {
  image: { src: string; alt: string };
  title: string;
  lead?: string;
  button?: { label: string; href: string };
  actions?: string;
}) {
  // Place names such as Thiruvananthapuram need a smaller heading to fit a phone.
  const long = title.split(/\s+/).some((word) => word.length > 15) ? ' sp-hero-long' : '';
  return `<section class="sp-hero${long}" aria-labelledby="sp-hero-title"><img class="full-hero-image sp-hero-img" src="${image.src}" alt="${escape(image.alt)}" width="1920" height="640" fetchpriority="high" decoding="async"><div class="sp-hero-shade" aria-hidden="true"></div><div class="sp-wrap sp-hero-inner"><h1 id="sp-hero-title" class="sp-hero-title" tabindex="-1">${escape(title)}</h1>${lead ? `<p class="sp-hero-lead">${escape(lead)}</p>` : ''}${button ? `<a class="sp-cta-btn" href="${button.href}">${escape(button.label)}</a>` : ''}${actions}</div></section>`;
}

/** Numbered picture cards on the Services hub. */
export function serviceCards(items: Array<{
  path: string;
  title: string;
  text: string;
  image: { src: string; alt: string; width: number; height: number };
}>) {
  return items.map(({ path, title, text, image }, index) =>
    `<article class="sp-card"><div class="sp-card-media sp-tint-${(index % 5) + 1}"><img src="${image.src}" alt="${escape(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async"></div><div class="sp-card-body"><span class="sp-num">${String(index + 1).padStart(2, '0')}</span><h3>${escape(title)}</h3><p>${escape(text)}</p><a class="sp-explore" href="/${path}" aria-label="Explore ${escape(title)}">Explore${arrow}</a></div></article>`).join('');
}

/** Drawings for feature cards, used in place of a sprite icon. Colours and hover motion (fa-*) and looping motion (an-*) are in globals.css. */
const FEATURE_ART = {
  ...CARD_ART,
  report: '<rect class="fa-paper" x="62" y="8" width="84" height="104" rx="8"/><path class="fa-line" d="M76 25h34M76 35h22"/><path class="fa-rule" d="M76 96h56"/><rect class="fa-soft an-bar" x="79" y="74" width="11" height="22" rx="2"/><rect class="fa-soft an-bar an-2" x="97" y="62" width="11" height="34" rx="2"/><rect class="fa-green an-bar an-3" x="115" y="50" width="11" height="46" rx="2"/><g class="fa-move fa-slide"><g class="an-scan"><path class="fa-handle" d="m173 93 16 16"/><circle class="fa-glass" cx="156" cy="76" r="23"/><path class="fa-green-line an-draw an-4" pathLength="1" d="m146 77 7 7 13-15"/></g></g>',
  layout: '<rect class="fa-paper" x="42" y="10" width="156" height="100" rx="8"/><path class="fa-soft" d="M50 10h54v44H42V18a8 8 0 0 1 8-8zM138 66h60v36a8 8 0 0 1-8 8h-52z"/><path class="fa-line" d="M104 10v44H84M62 54H42M138 110V88M138 72v-6h60M138 10v26"/><rect class="fa-blue" x="56" y="23" width="22" height="10" rx="3"/><rect class="fa-blue" x="164" y="86" width="22" height="10" rx="3"/><path class="fa-flow an-flow" d="M73 48v18a14 14 0 0 0 14 14h62"/><path class="fa-green-line an-nudge" d="m146 73 7 7-7 7"/><g class="fa-move fa-slide"><circle class="fa-green an-pop" cx="168" cy="38" r="8"/></g>',
  approvals: '<rect class="fa-soft" x="80" y="16" width="88" height="98" rx="8"/><rect class="fa-paper" x="70" y="10" width="88" height="100" rx="8"/><rect class="fa-blue" x="96" y="4" width="36" height="13" rx="5"/><path class="fa-green-line an-draw" pathLength="1" d="m82 35 5 5 9-10"/><path class="fa-green-line an-draw an-2" pathLength="1" d="m82 58 5 5 9-10"/><path class="fa-line" d="M106 36h36M106 59h28"/><rect class="fa-box" x="82" y="75" width="14" height="14" rx="3"/><path class="fa-rule" d="M106 82h18"/><g class="fa-move fa-lift"><g class="an-pop an-4"><path class="fa-blue" d="m147 98-6 20 15-6 15 6-6-20z"/><circle class="fa-green fa-ring" cx="156" cy="86" r="19"/><path class="fa-tick" d="m147 87 6 6 12-13"/></g></g>',
  systems: '<path class="fa-line" d="M100 88v16M82 106h36"/><rect class="fa-paper" x="46" y="14" width="108" height="74" rx="8"/><path class="fa-soft" d="M54 14h92a8 8 0 0 1 8 8v8H46v-8a8 8 0 0 1 8-8z"/><path class="fa-line" d="M46 30h108"/><rect class="fa-soft" x="58" y="41" width="26" height="35" rx="4"/><path class="fa-line an-draw" pathLength="1" d="M96 46h38"/><path class="fa-line an-draw an-2" pathLength="1" d="M96 58h26"/><path class="fa-rule an-draw an-3" pathLength="1" d="M96 70h32"/><g class="fa-move fa-lift"><rect class="fa-paper" x="150" y="46" width="42" height="66" rx="8"/><rect class="fa-green an-pop an-4" x="159" y="57" width="24" height="16" rx="4"/><path class="fa-line" d="M160 84h.1M171 84h.1M182 84h.1M160 95h.1M171 95h.1M182 95h.1"/></g>',
  review: '<rect class="fa-paper" x="44" y="12" width="136" height="94" rx="8"/><path class="fa-soft" d="M52 12h120a8 8 0 0 1 8 8v10H44V20a8 8 0 0 1 8-8z"/><path class="fa-line" d="M44 30h136M55 21h.1M64 21h.1M73 21h.1"/><path class="fa-line" d="m70 47-10 10 10 10M92 47l10 10-10 10M85 43l-8 28"/><path class="fa-rule" d="M60 84h42M60 94h26"/><g class="fa-move fa-slide"><rect class="fa-paper" x="122" y="46" width="76" height="66" rx="8"/><circle class="fa-green an-pop" cx="137" cy="62" r="5"/><circle class="fa-green an-pop an-2" cx="137" cy="79" r="5"/><circle class="fa-soft" cx="137" cy="96" r="5"/><circle class="fa-green an-fix" cx="137" cy="96" r="5"/><path class="fa-line an-draw" pathLength="1" d="M150 62h34"/><path class="fa-line an-draw an-2" pathLength="1" d="M150 79h26"/><path class="fa-rule an-draw an-3" pathLength="1" d="M150 96h30"/></g>',
  roadmap: '<path class="fa-road" d="M36 98h46a18 18 0 0 0 18-18v-4a18 18 0 0 1 18-18h22a18 18 0 0 0 18-18v0a14 14 0 0 1 14-14h30"/><path class="fa-dash" d="M36 98h46a18 18 0 0 0 18-18v-4a18 18 0 0 1 18-18h22a18 18 0 0 0 18-18v0a14 14 0 0 1 14-14h30"/><path class="fa-trace an-trace" pathLength="1" d="M36 98h46a18 18 0 0 0 18-18v-4a18 18 0 0 1 18-18h22a18 18 0 0 0 18-18v0a14 14 0 0 1 14-14h14"/><circle class="fa-stop an-pop" cx="58" cy="98" r="9"/><circle class="fa-stop an-pop an-3" cx="129" cy="58" r="9"/><g class="fa-move fa-lift"><path class="fa-line" d="M186 26V-2"/><path class="fa-green an-wave" d="M186-3h26l-7 8 7 8h-26z"/></g><circle class="fa-stop an-pop an-5" cx="186" cy="26" r="9"/><path class="fa-line" d="M48 76h20M119 36h20"/><path class="fa-rule" d="M48 66h14M119 26h14M176 48h20M176 58h12"/>',
};

type FeatureArt = keyof typeof FEATURE_ART;

/** Top of a feature or product card: the drawing when it has one, otherwise the sprite icon. */
export function cardMedia(art: FeatureArt | undefined, iconIndex: number, tint: number) {
  return `<div class="ss-feature-media sp-tint-${tint}">${art ? `<svg class="ss-feature-art" viewBox="0 -6 240 132" fill="none" aria-hidden="true">${FEATURE_ART[art]}</svg>` : `<span class="ss-feature-icon">${icon(iconIndex)}</span>`}</div>`;
}

export interface Feature {
  title: string;
  text: string;
  icon: number;
  /** Optional drawing shown instead of the icon. */
  art?: FeatureArt;
  /** Optional link; name is the accessible name when the label alone is not clear. */
  link?: { href: string; label: string; name?: string };
}

/** Grid of icon tiles: service capabilities, product features, sectors. */
export function featureGrid({ items, grey, ...heading }: Heading & { items: Feature[]; grey?: boolean }) {
  const tiles = items.map((item, index) =>
    `<article class="ss-feature">${cardMedia(item.art, item.icon, (index % 5) + 1)}<div class="ss-feature-body"><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p>${item.link ? `<a class="sp-explore" href="${item.link.href}"${item.link.name ? ` aria-label="${escape(item.link.name)}"` : ''}><span>${escape(item.link.label)}</span>${arrow}</a>` : ''}</div></article>`);
  return `<section class="sp-what ss-features${grey ? ' ss-grey' : ''}" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<div class="ss-feature-grid${items.length === 4 ? ' ss-feature-grid-4' : ''}">${tiles.join('')}</div></div></section>`;
}

export interface Step {
  title: string;
  text?: string;
  art: FeatureArt;
  /** Small line above the title, such as "Step 1". */
  label?: string;
}

/** steps: done in order, joined by a line. numbers and ticks: a plain list, with no line. */
type StepKind = 'steps' | 'numbers' | 'ticks';

/** Step cards with a drawing. The numbers, the line and the motion (st-*) are in globals.css. */
export function stepCards(steps: Step[], kind: StepKind = 'steps') {
  const items = steps.map(({ title, text, art, label }) =>
    `<li class="sp-step"><span class="st-rail" aria-hidden="true"></span><div class="st-card">${cardMedia(art, 0, 1)}<div class="st-copy">${label ? `<span class="sp-step-n">${escape(label)}</span>` : ''}<h3>${escape(title)}</h3>${text ? `<p>${escape(text)}</p>` : ''}</div></div></li>`);
  return `<ol class="sp-steps st-${kind}${steps.length === 4 ? ' st-4' : ''}">${items.join('')}</ol>`;
}

/** "How we start": the three steps for one service. */
export function howWeStart(steps: Step[], heading: Heading = { id: 'how-we-start', title: 'How we', accent: 'start.' }, kind?: StepKind) {
  return `<section class="sp-cta ss-clarity" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}${stepCards(steps, kind)}</div></section>`;
}

/** Case studies whose client has agreed to be named. Add an address here to switch on its links. */
const LINKED_CASE_STUDIES = new Set(['/work/doctorverse', '/work/klp-residency', '/work/medayil']);

/** Wide drawings for project cards. They share the feature card colours and motion (fa-*).
 * pa-* colours and the pl-* story loop (one 9 second timeline per drawing) are in globals.css.
 * Letters are drawn as lines, not text, so they stay out of site search and llms-full.txt. */
const PROJECT_ART = {
  ...PROJECT_CARD_ART,
  vehicleCentre: '<path class="fa-line" d="M10 158h500"/><rect class="fa-paper" x="26" y="58" width="188" height="100" rx="4"/><rect class="fa-soft" x="38" y="80" width="78" height="78" rx="4"/><rect class="fa-soft" x="126" y="80" width="78" height="78" rx="4"/><rect class="fa-blue" x="16" y="42" width="208" height="22" rx="7"/><rect class="fa-green" x="30" y="50" width="46" height="6" rx="3"/><path class="fa-line" d="M52 80v7h50v-7"/><path class="fa-flow pl-water" d="M58 93v17M68 93v14M77 93v13M87 93v14M96 93v17"/><path class="fa-paper" d="m57 126 5-13a5 5 0 0 1 5-3h20a5 5 0 0 1 5 3l5 13a5 5 0 0 1 3 5v17H54v-17a5 5 0 0 1 3-5z"/><path class="fa-line" d="M57 126h40M58 148v7M96 148v7M71 139h12"/><circle class="fa-green" cx="62" cy="136" r="3.5"/><circle class="fa-green" cx="92" cy="136" r="3.5"/><path class="fa-line" d="M165 134v24"/><g class="fa-move fa-lift"><rect class="fa-blue" x="146" y="94" width="38" height="42" rx="9"/><path class="pa-white" d="M159 126v-22h8a7 7 0 0 1 0 14h-8"/></g><path class="fa-line" d="M244 158V66"/><rect class="fa-paper" x="235" y="118" width="18" height="40" rx="4"/><path class="pa-arm pl-gate" d="M244 126h66"/><path class="fa-glass" d="M236 52h26a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5h-26z"/><g class="pl-beam"><path class="fa-flow pl-water" d="M274 68l58 60"/></g><g class="fa-move pa-roll"><g class="pl-car"><path class="fa-paper" d="M322 148v-14a9 9 0 0 1 8-9l17-3 14-17a9 9 0 0 1 7-3h29a10 10 0 0 1 8 4l12 16 7 3a8 8 0 0 1 5 7v16z"/><path class="fa-soft" d="m355 122 11-12h13v12zM386 122v-12h11l9 12z"/><path class="fa-line" d="M383 127v14M389 131h7"/><g class="pl-wheel"><circle class="fa-stop" cx="347" cy="148" r="10"/><path class="pa-spoke" d="M347 143v10M342 148h10"/></g><g class="pl-wheel"><circle class="fa-stop" cx="405" cy="148" r="10"/><path class="pa-spoke" d="M405 143v10M400 148h10"/></g><path class="fa-green-line" d="M324 134h6"/></g></g><g class="fa-move fa-lift"><g class="pl-plate"><rect class="fa-paper" x="306" y="36" width="104" height="36" rx="8"/><path class="pa-ink" d="M325 47v14M334 47l-8 7 8 7M341 47v14h8M361 50l4-3v14M381 47c-6 2-8 6-8 10a4.5 4.5 0 1 0 4.5-4.5"/><g class="pl-ok"><circle class="fa-green fa-ring" cx="408" cy="38" r="13"/><path class="fa-tick" d="m402 38 4 4 8-8"/></g></g></g><path class="fa-line" d="M474 158V88M460 136h28"/><g class="pl-sway"><path class="fa-green" d="M440 96a34 30 0 0 1 68 0z"/><path class="fa-paper" d="M463 96c0-12 4-22 11-30 7 8 11 18 11 30z"/></g><path class="fa-line" d="M452 158v-12h-8v-10M496 158v-12h8v-10"/>',
  softwareReview: '<path class="fa-soft" d="M20 158V92h26v66zM52 158V60l14-12 14 12v98zM86 158V80h30v78zM404 158V74h28v84zM438 158V64h6V46h5V22h3v24h5v18h6v94zM470 158v-58h30v58z"/><path class="fa-line" d="M10 158h500"/><path class="fa-line" d="M206 136v20M178 158h56"/><rect class="fa-paper" x="104" y="26" width="204" height="112" rx="9"/><path class="fa-soft" d="M113 26h186a9 9 0 0 1 9 9v11H104V35a9 9 0 0 1 9-9z"/><path class="fa-line" d="M104 46h204M116 36h.1M126 36h.1M136 36h.1"/><rect class="fa-blue" x="118" y="58" width="74" height="34" rx="5"/><path class="pa-white" d="m144 68-7 7 7 7M166 68l7 7-7 7M158 65l-6 20"/><path class="fa-line" d="M204 62h88"/><path class="fa-rule" d="M204 75h64M204 88h76"/><rect class="fa-soft" x="118" y="102" width="34" height="24" rx="5"/><rect class="fa-soft" x="160" y="102" width="34" height="24" rx="5"/><rect class="fa-soft" x="202" y="102" width="34" height="24" rx="5"/><path class="fa-line pl-bar" d="M128 119v-7"/><path class="fa-line pl-bar pl-2" d="M135 119v-11"/><path class="fa-line pl-bar pl-3" d="M142 119v-9"/><path class="fa-line pl-turn" d="M168 114h18M177 105v18"/><path class="fa-green-line" d="m212 114 5 5 9-10"/><g class="pl-scan"><rect class="pa-glow" x="82" y="48" width="24" height="88"/><path class="fa-green-line" d="M106 49v86"/></g><g class="fa-move fa-slide"><g class="pl-list"><rect class="fa-paper" x="258" y="60" width="146" height="98" rx="9"/><g class="pl-row"><circle class="fa-green" cx="279" cy="82" r="9"/><path class="pa-num" d="m277 79 2.5-2v10"/><path class="pa-bar pa-bar-g" d="M299 82h64"/><rect class="fa-box" x="377" y="75" width="14" height="14" rx="3"/></g><path class="fa-green-line pl-tick" pathLength="1" d="m379 81 5 5 9-11"/><g class="pl-row pl-2"><circle class="fa-blue" cx="279" cy="109" r="9"/><path class="pa-num" d="M276 106a3 3 0 0 1 6 0c0 2-6 5-6 7h6"/><path class="pa-bar pa-bar-b" d="M299 109h46"/><rect class="fa-box" x="377" y="102" width="14" height="14" rx="3"/></g><path class="fa-green-line pl-tick pl-2" pathLength="1" d="m379 108 5 5 9-11"/><g class="pl-row pl-3"><circle class="pa-mid" cx="279" cy="136" r="9"/><path class="pa-num" d="M276 131h6l-3.5 4a3 3 0 1 1-2.5 5"/><path class="pa-bar" d="M299 136h28"/><rect class="fa-box" x="377" y="129" width="14" height="14" rx="3"/></g><path class="fa-green-line pl-tick pl-3" pathLength="1" d="m379 135 5 5 9-11"/></g></g><g class="pl-done"><circle class="fa-green fa-ring" cx="104" cy="28" r="14"/><path class="fa-tick" d="m97 28 5 5 9-10"/></g>',
};

export interface Project {
  /** Sector and place, never the client name. */
  title: string;
  text: string;
  /** Case study address. The link shows only for addresses in LINKED_CASE_STUDIES. */
  href?: string;
  /** Icon number, shown in a tinted panel above the text. */
  icon?: number;
  /** Optional drawing shown instead of the icon. */
  art?: keyof typeof PROJECT_ART;
  photo?: { src: string; alt: string; width: number; height: number };
}

/** "Projects like this": described by sector and place, linking to the case study when there is one. */
export function projectsLikeThis(projects: Project[], heading: Heading = { id: 'projects-like-this', title: 'Projects', accent: 'like this.' }) {
  const cards = projects.map(({ title, text, href, icon: iconIndex, art, photo }, index) => {
    const figure = photo
      ? `<figure class="ss-work-photo"><img src="${photo.src}" alt="${escape(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></figure>`
      : art ? `<div class="ss-feature-media"><svg class="ss-feature-art" viewBox="0 0 520 176" fill="none" aria-hidden="true">${PROJECT_ART[art]}</svg></div>`
      : iconIndex === undefined ? ''
        : `<div class="ss-feature-media sp-tint-${(index % 5) + 1}"><span class="ss-feature-icon">${icon(iconIndex)}</span></div>`;
    const link = href && LINKED_CASE_STUDIES.has(href)
      ? `<a class="sp-explore ss-work-link" href="${href}" aria-label="Read the case study: ${escape(title)}">Read the case study${arrow}</a>` : '';
    return `<article class="ss-work-card${art && !photo ? ' ss-work-drawn' : ''}">${figure}<div class="ss-work-body"><h3>${escape(title)}</h3><p class="ss-work-text">${escape(text)}</p>${link}</div></article>`;
  });
  return `<section class="sp-approach ss-work" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<div class="ss-work-grid ss-work-grid-${cards.length}">${cards.join('')}</div></div></section>`;
}

/** "Prefer to talk?" card. Each FAQ column has one, and only the shorter column has room to show it (desktop only). */
const faqCall = `<div class="fq-call"><div class="fq-call-in"><div class="fq-call-copy"><p class="fq-call-title">Prefer to talk?</p><p class="fq-call-hours">Monday to Friday, 9:30 AM to 6:30 PM</p></div><a class="fq-call-link" href="${PHONE_HREF}"><span class="fq-call-num">${PHONE_DISPLAY}</span><span class="fq-call-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg></span></a><img class="fq-call-art" src="/images/service-icon-engagement.webp" alt="" loading="lazy" decoding="async"></div></div>`;

/** Page body without the repeated call card, for site search and llms-full.txt. */
export const withoutCallCard = (body: string) => body.replaceAll(faqCall, '');

/** Page FAQ. The page template turns it into FAQPage structured data, and llms-full.txt includes it.
 * Rules: buyer's words, first sentence answers on its own, 40 to 60 words, the company name in
 * two answers at most ("we" after that), and no question on more than one page. */
export function faqBlock(items: Array<{ question: string; answer: string }>) {
  const entries = items.map(({ question, answer }, index) =>
    `<details class="fq-item" name="docking-faq"${index === 0 ? ' open' : ''}><summary>${escape(question)}<span class="ds-faq-x" aria-hidden="true"></span></summary><p>${escape(answer)}</p></details>`);
  const half = Math.ceil(entries.length / 2);
  const columns = [entries.slice(0, half), entries.slice(half)].filter((column) => column.length)
    .map((column) => `<div class="fq-col">${column.join('')}${faqCall}</div>`).join('');
  return `<section class="fq-block" id="faq" aria-labelledby="faq-title"><div class="fq-inner"><div class="fq-top"><div class="fq-head"><p class="fq-eyebrow">FAQ</p><h2 id="faq-title" class="fq-title">Questions we <span class="fq-accent">hear often.</span></h2></div><div class="fq-card"><p class="fq-card-title">Still have a question?</p><a class="fq-card-link" href="mailto:info@dockingstation.co.in"><span>info@dockingstation.co.in</span><span class="fq-card-arrow" aria-hidden="true"><svg viewBox="0 0 10 10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M1 9 9 1M2.5 1H9v6.5"/></svg></span></a></div></div><div class="fq-list">${columns}</div></div></section>`;
}

/** Call-to-action row. The WhatsApp button appears once the number is set in lib/company.ts. */
export function ctaButtons({ label, href, whatsapp = true }: { label: string; href: string; whatsapp?: boolean }) {
  const chat = whatsapp && WHATSAPP_HREF
    ? `<a class="ds-cta-chat" href="${WHATSAPP_HREF}" target="_blank" rel="noopener noreferrer">Talk to us on WhatsApp</a>` : '';
  return `<div class="ds-cta-row"><a class="sp-cta-btn" href="${href}">${escape(label)}</a>${chat}</div>`;
}

/** WhatsApp entry in the Contact page's details list. Empty until the number is set in lib/company.ts. */
export function whatsappContact() {
  if (!WHATSAPP_HREF) return '';
  return `<div class="contact-method"><span class="contact-method-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.1-5.4A8.5 8.5 0 1 1 21 11.5z"/></svg></span><span class="eyebrow">WhatsApp</span><p>Message us any time, day or night.</p><a href="${WHATSAPP_HREF}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></div>`;
}

/** Product introduction beside a panel with the product's name. */
export function productIntro({ lead, actions, name, icon: iconIndex, art, ...heading }: Heading & { lead: string; actions: string; name: string; icon: number; art?: FeatureArt }) {
  return `<section class="sp-what ss-split-sec" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack"><div class="ss-split"><div class="ss-split-copy">${head(heading).replace(/<\/div>$/, `<p class="ss-lead">${escape(lead)}</p></div>`)}${actions}</div><div class="ss-feature ss-product-panel">${cardMedia(art, iconIndex, 1)}<div class="ss-feature-body"><p class="ss-product-name">${escape(name)}</p></div></div></div></div></section>`;
}

type BandArt = keyof typeof PROJECT_ART | FeatureArt;

/** Framed card on a grey band: heading, text and one action beside an animated drawing. After the first line, each line of text has a tick. */
export function bandCard({ id, title, accent, text, action, art }: Heading & { text: string[]; action: string; art: BandArt }) {
  const [lead, ...points] = text;
  const drawing = art in PROJECT_ART
    ? `<svg class="ss-feature-art" viewBox="0 0 520 176" fill="none" aria-hidden="true">${PROJECT_ART[art as keyof typeof PROJECT_ART]}</svg>`
    : `<svg class="ss-feature-art bc-small" viewBox="0 -6 240 132" fill="none" aria-hidden="true">${FEATURE_ART[art as FeatureArt]}</svg>`;
  return `<section class="sp-cta ss-proof" aria-labelledby="${id}"><div class="sp-wrap"><div class="bc-card"><div class="sp-cta-copy"><h2 id="${id}" class="sp-title">${escape(title)} <span class="sp-c-leaf">${escape(accent ?? '')}</span></h2><p>${escape(lead)}</p>${points.map((line) => `<p class="bc-point">${escape(line)}</p>`).join('')}${action}</div><div class="ss-feature-media">${drawing}</div></div></div></section>`;
}

/** Where the product is in use, with the case study link once that client is in LINKED_CASE_STUDIES. */
export function proofBand({ href, art = 'clinicNexus', ...band }: Heading & { text: string[]; href: string; art?: BandArt }) {
  const action = LINKED_CASE_STUDIES.has(href)
    ? `<a class="ss-all" href="${href}">Read the case study${arrow}</a>` : '';
  return bandCard({ ...band, action, art });
}

/** Three short points on a white band: who a product is for, or what to bring to a demo. */
export function demoChecklist(heading: Heading, points: Step[], kind: StepKind = 'ticks') {
  return howWeStart(points, heading, kind).replace('ss-clarity"', 'ss-clarity ss-white"');
}

/** Finished products offer a demo; software built to order starts with a conversation. */
const productAction = (path: string) => (BUILT_TO_ORDER.includes(path) ? 'Talk to us' : 'Book a demo');

export interface ProductCard { path: string; title: string; kind?: string; text: string; icon: number; art?: FeatureArt }

/** Product cards on the Products hub, one group per call. */
export function productCards({ grey, ...heading }: Heading & { grey?: boolean }, products: ProductCard[]) {
  const cards = products.map(({ path, title, kind, text, icon: iconIndex, art }, index) =>
    `<article class="ss-feature ss-product">${cardMedia(art, iconIndex, (index % 5) + 1)}<div class="ss-feature-body"><h3 class="ss-product-title">${escape(title)}</h3>${kind ? `<p class="ss-product-line">${escape(kind)}</p>` : ''}<p class="ss-product-text">${escape(text)}</p><div class="ss-product-actions">${ctaButtons({ label: productAction(path), href: `/contact?interest=${path.split('/')[1]}#contact-form` })}<a class="sp-explore" href="/${path}" >Explore ${escape(title)}${arrow}</a></div></div></article>`);
  return `<section class="sp-what ss-products${grey ? ' ss-grey' : ''}" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<div class="ss-product-grid ss-product-grid-${cards.length}">${cards.join('')}</div></div></section>`;
}

/** Photo beside a short text and a link to the related case study. */
export function relevantExperience({ image, text, button, ...heading }: Omit<Heading, 'id'> & {
  image: { src: string; alt: string; width: number; height: number };
  text: string;
  button: { label: string; href: string };
}) {
  const copy = head({ id: 'relevant-experience', eyebrow: 'Relevant experience', ...heading })
    .replace(/<\/div>$/, `<p class="ss-lead">${escape(text)}</p></div>`);
  return `<section class="sp-what ss-split-sec" aria-labelledby="relevant-experience"><div class="sp-wrap sp-stack"><div class="ss-split"><figure class="ss-split-photo"><img src="${image.src}" alt="${escape(image.alt)}" loading="lazy" width="${image.width}" height="${image.height}" decoding="async"></figure><div class="ss-split-copy">${copy}<a class="sp-cta-btn" href="${button.href}">${escape(button.label)}</a></div></div></div></section>`;
}

const factIcons = [
  '<span class="ss-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.5-7-11a7 7 0 0 1 14 0c0 6.5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg></span>',
  '<span class="ss-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V8l8-5 8 5v13"/><path d="M9 21v-6h6v6"/><path d="M12 7v4M10 9h4"/></svg></span>',
  '<span class="ss-fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/></svg></span>',
];

interface Client {
  name: string;
  tag: string;
  text: string;
  delivered: string[];
  photo: { src: string; alt: string; width: number; height: number };
}

const chips = (items: string[]) => `<ul class="ss-chips">${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>`;

/** Case study: photo with the facts, then the need, the scope and the result. */
export function caseStudy({ name, tag, delivered, photo }: Client, { lead, steps }: { lead?: string; steps: Step[] }) {
  const facts = [['Sector', escape(tag)], ['Client', escape(name)], ['What We Delivered', chips(delivered)]]
    .map(([label, value], index) => `<div><dt>${factIcons[index]}${label}</dt><dd>${value}</dd></div>`).join('');
  return `<section class="sp-what ss-case"><div class="sp-wrap sp-stack"><div class="ss-case-card"><figure class="ss-case-photo"><img class="project-case-photo" src="${photo.src}" alt="${escape(photo.alt)}" loading="eager" width="${photo.width}" height="${photo.height}" decoding="async"></figure><dl class="ss-facts">${facts}</dl></div></div></section><section class="sp-cta ss-clarity" aria-labelledby="inside"><div class="sp-wrap sp-stack"><div class="sp-head"><h2 id="inside" class="sp-title">Inside <span class="sp-c-blue">the project.</span></h2>${lead ? `<p class="ss-lead">${escape(lead)}</p>` : ''}</div>${stepCards(steps)}</div></section>`;
}

/** Client cards on Our work, with a filter for each sector that has a card. */
export function workCards(clients: Array<Client & { path: string; filter: { value: string; label: string } }>) {
  const sectors = new Map(clients.map(({ filter }) => [filter.value, filter.label]));
  const filters = [['all', 'All work'], ...sectors].map(([value, label], index) =>
    `<button type="button" class="filter-btn" data-filter="${value}" aria-pressed="${index === 0}">${escape(label)}</button>`).join('');
  const cards = clients.map(({ path, name, tag, text, delivered, photo, filter }) =>
    `<article class="ss-work-card" data-sector="${filter.value}"><figure class="ss-work-photo"><img src="${photo.src}" alt="${escape(photo.alt)}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async"></figure><div class="ss-work-body"><p class="ss-work-tag">${escape(tag)}</p><h3>${escape(name)}</h3><p class="ss-work-text">${escape(text)}</p><div class="ss-delivered"><p class="ss-delivered-label">What We Delivered</p>${chips(delivered)}</div><a class="sp-explore ss-work-link" href="/${path}" aria-label="Read the case study: ${escape(name)}">Read the case study${arrow}</a></div></article>`).join('');
  return `<section class="sp-approach ss-work" aria-labelledby="clients"><div class="sp-wrap sp-stack"><div class="ss-head-row">${head({ id: 'clients', eyebrow: 'Our clients', title: 'Explore', accent: 'our work.' })}</div><div class="filter-row ss-filters" role="group" aria-label="Filter projects">${filters}</div><div class="ss-work-grid work-cards">${cards}</div></div></section>`;
}

/** Product tile drawings. ti-soft: pale blue fill, ti-line: blue outline, ti-accent: green detail; tm-*: the part that moves (colours and motion in globals.css). */
const TILE_ICONS = {
  flask: '<path class="ti-soft" d="M21 6v12L10.6 36.2A4 4 0 0 0 14 42h20a4 4 0 0 0 3.4-5.8L27 18V6z"/><path class="ti-accent" d="M14.1 30h19.8l3.5 6.2A4 4 0 0 1 34 42H14a4 4 0 0 1-3.4-5.8z"/><path class="ti-line" d="M18 6h12M21 6v12L10.6 36.2A4 4 0 0 0 14 42h20a4 4 0 0 0 3.4-5.8L27 18V6M14.1 30h19.8"/><circle class="ti-bubble tm-bubble" cx="19" cy="38" r="1.6"/><circle class="ti-bubble tm-bubble" cx="28.5" cy="38" r="1.9"/><circle class="ti-accent tm-fizz" cx="24" cy="27" r="1.9"/>',
  receipt: '<path class="ti-soft" d="M10 5h28v38l-4.67-3.5L28.67 43 24 39.5 19.33 43l-4.66-3.5L10 43z"/><path class="ti-line" d="M10 5h28v38l-4.67-3.5L28.67 43 24 39.5 19.33 43l-4.66-3.5L10 43z"/><path class="ti-line tm-draw" pathLength="1" d="M18.5 11.5h11M18.5 16.5h11M18.5 11.5h3a5 5 0 0 1 0 10h-3l7.5 6.5"/><path class="ti-accent-line tm-draw tm-total" pathLength="1" d="M17 33.5h14"/>',
  printer: '<path class="ti-line" d="M14 16V6h20v10"/><rect class="ti-soft" x="5" y="16" width="38" height="19" rx="4"/><path class="ti-line" d="M9 35a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4h30a4 4 0 0 1 4 4v11a4 4 0 0 1-4 4zM11.5 22h4M11.5 28h25"/><clipPath id="tile-print-slot"><path d="M10 28h28v18H10z"/></clipPath><g clip-path="url(#tile-print-slot)"><g class="tm-sheet"><path class="ti-paper" d="M14 28h20v14H14z"/><path class="ti-accent-line" d="M19 33h10M19 37.5h6"/></g></g>',
  loan: '<rect class="ti-soft" x="4" y="9" width="36" height="23" rx="4"/><path class="ti-line" d="M8 32a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4zM10.5 20.5h.02"/><circle class="ti-line" cx="21" cy="20.5" r="4.5"/><g class="tm-coin"><circle class="ti-accent ti-halo" cx="35" cy="33" r="11"/><path class="ti-coin" d="M31.5 28h7M31.5 31.3h7M31.5 28H33a3.3 3.3 0 0 1 0 6.6h-1.5l5 4.4"/></g>',
  chatShop: '<path class="ti-soft" d="M24 5a19 19 0 0 0-16.4 28.6L5 43l9.6-2.5A19 19 0 1 0 24 5z"/><path class="ti-line" d="M24 5a19 19 0 0 0-16.4 28.6L5 43l9.6-2.5A19 19 0 1 0 24 5z"/><g class="tm-hop"><path class="ti-accent" d="M16 20h16l1.5 13h-19z"/><path class="ti-line" d="M16 20h16l1.5 13h-19zM20 23v-4a4 4 0 0 1 8 0v4"/></g>',
  chatAuto: '<path class="ti-soft" d="M24 5a19 19 0 0 0-16.4 28.6L5 43l9.6-2.5A19 19 0 1 0 24 5z"/><path class="ti-line" d="M24 5a19 19 0 0 0-16.4 28.6L5 43l9.6-2.5A19 19 0 1 0 24 5z"/><g class="tm-hop"><path class="ti-accent" d="M26 13 16 26h7l-1 9 10-13h-7z"/><path class="ti-line" d="M26 13 16 26h7l-1 9 10-13h-7z"/></g>',
};

/** Smaller product tiles on the home page, under the large product cards. */
export function homeProductTiles(products: Array<{ path: string; title: string; text: string; icon: keyof typeof TILE_ICONS }>) {
  if (!products.length) return '';
  const tiles = products.map(({ path, title, text, icon: iconName }) =>
    `<li class="pr-tile"><div class="pr-tile-main"><span class="pr-tile-icon" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none">${TILE_ICONS[iconName]}</svg></span><div class="pr-tile-copy"><h4 class="pr-tile-name">${escape(title)}</h4><p class="pr-tile-text">${escape(text)}</p></div></div><div class="pr-actions"><a class="pr-btn" href="/contact?interest=${path.split('/')[1]}#contact-form" aria-label="${productAction(path)}: ${escape(title)}">${productAction(path)}</a><a class="pr-more" href="/${path}" aria-label="Explore more: ${escape(title)}"><span>Explore more</span><span class="pr-arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.65 12h18.7M16 6.65l5.35 5.35-5.35 5.35"/></svg></span></a></div></li>`).join('');
  return `<ul class="pr-tiles${products.length === 1 ? ' pr-tiles-1' : ''}">${tiles}</ul>`;
}

/** Icons for the short points in answerBlock, on a 24 grid. wm-g parts are green. */
const POINT_ICONS = {
  chart: '<path d="M4 20h16M7 20v-7M12 20V9"/><path class="wm-g" d="M17 20V4"/>',
  star: '<path d="M4 9h16v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 9l2-5h12l2 5"/><path class="wm-g" d="m9 14.5 2.2 2.2 4-4.4"/>',
  due: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 9-6"/><circle class="wm-g" cx="17" cy="16" r="4.5"/><path class="wm-g" d="M17 14v2.2l1.5 1"/>',
  wallet: '<path d="M18 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h14a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6"/><path class="wm-g" d="M16 14h.1"/>',
  sheet: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/><path class="wm-g" d="M9 13h6M9 17h6M12 13v4"/>',
  clinic: '<path d="M6 3H4v6a5 5 0 0 0 10 0V3h-2M9 14v2a5 5 0 0 0 10 0v-2"/><circle class="wm-g" cx="19" cy="12" r="2"/>',
  hospital: '<path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16M3 21h18M10 21v-4h4v4"/><path class="wm-g" d="M12 7v6M9 10h6"/>',
  pill: '<path d="m10.5 20.5 10-10a5 5 0 0 0-7-7l-10 10a5 5 0 0 0 7 7z"/><path class="wm-g" d="m8.5 8.5 7 7"/>',
  shop: '<path d="M4 10v10h16V10M3 9l2-5h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path class="wm-g" d="M10 20v-5h4v5"/>',
  printer: '<path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path class="wm-g" d="M7 14h10v7H7z"/>',
  service: '<path d="M14.5 6.5a4 4 0 0 1 5-3.8L17 5.2 18.8 7l2.5-2.5a4 4 0 0 1-5.3 4.7L8 17.5a2.1 2.1 0 0 1-3-3l8.3-8z"/><path class="wm-g" d="m15 18 2 2 4-4"/>',
  custom: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4z"/><path class="wm-g" d="M17 14v6M14 17h6"/>',
};

export interface Point { icon: keyof typeof POINT_ICONS; text: string }

/** Words before a colon are shown in bold above the rest. */
function pointText(text: string) {
  const [, label, rest] = /^([^:]+:) (.+)$/.exec(text) ?? [];
  return label ? `<span><b>${escape(label)}</b> ${escape(rest)}</span>` : `<span>${escape(text)}</span>`;
}

/** A written answer beside a navy panel with a drawing (lib/panelArt.ts). With points, the drawing sits under the
 * heading and the text runs beside both; without them, the text is under the heading. flip puts the drawing first. */
export function answerBlock({ paragraphs, points, link, grey, art, flip, ...heading }: Heading & {
  paragraphs: string[];
  points?: Point[];
  link?: { href: string; label: string };
  grey?: boolean;
  art: PanelName;
  flip?: boolean;
}) {
  const list = points ? `<ul class="wm-points ap-points">${points.map(({ icon: name, text }) =>
    `<li><i class="wm-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${POINT_ICONS[name]}</svg></i>${pointText(text)}</li>`).join('')}</ul>` : '';
  const more = link ? `<a class="sp-cta-btn" href="${link.href}">${escape(link.label)}</a>` : '';
  return `<section class="sp-what ss-answer${grey ? ' ss-grey' : ''}" aria-labelledby="${heading.id}"><div class="sp-wrap ap-grid${points ? ' ap-long' : ''}${flip ? ' ap-flip' : ''}">${head(heading)}<div class="wm-copy ap-copy"><div class="wm-text">${paragraphs.map((text) => `<p class="ss-lead">${escape(text)}</p>`).join('')}</div>${list}${more}</div>${artPanel(art)}</div></section>`;
}

/** Map for placeBlock, on a 640 by 660 grid. The outline is simplified from Natural Earth (public domain) and
 * the points sit at each district's main town. left: the name goes on the sea side of its point. */
const KERALA_OUTLINE = 'M185 41Q179 36 168 33Q157 30 156 33Q155 37 167 62Q179 88 186 105Q193 123 199 126Q204 128 209 137Q213 145 217 147Q220 149 227 156Q234 164 241 180Q248 195 252 198Q256 201 259 207Q262 212 269 230Q276 247 282 269Q288 291 301 318Q313 346 324 381Q334 417 336 438Q339 459 342 470Q345 481 357 508Q369 536 376 542Q382 548 405 577Q427 607 434 612Q440 617 443 617Q446 617 455 601Q464 586 458 578Q452 571 452 567Q452 563 456 554Q460 545 457 540Q453 535 452 530Q451 525 454 520Q458 515 463 499Q468 484 474 472Q480 461 476 455Q473 448 466 448Q460 448 457 445Q454 441 456 431Q459 421 458 415Q457 408 459 403Q461 398 460 390Q458 382 461 374Q464 367 461 360Q459 354 457 351Q455 347 452 347Q450 346 436 354Q422 361 415 356Q408 351 406 342Q403 333 404 321Q405 310 408 306Q412 301 412 295Q413 288 409 282Q405 277 398 272Q391 267 391 264Q390 261 393 257Q395 252 391 243Q387 234 378 232Q369 231 368 228Q366 225 366 220Q367 215 364 212Q362 209 349 202Q336 194 336 190Q336 186 343 179Q350 173 349 168Q348 163 343 161Q337 160 334 157Q331 153 322 148Q312 143 309 139Q306 134 299 135Q293 137 283 134Q274 132 270 125Q266 119 252 113Q239 106 229 96Q219 86 216 81Q214 76 214 72Q213 67 208 64Q204 60 202 54Q200 48 195 47Q190 46 185 41z';
const KERALA_BASE = { x: 412, y: 582 };
const KERALA_DISTRICTS: Array<{ name: string; x: number; y: number; left?: boolean }> = [
  { name: 'Kollam', x: 377, y: 538, left: true },
  { name: 'Pathanamthitta', x: 400, y: 489 },
  { name: 'Alappuzha', x: 345, y: 462, left: true },
  { name: 'Kottayam', x: 369, y: 442 },
  { name: 'Idukki', x: 420, y: 411 },
  { name: 'Ernakulam', x: 334, y: 394, left: true },
  { name: 'Thrissur', x: 322, y: 322, left: true },
  { name: 'Palakkad', x: 382, y: 289 },
  { name: 'Malappuram', x: 309, y: 254 },
  { name: 'Kozhikode', x: 274, y: 227, left: true },
  { name: 'Wayanad', x: 308, y: 179 },
  { name: 'Kannur', x: 219, y: 143, left: true },
  { name: 'Kasaragod', x: 173, y: 62, left: true },
];

function keralaMap() {
  const { x: baseX, y: baseY } = KERALA_BASE;
  const spot = (x: number, y: number) => `left:${((x / 640) * 100).toFixed(2)}%;top:${((y / 660) * 100).toFixed(2)}%`;
  // Each line bends inland, so the coast and the names on it stay clear.
  const routes = KERALA_DISTRICTS.map(({ x, y }) => {
    const bend = (baseY - y) * 0.16;
    return `M${baseX} ${baseY}Q${Math.round((baseX + x) / 2 + bend)} ${Math.round((baseY + y) / 2 - bend * 0.4)} ${x} ${y}`;
  });
  const lines = routes.map((d, index) => `<path class="wm-line" pathLength="1" style="--i:${index}" d="${d}"/>`).join('');
  const signals = routes.map((d, index) => `<path class="wm-signal" pathLength="1" style="--i:${index}" d="${d}"/>`).join('');
  const dots = KERALA_DISTRICTS.map(({ x, y }, index) => `<circle class="wm-dot" style="--i:${index}" cx="${x}" cy="${y}" r="5.5"/>`).join('');
  // Names come from an attribute, so they keep a readable size on phones and stay out of the page text.
  const names = KERALA_DISTRICTS.map(({ name, x, y, left }) => `<span class="wm-name${left ? ' wm-left' : ''}" data-name="${name}" style="${spot(x, y)}"></span>`).join('');
  return `<figure class="wm-map"><div class="wm-canvas" role="img" aria-label="Map of Kerala with our team at Technopark in Trivandrum, linked to every other district, the rest of India and clients abroad"><svg viewBox="0 0 640 660" fill="none" aria-hidden="true"><defs><linearGradient id="wm-land" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1f8fbd"/><stop offset="1" stop-color="#11618d"/></linearGradient></defs><path class="wm-shore" d="${KERALA_OUTLINE}"/><path class="wm-land" d="${KERALA_OUTLINE}"/><path class="wm-far" d="M${baseX} ${baseY}C540 520 590 340 566 146"/><path class="wm-far" d="M${baseX} ${baseY}C350 652 140 660 82 446"/><path class="wm-tip" d="m557 157 8-13 11 11M79 460l2-16 13 9"/>${lines}${signals}${dots}<circle class="wm-ping" cx="${baseX}" cy="${baseY}" r="13"/><circle class="wm-ping wm-ping-2" cx="${baseX}" cy="${baseY}" r="13"/><circle class="wm-halo" cx="${baseX}" cy="${baseY}" r="20"/><path class="wm-pin" d="M${baseX} ${baseY + 3}c-13-15-20-25-20-35a20 20 0 0 1 40 0c0 10-7 20-20 35z"/><circle class="wm-eye" cx="${baseX}" cy="${baseY - 32}" r="7.5"/></svg>${names}<span class="wm-name wm-region" data-name="Rest of India" style="${spot(566, 122)}"></span><span class="wm-name wm-region" data-name="Abroad" style="${spot(82, 424)}"></span><span class="wm-name wm-base" data-name="Technopark, Trivandrum" style="${spot(baseX, baseY)}"></span></div></figure>`;
}

const PLACE_ICONS = {
  person: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path class="wm-g" d="m16 11.5 2 2 3.5-4"/>',
  video: '<rect x="2.5" y="6" width="13" height="12" rx="2.5"/><path class="wm-g" d="m15.5 11 6-3.5v9l-6-3.5"/>',
  visit: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/><path class="wm-g" d="m9 14.5 2.2 2.2 4-4.4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path class="wm-g" d="M3 12h18M12 3c5 5.5 5 12.5 0 18M12 3c-5 5.5-5 12.5 0 18"/>',
};

/** "Where we work": the written answer and short highlights beside a map of Kerala. Motion is in globals.css (wm-*). */
export function placeBlock({ paragraphs, highlights, link, ...heading }: Heading & {
  paragraphs: string[];
  highlights: Array<{ icon: keyof typeof PLACE_ICONS; text: string }>;
  link: { href: string; label: string };
}) {
  const list = highlights.map(({ icon: name, text }) =>
    `<li><i class="wm-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PLACE_ICONS[name]}</svg></i>${escape(text)}</li>`).join('');
  return `<section class="sp-what ss-answer wm-block" aria-labelledby="${heading.id}"><div class="sp-wrap wm-grid"><div class="wm-copy">${head(heading)}<div class="wm-text">${paragraphs.map((text) => `<p class="ss-lead">${escape(text)}</p>`).join('')}</div><ul class="wm-points">${list}</ul><a class="sp-cta-btn" href="${link.href}">${escape(link.label)}</a></div>${keralaMap()}</div></section>`;
}

export interface TableCell {
  text: string;
  /** Page on this site, or an official website. */
  href?: string;
}

/** Row drawings for tableBlock. ri-g is the green detail (colours in globals.css). */
const ROW_ICONS = {
  customers: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path class="ri-g" d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18.5 14.6a6.5 6.5 0 0 1 3 5.4"/>',
  competitors: '<path d="M4 10.5V20h16v-9.5M3 9l2-5h14l2 5a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path class="ri-g" d="M10 20v-5h4v5"/>',
  layout: '<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M11 4v7H3"/><path class="ri-g" d="M15 20v-6h6"/>',
  approvals: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5"/><path class="ri-g" d="m9 14.5 2.2 2.2 4-4.4"/>',
  costs: '<circle cx="12" cy="12" r="9"/><path class="ri-g" d="M9 7.5h6M9 10.5h6M9 7.5h1.5a3 3 0 0 1 0 6H9l4 3.5"/>',
  equipment: '<rect x="3" y="4" width="18" height="12" rx="2.5"/><path d="M8.5 20h7M12 16v4"/><path class="ri-g" d="m10 7.8-2.2 2.2 2.2 2.2M14 7.8l2.2 2.2-2.2 2.2"/>',
  nextStep: '<path d="M5 21V4"/><path class="ri-g" d="M5 4.5h13l-3 4 3 4H5"/>',
};

const noteIcon = '<span class="ss-table-note-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8h.01"/></svg></span>';

/** Comparison table. On phones each row becomes a card, with the column names beside the values.
 * With two columns the names stay in a bar at the top instead. icons: one drawing per row, optional. */
export function tableBlock({ columns, rows, note, grey, icons, ...heading }: Heading & {
  columns: string[];
  rows: Array<Array<string | TableCell>>;
  note?: string;
  grey?: boolean;
  icons?: Array<keyof typeof ROW_ICONS>;
}) {
  const rowHead = (text: string, index: number) => (icons?.[index]
    ? `<span class="ss-row-head"><span class="ss-row-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ROW_ICONS[icons[index]]}</svg></span><span>${text}</span></span>`
    : text);
  const content = (cell: string | TableCell) => {
    if (typeof cell === 'string') return escape(cell);
    if (!cell.href) return escape(cell.text);
    const outside = /^https:/.test(cell.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${cell.href}"${outside}>${escape(cell.text)}</a>`;
  };
  const body = rows.map((row, rowIndex) => `<tr>${row.map((cell, index) =>
    index === 0 ? `<th scope="row">${rowHead(content(cell), rowIndex)}</th>` : `<td data-label="${escape(columns[index])}">${content(cell)}</td>`).join('')}</tr>`).join('');
  return `<section class="sp-what ss-table-sec${grey ? ' ss-grey' : ''}" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<div class="ss-table-wrap"><table class="ss-table${columns.length === 2 ? ' ss-table-2' : ''}"><thead><tr>${columns.map((column) => `<th scope="col">${escape(column)}</th>`).join('')}</tr></thead><tbody>${body}</tbody></table></div>${note ? `<p class="ss-table-note">${noteIcon}<span>${escape(note)}</span></p>` : ''}</div></section>`;
}

/** Numbered stages, each linking to the page that covers it. */
export function stageList(heading: Heading, stages: Array<{ title: string; text: string; href: string }>) {
  const items = stages.map(({ title, text, href }) =>
    `<li class="ss-stage"><a class="ss-stage-link" href="${href}"><h3>${escape(title)}</h3><p>${escape(text)}</p>${arrow}</a></li>`).join('');
  return `<section class="sp-what ss-stages-sec ss-grey" aria-labelledby="${heading.id}"><div class="sp-wrap sp-stack">${head(heading)}<ol class="ss-stages">${items}</ol></div></section>`;
}

/** Short band with one button, or two, for pointing to related pages. */
export function linkBand({ text, button, second, ...heading }: Heading & { text: string; button: { label: string; href: string }; second?: { label: string; href: string } }) {
  return `<section class="sp-cta ss-start" aria-labelledby="${heading.id}"><div class="sp-wrap sp-cta-inner"><div class="sp-cta-copy"><h2 id="${heading.id}" class="sp-title">${escape(heading.title)} <span class="sp-c-leaf">${escape(heading.accent ?? '')}</span></h2><p>${escape(text)}</p></div><div class="ds-cta-row"><a class="sp-cta-btn" href="${button.href}">${escape(button.label)}</a>${second ? `<a class="sp-cta-btn" href="${second.href}">${escape(second.label)}</a>` : ''}</div></div></section>`;
}
