/**
 * SafeWeb diagrams — layout and copy (KO/EN side by side).
 * Public-safe: no hostnames, IPs, counts, names, or engine internals.
 */

const C = {
  ink: '#18181b', ink2: '#52525b', ink3: '#a1a1aa', line: '#d4d4d8', soft: '#f4f4f5',
  blue: '#1d4ed8', blueBg: '#eff4ff', blueBd: '#9db5ef',
  green: '#0f766e', greenBg: '#ecf8f5', greenBd: '#8fd0c1',
  amber: '#b45309', amberBg: '#fff7ea', amberBd: '#e5b36a',
  red: '#b91c1c', redBg: '#fdf0f0', redBd: '#ecaaaa',
  violet: '#6d28d9', violetBg: '#f4efff', violetBd: '#c4b0f2',
};

const T = {
  ko: {
    org: 'KAIST 정보보안팀 · SafeWeb',
    flow: {
      title: '점검 신청부터 종결까지 — 보안팀 승인 없이, 교내에서',
      sub: '승인 대신 검증: 기관 대역과 소유권을 확인하면 바로 점검한다',
      top: '보안팀 승인 단계 없음 — 보안팀은 기한이 지났거나 조치되지 않은 건만 본다',
      bottom: '모든 처리는 교내 서버에서 — 점검 결과(약점 지도)는 밖으로 나가지 않는다',
      steps: [
        ['도메인 입력', '기관 대역 자동 확인'],
        ['소유권 확인', '파일 · 로그 코드 · 메타태그', '셋 중 하나 · 90일 유지'],
        ['한도 · 대기열', '하루 신청 한도', '동시 점검 1건'],
        ['자동 점검', '포트 → 크롤 → 규칙', '서비스를 해치는 규칙 제외'],
        ['한국어 결과서', '등급 · 조치 기한', '메일엔 건수와 링크만'],
        ['조치 → 재점검', '이전 결과와 자동 대조', '상·중 미해결 0 → 종결'],
      ],
      out: '대역 밖 → 안내 후 종료',
      loop: '남은 항목이 있으면 다시',
    },
    ai: {
      title: 'AI로 결과서를 다듬어도, 데이터는 교내에 남는다 (설계)',
      sub: '보내는 것은 가명 처리한 서술 글뿐 — 기본은 꺼짐, 사람이 두 번 승인',
      inside: '교내 서버',
      s1: ['결과서 올리기', ''],
      s2: ['민감 값 탐지', '호스트 · IP · 경로 · 이름 · 버전'],
      s3: ['가명 처리', '예: [[HOST_001]]'],
      s4: ['보내기 전 재검사', '사람 승인 · 해시 고정'],
      map: '원래 값 ↔ 가명 대응표',
      mapSub: '서버 밖으로 나가지 않음',
      ext: '외부 AI',
      extSub: '문장만 다듬음',
      send: '가명 처리한 서술 글만',
      back: '다듬은 글',
      r1: ['응답 검사', '자리표시 누락 · 변경 · 새 주소'],
      r2: ['복원 · 원문 비교', '관리자 최종 승인'],
      stop: '하나라도 어긋나면 자동 복원 중단',
      never: '보내지 않음: 증거 · 결과 표 · 그림 · 대응표',
      badge: '기본 꺼짐 · 즉시 중단 스위치 · 하루 한도',
    },
  },
  en: {
    org: 'KAIST Information Security Team · SafeWeb',
    flow: {
      title: 'From request to closure — no approval queue, all on campus',
      sub: 'Verification instead of approval: confirm address range and ownership, then scan',
      top: 'No security-team approval step — the team only sees items that are overdue or unfixed',
      bottom: 'Everything runs on campus servers — results (a map of weaknesses) never leave',
      steps: [
        ['Enter domain', 'Address range checked'],
        ['Prove ownership', 'File · log code · meta tag', 'Any one · kept 90 days'],
        ['Limits · queue', 'Daily request limit', 'One scan at a time'],
        ['Automatic scan', 'Ports → crawl → rules', 'Disruptive rules excluded'],
        ['Korean report', 'Severity · deadline', 'Email: counts + link'],
        ['Fix → rescan', 'Compared automatically', 'No open high/medium → closed'],
      ],
      out: 'Outside range → guidance, stop',
      loop: 'Items left → again',
    },
    ai: {
      title: 'AI polishing for reports, with data kept on campus (design)',
      sub: 'Only pseudonymized narrative text leaves — off by default, two human approvals',
      inside: 'Campus server',
      s1: ['Upload report', ''],
      s2: ['Find sensitive values', 'Hosts · IPs · paths · names'],
      s3: ['Pseudonymize', 'e.g. [[HOST_001]]'],
      s4: ['Re-check · approve', 'Human approval · hash pinned'],
      map: 'Original ↔ placeholder map',
      mapSub: 'Never leaves the server',
      ext: 'External AI',
      extSub: 'Polishes wording only',
      send: 'Pseudonymized narrative only',
      back: 'Polished text',
      r1: ['Check the response', 'Placeholders intact? New hosts?'],
      r2: ['Restore · compare', 'Final admin approval'],
      stop: 'Any mismatch stops automatic restore',
      never: 'Never sent: evidence · result tables · figures · the map',
      badge: 'Off by default · kill switch · daily limit',
    },
  },
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function page(w, h, svg) {
  return `<!doctype html><meta charset="utf-8"><style>
  @page { size: ${w}px ${h}px; margin: 0; } html, body { margin: 0; background: #fff; } svg { display: block; }
  text { font-family: 'Noto Sans KR', 'Malgun Gothic', 'Segoe UI', system-ui, sans-serif; fill: ${C.ink}; }
  .t1 { font-size: 34px; font-weight: 700; letter-spacing: -0.5px; } .t2 { font-size: 18px; fill: ${C.ink2}; }
  .org { font-size: 14px; font-weight: 600; fill: ${C.ink3}; } .bt { font-size: 21px; font-weight: 700; }
  .bs { font-size: 15px; fill: ${C.ink2}; } .lb { font-size: 16px; font-weight: 700; } .ls { font-size: 14px; fill: ${C.ink2}; }
</style><body><svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${['ink', 'blue', 'green', 'amber', 'red', 'violet']
    .map((k) => `<marker id="m-${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="${k === 'ink' ? C.ink2 : C[k]}"/></marker>`)
    .join('')}</defs><rect width="${w}" height="${h}" fill="#fff"/>${svg}</svg></body>`;
}
const box = (x, y, w, h, tone = 'plain', r = 12) => {
  const [bg, bd] = tone === 'plain' ? ['#fff', C.line] : tone === 'soft' ? [C.soft, C.line] : [C[tone + 'Bg'], C[tone + 'Bd']];
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${bg}" stroke="${bd}" stroke-width="1.6"/>`;
};
const txt = (x, y, s, cls, anchor = 'start', style = '') =>
  `<text x="${x}" y="${y}" class="${cls}" text-anchor="${anchor}"${style ? ` style="${style}"` : ''}>${esc(s)}</text>`;
const col = (t) => (t === 'ink' ? C.ink2 : C[t]);
const path = (d, tone = 'ink', { dash = false, w = 2.4 } = {}) =>
  `<path d="${d}" fill="none" stroke="${col(tone)}" stroke-width="${w}"${dash ? ' stroke-dasharray="8 6"' : ''} marker-end="url(#m-${tone})"/>`;
const head = (L, t, s, H) => txt(48, 58, t, 't1') + txt(48, 92, s, 't2') + txt(1552, H - 18, L.org, 'org', 'end');

export function flow(lang) {
  const L = T[lang], f = L.flow, W = 1600, H = 640;
  let g = head(L, f.title, f.sub, H);
  g += box(48, 124, 1504, 48, 'blue', 10) + txt(800, 155, f.top, 'lb', 'middle', `fill:${C.blue}`);
  const bx = (i) => 48 + i * 254;
  f.steps.forEach(([t, a, b], i) => {
    const tone = i === 3 ? 'green' : i === 5 ? 'violet' : 'plain';
    g += box(bx(i), 220, 234, 170, tone);
    g += `<circle cx="${bx(i) + 28}" cy="248" r="15" fill="${tone === 'plain' ? C.ink2 : C[tone]}"/>` + txt(bx(i) + 28, 254, String(i + 1), 'lb', 'middle', 'fill:#fff');
    g += txt(bx(i) + 117, 300, t, 'bt', 'middle') + txt(bx(i) + 117, 332, a, 'bs', 'middle') + (b ? txt(bx(i) + 117, 356, b, 'bs', 'middle') : '');
    if (i < 5) g += path(`M${bx(i) + 236},305 L${bx(i + 1) - 4},305`);
  });
  // out-of-range branch
  g += path(`M${bx(0) + 117},392 L${bx(0) + 117},450`, 'red', { dash: true });
  g += box(bx(0), 456, 234, 44, 'red', 8) + txt(bx(0) + 117, 484, f.out, 'ls', 'middle', `fill:${C.red};font-weight:600`);
  // loop 6 → 5
  g += path(`M${bx(5) + 117},392 L${bx(5) + 117},470 L${bx(4) + 117},470 L${bx(4) + 117},396`, 'violet');
  g += `<rect x="${bx(4) + 150}" y="456" width="200" height="28" rx="6" fill="#fff"/>` + txt(bx(5) + 0, 476, f.loop, 'ls', 'middle', `fill:${C.violet};font-weight:600`);
  g += box(48, 540, 1504, 48, 'green', 10) + txt(800, 571, f.bottom, 'lb', 'middle', `fill:${C.green}`);
  return { w: W, h: H, html: page(W, H, g) };
}

export function ai(lang) {
  const L = T[lang], a = L.ai, W = 1600, H = 760;
  let g = head(L, a.title, a.sub, H);
  // campus boundary
  g += `<rect x="48" y="130" width="1180" height="560" rx="18" fill="#fafafa" stroke="${C.ink}" stroke-width="2.2"/>`;
  g += txt(76, 168, a.inside, 'bt');
  g += `<rect x="900" y="146" width="312" height="34" rx="17" fill="${C.amberBg}" stroke="${C.amberBd}"/>` + txt(1056, 169, a.badge, 'ls', 'middle', `fill:${C.amber};font-weight:700`);
  const sx = (i) => 76 + i * 284;
  [a.s1, a.s2, a.s3, a.s4].forEach(([t, s], i) => {
    g += box(sx(i), 200, 250, 110, i === 2 ? 'violet' : 'plain');
    g += txt(sx(i) + 125, s ? 246 : 262, t, 'bt', 'middle') + (s ? txt(sx(i) + 125, 278, s, 'ls', 'middle') : '');
    if (i < 3) g += path(`M${sx(i) + 252},255 L${sx(i + 1) - 4},255`);
  });
  // map (lock)
  g += box(sx(2), 340, 250, 90, 'soft', 10) + txt(sx(2) + 125, 380, a.map, 'lb', 'middle') + txt(sx(2) + 125, 406, a.mapSub, 'ls', 'middle', `fill:${C.red};font-weight:600`);
  g += `<path d="M${sx(2) + 125},312 L${sx(2) + 125},336" stroke="${C.ink3}" stroke-width="2" stroke-dasharray="4 4"/>`;
  // external AI
  g += box(1290, 230, 262, 150, 'amber') + txt(1421, 296, a.ext, 'bt', 'middle') + txt(1421, 326, a.extSub, 'ls', 'middle');
  g += path(`M${sx(3) + 252},255 L1286,255`, 'amber', { w: 3 });
  g += txt(1421, 216, a.send, 'ls', 'middle', `fill:${C.amber};font-weight:700`);
  // back
  g += path(`M1421,382 L1421,520 L${sx(3) + 254},520`, 'amber', { w: 3 });
  g += txt(1300, 510, a.back, 'ls', 'middle', `fill:${C.amber};font-weight:700`);
  g += box(sx(3), 470, 250, 100, 'plain') + txt(sx(3) + 125, 512, a.r1[0], 'bt', 'middle') + txt(sx(3) + 125, 542, a.r1[1], 'ls', 'middle');
  g += path(`M${sx(3) - 2},520 L${sx(2) + 254},520`);
  g += box(sx(2), 470, 250, 100, 'green') + txt(sx(2) + 125, 512, a.r2[0], 'bt', 'middle') + txt(sx(2) + 125, 542, a.r2[1], 'ls', 'middle');
  g += path(`M${sx(3) + 125},572 L${sx(3) + 125},612`, 'red', { dash: true });
  g += txt(sx(3) + 125, 636, a.stop, 'ls', 'middle', `fill:${C.red};font-weight:700`);
  g += box(76, 470, 504, 100, 'soft', 10) + txt(328, 526, a.never, 'lb', 'middle', `fill:${C.ink2}`);
  return { w: W, h: H, html: page(W, H, g) };
}
