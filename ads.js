/* ads.js — بيعرض إعلانات بس لو الـ publisherId و slot id متعبّيين في ads.config.js */
(function () {
  var cfg = window.ADS_CONFIG || {};
  var slots = cfg.slots || {};
  var pid = (cfg.publisherId || "").trim();
  if (!pid) return;                        // مفيش ناشر = مفيش إعلانات ولا أي عنصر ظاهر
  var boxes = [].slice.call(document.querySelectorAll(".ad-slot[data-slot]"));
  var wanted = boxes.filter(function (b) { return (slots[b.getAttribute("data-slot")] || "").trim(); });
  if (!wanted.length) return;

  var loaded = false;
  function loadScript(cb) {
    if (loaded) return cb();
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(pid);
    s.crossOrigin = "anonymous";
    s.onload = cb; s.onerror = cb;
    document.head.appendChild(s);
  }
  function fill(box) {
    var id = (slots[box.getAttribute("data-slot")] || "").trim();
    if (!id || box.dataset.filled) return;
    box.dataset.filled = "1";
    var ins = document.createElement("ins");
    ins.className = "adsbygoogle";
    ins.style.display = "block";
    ins.setAttribute("data-ad-client", pid);
    ins.setAttribute("data-ad-slot", id);
    ins.setAttribute("data-ad-format", "auto");
    ins.setAttribute("data-full-width-responsive", "true");
    box.appendChild(ins);
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  }
  function start() { loadScript(function () { wanted.forEach(fill); }); }
  if (cfg.lazy && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); start(); } });
    }, { rootMargin: "300px" });
    io.observe(wanted[0]);
  } else { start(); }
})();
