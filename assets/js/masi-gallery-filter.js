// Gallery filter (see _layouts/gallery.html). Each card carries
// data-snake = "yes" (MASI tool in the workflow), "adapted" (third-party
// tool adapted by MASI), or "no" (not in the workflow). A radio group
// above each grid selects: all / snakemake-compatible / adapted-only.
// Deep-linkable via ?snake=1 (compatible) or ?snake=adapted.
(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var grids = document.querySelectorAll(".gallery-grid");
    grids.forEach(function (grid) {
      var cards = grid.querySelectorAll(".gallery-card[data-snake]");
      if (!cards.length) return;

      var wrap = document.createElement("div");
      wrap.className = "gallery-filter";
      wrap.innerHTML =
        '<label><input type="radio" name="snake-filter" value="all" checked> All tools</label>' +
        '<label><input type="radio" name="snake-filter" value="snake"> Snakemake-compatible</label>' +
        '<label><input type="radio" name="snake-filter" value="adapted"> Third-party adapted</label>' +
        '<span class="gallery-filter-count"></span>';
      grid.parentNode.insertBefore(wrap, grid);

      var radios = wrap.querySelectorAll("input");
      var count = wrap.querySelector(".gallery-filter-count");

      function apply(mode) {
        var shown = 0;
        cards.forEach(function (card) {
          var s = card.getAttribute("data-snake");
          var match =
            mode === "all" ||
            (mode === "snake" && s !== "no") ||
            (mode === "adapted" && s === "adapted");
          card.hidden = !match;
          if (match) shown++;
        });
        count.textContent = mode === "all" ? "" : shown + " of " + cards.length + " tools";
      }

      radios.forEach(function (r) {
        r.addEventListener("change", function () {
          if (r.checked) apply(r.value);
        });
      });

      var m = /[?&]snake=(\w+)/.exec(window.location.search);
      var start = m && (m[1] === "1" ? "snake" : m[1]) ;
      if (start === "snake" || start === "adapted") {
        wrap.querySelector('input[value="' + start + '"]').checked = true;
      }
      apply(start === "snake" || start === "adapted" ? start : "all");
    });
  });
})();
