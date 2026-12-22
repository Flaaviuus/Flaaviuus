// GitHub profile images: "network map" with trains, illustrated product scenes and motion.
// Flat transit-map method: solid colours, uniform strokes, no gradients or glow.
// Builds every image in a dark and a light theme, plus a narrow map for phones.
import { writeFileSync, readFileSync, readdirSync, unlinkSync } from 'node:fs';
const files = new Set();
// logo paths from the simple-icons package (24×24 viewBox)
const logo = (n) => readFileSync(`icons/${n}.svg`, 'utf8').match(/<path d="([^"]+)"/)[1];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const F = "Bahnschrift,'DIN Alternate','Helvetica Neue',Arial,sans-serif";
const MONO = "Consolas,'SF Mono',monospace";
const BLUE = '#2f80ed', TEAL = '#1fa58a', RED = '#e5484d', GREEN = '#2fa84f', ONYEL = '#15171b';

const THEMES = {
  dark: { sfx: '', BG: '#15171b', FG: '#f3f2ee', MUTE: '#9a9ca3', DIM: '#2a2d33', PANEL: '#1d2025', BUBBLE: '#262a31', RULE: '#2c3037', CHIPS: '#3a3e46', CHIPT: '#d6d6d2', BODY: '#c4c4bf', FRAME: '#0c0d10', BAR: '#5b606a', RAIL: '#4a4e56', SIGN: '#262a31', YEL: '#f6c400' },
  light: { sfx: '-light', BG: '#ffffff', FG: '#16181c', MUTE: '#5f636b', DIM: '#d9dbe0', PANEL: '#f2f3f5', BUBBLE: '#e4e6ea', RULE: '#dfe1e5', CHIPS: '#c4c8cf', CHIPT: '#2a2d33', BODY: '#3d4048', FRAME: '#16181c', BAR: '#b9bec6', RAIL: '#9aa0aa', SIGN: '#16181c', YEL: '#f0b400' },
};

for (const T of Object.values(THEMES)) {
  const { sfx, BG, FG, MUTE, DIM, PANEL, BUBBLE, RULE, CHIPS, CHIPT, BODY, FRAME, BAR, RAIL, SIGN, YEL } = T;
  const save = (n, svg) => { files.add(`${n}${sfx}.svg`); writeFileSync(`assets/${n}${sfx}.svg`, svg.trim() + "\n"); };
  const len = (pts) => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
  // a train shuttles start → end → start along pts; the path is relative to pts[0], where it rests without animation
  const train = (pts, c, begin, speed = 70) => {
    const rel = pts.map(([x, y]) => `${x - pts[0][0]} ${y - pts[0][1]}`);
    const dur = (len(pts) * 2 / speed + 3).toFixed(1);
    return `<g transform="translate(${pts[0][0]} ${pts[0][1]})"><g>
      <rect x="-17" y="-7" width="34" height="14" rx="7" fill="${FG}" stroke="${c}" stroke-width="3"/><rect x="5" y="-3" width="7" height="6" rx="2" fill="${c}"/>
      <animateMotion path="M${rel.join(' L')}" rotate="auto" dur="${dur}s" begin="${begin}s" repeatCount="indefinite" keyPoints="0;1;1;0;0" keyTimes="0;0.44;0.5;0.94;1" calcMode="spline" keySplines=".45 0 .55 1;0 0 1 1;.45 0 .55 1;0 0 1 1"/>
    </g></g>`;
  };
  const pulse = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${FG}" stroke-width="2" opacity="0"><animate attributeName="r" values="${r};${r * 2}" dur="2.6s" repeatCount="indefinite"/><animate attributeName="opacity" values=".6;0" dur="2.6s" repeatCount="indefinite"/></circle>`;
  const hubMark = (x, y, s = 1) => `${pulse(x, y, 26 * s)}<circle cx="${x}" cy="${y}" r="${30 * s}" fill="${FG}"/><circle cx="${x}" cy="${y}" r="${21 * s}" fill="${BG}"/><text x="${x}" y="${y + 7.5 * s}" text-anchor="middle" style="font:700 ${22 * s}px ${F};fill:${FG}">F</text>`;
  const status = (x, y, s = 1) => `<circle cx="${x + 7 * s}" cy="${y - 5 * s}" r="${6 * s}" fill="${GREEN}"/><circle cx="${x + 7 * s}" cy="${y - 5 * s}" r="${6 * s}" fill="none" stroke="${GREEN}" stroke-width="2" opacity="0"><animate attributeName="r" values="${6 * s};${15 * s}" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values=".8;0" dur="2s" repeatCount="indefinite"/></circle>
    <text x="${x + 24 * s}" y="${y}" style="font:400 ${15 * s}px ${F};fill:${MUTE}">Currently building</text>
    <text x="${x + 24 * s}" y="${y + 24 * s}" style="font:700 ${18 * s}px ${F};fill:${FG}">New RepBase bot features</text>`;

  // ── 1a. hero: animated network map (wide) ───────────────────────
  {
    const W = 1200, H = 580, hub = [600, 310];
    const lines = [
      { c: BLUE, pts: [hub, [600, 180], [710, 70], [1010, 70]], st: [['Tickets', 1, 0.5, 'l'], ['Levels', 2, 0.5, 'l'], ['QC checks', 3, 0.2, 'b'], ['Giveaways', 3, 0.5, 't'], ['Anti-scam', 3, 0.8, 'b']], end: ['RepBase', 'r'] },
      { c: YEL, pts: [hub, [770, 310], [880, 200], [1110, 200]], st: [['Lessons', 1, 0.55, 'b'], ['Games', 2, 0.5, 'r'], ['Listening', 3, 0.28, 'b'], ['AI chat', 3, 0.62, 't']], end: ['Language app', 'b'] },
      { c: TEAL, pts: [hub, [600, 420], [700, 520], [1060, 520]], st: [['JavaScript', 1, 0.5, 'r'], ['Node.js', 2, 0.5, 'r'], ['Python', 3, 0.16, 't'], ['SQLite', 3, 0.43, 't'], ['Cloudflare', 3, 0.7, 't']], end: ['Git', 'r'] },
      { c: RED, pts: [hub, [440, 310], [330, 420], [330, 520]], st: [['discord.js', 1, 0.5, 't'], ['HTML/CSS', 2, 0.5, 'l']], end: ['Join the server', 'l'] },
    ];
    const at = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const lab = (x, y, t, side, size = 16, w = 500) => {
      const o = { r: [16, 6, 'start'], l: [-16, 6, 'end'], t: [0, -16, 'middle'], b: [0, 28, 'middle'] }[side];
      return `<text x="${x + o[0]}" y="${y + o[1]}" text-anchor="${o[2]}" style="font:${w} ${size}px ${F};fill:${FG}">${esc(t)}</text>`;
    };
    let tracks = '', stations = '', trains = '';
    lines.forEach((L, li) => {
      tracks += `<polyline points="${L.pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${L.c}" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/>`;
      for (const [t, seg, f, side] of L.st) { const [x, y] = at(L.pts[seg - 1], L.pts[seg], f); stations += `<circle cx="${x}" cy="${y}" r="7.5" fill="${BG}" stroke="${FG}" stroke-width="3.5"/>${lab(x, y, t, side)}`; }
      const e = L.pts.at(-1); stations += `<circle cx="${e[0]}" cy="${e[1]}" r="12" fill="${BG}" stroke="${L.c}" stroke-width="6"/>${lab(e[0], e[1], L.end[0], L.end[1], 19, 700)}`;
      trains += train(L.pts, L.c, (li * 1.3).toFixed(1));
    });
    save('hero', `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Network map of Flavius: lines to RepBase, the language app, the tech stack and the Discord server. Currently building new RepBase bot features.">
  <rect width="${W}" height="${H}" rx="16" fill="${BG}"/>
  <text x="44" y="96" style="font:700 68px ${F};fill:${FG};letter-spacing:-1px">Flavius</text>
  <text x="46" y="130" style="font:400 18px ${F};fill:${MUTE}">Web apps · Discord bots · Community</text>
  <rect x="46" y="150" width="60" height="5" rx="2.5" fill="${YEL}"/><rect x="112" y="150" width="30" height="5" rx="2.5" fill="${BLUE}"/><rect x="148" y="150" width="16" height="5" rx="2.5" fill="${TEAL}"/>
  ${tracks}
  ${trains}
  ${stations}
  ${hubMark(...hub)}
  ${status(46, 206)}
</svg>`);
  }

  // ── 1b. hero for phones: one strip per line, big labels ─────────
  {
    const W = 600, rowH = 132, top = 296, H = top + 4 * rowH + 20, tx = 60, ex = 548;
    const rows = [
      [BLUE, 'RepBase', ['Tickets', 'Levels', 'QC checks']],
      [YEL, 'Language app', ['Lessons', 'Games', 'AI chat']],
      [TEAL, 'Tech stack', ['JavaScript', 'Node.js', 'Python']],
      [RED, 'Join the server', ['discord.js']],
    ];
    let g = `<rect x="${tx - 7}" y="${top - 40}" width="14" height="${3 * rowH + 40 + 50}" rx="7" fill="${RAIL}"/>`;
    rows.forEach(([c, end, st], i) => {
      const y = top + 50 + i * rowH;
      g += `<path d="M${tx} ${y - 40}v20a20 20 0 0 0 20 20H${ex}" fill="none" stroke="${c}" stroke-width="14" stroke-linecap="round"/>`;
      g += train([[tx + 30, y], [ex, y]], c, (i * 1.1).toFixed(1), 60);
      st.forEach((s, k) => { const x = tx + 90 + k * ((ex - tx - 150) / Math.max(st.length - 1, 1)) * (st.length > 1 ? 1 : 0); g += `<circle cx="${x}" cy="${y}" r="9" fill="${BG}" stroke="${FG}" stroke-width="4"/><text x="${x}" y="${y + 38}" text-anchor="middle" style="font:500 21px ${F};fill:${FG}">${esc(s)}</text>`; });
      g += `<circle cx="${ex}" cy="${y}" r="14" fill="${BG}" stroke="${c}" stroke-width="7"/><text x="${ex + 14}" y="${y - 26}" text-anchor="end" style="font:700 25px ${F};fill:${FG}">${esc(end)}</text>`;
    });
    save('hero-m', `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Network map of Flavius: lines to RepBase, the language app, the tech stack and the Discord server.">
  <rect width="${W}" height="${H}" rx="16" fill="${BG}"/>
  <text x="34" y="86" style="font:700 66px ${F};fill:${FG};letter-spacing:-1px">Flavius</text>
  <text x="36" y="122" style="font:400 21px ${F};fill:${MUTE}">Web apps · Discord bots · Community</text>
  ${status(36, 166, 1.15)}
  ${g}
  ${hubMark(tx, top - 40, 0.9)}
</svg>`);
  }

  // shared bits for the project panels
  const chip = (x, y, t) => { const w = t.length * 8.6 + 26; return [`<rect x="${x}" y="${y}" width="${w}" height="30" rx="15" fill="none" stroke="${CHIPS}" stroke-width="1.5"/><text x="${x + w / 2}" y="${y + 20}" text-anchor="middle" style="font:400 14px ${MONO};fill:${CHIPT}">${esc(t)}</text>`, w]; };
  const chips = (x, y, ts) => { let o = '', cx = x; for (const t of ts) { const [s, w] = chip(cx, y, t); o += s; cx += w + 8; } return o; };
  const textBlock = (x, { badge, color, eyebrow, title, lines, tags, button }) => {
    const on = color === YEL ? ONYEL : '#fff', bw = button.length * 11 + 56, by = 178 + lines.length * 28;
    return `
  <circle cx="${x + 18}" cy="62" r="18" fill="${color}"/><text x="${x + 18}" y="69" text-anchor="middle" style="font:700 18px ${F};fill:${on}">${badge}</text>
  <text x="${x + 48}" y="68" style="font:600 15px ${F};fill:${MUTE}">${eyebrow}</text>
  <text x="${x}" y="136" style="font:700 44px ${F};fill:${FG};letter-spacing:-.5px">${esc(title)}</text>
  ${lines.map((l, i) => `<text x="${x}" y="${178 + i * 28}" style="font:400 19px ${F};fill:${BODY}">${esc(l)}</text>`).join('')}
  ${chips(x, by + 14, tags)}
  <rect x="${x}" y="${by + 68}" width="${bw}" height="44" rx="22" fill="${color}"/>
  <text x="${x + bw / 2}" y="${by + 96}" text-anchor="middle" style="font:700 17px ${F};fill:${on}">${esc(button)}  →</text>`;
  };

  // ── 2. RepBase panel with a live bot chat (texts as the bot writes them) ──
  {
    const W = 900, H = 400;
    const msgs = [
      [TEAL, 'Ticket closed', 'Saving the conversation…'],
      [BLUE, 'Level up!', 'Reward unlocked'],
      [GREEN, 'QC: green light', 'Looks good, ship it.'],
      [RED, 'Scam message removed', 'Never share passwords or payment details.'],
    ];
    const cyc = 12;
    const kf = msgs.map((_, i) => { const a = ((0.6 + i * 1.6) / cyc * 100).toFixed(1), b = (+a + 4).toFixed(1); return `@keyframes m${i}{0%,${a}%{opacity:0;transform:translateY(14px)}${b}%,90%{opacity:1;transform:none}96%,100%{opacity:0;transform:none}}.m${i}{animation:m${i} ${cyc}s ease-out infinite}`; }).join('\n');
    const cx = 470, cw = 400;
    const chat = msgs.map(([c, h, d], i) => {
      const y = 84 + i * 74;
      return `<g class="m${i}"><circle cx="${cx + 30}" cy="${y + 14}" r="14" fill="${BLUE}"/><text x="${cx + 30}" y="${y + 19}" text-anchor="middle" style="font:700 11px ${F};fill:#fff">RB</text>
      <text x="${cx + 54}" y="${y + 9}" style="font:700 14px ${F};fill:${FG}">RepBase</text><rect x="${cx + 118}" y="${y - 3}" width="30" height="15" rx="3" fill="${BLUE}"/><text x="${cx + 133}" y="${y + 8.5}" text-anchor="middle" style="font:700 9px ${F};fill:#fff">BOT</text>
      <rect x="${cx + 54}" y="${y + 18}" width="${cw - 76}" height="44" rx="6" fill="${BUBBLE}"/><rect x="${cx + 54}" y="${y + 18}" width="4" height="44" rx="2" fill="${c}"/>
      <text x="${cx + 68}" y="${y + 36}" style="font:700 14px ${F};fill:${FG}">${esc(h)}</text><text x="${cx + 68}" y="${y + 54}" style="font:400 13px ${F};fill:${MUTE}">${esc(d)}</text></g>`;
    }).join('\n    ');
    save('line-repbase', `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="RepBase: a Discord community I own and run, with an all-in-one bot. Join the server.">
  <style>${kf}</style>
  <rect width="${W}" height="${H}" rx="16" fill="${BG}"/>
  <rect x="0" y="0" width="10" height="${H}" rx="5" fill="${BLUE}"/>
  ${textBlock(44, { badge: 'R', color: BLUE, eyebrow: 'RepBase line', title: 'RepBase', lines: ['A Discord community I own and run,', 'with an all-in-one bot that does', 'tickets, levels, QC checks and more.'], tags: ['Node.js', 'discord.js', 'SQLite'], button: 'Join the server' })}
  <rect x="${cx}" y="34" width="${cw}" height="${H - 68}" rx="12" fill="${PANEL}"/>
  <text x="${cx + 20}" y="62" style="font:600 15px ${F};fill:${MUTE}"># general</text>
  <rect x="${cx}" y="74" width="${cw}" height="1" fill="${RULE}"/>
  ${chat}
</svg>`);
  }

  // ── 3. Language app panel: a phone showing a real exercise ───────
  {
    const W = 900, H = 400, px = 120, py = 26, pw = 220, ph = 348;
    const lv = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const lx = px + 26, step = (pw - 52) / 5, ly = py + 86;
    const levels = `<rect x="${lx}" y="${ly - 2.5}" width="${step * 5}" height="5" fill="${YEL}"/>` + lv.map((l, i) => `<circle cx="${lx + i * step}" cy="${ly}" r="6" fill="${PANEL}" stroke="${YEL}" stroke-width="3"/><text x="${lx + i * step}" y="${ly + 22}" text-anchor="middle" style="font:600 10px ${F};fill:${MUTE}">${l}</text>`).join('');
    const mini = `<g transform="translate(${lx} ${ly})"><rect x="-11" y="-6" width="22" height="12" rx="6" fill="${FG}" stroke="${PANEL}" stroke-width="2"/><animateTransform attributeName="transform" type="translate" values="${lx} ${ly};${lx + step * 2} ${ly};${lx + step * 2} ${ly};${lx + step * 5} ${ly};${lx + step * 5} ${ly}" keyTimes="0;.25;.45;.75;1" dur="9s" repeatCount="indefinite"/></g>`;
    const opt = (y, word, good) => `<rect x="${px + 22}" y="${y}" width="${pw - 44}" height="34" rx="9" fill="${BUBBLE}" ${good ? 'class="ok"' : ''}/><text x="${px + 40}" y="${y + 23}" ${good ? 'class="okt"' : ''} style="font:600 16px ${F};fill:${FG}">${word}</text>${good ? `<text x="${px + pw - 40}" y="${y + 23}" text-anchor="middle" class="tick" style="font:700 16px ${F};fill:#fff">✓</text>` : ''}`;
    save('line-language', `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Language app: a free web app for Romanian speakers learning German, from first words to fluency. Open the app.">
  <style>
    .ok{animation:ok 9s ease infinite}@keyframes ok{0%,30%{fill:${BUBBLE}}36%,88%{fill:${GREEN}}96%,100%{fill:${BUBBLE}}}
    .okt{animation:okt 9s ease infinite}@keyframes okt{0%,30%{fill:${FG}}36%,88%{fill:#fff}96%,100%{fill:${FG}}}
    .tick{animation:tk 9s ease infinite}@keyframes tk{0%,32%{opacity:0}38%,88%{opacity:1}96%,100%{opacity:0}}
    .ai{animation:ai 9s ease infinite}@keyframes ai{0%,48%{opacity:0;transform:translateY(10px)}54%,88%{opacity:1;transform:none}96%,100%{opacity:0}}
    .dot{animation:dt 1.2s ease-in-out infinite}@keyframes dt{30%{transform:translateY(-4px)}}
  </style>
  <rect width="${W}" height="${H}" rx="16" fill="${BG}"/>
  <rect x="${W - 10}" y="0" width="10" height="${H}" rx="5" fill="${YEL}"/>
  <rect x="${px - 10}" y="${py - 10}" width="${pw + 20}" height="${ph + 20}" rx="34" fill="${FRAME}"/>
  <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="26" fill="${PANEL}"/>
  <rect x="${px}" y="${py}" width="${pw}" height="54" rx="26" fill="${YEL}"/><rect x="${px}" y="${py + 28}" width="${pw}" height="26" fill="${YEL}"/>
  <rect x="${px + pw / 2 - 30}" y="${py + 8}" width="60" height="8" rx="4" fill="${FRAME}"/>
  <text x="${px + 22}" y="${py + 42}" style="font:700 15px ${F};fill:${ONYEL}">Articles</text>
  ${levels}
  ${mini}
  <text x="${px + 22}" y="${py + 142}" style="font:400 13px ${F};fill:${MUTE}">Choose the article</text>
  <text x="${px + 22}" y="${py + 172}" style="font:700 24px ${F};fill:${FG}">___ Hund</text>
  ${opt(py + 186, 'die', false)}${opt(py + 226, 'der', true)}${opt(py + 266, 'das', false)}
  <g class="ai"><rect x="${px + 22}" y="${py + 308}" width="96" height="28" rx="14" fill="${BUBBLE}"/>${[0, 1, 2].map((i) => `<circle class="dot" style="animation-delay:${i * 0.15}s" cx="${px + 48 + i * 16}" cy="${py + 322}" r="4" fill="${FG}"/>`).join('')}<text x="${px + 128}" y="${py + 327}" style="font:600 12px ${F};fill:${MUTE}">AI partner</text></g>
  ${textBlock(440, { badge: 'L', color: YEL, eyebrow: 'Language line', title: 'Language app', lines: ['A free web app for Romanian speakers', 'learning German, from first words to', 'fluency, with an AI chat partner.'], tags: ['HTML/CSS/JS', 'Cloudflare', 'PWA'], button: 'Open the app' })}
</svg>`);
  }

  // ── 4. tech stack as a train ────────────────────────────────────
  {
    const W = 900, H = 168;
    const cars = [['JavaScript', '#f7df1e', 'javascript'], ['Node.js', '#5fa04e', 'nodedotjs'], ['Python', '#4b8bbe', 'python'], ['HTML', '#e34f26', 'html5'], ['CSS', '#2f80ed', 'css3'], ['discord.js', '#5865f2', 'discord'], ['SQLite', '#4ea7d8', 'sqlite'], ['Cloudflare', '#f38020', 'cloudflare'], ['Git', '#f05032', 'git']];
    const cw = 82, gap = 6, y = 70;
    let x = 22;
    const loco = `<g><path d="M${x + 76} ${y + 60}V${y + 14}a14 14 0 0 0-14-14H${x + 16}L${x} ${y + 22}V${y + 60}z" fill="${FG}"/><rect x="${x + 36}" y="${y + 12}" width="26" height="18" rx="3" fill="${BG}"/><rect x="${x + 4}" y="${y + 40}" width="8" height="6" rx="2" fill="${YEL}"/><text x="${x + 27}" y="${y + 50}" text-anchor="middle" style="font:700 16px ${F};fill:${BG}">F</text></g>`;
    const lw = [x + 20, x + 60];
    x += 76 + gap;
    const wheels = [...lw];
    const body = cars.map(([t, c, ic]) => {
      const s = `<g class="bob" style="animation-delay:-${(x % 7) / 10}s"><rect x="${x}" y="${y}" width="${cw}" height="60" rx="8" fill="${PANEL}" stroke="${c}" stroke-width="2.5"/><rect x="${x + 8}" y="${y + 8}" width="${cw - 16}" height="6" rx="3" fill="${c}" fill-opacity=".85"/>
      <g transform="translate(${x + cw / 2 - 17} ${y + 19}) scale(1.4167)"><title>${t}</title><path d="${logo(ic)}" fill="${c}"/></g></g>`;
      wheels.push(x + 18, x + cw - 18); x += cw + gap; return s;
    }).join('');
    save('stack-train', `
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Tech stack: ${cars.map((c) => c[0]).join(', ')}">
  <style>
    .sl{animation:sl 1s linear infinite}@keyframes sl{from{transform:translateX(-30px)}to{transform:none}}
    .bob{animation:bob .9s ease-in-out infinite}@keyframes bob{50%{transform:translateY(-1.5px)}}
    .wh{animation:wh .8s linear infinite reverse;transform-box:fill-box;transform-origin:center}@keyframes wh{to{transform:rotate(360deg)}}
  </style>
  <rect width="${W}" height="${H}" rx="16" fill="${BG}"/>
  <text x="24" y="44" style="font:600 15px ${F};fill:${MUTE}">Stack line · now boarding</text>
  <g class="sl">${Array.from({ length: 34 }, (_, i) => `<rect x="${i * 30}" y="${y + 74}" width="16" height="6" rx="2" fill="${DIM}"/>`).join('')}</g>
  <rect x="0" y="${y + 70}" width="${W}" height="4" fill="${RAIL}"/>
  ${loco}${body}
  ${wheels.map((wx) => `<g class="wh"><circle cx="${wx}" cy="${y + 64}" r="7" fill="${BG}" stroke="${MUTE}" stroke-width="3"/><rect x="${wx - 1}" y="${y + 58}" width="2" height="12" fill="${MUTE}"/></g>`).join('')}
</svg>`);
  }

  // ── 5. footer: platform sign ────────────────────────────────────
  save('end-sign', `
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="120" viewBox="0 0 900 120" role="img" aria-label="End of the line. Thanks for visiting.">
  <rect width="900" height="120" rx="16" fill="${BG}"/>
  <rect x="26" y="26" width="848" height="68" rx="10" fill="${SIGN}"/>
  <text x="54" y="58" style="font:400 15px ${F};fill:#a7aab1">End of the line</text>
  <text x="54" y="82" style="font:700 22px ${F};fill:#fff">Thanks for visiting</text>
  ${[BLUE, YEL, TEAL, RED].map((c, i) => `<circle cx="${700 + i * 40}" cy="60" r="13" fill="${c}"/>`).join('')}
</svg>`);
}
// remove images from earlier designs
for (const f of readdirSync('assets')) if (!files.has(f)) unlinkSync(`assets/${f}`);
console.log(`built ${files.size} images`);
