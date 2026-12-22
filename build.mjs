// Generates the SVGs in assets/. Run: node build.mjs
// Calm, premium look: deep ground, hairline gradient borders, one quiet accent.
// Animations are decoration only: every text is readable where they do not run.
import { writeFileSync, readdirSync, unlinkSync } from 'node:fs';

const THEMES = {
  dark: { SFX: '', BG: '#08090c', PANEL: '#0f1116', PANEL2: '#151821', TEXT: '#eef0f5', MUTED: '#8a91a3', FAINT: '#565d6e', A1: '#6d8dff', A2: '#a77bff',
    INK: '#fff', NAME1: '#fff', NAME2: '#b9c0d4', LNUM: '#3a4050', CHIP: '#c9cedb', STREAK: '#fff', GOLD: '#d9a440', GLOW: 0.28,
    SYN: { k: '#ff8f8f', v: '#8fb3ff', s: '#9fe0c0', key: '#c6a8ff' } },
  light: { SFX: '-light', BG: '#f5f6fa', PANEL: '#ffffff', PANEL2: '#ffffff', TEXT: '#14161c', MUTED: '#596074', FAINT: '#8d93a3', A1: '#4a6cf7', A2: '#8257e6',
    INK: '#0b1020', NAME1: '#14161c', NAME2: '#4b5268', LNUM: '#c2c7d2', CHIP: '#2a2f3a', STREAK: '#8257e6', GOLD: '#b47c12', GLOW: 0.2,
    SYN: { k: '#cf222e', v: '#0550ae', s: '#116329', key: '#8250df' } },
};
let SFX, BG, PANEL, PANEL2, TEXT, MUTED, FAINT, A1, A2, INK, NAME1, NAME2, LNUM, CHIP, STREAK, GOLD, GLOW, SYN;
const SANS = "'Segoe UI',-apple-system,'Helvetica Neue',Arial,sans-serif";
const MONO = "'SF Mono',Consolas,'Liberation Mono',monospace";
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const files = new Set();
const out = (name, svg) => { name = name.replace('.svg', `${SFX}.svg`); files.add(name); writeFileSync(`assets/${name}`, svg.trim() + '\n'); };

// shared defs: hairline border that is brighter at the top-left, accent gradient, top sheen
const defs = (extra = '') => `<defs>
    <linearGradient id="edge" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".22"/><stop offset=".45" stop-color="${INK}" stop-opacity=".06"/><stop offset="1" stop-color="${A2}" stop-opacity=".25"/></linearGradient>
    <linearGradient id="acc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${A1}"/><stop offset="1" stop-color="${A2}"/></linearGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".045"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    ${extra}
  </defs>`;
const panel = (w, h, r = 14) => `<rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${r}" fill="${PANEL}"/><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${r}" fill="url(#sheen)"/><rect x=".5" y=".5" width="${w - 1}" height="${h - 1}" rx="${r}" fill="none" stroke="url(#edge)"/>`;

function renderAll() {
// ── banner ────────────────────────────────────────────────────────
{
  const W = 1200, H = 380;
  // fine grid that fades out towards the edges
  const grid = `<pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="${INK}" stroke-opacity=".05"/></pattern>
    <radialGradient id="fade" cx=".5" cy=".35" r=".65"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>
    <radialGradient id="glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${A2}" stop-opacity="${GLOW}"/><stop offset=".5" stop-color="${A1}" stop-opacity=".08"/><stop offset="1" stop-color="${A1}" stop-opacity="0"/></radialGradient>
    <linearGradient id="name" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NAME1}"/><stop offset="1" stop-color="${NAME2}"/></linearGradient>
    <clipPath id="c"><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18"/></clipPath>`;
  // two project tiles floating on the right, slightly stacked
  const tile = (x, y, rot, label, sub, col, i) => `<g transform="translate(${x} ${y}) rotate(${rot})"><g class="float" style="animation-delay:-${i * 3}s">
      <rect width="250" height="112" rx="14" fill="${PANEL2}"/><rect width="250" height="112" rx="14" fill="url(#sheen)"/><rect x=".5" y=".5" width="249" height="111" rx="14" fill="none" stroke="url(#edge)"/>
      <rect x="18" y="20" width="36" height="36" rx="9" fill="${col}" fill-opacity=".9"/>
      <text x="68" y="36" style="font:700 15px ${SANS};fill:${TEXT}">${label}</text>
      <text x="68" y="54" style="font:500 12px ${SANS};fill:${MUTED}">${sub}</text>
      <rect x="18" y="72" width="214" height="1" fill="${INK}" fill-opacity=".07"/>
      <circle cx="24" cy="91" r="3.5" fill="#3ddc97"/><text x="34" y="95" style="font:600 11px ${MONO};fill:${MUTED}">${i ? 'live' : 'active'}</text>
    </g></g>`;
  out('banner.svg', `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Flavius. Building web apps and Discord bots, and running the RepBase community.">
  ${defs(grid)}
  <style>
    .hi{font:500 15px ${MONO};fill:${MUTED};letter-spacing:3px}
    .name{font:700 92px ${SANS};letter-spacing:-3px}
    .sub{font:400 21px ${SANS};fill:${MUTED}}
    .pill{font:600 13px ${SANS};fill:${TEXT}}
    .float{animation:fl 6s ease-in-out infinite}@keyframes fl{50%{transform:translateY(-7px)}}
    .pulse{animation:pu 2.2s ease-out infinite;transform-origin:center;transform-box:fill-box}@keyframes pu{0%{transform:scale(1);opacity:.7}100%{transform:scale(2.6);opacity:0}}
    .breath{animation:br 9s ease-in-out infinite}@keyframes br{50%{opacity:.6}}
  </style>
  <g clip-path="url(#c)">
    <rect width="${W}" height="${H}" fill="${BG}"/>
    <rect width="${W}" height="${H}" fill="url(#grid)" mask="url(#m)"/>
    <ellipse class="breath" cx="900" cy="170" rx="420" ry="260" fill="url(#glow)"/>
    <rect x="0" y="0" width="${W}" height="1" fill="url(#acc)" opacity=".7"/>
  </g>
  <rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="url(#edge)"/>

  <g transform="translate(76 0)">
    <rect y="74" width="262" height="30" rx="15" fill="${INK}" fill-opacity=".04" stroke="${INK}" stroke-opacity=".12"/>
    <circle class="pulse" cx="18" cy="89" r="4" fill="#3ddc97"/><circle cx="18" cy="89" r="4" fill="#3ddc97"/>
    <text x="32" y="93.5" class="pill">Building new RepBase bot features</text>
    <text x="-4" y="198" class="name" fill="url(#name)">Flavius</text>
    <text y="246" class="sub">I build web apps and Discord bots,</text>
    <text y="276" class="sub">and run the RepBase community.</text>
    <text y="326" class="hi">WEB  ·  BOTS  ·  COMMUNITY</text>
  </g>

  ${tile(790, 78, -4, 'RepBase', 'Discord community · bot', A2, 0)}
  ${tile(860, 196, 3, 'Language app', 'German for Romanians', GOLD, 1)}
</svg>`);
}

// ── section header ────────────────────────────────────────────────
function header(file, num, title, note) {
  out(file, `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="64" viewBox="0 0 900 64" role="img" aria-label="${title}">
  ${defs('<linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="${INK}" stop-opacity=".14"/><stop offset="1" stop-color="${INK}" stop-opacity="0"/></linearGradient>')}
  ${panel(900, 64, 12)}
  <text x="24" y="38" style="font:600 13px ${MONO};fill:${A1}">${num}</text>
  <text x="58" y="40" style="font:700 24px ${SANS};fill:${TEXT};letter-spacing:-.3px">${title}</text>
  <text x="876" y="38" text-anchor="end" style="font:500 13px ${SANS};fill:${FAINT}">${note}</text>
  <style>.draw{transform-origin:0 0;animation:dr 1.4s cubic-bezier(.22,1,.36,1) .2s backwards}@keyframes dr{from{transform:scaleX(0)}}
    .fade{animation:fd .8s ease-out .1s backwards}@keyframes fd{from{opacity:0;transform:translateX(-8px)}}</style>
  <g class="fade"><rect x="24" y="52" width="852" height="1" fill="url(#l)" class="draw"/></g>
</svg>`);
}
header('h-about.svg', '01', 'About', 'who I am');
header('h-projects.svg', '02', 'Projects', 'built and maintained');
header('h-stack.svg', '03', 'Tech stack', 'what I work with');

// ── about: code card ──────────────────────────────────────────────
{
  const k = (s) => `<tspan fill="${SYN.k}">${s}</tspan>`, v = (s) => `<tspan fill="${SYN.v}">${s}</tspan>`;
  const str = (s) => `<tspan fill="${SYN.s}">'${esc(s)}'</tspan>`, p = (s) => `<tspan fill="${MUTED}">${s}</tspan>`;
  const key = (s) => `<tspan fill="${SYN.key}">${s}</tspan>`;
  const arr = (xs) => p('[') + xs.map(str).join(p(', ')) + p(']');
  const lines = [
    `${k('const')} ${v('flavius')} ${p('= {')}`,
    `  ${key('role')}${p(':')}     ${str('Builder')}${p(',')}`,
    `  ${key('projects')}${p(':')} ${arr(['RepBase', 'Language app'])}${p(',')}`,
    `  ${key('stack')}${p(':')}    ${arr(['JavaScript', 'Node.js', 'Python'])}${p(',')}`,
    `  ${key('focus')}${p(':')}    ${str('clean code and good design')}${p(',')}`,
    `${p('};')}`,
  ];
  const H = 78 + lines.length * 27;
  // plain-text length of each line decides how long it types
  const plain = lines.map((l) => l.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '_'));
  const CH = 8.3, speed = 0.028, pause = 0.18;
  let t = 0.6;
  const spans = plain.map((s) => { const d = Math.max(s.length * speed, 0.12); const o = [t, d]; t += d + pause; return o; });
  const total = t + 0.2;
  const kt = (x) => (x / total).toFixed(4);
  const typed = lines.map((l, i) => {
    const [st, d] = spans[i], w = plain[i].length * CH + 6, y = 80 + i * 27;
    return `<clipPath id="ln${i}"><rect x="50" y="${y - 18}" height="26" width="${w}"><animate attributeName="width" values="0;0;${w};${w}" keyTimes="0;${kt(st)};${kt(st + d)};1" dur="${total.toFixed(2)}s" fill="freeze"/></rect></clipPath>
  <text x="32" y="${y}" text-anchor="end" style="font:400 13px ${MONO};fill:${LNUM}">${i + 1}</text><text x="52" y="${y}" xml:space="preserve" clip-path="url(#ln${i})" style="font:400 15px ${MONO}">${l}</text>`;
  }).join('\n  ');
  // cursor rides along the typing, then rests after the last line
  const cx = spans.map(([st, d], i) => [st, st + d, 52 + plain[i].length * CH + 2, 66 + i * 27]);
  const xs = ['52'], ys = [String(66)], kts = ['0'];
  cx.forEach(([a, b, x, y]) => { xs.push(52, x); ys.push(y, y); kts.push(kt(a), kt(b)); });
  xs.push(cx.at(-1)[2]); ys.push(cx.at(-1)[3]); kts.push('1');
  const cursor = `<rect class="cur" x="${cx.at(-1)[2]}" y="${cx.at(-1)[3]}" width="8" height="17" fill="${A1}"><animate attributeName="x" values="${xs.join(';')}" keyTimes="${kts.join(';')}" dur="${total.toFixed(2)}s" fill="freeze"/><animate attributeName="y" values="${ys.join(';')}" keyTimes="${kts.join(';')}" calcMode="discrete" dur="${total.toFixed(2)}s" fill="freeze"/></rect>`;
  const typedAll = typed + '\n  ' + cursor;
  out('about.svg', `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="${H}" viewBox="0 0 900 ${H}" role="img" aria-label="About: role Builder; projects RepBase and a language app; stack JavaScript, Node.js, Python; focus clean code and good design.">
  ${defs()}
  <style>.cur{animation:b 1.1s steps(1) infinite}@keyframes b{50%{opacity:0}}</style>
  ${panel(900, H)}
  <rect x="1" y="44" width="898" height="1" fill="${INK}" fill-opacity=".06"/>
  <circle cx="24" cy="22" r="5.5" fill="${INK}" fill-opacity=".14"/><circle cx="42" cy="22" r="5.5" fill="${INK}" fill-opacity=".14"/><circle cx="60" cy="22" r="5.5" fill="${INK}" fill-opacity=".14"/>
  <text x="450" y="27" text-anchor="middle" style="font:500 13px ${MONO};fill:${FAINT}">about.js</text>
  <text x="876" y="27" text-anchor="end" style="font:500 12px ${MONO};fill:${FAINT}">JavaScript</text>
  ${typedAll}
</svg>`);
}

// ── project cards ─────────────────────────────────────────────────
function card(file, { title, eyebrow, icon, lines, tags, color, link, delay = 0 }) {
  let x = 0;
  const chips = tags.map((t) => { const w = t.length * 7.6 + 24; const s = `<g transform="translate(${x} 0)"><rect width="${w}" height="26" rx="13" fill="${INK}" fill-opacity=".035" stroke="${INK}" stroke-opacity=".1"/><text x="${w / 2}" y="17.5" text-anchor="middle" class="chip">${esc(t)}</text></g>`; x += w + 8; return s; }).join('');
  out(file, `
<svg xmlns="http://www.w3.org/2000/svg" width="410" height="236" viewBox="0 0 410 236" role="img" aria-label="${esc(title)}: ${esc(lines.join(' '))}">
  ${defs(`<radialGradient id="r" cx="1" cy="0" r="1"><stop offset="0" stop-color="${color}" stop-opacity=".16"/><stop offset=".55" stop-color="${color}" stop-opacity="0"/></radialGradient>
    <linearGradient id="ic" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".55"/></linearGradient>
    <clipPath id="k"><rect x="1" y="1" width="408" height="234" rx="14"/></clipPath>
    <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${color}" stop-opacity="0"/><stop offset=".5" stop-color="${STREAK}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient>`)}
  <style>
    .t{font:700 22px ${SANS};fill:${TEXT};letter-spacing:-.3px}.e{font:600 11px ${MONO};fill:${color};letter-spacing:1.5px}
    .d{font:400 14px ${SANS};fill:${MUTED}}.chip{font:500 12px ${MONO};fill:${CHIP}}
    .i{font:800 16px ${SANS};fill:#fff}.lk{font:600 12px ${SANS};fill:${TEXT}}
    .streak{stroke-dasharray:170 1110;stroke-dashoffset:0;opacity:0;animation:run 7s cubic-bezier(.45,0,.2,1) infinite}
    @keyframes run{0%{stroke-dashoffset:0;opacity:0}6%{opacity:1}38%{opacity:1}44%{stroke-dashoffset:-1280;opacity:0}100%{stroke-dashoffset:-1280;opacity:0}}
  </style>
  ${panel(410, 236)}
  <rect clip-path="url(#k)" width="410" height="236" fill="url(#r)"/>
  <rect x="26" y="28" width="48" height="48" rx="12" fill="url(#ic)"/>
  <rect x="26.5" y="28.5" width="47" height="47" rx="11.5" fill="none" stroke="#fff" stroke-opacity=".25"/>
  <text x="50" y="57.5" text-anchor="middle" class="i">${icon}</text>
  <text x="90" y="46" class="e">${esc(eyebrow)}</text>
  <text x="90" y="70" class="t">${esc(title)}</text>
  ${link ? `<rect x="${384 - 96}" y="30" width="96" height="28" rx="14" fill="${INK}" fill-opacity=".06" stroke="${INK}" stroke-opacity=".14"/><text x="${384 - 48}" y="48.5" text-anchor="middle" class="lk">${esc(link)} ↗</text>` : ''}
  <rect x="26" y="98" width="358" height="1" fill="${INK}" fill-opacity=".07"/>
  ${lines.map((l, i) => `<text x="26" y="${128 + i * 21}" class="d">${esc(l)}</text>`).join('\n  ')}
  <g transform="translate(26 186)">${chips}</g>
  <rect class="streak" x=".5" y=".5" width="409" height="235" rx="14" fill="none" stroke="url(#st)" stroke-width="2.2" style="animation-delay:${delay}s"/>
</svg>`);
}
card('repbase.svg', {
  title: 'RepBase', eyebrow: 'DISCORD · BOT', icon: 'RB', color: A2,
  lines: ['A community I own and run, with an all-in-one', 'bot: tickets, levels, QC checks, giveaways,', 'stats and scam protection.'],
  tags: ['Node.js', 'discord.js', 'SQLite'],
});
card('language.svg', {
  title: 'Language app', eyebrow: 'WEB APP · FREE', icon: 'LA', color: GOLD, link: 'Open app',
  lines: ['A free web app for Romanian speakers learning', 'German, from first words to fluency: lessons,', 'games, listening and an AI chat partner.'],
  tags: ['HTML/CSS/JS', 'Cloudflare', 'PWA'], delay: 3.5,
});

// ── tech stack ────────────────────────────────────────────────────
{
  const items = [['JavaScript', '#e8c547'], ['Node.js', '#5fae5f'], ['Python', '#4b7fb8'], ['HTML', '#e0633e'], ['CSS', '#8c6be0'], ['discord.js', '#6f78f0'], ['SQLite', '#55a9d6'], ['Cloudflare', '#ee8a36'], ['Git', '#e5563e']];
  const ws = items.map(([t]) => t.length * 8.6 + 50), gap = 10;
  const rows = [items.slice(0, 5), items.slice(5)];
  let n = 0, k = 0;
  const pills = rows.map((row, r) => {
    const w = row.map(() => ws[n++]);
    let x = (900 - w.reduce((s, v) => s + v, 0) - gap * (row.length - 1)) / 2;
    return row.map(([t, col], i) => {
      const s = `<g class="pop" style="animation-delay:${(0.15 + k++ * 0.09).toFixed(2)}s"><g transform="translate(${x.toFixed(1)} ${4 + r * 50})"><rect width="${w[i]}" height="40" rx="12" fill="${PANEL}"/><rect width="${w[i]}" height="40" rx="12" fill="url(#sheen)"/><rect x=".5" y=".5" width="${w[i] - 1}" height="39" rx="11.5" fill="none" stroke="url(#edge)"/><circle cx="21" cy="20" r="9" fill="${col}" fill-opacity=".18"/><circle cx="21" cy="20" r="4" fill="${col}"/><text x="38" y="25" style="font:600 14px ${SANS};fill:${TEXT}">${t}</text></g></g>`;
      x += w[i] + gap; return s;
    }).join('\n  ');
  }).join('\n  ');
  out('stack.svg', `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="132" viewBox="0 0 900 132" role="img" aria-label="Tech stack: ${items.map((i) => i[0]).join(', ')}">
  ${defs()}
  <style>.pop{animation:pop .6s cubic-bezier(.22,1,.36,1) backwards}@keyframes pop{from{opacity:0;transform:translateY(10px)}}</style>
  ${panel(900, 132)}
  <g transform="translate(0 14)">${pills}</g>
</svg>`);
}

// ── footer ────────────────────────────────────────────────────────
out('footer.svg', `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="70" viewBox="0 0 900 70" role="img" aria-label="Thanks for visiting.">
  ${defs()}
  ${panel(900, 70, 12)}
  <defs><linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="${A1}" stop-opacity="0"/><stop offset=".5" stop-color="${A2}" stop-opacity=".7"/><stop offset="1" stop-color="${A1}" stop-opacity="0"/></linearGradient></defs>
  <rect x="200" y="1" width="500" height="1" fill="url(#l)"/>
  <text x="450" y="41" text-anchor="middle" style="font:500 14px ${SANS};fill:${MUTED};letter-spacing:.4px">Thanks for visiting</text>
</svg>`);

}
for (const T of Object.values(THEMES)) {
  ({ SFX, BG, PANEL, PANEL2, TEXT, MUTED, FAINT, A1, A2, INK, NAME1, NAME2, LNUM, CHIP, STREAK, GOLD, GLOW, SYN } = T);
  renderAll();
}

for (const f of readdirSync('assets')) if (f.endsWith('.svg') && !files.has(f)) unlinkSync(`assets/${f}`);
console.log('built', [...files].join(' '));
