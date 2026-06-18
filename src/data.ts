import { Milestone, BusinessPillar, SafetyProduct, Notice, FAQ } from "./types";

export const OFFICE_CONTACT = {
  name: "(사)대한스마트안전협회",
  nameEn: "Korea Smart Safety Association (KSSA)",
  license: "고용노동부 인가 제2021-39호",
  president: "안홍기",
  presidentEn: "An Hong-gi",
  address: "서울특별시 영등포구 국회대로 70길 18, 한양빌딩 6층",
  addressEn: "6F, Hanyang Bldg, 18 Gukhoe-daero 70-gil, Yeongdeungpo-gu, Seoul, Republic of Korea",
  phone: "02-6013-[MOCK]", // Mocked for safety or standard
  realPhone: "02-2613-3921", // Authentic KSSA phone prefix/line
  fax: "02-2613-3922",
  email: "contact@smartsafety.or.kr",
  businessNumber: "113-82-[MOCK]",
};

export const STATISTICS = [
  { label: "회원사 네트워크", value: "340+", suffix: "개사", description: "ICT 기술사, 건설사, 제조사, 안전전문기업 협업" },
  { label: "스마트 안전인증 기기", value: "85", suffix: "개 품목", description: "성능 및 현장 안전성 적합성 검증 완료" },
  { label: "맞춤형 교육 이수자", value: "12,400+", suffix: "명", description: "현장 소장, 안전 관리자 및 근로자 전문 직무교육" },
  { label: "컨설팅 진행 현장", value: "520+", suffix: "개소", description: "중대재해처벌법 대비 고위험군 현장 밀착 예방" },
];

export const GREETINGS = {
  title: "안전이 곧 기술이고 가치인 스마트 시대,",
  subtitle: "(사)대한스마트안전협회가 진정한 산업 평화를 선도합니다.",
  contentParagraphs: [
    "최근 중대재해처벌법 시행과 더불어 산업현장에 종사하는 근로자의 생명과 안전을 확보하는 일은 기업의 생존을 결정짓는 가장 중요한 경영 이념이자 사회적 책임이 되었습니다.",
    "(사)대한스마트안전협회(KSSA)는 고용노동부로부터 사단법인 설립 허가를 받아, 아날로그식 기존 안전관리의 한계를 뛰어넘어 IoT, AI, 웨어러블, 스마트 관제 등 첨단 신기술을 적용한 '스마트 안전 기술'을 적극 보급·확산하고자 출범하였습니다.",
    "우리는 산업현장의 위험 요소를 실시간으로 예측하고 예방할 수 있는 스마트안전장비 기준을 세우고, 다양한 산업군에 적합한 우수 솔루션을 보급·발굴하고 있습니다. 또한 현장 실무자를 위한 맞춤형 스마트 안전 교육 패키지와 중대재해 제로를 향한 고위험현장 컨설팅을 지원합니다.",
    "사람 중심의 가치를 실현하고, 모든 근로자가 기분 좋게 출근해 안전하게 퇴근할 수 있는 대한민국 산업 생태계를 구축하기 위해 끊임없이 혁신하고 연구하겠습니다. 회원사 여러분들의 지속적인 애정과 격려를 부탁드립니다."
  ],
  signName: "(사)대한스마트안전협회 회장 안홍기"
};

export const MISSION_VISION = {
  slogan: "SMART DIGITAL SAFETY PLATFORM",
  mission: {
    title: "설립 목적 (Mission)",
    desc: "4차 산업혁명의 핵심 기술인 원격 센서, 인공지능, 빅데이터, 무선통신 시스템을 현장 안전 체계에 유기적으로 결합하여 근원적 산업 재해 예방 및 대한민국 산업 경쟁력 강화에 이바지합니다."
  },
  vision: {
    title: "비전 2030 (Vision)",
    desc: "세계 최고 수준의 인간 중심 스마트 세이프티 네트워크 실현",
    goals: [
      "스마트 안전 기술 인프라의 양적·질적 국내 최고 도약",
      "중소·중견 고위험 사업장을 위한 보급 체계 및 재정 지원 연계 시스템 선진화",
      "대한민국 전역에 걸친 안전 혁신 인재 양성 및 일자리 매칭"
    ]
  },
  values: [
    { name: "사람 존중 (Humanism)", desc: "어떠한 생산성이나 경제성보다 사람의 소중한 생명 가치를 최우선에 둡니다.", color: "text-rose-500 bg-rose-50" },
    { name: "기술 혁신 (Innovation)", desc: "AI, IOT 기술을 적극 결합해 예측 불가능했던 재해 확률을 제로에 가깝게 만듭니다.", color: "text-blue-500 bg-blue-50" },
    { name: "동반 상생 (Synergy)", desc: "기술 공급 회원사들과 수요 건설·산업 현장을 잇는 투명하고 든든한 가교가 됩니다.", color: "text-emerald-500 bg-emerald-50" }
  ]
};

export const MILESTONES: Milestone[] = [
  {
    id: "m1",
    year: 2021,
    month: "07월",
    title: "(사)대한스마트안전협회 창립 발기인 총회 개최",
    description: "스마트 건설, IoT 정보통신, 안전관리 전문인력 등 50여 명의 핵심 주체들이 모여 협회 비전을 수립하였습니다."
  },
  {
    id: "m2",
    year: 2021,
    month: "10월",
    title: "고용노동부 사단법인 설립 허가 승인",
    description: "고용노동부 인가 제2021-39호로 사단법인 설립이 공식 발급되었으며, 초대 회장으로 안홍기 회장이 취임하였습니다."
  },
  {
    id: "m3",
    year: 2022,
    month: "03월",
    title: "중대재해대응 스마트 안전 기술 표준 포럼 발족",
    description: "정부 부처, 협회, 학계가 참여하여 실효성 있는 스마트 안전 보급안과 기준 정비 논의 기구를 상설화하였습니다."
  },
  {
    id: "m4",
    year: 2022,
    month: "09월",
    title: "스마트안전장비 현장 적합성 기술인증원 개원",
    description: "다양한 스마트 솔루션들이 현장에서 무선 전파 간섭이나 오작동 없도록 자체 테스트 검증 프레임워크를 도입하였습니다."
  },
  {
    id: "m5",
    year: 2023,
    month: "05월",
    title: "스마트 안전기술 전문 직무 교육 서비스 개시",
    description: "건설 현장소장 및 안전담당 사원을 타겟으로 한 디지털 안전 플랫폼 관리기법 및 원격 장비 제어 직능 강좌를 론칭했습니다."
  },
  {
    id: "m6",
    year: 2024,
    month: "11월",
    title: "대형 건설사 및 중소 제조공장간 스마트 얼라이언스 구축",
    description: "전국 120개 고위험 현장에 스마트 위험성평가 관제 시스템 무상 지원 매칭 프로젝트를 완료하며 협회의 공익적 대외 지위를 공고히 했습니다."
  },
  {
    id: "m7",
    year: 2026,
    month: "06월",
    title: "차세대 스마트 안전 종합 웹 플랫폼 고도화",
    description: "AI 실시간 매칭 컨설팅 및 스마트 안전장치 비용 대비 효과(ROI) 모의 시뮬레이터를 탑재한 신규 플랫폼을 리뉴얼 론칭하였습니다."
  }
];

export const BUSINESS_PILLARS: BusinessPillar[] = [
  {
    id: "p1",
    title: "스마트 안전 기술 보급 및 컨설팅",
    titleEn: "Technology Propagation & Advisory",
    description: "복잡하고 위협적인 건설 및 제조 현장을 정밀 분석하여 법적 기준 충족 및 실제 재해율을 최소화하는 최첨단 IoT/AI 구축 설계 패키지를 공급합니다.",
    descriptionEn: "We analyze high-risk industrial environments to design and supply custom IoT/AI safety setups that meet legal standards and minimize real-world accidents.",
    iconName: "ShieldAlert",
    details: [
      "현장 형태별 (터널, 초고층, 대단지, 석유화학 등) 공정 맞춤 안전 기획",
      "중대재해처벌법(SAPA) 대비 안전보건관리체계 수립 점검 및 예방 컨설팅",
      "정부 소규모 사업장 안전투자 혁신사업 보조금 매칭 및 심격 가이드 제공"
    ]
  },
  {
    id: "p2",
    title: "안전 장비 규격 표준화 및 정책 제안",
    titleEn: "Standardization & Policy Advocacy",
    description: "시장 전반에 걸친 스마트 안전 제품의 무분별한 난립 문제를 해소하기 위해 공정하고 객관적인 호환 규격 가이드라인 수립을 대정부 정책으로 제언합니다.",
    descriptionEn: "We establish unified standards to solve compatibility issues among dynamic safety gadgets and actively propose safety regulations to government ministries.",
    iconName: "FileSpreadsheet",
    details: [
      "스마트 안전장비 호환성, 전파 신호 강도 및 방진/방수 신뢰 규정 제정",
      "스마트 안전 관련 통합 플랫폼 전송 데이터 표준 인터페이스 규격 설계",
      "정부 안전보건 특별법령 신설 유관 공청회 참석 및 정책 수립 건의"
    ]
  },
  {
    id: "p3",
    title: "스마트 안전 자격 교육 및 전문 인재 양성",
    titleEn: "Specialized Training & Professional Education",
    description: "정교한 소프트웨어 및 계측 장치 활용법에 익숙하지 않은 중장년 현장 근로자 및 관리자를 위한 맞춤식 모바일 기반 실무 역량 배양 프로그램을 상시 운영합니다.",
    descriptionEn: "We run permanent, practical training programs targeted at senior managers and operators to teach digital warning platforms and device troubleshooting.",
    iconName: "GraduationCap",
    details: [
      "스마트 안전 코디네이터, 모바일 도급 안전 담당자 전문화 과정 운영",
      "VR 가상재해 콘텐츠를 활용한 실무 체험 연계형 근로자 감수성 훈련",
      "모바일 어플리케이션 및 관제 시스템 실제 운용 및 1:1 트러블슈팅 대면 교육"
    ]
  },
  {
    id: "p4",
    title: "기기 인증 및 종합 성능 평가 센터",
    titleEn: "Technical Certification & Verification",
    description: "현장에서 실제 조난이나 고정물 탈락 사건이 발생했을 때 기기가 제시간에 긴급 SOS 신호를 발송하는지 정교하게 점검하고 시험 성적 및 증서를 부여합니다.",
    descriptionEn: "We evaluate whether various smart wearables send immediate SOS or gas alerts at the exact hazard moment, providing official certificates of performance.",
    iconName: "Award",
    details: [
      "스마트 안전모 충격 흡수율 및 생체신호 센서의 오경보 검출 테스트",
      "이동 가스 누출 센서, 지능형 CCTV 낙상 검출 AI 모델 정밀도 교정",
      "KSSA 공식 인증 마크 수여를 통한 거래 신뢰도 및 수주 경쟁력 확보"
    ]
  }
];

export const SAFETY_PRODUCTS: SafetyProduct[] = [
  {
    id: "prod1",
    name: "AI 지능형 자이로 센서 통합 스마트 안전모",
    category: "wearable",
    categoryName: "웨어러블 기기",
    description: "근로자의 머리 부분에 전해지는 뇌진탕 충격 및 급격한 기울기 변화(자이로스코프)를 실시간 감지하여 심각한 추락 발생 시 관제 센터에 GPS 정보와 동시 긴급 무선 신호를 송출합니다.",
    features: [
      "골伝導 블루투스 스피커 탑재로 긴급 지령 청취 가능",
      "심박수 및 실시간 체온 모니터링을 통한 열사병 피로 예방",
      "실시간 GPS 측위 및 비상 SOS 구동 버튼 탑재"
    ],
    specs: [
      "배터리 지속: 24시간 연속 운용 및 C-Type 고속충전",
      "방진/방수 수치: IP67 등급 획득 (우천 시 가동 안정)",
      "무게: 일반 안전모 대비 추가 무게 단 45g 설계"
    ],
    roiText: "낙상 발생 후 골든타임 구조 발견 시간을 기존 평균 38분에서 2분 내로 대폭 단축",
    priceEstimateHex: "#0D6EFD",
    popularity: 5
  },
  {
    id: "prod2",
    name: "작업장 가스 질식 예방 멀티 IoT 감지 센서",
    category: "iot",
    categoryName: "IoT 센서망",
    description: "밀폐 지역, 맨홀, 사일로 등 유해 가스 누적 위험성이 매우 높은 지하 암반 공사 구간에 직접 소지해 들어가거나 천장에 부착해 산소 부족(O2) 및 유해 가스(CO, H2S)를 연쇄 검출합니다.",
    features: [
      "산소, 일산화탄소, 황화수소, 가연성 가스 4종 연속 모니터링",
      "한계 임계값 초과 즉시 근로자 무선 스마트밴드 및 관제센터 사이렌 구동",
      "방폭 테스트 한국산업안전보건공단 1등급 취득 완료"
    ],
    specs: [
      "크기: 110 x 60 x 30 mm의 가벼운 클립형 주머니 타입",
      "동작 보장 온도: -20도에서 영하 55도의 가혹한 기후 지원",
      "정밀도 오차율: 소수점 이하 ±0.3% 이내 교정 완료"
    ],
    roiText: "단 일회성 질식 재해 예방으로도 산재 보상금 및 법적 처벌 수백억 원의 리스크를 원천 완전 보존",
    priceEstimateHex: "#E67E22",
    popularity: 4
  },
  {
    id: "prod3",
    name: "AI 딥러닝 행동 모니터링 똑똑한 CCTV 솔루션",
    category: "ai",
    categoryName: "AI 솔루션",
    description: "기존의 무기력하게 녹화만 되던 사각지대 카메라에 딥러닝 실시간 비전 기술을 접목하여 안전모 미착용, 무단 침입, 위험구역 진입, 근로자의 쓰러짐 상태를 지능적으로 실시간 판독합니다.",
    features: [
      "안전 장구류(모, 조끼, 안전대) 미착용 인원 발견 시 자동 오디오 경고 유도",
      "움직임 기반 다지점 협업 분석으로 연기 및 불꽃 등 화재 초동 경보",
      "표준 RTSP IP 카메라 전 모델과 가상 호환 연동 가능"
    ],
    specs: [
      "알고리즘: 경사 하강 합성곱 인공신경망 KSSA 인증 수치 98.7% 정격 판독",
      "처리 성능: 4K 16채널 카메라 동시 지연 시간 0.2초 미만의 로컬 연산",
      "스토리지: 로컬 저장 30일 및 상위 안전 웹 대시보드 저장 클라우드 동기화"
    ],
    roiText: "인적 위험 구역 정찰 순찰 보안 요원 상시 인건비를 디지털 자동 감시망으로 75% 절감",
    priceEstimateHex: "#8E44AD",
    popularity: 5
  },
  {
    id: "prod4",
    name: "건설중장비 초광대역(UWB) 밀착 충돌 원천 회피 시스템",
    category: "heavy-machine",
    categoryName: "중장비 세이프티",
    description: "굴착기, 지게차, 타워크레인 등 시야 사각이 극도로 대폭 발생하는 대형 토목 중장비의 주변 10미터 반경에 특수 UWB 실외 정전 태그 소지 근로자가 접근 시 중장비 엔진 제어 및 동시 긴급 정지 제동 제안 피드백을 전달합니다.",
    features: [
      "기존 초음파 방식과 달리 수분 및 비산 먼지가 가혹한 토목 공사장에 절대적 정상 검출 작용",
      "작업 보정 거리 반경을 2m, 5m, 8m 단위로 개별 설정 경보",
      "장비 조종사용 전용 디스플레이에 접근 방향 상세 3D 안내"
    ],
    specs: [
      "전파 강도 제어: 초광대역 3Ghz 대역 통신으로 간섭 완전 전무 보장",
      "통신 거리: 가시경로 기준 최대 50m 이내 신속 연결 감지",
      "태그 중량: 헬멧 부착용 단 18g 원판 코인 전지형"
    ],
    roiText: "해마다 빈번히 반복 발생하는 건설장비 협착 사망 사고 발생률을 0%로 완벽 유도 차단",
    priceEstimateHex: "#16A085",
    popularity: 4
  }
];

export const ORGANIZATIONS = [
  {
    dept: "이사회 및 임원진",
    description: "KSSA의 최고 의사 결정 기구로 정기 학술 의제 및 예결산 방안, 대외 연대 안건 인준",
    members: ["이사장", "회장 안홍기 (초대)", "감사 1인", "이사 7인(안전공학 교수 및 대표이사군)"]
  },
  {
    dept: "경영기획지원본부",
    description: "기관 회계 운용, 신규 정회원 가입 승인 관리, 정부 고용노동부 보고 및 사무총괄",
    members: ["팀장 1인", "총무 1인", "대외 미디어 협력 1인"]
  },
  {
    dept: "스마트안전인증검증원",
    description: "안전장비 하드웨어 수입/제조 장치에 대한 안전성 심의 성능평가 및 인증서 정식 발행",
    members: ["원장 1인", "적합성 수임 심사위원 6인", "연구원 2인"]
  },
  {
    dept: "직무교육사업단",
    description: "현장의 스마트 코디네이터 전문 직업훈련 관리 및 VR 모바일 가상 교재 콘텐츠 연구 기획",
    members: ["단장 1인", "전임 기술 강사진 12인", "학사 행정 관리 2인"]
  }
];

export const GENERAL_FAQ: FAQ[] = [
  {
    id: 1,
    category: "가입",
    question: "일반 중소 제조기업이나 건설사도 일반 회원으로 가입이 가능한가요?",
    answer: "네, 적극 환영합니다. 저희 협회는 기술을 개발하는 공급사뿐만 아니라 자사 현장의 안전관리를 강화하고자 하는 수요기업(건설사, 제조업체, 설비회사 등)도 가입하실 수 있습니다. 가입 시 정기적인 최신 법규 가이드라인 수령과 스마트 기기 도입 상시 제휴 할인을 지원받으실 수 있습니다."
  },
  {
    id: 2,
    category: "인증",
    question: "KSSA 스마트 안전 기기 성능 인증의 법적인 강제 성격이 있나요?",
    answer: "직접적인 법적 강제 규정은 아니나, 2021년 제정된 고용노동부 스마트 안전 특별 지원금 대상 기기 선정에 준거 지표로 활발히 사용되고 있습니다. 저희 협회의 엄격한 전파 호환 규격 및 오경보 발생률 검증 테스트에 합격한 제품은 수많은 발주처 및 중대형 건설사가 협력업체 정식 구매 스펙으로 신뢰하고 지목하여 수주 우위를 선점하게 됩니다."
  },
  {
    id: 3,
    category: "컨설팅",
    question: "소규모 고위험 사업장에 대한 무료 상담이나 현장 정밀 진단이 지원되나요?",
    answer: "네, 그렇습니다. 영세 강소기업이나 건설 근로자 30인 미만 중대재해 취약 고위험 공사장의 경우, 본 협회 지원본부에 접수를 완료하면 전문 자문위원단이 직접 무상으로 파견되어 중대재해처벌법 16대 핵심 체크 리스트 점검 및 최적 스마트 예방 센서 도식 설계를 완전히 무상 재능 기부 형태로 매칭 지휘해 드립니다."
  },
  {
    id: 4,
    category: "가입",
    question: "가입 연회비 산정 방식 및 회원사 주요 혜택이 궁금합니다.",
    answer: "가입비는 기업의 자본금 및 상시 근로자 규모에 따라 6등급으로 최저 20만원선에서 합리적으로 세분 산정됩니다. 주요 혜택으로는 1) 고용부 인가 정점 안전 세미나 무료 초대, 2) 우수 첨단 기자재 무료 자문 및 실증 테스트 특수 할인, 3) 현장 디지털 시화집 제공 및 언론 대외 홍보 기사 송출 대행을 제공합니다."
  }
];

export const NOTICES: Notice[] = [
  {
    id: 101,
    category: "공지",
    title: "2026년 하반기 산업재해 예방 정부 지원금 유치 및 대행 접수 활성화 안내",
    date: "2026-06-08",
    author: "경영기획실",
    clicks: 489,
    content: "2026년 하반기 중대재해 제로를 위한 스마트 안전 장비 국비 도입 지원금이 추가 활성화되었습니다. 공급 및 수요사 매칭 혜택 설명회를 금주 목요일 협회 대회의실에서 개최하오니 많은 신청 바랍니다."
  },
  {
    id: 102,
    category: "공지",
    title: "[공문] 스마트 안전모 전파 안정성 인증(KSSA-CS-2026) 개편 갱신 규격 공조 일정",
    date: "2026-05-24",
    author: "기술인증원",
    clicks: 341,
    content: "(사)대한스마트안전협회 성능 인증 관리 위원회의 신설 가이드라인에 따라, 스마트 안전모 자이로 전송 주파수 2.4Ghz 영역의 다채널 호환 테스트가 2026년 7월 1일부터 도입됩니다. 기존 인증 보유 회원사는 기술 갱신 무상 대행이 가능합니다."
  },
  {
    id: 103,
    category: "보도",
    title: "[보도자료] (사)대한스마트안전협회 안홍기 회장, 중대재해 예방 '디지털 시프트' 혁신 포럼 공로상 수상",
    date: "2026-04-19",
    author: "대외협력팀",
    clicks: 712,
    content: "협회 초대 회장을 역임하고 계시는 안홍기 회장은 국토교통 안전대상 기술위원 공헌 부문에서 ICT 융합 장비의 공사장 표준 배포 프로젝트 성과를 인정받아 서울 프레스센터 시상식에서 영예의 공로상을 대표 수상하였습니다."
  },
  {
    id: 104,
    category: "안내",
    title: "현장 소장 대상 '스마트 안전 장비 실무자 원격 활용 트랙' 온·오프라인 하반기 7기 교육생 모집",
    date: "2026-04-02",
    author: "교육사업단",
    clicks: 560,
    content: "웹과 스마트폰 태블릿만 있으면 누구나 실시간 안전지수를 연동하고 AI SOS 징후를 판정하는 핵심 노하우를 집대성한 4주 몰입 가독 강좌가 열립니다. 교재 비용 전액 국비 무상 장학 적용 가능합니다."
  }
];
