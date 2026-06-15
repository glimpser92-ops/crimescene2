import { useEffect, useMemo, useState } from "react";
import {
  BadgeCheck,
  BookOpen,
  Briefcase,
  Check,
  ChevronRight,
  ClipboardList,
  Clock3,
  FileQuestion,
  Fingerprint,
  HelpCircle,
  KeyRound,
  Lightbulb,
  LockKeyhole,
  Map,
  MessageCircle,
  PackageOpen,
  Pin,
  RefreshCcw,
  Search,
  Send,
  Sparkles,
  Stamp,
  Target,
  Users,
  X,
} from "lucide-react";

const TEAM_QUESTION_BUDGET = 5;
const COMMON_EVIDENCE = ["E01", "E02", "E03", "E04", "E05", "E06"];
const STATEMENT_IDS = ["ST-park", "ST-oh", "ST-han", "ST-seo"];
const DECISION_EVIDENCE = ["E23", "E24"];
const CORRECT_EVIDENCE = new Set(["E02", "E04", "E07", "E08", "E09", "E10", "E17", "E23", "E24"]);
const MAX_SCORE = 102;

const TAG_COLORS = {
  기본: "#2F5D50",
  문서: "#8A6A4F",
  시간: "#3A6EA5",
  장소: "#3E7C59",
  물건: "#B6802A",
  진술: "#6C5B9E",
  동기: "#B5546A",
  상태: "#2E8B8B",
  관계: "#8A6A4F",
  반박: "#C0392B",
};

const SUSPECTS = {
  park: {
    id: "park",
    name: "박솔",
    age: 58,
    role: "시설 관리",
    order: 1,
    avatar: "朴",
    accent: "#7A4F2B",
    suspicion: 92,
    function: "강한 미끼",
    intro: "30년 근속. 만능키를 차고 다니며 모든 자물쇠를 관리한다.",
    alibi: {
      time: "15:05-15:24",
      place: "뒤뜰 배전반",
      claim: "정전 직후 원장 무전을 받고 배전반으로 이동했고, 15:14 생수 전표와 15:20 배달 기사 목격이 남아 있다.",
      weakPoint: "트로피를 아끼는 태도와 만능키 때문에 의심은 크지만, 방울 소리와 시간대는 따로 확인해야 한다.",
    },
    conflicts: [
      { with: "송백호 원장", label: "폐기 목록", detail: "트로피와 옛 현판이 리모델링 폐기 목록에 오른 것을 두고 전날 언성을 높였다." },
      { with: "서다민", label: "업무 압박", detail: "새 행정 담당이 열쇠함 관리를 헷갈릴 때마다 박솔이 공개적으로 꾸짖었다." },
    ],
    statement:
      "15시 05분 정전되자마자 원장님 무전을 받고 뒤뜰 배전반으로 갔지요. 퓨즈를 갈고 15시 24분에 복구했습니다. 내 30년에 이런 일은 처음이오.",
  },
  oh: {
    id: "oh",
    name: "오미자",
    age: 55,
    role: "주방장",
    order: 2,
    avatar: "吳",
    accent: "#9D5C48",
    suspicion: 68,
    function: "물증 미끼",
    intro: "음식 솜씨로 유명하다. 아침 입소식 계단에서 발목을 접질려 붕대를 감았다.",
    alibi: {
      time: "15:00-15:18",
      place: "주방·뒷문",
      claim: "간식 준비 시간 내내 주방에 있었다고 말하지만, 15:08과 15:16 사이 주방을 비운 공백이 있다.",
      weakPoint: "발목 부상과 분홍 장갑은 강한 물증처럼 보이나 발자국의 목적지가 진열장이 아닌 뒷문 밖으로 흐른다.",
    },
    conflicts: [
      { with: "한가람", label: "간식 동선", detail: "운동장 간식 수레가 늦어지자 한가람과 주방 앞에서 날카롭게 다퉜다." },
      { with: "박솔", label: "전기 경고", detail: "박솔의 과부하 메모를 잔소리로 여겨 빙수기와 온수기를 같은 멀티탭에 꽂았다." },
    ],
    statement: "15시부터 화채 마무리 때문에 주방에 계속 있었어요. 발목도 이런데 정전 중에 어딜 가요.",
  },
  han: {
    id: "han",
    name: "한가람",
    age: 33,
    role: "체험활동 강사",
    order: 3,
    avatar: "韓",
    accent: "#5C628E",
    suspicion: 76,
    function: "동기 미끼",
    intro: "공예와 레크리에이션 담당. 20년 전 이 수련원 캠프 참가자 출신이다.",
    alibi: {
      time: "15:00-15:21",
      place: "운동장 조회대",
      claim: "장기자랑 리허설과 간식 진행을 맡았고 15:07, 15:13, 15:21 사진에 연속으로 찍혔다.",
      weakPoint: "상 제도에 대한 반감과 20년 전 실격 기억은 동기처럼 보이나 사건 시간대의 기회가 약하다.",
    },
    conflicts: [
      { with: "송백호 원장", label: "상 폐지 건의", detail: "황금 솔방울상 폐지를 두고 원장에게 건의서를 냈지만 묵살당했다." },
      { with: "오미자", label: "간식 지연", detail: "리허설 도중 간식 수레가 늦어져 학생들 앞에서 주방 운영을 지적했다." },
    ],
    statement:
      "15시부터 15시 21분까지 운동장 무대와 학생들 사이에 있었어요, 80명이 봤죠. 솔직히 그 트로피 전 별로 안 좋아해요. 그래도 가져갈 이유는 없죠.",
  },
  seo: {
    id: "seo",
    name: "서다민",
    age: 26,
    role: "행정 담당",
    order: 4,
    avatar: "徐",
    accent: "#2F5D50",
    suspicion: 38,
    function: "정답 후보",
    intro: "입사 3개월 차 막내. 오늘 입소식 트로피 전시와 비품 입고 확인을 맡았다.",
    alibi: {
      time: "15:05-15:25",
      place: "사무실",
      claim: "정전 동안 손전등을 켜고 서류를 정리했다고 하지만 확인자는 없고, 사무실 열쇠함은 잠금이 고장 나 있었다.",
      weakPoint: "12시대 트로피 운반, 14:55 비품 확인, 18:30 메모가 한 사람의 숨은 부담으로 이어진다.",
    },
    conflicts: [
      { with: "박솔", label: "열쇠함 실수", detail: "열쇠 반납 기록을 빠뜨려 박솔에게 크게 혼난 뒤 사무실 출입을 의식하게 됐다." },
      { with: "송백호 원장", label: "시말서 압박", detail: "지난주 비품 주문 실수 시말서 뒤라 전통 트로피 사고를 말할 용기가 없었다." },
    ],
    statement:
      "15시 05분부터 15시 25분 정전 동안 사무실에서 손전등 켜고 서류 정리했어요. 혼자였고요. 트로피가 없어졌다니… 시상식 전엔 꼭 찾아야 해요.",
  },
};

const STATEMENTS = {
  "ST-park": {
    id: "ST-park",
    type: "statement",
    suspect: "park",
    title: "박솔 1차 진술",
    tags: ["진술"],
    body: SUSPECTS.park.statement,
  },
  "ST-oh": {
    id: "ST-oh",
    type: "statement",
    suspect: "oh",
    title: "오미자 1차 진술",
    tags: ["진술"],
    body: SUSPECTS.oh.statement,
  },
  "ST-han": {
    id: "ST-han",
    type: "statement",
    suspect: "han",
    title: "한가람 1차 진술",
    tags: ["진술"],
    body: SUSPECTS.han.statement,
  },
  "ST-seo": {
    id: "ST-seo",
    type: "statement",
    suspect: "seo",
    title: "서다민 1차 진술",
    tags: ["진술"],
    body: SUSPECTS.seo.statement,
  },
};

const EVIDENCE = {
  E01: {
    id: "E01",
    title: "사건 개요",
    tags: ["기본"],
    place: "브리핑",
    caseOverview: {
      headline: "황금 솔방울상 실종",
      summary: "17:30, 시상 준비 중 본관 로비 진열장이 비어 있는 것이 확인되었습니다.",
      metrics: [
        { value: "30년", label: "수련원 전통", detail: "황금 솔방울상" },
        { value: "19:00", label: "시상 예정", detail: "캠프파이어" },
        { value: "17:30", label: "실종 발견", detail: "진열장 비어 있음" },
      ],
      flow: [
        { label: "수여", title: "최우수 모둠 상", detail: "매 기수 캠프파이어에서 수여" },
        { label: "발견", title: "진열장 공백", detail: "송백호 원장이 시상 준비 중 확인" },
        { label: "소문", title: "진짜 금이라 비싸다", detail: "학생들 사이에 확산" },
      ],
    },
    body:
      "푸른솔 수련원 30년 전통 '황금 솔방울상'. 매 기수 최우수 모둠에게 캠프파이어에서 수여. 오늘 19:00 시상 예정. 17:30 송백호 원장이 시상식 준비차 진열장을 열려다 트로피가 사라진 것을 발견. 학생들 사이엔 \"진짜 금이라 비싸다\"는 소문이 있다.",
  },
  E02: {
    id: "E02",
    title: "오늘의 일정표",
    tags: ["기본", "문서"],
    place: "게시판",
    schedule: [
      {
        time: "11:40",
        title: "입소식",
        detail: "트로피 전시·회수",
        owner: "행정 서다민",
        emphasis: true,
      },
      {
        time: "12:00",
        title: "점심",
        detail: "배식",
        owner: "오미자",
      },
      {
        time: "13:00",
        title: "체험①",
        detail: "공예·숲 트레킹",
        owner: "한가람",
      },
      {
        time: "15:00",
        title: "간식·리허설",
        detail: "운동장 장기자랑 준비",
        owner: "한가람",
      },
      {
        time: "15:30",
        title: "오리엔티어링",
        detail: "야외 활동",
      },
      {
        time: "19:00",
        title: "캠프파이어·시상식",
        detail: "황금 솔방울상 수여 예정",
        emphasis: true,
      },
    ],
    scheduleNote: "시설 상시 점검: 박솔",
    body:
      "11:40 입소식 — 트로피 전시·회수 담당: 행정 서다민 / 12:00 점심 — 배식: 오미자 / 13:00 체험① 공예(한가람)·숲 트레킹 / 15:00 간식·장기자랑 리허설(운동장, 진행: 한가람) / 15:30 오리엔티어링 / 19:00 캠프파이어·시상식 / 시설 상시 점검: 박솔.",
  },
  E03: {
    id: "E03",
    title: "로비 CCTV 기록 요약",
    tags: ["시간"],
    place: "브리핑",
    cctvGap: "15:05-15:25 기록 공백",
    cctvLog: [
      {
        time: "12:13",
        title: "진열장 잠금",
        detail: "서다민이 트로피를 넣고 잠금",
        status: "LOCKED",
      },
      {
        time: "14:02",
        title: "유리 확인",
        detail: "서다민이 진열장 유리를 닦음",
        status: "CHECK",
      },
      {
        time: "15:03",
        title: "마지막 정상 화면",
        detail: "트로피 정상으로 보임",
        status: "LAST OK",
        tone: "clear",
      },
      {
        time: "15:05",
        title: "정전",
        detail: "카메라 꺼짐",
        status: "NO SIGNAL",
        tone: "blackout",
      },
      {
        time: "15:25",
        title: "복구",
        detail: "진열장이 비어 있음",
        status: "EMPTY",
        tone: "alert",
      },
      {
        time: "15:25 이후",
        title: "이동 다수",
        detail: "트로피 든 사람 없음",
        status: "NO CARRY",
      },
    ],
    body:
      "12:13 서다민이 트로피를 진열장에 넣고 잠금 / 14:02 서다민이 진열장 유리를 닦음 / 15:03 마지막 화면 — 트로피 정상으로 보임 / 15:05 정전으로 꺼짐 / 15:25 복구 — 진열장이 비어 있음 / 15:25 이후엔 이동하는 학생·교사 다수, 트로피를 든 사람은 없음.",
  },
  E04: {
    id: "E04",
    title: "진열장과 열쇠",
    tags: ["물건"],
    place: "브리핑",
    lockEvidence: {
      summary: "파손 없이 잠긴 진열장",
      takeaway: "강제로 연 흔적보다 열쇠 사용 가능성을 먼저 대조해야 합니다.",
      findings: [
        {
          label: "상태",
          title: "잠긴 채 발견",
          detail: "진열장 문은 닫혀 있고 잠금 상태",
        },
        {
          label: "파손",
          title: "깨짐·흠집 없음",
          detail: "유리와 자물쇠 모두 손상 흔적 없음",
        },
        {
          label: "흔적",
          title: "옅은 기름기",
          detail: "자물쇠 표면에 미세한 윤기",
          tone: "trace",
        },
      ],
      keys: [
        {
          source: "사무실 열쇠함",
          marker: "노란 끈 + 작은 방울",
          access: "보관 열쇠",
        },
        {
          source: "박솔 만능키 꾸러미",
          marker: "가죽끈, 방울 없음",
          access: "개인 소지",
          tone: "master",
        },
      ],
    },
    body:
      "진열장은 잠긴 상태로 발견. 유리 깨짐·자물쇠 흠집 없음. 자물쇠에 옅은 기름기. 열쇠는 단 2개 — ① 사무실 열쇠함 보관(노란 끈+작은 방울) ② 박솔의 만능키 꾸러미(가죽끈, 방울 없음).",
  },
  E05: {
    id: "E05",
    title: "로비 바닥 조사",
    tags: ["장소"],
    place: "로비",
    floorEvidence: {
      summary: "발자국은 진열장을 지나치지 않았습니다.",
      route: {
        from: "주방 쪽 문",
        to: "뒷문",
        note: "흰 가루 발자국이 곧장 이어짐",
      },
      distance: "진열장과 1.5m 이상 이격",
      findings: [
        {
          label: "흔적",
          title: "흰 가루 발자국",
          detail: "전분 추정, 주방 쪽 문에서 시작",
          tone: "powder",
        },
        {
          label: "동선",
          title: "진열장 접근 없음",
          detail: "진열장에서 1.5m 이상 떨어져 지나감",
        },
        {
          label: "물건",
          title: "분홍 고무장갑 왼쪽",
          detail: "발자국 옆에서 발견",
          tone: "glove",
        },
      ],
    },
    body:
      "흰 가루(전분 추정) 발자국이 주방 쪽 문에서 뒷문으로 곧장 이어짐. 발자국은 진열장에서 1.5m 이상 떨어져 지나감. 발자국 옆에 분홍 고무장갑 왼쪽 1개.",
  },
  E06: {
    id: "E06",
    title: "보건실 학생 1차 진술",
    tags: ["진술"],
    place: "보건실",
    body:
      "\"배탈 나서 2시 50분부터 혼자 누워 있었어요. 정전 때 무서워서 문틈으로 봤는데, 깜깜한데 사람이 두 번 지나갔어요. 처음 사람은 느릿느릿 뒷문 쪽으로 갔고, 한참 뒤 두 번째 사람은 진열장 앞에 멈춰 섰다가 옆문으로 나갔어요.\"",
  },
  E07: {
    id: "E07",
    title: "별관 2층 비품창고",
    tags: ["장소", "물건"],
    place: "비품창고",
    body:
      "공예 비품 선반은 정돈됨. 순간접착제 11개. 바닥에 떨어져 굳은 접착제 방울 몇 개. 선반 위 상자들엔 먼지가 쌓였는데 '색종이'라고 적힌 상자 하나만 먼지가 닦여 있음. 창고는 평소 잠그지 않음. 글루건이 충전 거치대에서 빠진 채 작업대에 놓여 있음.",
  },
  E08: {
    id: "E08",
    title: "서다민의 업무 수첩",
    tags: ["문서"],
    place: "소지품",
    body:
      "오늘 칸 — \"트로피 광내기(원장님 지시) / 공예 비품 입고 확인(순간접착제 12) / ★18:30 꼭 잊지 말 것\". 수첩 갈피에 지난주 '비품 주문 실수 시말서' 사본이 끼워져 있음.",
  },
  E09: {
    id: "E09",
    title: "서다민의 손",
    tags: ["상태"],
    place: "소지품",
    body:
      "오른손 엄지와 검지에 투명한 막 같은 것이 얇게 굳어 있음. 본인은 \"풀 만졌나 봐요\"라고 함.",
  },
  E10: {
    id: "E10",
    title: "사무실 조사",
    tags: ["물건", "반박"],
    place: "사무실",
    body:
      "열쇠함에 진열장 열쇠(방울 끈)가 제자리에 걸려 있음. 단, 열쇠함 잠금장치는 오래전부터 고장 — 사무실에 들어올 수 있는 사람이면 누구나 꺼낼 수 있음. 쓰레기통에 금색 가루가 묻은 극세사 천 1장.",
  },
  E11: {
    id: "E11",
    title: "박솔의 소지품",
    tags: ["물건"],
    place: "소지품",
    body:
      "허리춤에 만능키 꾸러미(가죽끈, 방울 없음). 작업복 주머니에 끊어진 퓨즈 1개와 절연 장갑.",
  },
  E12: {
    id: "E12",
    title: "박솔의 작업일지",
    tags: ["문서", "동기"],
    place: "소지품",
    body:
      "\"(그제) 로비 진열장 자물쇠 뻑뻑 — 기름칠 완료\" / \"(어제) 리모델링 폐기 목록 수령 — 트로피·옛 현판 포함?! 절대 반대. 원장님 설득할 것.\"",
  },
  E13: {
    id: "E13",
    title: "자재창고",
    tags: ["물건", "동기"],
    place: "자재창고",
    body:
      "사포질 중인 미완성 나무 진열대. 치수를 재 보면 황금 솔방울상이 꼭 맞게 들어감. 옆에 니스 통.",
  },
  E14: {
    id: "E14",
    title: "생수 배달 기사 전화 확인",
    tags: ["진술", "시간"],
    place: "뒤뜰",
    body:
      "\"15시 14분에 박솔 님 사인 받았어요. 전표에 시각이 찍혀 있고요. 제가 15시 20분쯤 떠날 때까지 그분은 계속 배전반 앞에서 퓨즈를 만지고 계셨습니다.\" (사인·시각이 찍힌 전표 사본 첨부)",
  },
  E15: {
    id: "E15",
    title: "한가람의 가방",
    tags: ["문서", "동기"],
    place: "소지품",
    body:
      "원장 제출용 건의서 초안 — \"황금 솔방울상은 한 모둠만 기쁘게 합니다. 폐지하고 모두가 받는 '모두의 별'을 신설합시다.\"",
  },
  E16: {
    id: "E16",
    title: "역대 캠프 사진 앨범",
    tags: ["관계", "동기"],
    place: "별관 강당",
    body:
      "20년 전 사진 속 1등 모둠에 어린 한가람이 있다. 캡션 — \"수상 취소(규칙 위반 실격)\".",
  },
  E17: {
    id: "E17",
    title: "공예 비품 인수증",
    tags: ["문서"],
    place: "공예실",
    body:
      "\"순간접착제 12개 — 14:55 비품창고 입고. 인수: 한가람 / 행정 확인: 서다민(사인).\"",
  },
  E18: {
    id: "E18",
    title: "담임 선생님 휴대폰 사진 3장",
    tags: ["시간", "반박"],
    place: "운동장",
    body:
      "① 15:07 조회대에서 마이크 잡은 한가람 ② 15:13 학생들 사이에서 간식 나눠 주는 한가람 ③ 15:21 조회대 위 한가람. (시각은 사진 정보에 자동 기록.)",
  },
  E19: {
    id: "E19",
    title: "오미자의 소지품",
    tags: ["물건"],
    place: "소지품",
    body:
      "앞치마 주머니에 마른 멸치 부스러기. 휴대폰 배경화면은 갈색 줄무늬 길고양이 사진.",
  },
  E20: {
    id: "E20",
    title: "주방 조사",
    tags: ["물건", "시간"],
    place: "주방",
    body:
      "분홍 고무장갑이 오른쪽만 걸려 있음. 빙수기와 온수기가 같은 멀티탭에 꽂혀 있고, 차단기 옆 메모 — \"주방 회로 또 과부하 주의 — 박솔\". 어제도 같은 조합으로 한 번 내려간 적이 있다고 함.",
  },
  E21: {
    id: "E21",
    title: "뒷문 밖 화단",
    tags: ["장소", "반박"],
    place: "뒤뜰",
    body:
      "화단 뒤에 플라스틱 사료 그릇, 그 안에 마른 멸치 몇 마리. 근처에서 갈색 줄무늬 고양이가 어슬렁거림.",
  },
  E22: {
    id: "E22",
    title: "간식 도우미 학생 2명",
    tags: ["진술", "시간"],
    place: "식당",
    body:
      "\"15시 8분쯤 수레 가지러 주방에 갔는데 주방장님이 안 계셨어요. 15시 16분쯤 다시 갔을 땐 계셨는데 숨이 좀 차 보였어요.\"",
  },
  E23: {
    id: "E23",
    title: "분실물함의 금색 조각",
    tags: ["반박", "물건"],
    place: "결정",
    body:
      "점심 직후 13:05쯤 박솔이 본관 복도를 쓸다 주워 분실물함에 넣어 둔 손톱만 한 금색 조각. 단면은 하얀 석고. 트로피 솔방울 꼭지의 비늘 모양과 닮았다.",
  },
  E24: {
    id: "E24",
    title: "보건실 학생 2차 진술 + 휴대폰",
    tags: ["진술", "시간"],
    place: "결정",
    body:
      "\"두 번째 사람이요 — 딸랑딸랑 작은 방울 소리가 났어요. 휴대폰 불빛 같은 걸로 진열장 위 칸을 비추더니, 뭔가를 품에 안고 옆문으로 나갔어요. 제가 엄마한테 '정전됐어' 문자 보낸 직후였어요.\" 문자 발신 기록: 15:13.",
  },
};

const EVIDENCE_VISUAL_IDS = Object.freeze([
  "E06",
  "E07",
  "E08",
  "E09",
  "E10",
  "E11",
  "E12",
  "E13",
  "E14",
  "E15",
  "E16",
  "E17",
  "E18",
  "E19",
  "E20",
  "E21",
  "E22",
  "E23",
  "E24",
]);

const EVIDENCE_VISUAL_LAYOUTS = new Set(["route", "object", "document", "comparison", "timeline", "contradiction", "decision"]);

const EVIDENCE_VISUALS = {
  E06: {
    layout: "route",
    label: "증언 동선",
    summary: "정전 중 목격된 두 번의 이동을 서로 다른 경로로 분리해 봅니다.",
    nodes: ["문틈", "첫 그림자", "뒷문", "두 번째", "진열장", "옆문"],
    markers: [
      { label: "1차", title: "느릿느릿 이동", detail: "뒷문 방향" },
      { label: "2차", title: "진열장 앞 정지", detail: "옆문으로 이탈" },
    ],
    points: [
      { label: "관찰자", title: "보건실 학생", detail: "14:50부터 혼자 누워 있음" },
      { label: "핵심", title: "두 번 지나감", detail: "한 명의 연속 이동으로 보기 어려움" },
      { label: "구분", title: "뒷문 vs 옆문", detail: "목적지가 서로 다름" },
    ],
  },
  E07: {
    layout: "object",
    label: "창고 감식",
    summary: "접착제 수량, 먼지 흔적, 빠진 글루건을 한 장의 작업대 보드로 묶습니다.",
    items: [
      { label: "순간접착제", value: "11개", detail: "인수증 수량과 대조 필요" },
      { label: "굳은 방울", value: "바닥", detail: "최근 사용 흔적" },
      { label: "색종이 상자", value: "먼지 닦임", detail: "특정 상자만 손댄 흔적" },
      { label: "글루건", value: "거치대 밖", detail: "작업대에 놓임" },
    ],
    points: [
      { label: "공간", title: "평소 잠그지 않음", detail: "접근 자체는 넓게 열려 있음" },
      { label: "물증", title: "접착제 체인", detail: "수량과 잔여 흔적을 함께 봐야 함" },
    ],
  },
  E08: {
    layout: "document",
    label: "업무 수첩",
    summary: "오늘 할 일과 별표가 붙은 18:30 메모를 분리해 읽습니다.",
    rows: [
      { label: "트로피", value: "광내기", detail: "원장님 지시" },
      { label: "비품", value: "순간접착제 12", detail: "입고 확인" },
      { label: "메모", value: "18:30", detail: "꼭 잊지 말 것", tone: "alert" },
      { label: "갈피", value: "시말서 사본", detail: "지난주 주문 실수" },
    ],
    points: [
      { label: "문서", title: "오늘 칸", detail: "업무와 개인 메모가 함께 있음" },
      { label: "주의", title: "18:30", detail: "의미는 단독으로 확정하지 않음" },
    ],
  },
  E09: {
    layout: "object",
    label: "손 감식",
    summary: "오른손 엄지와 검지의 투명 막을 접촉 부위 중심으로 봅니다.",
    items: [
      { label: "엄지", value: "투명 막", detail: "얇게 굳어 있음" },
      { label: "검지", value: "투명 막", detail: "같은 손가락군" },
      { label: "진술", value: "풀 만졌나 봐요", detail: "본인 설명" },
    ],
    points: [
      { label: "부위", title: "오른손 엄지·검지", detail: "집거나 붙일 때 쓰는 손가락" },
      { label: "재질", title: "투명하게 굳음", detail: "눈에 띄지 않는 잔류물" },
    ],
  },
  E10: {
    layout: "object",
    label: "사무실 접근",
    summary: "방울 열쇠, 고장 난 열쇠함, 금색 가루 묻은 천을 같은 접근 보드에 둡니다.",
    items: [
      { label: "열쇠", value: "방울 끈", detail: "제자리에 걸려 있음" },
      { label: "열쇠함", value: "잠금 고장", detail: "사무실 출입자면 꺼낼 수 있음" },
      { label: "쓰레기통", value: "금색 가루 천", detail: "극세사 천 1장" },
    ],
    points: [
      { label: "접근", title: "사무실 출입자", detail: "열쇠 사용 가능 범위를 넓힘" },
      { label: "흔적", title: "금색 가루", detail: "물체를 닦은 흔적처럼 보임" },
    ],
  },
  E11: {
    layout: "comparison",
    label: "박솔 소지품",
    summary: "만능키 꾸러미와 현장 방울 열쇠의 차이를 분리합니다.",
    panels: [
      { label: "만능키", title: "가죽끈", detail: "방울 없음" },
      { label: "주머니", title: "끊어진 퓨즈", detail: "1개 소지" },
      { label: "보호구", title: "절연 장갑", detail: "전기 작업 장비" },
    ],
    points: [
      { label: "대조", title: "방울 없음", detail: "사무실 열쇠와 다른 외형" },
      { label: "역할", title: "배전반 작업", detail: "정전 복구 맥락과 이어짐" },
    ],
  },
  E12: {
    layout: "document",
    label: "작업일지",
    summary: "자물쇠 관리 기록과 리모델링 반대 메모를 같은 문서에서 분리합니다.",
    rows: [
      { label: "그제", value: "자물쇠 뻑뻑", detail: "기름칠 완료" },
      { label: "어제", value: "폐기 목록 수령", detail: "트로피·옛 현판 포함?!" },
      { label: "메모", value: "절대 반대", detail: "원장님 설득할 것", tone: "alert" },
    ],
    points: [
      { label: "맥락", title: "관리자의 애착", detail: "동기처럼 보이는 정황" },
      { label: "주의", title: "물증과 분리", detail: "단독으로 범행 증거는 아님" },
    ],
  },
  E13: {
    layout: "object",
    label: "진열대 스케치",
    summary: "미완성 진열대의 치수와 니스 흔적을 물건 중심으로 봅니다.",
    items: [
      { label: "나무 진열대", value: "미완성", detail: "사포질 중" },
      { label: "치수", value: "꼭 맞음", detail: "황금 솔방울상 크기" },
      { label: "옆 물건", value: "니스 통", detail: "마감 작업 흔적" },
    ],
    points: [
      { label: "의도", title: "보관·전시 가능성", detail: "숨김과 선물 양쪽으로 읽힘" },
      { label: "분류", title: "동기 미끼", detail: "다른 시간 증거와 대조 필요" },
    ],
  },
  E14: {
    layout: "timeline",
    label: "전표 알리바이",
    summary: "15:14 사인과 15:20 배전반 목격을 시간 띠로 고정합니다.",
    events: [
      { time: "15:14", title: "박솔 사인", detail: "생수 배달 전표" },
      { time: "15:20", title: "배전반 앞", detail: "기사가 떠날 때까지 목격" },
    ],
    points: [
      { label: "증빙", title: "사인·시각 전표", detail: "전화 확인과 사본 첨부" },
      { label: "장소", title: "뒤뜰 배전반", detail: "로비 옆문 동선과 대조" },
    ],
  },
  E15: {
    layout: "document",
    label: "건의서 초안",
    summary: "'황금 솔방울상' 폐지와 '모두의 별' 신설 문구를 문서처럼 읽습니다.",
    rows: [
      { label: "제출처", value: "원장", detail: "건의서 초안" },
      { label: "주장", value: "한 모둠만 기쁘게 함", detail: "상 제도 반대" },
      { label: "대안", value: "모두의 별", detail: "모두가 받는 상" },
    ],
    points: [
      { label: "동기", title: "트로피 비판", detail: "감정의 방향은 보임" },
      { label: "주의", title: "기회와 별개", detail: "시간 증거와 함께 판단" },
    ],
  },
  E16: {
    layout: "comparison",
    label: "옛 사진 앨범",
    summary: "20년 전 1등 모둠 사진과 수상 취소 캡션을 앨범 카드로 표시합니다.",
    panels: [
      { label: "사진", title: "어린 한가람", detail: "1등 모둠에 있음" },
      { label: "캡션", title: "수상 취소", detail: "규칙 위반 실격" },
      { label: "시간", title: "20년 전", detail: "오래된 서운함" },
    ],
    points: [
      { label: "관계", title: "과거 사건", detail: "트로피와 개인 서사가 연결됨" },
      { label: "주의", title: "현재 알리바이 필요", detail: "오래된 동기는 직접 물증이 아님" },
    ],
  },
  E17: {
    layout: "document",
    label: "비품 인수증",
    summary: "순간접착제 12개, 한가람 인수, 서다민 확인 사인을 한 줄씩 대조합니다.",
    rows: [
      { label: "품목", value: "순간접착제 12개", detail: "14:55 비품창고 입고" },
      { label: "인수", value: "한가람", detail: "공예 담당" },
      { label: "확인", value: "서다민", detail: "행정 확인 사인", tone: "alert" },
    ],
    points: [
      { label: "수량", title: "12개 기록", detail: "창고 11개와 대조" },
      { label: "사인", title: "행정 확인", detail: "최종 확인자 이름이 남음" },
    ],
  },
  E18: {
    layout: "timeline",
    label: "사진 알리바이",
    summary: "15:07, 15:13, 15:21 사진을 연속 프레임으로 읽습니다.",
    events: [
      { time: "15:07", title: "조회대", detail: "마이크 잡은 한가람" },
      { time: "15:13", title: "학생들 사이", detail: "간식 나눠 줌" },
      { time: "15:21", title: "조회대 위", detail: "사진 정보 자동 기록" },
    ],
    points: [
      { label: "간격", title: "정전 창 안쪽", detail: "사건 시간대와 직접 겹침" },
      { label: "출처", title: "담임 휴대폰", detail: "사진 정보에 시각 기록" },
    ],
  },
  E19: {
    layout: "object",
    label: "소지품 주석",
    summary: "멸치 부스러기와 길고양이 배경화면을 같은 동물 돌봄 맥락으로 묶습니다.",
    items: [
      { label: "앞치마", value: "멸치 부스러기", detail: "마른 멸치 흔적" },
      { label: "휴대폰", value: "줄무늬 고양이", detail: "배경화면 사진" },
    ],
    points: [
      { label: "방향", title: "고양이 단서", detail: "뒤뜰 화단 단서와 연결 가능" },
      { label: "주의", title: "트로피 아님", detail: "숨긴 대상의 성격을 구분" },
    ],
  },
  E20: {
    layout: "object",
    label: "주방 회로",
    summary: "분홍 장갑, 같은 멀티탭, 과부하 메모를 회로 보드처럼 정리합니다.",
    items: [
      { label: "장갑", value: "오른쪽만", detail: "왼쪽은 로비에서 발견" },
      { label: "멀티탭", value: "빙수기+온수기", detail: "같은 콘센트" },
      { label: "메모", value: "과부하 주의", detail: "박솔 메모" },
      { label: "전력", value: "어제도 내려감", detail: "반복 이력" },
    ],
    points: [
      { label: "정전", title: "주방 회로 맥락", detail: "우연과 조작 가능성을 함께 열어 둠" },
      { label: "장갑", title: "왼쪽 누락", detail: "로비 바닥 단서와 대조" },
    ],
  },
  E21: {
    layout: "route",
    label: "뒤뜰 목적지",
    summary: "뒷문 밖 화단의 사료 그릇과 고양이를 발자국의 도착점으로 봅니다.",
    nodes: ["뒷문", "화단 뒤", "사료 그릇", "멸치", "줄무늬 고양이"],
    markers: [
      { label: "도착", title: "사료 그릇", detail: "화단 뒤에 놓임" },
      { label: "대상", title: "길고양이", detail: "갈색 줄무늬" },
    ],
    points: [
      { label: "장소", title: "진열장 바깥", detail: "로비 안쪽보다 뒤뜰을 향함" },
      { label: "물건", title: "마른 멸치", detail: "소지품 단서와 이어짐" },
    ],
  },
  E22: {
    layout: "contradiction",
    label: "주방 진술 대조",
    summary: "오미자의 '계속 주방' 주장과 도우미 학생들의 두 시각 목격을 맞붙입니다.",
    pairs: [
      { claim: "계속 주방에 있었다", fact: "15:08 수레 가지러 갔을 때 주방장 부재" },
      { claim: "움직이기 어려운 발목", fact: "15:16 다시 보니 숨이 차 보임" },
    ],
    points: [
      { label: "시각", title: "15:08 / 15:16", detail: "짧은 공백이 확인됨" },
      { label: "증언자", title: "간식 도우미 2명", detail: "같은 장소를 두 번 확인" },
    ],
  },
  E23: {
    layout: "comparison",
    label: "파편 감정",
    summary: "금색 표면과 하얀 석고 단면을 비교해 '진짜 금' 소문과 분리합니다.",
    priority: true,
    panels: [
      { label: "겉면", title: "금색 조각", detail: "손톱만 한 크기" },
      { label: "단면", title: "하얀 석고", detail: "금속이 아님" },
      { label: "모양", title: "솔방울 비늘", detail: "트로피 꼭지와 닮음" },
    ],
    points: [
      { label: "시간", title: "13:05쯤", detail: "점심 직후 이미 발견" },
      { label: "보관", title: "분실물함", detail: "박솔이 복도에서 주움" },
    ],
  },
  E24: {
    layout: "decision",
    label: "결정 증언",
    summary: "15:13 문자 직후, 방울 소리와 진열장 위 칸 불빛을 함께 고정합니다.",
    priority: true,
    events: [
      { time: "15:13", title: "문자 발신", detail: "'정전됐어' 기록" },
      { time: "직후", title: "작은 방울 소리", detail: "딸랑딸랑" },
      { time: "이동", title: "옆문으로 나감", detail: "뭔가를 품에 안음" },
    ],
    points: [
      { label: "소리", title: "작은 방울", detail: "열쇠 외형과 대조할 단서" },
      { label: "빛", title: "진열장 위 칸", detail: "휴대폰 불빛 같은 것으로 비춤" },
      { label: "행동", title: "품에 안고 이동", detail: "두 번째 사람의 행동" },
    ],
  },
};

function validateEvidenceVisuals() {
  const visualIds = Object.keys(EVIDENCE_VISUALS);
  const missingVisuals = EVIDENCE_VISUAL_IDS.filter((id) => !EVIDENCE_VISUALS[id]);
  const unknownVisuals = visualIds.filter((id) => !EVIDENCE_VISUAL_IDS.includes(id));
  const unknownLayouts = visualIds.filter((id) => !EVIDENCE_VISUAL_LAYOUTS.has(EVIDENCE_VISUALS[id].layout));

  if (missingVisuals.length || unknownVisuals.length || unknownLayouts.length) {
    throw new Error(
      [
        "Evidence visual map is out of sync.",
        missingVisuals.length ? `missing: ${missingVisuals.join(", ")}` : "",
        unknownVisuals.length ? `unknown: ${unknownVisuals.join(", ")}` : "",
        unknownLayouts.length ? `layout: ${unknownLayouts.join(", ")}` : "",
      ].filter(Boolean).join(" "),
    );
  }
}

validateEvidenceVisuals();

const VISUALIZED_EVIDENCE = Object.fromEntries(
  Object.entries(EVIDENCE).map(([id, card]) => [
    id,
    EVIDENCE_VISUALS[id] ? { ...card, visualEvidence: EVIDENCE_VISUALS[id] } : card,
  ]),
);

const CARD_INDEX = { ...VISUALIZED_EVIDENCE, ...STATEMENTS };

const LOCATIONS = [
  {
    id: "office",
    name: "사무실",
    short: "열쇠함",
    icon: KeyRound,
    x: 54,
    y: 47,
    round: 1,
    evidence: ["E10"],
    note: "방울 열쇠와 금색 가루 묻은 천",
  },
  {
    id: "kitchen",
    name: "주방·식당",
    short: "멀티탭",
    icon: PackageOpen,
    x: 23,
    y: 46,
    round: 1,
    evidence: ["E20", "E22"],
    note: "장갑과 과부하 메모, 도우미 진술",
  },
  {
    id: "backyard",
    name: "뒤뜰",
    short: "배전반",
    icon: Lightbulb,
    x: 36,
    y: 22,
    round: 1,
    evidence: ["E14", "E21"],
    note: "배달 전표와 뒷문 밖 화단",
  },
  {
    id: "hall",
    name: "별관 강당",
    short: "앨범",
    icon: BookOpen,
    x: 67,
    y: 70,
    round: 1,
    evidence: ["E16"],
    note: "20년 전 수상 취소 사진",
  },
  {
    id: "field",
    name: "운동장",
    short: "조회대",
    icon: Users,
    x: 25,
    y: 79,
    round: 1,
    evidence: ["E18"],
    note: "한가람이 찍힌 사진 3장",
  },
  {
    id: "craft",
    name: "공예실·비품창고",
    short: "색종이 상자",
    icon: Briefcase,
    x: 78,
    y: 30,
    round: 1,
    evidence: ["E07", "E17"],
    note: "접착제 11개와 인수증",
  },
  {
    id: "shed",
    name: "자재창고",
    short: "진열대",
    icon: LockKeyhole,
    x: 81,
    y: 57,
    round: 1,
    evidence: ["E13"],
    note: "트로피가 꼭 맞는 나무 진열대",
  },
  {
    id: "items",
    name: "용의자 소지품",
    short: "일괄 확인",
    icon: Fingerprint,
    x: 49,
    y: 82,
    round: 2,
    evidence: ["E08", "E09", "E11", "E12", "E15", "E19"],
    note: "네 사람의 소지품을 한 번에 확인",
  },
];

const LINK_RULES = [
  {
    id: "M6",
    required: ["ST-oh", "E22"],
    title: "M6 오미자의 거짓말 발각",
    body: "오미자는 계속 주방에 있었다고 했지만, 도우미 학생들은 15:08에 주방장이 없었다고 말했다. 거짓말의 이유는 트로피가 아니라 몰래 돌보던 누룽지를 숨기려는 마음에 가깝다.",
    suspect: "oh",
    stamp: "추궁",
    kind: "contradiction",
    typeHints: ["진술 대조", "시간 공백"],
  },
  {
    id: "T1",
    required: ["E05", "E06"],
    title: "두 그림자 분리",
    body: "발자국은 뒷문으로 향했고, 보건실 학생은 두 번째 사람이 옆문으로 나갔다고 했다. 정전의 어둠 속에서 한 줄처럼 보이던 동선이 둘로 갈라진다.",
    kind: "insight",
    bonus: "twoShadows",
    typeHints: ["장소·동선", "목격 진술"],
  },
  {
    id: "M2",
    required: ["E05", "E21"],
    title: "M2 발자국의 목적지",
    body: "흰 발자국은 진열장이 아니라 뒷문 밖 화단으로 이어진다. 오미자가 말하지 않은 것은 트로피가 아니라 누룽지에게 밥을 주러 나간 일, 그리고 주방을 비웠다는 작은 두려움이었다.",
    suspect: "oh",
    stamp: "소거",
    kind: "contradiction",
    typeHints: ["흔적 방향", "동선 목적지"],
  },
  {
    id: "M3",
    required: ["E18", "E15"],
    title: "M3 동기와 기회는 다르다",
    body: "한가람에게는 트로피를 싫어할 이유가 있었지만, 사진 세 장이 범행 창 전체의 부재를 보여 준다. 오래된 서운함은 동기가 될 수 있어도, 그 순간의 발걸음까지 대신 만들지는 못한다.",
    suspect: "han",
    stamp: "소거",
    kind: "contradiction",
    typeHints: ["동기", "시간·알리바이"],
  },
  {
    id: "M3",
    required: ["E18", "E16"],
    title: "M3 동기와 기회는 다르다",
    body: "20년 전 실격의 서운함은 동기처럼 보이지만, 15:07·15:13·15:21 사진이 한가람의 알리바이를 만든다.",
    suspect: "han",
    stamp: "소거",
    kind: "contradiction",
    typeHints: ["과거 동기", "시간·알리바이"],
  },
  {
    id: "T2",
    required: ["E04", "E11"],
    title: "박솔의 열쇠에는 방울이 없다",
    body: "사무실 열쇠에는 작은 방울이 있고, 박솔의 만능키 꾸러미에는 방울이 없다.",
    kind: "insight",
    typeHints: ["열쇠 특징", "물건 차이"],
  },
  {
    id: "M1",
    required: ["E24", "E14"],
    title: "M1 박솔 시간 모순",
    body: "두 번째 사람이 움직인 15:13 직후, 박솔은 15:14에 뒤뜰에서 사인했고 15:20까지 배전반 앞에서 목격되었다.",
    suspect: "park",
    stamp: "소거",
    kind: "contradiction",
    typeHints: ["시간대", "목격 기록"],
  },
  {
    id: "M4",
    required: ["E23", "E03", "E02"],
    title: "M4 파편 체인",
    body: "금색 조각은 13:05에 이미 발견됐다. 트로피는 사라지기 전에 부러졌고, 점심 무렵 트로피를 옮긴 사람은 일정표 속 서다민뿐이다. 사건은 절도가 아니라 감춰진 실수에서 시작된다.",
    suspect: "seo",
    stamp: "파손 은폐",
    kind: "core",
    typeHints: ["상태 변화", "시간 기록", "일정 문서"],
  },
  {
    id: "M5",
    required: ["E24", "E04", "E10"],
    title: "M5 방울 체인",
    body: "정전 중 들린 딸랑 소리는 방울 달린 사무실 열쇠와 이어진다. 열쇠함은 고장이라 사무실 출입자가 사용할 수 있었다. 어둠 속에서 가장 크게 남은 것은 발자국이 아니라 작은 소리였다.",
    suspect: "seo",
    stamp: "핵심 근거",
    kind: "core",
    typeHints: ["열쇠 특징", "소리 단서", "정전 상황"],
  },
  {
    id: "T3",
    required: ["E07", "E09", "E17"],
    title: "접착제 사용 흔적",
    body: "비품창고의 접착제는 12개에서 11개가 되었고, 서다민의 손에는 투명 막이 굳어 있다. 인수증의 행정 확인도 서다민이다. 18:30 메모는 되돌려 놓을 시간을 붙잡아 두려던 약속처럼 읽힌다.",
    suspect: "seo",
    stamp: "핵심 근거",
    kind: "core",
    typeHints: ["비품 수량", "손의 흔적", "관리 기록"],
  },
  {
    id: "G1",
    required: ["E01", "E23"],
    title: "금전 동기 소거",
    body: "소문과 달리 단면은 하얀 석고다. 황금 솔방울상은 돈보다 전통의 의미가 큰 물건이었다.",
    kind: "insight",
    typeHints: ["소문", "재질 확인"],
  },
];

const BOARD_CLUE_TYPE_LABELS = {
  기본: "사건 맥락",
  문서: "문서·기록",
  시간: "시간·알리바이",
  장소: "장소·동선",
  물건: "물건·흔적",
  진술: "진술 대조",
  동기: "동기",
  상태: "상태 변화",
  관계: "관계",
  반박: "반박 단서",
};

const BOARD_GENERIC_TYPE_HINTS = ["시간·순서", "장소·동선", "물건·흔적"];

const QUESTIONS = {
  park: [
    {
      id: "where",
      label: "정전 때 어디에 있었나요?",
      answer: "원장님 무전 받고 바로 배전반으로 갔소. 생수 기사도 그때 나를 봤을 거요.",
    },
    {
      id: "trophy",
      label: "트로피를 왜 그렇게 아끼나요?",
      answer: "30년을 본 물건이오. 폐기 목록에 오른 걸 보고 그냥 넘길 수 없었지.",
    },
    {
      id: "shelf",
      label: "진열대는 무엇인가요?",
      answer: "원장님 설득하려고 만든 선물이오. 트로피를 숨기려던 게 아니오.",
    },
  ],
  oh: [
    {
      id: "where",
      label: "정전 때 정말 주방에 있었나요?",
      answer: "그게… 주방을 잠깐 비운 걸 처음엔 말하지 않았어요. 발목도 아픈데 누룽지 밥을 주러 나갔다고 하면 혼날까 봐서요.",
    },
    {
      id: "glove",
      label: "로비 장갑은 주방장님 건가요?",
      answer: "분홍 고무장갑은 제 것이 맞아요. 하지만 진열장 쪽으론 가지 않았어요.",
    },
    {
      id: "cat",
      label: "누룽지는 누구인가요?",
      answer: "뒷문 밖에 오는 길고양이예요. 밥만 주고 바로 돌아왔어요.",
    },
  ],
  han: [
    {
      id: "motive",
      label: "트로피를 싫어하나요?",
      answer: "솔직히 좋아하진 않아요. 그래도 가져갈 이유는 없죠.",
    },
    {
      id: "photo",
      label: "15시 무렵 어디에 있었나요?",
      answer: "운동장에서 간식과 리허설을 진행했어요. 학생들도, 담임 선생님 사진도 있어요.",
    },
    {
      id: "glue",
      label: "접착제는 누가 확인했나요?",
      answer: "제가 입고했고, 행정 확인 사인은 서다민 선생님이 했어요.",
    },
  ],
  seo: [
    {
      id: "work",
      label: "오늘 트로피를 만졌나요?",
      answer: "입소식 뒤 로비 진열장에 넣고, 원장님 지시로 유리도 닦았어요. 업무였어요.",
    },
    {
      id: "blackout",
      label: "정전 동안 무엇을 했나요?",
      answer: "사무실에서 서류를 봤어요. 혼자라서 확인해 줄 사람은 없지만요.",
    },
    {
      id: "memo",
      label: "18:30 메모는 무엇인가요?",
      answer: "그건… 캠프파이어 준비를 잊지 말자는 뜻이었어요.",
    },
  ],
};

const PRESENT_RESPONSES = {
  oh: {
    E05: "발자국이 주방문에서 뒷문으로 난 건 맞아요. 진열장 쪽으로 꺾이지 않았다는 걸 보면, 제가 숨긴 건 다른 일이었다는 걸 알 거예요.",
    E06: "두 번째 사람이 옆문으로 나갔다면 저는 아니에요. 저는 뒷문 밖 화단으로만 갔다가 바로 돌아왔어요.",
    E20: "장갑은 제 것이 맞아요. 정전이 난 게 제 탓처럼 보여서 겁이 났지만, 트로피를 만진 적은 없어요.",
    E22: "…맞아요. 15시 8분쯤 누룽지 밥을 주러 잠깐 나갔어요. 주방을 비운 걸 들키면 혼날까 봐 처음엔 말하지 않았어요.",
    E21: "그 그릇은 제가 둔 거예요. 진열장 근처엔 가지도 않았어요.",
    E19: "휴대폰 사진은 누룽지예요. 몰래 챙긴 건 트로피가 아니라 길고양이 밥으로 줄 멸치였어요.",
    E14: "그 시간에 박솔 씨가 배전반 앞에 있었다면, 정전 자체를 저 혼자 꾸민 것처럼 몰아가긴 어렵겠네요.",
  },
  han: {
    E02: "15시 리허설은 제 담당이라 운동장을 비울 수 없었어요. 일정표를 보면 그 시간이 왜 중요한지 보일 겁니다.",
    E07: "창고는 공예 담당인 제가 자주 쓰지만, 색종이 상자를 뒤진 사람까지 제가 본 건 아니에요.",
    E17: "맞아요. 접착제는 제가 입고했지만 행정 확인 사인은 서다민 선생님이 했어요.",
    E18: "사진 시각을 보면 제가 운동장을 떠날 틈이 없었다는 걸 알 수 있어요.",
    E15: "건의서는 제 것이 맞아요. 한 모둠만 기쁜 상보다 모두가 받는 상을 만들고 싶었어요.",
    E16: "20년 전 사진은 아직도 불편해요. 그래서 상을 싫어하는 건 맞지만, 같은 상처를 학생들에게 반복시키고 싶지 않았던 거예요.",
    E22: "간식이 늦어져서 주방에 사람을 보낸 건 맞아요. 그 공백은 제 알리바이를 깨는 게 아니라 오히려 운동장에 있었다는 증언입니다.",
  },
  park: {
    E04: "자물쇠에 기름칠한 건 내가 한 일이오. 하지만 내 만능키에는 방울이 없소. 그 차이를 놓치지 마시오.",
    E11: "내 꾸러미를 보시오. 가죽끈이지, 방울끈이 아니오. 소리 나는 열쇠라면 사무실 열쇠함 쪽이오.",
    E12: "폐기 목록을 보고 화가 난 건 사실이오. 그래도 지키려는 사람이 망가뜨리겠소?",
    E14: "그 시간에 나는 배전반 앞에 있었소. 기사 양반이 떠날 때까지 계속 봤을 거요.",
    E13: "그 진열대는 숨기려 만든 게 아니오. 리모델링 뒤에도 트로피를 지키고 싶어서 만든 선물이오.",
    E23: "그 조각은 점심 직후 복도에서 주웠소. 반짝이 장식인 줄 알고 분실물함에 넣었지.",
    E24: "15시 13분 직후라면 나는 이미 뒤뜰 쪽으로 붙잡혀 있었소. 방울 소리와 내 열쇠를 한데 묶으면 틀린 길이오.",
  },
  seo: {
    E02: "입소식 트로피 운반은 제가 맡았어요. 일정표에도 그렇게 되어 있죠.",
    E03: "15시 03분엔 멀쩡해 보였다는 말이… 그러니까, 겉으로는 그렇게 보였을 거예요.",
    E07: "비품창고는 확인하러 갔어요. 색종이 상자는… 입고 수량을 보느라 만졌을 수도 있어요.",
    E17: "행정 확인 사인은 제 것이 맞아요. 비품 위치도 확인했어요.",
    E09: "아까 풀을 좀 만졌나 봐요… 정확히는 잘 모르겠어요.",
    E10: "사무실 열쇠함이 고장 난 건 알고 있었어요. 그래서 더 조심했어야 했는데요.",
    E23: "13시 05분 조각이요? 그게 트로피 조각이었다면… 그때 이미 문제가 생겼다는 뜻이네요.",
    E24: "방울 소리요? 사무실 열쇠에 방울이 달린 건 알고 있어요.",
    E08: "18:30은… 꼭 잊지 말아야 할 일이 있었어요.",
  },
};

function getPresentationResponse(suspectId, evidenceId) {
  const directResponse = PRESENT_RESPONSES[suspectId]?.[evidenceId];
  if (directResponse) return directResponse;

  const suspect = SUSPECTS[suspectId];
  const evidence = EVIDENCE[evidenceId];
  const primaryTag = evidence?.tags?.[0];
  if (!suspect || !evidence) return "그 증거를 다시 확인할 필요가 있습니다.";

  if (primaryTag === "시간") {
    return `${suspect.name}은(는) ${evidence.title}의 시각을 듣고 자기 알리바이의 빈칸부터 다시 확인해 달라고 합니다.`;
  }
  if (primaryTag === "장소") {
    return `${suspect.name}은(는) ${evidence.place || evidence.title}의 동선이 진열장으로 이어지는지부터 봐야 한다고 말합니다.`;
  }
  if (primaryTag === "물건") {
    return `${suspect.name}은(는) 물건의 주인보다 그 물건이 어느 시간에 어디 있었는지가 더 중요하다고 반응합니다.`;
  }
  if (primaryTag === "문서") {
    return `${suspect.name}은(는) 문서의 사인과 기록 순서를 대조하면 말이 달라질 수 있다고 조심스럽게 답합니다.`;
  }
  return `${suspect.name}은(는) 이 단서만으로는 결론을 내릴 수 없지만, 다른 파일과 이어 보면 의미가 달라진다고 말합니다.`;
}

const HINTS = [
  {
    cost: 0,
    title: "방법 힌트",
    body: "정전 속 움직임을 한 사람의 직선 동선으로 합치지 말고, 문이 갈라지는 순간을 따로 그려 보세요.",
  },
  {
    cost: 1,
    title: "범위 힌트",
    body: "소리, 열쇠의 외형, 그 열쇠를 꺼낼 수 있는 공간을 한 질문으로 묶으면 보드가 반응할 수 있습니다.",
  },
  {
    cost: 2,
    title: "연결 힌트",
    body: "결정적인 연결은 '사라진 시각'보다 앞선 손상과, 그것을 되돌려 놓으려던 사람의 부담을 시간순으로 세울 때 가까워집니다.",
  },
];

const REVEAL_STEPS = [
  {
    title: "정답은 누구인가?",
    body: "트로피를 가져간 사람은… 서다민 선생님입니다. 하지만 '도둑'이라는 말은 절반만 맞습니다.",
  },
  {
    title: "무엇을 했는가?",
    body: "정전 중 사무실 열쇠로 진열장을 열어 트로피를 꺼냈고, 별관 비품창고 '색종이' 상자 안에 숨겼습니다.",
    visual: "box",
  },
  {
    title: "왜 했는가?",
    body: "12시 10분, 입소식이 끝나고 트로피를 혼자 옮기다 문틀에 부딪혀 꼭지를 부러뜨렸습니다. 입사 3개월, 지난주 시말서, 30년 전통의 물건. 혼나는 게 무서워 말하지 못했습니다.",
  },
  {
    title: "어떻게 했는가?",
    body: "멀쩡해 보이게 꼭지를 얹어 두었다가, 정전이 오자 꺼내서 접착했습니다. 글루건은 정전이라 안 됐고, 순간접착제를 썼습니다.",
  },
  {
    title: "어떤 증거들이 연결되는가?",
    body: "방울 체인: 딸랑 소리(E24)→방울 끈 열쇠(E04)→사무실(E10). 파편 체인: 13:05 발견된 조각(E23)→15:03까지 멀쩡해 보임(E03)→일정표의 운반 담당(E02). 그리고 ★18:30(E08)은 되돌려 놓을 시각이었습니다.",
  },
  {
    title: "다른 후보들은 왜 아닌가?",
    body: "박솔은 15:13~14에 뒤뜰 전표와 기사 증언이 있습니다. 한가람은 사진 세 장으로 범행 창 전체에 부재가 증명됩니다. 오미자의 발자국은 뒷문으로 향했고, 끝에는 사료 그릇이 있었습니다.",
  },
  {
    title: "놓치기 쉬웠던 모순",
    body: "두 그림자를 한 사람으로 합치면 공범 가설로 빠집니다. 문의 방향이 달랐죠. 그리고 '진짜 금' 소문도 틀렸습니다. 단면은 석고였습니다.",
  },
  {
    title: "사건의 전말",
    body: "서다민 선생님은 18시 30분에 몰래 되돌려 놓으려 했지만, 17시 30분에 발견되는 바람에 기회를 잃었습니다. 부러진 건 붙이면 됩니다. 하지만 말하지 않으면 아무도 도울 수 없습니다.",
    lesson: "실수는 사건이 아니다. 숨기는 순간 사건이 된다.",
  },
];

const ROLE_PROMPTS = [
  "현장·기록반 탐정이 먼저 근거를 읽어 주세요.",
  "주방·뒤뜰반 탐정이 동선을 짚어 주세요.",
  "별관·운동장반 탐정이 시간을 확인해 주세요.",
  "소지품·정리반 탐정이 연결할 카드를 골라 주세요.",
];

function createInitialState() {
  return {
    phase: "setup",
    teamName: "솔방울 수사대",
    rolesEnabled: true,
    memberCount: 4,
    round: 1,
    activeTab: "map",
    collected: [],
    recentEvidenceIds: [],
    visited: [],
    selectedCards: [],
    boardFeedback: null,
    insights: [],
    solvedLinks: [],
    eliminated: [],
    questionsLeft: TEAM_QUESTION_BUDGET,
    askedQuestions: {},
    presentedEvidence: {},
    interrogationLog: [],
    hintLevel: 0,
    hintPenalty: 0,
    decisionUnlocked: false,
    motiveModal: false,
    motiveSolved: false,
    toast: null,
    consensus: null,
    roleCursor: 0,
    verdictDraft: {
      suspect: "",
      motive: "",
      evidence: [],
      eliminations: { oh: "", han: "", park: "" },
    },
    finalScore: null,
    revealIndex: 0,
  };
}

function uniqueAdd(list, ids) {
  const next = new Set(list);
  ids.forEach((id) => next.add(id));
  return Array.from(next);
}

function hasAll(set, ids) {
  return ids.every((id) => set.has(id));
}

function sortByCardOrder(ids) {
  return [...ids].sort((a, b) => a.localeCompare(b, "ko"));
}

function prioritizeCards(cards, priorityIds) {
  const priority = new Set(priorityIds);
  return [
    ...priorityIds.map((id) => cards.find((card) => card.id === id)).filter(Boolean),
    ...cards.filter((card) => !priority.has(card.id)),
  ];
}

function uniqueList(list) {
  return Array.from(new Set(list.filter(Boolean)));
}

function getSolvedLinkKey(rule) {
  return `${rule.id}:${rule.required.join("|")}`;
}

function createSolvedLink(rule) {
  return {
    key: getSolvedLinkKey(rule),
    id: rule.id,
    required: [...rule.required],
    title: rule.title,
    body: rule.body,
    suspect: rule.suspect,
    stamp: rule.stamp,
    kind: rule.kind,
    bonus: rule.bonus,
  };
}

function getBoardCardTypes(ids) {
  return uniqueList(
    ids
      .map((id) => CARD_INDEX[id])
      .filter(Boolean)
      .flatMap((card) => card.tags || [])
      .map((tag) => BOARD_CLUE_TYPE_LABELS[tag] || tag),
  );
}

function createBoardFeedback(selectedIds, previousFeedback) {
  const selectedSet = new Set(selectedIds);
  const selectedTypes = getBoardCardTypes(selectedIds);
  const selectedTags = new Set(
    selectedIds
      .map((id) => CARD_INDEX[id])
      .filter(Boolean)
      .flatMap((card) => card.tags || []),
  );

  const rankedRules = LINK_RULES
    .map((rule) => {
      const directOverlap = rule.required.filter((id) => selectedSet.has(id)).length;
      const ruleTags = new Set(
        rule.required
          .map((id) => CARD_INDEX[id])
          .filter(Boolean)
          .flatMap((card) => card.tags || []),
      );
      const tagOverlap = Array.from(selectedTags).filter((tag) => ruleTags.has(tag)).length;
      return { rule, directOverlap, score: directOverlap * 10 + tagOverlap };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.directOverlap - a.directOverlap);

  const closestRule = rankedRules[0];
  const hasNearMiss = closestRule?.directOverlap >= 2;
  const focusTypes = hasNearMiss
    ? closestRule.rule.typeHints
    : BOARD_GENERIC_TYPE_HINTS;

  return {
    missCount: (previousFeedback?.missCount || 0) + 1,
    selectedTypes: selectedTypes.slice(0, 4),
    focusTypes: uniqueList(focusTypes).slice(0, 3),
    summary: hasNearMiss
      ? "좋은 방향의 단서가 일부 들어왔지만, 아직 같은 질문을 완성할 유형이 부족합니다."
      : "이번 조합은 하나의 질문으로 모이기보다 서로 다른 방향의 단서가 섞여 있습니다.",
    nextCheck: "다음 시도는 시간, 동선, 물건, 진술 중 한 질문으로 묶이는지 먼저 확인하세요.",
  };
}

function getLocationState(location, game) {
  const locked = location.round > game.round;
  const visited = game.visited.includes(location.id);
  const collectedCount = location.evidence.filter((id) => game.collected.includes(id)).length;
  const total = location.evidence.length;
  const complete = visited && collectedCount >= total;
  const available = !locked && !visited;
  const remaining = Math.max(total - collectedCount, 0);

  return {
    location,
    locked,
    visited,
    complete,
    available,
    collectedCount,
    total,
    remaining,
    status: locked ? "locked" : complete ? "complete" : visited ? "visited" : "available",
    label: locked ? "잠김" : complete ? "조사 완료" : visited ? "방문 완료" : "조사 가능",
  };
}

function getInvestigationSummary(game) {
  const locationStates = LOCATIONS.map((location) => getLocationState(location, game));
  const roundOneStates = locationStates.filter((item) => item.location.round === 1);
  const currentRoundStates = locationStates.filter((item) => item.location.round === game.round);
  const nextCandidates = locationStates.filter((item) => item.available && item.location.round === game.round);
  const availableCandidates = locationStates.filter((item) => item.available);
  const completeCount = locationStates.filter((item) => item.complete).length;
  const lockedCount = locationStates.filter((item) => item.locked).length;
  const availableCount = locationStates.filter((item) => item.available).length;
  const roundOneVisited = roundOneStates.filter((item) => item.visited).length;
  const canAdvance = game.round === 1 && roundOneVisited >= 4;

  return {
    locationStates,
    currentRoundStates,
    nextCandidates: nextCandidates.length ? nextCandidates : availableCandidates,
    primaryNext: nextCandidates[0] || availableCandidates[0] || null,
    availableCount,
    completeCount,
    lockedCount,
    roundOneVisited,
    currentRoundVisited: currentRoundStates.filter((item) => item.visited).length,
    currentRoundTotal: currentRoundStates.length,
    canAdvance,
  };
}

function getGrade(score) {
  const ratio = score / MAX_SCORE;
  if (ratio >= 0.9) return "명탐정 수사대";
  if (ratio >= 0.7) return "정식 수사대";
  if (ratio >= 0.5) return "수습 수사대";
  return "재수사";
}

function App() {
  const [game, setGame] = useState(createInitialState);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [game.phase, game.activeTab]);

  const evidenceCards = useMemo(
    () => game.collected.map((id) => CARD_INDEX[id]).filter(Boolean),
    [game.collected],
  );

  const visibleInsights = useMemo(() => game.solvedLinks, [game.solvedLinks]);

  const startGame = () => {
    setGame((prev) => ({
      ...prev,
      phase: "briefing",
      collected: uniqueAdd(prev.collected, [...COMMON_EVIDENCE, ...STATEMENT_IDS]),
      recentEvidenceIds: [],
      toast: { type: "success", text: "공통 증거 6개와 1차 진술 4개가 수첩에 들어왔습니다." },
    }));
  };

  const collectLocation = (location) => {
    if (location.round > game.round) {
      setGame((prev) => ({
        ...prev,
        toast: { type: "info", text: "2라운드가 시작되면 소지품을 확인할 수 있습니다." },
      }));
      return;
    }
    if (game.visited.includes(location.id)) {
      setGame((prev) => ({
        ...prev,
        activeTab: "evidence",
        toast: { type: "info", text: `${location.name} 증거는 이미 수집했습니다.` },
      }));
      return;
    }
    setGame((prev) => {
      const newEvidenceIds = location.evidence.filter((id) => !prev.collected.includes(id));
      const collected = uniqueAdd(prev.collected, location.evidence);
      return {
        ...prev,
        activeTab: "evidence",
        collected,
        recentEvidenceIds: newEvidenceIds,
        visited: uniqueAdd(prev.visited, [location.id]),
        toast: { type: "success", text: `${location.name}에서 증거 ${location.evidence.join(", ")}를 확보했습니다.` },
        motiveModal: prev.insights.includes("M4") && collected.includes("E08") && !prev.motiveSolved,
      };
    });
  };

  const advanceRound = () => {
    setGame((prev) => ({
      ...prev,
      round: 2,
      activeTab: "suspects",
      toast: { type: "success", text: "2라운드가 시작되었습니다. 용의자 소지품과 신문을 활용하세요." },
    }));
  };

  const requestConsensus = (payload) => {
    setGame((prev) => ({ ...prev, consensus: payload }));
  };

  const closeConsensus = () => setGame((prev) => ({ ...prev, consensus: null }));

  const confirmConsensus = () => {
    const payload = game.consensus;
    if (!payload) return;
    if (payload.type === "connect") connectSelectedCards();
    if (payload.type === "ask") askQuestion(payload.suspectId, payload.question);
    if (payload.type === "hint") useHint();
    if (payload.type === "motive") {
      setGame((prev) => ({ ...prev, motiveModal: true }));
    }
    if (payload.type === "submit") submitVerdict();
    setGame((prev) => ({
      ...prev,
      consensus: null,
      roleCursor: (prev.roleCursor + 1) % ROLE_PROMPTS.length,
    }));
  };

  const toggleCardSelection = (id) => {
    setGame((prev) => {
      const selected = prev.selectedCards.includes(id)
        ? prev.selectedCards.filter((cardId) => cardId !== id)
        : prev.selectedCards.length >= 3
          ? [...prev.selectedCards.slice(1), id]
          : [...prev.selectedCards, id];
      return { ...prev, selectedCards: selected };
    });
  };

  const connectSelectedCards = () => {
    setGame((prev) => {
      const selected = new Set(prev.selectedCards);
      const matchingRules = LINK_RULES.filter((item) => prev.selectedCards.length >= item.required.length && hasAll(selected, item.required));
      if (!matchingRules.length) {
        return {
          ...prev,
          selectedCards: [],
          boardFeedback: createBoardFeedback(prev.selectedCards, prev.boardFeedback),
          toast: { type: "warn", text: "연결은 아직 성립하지 않아요. 보드의 단서 유형 리다이렉트를 확인하세요." },
        };
      }

      const solvedKeys = new Set(prev.solvedLinks.map((link) => link.key));
      const rule = matchingRules.find((item) => !solvedKeys.has(getSolvedLinkKey(item)));
      if (!rule) {
        return {
          ...prev,
          selectedCards: [],
          boardFeedback: null,
          toast: { type: "info", text: "이미 발견한 연결입니다. 다른 증거를 이어 보세요." },
        };
      }

      const solvedLinks = [...prev.solvedLinks, createSolvedLink(rule)];
      const insights = uniqueAdd(prev.insights, [rule.id]);
      const eliminated = rule.kind === "contradiction" && rule.suspect !== "seo" ? uniqueAdd(prev.eliminated, [rule.suspect]) : prev.eliminated;
      const solvedElims = ["M2", "M3", "M1"].filter((id) => insights.includes(id)).length;
      const shouldUnlockDecision = !prev.decisionUnlocked && solvedElims >= 2;
      const collected = shouldUnlockDecision ? uniqueAdd(prev.collected, DECISION_EVIDENCE) : prev.collected;
      const motiveReady = rule.id === "M4" && collected.includes("E08") && !prev.motiveSolved;

      return {
        ...prev,
        selectedCards: [],
        boardFeedback: null,
        insights,
        solvedLinks,
        eliminated,
        collected,
        recentEvidenceIds: shouldUnlockDecision ? DECISION_EVIDENCE : [],
        decisionUnlocked: prev.decisionUnlocked || shouldUnlockDecision,
        motiveModal: motiveReady || prev.motiveModal,
        toast: {
          type: "success",
          text: shouldUnlockDecision
            ? "결정 증거 E23, E24가 열렸습니다. 수첩 맨 위의 새 타임라인을 확인하세요."
            : `${rule.title} 발견!`,
        },
      };
    });
  };

  const askQuestion = (suspectId, question) => {
    setGame((prev) => ({
      ...prev,
      questionsLeft: Math.max(0, prev.questionsLeft - 1),
      askedQuestions: { ...prev.askedQuestions, [`${suspectId}:${question.id}`]: true },
      interrogationLog: [
        {
          suspectId,
          label: question.label,
          answer: question.answer,
          kind: "question",
        },
        ...prev.interrogationLog,
      ],
      toast: { type: "success", text: `${SUSPECTS[suspectId].name}에게 질문했습니다. 질문권 ${Math.max(0, prev.questionsLeft - 1)}개 남음.` },
    }));
  };

  const presentEvidence = (suspectId, evidenceId) => {
    const response = getPresentationResponse(suspectId, evidenceId);
    setGame((prev) => ({
      ...prev,
      presentedEvidence: { ...prev.presentedEvidence, [`${suspectId}:${evidenceId}`]: true },
      interrogationLog: [
        {
          suspectId,
          label: `${evidenceId} 제시`,
          answer: response,
          kind: "evidence",
        },
        ...prev.interrogationLog,
      ],
      toast: { type: "info", text: `${SUSPECTS[suspectId].name}에게 ${evidenceId}를 제시했습니다.` },
    }));
  };

  const useHint = () => {
    setGame((prev) => {
      const nextHint = HINTS[prev.hintLevel];
      if (!nextHint) return prev;
      return {
        ...prev,
        hintLevel: Math.min(HINTS.length, prev.hintLevel + 1),
        hintPenalty: prev.hintPenalty + nextHint.cost,
        toast: { type: "info", text: `${nextHint.title}를 열었습니다.${nextHint.cost ? ` -${nextHint.cost}점` : ""}` },
      };
    });
  };

  const solveMotive = (choice) => {
    const isCorrect = choice === "cover";
    setGame((prev) => ({
      ...prev,
      motiveModal: !isCorrect,
      motiveSolved: isCorrect || prev.motiveSolved,
      insights: isCorrect ? uniqueAdd(prev.insights, ["MOTIVE"]) : prev.insights,
      toast: {
        type: isCorrect ? "success" : "warn",
        text: isCorrect
          ? "동기를 '실수 은폐'로 재구성했습니다. 최종 지목 보너스가 열렸습니다."
          : "아직 아니에요. 단면은 석고였습니다. 돈이나 원한보다 먼저 '언제 부러졌는지'를 보세요.",
      },
    }));
  };

  const updateVerdict = (patch) => {
    setGame((prev) => ({ ...prev, verdictDraft: { ...prev.verdictDraft, ...patch } }));
  };

  const updateVerdictElimination = (suspectId, value) => {
    setGame((prev) => ({
      ...prev,
      verdictDraft: {
        ...prev.verdictDraft,
        eliminations: { ...prev.verdictDraft.eliminations, [suspectId]: value },
      },
    }));
  };

  const submitVerdict = () => {
    setGame((prev) => {
      const answer = prev.verdictDraft;
      const contradictionIds = new Set(prev.insights.filter((id) => /^M[1-6]$/.test(id)));
      const evidenceScore = answer.evidence.filter((id) => CORRECT_EVIDENCE.has(id)).slice(0, 3).length * 5;
      const eliminationScore =
        (answer.eliminations.oh === "cat" ? 5 : 0) +
        (answer.eliminations.han === "photo" ? 5 : 0) +
        (answer.eliminations.park === "time" ? 5 : 0);
      const bonus =
        (prev.insights.includes("T1") ? 2 : 0) +
        (prev.motiveSolved || answer.motive === "cover" ? 2 : 0);
      const raw =
        (answer.suspect === "seo" ? 30 : 0) +
        (answer.motive === "cover" ? 20 : 0) +
        evidenceScore +
        eliminationScore +
        contradictionIds.size * 3 +
        bonus -
        prev.hintPenalty;

      return {
        ...prev,
        phase: "reveal",
        finalScore: Math.max(0, raw),
        revealIndex: 0,
        toast: { type: "success", text: "최종 답안을 제출했습니다. 진상 공개를 시작합니다." },
      };
    });
  };

  const resetGame = () => setGame(createInitialState());

  return (
    <div className="app-shell">
      <GlobalStyles />
      {game.phase !== "setup" && (
        <TopBar game={game} resetGame={resetGame} setGame={setGame} />
      )}
      {game.toast && <Toast toast={game.toast} onClose={() => setGame((prev) => ({ ...prev, toast: null }))} />}

      {game.phase === "setup" && <TeamSetup game={game} setGame={setGame} onStart={startGame} />}
      {game.phase === "briefing" && <Briefing game={game} setGame={setGame} />}
      {game.phase === "hub" && (
        <InvestigationHub
          game={game}
          setGame={setGame}
          evidenceCards={evidenceCards}
          visibleInsights={visibleInsights}
          collectLocation={collectLocation}
          advanceRound={advanceRound}
          toggleCardSelection={toggleCardSelection}
          requestConsensus={requestConsensus}
          presentEvidence={presentEvidence}
        />
      )}
      {game.phase === "verdict" && (
        <VerdictForm
          game={game}
          updateVerdict={updateVerdict}
          updateVerdictElimination={updateVerdictElimination}
          requestConsensus={requestConsensus}
          setGame={setGame}
        />
      )}
      {game.phase === "reveal" && <RevealSequence game={game} setGame={setGame} />}
      {game.phase === "result" && <ResultScreen game={game} resetGame={resetGame} />}

      {game.consensus && (
        <ConsensusModal
          game={game}
          payload={game.consensus}
          onCancel={closeConsensus}
          onConfirm={confirmConsensus}
        />
      )}
      {game.motiveModal && <MotiveModal onChoose={solveMotive} onClose={() => setGame((prev) => ({ ...prev, motiveModal: false }))} />}
    </div>
  );
}

function TopBar({ game, resetGame, setGame }) {
  const phaseLabel = {
    briefing: "브리핑",
    hub: `${game.round}라운드 수사`,
    verdict: "최종 지목",
    reveal: "진상 공개",
    result: "결과",
  }[game.phase];

  return (
    <header className="topbar">
      <div className="topbar__brand">
        <Briefcase size={24} />
        <div>
          <strong>{game.teamName || "솔방울 수사대"}</strong>
          <span>CASE 30-PS · {phaseLabel} · 19:00 시상식 전까지</span>
        </div>
      </div>
      <div className="topbar__stats">
        <span><MessageCircle size={16} /> 질문권 {game.questionsLeft}</span>
        <span><Lightbulb size={16} /> 힌트 감점 -{game.hintPenalty}</span>
        <button
          type="button"
          className="ghost-button"
          onClick={() => setGame((prev) => ({ ...prev, phase: "verdict" }))}
          disabled={!game.decisionUnlocked || game.phase === "reveal" || game.phase === "result"}
        >
          <Target size={16} /> 최종 지목
        </button>
        <button type="button" className="ghost-button" onClick={resetGame}>
          <RefreshCcw size={16} /> 처음부터
        </button>
      </div>
    </header>
  );
}

function TeamSetup({ game, setGame, onStart }) {
  return (
    <main className="setup-screen">
      <section className="setup-visual" aria-label="푸른솔 수련원 사건 파일 표지">
        <DossierDeskVisual />
      </section>
      <section className="setup-panel">
        <div className="case-kicker">
          <span>푸른솔 수련원</span>
          <span>비공개 수사 파일</span>
        </div>
        <p className="eyebrow">CASE FILE 30-PS</p>
        <h1><span>사라진</span><span>황금 솔방울</span></h1>
        <p className="setup-lede">단서 파일을 열고, 증언을 대조하고, 코르크보드에서 모순을 연결해 19:00 시상식 전까지 사건을 정리하세요.</p>
        <div className="setup-meta">
          <span><Clock3 size={16} /> 제한 상황 19:00</span>
          <span><ClipboardList size={16} /> 공통 증거 6건</span>
          <span><Users size={16} /> 협동 수사</span>
        </div>
        <div className="case-intake">
          <label className="field-label" htmlFor="teamName">수사팀 명패</label>
          <input
            id="teamName"
            className="text-input"
            value={game.teamName}
            onChange={(event) => setGame((prev) => ({ ...prev, teamName: event.target.value }))}
            maxLength={20}
          />
          <div className="setup-grid">
            <label className="switch-row">
              <input
                type="checkbox"
                checked={game.rolesEnabled}
                onChange={(event) => setGame((prev) => ({ ...prev, rolesEnabled: event.target.checked }))}
              />
              <span>역할 카드를 함께 배정</span>
            </label>
            <label className="field-label compact">
              인원
              <select
                className="select-input"
                value={game.memberCount}
                onChange={(event) => setGame((prev) => ({ ...prev, memberCount: Number(event.target.value) }))}
              >
                <option value={3}>3명</option>
                <option value={4}>4명</option>
                <option value={5}>5명</option>
              </select>
            </label>
          </div>
        </div>
        {game.rolesEnabled && (
          <div className="role-strip">
            <span>현장·기록</span>
            <span>주방·뒤뜰</span>
            <span>별관·운동장</span>
            <span>소지품·정리</span>
          </div>
        )}
        <button type="button" className="primary-action" onClick={onStart}>
          <Search size={20} /> 사건 파일 열기
        </button>
      </section>
    </main>
  );
}

function Briefing({ game, setGame }) {
  const suspects = Object.values(SUSPECTS).sort((a, b) => a.order - b.order);
  return (
    <main className="briefing page-pad">
      <section className="briefing-hero">
        <div>
          <p className="eyebrow">INITIAL BRIEFING</p>
          <h1><span>황금 솔방울상을 가져간</span><span>사람은 누구인가?</span></h1>
          <p>17:30, 본관 로비 진열장이 비어 있는 것이 발견되었습니다. 지금 배포된 10장의 초기 파일을 읽고, 장소 수사로 넘어가세요.</p>
        </div>
        <div className="briefing-dossier" aria-hidden="true">
          <span>OPENED</span>
          <strong>{COMMON_EVIDENCE.length + suspects.length}</strong>
          <small>INITIAL FILES</small>
        </div>
      </section>
      <section className="briefing-layout">
        <div className="briefing-list">
          <div className="list-heading">
            <span>FILE A</span>
            <h2>공통 증거</h2>
          </div>
          {COMMON_EVIDENCE.map((id) => (
            <EvidenceCard key={id} card={CARD_INDEX[id]} compact />
          ))}
        </div>
        <div className="briefing-list">
          <div className="list-heading">
            <span>FILE B</span>
            <h2>용의자 첫 진술</h2>
          </div>
          {suspects.map((suspect) => (
            <SuspectBrief key={suspect.id} suspect={suspect} />
          ))}
        </div>
      </section>
      <div className="briefing-footer">
        <button type="button" className="primary-action" onClick={() => setGame((prev) => ({ ...prev, phase: "hub", activeTab: "map" }))}>
          수사 본부로 이동 <ChevronRight size={20} />
        </button>
      </div>
    </main>
  );
}

function InvestigationHub({
  game,
  setGame,
  evidenceCards,
  visibleInsights,
  collectLocation,
  advanceRound,
  toggleCardSelection,
  requestConsensus,
  presentEvidence,
}) {
  const tabs = [
    { id: "map", label: "지도", icon: Map },
    { id: "evidence", label: "수첩", icon: BookOpen },
    { id: "suspects", label: "용의자", icon: Users },
    { id: "board", label: "모순 보드", icon: Pin },
    { id: "hints", label: "힌트", icon: HelpCircle },
  ];
  const investigationSummary = getInvestigationSummary(game);

  return (
    <main className="hub page-pad">
      <section className="hub-header">
        <div>
          <p className="eyebrow">INVESTIGATION DESK</p>
          <h1>{game.round}라운드 수사 본부</h1>
          <p>장소에서 증거를 확보하고, 수첩에서 읽고, 코르크보드에서 2~3장의 파일을 연결하세요.</p>
        </div>
        <div className="case-progress">
          <span>COLLECTED</span>
          <strong>{game.collected.length}</strong>
          <small>cards filed</small>
        </div>
      </section>
      <InvestigationCompass
        game={game}
        summary={investigationSummary}
        collectLocation={collectLocation}
        advanceRound={advanceRound}
        setGame={setGame}
      />
      <nav className="tabbar" aria-label="수사 메뉴">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              type="button"
              className={game.activeTab === tab.id ? "tab active" : "tab"}
              onClick={() => setGame((prev) => ({ ...prev, activeTab: tab.id }))}
            >
              <Icon size={18} /> {tab.label}
            </button>
          );
        })}
      </nav>

      {game.activeTab === "map" && (
        <MapView game={game} collectLocation={collectLocation} advanceRound={advanceRound} summary={investigationSummary} />
      )}
      {game.activeTab === "evidence" && <EvidencePanel cards={evidenceCards} priorityIds={game.recentEvidenceIds} />}
      {game.activeTab === "suspects" && (
        <SuspectsPanel
          game={game}
          requestConsensus={requestConsensus}
          presentEvidence={presentEvidence}
        />
      )}
      {game.activeTab === "board" && (
        <CorkboardView
          game={game}
          cards={evidenceCards}
          visibleInsights={visibleInsights}
          toggleCardSelection={toggleCardSelection}
          requestConsensus={requestConsensus}
        />
      )}
      {game.activeTab === "hints" && <HintPanel game={game} requestConsensus={requestConsensus} />}

      <aside className="hub-rail">
        <div className="rail-panel direction">
          <span className="rail-label">다음 조사</span>
          <strong>{investigationSummary.primaryNext ? investigationSummary.primaryNext.location.name : investigationSummary.canAdvance ? "2라운드 개방" : "보드 정리"}</strong>
          <small>
            {investigationSummary.primaryNext
              ? `${investigationSummary.primaryNext.label} · 미확인 단서 ${investigationSummary.primaryNext.total}건`
              : investigationSummary.canAdvance
                ? "필요한 현장 조사는 충분합니다."
                : "수집한 파일을 읽고 연결을 정리하세요."}
          </small>
        </div>
        <div className="rail-panel">
          <span className="rail-label">수사 진행</span>
          <strong>{game.collected.length}개 카드</strong>
          <small>모순 {game.insights.filter((id) => /^M[1-6]$/.test(id)).length}/6 · 소거 {game.eliminated.length}/3</small>
        </div>
        {game.decisionUnlocked && (
          <div className="rail-panel gold">
            <Sparkles size={20} />
            <strong>결정 증거 도착</strong>
            <small>E23, E24를 모순 보드에 올려 보세요.</small>
          </div>
        )}
        <button
          type="button"
          className="primary-action slim"
          disabled={!game.decisionUnlocked}
          onClick={() => setGame((prev) => ({ ...prev, phase: "verdict" }))}
        >
          <Target size={18} /> 최종 지목
        </button>
      </aside>

    </main>
  );
}

function InvestigationCompass({ game, summary, collectLocation, advanceRound, setGame }) {
  const primary = summary.primaryNext;
  const topCandidates = summary.nextCandidates.slice(0, 3);
  const progress = Math.round((summary.currentRoundVisited / Math.max(summary.currentRoundTotal, 1)) * 100);

  return (
    <section className="investigation-compass" aria-label="다음 조사 안내">
      <div className="compass-main">
        <span className="compass-kicker"><Search size={16} /> NEXT TRACE</span>
        <h2>{primary ? `${primary.location.name}부터 확인` : summary.canAdvance ? "2라운드를 열 준비가 됐습니다" : "확보한 파일을 정리할 차례"}</h2>
        <p>
          {primary
            ? `${game.round}라운드에서 아직 방문하지 않은 현장입니다. 장소 상태와 남은 단서 수만 보고, 어떤 증거를 연결할지는 팀이 직접 판단하세요.`
            : summary.canAdvance
              ? "1라운드 핵심 현장은 충분히 확인했습니다. 남은 장소를 더 둘러보거나 소지품 조사로 넘어갈 수 있습니다."
              : "현재 라운드의 현장은 모두 확인했습니다. 수첩과 모순 보드에서 읽은 내용을 정리하세요."}
        </p>
        <div className="compass-progress" aria-label={`현재 라운드 조사율 ${progress}%`}>
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="compass-metrics" aria-label="수사 상태 요약">
        <span><strong>{summary.availableCount}</strong>조사 가능</span>
        <span><strong>{summary.completeCount}</strong>완료</span>
        <span><strong>{summary.lockedCount}</strong>잠김</span>
      </div>

      <div className="compass-candidates">
        {topCandidates.length > 0 ? (
          topCandidates.map((item, index) => (
            <button
              key={item.location.id}
              type="button"
              className={`candidate-card ${index === 0 ? "primary" : ""}`}
              onClick={() => collectLocation(item.location)}
            >
              <span className="status-pill">{index === 0 ? "NEXT" : item.label}</span>
              <strong>{item.location.name}</strong>
              <small>{item.location.short} · 단서 {item.total}건 대기</small>
            </button>
          ))
        ) : (
          <div className="candidate-card empty">
            <span className="status-pill">FILE</span>
            <strong>수첩과 보드 확인</strong>
            <small>새 장소보다 기존 파일 정리가 필요한 상태입니다.</small>
          </div>
        )}
      </div>

      <div className="compass-actions">
        {summary.canAdvance && (
          <button type="button" className="primary-action slim" onClick={advanceRound}>
            <ChevronRight size={18} /> 2라운드 시작
          </button>
        )}
        <button type="button" className="secondary-action slim" onClick={() => setGame((prev) => ({ ...prev, activeTab: "map" }))}>
          <Map size={18} /> 지도 보기
        </button>
      </div>
    </section>
  );
}

function MapView({ game, collectLocation, advanceRound, summary }) {
  const nextLocationIds = new Set(summary.primaryNext ? [summary.primaryNext.location.id] : []);

  return (
    <section className="map-stage">
      <div className="section-heading">
        <div>
          <p className="eyebrow">수련원 지도</p>
          <h2>장소를 조사해 증거를 수집하세요</h2>
        </div>
        {summary.canAdvance && (
          <button type="button" className="secondary-action" onClick={advanceRound}>
            2라운드 시작 <ChevronRight size={18} />
          </button>
        )}
      </div>
      <div className="map-board">
        <svg viewBox="0 0 100 100" className="map-paths" aria-hidden="true">
          <path d="M22 46 C35 39, 43 40, 57 48 S74 43, 78 30" />
          <path d="M36 22 C39 39, 49 44, 57 48 S73 54, 81 57" />
          <path d="M57 48 C55 61, 59 70, 67 70" />
          <path d="M49 82 C42 78, 33 77, 25 79" />
          <path d="M49 82 C58 78, 63 73, 67 70" />
        </svg>
        <div className="map-building main">본관 로비<br /><span>진열장</span></div>
        <div className="map-building annex"><strong>별관</strong><span>공예실 · 강당</span></div>
        {summary.locationStates.map((item) => {
          const { location } = item;
          const Icon = location.icon;
          const isNext = nextLocationIds.has(location.id);
          return (
            <button
              key={location.id}
              type="button"
              className={`map-node ${item.status} ${isNext ? "next" : ""}`}
              style={{ left: `${location.x}%`, top: `${location.y}%` }}
              onClick={() => collectLocation(location)}
            >
              <Icon size={19} />
              <span>{location.name}</span>
              <small>{item.locked ? "2R 잠김" : item.complete ? `확보 ${item.collectedCount}/${item.total}` : `대기 ${item.total}건`}</small>
              <em>{isNext ? "NEXT" : item.label}</em>
            </button>
          );
        })}
      </div>
      <div className="map-notes">
        {summary.locationStates.map((item) => (
          <span key={item.location.id} className={`${item.complete ? "done" : ""} ${item.available ? "available" : ""}`}>
            <strong>{item.label}</strong> {item.location.name}: {item.location.note}
          </span>
        ))}
      </div>
    </section>
  );
}

function ClueTracePanel({ cards }) {
  if (!cards.length) return null;

  return (
    <article className="recent-clue-trace" aria-live="polite">
      <div className="recent-clue-trace__head">
        <span>NEW TRACE</span>
        <strong>방금 열린 단서를 동선·타임라인으로 먼저 확인하세요</strong>
      </div>
      <div className="recent-clue-trace__line">
        {cards.map((card) => {
          const visual = card.visualEvidence;
          const timelineEvents = visual?.events || card.cctvLog || card.schedule || [];
          const routeNodes = visual?.nodes || (card.floorEvidence ? [card.floorEvidence.route.from, "진열장", card.floorEvidence.route.to] : []);
          const traceMode = timelineEvents.length ? "timeline" : routeNodes.length ? "route" : "note";
          const clueText = card.body || visual?.summary || card.title;
          const clippedText = clueText.length > 116 ? `${clueText.slice(0, 116)}...` : clueText;

          return (
            <div key={card.id} className={`trace-card ${traceMode}`}>
              <div className="trace-card__meta">
                <span>{card.id}</span>
                <strong>{card.title}</strong>
                <small>{card.place || "수첩"}</small>
              </div>
              {traceMode === "timeline" ? (
                <div className="trace-mini-timeline">
                  {timelineEvents.slice(0, 3).map((event) => (
                    <span key={`${card.id}-${event.time}-${event.title}`}>
                      <time>{event.time}</time>
                      <b>{event.title}</b>
                    </span>
                  ))}
                </div>
              ) : traceMode === "route" ? (
                <div className="trace-mini-route">
                  {routeNodes.slice(0, 5).map((node, index) => (
                    <span key={`${card.id}-${node}-${index}`}>{node}</span>
                  ))}
                </div>
              ) : (
                <div className="trace-mini-note">
                  <span>{card.tags[0]}</span>
                  <b>{visual?.label || "파일 기록"}</b>
                </div>
              )}
              <p>{clippedText}</p>
            </div>
          );
        })}
      </div>
    </article>
  );
}

function EvidencePanel({ cards, priorityIds = [] }) {
  const [filter, setFilter] = useState("전체");
  const filters = ["전체", ...Object.keys(TAG_COLORS)];
  const priorityCards = priorityIds.map((id) => CARD_INDEX[id]).filter(Boolean);
  const orderedCards = prioritizeCards(cards, priorityIds);
  const filtered = filter === "전체" ? orderedCards : orderedCards.filter((card) => card.tags.includes(filter));

  return (
    <section className="panel-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">수사 수첩</p>
          <h2>수집한 증거와 진술</h2>
        </div>
      </div>
      {priorityCards.length > 0 && <ClueTracePanel cards={priorityCards} />}
      <div className="filter-row">
        {filters.map((tag) => (
          <button
            key={tag}
            type="button"
            className={filter === tag ? "chip active" : "chip"}
            onClick={() => setFilter(tag)}
            style={tag !== "전체" ? { "--chip": TAG_COLORS[tag] } : undefined}
          >
            {tag}
          </button>
        ))}
      </div>
      <div className="evidence-grid">
        {filtered.map((card, index) => (
          <EvidenceCard key={card.id} card={card} tilt={index % 4} />
        ))}
      </div>
    </section>
  );
}

function SuspectsPanel({ game, requestConsensus, presentEvidence }) {
  const [activeSuspect, setActiveSuspect] = useState("park");
  const [selectedEvidence, setSelectedEvidence] = useState("");
  const suspect = SUSPECTS[activeSuspect];
  const questionList = QUESTIONS[activeSuspect];
  const availableEvidence = game.collected.filter((id) => id.startsWith("E"));

  return (
    <section className="suspect-stage">
      <div className="suspect-list">
        {Object.values(SUSPECTS).sort((a, b) => a.order - b.order).map((item) => (
          <button
            key={item.id}
            type="button"
            className={`suspect-tile ${activeSuspect === item.id ? "active" : ""} ${game.eliminated.includes(item.id) ? "cleared" : ""}`}
            onClick={() => setActiveSuspect(item.id)}
          >
            <Avatar suspect={item} />
            <span>{item.name}</span>
            <small>{item.role}</small>
            {game.eliminated.includes(item.id) && <b>소거</b>}
          </button>
        ))}
      </div>
      <div className="interrogation">
        <div className="suspect-profile">
          <Avatar suspect={suspect} large />
          <div>
            <p className="eyebrow">{suspect.function}</p>
            <h2>{suspect.name}</h2>
            <p>{suspect.age}세 · {suspect.role}</p>
          </div>
          <div className="suspicion-meter" aria-label={`초기 의심도 ${suspect.suspicion}`}>
            <span style={{ width: `${suspect.suspicion}%`, background: suspect.accent }} />
          </div>
        </div>
        <p className="profile-copy">{suspect.intro}</p>
        <blockquote>{suspect.statement}</blockquote>
        <SuspectAlibi suspect={suspect} />
        <RelationshipWeb suspect={suspect} />

        <div className="interrogation-grid">
          <div className="question-box">
            <h3><MessageCircle size={18} /> 열린 질문</h3>
            <p>남은 질문권: {game.questionsLeft}</p>
            {questionList.map((question) => {
              const asked = game.askedQuestions[`${activeSuspect}:${question.id}`];
              return (
                <button
                  key={question.id}
                  type="button"
                  className="line-button"
                  disabled={asked || game.questionsLeft <= 0}
                  onClick={() => requestConsensus({ type: "ask", suspectId: activeSuspect, question, title: "질문권 사용", body: `"${question.label}" 질문을 팀과 합의했나요?` })}
                >
                  {asked ? <Check size={16} /> : <MessageCircle size={16} />}
                  {question.label}
                </button>
              );
            })}
          </div>

          <div className="question-box">
            <h3><FileQuestion size={18} /> 증거 제시</h3>
            <select className="select-input full" value={selectedEvidence} onChange={(event) => setSelectedEvidence(event.target.value)}>
              <option value="">수집한 증거 선택</option>
              {availableEvidence.map((id) => (
                <option key={id} value={id}>{id} · {EVIDENCE[id].title}</option>
              ))}
            </select>
            <button
              type="button"
              className="secondary-action full"
              disabled={!selectedEvidence}
              onClick={() => {
                presentEvidence(activeSuspect, selectedEvidence);
                setSelectedEvidence("");
              }}
            >
              <Send size={18} /> 제시하기
            </button>
          </div>
        </div>

        <div className="log-list" aria-live="polite">
          {game.interrogationLog.slice(0, 5).map((log, index) => (
            <div key={`${log.suspectId}-${log.label}-${index}`} className="log-entry">
              <strong>{SUSPECTS[log.suspectId].name} · {log.label}</strong>
              <span>{log.answer}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CorkboardView({ game, cards, visibleInsights, toggleCardSelection, requestConsensus }) {
  const boardCards = cards.filter((card) => card.id.startsWith("E") || card.id.startsWith("ST"));
  const solvedCardIds = new Set(game.solvedLinks.flatMap((link) => link.required));

  return (
    <section className="board-stage">
      <div className="section-heading">
        <div>
          <p className="eyebrow">모순 보드</p>
          <h2>2~3장의 증거를 연결하세요</h2>
        </div>
        <button
          type="button"
          className="primary-action slim"
          disabled={game.selectedCards.length < 2}
          onClick={() => requestConsensus({ type: "connect", title: "함께 연결하기", body: `${sortByCardOrder(game.selectedCards).join(", ")} 카드를 연결하기로 팀이 합의했나요?` })}
        >
          <Pin size={18} /> 함께 연결
        </button>
      </div>
      <div className="board-layout">
        <div className="corkboard">
          <svg className="thread-layer" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {visibleInsights.slice(0, 8).map((rule, index) => (
              <path
                key={`${rule.id}-${index}`}
                d={`M${10 + (index * 9) % 70} ${18 + (index * 13) % 58} C 42 ${12 + index * 3}, 56 ${88 - index * 4}, ${86 - (index * 7) % 70} ${70 - (index * 5) % 45}`}
              />
            ))}
          </svg>
          {boardCards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              className={`mini-card ${game.selectedCards.includes(card.id) ? "selected" : ""} ${solvedCardIds.has(card.id) ? "solved" : ""}`}
              style={{
                "--rotate": `${[-2, 1.5, -1, 2.2, -1.8][index % 5]}deg`,
                "--pin": TAG_COLORS[card.tags[0]] || "#2F5D50",
              }}
              onClick={() => toggleCardSelection(card.id)}
            >
              <span className="pin-dot" />
              <strong>{card.id}</strong>
              <small>{card.title}</small>
            </button>
          ))}
        </div>
        <div className="insight-stack">
          <h3><BadgeCheck size={18} /> 발견한 통찰</h3>
          {game.boardFeedback && <BoardFeedbackPanel feedback={game.boardFeedback} />}
          {visibleInsights.length === 0 && <p className="empty-copy">아직 연결된 모순이 없습니다. 발자국, 사진, 열쇠의 차이를 먼저 맞춰 보세요.</p>}
          {visibleInsights.map((rule) => (
            <InsightCard key={rule.key || rule.id} rule={rule} />
          ))}
          {game.insights.includes("M4") && game.collected.includes("E08") && !game.motiveSolved && (
            <button type="button" className="primary-action full" onClick={() => requestConsensus({ type: "motive", title: "동기 재구성", body: "파편 체인과 E08을 바탕으로 진짜 동기를 팀과 합의해 보세요." })}>
              <Lightbulb size={18} /> 동기 재구성
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function BoardFeedbackPanel({ feedback }) {
  return (
    <article className="board-feedback" aria-live="polite">
      <div className="board-feedback__head">
        <FileQuestion size={18} />
        <div>
          <span>WRONG LINK REVIEW · {feedback.missCount}</span>
          <strong>단서 유형을 다시 맞춰 보세요</strong>
        </div>
      </div>
      <p>{feedback.summary}</p>
      {feedback.selectedTypes.length > 0 && (
        <div className="board-feedback__row">
          <span>이번 조합</span>
          <div>
            {feedback.selectedTypes.map((type) => (
              <em key={type}>{type}</em>
            ))}
          </div>
        </div>
      )}
      <div className="board-feedback__row focus">
        <span>다시 읽을 유형</span>
        <div>
          {feedback.focusTypes.map((type) => (
            <em key={type}>{type}</em>
          ))}
        </div>
      </div>
      <small>{feedback.nextCheck}</small>
    </article>
  );
}

function HintPanel({ game, requestConsensus }) {
  return (
    <section className="panel-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">힌트 서랍</p>
          <h2>막힐 때만 팀 합의로 여세요</h2>
        </div>
      </div>
      <div className="hint-list">
        {HINTS.map((hint, index) => {
          const opened = index < game.hintLevel;
          const next = index === game.hintLevel;
          return (
            <article key={hint.title} className={`hint-card ${opened ? "opened" : ""}`}>
              <div>
                <span>{hint.title}</span>
                <strong>{hint.cost ? `-${hint.cost}점` : "감점 없음"}</strong>
              </div>
              {opened ? <p>{hint.body}</p> : <p>팀 전원 동의 후 열람</p>}
              {next && (
                <button type="button" className="secondary-action" onClick={() => requestConsensus({ type: "hint", title: hint.title, body: `${hint.cost ? `${hint.cost}점 감점으로` : "감점 없이"} 힌트를 열까요?` })}>
                  <HelpCircle size={18} /> 힌트 열기
                </button>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

function VerdictForm({ game, updateVerdict, updateVerdictElimination, requestConsensus, setGame }) {
  const draft = game.verdictDraft;
  const canSubmit =
    draft.suspect &&
    draft.motive &&
    draft.evidence.length === 3 &&
    draft.eliminations.oh &&
    draft.eliminations.han &&
    draft.eliminations.park;

  const toggleEvidence = (id) => {
    const exists = draft.evidence.includes(id);
    if (exists) {
      updateVerdict({ evidence: draft.evidence.filter((item) => item !== id) });
      return;
    }
    if (draft.evidence.length >= 3) return;
    updateVerdict({ evidence: [...draft.evidence, id] });
  };

  return (
    <main className="verdict page-pad">
      <button type="button" className="ghost-button back" onClick={() => setGame((prev) => ({ ...prev, phase: "hub", activeTab: "board" }))}>
        <ChevronRight className="flip" size={16} /> 수사 본부
      </button>
      <section className="verdict-header">
        <p className="eyebrow">최종 지목</p>
        <h1>팀의 결론을 제출하세요</h1>
        <p>정답 이름보다 근거 연결이 더 중요합니다. 증거 3개와 세 후보의 소거 이유를 함께 제출하세요.</p>
      </section>
      <section className="verdict-grid">
        <div className="verdict-block">
          <h2>범인 지목</h2>
          <div className="option-grid">
            {Object.values(SUSPECTS).sort((a, b) => a.order - b.order).map((suspect) => (
              <button
                key={suspect.id}
                type="button"
                className={draft.suspect === suspect.id ? "choice active" : "choice"}
                onClick={() => updateVerdict({ suspect: suspect.id })}
              >
                <Avatar suspect={suspect} />
                <span>{suspect.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="verdict-block">
          <h2>진짜 동기</h2>
          <div className="option-grid motives">
            {[
              ["money", "돈"],
              ["grudge", "원한"],
              ["protect", "트로피 보호"],
              ["cover", "실수 은폐"],
            ].map(([value, label]) => (
              <button key={value} type="button" className={draft.motive === value ? "choice active" : "choice"} onClick={() => updateVerdict({ motive: value })}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="verdict-block wide">
          <h2>근거 3개 선택</h2>
          <div className="evidence-pick-grid">
            {game.collected.filter((id) => id.startsWith("E")).map((id) => (
              <button key={id} type="button" className={draft.evidence.includes(id) ? "pick active" : "pick"} onClick={() => toggleEvidence(id)}>
                <strong>{id}</strong>
                <span>{EVIDENCE[id].title}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="verdict-block wide">
          <h2>3인 소거 이유</h2>
          <ElimSelect label="오미자" value={draft.eliminations.oh} onChange={(value) => updateVerdictElimination("oh", value)} options={[["cat", "발자국·고양이"], ["photo", "사진 알리바이"], ["time", "15:13 시간 모순"]]} />
          <ElimSelect label="한가람" value={draft.eliminations.han} onChange={(value) => updateVerdictElimination("han", value)} options={[["cat", "발자국·고양이"], ["photo", "사진 알리바이"], ["time", "15:13 시간 모순"]]} />
          <ElimSelect label="박솔" value={draft.eliminations.park} onChange={(value) => updateVerdictElimination("park", value)} options={[["cat", "발자국·고양이"], ["photo", "사진 알리바이"], ["time", "15:13 시간 모순"]]} />
        </div>
      </section>
      <div className="verdict-submit">
        <button
          type="button"
          className="primary-action"
          disabled={!canSubmit}
          onClick={() => requestConsensus({ type: "submit", title: "최종 답안 제출", body: "팀 전원이 이 결론에 동의했나요? 제출하면 진상 공개로 넘어갑니다." })}
        >
          <Stamp size={20} /> 팀 전원 동의 후 제출
        </button>
      </div>
    </main>
  );
}

function RevealSequence({ game, setGame }) {
  const step = REVEAL_STEPS[game.revealIndex];
  const isLast = game.revealIndex === REVEAL_STEPS.length - 1;

  return (
    <main className="reveal page-pad">
      <section className="reveal-card">
        <p className="eyebrow">진상 공개 {game.revealIndex + 1}/{REVEAL_STEPS.length}</p>
        <h1>{step.title}</h1>
        <p>{step.body}</p>
        {step.visual === "box" && <BoxReveal />}
        {step.lesson && <blockquote className="lesson">{step.lesson}</blockquote>}
        <button
          type="button"
          className="primary-action"
          onClick={() => {
            if (isLast) setGame((prev) => ({ ...prev, phase: "result" }));
            else setGame((prev) => ({ ...prev, revealIndex: prev.revealIndex + 1 }));
          }}
        >
          {isLast ? "결과 보기" : "다음"} <ChevronRight size={20} />
        </button>
      </section>
    </main>
  );
}

function ResultScreen({ game, resetGame }) {
  const grade = getGrade(game.finalScore || 0);
  const percent = Math.round(((game.finalScore || 0) / MAX_SCORE) * 100);
  return (
    <main className="result page-pad">
      <section className="result-panel">
        <div className="result-stamp" aria-hidden="true">
          <Stamp size={54} />
          <span>CASE CLOSED</span>
        </div>
        <p className="eyebrow">FINAL REPORT</p>
        <h1>{grade}</h1>
        <div className="score-ring" style={{ "--score": `${Math.min(100, percent)}%` }}>
          <strong>{game.finalScore}</strong>
          <span>/ {MAX_SCORE}</span>
        </div>
        <p>{game.teamName}의 기록입니다. 발견한 모순 {game.insights.filter((id) => /^M[1-6]$/.test(id)).length}개, 힌트 감점 {game.hintPenalty}점.</p>
        <button type="button" className="primary-action" onClick={resetGame}>
          <RefreshCcw size={20} /> 새 팀으로 다시 시작
        </button>
      </section>
    </main>
  );
}

function EvidenceCard({ card, compact = false, tilt = 0 }) {
  return (
    <article className={`evidence-card ${compact ? "compact" : ""}`} style={{ "--tilt": `${[-0.8, 0.6, -0.4, 0.9][tilt] || 0}deg` }}>
      <div className="evidence-card__head">
        <div>
          <span className="card-stamp">{card.id}</span>
          {card.place && <small>{card.place}</small>}
        </div>
        <div className="tag-row">
          {card.tags.map((tag) => (
            <span key={tag} style={{ "--tag": TAG_COLORS[tag] || "#2F5D50" }}>{tag}</span>
          ))}
        </div>
      </div>
      <h3>{card.title}</h3>
      {card.caseOverview ? (
        <CaseOverviewEvidence overview={card.caseOverview} />
      ) : card.lockEvidence ? (
        <LockEvidence inspection={card.lockEvidence} />
      ) : card.floorEvidence ? (
        <FloorEvidence floor={card.floorEvidence} />
      ) : card.schedule ? (
        <ScheduleEvidence items={card.schedule} note={card.scheduleNote} />
      ) : card.cctvLog ? (
        <CctvEvidence events={card.cctvLog} gap={card.cctvGap} />
      ) : card.visualEvidence ? (
        <EvidenceVisual visual={card.visualEvidence} body={card.body} />
      ) : (
        <p>{card.body}</p>
      )}
    </article>
  );
}

function EvidenceVisual({ visual, body }) {
  return (
    <div className={`evidence-visual ${visual.layout} ${visual.priority ? "priority" : ""}`} aria-label={`${visual.label} 시각화`}>
      <div className="evidence-visual__summary">
        <span>{visual.label}</span>
        <strong>{visual.summary}</strong>
      </div>
      <EvidenceVisualArtifact visual={visual} />
      {visual.points?.length > 0 && (
        <div className="evidence-visual__points">
          {visual.points.map((point) => (
            <div key={`${point.label}-${point.title}`} className={`visual-point ${point.tone || ""}`}>
              <span>{point.label}</span>
              <strong>{point.title}</strong>
              <small>{point.detail}</small>
            </div>
          ))}
        </div>
      )}
      <p className="evidence-visual__body">{body}</p>
    </div>
  );
}

function EvidenceVisualArtifact({ visual }) {
  if (visual.layout === "route") {
    return (
      <div className="visual-artifact route" aria-hidden="true">
        <div className="visual-route-line" />
        <div className="visual-route-nodes">
          {visual.nodes.map((node, index) => (
            <span key={`${node}-${index}`} className={index === visual.nodes.length - 1 ? "end" : ""}>
              {node}
            </span>
          ))}
        </div>
        <div className="visual-route-markers">
          {visual.markers.map((marker) => (
            <div key={marker.label}>
              <span>{marker.label}</span>
              <strong>{marker.title}</strong>
              <small>{marker.detail}</small>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.layout === "timeline" || visual.layout === "decision") {
    return (
      <div className={`visual-artifact ${visual.layout}`} aria-hidden="true">
        <div className="visual-signal-bar">
          <span>{visual.layout === "decision" ? "DECISION LOG" : "TIME LOG"}</span>
          <i />
        </div>
        <div className="visual-timeline">
          {visual.events.map((event) => (
            <div key={`${event.time}-${event.title}`} className="visual-event">
              <time>{event.time}</time>
              <strong>{event.title}</strong>
              <small>{event.detail}</small>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.layout === "document") {
    return (
      <div className="visual-artifact document" aria-hidden="true">
        <div className="visual-paper-tab">{visual.label}</div>
        <div className="visual-document-rows">
          {visual.rows.map((row) => (
            <div key={`${row.label}-${row.value}`} className={`visual-doc-row ${row.tone || ""}`}>
              <span>{row.label}</span>
              <strong>{row.value}</strong>
              <small>{row.detail}</small>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.layout === "comparison") {
    return (
      <div className="visual-artifact comparison" aria-hidden="true">
        {visual.panels.map((panel) => (
          <div key={`${panel.label}-${panel.title}`} className="visual-panel">
            <span>{panel.label}</span>
            <strong>{panel.title}</strong>
            <small>{panel.detail}</small>
          </div>
        ))}
      </div>
    );
  }

  if (visual.layout === "contradiction") {
    return (
      <div className="visual-artifact contradiction" aria-hidden="true">
        {visual.pairs.map((pair, index) => (
          <div key={`${pair.claim}-${index}`} className="visual-pair">
            <div>
              <span>주장</span>
              <strong>{pair.claim}</strong>
            </div>
            <ChevronRight size={18} />
            <div>
              <span>확인</span>
              <strong>{pair.fact}</strong>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="visual-artifact object" aria-hidden="true">
      {visual.items.map((item) => (
        <div key={`${item.label}-${item.value}`} className="visual-object-chip">
          <span>{item.label}</span>
          <strong>{item.value}</strong>
          <small>{item.detail}</small>
        </div>
      ))}
    </div>
  );
}

function CaseOverviewEvidence({ overview }) {
  return (
    <div className="case-overview" aria-label="사건 개요 핵심 요약">
      <div className="case-overview__hero">
        <div className="case-trophy-mark" aria-hidden="true">
          <Sparkles size={18} />
        </div>
        <div>
          <strong>{overview.headline}</strong>
          <span>{overview.summary}</span>
        </div>
      </div>
      <div className="case-metric-grid">
        {overview.metrics.map((metric) => (
          <div key={metric.label} className="case-metric">
            <strong>{metric.value}</strong>
            <span>{metric.label}</span>
            <small>{metric.detail}</small>
          </div>
        ))}
      </div>
      <div className="case-flow">
        {overview.flow.map((item) => (
          <div key={item.label} className="case-flow-step">
            <span>{item.label}</span>
            <strong>{item.title}</strong>
            <small>{item.detail}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function FloorEvidence({ floor }) {
  return (
    <div className="floor-evidence" aria-label="로비 바닥 동선 조사">
      <div className="floor-scene">
        <div className="lobby-floor-map" aria-hidden="true">
          <div className="floor-zone kitchen">주방문</div>
          <div className="floor-zone backdoor">뒷문</div>
          <div className="floor-display-case">진열장</div>
          <div className="floor-distance">{floor.distance}</div>
          <div className="footprint-trail">
            {Array.from({ length: 7 }, (_, index) => (
              <i key={index} />
            ))}
          </div>
          <div className="glove-marker">왼쪽 장갑</div>
        </div>
        <div className="floor-summary">
          <span>로비 동선</span>
          <strong>{floor.summary}</strong>
          <small>{floor.route.from}에서 {floor.route.to}까지: {floor.route.note}</small>
        </div>
      </div>
      <div className="floor-finding-grid">
        {floor.findings.map((finding) => (
          <div key={finding.label} className={`floor-finding ${finding.tone || ""}`}>
            <span>{finding.label}</span>
            <strong>{finding.title}</strong>
            <small>{finding.detail}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

function LockEvidence({ inspection }) {
  return (
    <div className="lock-evidence" aria-label="진열장과 열쇠 감식 요약">
      <div className="lock-scene">
        <div className="display-case-diagram" aria-hidden="true">
          <div className="display-case-glass">
            <span>NO BREAK</span>
            <i />
          </div>
          <div className="display-case-lock">
            <LockKeyhole size={18} />
          </div>
          <div className="oil-trace">
            <Fingerprint size={15} />
            <span>기름기</span>
          </div>
        </div>
        <div className="lock-summary">
          <span>현장 감식</span>
          <strong>{inspection.summary}</strong>
          <small>{inspection.takeaway}</small>
        </div>
      </div>
      <div className="lock-finding-grid">
        {inspection.findings.map((finding) => (
          <div key={finding.label} className={`lock-finding ${finding.tone || ""}`}>
            <span>{finding.label}</span>
            <strong>{finding.title}</strong>
            <small>{finding.detail}</small>
          </div>
        ))}
      </div>
      <div className="key-compare">
        <div className="key-compare__head">
          <KeyRound size={15} />
          <strong>열쇠 2개 대조</strong>
        </div>
        <div className="key-compare-grid">
          {inspection.keys.map((key) => (
            <div key={key.source} className={`key-card ${key.tone || ""}`}>
              <span>{key.access}</span>
              <strong>{key.source}</strong>
              <small>{key.marker}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScheduleEvidence({ items, note }) {
  return (
    <div className="schedule-evidence" aria-label="오늘의 일정 타임라인">
      {items.map((item) => (
        <div key={`${item.time}-${item.title}`} className={`schedule-slot ${item.emphasis ? "emphasis" : ""}`}>
          <time className="schedule-time" dateTime={item.time}>{item.time}</time>
          <div className="schedule-detail">
            <strong>{item.title}</strong>
            <span>{item.detail}</span>
            {item.owner && <small>{item.owner}</small>}
          </div>
        </div>
      ))}
      {note && (
        <div className="schedule-note">
          <Clock3 size={14} />
          <span>{note}</span>
        </div>
      )}
    </div>
  );
}

function CctvEvidence({ events, gap }) {
  return (
    <div className="cctv-evidence" aria-label="로비 CCTV 시간 기록">
      <div className="cctv-signal">
        <span><i /> REC</span>
        <strong>{gap}</strong>
        <em>NO SIGNAL</em>
      </div>
      <div className="cctv-log-grid">
        {events.map((event) => (
          <div key={`${event.time}-${event.title}`} className={`cctv-frame ${event.tone || ""}`}>
            <div className="cctv-frame__meta">
              <time>{event.time}</time>
              <span>{event.status}</span>
            </div>
            <strong>{event.title}</strong>
            <p>{event.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SuspectAlibi({ suspect, compact = false }) {
  return (
    <div className={`suspect-alibi ${compact ? "compact" : ""}`}>
      <span>시간 알리바이</span>
      <strong>{suspect.alibi.time} · {suspect.alibi.place}</strong>
      <p>{suspect.alibi.claim}</p>
      <small>{suspect.alibi.weakPoint}</small>
    </div>
  );
}

function RelationshipWeb({ suspect, compact = false }) {
  return (
    <div className={`relationship-web ${compact ? "compact" : ""}`} aria-label={`${suspect.name} 갈등 관계`}>
      <span>갈등 관계</span>
      <div>
        {suspect.conflicts.map((conflict) => (
          <article key={`${suspect.id}-${conflict.with}-${conflict.label}`}>
            <strong>{conflict.with}</strong>
            <em>{conflict.label}</em>
            <small>{conflict.detail}</small>
          </article>
        ))}
      </div>
    </div>
  );
}

function SuspectBrief({ suspect }) {
  return (
    <article className="suspect-brief" style={{ "--suspect": suspect.accent }}>
      <div className="suspect-brief__file">
        <Avatar suspect={suspect} />
        <div className="suspect-brief__identity">
          <span className="statement-id">ST-{suspect.id.toUpperCase()}</span>
          <strong>{suspect.name}</strong>
          <span>{suspect.age}세 · {suspect.role}</span>
        </div>
        <div className="suspect-brief__meta">
          <span>{suspect.function}</span>
          <span>용의자 {suspect.order}</span>
        </div>
      </div>
      <div className="suspect-brief__statement">
        <span>1차 진술 기록</span>
        <p>{suspect.statement}</p>
      </div>
      <SuspectAlibi suspect={suspect} compact />
      <RelationshipWeb suspect={suspect} compact />
      <div className="suspect-brief__chips" aria-label="진술 스캔 포인트">
        <span>역할</span>
        <strong>{suspect.intro}</strong>
      </div>
    </article>
  );
}

function Avatar({ suspect, large = false }) {
  return (
    <span className={`avatar ${large ? "large" : ""}`} style={{ "--avatar": suspect.accent }}>
      {suspect.avatar}
    </span>
  );
}

function InsightCard({ rule }) {
  return (
    <article className={`insight-card ${rule.kind}`}>
      <div>
        <BadgeCheck size={18} />
        <strong>{rule.title}</strong>
      </div>
      {rule.required?.length > 0 && (
        <div className="link-evidence" aria-label="연결된 증거">
          {rule.required.map((id) => (
            <span key={id}>{id}</span>
          ))}
        </div>
      )}
      <p>{rule.body}</p>
      {rule.stamp && <span className="stamp-label">{rule.stamp}</span>}
    </article>
  );
}

function ElimSelect({ label, value, onChange, options }) {
  return (
    <label className="elim-row">
      <span>{label}</span>
      <select className="select-input" aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">소거 이유 선택</option>
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>{optionLabel}</option>
        ))}
      </select>
    </label>
  );
}

function ConsensusModal({ game, payload, onCancel, onConfirm }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="consensus-title">
      <section className="modal-sheet">
        <button type="button" className="icon-close" onClick={onCancel} aria-label="닫기"><X size={20} /></button>
        <p className="eyebrow">의논 → 합의</p>
        <h2 id="consensus-title">{payload.title}</h2>
        <p>{payload.body}</p>
        {game.rolesEnabled && <blockquote>{ROLE_PROMPTS[game.roleCursor]}</blockquote>}
        <div className="modal-actions">
          <button type="button" className="secondary-action" onClick={onCancel}>더 의논하기</button>
          <button type="button" className="primary-action slim" onClick={onConfirm}><Check size={18} /> 팀 전원 동의</button>
        </div>
      </section>
    </div>
  );
}

function MotiveModal({ onChoose, onClose }) {
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="motive-title">
      <section className="modal-sheet motive">
        <button type="button" className="icon-close" onClick={onClose} aria-label="닫기"><X size={20} /></button>
        <p className="eyebrow">동기 재구성</p>
        <h2 id="motive-title">이건 도둑질일까요, 다른 무엇일까요?</h2>
        <p>트로피는 사라지기 전에 이미 부러져 있었습니다. E08의 18:30 메모까지 연결해 진짜 이유를 고르세요.</p>
        <div className="option-grid motives">
          {[
            ["money", "돈"],
            ["grudge", "원한"],
            ["protect", "트로피 보호"],
            ["cover", "실수 은폐"],
          ].map(([value, label]) => (
            <button key={value} type="button" className="choice" onClick={() => onChoose(value)}>
              {label}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

function Toast({ toast, onClose }) {
  return (
    <div className={`toast ${toast.type}`} role="status">
      <span>{toast.text}</span>
      <button type="button" onClick={onClose} aria-label="알림 닫기"><X size={16} /></button>
    </div>
  );
}

function DossierDeskVisual() {
  return (
    <figure className="dossier-desk dossier-art-frame">
      <img
        className="dossier-art"
        src="/assets/golden-pinecone-case-art.png"
        alt="황금 솔방울 트로피와 수련원 단서가 정리된 수사 보드"
        decoding="async"
      />
      <figcaption className="dossier-art-caption" aria-hidden="true">
        <span>CASE 30-PS</span>
        <strong>프리미엄 수사 파일</strong>
      </figcaption>
    </figure>
  );
}

function TrophyIllustration() {
  return (
    <div className="trophy-art" aria-hidden="true">
      <svg viewBox="0 0 260 260">
        <defs>
          <linearGradient id="gold" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#F1D779" />
            <stop offset="0.55" stopColor="#C9A227" />
            <stop offset="1" stopColor="#8D6F16" />
          </linearGradient>
        </defs>
        <path d="M130 24 C176 42 204 80 194 122 C187 154 160 174 130 178 C100 174 73 154 66 122 C56 80 84 42 130 24Z" fill="url(#gold)" />
        <path d="M130 42 C111 69 101 94 104 121 C107 145 118 159 130 166 C142 159 153 145 156 121 C159 94 149 69 130 42Z" fill="#E3B505" opacity=".82" />
        <path d="M88 72 C67 79 54 95 55 116 C56 135 70 147 90 148" fill="none" stroke="#8D6F16" strokeWidth="12" strokeLinecap="round" />
        <path d="M172 72 C193 79 206 95 205 116 C204 135 190 147 170 148" fill="none" stroke="#8D6F16" strokeWidth="12" strokeLinecap="round" />
        <rect x="116" y="172" width="28" height="36" rx="8" fill="#8D6F16" />
        <path d="M86 210 H174 L188 238 H72 Z" fill="#2F5D50" />
        <path d="M104 224 H156" stroke="#E8DCC4" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

function CampMapMini() {
  return (
    <svg viewBox="0 0 420 340" className="camp-mini" aria-hidden="true">
      <rect x="18" y="18" width="384" height="304" rx="28" fill="#D9C9A8" />
      <path d="M68 218 C124 164 178 206 226 136 C270 72 336 94 356 54" fill="none" stroke="#8AA897" strokeWidth="18" strokeLinecap="round" opacity=".6" />
      <rect x="84" y="88" width="150" height="92" rx="10" fill="#F5EFE1" stroke="#2F5D50" strokeWidth="5" />
      <rect x="262" y="150" width="82" height="76" rx="10" fill="#F5EFE1" stroke="#2F5D50" strokeWidth="5" />
      <circle cx="165" cy="132" r="24" fill="#C9A227" />
      <path d="M92 236 L150 210 L210 244 L276 208 L344 252" fill="none" stroke="#C0392B" strokeWidth="5" strokeDasharray="10 10" />
      <circle cx="92" cy="236" r="12" fill="#C0392B" />
      <circle cx="344" cy="252" r="12" fill="#C0392B" />
    </svg>
  );
}

function BoxReveal() {
  return (
    <div className="box-reveal" aria-hidden="true">
      <div className="paper-box">
        <span>색종이</span>
        <TrophyIllustration />
      </div>
    </div>
  );
}

function GlobalStyles() {
  return (
    <style>{`
      :root {
        --paper: #E8DCC4;
        --paper-deep: #D9C9A8;
        --ink: #2B2520;
        --green: #2F5D50;
        --green-deep: #1F3D34;
        --sage: #8AA897;
        --gold: #C9A227;
        --gold-bright: #E3B505;
        --cork: #C68E4E;
        --red: #C0392B;
        --card: #F5EFE1;
        --shadow: 0 22px 60px rgba(43, 37, 32, .16);
      }

      * { box-sizing: border-box; }
      body {
        margin: 0;
        color: var(--ink);
        font-family: Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", system-ui, sans-serif;
        background:
          radial-gradient(circle at 20% 12%, rgba(201, 162, 39, .13), transparent 28%),
          linear-gradient(135deg, #eadfc9 0%, #d8c8a9 55%, #9bb3a5 100%);
      }
      button, input, select { font: inherit; }
      button { cursor: pointer; }
      button:disabled { cursor: not-allowed; opacity: .48; }

      .app-shell { min-height: 100svh; }
      .page-pad { padding: 96px clamp(18px, 4vw, 48px) 36px; }
      .eyebrow {
        margin: 0 0 8px;
        color: var(--green-deep);
        font: 800 12px/1.2 "D2Coding", "Courier New", monospace;
        text-transform: uppercase;
      }
      h1, h2, h3, p { margin-top: 0; }

      .topbar {
        position: fixed;
        z-index: 30;
        top: 0;
        left: 0;
        right: 0;
        min-height: 72px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px clamp(16px, 4vw, 40px);
        background: rgba(245, 239, 225, .9);
        border-bottom: 1px solid rgba(47, 93, 80, .22);
        backdrop-filter: blur(12px);
      }
      .topbar__brand,
      .topbar__stats,
      .primary-action,
      .secondary-action,
      .ghost-button,
      .tab,
      .line-button {
        display: inline-flex;
        align-items: center;
        gap: 8px;
      }
      .topbar__brand svg { color: var(--gold); }
      .topbar__brand strong { display: block; font-size: 18px; }
      .topbar__brand span, .topbar__stats span { font-size: 13px; color: rgba(43,37,32,.72); }
      .topbar__stats { flex-wrap: wrap; justify-content: flex-end; }

      .primary-action, .secondary-action, .ghost-button {
        min-height: 44px;
        border: 0;
        border-radius: 8px;
        padding: 11px 16px;
        font-weight: 800;
      }
      .primary-action {
        color: #fff;
        background: var(--green);
        box-shadow: 0 12px 24px rgba(31, 61, 52, .22);
      }
      .primary-action.slim, .secondary-action.slim { min-height: 40px; padding: 9px 13px; }
      .secondary-action {
        color: var(--green-deep);
        background: rgba(47, 93, 80, .12);
      }
      .ghost-button {
        color: var(--green-deep);
        background: transparent;
      }
      .full { width: 100%; justify-content: center; }
      .back { margin-bottom: 18px; }
      .flip { transform: rotate(180deg); }

      .setup-screen {
        min-height: 100svh;
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) minmax(320px, .9fr);
        align-items: stretch;
        overflow: hidden;
      }
      .setup-visual {
        display: grid;
        place-items: center;
        min-height: 100svh;
        padding: 42px;
        background: linear-gradient(140deg, #1F3D34, #2F5D50 62%, #8AA897);
      }
      .camp-mini {
        width: min(74vw, 620px);
        filter: drop-shadow(0 26px 46px rgba(0,0,0,.24));
        animation: floatIn .7s ease both;
      }
      .setup-panel {
        display: flex;
        flex-direction: column;
        justify-content: center;
        padding: clamp(28px, 6vw, 78px);
        background: rgba(245,239,225,.92);
      }
      .setup-panel h1 {
        font-size: clamp(44px, 6vw, 82px);
        line-height: .96;
        margin-bottom: 18px;
      }
      .setup-lede { font-size: 18px; line-height: 1.7; color: rgba(43,37,32,.76); }
      .field-label {
        display: grid;
        gap: 8px;
        margin-top: 18px;
        font-weight: 800;
      }
      .field-label.compact { margin: 0; }
      .text-input, .select-input {
        min-height: 46px;
        border: 1px solid rgba(47, 93, 80, .28);
        border-radius: 8px;
        padding: 10px 12px;
        color: var(--ink);
        background: #fffaf0;
      }
      .select-input.full { width: 100%; margin-bottom: 10px; }
      .setup-grid {
        display: grid;
        grid-template-columns: 1fr 132px;
        gap: 14px;
        align-items: end;
        margin: 18px 0;
      }
      .switch-row {
        min-height: 54px;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 12px;
        border: 1px dashed rgba(47, 93, 80, .35);
        border-radius: 8px;
        font-weight: 800;
      }
      .role-strip {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 8px;
        margin-bottom: 20px;
      }
      .role-strip span {
        min-height: 42px;
        display: grid;
        place-items: center;
        border-radius: 8px;
        color: var(--green-deep);
        background: rgba(138,168,151,.24);
        font-weight: 800;
        font-size: 13px;
        text-align: center;
      }

      .briefing-hero {
        display: grid;
        grid-template-columns: minmax(0, 1.2fr) 260px;
        align-items: center;
        gap: 28px;
        margin-bottom: 30px;
        padding: clamp(24px, 4vw, 46px);
        border-radius: 8px;
        color: #f8f1de;
        background: linear-gradient(120deg, #1F3D34, #2F5D50);
        overflow: hidden;
      }
      .briefing-hero h1 { font-size: clamp(34px, 5vw, 68px); line-height: 1.04; margin-bottom: 14px; }
      .briefing-hero p { max-width: 760px; font-size: 18px; line-height: 1.7; }
      .briefing-hero .eyebrow { color: #E8DCC4; }
      .briefing-layout {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 24px;
      }
      .briefing-list h2,
      .section-heading h2 {
        font-size: clamp(25px, 3vw, 38px);
        margin-bottom: 12px;
      }
      .briefing-footer { display: flex; justify-content: flex-end; margin-top: 26px; }

      .hub {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 240px;
        gap: 20px;
      }
      .tabbar {
        grid-column: 1 / -1;
        display: flex;
        gap: 8px;
        overflow-x: auto;
        padding-bottom: 4px;
      }
      .tab {
        flex: 0 0 auto;
        min-height: 46px;
        border: 1px solid rgba(47, 93, 80, .22);
        border-radius: 8px;
        padding: 10px 14px;
        color: var(--green-deep);
        background: rgba(245,239,225,.72);
        font-weight: 800;
      }
      .tab.active {
        color: #fff;
        background: var(--green);
      }
      .hub-rail {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .rail-panel {
        display: grid;
        gap: 6px;
        padding: 16px;
        border-radius: 8px;
        background: rgba(245,239,225,.82);
        box-shadow: var(--shadow);
      }
      .rail-panel.gold { border: 2px solid rgba(201,162,39,.5); }
      .rail-label { font: 800 12px/1.1 "D2Coding", "Courier New", monospace; color: var(--green); }
      .rail-panel small { color: rgba(43,37,32,.66); line-height: 1.5; }

      .section-heading {
        display: flex;
        align-items: end;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 16px;
      }
      .panel-section, .map-stage, .suspect-stage, .board-stage {
        min-width: 0;
      }
      .map-board {
        position: relative;
        min-height: 620px;
        border: 8px solid rgba(47,93,80,.18);
        border-radius: 8px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.06) 1px, transparent 1px) 0 0 / 42px 42px,
          linear-gradient(rgba(47,93,80,.06) 1px, transparent 1px) 0 0 / 42px 42px,
          #f2e7d2;
        box-shadow: var(--shadow);
        overflow: hidden;
      }
      .map-paths {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
      }
      .map-paths path {
        fill: none;
        stroke: rgba(192,57,43,.55);
        stroke-width: 1.3;
        stroke-dasharray: 4 4;
      }
      .map-building {
        position: absolute;
        z-index: 1;
        display: grid;
        place-items: center;
        text-align: center;
        color: var(--green-deep);
        font-weight: 900;
        border: 3px solid rgba(47,93,80,.55);
        border-radius: 8px;
        background: rgba(245,239,225,.78);
        pointer-events: none;
      }
      .map-building strong {
        display: block;
        line-height: 1.1;
      }
      .map-building span {
        display: block;
        margin-top: 0;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.15;
      }
      .map-building.main { left: 38%; top: 36%; width: 22%; height: 16%; }
      .map-building.annex {
        left: 58%;
        top: 53.7%;
        width: 21%;
        height: 15%;
        align-content: start;
        justify-items: start;
        padding: 12px 13px;
        text-align: left;
      }
      .map-node {
        position: absolute;
        z-index: 2;
        width: 152px;
        min-height: 84px;
        transform: translate(-50%, -50%);
        display: grid;
        justify-items: center;
        gap: 3px;
        border: 2px solid rgba(47,93,80,.28);
        border-radius: 8px;
        padding: 10px;
        color: var(--green-deep);
        background: #fffaf0;
        box-shadow: 0 10px 18px rgba(43,37,32,.14);
        transition: transform .18s ease, border-color .18s ease;
      }
      .map-node:hover { transform: translate(-50%, -50%); border-color: var(--green); }
      .map-node.visited { background: #e8f0e8; border-color: var(--sage); }
      .map-node.locked { filter: grayscale(.7); }
      .map-node span { font-weight: 900; text-align: center; }
      .map-node small { color: rgba(43,37,32,.62); text-align: center; }
      .map-notes {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        gap: 8px;
        margin-top: 12px;
      }
      .map-notes span {
        padding: 10px;
        border-radius: 8px;
        background: rgba(245,239,225,.7);
        font-size: 13px;
        line-height: 1.45;
      }
      .map-notes .done { color: var(--green-deep); font-weight: 800; }

      .filter-row {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 16px;
      }
      .chip {
        min-height: 38px;
        border: 0;
        border-radius: 999px;
        padding: 8px 12px;
        color: var(--green-deep);
        background: rgba(245,239,225,.74);
        font-weight: 800;
      }
      .chip.active {
        color: #fff;
        background: var(--chip, var(--green));
      }
      .evidence-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
        gap: 16px;
      }
      .evidence-card {
        position: relative;
        min-height: 230px;
        padding: 18px;
        border-radius: 8px;
        background: var(--card);
        box-shadow: 0 16px 34px rgba(43,37,32,.13);
        transform: rotate(var(--tilt));
        animation: cardIn .28s ease both;
      }
      .evidence-card.compact { min-height: 0; margin-bottom: 12px; transform: none; }
      .card-stamp {
        position: absolute;
        top: 12px;
        right: 12px;
        color: var(--red);
        border: 2px solid currentColor;
        border-radius: 8px;
        padding: 4px 7px;
        font: 900 15px/1 "D2Coding", "Courier New", monospace;
        transform: rotate(5deg);
      }
      .tag-row { display: flex; flex-wrap: wrap; gap: 6px; padding-right: 62px; }
      .tag-row span {
        color: #fff;
        border-radius: 999px;
        padding: 4px 8px;
        font-size: 12px;
        font-weight: 800;
      }
      .evidence-card h3 { margin: 14px 0 4px; font-size: 20px; }
      .evidence-card small { color: rgba(43,37,32,.6); font-weight: 800; }
      .evidence-card p { margin: 10px 0 0; line-height: 1.65; }

      .recent-clue-trace {
        display: grid;
        gap: 12px;
        margin-bottom: 16px;
        padding: 14px;
        border: 1px solid rgba(47,93,80,.18);
        border-left: 5px solid var(--green);
        border-radius: 8px;
        background:
          linear-gradient(135deg, rgba(47,93,80,.1), rgba(255,250,240,.82)),
          rgba(245,239,225,.78);
      }

      .recent-clue-trace__head {
        display: grid;
        gap: 6px;
      }

      .recent-clue-trace__head span,
      .trace-card__meta span,
      .trace-mini-note span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .recent-clue-trace__head strong {
        color: #171512;
        font-size: 17px;
        line-height: 1.35;
        word-break: keep-all;
      }

      .recent-clue-trace__line {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
        gap: 10px;
      }

      .trace-card {
        display: grid;
        gap: 10px;
        min-width: 0;
        padding: 12px;
        border: 1px solid rgba(43,37,32,.12);
        border-radius: 7px;
        background: rgba(255,250,240,.78);
      }

      .trace-card.timeline {
        border-color: rgba(58,110,165,.22);
      }

      .trace-card.route {
        border-color: rgba(62,124,89,.22);
      }

      .trace-card__meta {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 5px 8px;
        align-items: start;
      }

      .trace-card__meta strong {
        color: #171512;
        font-size: 15px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .trace-card__meta small {
        grid-column: 2;
        color: rgba(43,37,32,.56);
        font-weight: 900;
      }

      .trace-mini-timeline,
      .trace-mini-route,
      .trace-mini-note {
        display: grid;
        gap: 7px;
        padding: 9px;
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 16px 16px,
          rgba(236,222,195,.56);
      }

      .trace-mini-timeline span,
      .trace-mini-route span,
      .trace-mini-note b {
        display: grid;
        gap: 3px;
        padding: 7px 8px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.78);
        color: #2f2a22;
        font-size: 13px;
        font-weight: 900;
        line-height: 1.3;
        word-break: keep-all;
      }

      .trace-mini-timeline time {
        color: var(--red);
        font: 900 11px/1 "D2Coding", Consolas, monospace;
      }

      .trace-mini-route {
        grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
      }

      .trace-mini-route span:last-child {
        border-color: rgba(201,162,39,.32);
        background: rgba(255,245,214,.84);
      }

      .trace-card p {
        margin: 0;
        color: #3f372d;
        font-size: 14px;
        font-weight: 750;
        line-height: 1.58;
        word-break: keep-all;
      }

      .suspect-stage {
        display: grid;
        grid-template-columns: 210px minmax(0, 1fr);
        gap: 18px;
      }
      .suspect-list {
        display: grid;
        gap: 10px;
        align-content: start;
      }
      .suspect-tile {
        position: relative;
        min-height: 108px;
        display: grid;
        justify-items: start;
        gap: 4px;
        border: 2px solid transparent;
        border-radius: 8px;
        padding: 12px;
        background: rgba(245,239,225,.82);
      }
      .suspect-tile.active { border-color: var(--green); }
      .suspect-tile.cleared { filter: grayscale(.75); }
      .suspect-tile span { font-weight: 900; }
      .suspect-tile small { color: rgba(43,37,32,.62); }
      .suspect-tile b,
      .stamp-label {
        position: absolute;
        right: 10px;
        bottom: 10px;
        color: var(--red);
        border: 2px solid currentColor;
        border-radius: 8px;
        padding: 3px 8px;
        font: 900 13px/1 "D2Coding", "Courier New", monospace;
        transform: rotate(-8deg);
      }
      .interrogation {
        min-width: 0;
        padding: 20px;
        border-radius: 8px;
        background: rgba(245,239,225,.86);
        box-shadow: var(--shadow);
      }
      .suspect-profile {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 14px;
      }
      .suspect-profile h2 { margin: 0 0 4px; font-size: 34px; }
      .suspicion-meter {
        grid-column: 1 / -1;
        height: 10px;
        border-radius: 999px;
        background: rgba(43,37,32,.12);
        overflow: hidden;
      }
      .suspicion-meter span { display: block; height: 100%; }
      .profile-copy { margin: 14px 0; color: rgba(43,37,32,.72); line-height: 1.6; }
      blockquote {
        margin: 0 0 16px;
        padding: 14px 16px;
        border-left: 5px solid var(--gold);
        background: rgba(255,250,240,.68);
        line-height: 1.65;
        font-weight: 700;
      }
      .interrogation-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
      }
      .question-box {
        padding: 14px;
        border: 1px dashed rgba(47,93,80,.34);
        border-radius: 8px;
      }
      .question-box h3 { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
      .line-button {
        width: 100%;
        justify-content: flex-start;
        min-height: 44px;
        margin-top: 8px;
        border: 0;
        border-radius: 8px;
        padding: 10px 12px;
        color: var(--green-deep);
        background: rgba(47,93,80,.1);
        font-weight: 800;
        text-align: left;
      }
      .log-list { display: grid; gap: 8px; margin-top: 14px; }
      .log-entry {
        display: grid;
        gap: 4px;
        padding: 12px;
        border-radius: 8px;
        background: rgba(255,250,240,.78);
      }
      .log-entry span { line-height: 1.55; }

      .avatar {
        width: 42px;
        aspect-ratio: 1;
        display: inline-grid;
        place-items: center;
        border-radius: 50%;
        color: #fff;
        background: var(--avatar);
        font-weight: 900;
        box-shadow: inset 0 -6px 0 rgba(0,0,0,.12);
      }
      .avatar.large { width: 76px; font-size: 28px; }

      .board-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
        gap: 18px;
      }
      .corkboard {
        position: relative;
        min-height: 650px;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(124px, 1fr));
        align-content: start;
        gap: 14px;
        padding: 22px;
        border: 10px solid #9B6333;
        border-radius: 8px;
        background:
          radial-gradient(circle at 16px 18px, rgba(255,255,255,.2) 1px, transparent 2px) 0 0 / 32px 32px,
          var(--cork);
        box-shadow: var(--shadow);
        overflow: hidden;
      }
      .thread-layer {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
      }
      .thread-layer path {
        fill: none;
        stroke: var(--red);
        stroke-width: .8;
        stroke-linecap: round;
        stroke-dasharray: 100;
        animation: drawThread .45s ease both;
      }
      .mini-card {
        position: relative;
        z-index: 1;
        min-height: 104px;
        border: 0;
        border-radius: 8px;
        padding: 20px 10px 10px;
        background: #fffaf0;
        box-shadow: 0 10px 18px rgba(43,37,32,.18);
        transform: rotate(var(--rotate));
        text-align: left;
      }
      .mini-card.selected {
        outline: 4px solid var(--gold);
        transform: rotate(var(--rotate)) translateY(-4px);
      }
      .mini-card strong { display: block; color: var(--red); font-family: "D2Coding", "Courier New", monospace; }
      .mini-card small { display: block; margin-top: 4px; line-height: 1.35; color: rgba(43,37,32,.78); }
      .pin-dot {
        position: absolute;
        top: 8px;
        left: 50%;
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: var(--pin);
        box-shadow: 0 2px 0 rgba(0,0,0,.18);
      }
      .insight-stack {
        display: grid;
        align-content: start;
        gap: 12px;
      }
      .insight-stack h3 { display: flex; gap: 8px; align-items: center; }
      .empty-copy { line-height: 1.6; color: rgba(43,37,32,.64); }
      .board-feedback {
        display: grid;
        gap: 12px;
        padding: 15px;
        border-left: 5px solid var(--gold);
        border-radius: 8px;
        color: var(--ink);
        background: rgba(255,250,240,.94);
        box-shadow: 0 14px 26px rgba(43,37,32,.14);
      }
      .board-feedback__head {
        display: flex;
        gap: 10px;
        align-items: flex-start;
      }
      .board-feedback__head svg {
        flex: 0 0 auto;
        color: var(--red);
      }
      .board-feedback__head span,
      .board-feedback__row > span {
        display: block;
        color: var(--muted);
        font: 900 11px/1.25 "D2Coding", Consolas, monospace;
        letter-spacing: 0;
      }
      .board-feedback__head strong {
        display: block;
        margin-top: 4px;
        color: var(--ink);
        font-size: 17px;
        line-height: 1.25;
        word-break: keep-all;
      }
      .board-feedback p,
      .board-feedback small {
        margin: 0;
        color: #443a31;
        line-height: 1.6;
        word-break: keep-all;
      }
      .board-feedback__row {
        display: grid;
        gap: 7px;
      }
      .board-feedback__row div {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        min-width: 0;
      }
      .board-feedback__row em {
        display: inline-flex;
        align-items: center;
        min-height: 26px;
        padding: 5px 8px;
        border-radius: 999px;
        color: var(--green-deep);
        background: rgba(31,93,74,.1);
        font-size: 12px;
        font-style: normal;
        font-weight: 900;
        line-height: 1.2;
        word-break: keep-all;
      }
      .board-feedback__row.focus em {
        color: #fffaf0;
        background: var(--green-deep);
      }
      .insight-card {
        position: relative;
        padding: 15px;
        border-radius: 8px;
        background: rgba(245,239,225,.9);
        box-shadow: 0 12px 24px rgba(43,37,32,.12);
        animation: cardIn .22s ease both;
      }
      .insight-card > div { display: flex; gap: 8px; align-items: center; padding-right: 74px; }
      .insight-card p { margin: 10px 0 0; line-height: 1.55; }
      .insight-card.contradiction { border-left: 5px solid var(--red); }
      .insight-card.core { border-left: 5px solid var(--gold); }

      .hint-list {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
        gap: 16px;
      }
      .hint-card {
        display: grid;
        gap: 12px;
        padding: 18px;
        border-radius: 8px;
        background: rgba(245,239,225,.82);
        box-shadow: var(--shadow);
      }
      .hint-card > div {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .hint-card span { font-weight: 900; }
      .hint-card strong { color: var(--red); }
      .hint-card p { line-height: 1.6; margin-bottom: 0; }

      .verdict-header, .result-panel, .reveal-card {
        max-width: 920px;
        margin: 0 auto 22px;
      }
      .verdict-header h1, .reveal-card h1, .result-panel h1 {
        font-size: clamp(34px, 5vw, 66px);
        line-height: 1.05;
      }
      .verdict-header p, .reveal-card p, .result-panel p {
        font-size: 18px;
        line-height: 1.7;
        color: rgba(43,37,32,.76);
      }
      .verdict-grid {
        max-width: 1180px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }
      .verdict-block {
        padding: 18px;
        border-radius: 8px;
        background: rgba(245,239,225,.86);
        box-shadow: var(--shadow);
      }
      .verdict-block.wide { grid-column: 1 / -1; }
      .option-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 10px;
      }
      .choice, .pick {
        min-height: 58px;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        border: 2px solid rgba(47,93,80,.2);
        border-radius: 8px;
        padding: 10px;
        color: var(--green-deep);
        background: #fffaf0;
        font-weight: 900;
      }
      .choice.active, .pick.active {
        border-color: var(--green);
        background: rgba(47,93,80,.13);
      }
      .evidence-pick-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
        gap: 8px;
        max-height: 360px;
        overflow: auto;
        padding-right: 4px;
      }
      .pick {
        justify-content: flex-start;
        text-align: left;
      }
      .pick strong { color: var(--red); font-family: "D2Coding", "Courier New", monospace; }
      .elim-row {
        display: grid;
        grid-template-columns: 100px minmax(0, 1fr);
        align-items: center;
        gap: 10px;
        margin-top: 10px;
        font-weight: 900;
      }
      .verdict-submit {
        max-width: 1180px;
        margin: 22px auto;
        display: flex;
        justify-content: flex-end;
      }

      .reveal {
        min-height: 100svh;
        display: grid;
        place-items: center;
      }
      .reveal-card, .result-panel {
        width: min(920px, 100%);
        padding: clamp(24px, 5vw, 54px);
        border-radius: 8px;
        background: rgba(245,239,225,.9);
        box-shadow: var(--shadow);
      }
      .lesson {
        color: var(--green-deep);
        font-size: 22px;
        border-left-color: var(--red);
      }
      .box-reveal {
        display: grid;
        place-items: center;
        margin: 24px 0;
      }
      .paper-box {
        position: relative;
        width: min(320px, 70vw);
        min-height: 180px;
        display: grid;
        place-items: center;
        border-radius: 8px;
        background: #d8b46f;
        box-shadow: inset 0 -16px 0 rgba(0,0,0,.08), var(--shadow);
        animation: boxOpen .7s ease both;
      }
      .paper-box > span {
        position: absolute;
        top: 12px;
        left: 14px;
        color: var(--green-deep);
        font: 900 18px/1 "D2Coding", "Courier New", monospace;
      }
      .paper-box .trophy-art { width: 170px; }

      .result {
        min-height: 100svh;
        display: grid;
        place-items: center;
        text-align: center;
      }
      .result-panel .trophy-art { margin: 0 auto 12px; }
      .score-ring {
        width: 180px;
        aspect-ratio: 1;
        display: grid;
        place-items: center;
        margin: 20px auto;
        border-radius: 50%;
        background: conic-gradient(var(--gold) var(--score), rgba(47,93,80,.12) 0);
      }
      .score-ring strong { display: block; font-size: 46px; line-height: 1; }
      .score-ring span { font-weight: 900; }

      .trophy-art {
        width: min(240px, 48vw);
        aspect-ratio: 1;
        filter: drop-shadow(0 18px 24px rgba(0,0,0,.22));
      }
      .trophy-art svg { width: 100%; height: 100%; display: block; }

      .modal-backdrop {
        position: fixed;
        z-index: 50;
        inset: 0;
        display: grid;
        place-items: end center;
        padding: 18px;
        background: rgba(31,61,52,.45);
      }
      .modal-sheet {
        position: relative;
        width: min(680px, 100%);
        padding: 24px;
        border-radius: 8px;
        background: #fffaf0;
        box-shadow: 0 30px 80px rgba(0,0,0,.28);
        animation: sheetUp .2s ease both;
      }
      .modal-sheet h2 { font-size: 30px; margin-bottom: 8px; }
      .modal-sheet p { line-height: 1.65; }
      .modal-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 18px;
      }
      .icon-close {
        position: absolute;
        top: 12px;
        right: 12px;
        width: 40px;
        height: 40px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 50%;
        color: var(--green-deep);
        background: rgba(47,93,80,.1);
      }
      .toast {
        position: fixed;
        z-index: 60;
        right: clamp(12px, 3vw, 28px);
        top: 86px;
        max-width: min(520px, calc(100vw - 24px));
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 14px 16px;
        border-radius: 8px;
        color: #fff;
        background: var(--green);
        box-shadow: 0 18px 40px rgba(0,0,0,.2);
      }
      .toast.warn { background: var(--red); }
      .toast.info { background: #3A6EA5; }
      .toast button {
        width: 30px;
        height: 30px;
        display: grid;
        place-items: center;
        border: 0;
        border-radius: 50%;
        color: inherit;
        background: rgba(255,255,255,.18);
      }

      @keyframes cardIn {
        from { opacity: 0; transform: translateY(12px) rotate(var(--tilt)); }
        to { opacity: 1; }
      }
      @keyframes drawThread {
        from { stroke-dashoffset: 100; }
        to { stroke-dashoffset: 0; }
      }
      @keyframes sheetUp {
        from { opacity: 0; transform: translateY(16px); }
        to { opacity: 1; transform: translateY(0); }
      }
      @keyframes floatIn {
        from { opacity: 0; transform: translateY(20px) scale(.96); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes boxOpen {
        from { transform: rotate(-1deg) scale(.94); }
        to { transform: rotate(1deg) scale(1); }
      }

      @media (prefers-reduced-motion: reduce) {
        *, *::before, *::after {
          animation-duration: .001ms !important;
          animation-iteration-count: 1 !important;
          transition-duration: .001ms !important;
          scroll-behavior: auto !important;
        }
      }

      @media (max-width: 1040px) {
        .setup-screen,
        .briefing-hero,
        .briefing-layout,
        .hub,
        .suspect-stage,
        .board-layout,
        .verdict-grid {
          grid-template-columns: 1fr;
        }
        .setup-visual { min-height: 42svh; }
        .hub-rail { order: -1; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .map-board { min-height: 560px; }
      }

      @media (max-width: 680px) {
        .page-pad { padding: 88px 12px 28px; }
        .topbar { align-items: flex-start; flex-direction: column; }
        .topbar__stats { justify-content: flex-start; }
        .setup-panel { padding: 28px 18px; }
        .setup-grid,
        .role-strip,
        .interrogation-grid,
        .hub-rail {
          grid-template-columns: 1fr;
        }
        .setup-panel h1 { font-size: 42px; }
        .map-board { min-height: 720px; }
        .map-node { width: 138px; }
        .map-node:nth-of-type(2n) { transform: translate(-48%, -50%); }
        .briefing-hero { padding: 22px; }
        .briefing-hero .trophy-art { width: 160px; }
        .corkboard { grid-template-columns: repeat(2, minmax(0, 1fr)); padding: 14px; }
        .modal-actions { flex-direction: column; }
        .elim-row { grid-template-columns: 1fr; }
      }

      /* Premium investigation file redesign */
      :root {
        --desk: #111713;
        --desk-2: #1b2420;
        --ink: #171512;
        --muted: #62594d;
        --paper: #f2ead8;
        --paper-deep: #dfd0b5;
        --card: #fffaf0;
        --green: #1f5d4a;
        --green-deep: #103d31;
        --sage: #91a994;
        --gold: #b88a2c;
        --gold-bright: #d7b765;
        --red: #a9342e;
        --blue: #294f68;
        --cork: #b97843;
        --line: rgba(25, 22, 18, .14);
        --shadow: 0 24px 70px rgba(17, 23, 19, .22);
      }

      body {
        min-width: 320px;
        color: var(--ink);
        background:
          linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px) 0 0 / 54px 54px,
          linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px) 0 0 / 54px 54px,
          linear-gradient(135deg, #111713 0%, #17231e 44%, #273831 100%);
      }

      body::before {
        content: "";
        position: fixed;
        inset: 0;
        pointer-events: none;
        background:
          linear-gradient(120deg, rgba(215,183,101,.08), transparent 32%),
          linear-gradient(0deg, rgba(0,0,0,.18), transparent 38%);
      }

      .app-shell {
        position: relative;
        min-height: 100svh;
      }

      .page-pad {
        padding: 112px clamp(18px, 4vw, 56px) 44px;
      }

      h1, h2, h3 {
        letter-spacing: 0;
      }

      .eyebrow {
        margin-bottom: 10px;
        color: var(--gold);
        font: 900 12px/1.2 "D2Coding", "SFMono-Regular", Consolas, monospace;
        letter-spacing: 0;
      }

      button, input, select {
        font: inherit;
      }

      button:focus-visible,
      input:focus-visible,
      select:focus-visible {
        outline: 3px solid var(--gold-bright);
        outline-offset: 3px;
      }

      .primary-action,
      .secondary-action,
      .ghost-button,
      .tab,
      .line-button,
      .choice,
      .pick,
      .chip,
      .map-node,
      .mini-card {
        transition: transform .18s ease, box-shadow .18s ease, border-color .18s ease, background .18s ease, color .18s ease;
      }

      .primary-action {
        min-height: 48px;
        border-radius: 7px;
        color: #fffdf4;
        background: linear-gradient(180deg, #2f775f, var(--green-deep));
        box-shadow: 0 16px 28px rgba(16, 61, 49, .28), inset 0 1px 0 rgba(255,255,255,.18);
      }

      .primary-action:hover:not(:disabled),
      .secondary-action:hover:not(:disabled),
      .ghost-button:hover:not(:disabled),
      .tab:hover,
      .line-button:hover:not(:disabled),
      .choice:hover,
      .pick:hover,
      .mini-card:hover {
        transform: translateY(-2px);
      }

      .secondary-action {
        min-height: 46px;
        border: 1px solid rgba(31, 93, 74, .18);
        border-radius: 7px;
        color: var(--green-deep);
        background: rgba(31, 93, 74, .11);
      }

      .ghost-button {
        min-height: 42px;
        border: 1px solid transparent;
        border-radius: 7px;
        color: var(--paper);
        background: rgba(255,255,255,.06);
      }

      .ghost-button:disabled {
        color: rgba(242,234,216,.48);
      }

      .text-input,
      .select-input {
        min-height: 48px;
        border-radius: 7px;
        border: 1px solid rgba(23,21,18,.2);
        color: var(--ink);
        background: linear-gradient(180deg, #fffdf7, #f4ead5);
        box-shadow: inset 0 1px 0 rgba(255,255,255,.9);
      }

      .topbar {
        min-height: 78px;
        color: var(--paper);
        background: rgba(17, 23, 19, .84);
        border-bottom: 1px solid rgba(215,183,101,.24);
        box-shadow: 0 14px 40px rgba(0,0,0,.2);
      }

      .topbar__brand svg {
        color: var(--gold-bright);
      }

      .topbar__brand strong {
        color: #fffaf0;
        font-size: 18px;
      }

      .topbar__brand span,
      .topbar__stats span {
        color: rgba(242,234,216,.72);
      }

      .topbar__stats span {
        min-height: 34px;
        padding: 7px 10px;
        border: 1px solid rgba(242,234,216,.12);
        border-radius: 999px;
        background: rgba(255,255,255,.05);
      }

      .setup-screen {
        min-height: 100svh;
        grid-template-columns: minmax(0, 1.15fr) minmax(390px, .85fr);
        background: var(--desk);
      }

      .setup-visual {
        position: relative;
        min-height: 100svh;
        padding: clamp(24px, 5vw, 72px);
        background:
          linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px) 0 0 / 48px 48px,
          linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px) 0 0 / 48px 48px,
          linear-gradient(145deg, #0f1512, #18241f 54%, #263b32);
      }

      .setup-panel {
        position: relative;
        padding: clamp(30px, 6vw, 82px);
        background:
          linear-gradient(90deg, rgba(169,52,46,.16) 0 5px, transparent 5px 100%),
          linear-gradient(180deg, #fbf4e4, #eadbbd);
        box-shadow: -28px 0 80px rgba(0,0,0,.24);
      }

      .setup-panel::before {
        content: "";
        position: absolute;
        top: 42px;
        right: 42px;
        width: 116px;
        height: 116px;
        border: 3px solid rgba(169,52,46,.46);
        border-radius: 50%;
        transform: rotate(-12deg);
      }

      .setup-panel::after {
        content: "CASE";
        position: absolute;
        top: 82px;
        right: 67px;
        color: rgba(169,52,46,.62);
        font: 900 20px/1 "D2Coding", Consolas, monospace;
        transform: rotate(-12deg);
      }

      .case-kicker {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 22px;
      }

      .case-kicker span,
      .setup-meta span {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        min-height: 34px;
        padding: 7px 10px;
        border: 1px solid rgba(23,21,18,.16);
        border-radius: 999px;
        color: var(--green-deep);
        background: rgba(255,255,255,.42);
        font-weight: 900;
        font-size: 13px;
      }

      .setup-panel h1 {
        max-width: 620px;
        margin-bottom: 18px;
        color: #15120f;
        font-size: clamp(50px, 5.9vw, 82px);
        line-height: .9;
        word-break: keep-all;
      }

      .setup-panel h1 span,
      .file-main h2 span {
        display: block;
        white-space: nowrap;
      }

      .setup-lede {
        max-width: 620px;
        color: #4c4135;
        font-size: 18px;
        line-height: 1.75;
      }

      .setup-meta {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 20px 0 24px;
      }

      .case-intake {
        position: relative;
        display: grid;
        gap: 12px;
        margin-bottom: 16px;
        padding: 18px;
        border: 1px solid rgba(23,21,18,.14);
        border-radius: 8px;
        background: rgba(255,250,240,.54);
      }

      .field-label {
        color: #2d271f;
      }

      .switch-row {
        border: 1px dashed rgba(16,61,49,.36);
        background: rgba(31,93,74,.08);
      }

      .switch-row input {
        width: 24px;
        height: 24px;
        accent-color: var(--green);
        flex: 0 0 auto;
      }

      .role-strip span {
        color: var(--green-deep);
        background: rgba(31,93,74,.12);
        border: 1px solid rgba(31,93,74,.14);
      }

      .dossier-desk {
        position: relative;
        width: min(760px, 100%);
        min-height: min(760px, calc(100svh - 80px));
        margin: auto;
        isolation: isolate;
      }

      .desk-grid {
        position: absolute;
        inset: 4% 2%;
        border: 1px solid rgba(215,183,101,.13);
        background:
          linear-gradient(90deg, rgba(242,234,216,.07) 1px, transparent 1px) 0 0 / 32px 32px,
          linear-gradient(rgba(242,234,216,.06) 1px, transparent 1px) 0 0 / 32px 32px;
        transform: rotate(-2deg);
      }

      .desk-file,
      .desk-photo,
      .desk-evidence {
        position: absolute;
        border-radius: 8px;
        box-shadow: 0 28px 70px rgba(0,0,0,.28);
      }

      .desk-file {
        background: linear-gradient(180deg, #f7edd7, #d8c6a8);
        border: 1px solid rgba(17,23,19,.18);
      }

      .file-back {
        left: 7%;
        top: 8%;
        width: 46%;
        min-height: 25%;
        padding: 26px;
        transform: rotate(-8deg);
      }

      .file-back span,
      .desk-photo span,
      .desk-evidence span {
        color: rgba(23,21,18,.62);
        font-weight: 900;
      }

      .file-back p {
        margin: 18px 0 0;
        color: rgba(23,21,18,.55);
        font: 900 13px/1.6 "D2Coding", Consolas, monospace;
      }

      .file-main {
        left: 23%;
        top: 26%;
        width: 54%;
        min-height: 44%;
        padding: 52px 34px 28px;
        transform: rotate(2deg);
        z-index: 4;
      }

      .file-tab {
        position: absolute;
        top: -28px;
        left: 20px;
        min-width: 144px;
        padding: 10px 16px;
        border-radius: 8px 8px 0 0;
        color: #fffaf0;
        background: var(--green);
        font: 900 13px/1 "D2Coding", Consolas, monospace;
      }

      .file-class {
        display: inline-block;
        margin: 0 0 20px;
        padding: 6px 10px;
        border: 2px solid var(--red);
        color: var(--red);
        font: 900 13px/1 "D2Coding", Consolas, monospace;
        transform: rotate(-7deg);
      }

      .file-main h2 {
        margin: 0 0 18px;
        color: #171512;
        font-size: clamp(34px, 4.4vw, 58px);
        line-height: .94;
        word-break: keep-all;
      }

      .file-main > p:last-of-type {
        color: #4f4538;
        font-weight: 800;
      }

      .file-lines {
        display: grid;
        gap: 9px;
        margin-top: 26px;
      }

      .file-lines i {
        height: 8px;
        background: rgba(23,21,18,.12);
      }

      .file-lines i:nth-child(2) { width: 74%; }
      .file-lines i:nth-child(3) { width: 48%; }

      .desk-photo {
        right: 3%;
        top: 6%;
        width: 35%;
        padding: 12px 12px 16px;
        background: #fffaf0;
        transform: rotate(7deg);
        z-index: 2;
      }

      .desk-photo .camp-mini {
        width: 100%;
        filter: saturate(.82) contrast(.95);
        animation: none;
      }

      .desk-photo span {
        display: block;
        margin-top: 8px;
        text-align: center;
        font-size: 12px;
      }

      .desk-evidence {
        z-index: 6;
        width: 170px;
        min-height: 96px;
        padding: 16px;
        background: #fffaf0;
        border: 1px solid rgba(23,21,18,.14);
      }

      .desk-evidence strong {
        display: block;
        color: var(--red);
        font: 900 24px/1 "D2Coding", Consolas, monospace;
      }

      .evidence-one {
        left: 5%;
        bottom: 13%;
        transform: rotate(6deg);
      }

      .evidence-two {
        right: 9%;
        bottom: 18%;
        transform: rotate(-8deg);
      }

      .desk-thread {
        position: absolute;
        left: 21%;
        right: 20%;
        bottom: 25%;
        height: 3px;
        background: var(--red);
        transform: rotate(-7deg);
        z-index: 5;
        box-shadow: 0 0 0 1px rgba(169,52,46,.2);
      }

      .desk-thread::before,
      .desk-thread::after {
        content: "";
        position: absolute;
        top: -5px;
        width: 13px;
        height: 13px;
        border-radius: 50%;
        background: var(--red);
      }

      .desk-thread::before { left: 0; }
      .desk-thread::after { right: 0; }

      .case-seal {
        position: absolute;
        right: 19%;
        bottom: 8%;
        z-index: 7;
        display: grid;
        place-items: center;
        width: 116px;
        height: 116px;
        border: 3px solid rgba(215,183,101,.72);
        border-radius: 50%;
        color: var(--gold-bright);
        font: 900 18px/1 "D2Coding", Consolas, monospace;
        transform: rotate(-14deg);
      }

      .dossier-art-frame {
        display: block;
        width: min(760px, 100%);
        min-height: auto;
        aspect-ratio: 1 / 1;
        margin: auto;
        overflow: hidden;
        border: 1px solid rgba(215,183,101,.28);
        border-radius: 8px;
        background: #08130f;
        box-shadow: 0 34px 110px rgba(0,0,0,.42), inset 0 0 0 1px rgba(255,250,240,.08);
      }

      .dossier-art-frame::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 2;
        pointer-events: none;
        background:
          linear-gradient(180deg, rgba(255,250,240,.1), transparent 20%, transparent 72%, rgba(8,19,15,.42)),
          radial-gradient(circle at 50% 36%, transparent 44%, rgba(0,0,0,.35) 100%);
        mix-blend-mode: soft-light;
      }

      .dossier-art {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        filter: saturate(.98) contrast(1.04);
        transform: scale(1.015);
      }

      .dossier-art-caption {
        position: absolute;
        left: 24px;
        right: 24px;
        bottom: 22px;
        z-index: 3;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        color: #fff7e4;
        text-shadow: 0 2px 18px rgba(0,0,0,.72);
      }

      .dossier-art-caption span {
        padding: 8px 11px;
        border: 1px solid rgba(255,247,228,.35);
        border-radius: 6px;
        background: rgba(6,18,14,.52);
        color: var(--gold-bright);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
        letter-spacing: .04em;
      }

      .dossier-art-caption strong {
        max-width: 58%;
        color: #fff7e4;
        font-size: clamp(18px, 2vw, 26px);
        line-height: 1.1;
        text-align: right;
        word-break: keep-all;
      }

      .briefing-hero {
        position: relative;
        align-items: end;
        padding: clamp(30px, 5vw, 58px);
        color: #fffaf0;
        background:
          linear-gradient(90deg, rgba(169,52,46,.5) 0 6px, transparent 6px 100%),
          linear-gradient(135deg, #15211d, #203f35 58%, #17231e);
        border: 1px solid rgba(215,183,101,.18);
        box-shadow: var(--shadow);
      }

      .briefing-hero h1 {
        max-width: 980px;
        font-size: clamp(36px, 4.8vw, 66px);
        word-break: keep-all;
      }

      .briefing-hero h1 span {
        display: block;
        white-space: nowrap;
      }

      .briefing-hero p {
        color: rgba(255,250,240,.78);
      }

      .briefing-dossier {
        justify-self: end;
        display: grid;
        place-items: center;
        width: min(220px, 34vw);
        aspect-ratio: 1;
        border: 2px solid rgba(215,183,101,.56);
        border-radius: 50%;
        color: var(--gold-bright);
        transform: rotate(-9deg);
      }

      .briefing-dossier span,
      .briefing-dossier small {
        font: 900 13px/1 "D2Coding", Consolas, monospace;
      }

      .briefing-dossier strong {
        margin: -10px 0;
        color: #fffaf0;
        font-size: clamp(48px, 7vw, 84px);
      }

      .briefing-list {
        min-width: 0;
        padding: 18px;
        border: 1px solid rgba(242,234,216,.16);
        border-radius: 8px;
        background: rgba(17,23,19,.34);
        box-shadow: var(--shadow);
      }

      .list-heading {
        display: flex;
        align-items: end;
        justify-content: space-between;
        gap: 16px;
        margin-bottom: 14px;
        color: var(--paper);
      }

      .list-heading span {
        color: var(--gold);
        font: 900 13px/1 "D2Coding", Consolas, monospace;
      }

      .list-heading h2 {
        margin: 0;
      }

      .hub {
        grid-template-columns: minmax(0, 1fr) 270px;
        gap: 18px;
      }

      .hub-header {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: minmax(0, 1fr) 160px;
        gap: 18px;
        align-items: stretch;
        padding: clamp(22px, 3vw, 34px);
        border: 1px solid rgba(215,183,101,.18);
        border-radius: 8px;
        color: #fffaf0;
        background:
          linear-gradient(90deg, rgba(169,52,46,.5) 0 5px, transparent 5px 100%),
          linear-gradient(135deg, rgba(17,23,19,.92), rgba(31,61,49,.86));
        box-shadow: var(--shadow);
      }

      .hub-header h1 {
        margin-bottom: 8px;
        font-size: clamp(34px, 4.4vw, 62px);
        line-height: 1;
      }

      .hub-header p {
        max-width: 820px;
        margin-bottom: 0;
        color: rgba(255,250,240,.74);
        line-height: 1.65;
      }

      .case-progress {
        display: grid;
        place-items: center;
        border: 1px solid rgba(215,183,101,.34);
        border-radius: 8px;
        background: rgba(0,0,0,.16);
      }

      .case-progress span,
      .case-progress small {
        color: var(--gold-bright);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .case-progress strong {
        margin: -8px 0;
        font-size: 54px;
      }

      .tabbar {
        padding: 4px 0 8px;
      }

      .tab {
        min-height: 50px;
        border-color: rgba(242,234,216,.14);
        color: var(--paper);
        background: rgba(242,234,216,.08);
      }

      .tab.active {
        color: #fffaf0;
        background: linear-gradient(180deg, #2d725c, var(--green-deep));
        box-shadow: 0 16px 30px rgba(0,0,0,.18);
      }

      .hub-rail {
        position: sticky;
        top: 96px;
        align-self: start;
      }

      .rail-panel {
        color: var(--ink);
        background: linear-gradient(180deg, #fff7e7, #e6d5b8);
        border: 1px solid rgba(23,21,18,.1);
      }

      .rail-panel.gold {
        border-color: rgba(184,138,44,.55);
        background: linear-gradient(180deg, #fff3cc, #ead8a3);
      }

      .section-heading {
        color: var(--paper);
      }

      .section-heading h2 {
        margin-bottom: 0;
      }

      .section-heading .eyebrow {
        color: var(--gold-bright);
      }

      .panel-section,
      .map-stage,
      .suspect-stage,
      .board-stage {
        padding: 18px;
        border: 1px solid rgba(242,234,216,.14);
        border-radius: 8px;
        background: rgba(17,23,19,.3);
        box-shadow: var(--shadow);
      }

      .map-board {
        min-height: 640px;
        border: 1px solid rgba(215,183,101,.28);
        background:
          linear-gradient(90deg, rgba(23,21,18,.07) 1px, transparent 1px) 0 0 / 40px 40px,
          linear-gradient(rgba(23,21,18,.06) 1px, transparent 1px) 0 0 / 40px 40px,
          linear-gradient(180deg, #efe2c9, #d8c39e);
      }

      .map-building {
        color: var(--green-deep);
        background: rgba(255,250,240,.84);
        border-color: rgba(16,61,49,.42);
      }

      .map-node {
        width: 160px;
        min-height: 92px;
        border: 1px solid rgba(16,61,49,.24);
        color: var(--ink);
        background: linear-gradient(180deg, #fffdf5, #f1e4cc);
      }

      .map-node::after {
        content: "";
        position: absolute;
        top: 7px;
        left: 50%;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        background: var(--red);
        transform: translateX(-50%);
      }

      .map-node.visited {
        border-color: var(--green);
        background: linear-gradient(180deg, #edf5ed, #d8e5d7);
      }

      .map-node.visited::after {
        background: var(--green);
      }

      .map-node.locked {
        border-style: dashed;
        color: rgba(23,21,18,.5);
        background: #d6cab6;
        filter: grayscale(.3);
      }

      .map-notes span {
        color: var(--paper);
        background: rgba(242,234,216,.08);
        border: 1px solid rgba(242,234,216,.1);
      }

      .map-notes .done {
        color: #fffaf0;
        background: rgba(31,93,74,.4);
      }

      .chip {
        border-radius: 7px;
        color: var(--paper);
        background: rgba(242,234,216,.09);
      }

      .chip.active {
        color: #fff;
        background: var(--chip, var(--green));
      }

      .evidence-grid {
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      }

      .evidence-card {
        min-height: 238px;
        padding: 0;
        border: 1px solid rgba(23,21,18,.12);
        border-radius: 8px;
        background:
          linear-gradient(90deg, rgba(169,52,46,.2) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #f0e2c9);
        box-shadow: 0 18px 38px rgba(0,0,0,.22);
        overflow: hidden;
      }

      .evidence-card.compact {
        min-height: 0;
        margin-bottom: 12px;
      }

      .evidence-card__head {
        display: flex;
        align-items: start;
        justify-content: space-between;
        gap: 12px;
        padding: 16px 16px 0 20px;
      }

      .evidence-card__head > div:first-child {
        display: grid;
        gap: 6px;
      }

      .card-stamp {
        position: static;
        display: inline-flex;
        width: fit-content;
        border-radius: 5px;
        color: var(--red);
        background: rgba(169,52,46,.06);
        transform: none;
      }

      .tag-row {
        justify-content: flex-end;
        padding-right: 0;
      }

      .tag-row span {
        border-radius: 999px;
        color: #fff;
        background: var(--tag);
        box-shadow: inset 0 -1px 0 rgba(0,0,0,.16);
      }

      .evidence-card h3 {
        margin: 16px 20px 6px;
        color: #171512;
        font-size: 21px;
        line-height: 1.28;
      }

      .evidence-card small {
        color: var(--muted);
      }

      .evidence-card p {
        margin: 0;
        padding: 8px 20px 20px;
        color: #332d25;
        line-height: 1.72;
      }

      .case-overview {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .case-overview__hero {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 12px;
        align-items: center;
        padding: 12px;
        border: 1px solid rgba(201,162,39,.26);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(201,162,39,.16), rgba(255,250,240,.56) 62%),
          linear-gradient(180deg, rgba(255,250,240,.7), rgba(240,226,201,.42));
      }

      .case-trophy-mark {
        display: grid;
        place-items: center;
        width: 48px;
        aspect-ratio: 1;
        border: 1px solid rgba(201,162,39,.48);
        border-radius: 50%;
        color: #fff7e4;
        background:
          radial-gradient(circle at 35% 24%, #f2d982, #c9a227 54%, #8d6f16);
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.35), 0 12px 24px rgba(141,111,22,.22);
      }

      .case-overview__hero strong {
        display: block;
        color: #171512;
        font-size: 18px;
        line-height: 1.2;
        word-break: keep-all;
      }

      .case-overview__hero span {
        display: block;
        margin-top: 4px;
        color: #5a4e40;
        font-size: 13px;
        font-weight: 800;
        line-height: 1.45;
        word-break: keep-all;
      }

      .case-metric-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .case-metric {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.5);
      }

      .case-metric strong {
        display: block;
        color: var(--green-deep);
        font: 900 22px/1 "D2Coding", Consolas, monospace;
        font-variant-numeric: tabular-nums;
      }

      .case-metric span {
        display: block;
        margin-top: 6px;
        color: #171512;
        font-size: 13px;
        font-weight: 900;
        line-height: 1.25;
        word-break: keep-all;
      }

      .case-metric small {
        display: block;
        margin-top: 3px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.25;
        word-break: keep-all;
      }

      .case-flow {
        position: relative;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .case-flow::before {
        content: "";
        position: absolute;
        left: 12%;
        right: 12%;
        top: 16px;
        height: 1px;
        background: linear-gradient(90deg, rgba(47,93,80,.2), rgba(169,52,46,.24), rgba(201,162,39,.2));
      }

      .case-flow-step {
        position: relative;
        min-width: 0;
        padding: 32px 10px 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.38);
      }

      .case-flow-step > span {
        position: absolute;
        top: 7px;
        left: 10px;
        z-index: 1;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: #f7edd8;
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .case-flow-step strong {
        display: block;
        color: #171512;
        font-size: 13px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .case-flow-step small {
        display: block;
        margin-top: 4px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .lock-evidence {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .lock-scene {
        display: grid;
        grid-template-columns: minmax(180px, .92fr) minmax(0, 1.08fr);
        gap: 10px;
        align-items: stretch;
      }

      .display-case-diagram {
        position: relative;
        min-height: 132px;
        overflow: hidden;
        border: 1px solid rgba(47,93,80,.22);
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(0deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(135deg, rgba(232,241,238,.82), rgba(255,250,240,.64));
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.5);
      }

      .display-case-diagram::after {
        content: "";
        position: absolute;
        left: 18px;
        right: 18px;
        bottom: 34px;
        height: 1px;
        background: rgba(47,93,80,.24);
      }

      .display-case-glass {
        position: absolute;
        inset: 18px 18px 28px;
        border: 2px solid rgba(47,93,80,.28);
        border-radius: 7px;
        background:
          linear-gradient(120deg, rgba(255,255,255,.54), transparent 32%),
          rgba(199,221,223,.42);
      }

      .display-case-glass span {
        position: absolute;
        top: 8px;
        left: 10px;
        padding: 3px 7px;
        border-radius: 4px;
        color: var(--green-deep);
        background: rgba(255,250,240,.7);
        font: 900 10px/1 "D2Coding", Consolas, monospace;
      }

      .display-case-glass i {
        position: absolute;
        top: 14px;
        right: 18px;
        width: 42px;
        height: 1px;
        transform: rotate(-34deg);
        background: rgba(255,250,240,.78);
        box-shadow: -22px 26px 0 rgba(255,250,240,.62);
      }

      .display-case-lock {
        position: absolute;
        left: 50%;
        bottom: 13px;
        display: grid;
        place-items: center;
        width: 38px;
        aspect-ratio: 1;
        transform: translateX(-50%);
        border: 1px solid rgba(201,162,39,.48);
        border-radius: 50%;
        color: #fff7e4;
        background:
          radial-gradient(circle at 35% 24%, #f2d982, #c9a227 56%, #8d6f16);
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.34), 0 10px 18px rgba(141,111,22,.22);
      }

      .oil-trace {
        position: absolute;
        right: 12px;
        bottom: 14px;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        gap: 5px;
        padding: 5px 7px;
        border: 1px solid rgba(138,106,79,.22);
        border-radius: 999px;
        color: #7b5a28;
        background: rgba(255,245,214,.92);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .lock-summary {
        display: grid;
        align-content: center;
        gap: 7px;
        min-width: 0;
        padding: 14px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(47,93,80,.1), rgba(255,250,240,.5) 68%),
          rgba(255,250,240,.5);
      }

      .lock-summary span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .lock-summary strong {
        color: #171512;
        font-size: 18px;
        line-height: 1.22;
        word-break: keep-all;
      }

      .lock-summary small {
        color: #5a4e40;
        font-size: 12.5px;
        font-weight: 800;
        line-height: 1.45;
        word-break: keep-all;
      }

      .lock-finding-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .lock-finding {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.52);
      }

      .lock-finding.trace {
        border-color: rgba(201,162,39,.32);
        background:
          linear-gradient(135deg, rgba(201,162,39,.16), rgba(255,250,240,.5));
      }

      .lock-finding span,
      .key-card span {
        width: fit-content;
        padding: 3px 7px;
        border: 1px solid rgba(47,93,80,.16);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.07);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .lock-finding strong,
      .key-card strong {
        display: block;
        margin-top: 8px;
        color: #171512;
        font-size: 13.5px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .lock-finding small,
      .key-card small {
        display: block;
        margin-top: 4px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .key-compare {
        display: grid;
        gap: 8px;
        padding: 10px;
        border: 1px solid rgba(47,93,80,.16);
        border-radius: 7px;
        background: rgba(47,93,80,.05);
      }

      .key-compare__head {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: var(--green-deep);
        font-size: 13px;
        line-height: 1;
      }

      .key-compare__head strong {
        font-weight: 900;
      }

      .key-compare-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }

      .key-card {
        position: relative;
        min-width: 0;
        padding: 10px 10px 10px 38px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.58);
      }

      .key-card::before {
        content: "";
        position: absolute;
        top: 14px;
        left: 12px;
        width: 14px;
        height: 14px;
        border: 2px solid rgba(201,162,39,.72);
        border-radius: 50%;
        box-shadow: 10px 4px 0 -5px rgba(201,162,39,.72), 17px 4px 0 -5px rgba(201,162,39,.72);
      }

      .key-card.master {
        border-color: rgba(201,162,39,.34);
        background:
          linear-gradient(135deg, rgba(201,162,39,.13), rgba(255,250,240,.55));
      }

      .floor-evidence {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .floor-scene {
        display: grid;
        grid-template-columns: minmax(230px, 1.1fr) minmax(0, .9fr);
        gap: 10px;
        align-items: stretch;
      }

      .lobby-floor-map {
        position: relative;
        min-height: 150px;
        overflow: hidden;
        border: 1px solid rgba(47,93,80,.2);
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 20px 20px,
          linear-gradient(0deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 20px 20px,
          linear-gradient(135deg, rgba(245,239,225,.88), rgba(232,220,196,.6));
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.48);
      }

      .lobby-floor-map::after {
        content: "";
        position: absolute;
        left: 76px;
        right: 86px;
        top: 88px;
        height: 2px;
        background: linear-gradient(90deg, rgba(255,250,240,.1), rgba(255,255,255,.92), rgba(255,250,240,.1));
        filter: blur(.2px);
      }

      .floor-zone {
        position: absolute;
        z-index: 2;
        padding: 5px 8px;
        border: 1px solid rgba(47,93,80,.22);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(255,250,240,.86);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
        box-shadow: 0 6px 14px rgba(43,37,32,.08);
      }

      .floor-zone.kitchen {
        left: 13px;
        top: 14px;
      }

      .floor-zone.backdoor {
        right: 13px;
        bottom: 14px;
      }

      .floor-display-case {
        position: absolute;
        top: 24px;
        right: 30px;
        display: grid;
        place-items: center;
        width: 116px;
        height: 48px;
        border: 2px solid rgba(47,93,80,.3);
        border-radius: 6px;
        color: var(--green-deep);
        background:
          linear-gradient(120deg, rgba(255,255,255,.6), transparent 34%),
          rgba(199,221,223,.5);
        font-size: 12px;
        font-weight: 900;
      }

      .floor-distance {
        position: absolute;
        top: 82px;
        right: 40px;
        z-index: 2;
        min-width: 116px;
        padding-top: 9px;
        border-top: 1px dashed rgba(169,52,46,.44);
        color: #8b3d38;
        font-size: 11px;
        font-weight: 900;
        text-align: center;
        line-height: 1.1;
      }

      .footprint-trail {
        position: absolute;
        left: 75px;
        right: 112px;
        top: 80px;
        z-index: 1;
        display: grid;
        grid-template-columns: repeat(7, minmax(12px, 1fr));
        gap: 6px;
        align-items: center;
      }

      .footprint-trail i {
        position: relative;
        display: block;
        width: 14px;
        height: 22px;
        justify-self: center;
        transform: rotate(82deg);
        border-radius: 55% 45% 55% 45%;
        background: rgba(255,255,255,.88);
        box-shadow: 0 0 10px rgba(255,255,255,.52);
      }

      .footprint-trail i:nth-child(even) {
        transform: translateY(13px) rotate(82deg);
        opacity: .74;
      }

      .footprint-trail i::after {
        content: "";
        position: absolute;
        right: -6px;
        top: -2px;
        width: 5px;
        height: 5px;
        border-radius: 50%;
        background: rgba(255,255,255,.82);
        box-shadow: -4px -4px 0 rgba(255,255,255,.66), -7px 1px 0 rgba(255,255,255,.6);
      }

      .glove-marker {
        position: absolute;
        left: 18px;
        bottom: 10px;
        z-index: 2;
        padding: 6px 9px;
        border: 1px solid rgba(181,84,106,.26);
        border-radius: 999px;
        color: #8d3750;
        background: rgba(255,226,234,.92);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
        box-shadow: 0 8px 16px rgba(181,84,106,.13);
      }

      .floor-summary {
        display: grid;
        align-content: center;
        gap: 7px;
        min-width: 0;
        padding: 14px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(62,124,89,.1), rgba(255,250,240,.54) 68%),
          rgba(255,250,240,.5);
      }

      .floor-summary span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(62,124,89,.2);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(62,124,89,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .floor-summary strong {
        color: #171512;
        font-size: 18px;
        line-height: 1.22;
        word-break: keep-all;
      }

      .floor-summary small {
        color: #5a4e40;
        font-size: 12.5px;
        font-weight: 800;
        line-height: 1.45;
        word-break: keep-all;
      }

      .floor-finding-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 7px;
      }

      .floor-finding {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.52);
      }

      .floor-finding.powder {
        border-color: rgba(255,255,255,.72);
        background:
          linear-gradient(135deg, rgba(255,255,255,.68), rgba(255,250,240,.52));
      }

      .floor-finding.glove {
        border-color: rgba(181,84,106,.24);
        background:
          linear-gradient(135deg, rgba(255,226,234,.66), rgba(255,250,240,.55));
      }

      .floor-finding span {
        width: fit-content;
        padding: 3px 7px;
        border: 1px solid rgba(62,124,89,.16);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(62,124,89,.07);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .floor-finding strong {
        display: block;
        margin-top: 8px;
        color: #171512;
        font-size: 13.5px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .floor-finding small {
        display: block;
        margin-top: 4px;
        color: #6c5c49;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .schedule-evidence {
        position: relative;
        display: grid;
        gap: 7px;
        margin: 8px 20px 20px;
        padding-top: 2px;
      }

      .schedule-evidence::before {
        content: "";
        position: absolute;
        left: 74px;
        top: 14px;
        bottom: 42px;
        width: 1px;
        background: linear-gradient(180deg, rgba(47,93,80,.34), rgba(47,93,80,.08));
      }

      .schedule-slot {
        position: relative;
        display: grid;
        grid-template-columns: 64px minmax(0, 1fr);
        gap: 22px;
        align-items: start;
        padding: 9px 10px 9px 0;
        border-top: 1px solid rgba(43,37,32,.08);
      }

      .schedule-slot:first-child {
        border-top: 0;
      }

      .schedule-slot::before {
        content: "";
        position: absolute;
        left: 70px;
        top: 17px;
        z-index: 1;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: #c8b895;
        box-shadow: 0 0 0 4px #f7edd8;
      }

      .schedule-slot.emphasis {
        margin-left: -8px;
        padding-left: 8px;
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(201,162,39,.18), rgba(201,162,39,.04) 62%, transparent),
          linear-gradient(180deg, rgba(255,250,240,.45), rgba(255,250,240,0));
      }

      .schedule-slot.emphasis::before {
        background: var(--gold-bright);
        box-shadow: 0 0 0 4px rgba(201,162,39,.2), 0 0 18px rgba(201,162,39,.38);
      }

      .schedule-time {
        color: var(--green-deep);
        font: 900 15px/1.2 "D2Coding", Consolas, monospace;
        font-variant-numeric: tabular-nums;
        text-align: right;
      }

      .schedule-detail {
        display: grid;
        gap: 3px;
        min-width: 0;
      }

      .schedule-detail strong {
        color: #171512;
        font-size: 15px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .schedule-detail span {
        color: #5a4e40;
        font-size: 13px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .schedule-detail small {
        width: fit-content;
        margin-top: 2px;
        padding: 3px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        background: rgba(47,93,80,.08);
        color: var(--green-deep);
        font-size: 12px;
        font-weight: 900;
      }

      .schedule-note {
        display: flex;
        align-items: center;
        gap: 7px;
        margin-top: 4px;
        padding: 9px 10px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 6px;
        background: rgba(47,93,80,.08);
        color: var(--green-deep);
        font-size: 13px;
        font-weight: 900;
        line-height: 1.3;
      }

      .schedule-evidence::before,
      .schedule-slot::before {
        display: none;
      }

      .schedule-slot {
        grid-template-columns: 56px minmax(0, 1fr);
        gap: 10px;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.48);
      }

      .schedule-slot:first-child {
        border-top: 1px solid rgba(43,37,32,.1);
      }

      .schedule-slot.emphasis {
        margin-left: 0;
        padding-left: 10px;
        border-color: rgba(201,162,39,.34);
      }

      .evidence-card.compact .schedule-evidence {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .evidence-card.compact .schedule-note {
        grid-column: 1 / -1;
      }

      .schedule-time {
        font-size: 14px;
        text-align: left;
      }

      .schedule-detail strong {
        font-size: 14px;
      }

      .schedule-detail span {
        font-size: 12.5px;
      }

      .schedule-detail small {
        font-size: 11.5px;
      }

      .cctv-evidence {
        display: grid;
        gap: 9px;
        margin: 8px 20px 20px;
      }

      .cctv-signal {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 10px;
        padding: 9px 10px;
        border: 1px solid rgba(17,21,18,.38);
        border-radius: 6px;
        color: #fff7e4;
        background:
          repeating-linear-gradient(0deg, rgba(255,255,255,.045) 0 1px, transparent 1px 5px),
          linear-gradient(135deg, #18221e, #0d1512);
        box-shadow: inset 0 0 0 1px rgba(255,250,240,.06);
      }

      .cctv-signal span,
      .cctv-signal em {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: rgba(255,247,228,.76);
        font: 900 11px/1 "D2Coding", Consolas, monospace;
        letter-spacing: .04em;
        white-space: nowrap;
      }

      .cctv-signal span i {
        width: 7px;
        height: 7px;
        border-radius: 50%;
        background: var(--red);
        box-shadow: 0 0 12px rgba(169,52,46,.9);
      }

      .cctv-signal strong {
        color: var(--gold-bright);
        font-size: 13px;
        line-height: 1.2;
        text-align: center;
        word-break: keep-all;
      }

      .cctv-log-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 7px;
      }

      .cctv-frame {
        position: relative;
        min-height: 84px;
        overflow: hidden;
        padding: 9px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background:
          linear-gradient(180deg, rgba(255,250,240,.72), rgba(238,225,200,.78)),
          repeating-linear-gradient(0deg, rgba(47,93,80,.06) 0 1px, transparent 1px 7px);
      }

      .cctv-frame::after {
        content: "";
        position: absolute;
        inset: 0;
        pointer-events: none;
        background: linear-gradient(180deg, transparent, rgba(47,93,80,.08));
        mix-blend-mode: multiply;
      }

      .cctv-frame.clear {
        border-color: rgba(47,93,80,.28);
        background:
          linear-gradient(135deg, rgba(47,93,80,.12), rgba(255,250,240,.68)),
          repeating-linear-gradient(0deg, rgba(47,93,80,.07) 0 1px, transparent 1px 7px);
      }

      .cctv-frame.blackout {
        border-color: rgba(23,21,18,.32);
        color: #fff7e4;
        background:
          repeating-linear-gradient(0deg, rgba(255,255,255,.055) 0 1px, transparent 1px 6px),
          linear-gradient(135deg, #22211d, #111612);
      }

      .cctv-frame.alert {
        border-color: rgba(169,52,46,.32);
        background:
          linear-gradient(135deg, rgba(169,52,46,.14), rgba(255,250,240,.68)),
          repeating-linear-gradient(0deg, rgba(169,52,46,.06) 0 1px, transparent 1px 7px);
      }

      .cctv-frame__meta {
        position: relative;
        z-index: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 8px;
      }

      .cctv-frame__meta time,
      .cctv-frame__meta span {
        font: 900 12px/1 "D2Coding", Consolas, monospace;
        font-variant-numeric: tabular-nums;
      }

      .cctv-frame__meta time {
        color: var(--green-deep);
      }

      .cctv-frame.blackout .cctv-frame__meta time {
        color: var(--gold-bright);
      }

      .cctv-frame__meta span {
        color: rgba(43,37,32,.58);
      }

      .cctv-frame.blackout .cctv-frame__meta span {
        color: rgba(255,247,228,.64);
      }

      .cctv-frame strong,
      .cctv-frame p {
        position: relative;
        z-index: 1;
      }

      .cctv-frame strong {
        display: block;
        color: #171512;
        font-size: 14px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .cctv-frame.blackout strong {
        color: #fff7e4;
      }

      .cctv-frame p {
        margin: 4px 0 0;
        padding: 0;
        color: #5a4e40;
        font-size: 12.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .cctv-frame.blackout p {
        color: rgba(255,247,228,.72);
      }

      .evidence-visual {
        display: grid;
        gap: 10px;
        margin: 8px 20px 20px;
      }

      .evidence-visual__summary {
        display: grid;
        gap: 7px;
        padding: 12px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(47,93,80,.1), rgba(255,250,240,.6) 68%),
          rgba(255,250,240,.54);
      }

      .evidence-visual.priority .evidence-visual__summary {
        border-color: rgba(201,162,39,.42);
        background:
          linear-gradient(135deg, rgba(201,162,39,.2), rgba(255,250,240,.58) 68%),
          rgba(255,250,240,.6);
      }

      .evidence-visual__summary span,
      .visual-point span,
      .visual-doc-row span,
      .visual-panel span,
      .visual-object-chip span,
      .visual-event time,
      .visual-pair span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .evidence-visual__summary strong {
        color: #171512;
        font-size: 16px;
        line-height: 1.35;
        word-break: keep-all;
      }

      .visual-artifact {
        min-width: 0;
        overflow: hidden;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(90deg, rgba(47,93,80,.08) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(0deg, rgba(47,93,80,.07) 1px, transparent 1px) 0 0 / 18px 18px,
          linear-gradient(135deg, rgba(255,250,240,.76), rgba(235,222,197,.66));
      }

      .visual-artifact.route {
        position: relative;
        display: grid;
        gap: 14px;
        padding: 16px;
      }

      .visual-route-line {
        position: absolute;
        left: 34px;
        right: 34px;
        top: 42px;
        height: 2px;
        background: linear-gradient(90deg, rgba(62,124,89,.24), rgba(169,52,46,.42), rgba(201,162,39,.3));
      }

      .visual-route-nodes {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(72px, 1fr));
        gap: 8px;
      }

      .visual-route-nodes span {
        display: grid;
        place-items: center;
        min-height: 48px;
        padding: 8px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 7px;
        color: #173b31;
        background: rgba(255,250,240,.82);
        font-size: 12px;
        font-weight: 900;
        line-height: 1.25;
        text-align: center;
        word-break: keep-all;
        box-shadow: 0 8px 18px rgba(43,37,32,.07);
      }

      .visual-route-nodes span.end {
        border-color: rgba(201,162,39,.38);
        background: rgba(255,245,214,.9);
      }

      .visual-route-markers {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
        gap: 8px;
      }

      .visual-route-markers div,
      .visual-point,
      .visual-doc-row,
      .visual-panel,
      .visual-object-chip,
      .visual-event,
      .visual-pair > div {
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(255,250,240,.66);
      }

      .visual-route-markers span {
        display: inline-flex;
        margin-bottom: 7px;
        padding: 4px 7px;
        border-radius: 999px;
        color: #fffaf0;
        background: var(--green);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .visual-route-markers strong,
      .visual-point strong,
      .visual-doc-row strong,
      .visual-panel strong,
      .visual-object-chip strong,
      .visual-event strong,
      .visual-pair strong {
        display: block;
        margin-top: 8px;
        color: #171512;
        font-size: 13.5px;
        line-height: 1.28;
        word-break: keep-all;
      }

      .visual-route-markers small,
      .visual-point small,
      .visual-doc-row small,
      .visual-panel small,
      .visual-object-chip small,
      .visual-event small {
        display: block;
        margin-top: 4px;
        color: #675845;
        font-size: 11.5px;
        font-weight: 800;
        line-height: 1.35;
        word-break: keep-all;
      }

      .visual-artifact.object,
      .visual-artifact.comparison {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(136px, 1fr));
        gap: 8px;
        padding: 10px;
      }

      .visual-object-chip {
        position: relative;
        padding-top: 36px;
        background:
          linear-gradient(180deg, rgba(255,250,240,.72), rgba(240,226,201,.54));
      }

      .visual-object-chip::before {
        content: "";
        position: absolute;
        top: 11px;
        right: 12px;
        width: 24px;
        height: 24px;
        border: 2px solid rgba(201,162,39,.46);
        border-radius: 50%;
        background: radial-gradient(circle, rgba(201,162,39,.24), transparent 62%);
      }

      .visual-artifact.document {
        position: relative;
        padding: 36px 10px 10px;
        background:
          linear-gradient(90deg, rgba(169,52,46,.16) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, rgba(255,250,240,.92), rgba(238,224,199,.72));
      }

      .visual-paper-tab {
        position: absolute;
        top: 0;
        left: 18px;
        min-width: 112px;
        padding: 8px 12px;
        border-radius: 0 0 6px 6px;
        color: #fffaf0;
        background: var(--green);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .visual-document-rows {
        display: grid;
        gap: 7px;
      }

      .visual-doc-row {
        display: grid;
        grid-template-columns: auto minmax(0, .72fr) minmax(0, 1fr);
        align-items: center;
        gap: 9px;
      }

      .visual-doc-row.alert {
        border-color: rgba(201,162,39,.34);
        background: rgba(255,245,214,.75);
      }

      .visual-artifact.timeline,
      .visual-artifact.decision {
        display: grid;
        gap: 9px;
        padding: 10px;
      }

      .visual-signal-bar {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        gap: 9px;
        padding: 8px 10px;
        border: 1px solid rgba(17,21,18,.34);
        border-radius: 6px;
        color: #fff7e4;
        background:
          repeating-linear-gradient(0deg, rgba(255,255,255,.04) 0 1px, transparent 1px 5px),
          linear-gradient(135deg, #18221e, #0d1512);
      }

      .visual-signal-bar span {
        font: 900 11px/1 "D2Coding", Consolas, monospace;
        letter-spacing: .04em;
      }

      .visual-signal-bar i {
        height: 2px;
        background: linear-gradient(90deg, var(--gold-bright), transparent);
      }

      .visual-timeline {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
        gap: 8px;
      }

      .visual-artifact.decision .visual-event {
        border-color: rgba(201,162,39,.28);
        background:
          linear-gradient(135deg, rgba(201,162,39,.16), rgba(255,250,240,.66));
      }

      .visual-panel {
        min-height: 112px;
        background:
          linear-gradient(135deg, rgba(255,250,240,.76), rgba(238,224,199,.64));
      }

      .evidence-visual.priority .visual-panel {
        border-color: rgba(201,162,39,.32);
      }

      .visual-artifact.contradiction {
        display: grid;
        gap: 8px;
        padding: 10px;
      }

      .visual-pair {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
        gap: 8px;
        align-items: stretch;
      }

      .visual-pair svg {
        align-self: center;
        color: var(--red);
      }

      .visual-pair > div:first-child {
        background: rgba(169,52,46,.08);
      }

      .visual-pair > div:last-child {
        border-color: rgba(47,93,80,.18);
        background: rgba(47,93,80,.08);
      }

      .evidence-visual__points {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
        gap: 8px;
      }

      .evidence-visual__body {
        margin: 0;
        padding: 12px;
        border: 1px dashed rgba(43,37,32,.16);
        border-radius: 7px;
        background: rgba(255,250,240,.5);
        color: #332d25;
        font-size: 13.5px;
        line-height: 1.65;
        word-break: keep-all;
      }

      .suspect-stage {
        grid-template-columns: 230px minmax(0, 1fr);
      }

      .suspect-tile {
        min-height: 120px;
        color: var(--ink);
        background: linear-gradient(180deg, #fffaf0, #ebdcc0);
        border-color: rgba(23,21,18,.1);
      }

      .suspect-tile.active {
        border-color: var(--gold);
        box-shadow: 0 0 0 3px rgba(215,183,101,.2);
      }

      .suspect-tile.cleared {
        filter: none;
        opacity: .72;
      }

      .interrogation {
        background:
          linear-gradient(90deg, rgba(169,52,46,.14) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #ead8bd);
      }

      .suspect-profile h2 {
        color: #171512;
      }

      .question-box {
        background: rgba(255,255,255,.34);
        border-color: rgba(16,61,49,.22);
      }

      .line-button {
        color: var(--green-deep);
        background: rgba(31,93,74,.11);
      }

      .log-entry {
        background: rgba(255,250,240,.72);
        border: 1px solid rgba(23,21,18,.08);
      }

      .suspect-brief {
        display: grid;
        gap: 10px;
        margin-bottom: 12px;
        padding: 12px;
        border: 1px solid rgba(23,21,18,.12);
        border-radius: 8px;
        background:
          linear-gradient(90deg, var(--suspect, var(--green)) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #ecdec4);
      }

      .suspect-brief__file {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        gap: 10px;
        align-items: center;
      }

      .suspect-brief__identity {
        display: grid;
        gap: 4px;
        min-width: 0;
      }

      .suspect-brief__identity strong {
        color: #171512;
        font-size: 18px;
        line-height: 1.2;
        word-break: keep-all;
      }

      .suspect-brief__identity > span:not(.statement-id),
      .suspect-brief__statement > span {
        color: var(--muted);
        font-weight: 800;
      }

      .suspect-brief__meta {
        display: flex;
        flex-direction: column;
        align-items: flex-end;
        gap: 5px;
      }

      .suspect-brief__meta span,
      .suspect-brief__chips > span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
        word-break: keep-all;
      }

      .suspect-brief__statement {
        display: grid;
        gap: 7px;
        padding: 12px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 7px;
        background:
          linear-gradient(135deg, rgba(255,250,240,.72), rgba(240,226,201,.52));
      }

      .suspect-brief__statement p {
        margin: 0;
        color: #3c332b;
        font-size: 14px;
        font-weight: 800;
        line-height: 1.62;
        word-break: keep-all;
      }

      .suspect-alibi,
      .relationship-web {
        display: grid;
        gap: 9px;
        padding: 12px;
        border: 1px solid rgba(47,93,80,.14);
        border-radius: 7px;
        background: rgba(255,250,240,.58);
      }

      .suspect-alibi > span,
      .relationship-web > span {
        width: fit-content;
        padding: 4px 7px;
        border: 1px solid rgba(47,93,80,.18);
        border-radius: 5px;
        color: var(--green-deep);
        background: rgba(47,93,80,.08);
        font-size: 11px;
        font-weight: 900;
        line-height: 1;
      }

      .suspect-alibi strong {
        color: #171512;
        font-size: 15px;
        line-height: 1.3;
        word-break: keep-all;
      }

      .suspect-alibi p,
      .suspect-alibi small,
      .relationship-web small {
        margin: 0;
        color: #544a3d;
        font-size: 14px;
        font-weight: 800;
        line-height: 1.5;
        word-break: keep-all;
      }

      .suspect-alibi small {
        color: #7a6040;
      }

      .relationship-web > div {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
        gap: 8px;
      }

      .relationship-web article {
        display: grid;
        gap: 5px;
        min-width: 0;
        padding: 10px;
        border: 1px solid rgba(43,37,32,.1);
        border-radius: 6px;
        background: rgba(245,239,225,.72);
      }

      .relationship-web strong {
        color: #171512;
        font-size: 14px;
        line-height: 1.25;
        word-break: keep-all;
      }

      .relationship-web em {
        width: fit-content;
        padding: 3px 7px;
        border-radius: 999px;
        color: #fffaf0;
        background: var(--red);
        font-size: 11px;
        font-style: normal;
        font-weight: 900;
        line-height: 1;
      }

      .suspect-alibi.compact,
      .relationship-web.compact {
        padding: 10px;
      }

      .relationship-web.compact > div {
        grid-template-columns: 1fr;
      }

      .suspect-brief__chips {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        gap: 8px;
        align-items: start;
        padding: 10px;
        border: 1px dashed rgba(47,93,80,.18);
        border-radius: 7px;
        background: rgba(47,93,80,.05);
      }

      .suspect-brief__chips strong {
        color: #4f4538;
        font-size: 12.5px;
        line-height: 1.45;
        word-break: keep-all;
      }

      .statement-id {
        display: inline-block;
        margin-bottom: 4px;
        color: var(--red);
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .avatar {
        border-radius: 8px;
        box-shadow: inset 0 -7px 0 rgba(0,0,0,.14);
      }

      .board-layout {
        grid-template-columns: minmax(0, 1fr) minmax(300px, 370px);
      }

      .corkboard {
        min-height: 680px;
        border: 12px solid #704427;
        background:
          linear-gradient(45deg, rgba(255,255,255,.08) 25%, transparent 25% 50%, rgba(255,255,255,.08) 50% 75%, transparent 75%) 0 0 / 26px 26px,
          linear-gradient(180deg, #c4864e, #a9683b);
      }

      .mini-card {
        min-height: 116px;
        border: 1px solid rgba(23,21,18,.1);
        background: #fffaf0;
      }

      .mini-card.selected {
        outline: 0;
        border-color: var(--gold);
        box-shadow: 0 0 0 4px rgba(215,183,101,.6), 0 14px 22px rgba(0,0,0,.22);
      }

      .mini-card.solved {
        background:
          linear-gradient(90deg, rgba(31,93,74,.16) 0 5px, transparent 5px 100%),
          #fffaf0;
      }

      .mini-card.solved::after {
        content: "FILED";
        position: absolute;
        right: 8px;
        bottom: 8px;
        color: var(--green);
        font: 900 10px/1 "D2Coding", Consolas, monospace;
      }

      .thread-layer path {
        stroke: #8e1f1a;
        stroke-width: 1.1;
      }

      .insight-stack {
        color: var(--paper);
      }

      .insight-stack .empty-copy {
        color: rgba(242,234,216,.76);
      }

      .board-feedback {
        border: 1px solid rgba(215,183,101,.34);
        border-left: 5px solid var(--gold);
        background:
          linear-gradient(90deg, rgba(184,138,44,.18) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .board-feedback__head span,
      .board-feedback__row > span {
        color: #7a6040;
      }

      .board-feedback__head strong {
        color: #171512;
      }

      .board-feedback__row em {
        border: 1px solid rgba(31,93,74,.14);
        background: rgba(31,93,74,.08);
      }

      .board-feedback__row.focus em {
        border-color: rgba(16,61,49,.3);
        color: #fffaf0;
        background: linear-gradient(180deg, #2f775f, var(--green-deep));
      }

      .insight-card {
        color: var(--ink);
        background:
          linear-gradient(90deg, rgba(169,52,46,.12) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .insight-card.core {
        border-left-color: var(--gold);
      }

      .link-evidence {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-top: 12px;
        padding-right: 74px;
      }

      .link-evidence span {
        color: #fffaf0;
        background: var(--green-deep);
        border-radius: 999px;
        padding: 5px 8px;
        font: 900 12px/1 "D2Coding", Consolas, monospace;
      }

      .hint-card {
        color: var(--ink);
        background:
          linear-gradient(90deg, rgba(41,79,104,.14) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .hint-card.opened {
        background:
          linear-gradient(90deg, rgba(31,93,74,.18) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #f5f1e3, #dfe8d8);
      }

      .verdict-header,
      .reveal-card,
      .result-panel {
        color: var(--paper);
      }

      .verdict-header {
        padding: 26px;
        border: 1px solid rgba(215,183,101,.18);
        border-radius: 8px;
        background:
          linear-gradient(90deg, rgba(169,52,46,.5) 0 5px, transparent 5px 100%),
          rgba(17,23,19,.52);
        box-shadow: var(--shadow);
      }

      .verdict-header p {
        color: rgba(255,250,240,.75);
      }

      .verdict-block {
        background: linear-gradient(180deg, #fffaf0, #eadcc2);
      }

      .choice,
      .pick {
        border-radius: 7px;
        color: var(--green-deep);
      }

      .choice.active,
      .pick.active {
        border-color: var(--gold);
        background: rgba(215,183,101,.22);
        box-shadow: inset 0 0 0 1px rgba(184,138,44,.25);
      }

      .reveal-card,
      .result-panel {
        border: 1px solid rgba(215,183,101,.22);
        background:
          linear-gradient(90deg, rgba(169,52,46,.16) 0 6px, transparent 6px 100%),
          linear-gradient(180deg, #fffaf0, #e6d4b5);
        color: var(--ink);
      }

      .reveal-card .eyebrow,
      .result-panel .eyebrow {
        color: var(--red);
      }

      .reveal-card p,
      .result-panel p {
        color: #4f4538;
      }

      .result-stamp {
        display: inline-grid;
        place-items: center;
        gap: 8px;
        width: 150px;
        height: 150px;
        margin: 0 auto 16px;
        border: 3px solid var(--red);
        border-radius: 50%;
        color: var(--red);
        transform: rotate(-10deg);
      }

      .result-stamp span {
        font: 900 14px/1 "D2Coding", Consolas, monospace;
      }

      .score-ring {
        background: conic-gradient(var(--green) var(--score), rgba(23,21,18,.12) 0);
      }

      .modal-backdrop {
        background: rgba(9, 13, 11, .68);
      }

      .modal-sheet {
        border: 1px solid rgba(215,183,101,.24);
        background:
          linear-gradient(90deg, rgba(169,52,46,.14) 0 5px, transparent 5px 100%),
          #fffaf0;
      }

      .toast {
        border: 1px solid rgba(215,183,101,.26);
        background: var(--green-deep);
      }

      .investigation-compass {
        grid-column: 1 / -1;
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) 220px minmax(300px, .9fr) auto;
        gap: 14px;
        align-items: stretch;
        padding: 16px;
        border: 1px solid rgba(215,183,101,.22);
        border-radius: 8px;
        color: var(--paper);
        background:
          linear-gradient(90deg, rgba(215,183,101,.24) 0 4px, transparent 4px 100%),
          linear-gradient(135deg, rgba(13,19,16,.84), rgba(30,53,45,.78));
        box-shadow: var(--shadow);
      }

      .compass-main,
      .compass-metrics,
      .candidate-card,
      .compass-actions {
        min-width: 0;
      }

      .compass-main {
        display: grid;
        align-content: center;
        gap: 8px;
      }

      .compass-kicker,
      .status-pill,
      .map-node em {
        font: 900 11px/1 "D2Coding", Consolas, monospace;
        letter-spacing: 0;
      }

      .compass-kicker {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        color: var(--gold-bright);
      }

      .compass-main h2 {
        margin: 0;
        font-size: clamp(24px, 3vw, 36px);
        line-height: 1.08;
        word-break: keep-all;
      }

      .compass-main p {
        margin: 0;
        color: rgba(255,250,240,.76);
        line-height: 1.62;
      }

      .compass-progress {
        height: 7px;
        overflow: hidden;
        border-radius: 999px;
        background: rgba(242,234,216,.14);
      }

      .compass-progress span {
        display: block;
        height: 100%;
        border-radius: inherit;
        background: linear-gradient(90deg, var(--gold), var(--sage));
      }

      .compass-metrics {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
      }

      .compass-metrics span {
        display: grid;
        place-items: center;
        min-height: 86px;
        padding: 10px 8px;
        border: 1px solid rgba(242,234,216,.13);
        border-radius: 8px;
        color: rgba(255,250,240,.72);
        text-align: center;
        background: rgba(242,234,216,.08);
        font-weight: 800;
      }

      .compass-metrics strong {
        color: #fffaf0;
        font-size: 30px;
        line-height: 1;
      }

      .compass-candidates {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        scrollbar-width: none;
      }

      .compass-candidates::-webkit-scrollbar {
        display: none;
      }

      .candidate-card {
        position: relative;
        display: grid;
        justify-items: start;
        gap: 7px;
        min-height: 118px;
        padding: 13px;
        border: 1px solid rgba(242,234,216,.16);
        border-radius: 8px;
        color: var(--paper);
        text-align: left;
        background: rgba(242,234,216,.08);
      }

      .candidate-card.primary {
        border-color: rgba(227,181,5,.72);
        background:
          linear-gradient(90deg, rgba(201,162,39,.2) 0 4px, transparent 4px 100%),
          rgba(242,234,216,.1);
        box-shadow: inset 0 0 0 1px rgba(227,181,5,.18);
      }

      .candidate-card.empty {
        grid-column: 1 / -1;
        cursor: default;
      }

      .candidate-card strong {
        color: #fffaf0;
        line-height: 1.25;
        word-break: keep-all;
      }

      .candidate-card small {
        color: rgba(255,250,240,.68);
        line-height: 1.45;
      }

      .status-pill {
        display: inline-flex;
        align-items: center;
        min-height: 22px;
        padding: 4px 7px;
        border-radius: 999px;
        color: #171512;
        background: var(--gold-bright);
      }

      .compass-actions {
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 8px;
      }

      .investigation-compass .secondary-action {
        color: #171512;
        background: rgba(255,250,240,.86);
      }

      .investigation-compass .secondary-action:hover {
        background: #fffaf0;
      }

      .rail-panel.direction {
        background:
          linear-gradient(90deg, rgba(201,162,39,.26) 0 4px, transparent 4px 100%),
          linear-gradient(180deg, #fffaf0, #e7d2ad);
      }

      .map-node {
        isolation: isolate;
      }

      .map-node.available {
        border-color: rgba(201,162,39,.56);
        box-shadow: 0 16px 26px rgba(43,37,32,.18), inset 0 0 0 1px rgba(201,162,39,.2);
      }

      .map-node.complete,
      .map-node.visited {
        border-color: var(--green);
        background: linear-gradient(180deg, #edf5ed, #d8e5d7);
      }

      .map-node.complete::after,
      .map-node.visited::after {
        background: var(--green);
      }

      .map-node.next {
        border-color: var(--gold-bright);
        transform: translate(-50%, -50%);
        box-shadow: 0 22px 34px rgba(43,37,32,.22), 0 0 0 4px rgba(227,181,5,.18);
      }

      .map-node.next:hover {
        transform: translate(-50%, -50%);
      }

      .map-node.next::before {
        content: "";
        position: absolute;
        inset: -4px;
        z-index: -1;
        border: 1px solid rgba(227,181,5,.42);
        border-radius: 12px;
        pointer-events: none;
      }

      .map-node.locked::after {
        background: rgba(23,21,18,.34);
      }

      .map-node em {
        display: inline-flex;
        align-items: center;
        min-height: 20px;
        padding: 4px 6px;
        border-radius: 999px;
        color: #fffaf0;
        background: var(--green-deep);
        font-style: normal;
      }

      .map-node.next em {
        color: #171512;
        background: var(--gold-bright);
      }

      .map-node.locked em {
        background: rgba(23,21,18,.45);
      }

      .map-notes span {
        display: grid;
        gap: 5px;
      }

      .map-notes span strong {
        color: var(--gold-bright);
        font: 900 11px/1 "D2Coding", Consolas, monospace;
      }

      .map-notes .available {
        border-color: rgba(227,181,5,.26);
        background: rgba(201,162,39,.12);
      }

      @media (max-width: 1040px) {
        .setup-screen {
          grid-template-columns: 1fr;
        }

        .setup-visual {
          min-height: 54svh;
        }

        .dossier-desk {
          min-height: 520px;
        }

        .dossier-art-frame {
          min-height: auto;
          width: min(720px, 100%);
        }

        .hub,
        .hub-header,
        .investigation-compass,
        .suspect-stage,
        .board-layout {
          grid-template-columns: 1fr;
        }

        .hub-rail {
          position: static;
          order: -1;
        }

        .hub-header {
          order: -3;
        }

        .tabbar {
          order: -2;
        }

        .investigation-compass {
          order: -2;
        }

        .compass-actions {
          flex-direction: row;
          justify-content: flex-start;
          flex-wrap: wrap;
        }

        .briefing-dossier {
          justify-self: start;
        }
      }

      @media (max-width: 680px) {
        .page-pad {
          padding: 116px 12px 30px;
        }

        .topbar {
          min-height: auto;
        }

        .topbar__stats span,
        .topbar__stats button {
          min-height: 40px;
        }

        .setup-panel::before,
        .setup-panel::after {
          display: none;
        }

        .setup-panel h1 {
          font-size: clamp(42px, 15vw, 62px);
        }

        .dossier-desk {
          min-height: 420px;
        }

        .dossier-art-frame {
          min-height: auto;
          width: 100%;
        }

        .dossier-art-caption {
          left: 14px;
          right: 14px;
          bottom: 14px;
          align-items: flex-end;
        }

        .dossier-art-caption strong {
          max-width: 62%;
          font-size: 17px;
        }

        .file-back {
          left: 2%;
          width: 52%;
        }

        .desk-photo {
          right: 0;
          width: 42%;
        }

        .file-main {
          left: 12%;
          width: 72%;
          min-height: 46%;
          padding: 42px 22px 22px;
        }

        .file-main h2 {
          font-size: 32px;
        }

        .file-main h2 span {
          white-space: normal;
        }

        .desk-evidence {
          width: 136px;
          min-height: 84px;
          padding: 12px;
        }

        .case-seal {
          width: 84px;
          height: 84px;
          right: 8%;
        }

        .briefing-hero {
          grid-template-columns: 1fr;
        }

        .briefing-dossier {
          width: 150px;
        }

        .hub-header,
        .investigation-compass,
        .panel-section,
        .map-stage,
        .suspect-stage,
        .board-stage,
        .briefing-list {
          padding: 14px;
        }

        .case-overview {
          margin: 8px 14px 16px;
        }

        .case-overview__hero {
          grid-template-columns: 1fr;
        }

        .case-trophy-mark {
          width: 42px;
        }

        .case-metric-grid,
        .case-flow {
          grid-template-columns: 1fr;
        }

        .case-flow::before {
          left: 18px;
          right: auto;
          top: 16px;
          bottom: 16px;
          width: 1px;
          height: auto;
        }

        .case-flow-step {
          padding: 10px 10px 10px 58px;
        }

        .case-flow-step > span {
          top: 10px;
          left: 10px;
        }

        .lock-evidence {
          margin: 8px 14px 16px;
        }

        .lock-scene,
        .lock-finding-grid,
        .key-compare-grid {
          grid-template-columns: 1fr;
        }

        .display-case-diagram {
          min-height: 128px;
        }

        .lock-summary {
          padding: 12px;
        }

        .key-card {
          padding-left: 36px;
        }

        .floor-evidence {
          margin: 8px 14px 16px;
        }

        .floor-scene,
        .floor-finding-grid {
          grid-template-columns: 1fr;
        }

        .lobby-floor-map {
          min-height: 142px;
        }

        .floor-display-case {
          right: 16px;
          width: 96px;
        }

        .floor-distance {
          right: 20px;
          min-width: 100px;
          font-size: 10px;
        }

        .footprint-trail {
          left: 58px;
          right: 88px;
          gap: 3px;
        }

        .glove-marker {
          left: 14px;
          bottom: 9px;
        }

        .schedule-evidence {
          margin: 8px 14px 16px;
        }

        .schedule-evidence::before {
          left: 62px;
        }

        .schedule-slot {
          grid-template-columns: 54px minmax(0, 1fr);
          gap: 18px;
          padding-right: 0;
        }

        .schedule-slot::before {
          left: 58px;
        }

        .schedule-slot.emphasis {
          margin-left: -6px;
          padding-left: 6px;
        }

        .schedule-time {
          font-size: 13px;
        }

        .schedule-detail strong {
          font-size: 14px;
        }

        .evidence-card.compact .schedule-evidence {
          grid-template-columns: 1fr;
        }

        .schedule-slot {
          gap: 12px;
          padding: 9px;
        }

        .cctv-evidence {
          margin: 8px 14px 16px;
        }

        .cctv-signal {
          grid-template-columns: 1fr;
          justify-items: start;
          gap: 7px;
        }

        .cctv-signal strong {
          text-align: left;
        }

        .cctv-log-grid {
          grid-template-columns: 1fr;
        }

        .evidence-visual {
          margin: 8px 14px 16px;
        }

        .evidence-visual__summary strong {
          font-size: 14px;
        }

        .visual-route-line {
          left: 24px;
          right: 24px;
          top: 38px;
        }

        .visual-route-nodes,
        .visual-route-markers,
        .visual-artifact.object,
        .visual-artifact.comparison,
        .visual-timeline,
        .evidence-visual__points {
          grid-template-columns: 1fr;
        }

        .visual-doc-row {
          grid-template-columns: 1fr;
          align-items: start;
        }

        .visual-pair {
          grid-template-columns: 1fr;
        }

        .visual-pair svg {
          justify-self: center;
          transform: rotate(90deg);
        }

        .suspect-brief__file {
          grid-template-columns: auto minmax(0, 1fr);
        }

        .suspect-brief__meta {
          grid-column: 1 / -1;
          flex-direction: row;
          align-items: center;
          flex-wrap: wrap;
          justify-content: flex-start;
        }

        .suspect-brief__chips {
          grid-template-columns: 1fr;
        }

        .compass-main h2 {
          font-size: 27px;
        }

        .compass-main p {
          font-size: 14px;
          line-height: 1.55;
        }

        .compass-metrics {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 6px;
        }

        .compass-metrics span {
          min-height: 64px;
          padding: 8px 5px;
          font-size: 12px;
        }

        .compass-metrics strong {
          font-size: 24px;
        }

        .compass-candidates {
          display: flex;
          gap: 8px;
          overflow-x: auto;
          padding-bottom: 3px;
          scroll-snap-type: x proximity;
        }

        .candidate-card {
          flex: 0 0 168px;
          min-height: 112px;
          scroll-snap-align: start;
        }

        .candidate-card.empty {
          flex-basis: 100%;
        }

        .map-board {
          min-height: 760px;
        }

        .map-node {
          width: 134px;
          min-height: 96px;
          padding: 9px;
        }

        .evidence-grid {
          grid-template-columns: 1fr;
        }

        .evidence-card {
          transform: none;
        }

        .evidence-card__head {
          display: grid;
        }

        .tag-row {
          justify-content: flex-start;
        }

        .corkboard {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          min-height: 620px;
          padding: 12px;
        }

        .mini-card {
          min-height: 122px;
        }

        .link-evidence {
          padding-right: 0;
        }
      }
    `}</style>
  );
}

export default App;
