/* 공통 머리말·꼬리말, 메뉴, 소식·자료 목록 그리기 */
(function () {
  var MENU = [
    ["about.html", "협회소개"], ["smr.html", "해양 SMR"], ["trends.html", "정책·동향"], ["imno.html", "IMNO"], ["industry.html", "기업 참여"],
    ["gov.html", "정부·공공"], ["members.html", "회원"], ["news.html", "소식"], ["contact.html", "문의"]
  ];
  var MORE = [["business.html", "주요사업"], ["resources.html", "자료실"], ["join.html", "회원가입"], ["articles.html", "정관"]];
  var btn_label;
  var here = location.pathname.split("/").pop() || "index.html";
  if (here === "articles.html" || here === "business.html") here = "about.html";
  if (here === "resources.html") here = "news.html";
  if (here === "imo.html" || here === "rules.html") here = "trends.html";
  if (here === "reactors.html") here = "smr.html";
  if (here === "join.html") here = "members.html";
  var EN = document.documentElement.lang === "en";
  document.documentElement.classList.add("js");
  var TAG = { notice: ["공지", ""], event: ["행사", "event"], press: ["보도", "press"] };
  var CAT = { assoc: "협회 문서", tech: "기술", intl: "국제동향" };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function val(k) { return SITE[k] ? esc(SITE[k]) : '<span class="tbd">[확인 필요]</span>'; }
  function brand() {
    return '<a class="brand" href="index.html"><img src="assets/logo.svg" alt=""><span><b>' + esc(SITE.nameKo).replace("SMR", '<span class="smr">SMR</span>') +
      '</b><small>' + esc(SITE.nameEn).replace("KSMRA", '<span class="ka">K</span><span class="smr">SMR</span><span class="ka">A</span>') + '</small></span></a>';
  }

  /* header */
  var h = document.getElementById("site-header");
  if (h) {
    var items = MENU.map(function (m) {
      return '<li><a href="' + m[0] + '"' + (m[0] === here ? ' aria-current="page"' : "") + ">" + m[1] + "</a></li>";
    }).join("");
    h.className = "site-header";
    h.innerHTML = '<a class="skip" href="#main">본문 바로가기</a><div class="wrap">' + brand() +
      '<button class="menu-btn" aria-label="메뉴 열기" aria-expanded="false" aria-controls="gnb">☰</button>' +
      '<nav class="gnb" id="gnb" aria-label="주 메뉴"><ul>' + items +
      '<li><details class="lang-menu"><summary aria-label="언어 선택 Language"><span aria-hidden="true">🌐</span> KO</summary><ul><li><a href="./" aria-current="true">한국어</a></li><li><a href="en/" lang="en">English</a></li><li><a href="zh/" lang="zh">中文</a></li><li><a href="ja/" lang="ja">日本語</a></li><li><a href="vi/" lang="vi">Tiếng Việt</a></li><li><a href="ar/" lang="ar">العربية</a></li><li><a href="fr/" lang="fr">Français</a></li><li><a href="es/" lang="es">Español</a></li></ul></details></li><li><a class="cta" href="join.html">회원가입</a></li></ul></nav></div><i class="progress" aria-hidden="true"></i>';
    if (EN) {
      h.querySelector(".gnb ul").innerHTML = '<li><a href="#about">Purpose</a></li><li><a href="#work">Our work</a></li><li><a href="#contact">Contact</a></li><li><a class="lang" href="index.html" lang="ko">한국어</a></li>';
      h.querySelector(".skip").textContent = "Skip to content";
      btn_label = "Open menu";
    }
    var btn = h.querySelector(".menu-btn"), nav = h.querySelector(".gnb");
    if (EN) btn.setAttribute("aria-label", btn_label);
    function close() { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.textContent = "☰"; }
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    var lm = h.querySelector(".lang-menu");
    if (lm) document.addEventListener("click", function (e) { if (!lm.contains(e.target)) lm.open = false; });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { close(); btn.focus(); } });
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "✕" : "☰";
    });
  }

  /* footer */
  var f = document.getElementById("site-footer");
  if (f) {
    var row = function (label, key) { return SITE[key] ? "<dt>" + label + "</dt><dd>" + esc(SITE[key]) + "</dd>" : ""; };
    f.className = "site-footer";
    f.innerHTML = '<div class="wrap"><div class="top"><div>' + brand() + "<dl>" +
      (EN ? '<dt>Email</dt><dd>' + esc(SITE.email) + '</dd><dt>Phone</dt><dd>+82-51-410-4661</dd>'
          : row("이사장(내정)", "chair") + row("주소", "address") + row("전화", "tel") + row("팩스", "fax") + row("이메일", "email") + row("고유번호", "regNo")) +
      "</dl></div>" + (EN ? "" : '<nav aria-label="하단 메뉴">' + MENU.concat(MORE).map(function (m) { return '<a href="' + m[0] + '">' + m[1] + "</a>"; }).join("") +
      '</nav>') +
      '</div><p class="copy">© ' + new Date().getFullYear() + " " + esc(EN ? SITE.nameEn : SITE.nameKo) + '. All rights reserved. · <a href="privacy.html">' + (EN ? "Privacy (Korean)" : "개인정보처리방침") + "</a></p></div>";
  }

  /* 기본정보 채우기: <span data-site="address"></span> */
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var k = el.getAttribute("data-site"), tr = el.closest("tr");
    if (!SITE[k] && tr) { tr.hidden = true; return; }
    el.innerHTML = val(k);
  });
  document.querySelectorAll("[data-map]").forEach(function (a) {
    var q = encodeURIComponent("부산광역시 영도구 태종로 727");
    a.href = a.getAttribute("data-map") === "naver" ? "https://map.naver.com/p/search/" + q : "https://map.kakao.com/link/search/" + q;
  });
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    b.addEventListener("click", function () {
      var done = function (t) { var old = b.getAttribute("data-label") || b.textContent; b.setAttribute("data-label", old); b.textContent = t; setTimeout(function () { b.textContent = old; }, 1600); };
      navigator.clipboard.writeText(SITE[b.getAttribute("data-copy")]).then(function () { done("복사했습니다"); }, function () { done("복사 실패"); });
    });
  });

  /* 소식 목록: <ul class="list" data-news="3"></ul> */
  document.querySelectorAll("[data-news]").forEach(function (ul) {
    var n = parseInt(ul.getAttribute("data-news"), 10) || NEWS.length;
    var detail = ul.hasAttribute("data-detail");
    var rows = NEWS.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, n);
    ul.innerHTML = rows.map(function (r, i) {
      var t = TAG[r.type] || TAG.notice;
      var inner = '<span class="tag ' + t[1] + '">' + t[0] + '</span><span class="t">' + esc(r.title) +
        '</span><span class="date">' + r.date.replace(/-/g, ".") + "</span>";
      if (detail) {
        return '<li id="news-' + i + '"><details' + (location.hash === "#news-" + i ? " open" : "") + '><summary class="row">' + inner +
          '</summary><p class="news-body">' + esc(r.body) + "</p></details></li>";
      }
      return '<li><a href="news.html#news-' + i + '">' + inner + "</a></li>";
    }).join("");
  });

  /* 자료실 + 분류 필터 */
  var rl = document.getElementById("res-list");
  if (rl) {
    var draw = function (cat) {
      var rows = RESOURCES.filter(function (r) { return cat === "all" || r.cat === cat; });
      rl.innerHTML = rows.length ? rows.map(function (r) {
        var ext = /^https?:/.test(r.url);
        var right = '<a class="date" href="' + esc(r.url) + '"' + (ext ? ' target="_blank" rel="noopener">원문 ↗' : ">보기 →") + "</a>";
        return '<li><div class="row"><span class="tag press">' + CAT[r.cat] + '</span><span class="t">' + esc(r.title) +
          "</span>" + right + "</div></li>";
      }).join("") : '<li><div class="row"><span></span><span class="t" style="color:var(--muted)">등록된 자료가 없습니다.</span></div></li>';
    };
    document.querySelectorAll(".filters button").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true");
        draw(b.getAttribute("data-cat"));
      });
    });
    draw("all");
  }

  /* 메일 프로그램으로 보내기 */
  function mail(subject, body, msgId) {
    var url = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    location.href = url;
    var msg = document.getElementById(msgId);
    msg.className = "msg ok"; msg.style.display = "block";
    msg.textContent = "메일 창이 열리면 [보내기]를 눌러야 접수됩니다. 열리지 않으면 " + SITE.email + " 으로 직접 보내 주십시오.";
  }
  var form = document.getElementById("contact-form");
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    mail("[홈페이지 문의] " + d.get("type") + " - " + d.get("name"),
      "이름: " + d.get("name") + "\n소속: " + d.get("org") + "\n회신 이메일: " + d.get("email") + "\n문의 유형: " + d.get("type") + "\n\n" + d.get("body"), "form-msg");
  });
  var jf = document.getElementById("join-form");
  if (jf) {
    jf.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(jf), keys = [];
      d.forEach(function (_, k) { if (keys.indexOf(k) < 0) keys.push(k); });
      mail("[회원가입 신청] " + d.get("회원 구분") + " - " + d.get("성명·단체명"),
        keys.map(function (k) { return k + ": " + d.getAll(k).join(", "); }).join("\n") + "\n\n개인정보 수집·이용에 동의합니다.", "join-msg");
    });
    document.getElementById("print-btn").addEventListener("click", function () { window.print(); });
  }

  /* 개념도 번호 선택 */
  var hots = document.querySelectorAll(".hot");
  function pick(g) {
    var i = g.getAttribute("data-i");
    hots.forEach(function (x) { x.classList.toggle("on", x === g); x.setAttribute("aria-pressed", x === g); });
    document.querySelectorAll(".diagram-info > div").forEach(function (p) { p.hidden = p.getAttribute("data-p") !== i; });
  }
  hots.forEach(function (g) {
    g.addEventListener("click", function () { pick(g); });
    g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(g); } });
  });
  if (hots.length) pick(hots[0]);

  /* 읽기 진행선, 맨 위로 */
  var bar = document.querySelector(".progress");
  var top = document.createElement("button");
  top.type = "button"; top.className = "to-top"; top.textContent = "↑"; top.setAttribute("aria-label", EN ? "Back to top" : "맨 위로");
  top.addEventListener("click", function () { window.scrollTo({ top: 0 }); });
  document.body.appendChild(top);
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
    top.classList.toggle("show", scrollY > 600);
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* 화면에 들어올 때 부드럽게 나타내기 (이미 보이는 것은 그대로) */
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("wait"); io.observe(el); }
    });
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) document.querySelectorAll(".hero svg").forEach(function (s) { if (s.pauseAnimations) s.pauseAnimations(); });

  /* 일반 신청 양식 (참여 의향서·협력 요청) */
  document.querySelectorAll("form[data-subject]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(f), lines = [];
      d.forEach(function (v, k) { lines.push(k + ": " + v); });
      var msg = f.querySelector(".msg"); msg.id = msg.id || "m-" + Math.random().toString(36).slice(2);
      mail(f.getAttribute("data-subject") + " " + d.get(f.getAttribute("data-key")), lines.join("\n") + "\n\n개인정보 수집·이용에 동의합니다.", msg.id);
    });
  });

  /* 공급망 지도 */
  var cb = document.querySelectorAll(".chain-btn");
  cb.forEach(function (b) {
    b.addEventListener("click", function () {
      cb.forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
      document.querySelectorAll(".chain-panel > div").forEach(function (p) { p.hidden = p.getAttribute("data-p") !== b.getAttribute("data-c"); });
      var panel = document.querySelector(".chain-panel");
      if (innerWidth <= 860) panel.scrollIntoView({ block: "nearest" });
    });
  });
  document.querySelectorAll("[data-pick]").forEach(function (a) {
    a.addEventListener("click", function () { var s = document.getElementById("i-area"); if (s) s.value = a.getAttribute("data-pick"); });
  });

  /* 준비도 자가진단 */
  var cf = document.getElementById("check-form");
  if (cf) cf.addEventListener("change", function () {
    var n = cf.querySelectorAll("fieldset").length, done = cf.querySelectorAll("input:checked"), out = document.getElementById("check-result");
    if (done.length < n) { out.innerHTML = "<p>" + done.length + " / " + n + " 문항 응답</p>"; return; }
    var sum = 0; done.forEach(function (i) { sum += +i.value; });
    var r = sum >= 8 ? ["참여 단계", "가진 실적이 많습니다. 적용할 분야를 정하고 공동연구·실증 참여를 검토해 보십시오."]
          : sum >= 4 ? ["준비 단계", "기반이 있습니다. 부족한 품질보증·인증 항목을 확인하고 협력 상대를 찾아보십시오."]
          : ["이해 단계", "먼저 공급망 지도에서 관련 분야를 고르고, 적용 규정과 시장 일정을 학습하는 것부터 권합니다."];
    out.innerHTML = '<div class="meter"><i style="width:' + Math.round(sum / (2 * n) * 100) + '%"></i></div><h3>' + r[0] + "</h3><p>" + r[1] + '</p><a class="btn btn-navy sm" href="#apply">참여 의향서 작성</a>';
  });

  /* 정책·동향 연표 */
  var tl = document.getElementById("trend-list");
  if (tl && typeof TRENDS !== "undefined") {
    var NAME = { policy: "국내 정책", intl: "국제 규범", industry: "산업·기술" };
    var show = function (c) {
      tl.innerHTML = TRENDS.filter(function (t) { return c === "all" || t.cat === c; })
        .sort(function (a, b) { return b.date.localeCompare(a.date); })
        .map(function (t) {
          return "<li><b>" + t.date.replace("-", ". ") + '. <span class="tag press">' + NAME[t.cat] + "</span></b>" + esc(t.title) +
            ' <a class="ln" href="' + esc(t.url) + '" target="_blank" rel="noopener">출처: ' + esc(t.src) + " ↗</a></li>";
        }).join("");
    };
    document.querySelectorAll("[data-t]").forEach(function (b) {
      b.addEventListener("click", function () {
        document.querySelectorAll("[data-t]").forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
        show(b.getAttribute("data-t"));
      });
    });
    show("all");
  }
})();
