/* Ankit opvs — premium preloader counter + cleanup.
   The curtain timeline itself is pure CSS (preloader.css), so the
   page opens even if this file fails. This only animates the
   counter, allows click-to-skip, and removes the node. */
(function () {
  "use strict";
  var pre = document.getElementById("preloader");
  if (!pre) return;
  var quick = document.documentElement.classList.contains("pre-quick");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) { pre.remove(); return; }

  var count = pre.querySelector(".pre-count");
  if (count && !quick) {
    var start = null, dur = 620;
    var tick = function (t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      count.textContent = Math.round(eased * 100) + "%";
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else if (count) {
    count.textContent = "100%";
  }

  var gone = false;
  var hide = function () {
    if (gone) return; gone = true;
    pre.classList.add("done");
    setTimeout(function () { if (pre.parentNode) pre.remove(); }, 480);
  };
  pre.addEventListener("click", hide);
  setTimeout(hide, quick ? 120 : 780);
  setTimeout(function () { if (pre.parentNode) pre.remove(); }, 1500);
})();
