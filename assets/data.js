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
