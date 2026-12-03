/* Applies the saved theme before first paint and enables JS-driven motion. */
(function () {
  var root = document.documentElement;
  var theme = "dark";
  try {
    var saved = localStorage.getItem("nl-theme");
    if (saved === "light" || saved === "dark") theme = saved;
  } catch (e) { /* storage unavailable */ }
  root.setAttribute("data-theme", theme);
  root.classList.remove("no-js");
  root.classList.add("js");
  /* Safety net: if the main script never boots, show all content. */
  setTimeout(function () {
    if (!window.__nlReady) root.classList.remove("js");
  }, 4000);
})();
