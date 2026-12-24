/* Run before the first paint. */
(function () {
  let theme = "light";
  try {
    if (localStorage.getItem("cswithrajnath_theme") === "dark") theme = "dark";
  } catch {}
  document.documentElement.dataset.theme = theme;
})();
