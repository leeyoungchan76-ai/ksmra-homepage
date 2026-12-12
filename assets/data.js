/* ==========================================================
   협회 기본정보·소식·자료 목록 — 내용 수정은 이 파일에서만 하면 됩니다.
   값이 확정되지 않은 칸은 "" (빈칸)으로 두면 사이트에 [확인 필요]가 노란색으로 표시됩니다.
   ========================================================== */
var SITE = {
  nameKo: "한국해양SMR산업발전협회",
  nameEn: "Korea SMR Association for Maritime Industry (KSMRA)",
  chair: "이영찬",
  address: "부산광역시 영도구 태종로 727, 국립한국해양대학교 해사대학 신관 363호",
  tel: "051-410-4661",
  fax: "",
  email: "ksmra@naver.com",  // 문의 양식이 이 주소로 메일 창을 엽니다
  regNo: "",          // 고유번호 또는 사업자등록번호
  founded: ""         // 예: "2027년 1월"
};

/* 협회소식: type은 notice(공지) / event(행사) / press(보도) */
var NEWS = [
  { type: "notice", date: "2026-12-12", title: "한국해양SMR산업발전협회 홈페이지를 개설합니다",
    body: "해양 SMR 산업 발전을 위한 정보 교류와 회원 소통의 창구로 홈페이지를 열었습니다. 협회 소식과 자료를 이곳에서 안내하겠습니다." },
  { type: "notice", date: "2026-12-12", title: "창립 회원사(기업·기관) 참여 안내",
    body: "창립 회원으로 참여를 희망하는 기업·대학·연구기관은 문의 페이지를 통해 연락해 주시기 바랍니다. 세부 회원 기준과 회비는 정관 확정 후 공지합니다." },
  { type: "event", date: "2026-12-12", title: "창립총회 개최 예정 안내 (일정 추후 공지)",
    body: "창립총회 일시와 장소는 확정되는 대로 이 게시판에 공지합니다." }
];

/* 자료실: cat은 assoc(협회 문서) / tech(기술) / intl(국제동향), url은 페이지 주소 또는 파일 경로(files/…) */
var RESOURCES = [
  { cat: "assoc", title: "정관(초안) 전문", url: "articles.html" },
  { cat: "assoc", title: "회원가입 신청서 (작성·인쇄)", url: "join.html" },
  { cat: "tech",  title: "해양 SMR 바로 알기 — 개념과 추진선 구조", url: "smr.html" },
  { cat: "intl",  title: "IMO, 원자력 상선 안전코드 개정 착수 합의 (SAFETY4SEA, 영문)", url: "https://safety4sea.com/imo-agrees-to-revision-of-regulations-for-nuclear-powered-ships/" },
  { cat: "intl",  title: "IAEA ATLAS 이니셔티브 출범 (American Nuclear Society, 영문)", url: "https://www.ans.org/news/2026-08-31/article-8353/" }
];

/* 정책·동향 연표: cat은 policy(국내 정책) / intl(국제 규범) / industry(산업·기술). date는 "연-월" */
var TRENDS = [
  { date: "2026-08", cat: "intl", title: "미국 해사청(MARAD)과 CORE POWER가 미국 국적 원자력 추진 상선단의 상업·산업·규제 체계를 위한 협력각서를 체결했습니다. 조달 계약이나 예산 약정은 아니며, 업체는 2028년 이후 첫 건조를 목표로 합니다.", src: "Smart Maritime Network", url: "https://smartmaritimenetwork.com/2026/08/25/agreement-signed-for-us-flagged-nuclear-powered-merchant-ships/" },
  { date: "2026-04", cat: "policy", title: "과학기술정보통신부 'SMR 선박 기업 간담회'에서 정부와 기업이 민관합동 SMR 선박 추진단을 조속히 구성하기로 합의했습니다.", src: "뉴시스", url: "https://www.newsis.com/view/NISX20260429_0003611007" },
  { date: "2025-12", cat: "industry", title: "중국 장난(江南)조선소가 25,000TEU급 토륨 용융염원자로 컨테이너선을 설계 중이라고 밝혔습니다. 건조 착수는 약 10년 뒤로 예상했습니다.", src: "Interesting Engineering", url: "https://interestingengineering.com/transportation/china-plans-worlds-first-nuclear-cargo-ship" },
  { date: "2026-12", cat: "intl", title: "IMO 제112차 해사안전위원회(12. 14.~18.)에 원자력 상선 안전코드 개정 관련 제안과 IAEA 협력(ATLAS) 현황이 안건으로 올라 있습니다.", src: "Hellenic Shipping News", url: "https://www.hellenicshippingnews.com/what-to-expect-imo-maritime-safety-committee-msc-112-14-18-december-2026/" },
  { date: "2026-09", cat: "policy", title: "「소형모듈원자로 개발 촉진 및 지원에 관한 특별법」과 시행령이 9월 11일부터 시행됐습니다.", src: "대한민국 정책브리핑", url: "https://www.korea.kr/news/policyNewsView.do?newsId=148971747" },
  { date: "2026-05", cat: "intl", title: "미국 교통부·해사청이 상업용 원자력 추진선 SMR 이니셔티브를 발표했습니다.", src: "더구루", url: "https://www.theguru.co.kr/news/article.html?no=102938" },
  { date: "2026-08", cat: "policy", title: "정부가 2035년까지 SMR 선박 종합설계를 완료하고 건조에 착수한다는 목표를 밝혔습니다.", src: "뉴시스", url: "https://www.newsis.com/view/NISX20260826_0003762979" },
  { date: "2026-08", cat: "intl", title: "IAEA가 해양 원자력 국제협력체 ATLAS를 출범시켰고, 우리나라는 과학기술정보통신부 대표단이 참석했습니다.", src: "American Nuclear Society", url: "https://www.ans.org/news/2026-08-31/article-8353/" },
  { date: "2026-07", cat: "industry", title: "한국원자력연구원·선박해양플랜트연구소·삼성중공업의 용융염원자로 추진 컨테이너선 개념설계가 미국선급(ABS) 기본승인을 받았습니다.", src: "아시아경제", url: "https://view.asiae.co.kr/article/2026071608381234381" },
  { date: "2026-06", cat: "industry", title: "HD현대가 영국선급(LR)에서 용융염원자로 추진 자동차운반선 개념설계 기본인증을 받았습니다.", src: "헤럴드경제", url: "https://biz.heraldcorp.com/article/10764110" },
  { date: "2026-11", cat: "intl", title: "로이드선급(LR)이 원자력을 결합한 선박·해양구조물의 선급규칙을 발행했습니다.", src: "LR 발표", url: "rules.html#lr" },
  { date: "2026-08", cat: "intl", title: "IAEA가 해상 원자력 국제 이니셔티브 ATLAS를 출범시켰고 25개국이 지지를 밝혔습니다.", src: "IAEA·ANS", url: "rules.html#iaea" },
  { date: "2026-05", cat: "intl", title: "IMO 제111차 해사안전위원회가 원자력 코드 개정 작업계획을 승인하고, 보안 위험을 범위에 넣을지 논의했습니다.", src: "협회 정리(MSC 111/22)", url: "imo.html#msc111" },
  { date: "2026-01", cat: "intl", title: "IMO 선박설계·건조 전문위원회(SDC 12)가 원자력 코드 개정 작업계획 초안에 합의하고 통신작업반을 설치했습니다.", src: "IMO 회의 요약", url: "https://www.imo.org/en/mediacentre/meetingsummaries/pages/sdc-12.aspx" },
  { date: "2026-02", cat: "policy", title: "「소형모듈원자로 개발 촉진 및 지원에 관한 특별법」이 국회를 통과했습니다.", src: "네이트 뉴스", url: "https://news.nate.com/view/20260212n32336" },
  { date: "2025-06", cat: "intl", title: "IMO 제110차 해사안전위원회가 원자력 상선 안전코드 개정 착수에 합의했습니다.", src: "SAFETY4SEA", url: "https://safety4sea.com/imo-agrees-to-revision-of-regulations-for-nuclear-powered-ships/" }
];
