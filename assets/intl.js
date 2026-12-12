/* 외국어 페이지 동작 */
(function () {
  var h = document.querySelector(".site-header"), nav = h.querySelector(".gnb"), btn = h.querySelector(".menu-btn"), lm = h.querySelector(".lang-menu");
  function close() { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); btn.textContent = "☰"; }
  btn.addEventListener("click", function () {
    var o = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", o); btn.textContent = o ? "✕" : "☰"; lm.open = false;
  });
  nav.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
  document.addEventListener("click", function (e) { if (!lm.contains(e.target)) lm.open = false; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); lm.open = false; } });

  var bar = h.querySelector(".progress"), top = document.querySelector(".to-top");
  var links = [].slice.call(nav.querySelectorAll("a"));
  top.addEventListener("click", function () { scrollTo({ top: 0 }); });
  function onScroll() {
    var max = document.documentElement.scrollHeight - innerHeight, cur = null;
    bar.style.transform = "scaleX(" + (max > 0 ? scrollY / max : 0) + ")";
    top.classList.toggle("show", scrollY > 600);
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute("href")); if (s && s.getBoundingClientRect().top < 200) cur = a; });
    links.forEach(function (a) { if (a === cur) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current"); });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("wait"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach(function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("wait"); io.observe(el); } });
  }

  var f = document.getElementById("intl-form");
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(f), lines = ["Language: " + f.getAttribute("data-lang")];
    d.forEach(function (v, k) { lines.push(k + ": " + v); });
    location.href = "mailto:ksmra@naver.com?subject=" + encodeURIComponent("[KSMRA international] " + d.get("Organisation")) + "&body=" + encodeURIComponent(lines.join("\n"));
    var m = f.querySelector(".msg"); m.className = "msg ok"; m.style.display = "block"; m.textContent = f.getAttribute("data-ok");
  });
})();
