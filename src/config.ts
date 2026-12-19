/**
 * Site-wide configuration and resume content.
 * Resume content is localized: `resume.en` and `resume.ko`.
 * Project entries live as Markdown under `src/content/projects/` (en) and
 * `src/content/projects-ko/` (ko).
 */

export const site = {
  name: 'Hyunjae Lee',
  nameKo: '이현재',
  url: 'https://hyunjae-lee.github.io',
};

export const links = {
  github: 'https://github.com/hyunjae-lee',
  linkedin: 'https://www.linkedin.com/in/hyunjaedev',
  email: 'mailto:hyunjae@kaist.ac.kr',
};

// Avatar (from GitHub), served locally for speed/reliability.
export const avatar = '/profile.jpg';

const resumeEn = {
  title: 'Hyunjae Lee — Information Security Engineer',
  tagline:
    'I run web vulnerability assessment, certificate automation, and the WAF on KAIST’s Information Security Team, and I led a research project on guardrails for generative AI.',
  bio: 'There is such a world to see.',
  role: 'Information Security Engineer',
  location: 'Daejeon, Republic of Korea',
  available: 'Information Security Team · KAIST',

  summary:
    'I work on the Information Security Team at KAIST. Day to day I run the campus ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">web vulnerability assessment</strong> and the ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">WAF</strong>, and I’m rolling out ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">SSL Manager</strong>, a certificate automation tool built with a student in a School of Computing course. ' +
    'In 2026 I led a staff research project on ' +
    '<span class="font-semibold text-accent-600 dark:text-accent-400">AI security</span>. ' +
    'I built an <strong class="text-zinc-900 dark:text-zinc-100">LLM guardrail gateway</strong> that checks the prompts staff send to external AI services and the answers that come back, ' +
    'and tested it with <strong class="text-zinc-900 dark:text-zinc-100">205 prompts</strong> based on university admin work. ' +
    'The first run missed 30% of the attacks. Once I fixed the Korean-language handling behind those misses, it caught every attack and ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">blocked no normal prompts</strong>. It stayed a research prototype and was not put into production. ' +
    'My first year on the team was mostly security reviews and audits: ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">more than 100 reviews a year</strong> of IT projects together with the NIS and MSIT. ' +
    'Before that I spent five years on the academic systems and worked on the academic module of a ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">~USD 130M</strong> next-generation information system.',

  experience: [
    {
      period: '2020 — Present',
      role: 'Engineer (기술원)',
      org: 'KAIST',
      location: 'Daejeon, KR',
      phases: [
        {
          period: 'Jul 2026 — Present',
          focus: 'Information Security Team · Web Security',
          points: [
            'Principal investigator of a three-person staff research project on generative-AI guardrails. Built a prototype gateway that checks what staff send to external AI services and what comes back (8 checks on the way out, 6 on the way in), and tested it with 205 evaluation prompts. The first run missed 30% of attacks. After fixing the Korean-language handling that caused it, no attacks were missed and no normal prompts were blocked, at about 6 ms per check without a GPU. The project is finished and the gateway was not deployed to production.',
            'Ran the H2 2026 campus web vulnerability assessment and covered every mandated target, using nuclei for the sites the commercial scanner could not check. Sent remediation steps to each affected site owner and confirmed the fixes with rescans.',
            'Rolling out SSL Manager, a tool that installs automatic certificate issuance and renewal on campus web servers, in production since May 2026. It started in the School of Computing’s project course, where I mentored and set the operating and security requirements and a student built the program. I now handle the campus rollout, the verdict rules, and new features. No certificate has expired since launch. Grand Prize, MSIT 2026 Information Security Idea Contest.',
            'Building SafeWeb, a portal where site owners request a scan, read the report, fix, and rescan on their own. It is piloting inside the security team. Instead of an approval step, a scan only runs after the campus address range and site ownership are checked. Reports are generated on campus from rules, and external AI is off by default.',
            'Wrote triage criteria for malicious-URL IoCs, grading the evidence and keeping the verdict separate from what gets blocked. Turned the KISA critical-infrastructure guide into 47 server checks that can be assessed remotely.',
            'Operate the web application firewall (WAF) and tune its rules so attacks are blocked without breaking normal traffic.',
          ],
        },
        {
          period: 'Jul 2025 — Jul 2026',
          focus: 'Information Security Team · Governance',
          points: [
            'Carried out more than 100 security reviews (보안성검토) a year of KAIST IT projects, including AI and cloud services and external integrations. Reviews followed the NIS Cybersecurity Guidelines and were coordinated with the National Intelligence Service (NIS) and the Ministry of Science and ICT (MSIT).',
            'Handled the MSIT information-security and privacy audit. I traced the cause of each finding and prepared the objections and supporting evidence. The institution’s rating went up, and we changed internal procedures so the same findings would not come back.',
            'Ran regular and unannounced security inspections (실태점검·불시감찰) in every department.',
            'Managed media security (secure USB, media control, degaussing), planned and taught security training for staff, and looked after security policy and budget.',
          ],
        },
        {
          period: '2020 — Jul 2025',
          focus: 'Information Development Team · Academic Systems',
          points: [
            'Worked on the academic module (curriculum, course registration, classes, graduation) of the Next-Generation Integrated Information System, a three-year, ~USD 130M program, from design through verification, testing, and production deployment.',
            'Reviewed more than 1,400 graduation requirements across departments (CS, EE, Mechanical, and others), rewrote them for the new system, and fixed the places where the regulations and the system disagreed.',
            'Redesigned graduation exception handling and the rules for internships, special lectures, and substitute courses, and reworked thesis-review management (proposal, defense, external examiners) to stop errors that kept coming back.',
            'Owned security and privacy for the academic module: access rights for students, faculty, departments, and the registrar; encryption and on-screen and print masking of personal identifiers; privacy-impact-assessment and access-logging requirements; and fixes for the pre-launch vulnerability findings.',
            'Processed more than 2,000 graduations and degree conferrals during the cutover season without disruption, and built new features for issuing degree certificates, degree names, and degree numbers.',
          ],
        },
      ],
    },
    {
      period: 'Jan — Jun 2020',
      role: 'Researcher',
      org: 'TmaxSoft',
      location: 'Seongnam, KR',
      points: [
        'Developed and maintained enterprise products built on Tomcat (WAS) and the Spring Framework.',
        'Migrated legacy products to cloud-native infrastructure (Hyper Cloud) using Docker and Kubernetes.',
      ],
    },
    {
      period: 'Jul — Aug 2019',
      role: 'Data Scientist',
      org: 'Head Start',
      location: 'San Jose, CA',
      points: [
        'Built and evaluated machine-learning models as a data scientist during a summer internship in Silicon Valley.',
      ],
    },
    {
      period: '2018 — 2019',
      role: 'Undergraduate Research Assistant',
      org: 'Distributed Platforms & Security Lab, Chung-Ang University',
      location: 'Seoul, KR',
      points: [
        'Researched double-spending prevention in private blockchains, which led to an IEEE paper and a patent application.',
      ],
    },
  ],

  education: [
    {
      period: '2013 — 2020',
      title: 'B.S., Computer Science & Engineering',
      org: 'Chung-Ang University',
      location: 'Seoul, KR',
      link: 'https://www.cau.ac.kr/',
    },
    {
      period: '2018 — 2019',
      title: 'Information Systems (Exchange)',
      org: 'ECE Paris',
      location: 'Paris, FR',
      link: 'https://www.ece.fr/',
    },
  ],

  skills: [
    {
      group: 'AI Security',
      items: [
        'LLM Guardrails',
        'Prompt Injection Defense',
        'RAG Access Control',
        'AI Red-Team Evaluation',
        'OWASP LLM Top 10 · MITRE ATLAS',
        'N2SF · AI Governance',
      ],
    },
    {
      group: 'Security',
      items: [
        'Web Vulnerability Assessment (nuclei)',
        'SSL/TLS · PKI · ACME',
        'Web Application Firewall (WAF)',
        'Threat Intelligence · IoC Triage',
        'Malware Analysis · MITRE ATT&CK',
        'Security Review · Audit · Policy',
      ],
    },
    {
      group: 'AI / Machine Learning',
      items: ['Machine Learning', 'Deep Learning', 'LLMs & Generative AI', 'Korean NER (ONNX)', 'AI Coding Agents'],
    },
    { group: 'Cloud & Infrastructure', items: ['Docker', 'Kubernetes', 'CI/CD', 'Linux · Windows Server', 'DNS'] },
    { group: 'Systems & Development', items: ['Python', 'FastAPI', 'Java', 'Spring Framework', 'Enterprise Systems'] },
  ],

  certifications: [
    {
      name: 'Engineer Information Processing (정보처리기사)',
      issuer: 'Ministry of Science and ICT, Republic of Korea',
      date: 'Sep 2024',
    },
    {
      name: 'OPIc English: Advanced Low (AL), Highest Grade',
      issuer: 'ACTFL',
      date: 'Dec 2025',
      note: 'AL is the highest level awarded on OPIc · valid through Dec 2027',
    },
  ],

  training: [
    { name: 'Local LLM Deployment and Practical Application', issuer: 'Cyber Security Training Center (사이버안보훈련센터)', date: 'Jun 2026', hours: '21 hrs' },
    { name: 'Security Review of Public IT Projects', issuer: 'Cyber Security Training Center (사이버안보훈련센터)', date: 'May 2026', hours: '7 hrs' },
    { name: 'Network Security Essentials', issuer: 'Multicampus', date: 'Mar 2026', hours: '34 hrs' },
    { name: 'Information Security Essentials', issuer: 'Multicampus', date: 'Dec 2025', hours: '34 hrs' },
    { name: 'Networking Fundamentals Through Projects', issuer: 'Multicampus', date: 'May 2025', hours: '34 hrs' },
    { name: 'Building OpenAPI Services with Spring Framework', issuer: 'Multicampus', date: 'Jan 2024', hours: '34 hrs' },
    { name: 'DBMS Theory and Practice', issuer: 'Multicampus', date: 'Jul 2023', hours: '34 hrs' },
    { name: 'Practical SQL for Everyday Work', issuer: 'Multicampus', date: 'Feb 2023', hours: '35 hrs' },
    { name: 'Docker and Kubernetes for DevOps', issuer: 'Multicampus', date: 'Apr 2022', hours: '34 hrs' },
    { name: 'Cloud Computing Basics (Cloud 101)', issuer: 'Coursera (LearnQuest)', date: 'Mar 2022' },
    { name: 'Java Web Project Workshop', issuer: 'Multicampus', date: 'Dec 2021', hours: '35 hrs' },
    { name: 'JSP & Servlet Programming', issuer: 'Multicampus', date: 'Feb 2021', hours: '34 hrs' },
  ],

  languages: [
    { name: 'Korean', level: 'Native' },
    { name: 'English', level: 'Professional Working', badge: 'OPIc AL · highest grade' },
    { name: 'Spanish', level: 'Elementary' },
    { name: 'French', level: 'Elementary' },
  ],

  honors: [
    {
      badge: 'Minister’s Commendation',
      text: 'Minister of Science and ICT, for contributions to information security (Dec 2026)',
      image: '/awards/msit-infosec-commendation-2026.webp',
    },
    {
      text: 'Grand Prize (최우수상), MSIT 2026 Information Security Idea Contest (SSL Manager)',
      link: 'https://kaist.ac.kr/news/html/news/?mode=V&mng_no=67970',
      project: 'web-cert-automation',
    },
    {
      text: 'President’s Commendation, KAIST 54th Anniversary, for the Next-Generation Integrated Information System (Feb 2025)',
      image: '/awards/kaist-nextgen-commendation-2025.webp',
      project: 'kaist-next-gen-information-system',
    },
    {
      text: 'Bronze Prize, 2019 SW Challenge, Korea Software Industry Association (HighlightU)',
      image: '/awards/sw-challenge-bronze-2019.jpg',
      project: 'highlightu',
    },
    {
      text: 'Excellence Award, 2019 DaVinci SW TECH-FAIR, Chung-Ang University',
      image: '/awards/davinci-tech-fair-2019.jpg',
    },
  ],

  publications: [
    {
      type: 'Paper',
      title:
        'Recipient-Oriented Transaction for Preventing Double Spending Attacks in Private Blockchain',
      venue: 'IEEE SECON 2018 · with M. Shin, K. S. Kim, Y. Kang, J. Kim',
      link: 'https://ieeexplore.ieee.org/document/8397151/',
    },
    {
      type: 'Patent',
      title:
        'Recipient-oriented transaction verification method and apparatus for preventing double spending',
      venue: 'KR 10-2018-0089040 · 2018',
    },
  ],
};

const resumeKo: typeof resumeEn = {
  title: 'Hyunjae Lee — 정보보안 엔지니어',
  tagline:
    'KAIST 정보보안팀에서 웹 취약점 점검, 인증서 자동화, 웹 방화벽을 운영하고 있습니다. 생성형 AI 가드레일 연구도 맡았습니다.',
  bio: 'There is such a world to see.',
  role: '정보보안 엔지니어',
  location: '대한민국 대전',
  available: '정보보안팀 · KAIST',

  summary:
    'KAIST 정보보안팀에서 일하고 있습니다. 지금은 교내 ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">웹 취약점 정기 점검</strong>과 ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">웹 방화벽</strong>을 운영하고, 전산학부 수업에서 학생과 함께 만든 인증서 자동화 도구 ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">SSL Manager</strong>를 교내에 보급하고 있습니다. ' +
    '2026년에는 직원 현장연구의 연구책임자로 ' +
    '<span class="font-semibold text-accent-600 dark:text-accent-400">AI 보안</span> 연구를 했습니다. ' +
    '구성원이 외부 생성형 AI에 보내는 질의와 돌아오는 응답을 검사하는 ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">LLM 가드레일 게이트웨이</strong>를 만들고, 대학 행정 업무를 바탕으로 직접 만든 ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">평가 문항 205개</strong>로 시험했습니다. ' +
    '처음 측정했을 때는 공격의 30%를 놓쳤습니다. 원인이던 한국어 처리 문제를 고친 뒤에는 공격을 모두 잡았고, ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">정상 질의는 하나도 막지 않았습니다</strong>. 연구용 프로토타입이라 실제 운영에는 적용하지 않았습니다. ' +
    '정보보안팀에서의 첫 1년은 국가정보원·과기정통부와 협력해 ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">연 100건 이상의 보안성 검토</strong>와 감사 대응을 맡았습니다. ' +
    '그 전 5년은 정보전산팀에서 학사 시스템을 담당했고, ' +
    '<strong class="text-zinc-900 dark:text-zinc-100">약 USD 130M</strong> 규모 차세대 통합정보시스템 구축 때 학사 모듈 실무를 맡았습니다.',

  experience: [
    {
      period: '2020 — 현재',
      role: '기술원 (Engineer)',
      org: 'KAIST',
      location: '대한민국 대전',
      phases: [
        {
          period: '2026.07 — 현재',
          focus: '정보보안팀 · 웹 보안',
          points: [
            '직원 현장연구 「생성형 AI 도입을 위한 보안 프레임워크 및 가드레일 실증 연구」 연구책임자(3인). 구성원이 외부 생성형 AI와 주고받는 질의와 응답을 검사하는 게이트웨이 프로토타입(송신 8단계, 수신 6단계)을 만들고 평가 문항 205개로 시험함. 첫 측정에서 공격의 30%를 놓쳤으나, 원인이던 한국어 처리 결함을 고쳐 놓친 공격과 정상 질의 오차단을 모두 0건으로 줄임. 검사 시간은 GPU 없이 약 6ms. 연구는 완료했고 기관 운영 환경에는 적용하지 않음.',
            '2026년 하반기 교내 웹 취약점 정기 점검 담당. 계획 대상을 모두 점검했고, 상용 스캐너로 점검하지 못한 사이트는 nuclei로 직접 점검함. 취약점이 나온 사이트 담당자에게 조치 방법을 개별 안내하고 재점검으로 확인함.',
            '웹서버에 인증서 자동 발급·갱신을 설치하는 도구 SSL Manager를 교내에 보급하고 운영 중(2026.05~). 전산학부 〈전산학 프로젝트〉 수업에서 멘토로 운영·보안 기준을 정했고, 프로그램은 학생이 개발함. 이후 교내 적용과 판정 규칙, 기능 확장을 맡고 있음. 운영 이후 만료된 인증서 없음. 과기정통부 정보보호 아이디어 공모전 최우수상.',
            '홈페이지 담당자가 점검 신청, 결과서 확인, 조치, 재점검을 직접 하는 웹 보안 포털 SafeWeb 개발(정보보안팀 내 시범 운영 중). 승인 절차 대신 교내 대역과 사이트 소유권을 확인해야 점검이 시작되고, 결과서는 교내에서 규칙 기반으로 만듦. 외부 AI는 기본적으로 쓰지 않음.',
            '악성 URL IoC 판정 기준을 정리함(근거별 등급, 판정과 차단 범위를 따로 판단). KISA 주요정보통신기반시설 가이드를 바탕으로 원격 판정이 가능한 서버 보안 점검 항목 47개를 설계함.',
            '웹 방화벽(WAF) 운영. 공격은 막고 정상 접속은 막히지 않도록 정책을 조정함.',
          ],
        },
        {
          period: '2025.07 — 2026.07',
          focus: '정보보안팀 · 거버넌스',
          points: [
            'AI·클라우드 서비스와 외부 연계를 포함한 교내 정보화사업 보안성 검토를 연 100건 이상 수행. 국가정보원 사이버보안 기본지침을 기준으로 국가정보원, 과학기술정보통신부와 협의함.',
            '과기정통부 정보보안·개인정보 감사 대응 담당. 지적사항마다 원인을 분석하고 이의신청과 보완자료를 준비해 기관 평가 등급이 올라감. 같은 지적이 반복되지 않도록 내부 절차도 고침.',
            '전 부서 대상 정기 실태점검과 불시감찰 수행.',
            '보안 USB, 매체제어 시스템, 저장매체 자성소거 등 매체 보안 운영. 실무자 보안 교육을 기획해 직접 강의했고, 보안 정책과 예산을 관리함.',
          ],
        },
        {
          period: '2020 — 2025.07',
          focus: '정보전산팀 · 학사 시스템',
          points: [
            '3년간 약 USD 130M 규모로 진행된 차세대 통합정보시스템 구축에서 학사 모듈(교과과정, 수강신청, 수업, 졸업) 실무를 맡아 설계부터 검증, 테스트, 운영 배포까지 참여함.',
            '전산, 전기전자, 기계 등 여러 학과의 공통·전공 졸업요건 1,400건 이상을 검토해 새 시스템 기준으로 다시 정리하고, 규정과 시스템이 어긋나 있던 부분을 바로잡음.',
            '졸업사정 예외 처리와 인턴십·특강·대체교과목 반영 로직을 다시 설계하고, 논문 심사(프로포절, 디펜스, 외부 심사위원) 관리를 고쳐 반복되던 오류를 없앰.',
            '학사 모듈의 보안과 개인정보 보호 담당. 학생, 교수, 학과, 학사팀별 접근 권한 설계와 검증, 고유식별정보 암호화와 화면·출력물 마스킹, 개인정보 영향평가 요건과 접속기록 반영, 오픈 전 취약점 점검 결과 조치.',
            '시스템 전환 시기와 겹친 졸업 시즌에 2,000명 이상의 졸업 확정과 학위 수여를 중단 없이 처리하고, 학위기·학위명·학위번호 발급 기능을 새로 만듦.',
          ],
        },
      ],
    },
    {
      period: '2020.01 — 2020.06',
      role: '연구원',
      org: 'TmaxSoft',
      location: '경기도 성남',
      points: [
        'Tomcat(WAS)과 Spring 프레임워크 기반 엔터프라이즈 제품을 개발·유지보수.',
        '레거시 제품을 Docker·Kubernetes를 사용해 클라우드 네이티브 인프라(Hyper Cloud)로 전환.',
      ],
    },
    {
      period: '2019.07 — 2019.08',
      role: '데이터 사이언티스트',
      org: 'Head Start',
      location: '미국 새너제이',
      points: ['실리콘밸리 여름 인턴십 기간 동안 데이터 사이언티스트로서 머신러닝 모델을 구축·평가.'],
    },
    {
      period: '2018 — 2019',
      role: '학부 연구원',
      org: '중앙대학교 분산플랫폼·보안 연구실',
      location: '서울',
      points: ['프라이빗 블록체인의 이중지불 방지를 연구해 IEEE 논문 게재와 특허 출원으로 이어짐.'],
    },
  ],

  education: [
    {
      period: '2013 — 2020',
      title: '컴퓨터공학 학사',
      org: '중앙대학교',
      location: '서울',
      link: 'https://www.cau.ac.kr/',
    },
    {
      period: '2018 — 2019',
      title: '정보시스템 (교환학생)',
      org: 'ECE Paris',
      location: '프랑스 파리',
      link: 'https://www.ece.fr/',
    },
  ],

  skills: [
    {
      group: 'AI 보안',
      items: ['LLM 가드레일', '프롬프트 인젝션 방어', 'RAG 권한 통제', 'AI 레드팀 평가', 'OWASP LLM Top 10 · MITRE ATLAS', 'N2SF · AI 거버넌스'],
    },
    {
      group: '보안',
      items: ['웹 취약점 점검(nuclei)', 'SSL/TLS · PKI · ACME', '웹 방화벽(WAF)', '위협 인텔리전스 · IoC 판정', '악성코드 분석 · MITRE ATT&CK', '보안성검토 · 감사 · 정책'],
    },
    {
      group: 'AI / 머신러닝',
      items: ['머신러닝', '딥러닝', 'LLM · 생성형 AI', '한국어 NER(ONNX)', 'AI 코딩 에이전트'],
    },
    { group: '클라우드 · 인프라', items: ['Docker', 'Kubernetes', 'CI/CD', 'Linux · Windows Server', 'DNS'] },
    { group: '시스템 · 개발', items: ['Python', 'FastAPI', 'Java', 'Spring Framework', '엔터프라이즈 시스템'] },
  ],

  certifications: [
    {
      name: '정보처리기사',
      issuer: '과학기술정보통신부',
      date: '2024.09',
    },
    {
      name: 'OPIc 영어: Advanced Low (AL), 최고 등급',
      issuer: 'ACTFL',
      date: '2025.12',
      note: 'AL은 OPIc에서 부여하는 최고 등급 · 2027.12까지 유효',
    },
  ],

  training: [
    { name: '로컬 LLM 구축 및 실무 적용', issuer: '사이버안보훈련센터', date: '2026.06', hours: '21시간' },
    { name: '정보화사업 보안성 검토', issuer: '사이버안보훈련센터', date: '2026.05', hours: '7시간' },
    { name: 'Network 보안 Essentials', issuer: '멀티캠퍼스', date: '2026.03', hours: '34시간' },
    { name: '정보보호 기본 — Information Security Essentials', issuer: '멀티캠퍼스', date: '2025.12', hours: '34시간' },
    { name: '프로젝트로 완성하는 쌩기초 네트워크', issuer: '멀티캠퍼스', date: '2025.05', hours: '34시간' },
    { name: 'Spring Framework를 활용한 OpenAPI 서비스 개발', issuer: '멀티캠퍼스', date: '2024.01', hours: '34시간' },
    { name: 'DBMS 이론과 실무 활용', issuer: '멀티캠퍼스', date: '2023.07', hours: '34시간' },
    { name: '업무에 바로 쓰는 SQL 활용실습', issuer: '멀티캠퍼스', date: '2023.02', hours: '35시간' },
    { name: 'DevOps를 위한 도커와 쿠버네티스', issuer: '멀티캠퍼스', date: '2022.04', hours: '34시간' },
    { name: '클라우드 컴퓨팅 기초 (Cloud 101)', issuer: 'Coursera(LearnQuest)', date: '2022.03' },
    { name: '원샷! Java Project — 웹 역량 강화(실습)', issuer: '멀티캠퍼스', date: '2021.12', hours: '35시간' },
    { name: 'JSP & Servlet Programming', issuer: '멀티캠퍼스', date: '2021.02', hours: '34시간' },
  ],

  languages: [
    { name: '한국어', level: '모국어' },
    { name: '영어', level: '업무상 능숙', badge: 'OPIc AL · 최고 등급' },
    { name: '스페인어', level: '초급' },
    { name: '프랑스어', level: '초급' },
  ],

  honors: [
    {
      badge: '장관 표창',
      text: '과학기술정보통신부, 정보보호 강화 유공 (2026.12)',
      image: '/awards/msit-infosec-commendation-2026.webp',
    },
    {
      text: '과학기술정보통신부 2026년 정보보호 아이디어 공모전 최우수상 (SSL Manager)',
      link: 'https://kaist.ac.kr/news/html/news/?mode=V&mng_no=67970',
      project: 'web-cert-automation',
    },
    {
      text: 'KAIST 개교 54주년 총장 표창, 차세대 통합정보시스템 구축 (2025.02)',
      image: '/awards/kaist-nextgen-commendation-2025.webp',
      project: 'kaist-next-gen-information-system',
    },
    {
      text: '2019 SW 챌린지 동상, 한국소프트웨어산업협회 (HighlightU)',
      image: '/awards/sw-challenge-bronze-2019.jpg',
      project: 'highlightu',
    },
    {
      text: '2019 다빈치 SW TECH-FAIR 우수상, 중앙대학교',
      image: '/awards/davinci-tech-fair-2019.jpg',
    },
  ],

  publications: [
    {
      type: '논문',
      title:
        'Recipient-Oriented Transaction for Preventing Double Spending Attacks in Private Blockchain',
      venue: 'IEEE SECON 2018 · 공저 M. Shin, K. S. Kim, Y. Kang, J. Kim',
      link: 'https://ieeexplore.ieee.org/document/8397151/',
    },
    {
      type: '특허',
      title:
        'Recipient-oriented transaction verification method and apparatus for preventing double spending',
      venue: 'KR 10-2018-0089040 · 2018',
    },
  ],
};

export const resume = { en: resumeEn, ko: resumeKo };
