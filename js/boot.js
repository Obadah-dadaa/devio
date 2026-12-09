/* Runs in <head> before paint: sets language and direction so the page never flashes the wrong ones. */
document.documentElement.classList.add("js");
(function () {
  var root = document.documentElement, lang = "";
  try {
    lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("devio-lang") || "";
  } catch (_) {}
  if (lang !== "ar" && lang !== "en") lang = /^ar\b/i.test(navigator.language || "") ? "ar" : "en";
  root.lang = lang;
  root.dir = lang === "ar" ? "rtl" : "ltr";
  /* Dark is the brand default; a visitor who picked light keeps it. */
  var theme = "";
  try { theme = localStorage.getItem("devio-theme") || ""; } catch (_) {}
  root.dataset.theme = theme === "light" ? "light" : "dark";
})();
