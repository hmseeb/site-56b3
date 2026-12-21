/* Amayesing Floors — the only script on this page highlights which section
   of the page you are currently reading in the in-page navigation.
   It collects nothing and sends nothing. */
(function () {
  "use strict";

  var links = Array.prototype.slice.call(
    document.querySelectorAll('.nav a[href^="#"]')
  );
  if (!links.length || !("IntersectionObserver" in window)) return;

  var map = {};
  var sections = [];

  links.forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    var section = document.getElementById(id);
    if (!section) return;
    map[id] = link;
    sections.push(section);
  });
  if (!sections.length) return;

  var visible = {};

  function update() {
    var best = null;
    var bestRatio = 0;
    Object.keys(visible).forEach(function (id) {
      if (visible[id] > bestRatio) {
        bestRatio = visible[id];
        best = id;
      }
    });
    links.forEach(function (link) {
      link.removeAttribute("aria-current");
    });
    if (best && map[best]) {
      map[best].setAttribute("aria-current", "true");
    }
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting
          ? entry.intersectionRatio
          : 0;
      });
      update();
    },
    {
      rootMargin: "-20% 0px -55% 0px",
      threshold: [0, 0.1, 0.25, 0.5, 0.75, 1]
    }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
})();
