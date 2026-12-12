/* 공통 머리말·꼬리말, 메뉴, 소식·자료 목록 그리기 */
(function () {
  var MENU = [
    ["about.html", "협회소개"], ["business.html", "주요사업"], ["members.html", "회원"],
    ["news.html", "협회소식"], ["resources.html", "자료실"], ["contact.html", "문의"]
  ];
  var here = location.pathname.split("/").pop() || "index.html";
  if (here === "articles.html") here = "about.html";
  var TAG = { notice: ["공지", ""], event: ["행사", "event"], press: ["보도", "press"] };
  var CAT = { policy: "정책", tech: "기술", intl: "국제동향" };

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
      '<li><a class="cta" href="members.html#join">회원가입 안내</a></li></ul></nav></div>';
    var btn = h.querySelector(".menu-btn"), nav = h.querySelector(".gnb");
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "✕" : "☰";
    });
  }

  /* footer */
  var f = document.getElementById("site-footer");
  if (f) {
    f.className = "site-footer";
    f.innerHTML = '<div class="wrap"><div class="top"><div>' + brand() +
      "<dl><dt>이사장</dt><dd>" + esc(SITE.chair) + "</dd><dt>주소</dt><dd>" + val("address") +
      "</dd><dt>전화</dt><dd>" + val("tel") + "</dd><dt>이메일</dt><dd>" + val("email") +
      "</dd><dt>고유번호</dt><dd>" + val("regNo") + "</dd></dl></div>" +
      '<nav aria-label="하단 메뉴">' + MENU.map(function (m) { return '<a href="' + m[0] + '">' + m[1] + "</a>"; }).join("") +
      '</nav></div><p class="copy">© ' + new Date().getFullYear() + " " + esc(SITE.nameKo) + ". All rights reserved.</p></div>";
  }

  /* 기본정보 채우기: <span data-site="address"></span> */
  document.querySelectorAll("[data-site]").forEach(function (el) { el.innerHTML = val(el.getAttribute("data-site")); });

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
        return '<li><details><summary class="row" style="cursor:pointer;list-style:none">' + inner +
          '</summary><p style="padding:4px 6px 22px 112px;color:var(--muted)">' + esc(r.body) + "</p></details></li>";
      }
      return '<li><a href="news.html">' + inner + "</a></li>";
    }).join("");
  });

  /* 자료실 + 분류 필터 */
  var rl = document.getElementById("res-list");
  if (rl) {
    var draw = function (cat) {
      var rows = RESOURCES.filter(function (r) { return cat === "all" || r.cat === cat; });
      rl.innerHTML = rows.length ? rows.map(function (r) {
        var right = r.file ? '<a class="tag" href="files/' + encodeURI(r.file) + '" download>내려받기</a>' : '<span class="date">준비 중</span>';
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

  /* 문의 양식: 메일 프로그램으로 보내기 (정식 오픈 시 폼 서비스로 교체) */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("form-msg");
      if (!SITE.email) {
        msg.style.display = "block";
        msg.textContent = "협회 대표 이메일이 아직 등록되지 않아 보낼 수 없습니다. (assets/data.js의 email 항목을 채워 주세요)";
        return;
      }
      var d = new FormData(form);
      var body = "이름: " + d.get("name") + "\n소속: " + d.get("org") + "\n회신 이메일: " + d.get("email") +
        "\n문의 유형: " + d.get("type") + "\n\n" + d.get("body");
      location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent("[홈페이지 문의] " + d.get("type") + " - " + d.get("name")) +
        "&body=" + encodeURIComponent(body);
    });
  }
})();
