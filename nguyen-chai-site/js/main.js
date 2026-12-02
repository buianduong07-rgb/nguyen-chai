/* NGUYỄN CHÃI – hiệu ứng trang */

// 1. Nhân bản băng chữ chạy để cuộn liền mạch
(function () {
  var track = document.getElementById("tickerTrack");
  if (!track) return;
  var html = track.innerHTML;
  track.innerHTML = html + html + html + html;
})();

// 2. Số đếm tăng dần
function countUp(el) {
  var end = parseInt(el.dataset.count, 10);
  var suffix = el.dataset.suffix || "";
  if (isNaN(end)) return;
  var start = null;
  function step(t) {
    if (!start) start = t;
    var p = Math.min((t - start) / 1200, 1);
    el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suffix;
    if (p < 1) requestAnimationFrame(step);
  }
  el.textContent = "0" + suffix;
  requestAnimationFrame(step);
}

// 3. Hiện dần khi cuộn tới
var items = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      var num = e.target.querySelector("[data-count]");
      if (num) countUp(num);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  items.forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 100 + "ms";
    io.observe(el);
  });
} else {
  items.forEach(function (el) { el.classList.add("visible"); });
}
