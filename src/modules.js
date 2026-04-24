// 실외 조합놀이대 모듈 카탈로그
// 각 모듈은 카테고리, 기본 치수(mm), 안전 연령, 기본 색상, SVG 아이콘을 갖는다.
// 디자이너 캔버스는 상단(top-down) 뷰를 기준으로 width(X) × depth(Y) 를 사용한다.
// height 는 참고용 메타데이터로 속성 패널에서만 표시한다.

export const CATEGORIES = [
  { id: 'structure', label: '구조', color: '#6b7280' },
  { id: 'slide',     label: '슬라이드', color: '#f97316' },
  { id: 'climb',     label: '등반', color: '#16a34a' },
  { id: 'transit',   label: '이동·다리', color: '#0891b2' },
  { id: 'motion',    label: '운동', color: '#e11d48' },
  { id: 'sensory',   label: '감각·인터랙션', color: '#7c3aed' },
];

// 공통 icon helper — SVG viewBox 100x100 기준
const icon = (svg) => `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">${svg}</svg>`;

export const MODULES = [
  // ─── A. 구조 ────────────────────────────────────────────
  {
    id: 'platform', name: '플랫폼', category: 'structure',
    width: 1200, depth: 1200, height: 600,
    minAge: 3, maxAge: 12, color: '#b45309',
    desc: '기본 데크. 타워/슬라이드의 베이스가 된다.',
    icon: icon('<rect x="15" y="15" width="70" height="70" fill="currentColor" opacity=".85" rx="4"/><path d="M15 50h70M50 15v70" stroke="#fff" stroke-width="2"/>'),
  },
  {
    id: 'tower', name: '타워', category: 'structure',
    width: 1500, depth: 1500, height: 2400,
    minAge: 5, maxAge: 12, color: '#6b7280',
    desc: '4면 연결 가능한 수직 구조. 슬라이드/사다리 결합.',
    icon: icon('<rect x="20" y="15" width="60" height="70" fill="none" stroke="currentColor" stroke-width="5"/><path d="M20 35h60M20 55h60M20 75h60" stroke="currentColor" stroke-width="3"/>'),
  },
  {
    id: 'roof-gable', name: '박공 지붕', category: 'structure',
    width: 1500, depth: 1500, height: 800,
    minAge: 3, maxAge: 12, color: '#dc2626',
    desc: '삼각형 박공 지붕. 타워 상단 설치.',
    icon: icon('<path d="M10 75 L50 20 L90 75 Z" fill="currentColor" opacity=".85"/><path d="M10 75h80" stroke="#fff" stroke-width="3"/>'),
  },
  {
    id: 'post', name: '기둥', category: 'structure',
    width: 120, depth: 120, height: 2400,
    minAge: 3, maxAge: 12, color: '#3f3f46',
    desc: '단독 지지 기둥. 모듈 간 지지대.',
    icon: icon('<rect x="42" y="10" width="16" height="80" fill="currentColor"/><rect x="35" y="85" width="30" height="6" fill="currentColor"/>'),
  },
  {
    id: 'stairs', name: '계단', category: 'structure',
    width: 800, depth: 1400, height: 600,
    minAge: 3, maxAge: 12, color: '#a16207',
    desc: '플랫폼 진입용 계단 (3~5단).',
    icon: icon('<path d="M15 85h20v-15h15v-15h15v-15h15v-15h10" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="miter"/>'),
  },
  {
    id: 'railing', name: '난간', category: 'structure',
    width: 1200, depth: 80, height: 900,
    minAge: 3, maxAge: 12, color: '#4b5563',
    desc: '플랫폼 가장자리 안전 난간.',
    icon: icon('<path d="M10 30h80M10 70h80" stroke="currentColor" stroke-width="5"/><path d="M20 30v40M40 30v40M60 30v40M80 30v40" stroke="currentColor" stroke-width="3"/>'),
  },

  // ─── B. 슬라이드 ────────────────────────────────────────
  {
    id: 'slide-straight', name: '직선 미끄럼틀', category: 'slide',
    width: 700, depth: 3000, height: 1800,
    minAge: 3, maxAge: 10, color: '#f97316',
    desc: '기본 직선형 미끄럼틀.',
    icon: icon('<path d="M30 15 L30 50 Q30 75 55 80 L85 85" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>'),
  },
  {
    id: 'slide-wave', name: '웨이브 미끄럼틀', category: 'slide',
    width: 700, depth: 3500, height: 1800,
    minAge: 4, maxAge: 10, color: '#fb923c',
    desc: '파도형 웨이브 미끄럼틀.',
    icon: icon('<path d="M20 25 Q35 45 50 30 T85 55 Q70 75 55 65 T20 85" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>'),
  },
  {
    id: 'slide-spiral', name: '나선 미끄럼틀', category: 'slide',
    width: 2000, depth: 2000, height: 2200,
    minAge: 5, maxAge: 12, color: '#ea580c',
    desc: '360° 회전 나선형 슬라이드.',
    icon: icon('<circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="6"/><circle cx="50" cy="50" r="16" fill="none" stroke="currentColor" stroke-width="6"/><path d="M50 20 L50 34" stroke="currentColor" stroke-width="6"/>'),
  },
  {
    id: 'slide-tube', name: '터널 미끄럼틀', category: 'slide',
    width: 900, depth: 3200, height: 2000,
    minAge: 5, maxAge: 12, color: '#f59e0b',
    desc: '밀폐형 튜브 미끄럼틀.',
    icon: icon('<path d="M20 30 Q20 20 30 20 H70 Q80 20 80 30 V70 Q80 80 70 80 H30 Q20 80 20 70 Z" fill="none" stroke="currentColor" stroke-width="6"/><path d="M20 50 H80" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"/>'),
  },

  // ─── C. 등반 ───────────────────────────────────────────
  {
    id: 'climbing-wall', name: '클라이밍 월', category: 'climb',
    width: 1000, depth: 200, height: 1800,
    minAge: 5, maxAge: 12, color: '#16a34a',
    desc: '홀드가 부착된 암벽 등반 패널.',
    icon: icon('<rect x="15" y="15" width="70" height="70" rx="4" fill="currentColor" opacity=".2"/><circle cx="30" cy="30" r="5" fill="currentColor"/><circle cx="65" cy="35" r="6" fill="currentColor"/><circle cx="40" cy="55" r="5" fill="currentColor"/><circle cx="70" cy="65" r="4" fill="currentColor"/><circle cx="25" cy="75" r="5" fill="currentColor"/>'),
  },
  {
    id: 'rope-climb', name: '로프 클라이밍', category: 'climb',
    width: 300, depth: 300, height: 2200,
    minAge: 6, maxAge: 12, color: '#15803d',
    desc: '수직 로프 등반.',
    icon: icon('<path d="M50 10 L50 90" stroke="currentColor" stroke-width="4"/><path d="M42 20 L58 25 M42 35 L58 40 M42 50 L58 55 M42 65 L58 70 M42 80 L58 85" stroke="currentColor" stroke-width="3"/>'),
  },
  {
    id: 'net-climber', name: '그물 클라이밍', category: 'climb',
    width: 1500, depth: 200, height: 2000,
    minAge: 5, maxAge: 12, color: '#22c55e',
    desc: '그물형 등반 네트.',
    icon: icon('<path d="M15 15 L85 85 M85 15 L15 85 M50 15 L50 85 M15 50 L85 50 M30 15 L30 85 M70 15 L70 85 M15 30 L85 30 M15 70 L85 70" stroke="currentColor" stroke-width="2"/>'),
  },
  {
    id: 'climb-ladder', name: '클라이밍 사다리', category: 'climb',
    width: 600, depth: 300, height: 1800,
    minAge: 4, maxAge: 12, color: '#65a30d',
    desc: '경사 클라이밍 사다리.',
    icon: icon('<path d="M30 10 L30 90 M70 10 L70 90" stroke="currentColor" stroke-width="5"/><path d="M30 25 H70 M30 40 H70 M30 55 H70 M30 70 H70 M30 85 H70" stroke="currentColor" stroke-width="4"/>'),
  },

  // ─── D. 이동·다리 ──────────────────────────────────────
  {
    id: 'rope-bridge', name: '밧줄 다리', category: 'transit',
    width: 600, depth: 2500, height: 1200,
    minAge: 5, maxAge: 12, color: '#0891b2',
    desc: '흔들리는 밧줄 현수교.',
    icon: icon('<path d="M10 50 Q50 75 90 50" fill="none" stroke="currentColor" stroke-width="5"/><path d="M20 55 L20 70 M35 62 L35 75 M50 65 L50 78 M65 62 L65 75 M80 55 L80 70" stroke="currentColor" stroke-width="3"/>'),
  },
  {
    id: 'tunnel', name: '크롤 터널', category: 'transit',
    width: 900, depth: 1800, height: 900,
    minAge: 2, maxAge: 8, color: '#0e7490',
    desc: '기어서 통과하는 수평 터널.',
    icon: icon('<ellipse cx="50" cy="50" rx="38" ry="26" fill="none" stroke="currentColor" stroke-width="5"/><ellipse cx="50" cy="50" rx="24" ry="16" fill="currentColor" opacity=".3"/>'),
  },
  {
    id: 'monkey-bars', name: '구름 사다리', category: 'transit',
    width: 500, depth: 2400, height: 2200,
    minAge: 6, maxAge: 12, color: '#0284c7',
    desc: '수평 구름 사다리 (오버헤드 바).',
    icon: icon('<path d="M15 30 H85 M15 70 H85" stroke="currentColor" stroke-width="5"/><path d="M25 30 V70 M40 30 V70 M55 30 V70 M70 30 V70" stroke="currentColor" stroke-width="4"/>'),
  },
  {
    id: 'balance-beam', name: '평균대', category: 'transit',
    width: 200, depth: 2000, height: 400,
    minAge: 3, maxAge: 10, color: '#155e75',
    desc: '균형 감각을 키우는 평균대.',
    icon: icon('<rect x="10" y="42" width="80" height="16" fill="currentColor" rx="2"/><path d="M22 58 V78 M78 58 V78" stroke="currentColor" stroke-width="4"/>'),
  },

  // ─── E. 운동 ──────────────────────────────────────────
  {
    id: 'swing', name: '그네', category: 'motion',
    width: 2400, depth: 1800, height: 2300,
    minAge: 3, maxAge: 12, color: '#e11d48',
    desc: '2인 벨트형 그네 세트.',
    icon: icon('<path d="M15 20 H85" stroke="currentColor" stroke-width="5"/><path d="M30 20 L30 70 M45 20 L45 70" stroke="currentColor" stroke-width="3"/><rect x="22" y="70" width="16" height="6" fill="currentColor"/><path d="M60 20 L60 70 M75 20 L75 70" stroke="currentColor" stroke-width="3"/><rect x="52" y="70" width="16" height="6" fill="currentColor"/>'),
  },
  {
    id: 'spring-rider', name: '스프링 라이더', category: 'motion',
    width: 500, depth: 900, height: 850,
    minAge: 2, maxAge: 6, color: '#be123c',
    desc: '동물 모양 흔들이 탑승 기구.',
    icon: icon('<path d="M50 28 Q68 28 68 45 L68 55 L75 70 L55 70 L55 60 L45 60 L45 70 L25 70 L32 55 L32 45 Q32 28 50 28 Z" fill="currentColor" opacity=".85"/><circle cx="60" cy="40" r="2" fill="#fff"/><path d="M50 72 Q50 82 45 88 M50 72 Q50 82 55 88" stroke="currentColor" stroke-width="3" fill="none"/>'),
  },
  {
    id: 'fireman-pole', name: '소방봉', category: 'motion',
    width: 200, depth: 200, height: 2200,
    minAge: 5, maxAge: 12, color: '#9f1239',
    desc: '수직 하강 소방봉.',
    icon: icon('<circle cx="50" cy="15" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M50 23 L50 90" stroke="currentColor" stroke-width="6"/>'),
  },

  // ─── F. 감각·인터랙션 ──────────────────────────────────
  {
    id: 'sand-table', name: '모래놀이대', category: 'sensory',
    width: 1200, depth: 1200, height: 500,
    minAge: 2, maxAge: 8, color: '#7c3aed',
    desc: '모래놀이가 가능한 테이블.',
    icon: icon('<rect x="15" y="20" width="70" height="60" rx="4" fill="currentColor" opacity=".35"/><path d="M20 60 Q35 50 50 58 T80 62" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="30" cy="40" r="3" fill="currentColor"/><circle cx="60" cy="45" r="3" fill="currentColor"/><circle cx="72" cy="35" r="3" fill="currentColor"/>'),
  },
  {
    id: 'music-panel', name: '뮤직 패널', category: 'sensory',
    width: 800, depth: 120, height: 1200,
    minAge: 2, maxAge: 10, color: '#a855f7',
    desc: '실로폰/드럼이 결합된 악기 패널.',
    icon: icon('<rect x="20" y="20" width="60" height="60" rx="4" fill="none" stroke="currentColor" stroke-width="4"/><rect x="28" y="30" width="44" height="6" fill="currentColor"/><rect x="32" y="45" width="36" height="6" fill="currentColor"/><rect x="36" y="60" width="28" height="6" fill="currentColor"/>'),
  },
  {
    id: 'steering-wheel', name: '운전대 패널', category: 'sensory',
    width: 500, depth: 100, height: 900,
    minAge: 2, maxAge: 8, color: '#6d28d9',
    desc: '상상놀이용 운전대 패널.',
    icon: icon('<circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="50" r="6" fill="currentColor"/><path d="M50 26 V44 M50 56 V74 M26 50 H44 M56 50 H74" stroke="currentColor" stroke-width="4"/>'),
  },
];

export function modulesByCategory() {
  const map = new Map(CATEGORIES.map((c) => [c.id, { ...c, items: [] }]));
  for (const m of MODULES) map.get(m.category).items.push(m);
  return Array.from(map.values());
}

export function findModule(id) {
  return MODULES.find((m) => m.id === id);
}

export function findCategory(id) {
  return CATEGORIES.find((c) => c.id === id);
}
