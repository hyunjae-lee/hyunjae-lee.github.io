/**
 * Certificate-automation (SSL Manager) diagrams — layout and copy.
 *
 * Korean and English copy sit side by side in `T` so the two renders can never
 * drift apart; every diagram is one fixed-size SVG canvas, so both languages
 * share identical geometry. Rendered by `build.mjs` (npm run diagrams).
 *
 * Public-safe by construction: no hostnames, IPs, counts, or rule details.
 */

const C = {
  ink: '#18181b',
  ink2: '#52525b',
  ink3: '#a1a1aa',
  line: '#d4d4d8',
  paper: '#ffffff',
  soft: '#f4f4f5',
  blue: '#1d4ed8',
  blueBg: '#eff4ff',
  blueBd: '#9db5ef',
  green: '#0f766e',
  greenBg: '#ecf8f5',
  greenBd: '#8fd0c1',
  amber: '#b45309',
  amberBg: '#fff7ea',
  amberBd: '#e5b36a',
  violet: '#6d28d9',
  violetBg: '#f4efff',
  violetBd: '#c4b0f2',
};

const T = {
  ko: {
    org: 'KAIST 정보보안팀 · SSL Manager',
    arch: {
      title: '전체 구조 — 모든 연결은 서버에서 먼저 시작한다',
      sub: '개인키는 서버를 떠나지 않고, 포털은 서버 안으로 들어가지 않는다',
      portal: '관리 포털',
      portalTag: '정보보안팀 전용 · 기관 SSO',
      p1: '화면 · API',
      p2: '스케줄러 — 6시간마다 외부 점검',
      p3: 'DB — 상태만 저장, 비밀 없음',
      dns: '위임 DNS (DMZ)',
      dnsSub: '인증 전용 서브존 · TXT만 기록',
      dnsFoot: 'DNS-01을 고른 서버만 사용',
      server: '학내 웹서버',
      serverSub: '밖에서 들어오는 관리 경로 없음',
      tracer: 'tracer',
      tracerSub: '주 1회 실행 후 종료',
      client: 'certbot · simple-acme',
      clientSub: '발급 도구',
      web: '웹서버',
      webSub: 'nginx · apache · IIS',
      key: '개인키 · 인증서',
      keySub: '서버 안에서 만들고, 밖으로 나가지 않음',
      le: "Let's Encrypt",
      leSub: '공인 인증기관 · 서명만',
      waf: '앞단 WAF',
      wafSub: '확인 경로(80번 포트)만 원본으로',
      a1: '① 주 1회 보고',
      a1s: '서버 → 포털 · 443',
      a2: '② 발급 주문',
      a3: '③ 소유 확인 · 80번 포트',
      a3s: 'HTTP-01 (기본)',
      a4: '④ 6시간마다 밖에서 확인',
      a4s: '공개된 HTTPS로만 접속',
      a5: 'TXT 기록 · 삭제',
      a6: 'TXT 조회 · 53',
      a6s: 'DNS-01 (선택)',
      legend: [
        ['blue', '서버가 시작하는 연결'],
        ['green', '인증서 발급'],
        ['amber', '소유 확인'],
        ['dash', '포털의 외부 확인 (읽기만)'],
      ],
    },
    weekly: {
      title: 'tracer는 매주 이 순서로 일하고 종료한다',
      sub: '사람 손은 최초 설치 한 번 · 그다음은 매주 자동',
      portal: '관리 포털',
      le: "Let's Encrypt",
      steps: [
        ['1', '포털에 문의', '도메인 · 최신 버전'],
        ['2', '자기 갱신', '해시 대조 · 실행 시험 · 교체'],
        ['3', '사전 점검', '웹서버 · 확인 경로'],
        ['4', '인증서 갱신', '만료 30일 이내만'],
        ['5', '실제 값 확인', '웹서버가 쓰는 인증서'],
        ['6', '포털에 보고', '상태 · 실패 사유'],
      ],
      ask: '무엇을 할까?',
      report: '결과 보고',
      issue: '발급',
      end: '종료 → 일주일 뒤 다시',
      clocksTitle: '두 개의 주기',
      srv: '서버',
      srvNote: '주 1회 스스로 보고',
      ptl: '포털',
      ptlNote: '6시간마다 밖에서 확인',
      stale: '10일간 보고 없음 → 「보고 끊김」 경고',
      staleSub: '인증서가 만료되기 전에, 갱신하는 쪽이 멈춘 것을 먼저 잡는다',
      days: ['0일', '7일', '10일', '14일'],
    },
    valid: {
      title: '소유 확인은 두 가지 — 대부분은 HTTP-01, 닫힌 서버만 DNS-01',
      sub: '어느 쪽이든 개인키는 서버 안에 있고, DNS 쓰기 권한은 서버에 나눠 주지 않는다',
      h1: 'HTTP-01 · 기본',
      h1s: '인터넷에 공개된 홈페이지',
      h2: 'DNS-01 · 선택',
      h2s: '80번 포트를 열 수 없는 서버 · Windows(IIS)',
      le: "Let's Encrypt",
      waf: '앞단 WAF',
      wafSub: '확인 경로만 원본으로',
      server: '웹서버 (tracer)',
      portal: '관리 포털',
      dns: '위임 DNS (DMZ)',
      dnsSub: '인증 전용 서브존',
      h1a: '① 발급 주문 · 443',
      h1b: '② 확인 요청',
      h1c: '확인 토큰 응답',
      h1note: '서버로 들어오는 연결 = 80번 포트 확인 한 가지',
      h2a: '① 발급 주문 · 443',
      h2b: '② 기록 요청 — 이 서버의 도메인인가?',
      h2bs: '이 서버의 도메인인가?',
      h2c: '③ TXT 기록',
      h2d: '④ TXT 조회 · 53',
      h2e: '⑤ 발급 → ⑥ 값 삭제',
      h2note: '서버로 들어오는 연결 없음',
      cname: '기관 DNS에는 서버마다 CNAME 한 줄만 (최초 1회)',
      cnameEx: '_acme-challenge.<서버> → <서버>.<위임 서브존>',
    },
  },
  en: {
    org: 'KAIST Information Security Team · SSL Manager',
    arch: {
      title: 'Architecture — every connection starts from the server',
      sub: 'Private keys never leave the server, and the portal never reaches into it',
      portal: 'Management portal',
      portalTag: 'Security team only · institutional SSO',
      p1: 'UI · API',
      p2: 'Scheduler — external check every 6 h',
      p3: 'DB — state only, no secrets',
      dns: 'Delegated DNS (DMZ)',
      dnsSub: 'Validation-only subzone · TXT writes only',
      dnsFoot: 'Used only by servers on DNS-01',
      server: 'Campus web server',
      serverSub: 'No inbound management path',
      tracer: 'tracer',
      tracerSub: 'Runs weekly, then exits',
      client: 'certbot · simple-acme',
      clientSub: 'ACME client',
      web: 'Web server',
      webSub: 'nginx · apache · IIS',
      key: 'Private key · certificate',
      keySub: 'Generated on the server, never leaves it',
      le: "Let's Encrypt",
      leSub: 'Public CA · signs only',
      waf: 'Front-end WAF',
      wafSub: 'Passes the port 80 check to origin',
      a1: '① Weekly report',
      a1s: 'server → portal · 443',
      a2: '② Order',
      a3: '③ Ownership check · port 80',
      a3s: 'HTTP-01 (default)',
      a4: '④ Checked from outside every 6 h',
      a4s: 'Public HTTPS only',
      a5: 'Write · delete TXT',
      a6: 'Query TXT · 53',
      a6s: 'DNS-01 (opt-in)',
      legend: [
        ['blue', 'Connections the server starts'],
        ['green', 'Certificate issuance'],
        ['amber', 'Ownership check'],
        ['dash', 'Portal checks from outside (read-only)'],
      ],
    },
    weekly: {
      title: 'What tracer does every week, then exits',
      sub: 'A person is needed once, at install — after that it runs weekly on its own',
      portal: 'Management portal',
      le: "Let's Encrypt",
      steps: [
        ['1', 'Ask the portal', 'Domains · latest version'],
        ['2', 'Update itself', 'Hash check · test run · swap'],
        ['3', 'Pre-flight', 'Web server · check path'],
        ['4', 'Renew', 'Only within 30 days'],
        ['5', 'Read what’s served', 'Cert the web server uses'],
        ['6', 'Report', 'Status · failure reason'],
      ],
      ask: 'What should I do?',
      report: 'Report',
      issue: 'Issue',
      end: 'Exit → again next week',
      clocksTitle: 'Two clocks',
      srv: 'Server',
      srvNote: 'Reports on its own, weekly',
      ptl: 'Portal',
      ptlNote: 'Checks from outside every 6 h',
      stale: 'No report for 10 days → “reporting stopped” alert',
      staleSub: 'Catches the renewer stopping before any certificate expires',
      days: ['day 0', 'day 7', 'day 10', 'day 14'],
    },
    valid: {
      title: 'HTTP-01 for most servers, DNS-01 for closed ones',
      sub: 'Either way the private key stays on the server, and no server gets DNS write credentials',
      h1: 'HTTP-01 · default',
      h1s: 'Websites open to the internet',
      h2: 'DNS-01 · opt-in',
      h2s: 'Servers that can’t open port 80 · Windows (IIS)',
      le: "Let's Encrypt",
      waf: 'Front-end WAF',
      wafSub: 'Check path → origin',
      server: 'Web server (tracer)',
      portal: 'Management portal',
      dns: 'Delegated DNS (DMZ)',
      dnsSub: 'Validation-only subzone',
      h1a: '① Order · 443',
      h1b: '② Check request',
      h1c: 'Token response',
      h1note: 'Only inbound connection: the port 80 check',
      h2a: '① Order · 443',
      h2b: '② Ask to write — is it the server’s own domain?',
      h2bs: 'Is this the server’s own domain?',
      h2c: '③ Write TXT',
      h2d: '④ Query TXT · 53',
      h2e: '⑤ Issue → ⑥ delete value',
      h2note: 'No inbound connection to the server',
      cname: 'Institutional DNS gets one CNAME per server (once)',
      cnameEx: '_acme-challenge.<server> → <server>.<delegated subzone>',
    },
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function page(w, h, svg) {
  return `<!doctype html><meta charset="utf-8"><style>
  @page { size: ${w}px ${h}px; margin: 0; }
  html, body { margin: 0; background: #fff; }
  svg { display: block; }
  text { font-family: 'Noto Sans KR', 'Malgun Gothic', 'Segoe UI', system-ui, sans-serif; fill: ${C.ink}; }
  .t1 { font-size: 34px; font-weight: 700; letter-spacing: -0.5px; }
  .t2 { font-size: 18px; fill: ${C.ink2}; }
  .org { font-size: 14px; font-weight: 600; fill: ${C.ink3}; letter-spacing: 0.3px; }
  .bt { font-size: 22px; font-weight: 700; }
  .bs { font-size: 15px; fill: ${C.ink2}; }
  .lb { font-size: 16px; font-weight: 700; }
  .ls { font-size: 14px; fill: ${C.ink2}; }
  .mono { font-family: Consolas, 'D2Coding', monospace; }
</style><body><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>${['ink', 'blue', 'green', 'amber', 'violet']
    .map(
      (k) =>
        `<marker id="m-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="${C[k === 'ink' ? 'ink2' : k]}"/></marker>`
    )
    .join('')}</defs>
<rect width="${w}" height="${h}" fill="#fff"/>
${svg}
</svg></body>`;
}

const box = (x, y, w, h, tone = 'plain', r = 12) => {
  const [bg, bd] =
    tone === 'blue' ? [C.blueBg, C.blueBd]
    : tone === 'green' ? [C.greenBg, C.greenBd]
    : tone === 'amber' ? [C.amberBg, C.amberBd]
    : tone === 'violet' ? [C.violetBg, C.violetBd]
    : tone === 'soft' ? [C.soft, C.line]
    : [C.paper, C.line];
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" stroke="${bd}" stroke-width="1.6"/>`;
};
const txt = (x, y, s, cls, anchor = 'start', extra = '') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}" ${extra}>${esc(s)}</text>`;
const col = (tone) => (tone === 'ink' ? C.ink2 : C[tone]);
const path = (d, tone = 'ink', { dash = false, w = 2.2, end = true, start = false } = {}) =>
  `<path d="${d}" fill="none" stroke="${col(tone)}" stroke-width="${w}"${dash ? ' stroke-dasharray="9 7"' : ''}${
    end ? ` marker-end="url(#m-${tone})"` : ''
  }${start ? ` marker-start="url(#m-${tone})"` : ''}/>`;
/** A label that knocks out the wire behind it. */
const tag = (x, y, s, tone, anchor = 'middle', sub) => {
  const width = Math.max(String(s).length, sub ? String(sub).length * 0.85 : 0) * 13 + 28;
  const x0 = anchor === 'middle' ? x - width / 2 : anchor === 'end' ? x - width : x;
  const hh = sub ? 50 : 30;
  return `<rect x="${x0}" y="${y - 21}" width="${width}" height="${hh}" rx="6" fill="#fff"/>` +
    `<text x="${x}" y="${y}" class="lb" text-anchor="${anchor}" style="fill:${col(tone)}">${esc(s)}</text>` +
    (sub ? `<text x="${x}" y="${y + 21}" class="ls" text-anchor="${anchor}">${esc(sub)}</text>` : '');
};

function header(L, t, s, H) {
  return txt(48, 58, t, 't1') + txt(48, 92, s, 't2') + txt(1552, H - 18, L.org, 'org', 'end');
}

/* ---------------------------------------------------------------- arch */
export function arch(lang) {
  const L = T[lang];
  const a = L.arch;
  const W = 1600, H = 960;
  let g = header(L, a.title, a.sub, H);

  // Portal
  g += box(48, 150, 420, 330, 'violet');
  g += txt(76, 196, a.portal, 'bt') + txt(76, 224, a.portalTag, 'bs');
  [a.p1, a.p2, a.p3].forEach((s, i) => {
    g += box(76, 250 + i * 72, 364, 56, 'plain', 8) + txt(96, 285 + i * 72, s, 'bs', 'start', 'style="fill:#18181b;font-weight:600"');
  });

  // Delegated DNS
  g += box(48, 660, 420, 170, 'amber');
  g += txt(76, 710, a.dns, 'bt') + txt(76, 740, a.dnsSub, 'bs') + txt(76, 800, a.dnsFoot, 'bs', 'start', 'style="font-weight:600;fill:#b45309"');

  // Server
  g += `<rect x="650" y="150" width="480" height="520" rx="14" fill="#fff" stroke="${C.ink}" stroke-width="2.4"/>`;
  g += txt(678, 196, a.server, 'bt') + txt(678, 224, a.serverSub, 'bs', 'start', 'style="fill:#b91c1c;font-weight:600"');
  g += box(678, 250, 424, 96, 'blue') + txt(702, 290, a.tracer, 'bt', 'start', `style="fill:${C.blue}"`) + txt(702, 322, a.tracerSub, 'bs');
  g += box(678, 366, 204, 100, 'soft', 8) + txt(780, 408, a.client, 'bs', 'middle', 'style="fill:#18181b;font-weight:700"') + txt(780, 436, a.clientSub, 'bs', 'middle');
  g += box(898, 366, 204, 100, 'soft', 8) + txt(1000, 408, a.web, 'bs', 'middle', 'style="fill:#18181b;font-weight:700"') + txt(1000, 436, a.webSub, 'bs', 'middle');
  g += box(678, 486, 424, 156, 'green') + txt(702, 530, a.key, 'bt', 'start', `style="fill:${C.green}"`) + txt(702, 562, a.keySub, 'bs');
  g += `<g transform="translate(1040 520)"><rect x="0" y="10" width="34" height="26" rx="4" fill="${C.green}"/><path d="M6 10 v-8 a11 11 0 0 1 22 0 v8" fill="none" stroke="${C.green}" stroke-width="4"/></g>`;

  // Let's Encrypt
  g += box(1272, 150, 280, 150, 'green');
  g += txt(1412, 212, a.le, 'bt', 'middle') + txt(1412, 244, a.leSub, 'bs', 'middle');

  // WAF
  g += box(1272, 430, 280, 150, 'plain');
  g += txt(1412, 492, a.waf, 'bt', 'middle') + txt(1412, 524, a.wafSub, 'bs', 'middle');

  // ① tracer → portal
  g += path('M676,298 L472,298', 'blue', { w: 3 });
  g += tag(572, 256, a.a1, 'blue', 'middle', a.a1s);
  // ② server → LE
  g += path('M1132,262 L1268,262', 'green', { w: 3 });
  g += tag(1200, 205, a.a2, 'green', 'middle', '443');
  // ③ LE → WAF → server (HTTP-01)
  g += path('M1412,302 L1412,426', 'amber', { w: 2.6 });
  g += path('M1270,505 L1134,505', 'amber', { w: 2.6 });
  g += tag(1412, 366, a.a3, 'amber', 'middle', a.a3s);
  // ④ portal external check (dashed)
  g += path('M470,440 L600,440 L600,710 L1412,710 L1412,584', 'ink', { dash: true, w: 2 });
  g += tag(1000, 710, a.a4, 'ink', 'middle', a.a4s);
  // DNS-01: portal → DNS, LE → DNS
  g += path('M150,482 L150,656', 'amber', { w: 2.4 });
  g += tag(150, 572, a.a5, 'amber', 'middle');
  g += path('M1554,240 L1578,240 L1578,890 L258,890 L258,834', 'amber', { w: 2.4, dash: false });
  g += tag(900, 890, a.a6, 'amber', 'middle', a.a6s);

  // legend
  let lx = 620;
  a.legend.forEach(([k, s]) => {
    const tone = k === 'dash' ? 'ink' : k;
    g += path(`M${lx},${790} L${lx + 44},${790}`, tone, { dash: k === 'dash', end: false, w: 3 });
    g += txt(lx + 56, 796, s, 'ls');
    lx += 56 + s.length * (lang === 'ko' ? 15 : 8) + 36;
  });
  // legend wraps under server box, so keep within width
  return { w: W, h: H, html: page(W, H, g) };
}

/* -------------------------------------------------------------- weekly */
export function weekly(lang) {
  const L = T[lang];
  const k = L.weekly;
  const W = 1600, H = 820;
  let g = header(L, k.title, k.sub, H);

  // Portal bar
  g += box(48, 130, 1504, 64, 'violet', 10) + txt(800, 171, k.portal, 'bt', 'middle');

  // Steps
  const bx = (i) => 48 + i * 254;
  k.steps.forEach(([n, t, s], i) => {
    const tone = i === 3 ? 'green' : i === 0 || i === 5 ? 'blue' : 'plain';
    g += box(bx(i), 280, 234, 150, tone);
    g += `<circle cx="${bx(i) + 30}" cy="${310}" r="16" fill="${tone === 'plain' ? C.ink2 : col(tone)}"/>` +
      txt(bx(i) + 30, 316, n, 'lb', 'middle', 'style="fill:#fff"');
    g += txt(bx(i) + 117, 366, t, 'bt', 'middle') + txt(bx(i) + 117, 398, s, 'bs', 'middle');
    if (i < 5) g += path(`M${bx(i) + 236},355 L${bx(i + 1) - 4},355`, 'ink', { w: 2.4 });
  });
  // ask / report
  g += path(`M${bx(0) + 117},278 L${bx(0) + 117},198`, 'blue', { w: 2.6 });
  g += tag(bx(0) + 117, 244, k.ask, 'blue');
  g += path(`M${bx(5) + 117},278 L${bx(5) + 117},198`, 'blue', { w: 2.6 });
  g += tag(bx(5) + 117, 244, k.report, 'blue');
  // LE
  g += box(bx(3) - 10, 488, 254, 64, 'green', 10) + txt(bx(3) + 117, 528, k.le, 'bt', 'middle');
  g += path(`M${bx(3) + 117},432 L${bx(3) + 117},484`, 'green', { w: 2.6, start: true });
  g += tag(bx(3) + 170, 466, k.issue, 'green', 'start');
  g += txt(bx(5) + 234, 470, k.end, 'bs', 'end', 'style="font-weight:600"');

  // Clocks
  g += txt(48, 612, k.clocksTitle, 'bt');
  const x0 = 260, x1 = 1520, day = (x1 - x0) / 14;
  // server
  g += txt(48, 666, k.srv, 'lb', 'start', `style="fill:${C.blue}"`) + txt(48, 688, k.srvNote, 'ls');
  g += `<path d="M${x0},666 L${x1},666" stroke="${C.line}" stroke-width="2"/>`;
  [0, 7, 14].forEach((d) => (g += `<circle cx="${x0 + d * day}" cy="666" r="10" fill="${C.blue}"/>`));
  // portal
  g += txt(48, 736, k.ptl, 'lb', 'start', `style="fill:${C.violet}"`) + txt(48, 758, k.ptlNote, 'ls');
  g += `<path d="M${x0},736 L${x1},736" stroke="${C.line}" stroke-width="2"/>`;
  for (let i = 0; i <= 56; i++) g += `<path d="M${x0 + (i * day) / 4},726 L${x0 + (i * day) / 4},746" stroke="${C.violet}" stroke-width="2"/>`;
  // stale
  const xs = x0 + 10 * day;
  g += `<path d="M${xs},640 L${xs},770" stroke="#b91c1c" stroke-width="2.2" stroke-dasharray="7 6"/>`;
  g += txt(xs + 12, 628, k.stale, 'lb', 'start', 'style="fill:#b91c1c"');
  g += txt(xs + 12, 650, k.staleSub, 'ls');
  [0, 7, 10, 14].forEach((d, i) => (g += txt(x0 + d * day, 792, k.days[i], 'ls', 'middle')));
  return { w: W, h: H, html: page(W, H, g) };
}

/* --------------------------------------------------------------- valid */
export function valid(lang) {
  const L = T[lang];
  const v = L.valid;
  const W = 1600, H = 930;
  let g = header(L, v.title, v.sub, H);

  // Panels
  g += box(48, 130, 700, 650, 'soft', 14) + box(852, 130, 700, 650, 'soft', 14);
  g += txt(76, 176, v.h1, 'bt', 'start', `style="fill:${C.green}"`) + txt(76, 204, v.h1s, 'bs');
  g += txt(880, 176, v.h2, 'bt', 'start', `style="fill:${C.amber}"`) + txt(880, 204, v.h2s, 'bs');

  // ---- HTTP-01 panel
  g += box(88, 250, 250, 96, 'green') + txt(213, 306, v.le, 'bt', 'middle');
  g += box(458, 410, 250, 110, 'plain') + txt(583, 456, v.waf, 'bt', 'middle') + txt(583, 486, v.wafSub, 'bs', 'middle');
  g += box(88, 590, 250, 110, 'blue') + txt(213, 652, v.server, 'bt', 'middle');
  g += path('M150,588 L150,350', 'green', { w: 2.8 });
  g += tag(150, 470, v.h1a, 'green', 'start');
  g += path('M340,300 L583,300 L583,406', 'amber', { w: 2.8 });
  g += path('M583,522 L583,645 L342,645', 'amber', { w: 2.8 });
  g += tag(560, 300, v.h1b, 'amber', 'middle', lang === 'ko' ? '80번 포트' : 'port 80');
  g += txt(398, 752, v.h1note, 'lb', 'middle', `style="fill:${C.ink2}"`);

  // ---- DNS-01 panel
  g += box(892, 250, 250, 96, 'green') + txt(1017, 306, v.le, 'bt', 'middle');
  g += box(892, 590, 250, 110, 'blue') + txt(1017, 652, v.server, 'bt', 'middle');
  g += box(1262, 590, 250, 110, 'violet') + txt(1387, 652, v.portal, 'bt', 'middle');
  g += box(1262, 250, 250, 110, 'amber') + txt(1387, 296, v.dns, 'bt', 'middle') + txt(1387, 328, v.dnsSub, 'bs', 'middle');
  g += path('M954,588 L954,350', 'green', { w: 2.8 });
  g += tag(954, 470, v.h2a, 'green', 'start');
  g += path('M1144,645 L1258,645', 'blue', { w: 2.8 });
  g += txt(1202, 734, v.h2b, 'lb', 'middle', `style="fill:${C.blue}"`);
  g += path('M1387,588 L1387,364', 'violet', { w: 2.8 });
  g += tag(1387, 476, v.h2c, 'violet', 'middle');
  g += path('M1144,298 L1258,298', 'amber', { w: 2.8 });
  g += txt(1202, 238, v.h2d, 'lb', 'middle', `style="fill:${C.amber}"`);
  g += txt(968, 384, v.h2e, 'ls', 'start', 'style="font-weight:600"');
  g += txt(1202, 764, v.h2note, 'lb', 'middle', `style="fill:${C.ink2}"`);

  // CNAME note
  g += box(48, 808, 1504, 68, 'plain', 10);
  g += txt(76, 849, v.cname, 'lb') + txt(1524, 849, v.cnameEx, 'ls mono', 'end');
  return { w: W, h: H, html: page(W, H, g) };
}
