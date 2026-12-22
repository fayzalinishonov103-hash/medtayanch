/* Yengil rejim: kuchsiz kompyuterlarda animatsiya va effektlarni o‘chiradi. med_lite = auto | on | off */
(function () {
  var s = "auto";
  try { s = localStorage.getItem("med_lite") || "auto"; } catch (e) {}
  var weak = (navigator.hardwareConcurrency || 4) <= 2 || (navigator.deviceMemory || 8) <= 2 ||
    (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  var lite = s === "on" || (s === "auto" && weak);
  window.MED_LITE = lite;
  window.MED_LITE_MODE = s;
  if (lite) document.documentElement.classList.add("lite");
})();
