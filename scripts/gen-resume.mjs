/**
 * Generate the one-page resume PDFs offered for download on the home page.
 *
 *   npm run resume
 *
 * Writes public/resume/hyunjae-lee-resume-ko.pdf (이력서) and
 * public/resume/hyunjae-lee-resume-en.pdf (Resume) by printing a fixed A4
 * HTML template with headless Chrome. The PDF is a condensed, print-first
 * version of the resume in src/config.ts — when the resume changes, update the
 * copy below too and re-run. The script fails if either PDF spills past one page.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readFileSync, rmSync, statSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => {
  try { statSync(p); return true; } catch { return false; }
});
if (!CHROME) {
  console.error('Chrome not found — install Chrome or edit the CHROME list in scripts/gen-resume.mjs.');
  process.exit(1);
}

const contact = {
  email: 'hyunjae@kaist.ac.kr',
  site: 'hyunjae-lee.github.io',
  github: 'github.com/hyunjae-lee',
  linkedin: 'linkedin.com/in/hyunjaedev',
};

const content = {
  ko: {
    file: 'hyunjae-lee-resume-ko.pdf',
    lang: 'ko',
    name: '이현재',
    nameAlt: 'Hyunjae Lee',
    title: '정보보안 엔지니어 · AI 보안',
    location: '대전',
    summary:
      'KAIST 정보보안팀에서 교내 <b>웹 취약점 정기 점검</b>과 웹 방화벽을 운영하고, 학생과 함께 만든 인증서 자동화 도구 <b>SSL Manager</b>를 보급하고 있습니다. 2026년에는 연구책임자로 생성형 AI 질의·응답을 검사하는 <b>LLM 가드레일 게이트웨이</b>를 만들어 평가 문항 205개로 시험했습니다. 정보보안팀 첫 1년은 국정원·과기정통부와 협력한 <b>연 100건 이상의 보안성 검토</b>와 감사 대응을, 그 전 5년은 약 USD 130M 규모 차세대 정보시스템의 학사 모듈 실무를 맡았습니다.',
    h: { exp: '경력', skills: '기술', edu: '학력', cert: '자격 · 어학', training: '교육 이수', pub: '논문 · 특허', honors: '수상' },
    experience: [
      {
        org: 'KAIST', role: '기술원', period: '2020 — 현재',
        phases: [
          {
            label: '정보보안팀 · 웹 보안 / AI 보안', period: '2026.07 — 현재',
            points: [
              '<b>생성형 AI 가드레일 실증 연구 연구책임자</b>(3인). 외부 생성형 AI와 주고받는 질의·응답을 검사하는 게이트웨이(송신 8단계, 수신 6단계)를 만들고 평가 문항 205개로 시험함. 첫 측정에서 공격의 30%를 놓쳤으나 한국어 처리 결함을 고쳐 놓친 공격과 정상 질의 오차단을 모두 0건으로 줄임. 검사당 약 6ms, GPU 미사용. 연구로 완료, 운영 환경 미적용.',
              '<b>교내 웹 취약점 정기 점검</b> 담당. 계획 대상을 모두 점검하고, 상용 스캐너로 못 본 사이트는 nuclei로 직접 점검. 취약 사이트 담당자에게 조치 방법을 개별 안내하고 재점검으로 확인.',
              '<b>SSL Manager</b> 교내 보급·운영(2026.05~). 전산학부 수업 멘토로 운영·보안 기준을 정하고 학생이 개발, 이후 교내 적용과 판정 규칙·기능 확장 담당. 운영 이후 인증서 만료 없음. 과기정통부 공모전 최우수상.',
              '셀프서비스 웹 보안 포털 <b>SafeWeb</b> 개발(팀 내 시범 운영), 악성 URL IoC 판정 기준 정리, KISA 가이드 기반 원격 서버 점검 항목 47개 설계, WAF 운영.',
            ],
          },
          {
            label: '정보보안팀 · 거버넌스', period: '2025.07 — 2026.07',
            points: [
              'AI·클라우드 서비스를 포함한 정보화사업 <b>보안성 검토 연 100건 이상</b>. 국가정보원 사이버보안 기본지침 기준으로 국정원·과기정통부와 협의.',
              '과기정통부 정보보안·개인정보 감사 대응. 원인 분석과 이의신청·보완자료로 <b>기관 평가 등급 상향</b>. 전 부서 실태점검·불시감찰, 매체 보안, 실무자 교육.',
            ],
          },
          {
            label: '정보전산팀 · 학사 시스템', period: '2020 — 2025.07',
            points: [
              '약 USD 130M, 3년 규모 <b>차세대 통합정보시스템</b> 학사 모듈 실무. 졸업요건 1,400건 이상 재정리, 전환기 졸업 2,000명 이상 중단 없이 처리(KAIST 총장 표창).',
              '학사 모듈 <b>보안·개인정보 보호</b> 담당. 역할별 접근 권한, 개인정보 암호화·마스킹, 개인정보 영향평가 요건과 접속기록 반영, 오픈 전 취약점 조치.',
            ],
          },
        ],
      },
      { org: 'TmaxSoft', role: '연구원', period: '2020.01 — 06', points: ['Spring 기반 엔터프라이즈 제품 개발, Docker·Kubernetes 클라우드 네이티브 전환.'] },
      { org: 'Head Start (미국 새너제이)', role: '데이터 사이언티스트 인턴', period: '2019.07 — 08', points: ['머신러닝 모델 구축·평가.'] },
      { org: '중앙대 분산플랫폼·보안 연구실', role: '학부 연구원', period: '2018 — 2019', points: ['블록체인 이중지불 방지 연구로 IEEE 논문 게재, 특허 출원.'] },
    ],
    skills: [
      ['AI 보안', 'LLM 가드레일 · 프롬프트 인젝션 방어 · RAG 권한 통제 · AI 레드팀 평가(promptfoo, garak) · OWASP LLM Top 10 · MITRE ATLAS · N2SF'],
      ['보안', '웹 취약점 점검(nuclei, AppScan) · TLS/PKI/ACME · WAF · 위협 인텔리전스 · 악성코드 분석 · ATT&CK · 보안성검토 · 감사'],
      ['개발 · 인프라', 'Python · FastAPI · Java/Spring · Docker · Kubernetes · CI/CD · Linux/Windows Server · DNS · ONNX(한국어 NER)'],
    ],
    education: [
      ['중앙대학교 컴퓨터공학 학사', '2013 — 2020'],
      ['ECE Paris 정보시스템 교환학생', '2018 — 2019'],
    ],
    certs: ['정보처리기사 (2024)', 'OPIc 영어 AL, 최고 등급 (2025)', '영어 업무 능숙 · 스페인어·프랑스어 초급'],
    training: ['로컬 LLM 구축 및 실무 적용 (사이버안보훈련센터, 21시간, 2026)', '정보화사업 보안성 검토 (사이버안보훈련센터, 7시간, 2026)', 'Network 보안 Essentials (멀티캠퍼스, 34시간, 2026)', '외 9개 과정 (2021~2025, 정보보호·네트워크·DB·DevOps·클라우드 등)'],
    pubs: [
      'Recipient-Oriented Transaction for Preventing Double Spending Attacks in Private Blockchain (IEEE SECON 2018)',
      '특허 KR 10-2018-0089040: 이중지불 방지를 위한 수신자 중심 트랜잭션 검증 방법 및 장치',
    ],
    honors: ['<span class="badge">장관 표창</span> <b>과학기술정보통신부, 정보보호 강화 유공 (2026)</b>', '과기정통부 정보보호 아이디어 공모전 최우수상, SSL Manager (2026)', 'KAIST 개교 54주년 총장 표창, 차세대 통합정보시스템 (2025)', 'SW 챌린지 동상, 한국소프트웨어산업협회 (2019)', '다빈치 SW TECH-FAIR 우수상, 중앙대 (2019)'],
  },
  en: {
    file: 'hyunjae-lee-resume-en.pdf',
    lang: 'en',
    name: 'Hyunjae Lee',
    nameAlt: '이현재',
    title: 'Information Security Engineer · AI Security',
    location: 'Daejeon, Korea',
    summary:
      'Information Security Team, KAIST. I run the campus <b>web vulnerability assessment</b> and WAF, roll out the <b>SSL Manager</b> certificate tool, and in 2026 led research on an <b>LLM guardrail gateway</b>. Earlier: <b>100+ security reviews a year</b> with the NIS and MSIT, and five years on a ~USD 130M next-generation academic system.',
    h: { exp: 'Experience', skills: 'Skills', edu: 'Education', cert: 'Certifications · Languages', training: 'Training (CSTC = Cyber Security Training Center)', pub: 'Publications · Patent', honors: 'Honors' },
    experience: [
      {
        org: 'KAIST', role: 'Engineer', period: '2020 — Present',
        phases: [
          {
            label: 'Information Security Team · Web & AI Security', period: 'Jul 2026 — Present',
            points: [
              '<b>PI, generative-AI guardrail research project</b> (team of 3). Built a gateway that checks prompts to external AI and the answers, tested with 205 prompts. The first run missed 30% of attacks; after fixing the Korean-language handling, none were missed and no normal prompts were blocked (~6 ms per check, no GPU). Research only, not deployed.',
              'Ran the <b>campus web vulnerability assessment</b>, covering every mandated target and using nuclei where the commercial scanner fell short. Sent fix steps to each affected site owner and confirmed with rescans.',
              'Rolling out <b>SSL Manager</b> (live since May 2026). I set the requirements as mentor in a School of Computing course and a student built it; I now run the rollout, verdict rules, and new features. No expired certificates. MSIT contest Grand Prize.',
              'Building <b>SafeWeb</b>, a self-service web security portal (team pilot); wrote malicious-URL IoC triage criteria; designed 47 remote server checks from the KISA guide; operate the WAF.',
            ],
          },
          {
            label: 'Information Security Team · Governance', period: 'Jul 2025 — Jul 2026',
            points: [
              '<b>100+ security reviews a year</b> of IT projects, including AI and cloud services, with the NIS and MSIT under the NIS Cybersecurity Guidelines.',
              'Handled the MSIT security and privacy audit: traced each finding and prepared objections and evidence, and <b>the institution’s rating went up</b>. Also ran inspections, media security, and staff training.',
            ],
          },
          {
            label: 'Information Development Team · Academic Systems', period: '2020 — Jul 2025',
            points: [
              'Worked on the academic module of a ~USD 130M, 3-year <b>next-generation information system</b>: rewrote 1,400+ graduation rules and processed 2,000+ graduations through the cutover without disruption (KAIST President’s Commendation).',
              'Owned <b>security and privacy</b> for the module: role-based access, encryption and masking of personal data, privacy-impact-assessment and access-logging requirements, pre-launch vulnerability fixes.',
            ],
          },
        ],
      },
      { org: 'TmaxSoft', role: 'Researcher', period: 'Jan — Jun 2020', points: ['Spring-based enterprise products; cloud-native migration with Docker and Kubernetes.'] },
      { org: 'Head Start, San Jose CA', role: 'Data Scientist Intern', period: 'Jul — Aug 2019', points: ['Built and evaluated machine-learning models.'] },
      { org: 'Distributed Platforms & Security Lab, Chung-Ang Univ.', role: 'Undergraduate Researcher', period: '2018 — 2019', points: ['Blockchain double-spending research: IEEE paper and patent application.'] },
    ],
    skills: [
      ['AI Security', 'LLM guardrails · prompt-injection defense · RAG access control · AI red-team evaluation (promptfoo, garak) · OWASP LLM Top 10 · MITRE ATLAS · N2SF'],
      ['Security', 'Web vulnerability assessment (nuclei, AppScan) · TLS/PKI/ACME · WAF · threat intelligence · malware analysis · ATT&CK · security review & audit'],
      ['Dev · Infra', 'Python · FastAPI · Java/Spring · Docker · Kubernetes · CI/CD · Linux/Windows Server · DNS · ONNX (Korean NER)'],
    ],
    education: [
      ['B.S. Computer Science & Eng., Chung-Ang Univ.', '2013 — 2020'],
      ['Information Systems (Exchange), ECE Paris', '2018 — 2019'],
    ],
    certs: ['Engineer Information Processing (2024)', 'OPIc English AL, highest grade (2025)', 'Korean native · English professional · Spanish, French elementary'],
    training: ['Local LLM Deployment & Application (CSTC, 21 hrs, 2026)', 'Security Review of Public IT Projects (CSTC, 7 hrs, 2026)', 'Network Security Essentials (Multicampus, 34 hrs, 2026)', '+ 9 more courses since 2021 (security, networking, DB, DevOps, cloud)'],
    pubs: [
      'Recipient-Oriented Transaction for Preventing Double Spending Attacks in Private Blockchain (IEEE SECON 2018)',
      'Patent KR 10-2018-0089040: Recipient-oriented transaction verification for preventing double spending',
    ],
    honors: ['<span class="badge">Minister’s Commendation</span> <b>Minister of Science and ICT, for contributions to information security (2026)</b>', 'Grand Prize, MSIT Information Security Idea Contest, SSL Manager (2026)', 'KAIST President’s Commendation, next-gen system (2025)', 'Bronze Prize, SW Challenge, KOSA (2019)', 'Excellence Award, DaVinci SW TECH-FAIR (2019)'],
  },
};

const esc = (s) => s; // copy above is trusted, hand-written HTML

function html(c) {
  const list = (pts) => `<ul>${pts.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>`;
  const exp = c.experience
    .map((e) => {
      const head = `<div class="row"><div><span class="org">${e.org}</span> <span class="role">${e.role}</span></div><div class="period">${e.period}</div></div>`;
      if (e.phases) {
        return `<div class="job">${head}${e.phases
          .map((ph) => `<div class="phase"><div class="row"><div class="plabel">${ph.label}</div><div class="period">${ph.period}</div></div>${list(ph.points)}</div>`)
          .join('')}</div>`;
      }
      return `<div class="job small">${head}${list(e.points)}</div>`;
    })
    .join('');

  return `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>${c.name} — Resume</title>
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 210mm; }
  body {
    font-family: 'Pretendard', 'Malgun Gothic', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Segoe UI', Arial, sans-serif;
    color: #27272a; font-size: 8.2pt; line-height: 1.4; padding: 10mm 13mm 6mm;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
    word-break: ${c.lang === 'ko' ? 'keep-all' : 'normal'};
  }
  b { font-weight: 650; color: #18181b; }
  header { display: flex; justify-content: space-between; align-items: flex-end; border-bottom: 2px solid #4f46e5; padding-bottom: 3mm; }
  h1 { font-size: 21pt; letter-spacing: -0.02em; color: #09090b; line-height: 1.1; }
  h1 small { font-size: 11pt; font-weight: 400; color: #a1a1aa; margin-left: 2mm; }
  .title { margin-top: 1mm; font-size: 10pt; font-weight: 600; color: #4f46e5; }
  .contact { text-align: right; font-size: 7.8pt; color: #52525b; line-height: 1.55; }
  .summary { margin-top: 3mm; font-size: 8.6pt; color: #3f3f46; }
  h2 { margin-top: 3.6mm; margin-bottom: 1.4mm; font-size: 8pt; letter-spacing: 0.12em; text-transform: uppercase; color: #4f46e5; font-weight: 700; display: flex; align-items: center; gap: 2mm; }
  h2::after { content: ''; flex: 1; height: 1px; background: #e4e4e7; }
  .row { display: flex; justify-content: space-between; align-items: baseline; gap: 3mm; }
  .period { font-size: 7.6pt; color: #71717a; white-space: nowrap; }
  .org { font-weight: 700; font-size: 9pt; color: #09090b; }
  .role { color: #52525b; font-size: 8.2pt; }
  .job + .job { margin-top: 1.6mm; }
  .phase { margin-top: 1.2mm; padding-left: 2.6mm; border-left: 1.5px solid #e0e7ff; }
  .plabel { font-weight: 600; font-size: 8.2pt; color: #3f3f46; }
  ul { margin-top: 0.5mm; padding-left: 3.4mm; }
  li { margin-top: 0.4mm; }
  li::marker { color: #6366f1; }
  .job.small ul { margin-top: 0.2mm; }
  .skills { display: grid; grid-template-columns: max-content 1fr; gap: 0.8mm 3mm; }
  .skills dt { font-weight: 650; color: #18181b; }
  .two { display: grid; grid-template-columns: 1fr 1fr; gap: 0 7mm; }
  .plain { list-style: none; padding-left: 0; }
  .plain li { margin-top: 0.4mm; }
  .badge { display: inline-block; padding: 0.2mm 1.6mm; border-radius: 99px; background: #eef2ff; color: #4f46e5; font-size: 7pt; font-weight: 700; margin-right: 0.8mm; }
  .edu li { display: flex; justify-content: space-between; gap: 2mm; }
</style></head><body>
<header>
  <div>
    <h1>${c.name}<small>${c.nameAlt}</small></h1>
    <div class="title">${c.title}</div>
  </div>
  <div class="contact">${contact.email}<br>${contact.site}<br>${contact.github} · ${contact.linkedin}<br>${c.location}</div>
</header>
<p class="summary">${c.summary}</p>
<h2>${c.h.exp}</h2>
${exp}
<h2>${c.h.skills}</h2>
<dl class="skills">${c.skills.map(([g, i]) => `<dt>${g}</dt><dd>${i}</dd>`).join('')}</dl>
<div class="two">
  <div>
    <h2>${c.h.edu}</h2>
    <ul class="plain edu">${c.education.map(([t, p]) => `<li><span>${t}</span><span class="period">${p}</span></li>`).join('')}</ul>
    <h2>${c.h.cert}</h2>
    <ul class="plain">${c.certs.map((x) => `<li>${x}</li>`).join('')}</ul>
    <h2>${c.h.training}</h2>
    <ul class="plain">${c.training.map((x) => `<li>${x}</li>`).join('')}</ul>
  </div>
  <div>
    <h2>${c.h.pub}</h2>
    <ul class="plain">${c.pubs.map((x) => `<li>${x}</li>`).join('')}</ul>
    <h2>${c.h.honors}</h2>
    <ul class="plain">${c.honors.map((x) => `<li>${x}</li>`).join('')}</ul>
  </div>
</div>
</body></html>`;
}

const OUT = resolve('public/resume');
mkdirSync(OUT, { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'resume-'));
let failed = false;

for (const c of Object.values(content)) {
  const src = join(work, `${c.lang}.html`);
  writeFileSync(src, html(c), 'utf8');
  if (process.env.RESUME_HTML_DIR) writeFileSync(join(process.env.RESUME_HTML_DIR, c.lang + '.html'), html(c), 'utf8');
  const out = join(OUT, c.file);
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
    `--print-to-pdf=${out}`, pathToFileURL(src).href,
  ], { stdio: ['ignore', 'pipe', 'pipe'] });
  const pdf = readFileSync(out, 'latin1');
  const pages = (pdf.match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`${c.file}: ${pages} page(s), ${(statSync(out).size / 1024).toFixed(0)} KB`);
  if (pages !== 1) failed = true;
}

rmSync(work, { recursive: true, force: true });
if (failed) {
  console.error('A resume spilled past one page — tighten the copy above.');
  process.exit(1);
}
