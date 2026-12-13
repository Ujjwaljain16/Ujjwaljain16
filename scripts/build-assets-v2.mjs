import { mkdir, writeFile } from 'node:fs/promises';
const writeSVG = (target, content) =>
  writeFile(
    target,
    content
      .split('\n')
      .map((line) => line.trimEnd())
      .join('\n')
      .trim() + '\n',
  );
const assets = new URL('../assets/', import.meta.url);
await mkdir(assets, { recursive: true });
const themes = {
  dark: {
    bg: '#0b0e11',
    panel: '#14191f',
    edge: '#2a333d',
    fg: '#f0f3ed',
    muted: '#a2acae',
    quiet: '#65716f',
    acid: '#c8ff66',
    accent: '#c8ff66',
    ink: '#18220d',
    tint: '#223018',
    blue: '#a3d6ff',
    bluePanel: '#112635',
    sphere: '#334447',
  },
  light: {
    bg: '#f5f6f0',
    panel: '#ffffff',
    edge: '#d4d9cd',
    fg: '#1c2721',
    muted: '#59685e',
    quiet: '#596c5b',
    acid: '#ceff79',
    accent: '#3f650b',
    ink: '#1e3011',
    tint: '#e8f2dc',
    blue: '#215d7e',
    bluePanel: '#e5f0f6',
    sphere: '#c8d9cf',
  },
};
const mono = 'font-family="Consolas, Monaco, monospace"';
const esc = (v) =>
  String(v)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const text = (x, y, value, size, fill, extra = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(value)}</text>`;
const rule = (x1, y1, x2, y2, color, extra = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" ${extra}/>`;
function svg(w, h, title, body, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}"><title>${esc(title)}</title><defs>
  <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="${t.quiet}" opacity=".27"/></pattern>
  <radialGradient id="atmosphere"><stop stop-color="${t.acid}" stop-opacity=".13"/><stop offset="1" stop-color="${t.acid}" stop-opacity="0"/></radialGradient>
  <radialGradient id="orb" cx=".3" cy=".2" r=".85"><stop stop-color="${t.sphere}"/><stop offset=".7" stop-color="${t.panel}"/><stop offset="1" stop-color="${t.bg}"/></radialGradient>
  <linearGradient id="stroke" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${t.acid}"/><stop offset=".45" stop-color="${t.quiet}"/><stop offset="1" stop-color="${t.blue}"/></linearGradient>
  <clipPath id="sphere-clip"><circle r="172"/></clipPath>
  </defs><style>.orbit{transform-origin:0 0;animation:orbit 36s linear infinite}.dash{animation:dash 18s linear infinite}@keyframes orbit{to{transform:rotate(360deg)}}@keyframes dash{to{stroke-dashoffset:-160}}@media(prefers-reduced-motion:reduce){.orbit,.dash{animation:none}}</style><g font-family="Segoe UI, Helvetica, Arial, sans-serif">${body}</g></svg>`;
}

function engineeringCore(t, cx, cy, scale = 1) {
  const module = (
    x,
    y,
    w,
    title,
    detail,
  ) => `<g transform="translate(${x} ${y})"><path d="M8 .5h${w - 16}l8 8v55H.5v-55Z" fill="${t.panel}" stroke="${t.edge}"/>
    <path d="M12 0h26" stroke="${t.accent}" stroke-width="2"/>
    ${text(w / 2, 27, title, 14, t.fg, `${mono} text-anchor="middle" font-weight="bold"`)}
    ${text(w / 2, 48, detail, 9, t.muted, `${mono} text-anchor="middle"`)}</g>`;
  const pins = [-54, -36, -18, 0, 18, 36, 54]
    .map((p) => `<path d="M${p}-92v16M${p} 76v16M-100 ${p}h16M84 ${p}h16"/>`)
    .join('');
  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <circle r="264" fill="url(#atmosphere)"/>
    <path d="M-244-102v-96h88M156-198h88v96M244 105v99h-88M-156 204h-88v-99" fill="none" stroke="${t.edge}" stroke-dasharray="2 6"/>
    <g fill="none" stroke="${t.quiet}" stroke-width="1.3">
      <path d="M0-92v-42M100 0h34M0 92v48M-100 0h-34"/>
      <path d="M-54-92v-24h-59v-40M54-92v-24h59v-40M100 36h20v61h63v24M-100 36h-20v61h-63v24"/>
      <path d="M54 92v32h54v64M-54 92v32h-54v64M-100-36h-22v-52h-59M100-36h22v-52h59"/>
    </g>
    <g stroke="${t.accent}" stroke-width="2.2" opacity=".7">${pins}</g>
    <path d="M-84-76H64l20 20V76H-64l-20-20Z" fill="${t.panel}" stroke="${t.accent}" stroke-width="1.8"/>
    <rect x="-67" y="-58" width="134" height="116" rx="5" fill="${t.tint}" stroke="${t.quiet}" stroke-opacity=".45"/>
    ${text(0, -29, 'ENGINEERING CORE', 8, t.muted, `${mono} text-anchor="middle" letter-spacing=".6"`)}
    ${text(-2, 23, 'UJ', 64, t.fg, 'text-anchor="middle" font-weight="800" letter-spacing="-4"')}
    ${text(0, 46, '@ujjwaljain16', 9, t.accent, `${mono} text-anchor="middle"`)}
    <path d="M-75-65h10m-5-5v10M65 65h10m-5-5v10" stroke="${t.quiet}"/>
    ${module(-65, -198, 130, 'SERVICES', 'GO / PYTHON')}
    ${module(134, -32, 110, 'MiniDB', 'B+ TREE / WAL')}
    ${module(-65, 140, 130, 'Fuze', 'VECTOR / RAG')}
    ${module(-244, -32, 110, 'Warrant', 'VERIFY / TEST')}
    <g fill="${t.bg}" stroke="${t.quiet}" stroke-width="1.2"><circle cx="-113" cy="-156" r="3"/><circle cx="113" cy="-156" r="3"/><circle cx="-183" cy="121" r="3"/><circle cx="183" cy="121" r="3"/><circle cx="108" cy="188" r="3"/><circle cx="-108" cy="188" r="3"/></g>
    <path class="dash" d="M0-134v42M-134 0h34M100 0h34M0 92v48" fill="none" stroke="${t.accent}" stroke-width="2.4" stroke-dasharray="5 32"/>
    ${text(0, 235, 'YOUR CODE. YOUR SYSTEMS.', 10, t.quiet, `${mono} text-anchor="middle" letter-spacing="1.2"`)}
  </g>`;
}

function hero(t, mobile) {
  const w = mobile ? 640 : 1200,
    h = mobile ? 680 : 650;
  let body = `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="18" fill="${t.bg}" stroke="${t.edge}"/><rect x="${mobile ? 300 : 700}" y="1" width="${mobile ? 339 : 499}" height="${h - 2}" fill="url(#dots)"/>
    ${text(32, 43, 'UJ / CORTEX', 13, t.fg, `${mono} letter-spacing="2"`)}
    <path d="M${w - 283} 21h232l20 20-20 20h-232Z" fill="${t.acid}"/>
    ${text(w - 268, 46, 'OPEN TO SDE INTERNSHIPS', 11, t.ink, `${mono} font-weight="bold"`)}
    ${rule(32, 80, w - 32, 80, t.edge)}`;
  if (mobile) {
    body +=
      text(27, 222, 'UJJWAL', 122, t.fg, 'font-weight="800" letter-spacing="-7"') +
      text(25, 344, 'JAIN.', 122, t.accent, 'font-weight="800" letter-spacing="-7"');
    body += engineeringCore(t, 493, 468, 0.49);
    body +=
      text(32, 421, 'BACKEND / DATABASES', 19, t.fg, mono) +
      text(32, 453, 'APPLIED AI', 19, t.fg, mono);
    body +=
      text(31, 529, 'Curious about the', 27, t.muted, 'font-weight="500"') +
      text(31, 566, 'systems underneath.', 27, t.muted, 'font-weight="500"');
    body +=
      rule(32, 615, w - 32, 615, t.edge) +
      text(32, 650, 'BITS PILANI / CS ’28', 13, t.quiet, mono) +
      text(w - 32, 650, 'BUILD. MEASURE. REPEAT.', 11, t.quiet, `${mono} text-anchor="end"`);
  } else {
    body +=
      text(28, 266, 'UJJWAL', 185, t.fg, 'font-weight="800" letter-spacing="-11"') +
      text(24, 449, 'JAIN.', 185, t.accent, 'font-weight="800" letter-spacing="-11"');
    body += engineeringCore(t, 941, 323, 0.91);
    body += text(
      36,
      510,
      'BACKEND / DATABASES / APPLIED AI',
      19,
      t.fg,
      `${mono} letter-spacing="1"`,
    );
    body += text(
      36,
      552,
      'Curious about the systems underneath.',
      23,
      t.muted,
      'font-weight="400"',
    );
    body +=
      rule(32, 593, 1168, 593, t.edge) +
      text(34, 626, 'BITS PILANI / CS ’28', 13, t.quiet, mono) +
      text(
        1167,
        626,
        'BUILD → MEASURE → SHIP → REPEAT',
        12,
        t.quiet,
        `${mono} text-anchor="end" letter-spacing="1"`,
      );
  }
  return svg(
    w,
    h,
    'Ujjwal Jain. Backend, databases and applied AI. BITS Pilani CS 2028. Open to SDE internships.',
    body,
    t,
  );
}

function proof(t, mobile) {
  const w = mobile ? 640 : 1200,
    h = mobile ? 736 : 360;
  const leftW = mobile ? 640 : 584,
    leftH = mobile ? 286 : 360;
  let body = `<rect width="${leftW}" height="${leftH}" rx="17" fill="${t.acid}"/>
    ${text(28, 35, '01 / OPEN SOURCE', 12, t.ink, `${mono} letter-spacing="1.5"`)}
    ${text(23, mobile ? 184 : 233, '18', mobile ? 158 : 197, t.ink, 'font-weight="750" letter-spacing="-9"')}
    ${text(30, mobile ? 225 : 280, 'MERGED UPSTREAM', mobile ? 24 : 26, t.ink, `${mono} font-weight="bold"`)}
    ${text(30, mobile ? 260 : 320, '5 repositories · checked 13 Dec 2026', mobile ? 16 : 15, t.ink)}
    <g transform="translate(${leftW - 111} ${mobile ? 126 : 155})" stroke="${t.ink}" fill="none" stroke-width="3"><circle r="13"/><circle cy="69" r="13"/><circle cx="48" cy="33" r="13"/><path d="M0 13v43M0 13c0 25 48-8 48 7"/></g>`;
  const x = mobile ? 0 : 604,
    top = mobile ? 306 : 0,
    cw = mobile ? 640 : 596,
    ch = mobile ? 205 : 170,
    second = mobile ? 531 : 190;
  body += `<g transform="translate(${x} ${top})"><rect x=".5" y=".5" width="${cw - 1}" height="${ch - 1}" rx="17" fill="${t.panel}" stroke="${t.edge}"/>
    ${text(25, 31, '02 / DATA ACCESS', 11, t.muted, `${mono} letter-spacing="1.4"`)}
    ${text(23, mobile ? 116 : 107, '98.8%', mobile ? 82 : 75, t.fg, 'font-weight="700" letter-spacing="-4"')}
    ${text(26, mobile ? 154 : 135, 'FEWER DATABASE PAGES', mobile ? 16 : 13, t.fg, mono)}
    ${text(26, mobile ? 184 : 157, 'CampusSlot · 2,469 → 30 · 200k bookings', mobile ? 15 : 12, t.muted)}
    <rect x="${cw - 149}" y="63" width="119" height="5" rx="2.5" fill="${t.quiet}"/><rect x="${cw - 149}" y="80" width="3" height="5" rx="1.5" fill="${t.accent}"/></g>`;
  body += `<g transform="translate(${x} ${second})"><rect width="${cw}" height="${ch}" rx="17" fill="${t.bluePanel}"/>
    ${text(25, 31, '03 / RETRIEVAL', 11, t.blue, `${mono} letter-spacing="1.4"`)}
    ${text(23, mobile ? 116 : 107, '45%', mobile ? 82 : 75, t.blue, 'font-weight="700" letter-spacing="-4"')}
    ${text(26, mobile ? 154 : 135, 'LOWER MEDIAN SEARCH LATENCY', mobile ? 16 : 13, t.fg, mono)}
    ${text(26, mobile ? 184 : 157, 'Fuze · 3,026 → 1,661 ms · measured p50', mobile ? 15 : 12, t.muted)}
    <rect x="${cw - 149}" y="63" width="119" height="5" rx="2.5" fill="${t.quiet}"/><rect x="${cw - 149}" y="80" width="65" height="5" rx="2.5" fill="${t.blue}"/></g>`;
  return svg(
    w,
    h,
    '18 merged upstream PRs across 5 repositories. CampusSlot: 98.8% fewer pages read. Fuze: 45% lower measured median semantic-search latency. Context and sources in README.',
    body,
    t,
  );
}

function footer(t, mobile) {
  const w = mobile ? 640 : 1200,
    h = mobile ? 310 : 300;
  const body = `<rect width="${w}" height="${h}" rx="18" fill="${t.acid}"/>
    ${text(30, 39, 'NEXT / A GOOD CONVERSATION', 12, t.ink, `${mono} letter-spacing="1.7"`)}
    ${text(25, mobile ? 111 : 141, 'GOT A HARD', mobile ? 65 : 100, t.ink, 'font-weight="800" letter-spacing="-4"')}
    ${text(24, mobile ? 178 : 238, 'PROBLEM?', mobile ? 65 : 100, t.ink, 'font-weight="800" letter-spacing="-4"')}
    ${text(31, mobile ? 267 : 278, 'jainujjwal1609@gmail.com', mobile ? 17 : 16, t.ink, mono)}
    <circle cx="${w - 88}" cy="${mobile ? 201 : 157}" r="${mobile ? 49 : 64}" fill="${t.ink}"/>
    <path d="M${w - 112} ${mobile ? 226 : 182}l47-47m-45 0h45v45" fill="none" stroke="${t.acid}" stroke-width="4"/>
    ${!mobile ? text(927, 278, 'LET’S BUILD TOGETHER.', 12, t.ink, mono) : ''}`;
  return svg(
    w,
    h,
    'Got a hard problem? Let’s build together. Email jainujjwal1609@gmail.com.',
    body,
    t,
  );
}
function wrap(value, max) {
  const lines = [];
  let line = '';
  for (const word of value.split(' ')) {
    if ((line + ' ' + word).trim().length > max) {
      lines.push(line);
      line = word;
    } else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}
const articles = [
  {
    name: 'postgres',
    number: '01',
    type: 'DATABASES / OCT 2026',
    title: 'Why PostgreSQL Ignored My GiST Index Until I Rewrote the Overlap Query',
    pattern: 'grid',
  },
  {
    name: 'privacy',
    number: '02',
    type: 'SECURITY / FEB 2026',
    title: 'Your Tabs Are None of My Server’s Business',
    pattern: 'rings',
  },
  {
    name: 'correctness',
    number: '03',
    type: 'ENGINEERING / FEB 2026',
    title: 'The Idea Fit in 20 Lines. Making It Correct Took Over 200.',
    pattern: 'steps',
  },
];
const sections = [
  { name: 'proof', number: '01', label: 'MEASURED ENGINEERING', title: 'PROOF OF WORK.' },
  { name: 'upstream', number: '02', label: 'CHANGES THAT LANDED UPSTREAM', title: 'OPEN SOURCE.' },
  {
    name: 'stack',
    number: '03',
    label: 'LANGUAGES / FRAMEWORKS / INFRASTRUCTURE',
    title: 'THE TOOLBOX.',
  },
  { name: 'writing', number: '04', label: 'IDEAS FROM THE BUILD', title: 'FIELD NOTES.' },
];
function section(t, mobile, item) {
  const w = mobile ? 640 : 1200,
    h = mobile ? 112 : 120;
  return svg(
    w,
    h,
    `${item.number} / ${item.title} ${item.label}`,
    `${text(0, 20, `${item.number} / ${item.label}`, mobile ? 12 : 11, t.muted, `${mono} letter-spacing="1.2"`)}
    ${text(1, mobile ? 77 : 87, item.title, mobile ? 43 : 63, t.fg, 'font-weight="750" letter-spacing="-2"')}
    ${text(w - 5, mobile ? 79 : 92, item.number, mobile ? 72 : 80, 'none', `text-anchor="end" stroke="${t.edge}" stroke-width="1.2" font-weight="700"`)}
    <path d="M0 ${h - 2}H${w}" stroke="${t.edge}"/><path d="M0 ${h - 2}h64" stroke="${t.accent}" stroke-width="3"/>`,
    t,
  );
}
function article(t, mobile, item) {
  const w = mobile ? 640 : 1200,
    h = mobile ? 230 : 176;
  const x = mobile ? 26 : 132,
    lines = wrap(item.title, mobile ? 37 : 57),
    size = mobile ? 29 : 32;
  let body = `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="16" fill="${t.panel}" stroke="${t.edge}"/>
    ${mobile ? '' : text(26, 111, item.number, 61, 'none', `stroke="${t.quiet}" stroke-width="1" font-weight="700"`)}
    ${text(x, mobile ? 31 : 35, item.type, 11, t.accent, `${mono} letter-spacing="1.5"`)}
    ${lines.map((l, i) => text(x, (mobile ? 78 : 84) + i * (mobile ? 36 : 41), l, size, t.fg, 'font-weight="600" letter-spacing="-.6"')).join('')}
    <path d="M${w - 53} ${h - 30}l18-18m-17 0h17v17" fill="none" stroke="${t.accent}" stroke-width="2"/>`;
  if (!mobile) {
    if (item.pattern === 'grid')
      body += `<g transform="translate(1097 80)" fill="none" stroke="${t.accent}" opacity=".3">${[-25, 0, 25].map((y) => `<path d="M-53 ${y}l53-28 53 28-53 28Z"/>`).join('')}</g>`;
    if (item.pattern === 'rings')
      body += `<g transform="translate(1097 80)" fill="none" stroke="${t.accent}" opacity=".3">${[19, 36, 53].map((r) => `<circle r="${r}"/>`).join('')}<path d="M-65 0H65M0-65V65"/></g>`;
    if (item.pattern === 'steps')
      body += `<path d="M1045 114h25V87h26V61h26V36h26" fill="none" stroke="${t.accent}" stroke-width="2" opacity=".45"/>`;
  }
  return svg(w, h, item.title, body, t);
}
for (const [mode, t] of Object.entries(themes)) {
  const suffix = mode === 'light' ? '-light' : '';
  for (const mobile of [false, true]) {
    const size = mobile ? '-mobile' : '';
    for (const [name, fn] of [
      ['hero', hero],
      ['proof', proof],
      ['footer', footer],
    ])
      await writeSVG(new URL(`cortex-${name}${size}${suffix}.svg`, assets), fn(t, mobile));
    for (const item of articles)
      await writeSVG(
        new URL(`cortex-writing-${item.name}${size}${suffix}.svg`, assets),
        article(t, mobile, item),
      );
    for (const item of sections)
      await writeSVG(
        new URL(`cortex-section-${item.name}${size}${suffix}.svg`, assets),
        section(t, mobile, item),
      );
  }
  for (const [name, label, n] of [
    ['portfolio', 'Portfolio', '01'],
    ['resume', 'Résumé', '02'],
    ['linkedin', 'LinkedIn', '03'],
    ['email', 'Email', '04'],
  ]) {
    const body = `<path d="M13 .5h210l16 16V63.5H.5V13Z" fill="${t.panel}" stroke="${t.edge}"/>
      ${text(13, 19, n, 9, t.quiet, mono)}${text(14, 48, label, 23, t.fg, 'font-weight="600"')}
      <path d="M206 39l12-12m-11 0h11v11" fill="none" stroke="${t.accent}" stroke-width="1.5"/>
      <path d="M14 63h57" stroke="${t.accent}" stroke-width="2"/>`;
    await writeSVG(new URL(`cortex-${name}${suffix}.svg`, assets), svg(240, 64, label, body, t));
  }
}
console.log('Built 48 expressive dark/light and mobile SVG assets.');
