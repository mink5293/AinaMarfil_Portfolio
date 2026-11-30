/* =========================================================
   Hanging ID badge: gentle idle sway + drag-to-swing.
   A damped spring pendulum, pivoting at the top of the strap.
   Plain JS, no libraries. Disabled under prefers-reduced-motion.
   ========================================================= */
(function () {
  var el = document.querySelector("[data-badge]");
  if (!el) return;
  var card = el.querySelector(".badge");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  var angle = 0;      // degrees
  var vel = 0;        // degrees / second
  var dragging = false;
  var pivot = { x: 0, y: 0 };
  var lastAngle = 0, lastT = 0, grabOffset = 0;
  var MAX = 38;
  var STIFF = 38;     // spring stiffness
  var DAMP = 2.4;     // damping
  var t0 = performance.now();
  var prev = t0;
  var raf = null;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  function apply() { el.style.setProperty("--swing", angle.toFixed(3) + "deg"); }

  function pivotPoint() {
    var r = el.getBoundingClientRect();
    // rotation is around the top-centre of the lanyard element
    pivot.x = r.left + r.width / 2;
    pivot.y = r.top;
    // getBoundingClientRect of a rotated element grows; top-centre stays close enough for a small angle
  }

  function angleFromPointer(x, y) {
    var dx = x - pivot.x, dy = Math.max(40, y - pivot.y);
    return (-Math.atan2(dx, dy) * 180) / Math.PI;
  }

  function tick(now) {
    var dt = Math.min(0.033, (now - prev) / 1000);
    prev = now;
    if (!dragging) {
      // idle sway target: a slow, tiny sine so it always feels "hung"
      var t = (now - t0) / 1000;
      var target = Math.sin(t * 1.1) * 2.2;
      var acc = -STIFF * (angle - target) - DAMP * vel;
      vel += acc * dt;
      angle += vel * dt;
    }
    apply();
    raf = requestAnimationFrame(tick);
  }

  function start() { if (!raf && !reduce.matches) { prev = performance.now(); raf = requestAnimationFrame(tick); } }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = null; angle = 0; vel = 0; apply(); }

  card.addEventListener("pointerdown", function (e) {
    if (reduce.matches) return;
    dragging = true;
    pivotPoint();
    card.setPointerCapture(e.pointerId);
    grabOffset = angle - angleFromPointer(e.clientX, e.clientY);
    lastAngle = angle; lastT = performance.now();
    e.preventDefault();
  });

  card.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var a = clamp(angleFromPointer(e.clientX, e.clientY) + grabOffset, -MAX, MAX);
    var now = performance.now();
    var dt = Math.max(1, now - lastT) / 1000;
    vel = clamp((a - lastAngle) / dt, -400, 400);
    lastAngle = a; lastT = now;
    angle = a;
  });

  function release(e) {
    if (!dragging) return;
    dragging = false;
    try { card.releasePointerCapture(e.pointerId); } catch (err) {}
  }
  card.addEventListener("pointerup", release);
  card.addEventListener("pointercancel", release);

  // keyboard: arrow keys give it a nudge
  card.addEventListener("keydown", function (e) {
    if (reduce.matches) return;
    if (e.key === "ArrowLeft") { vel -= 120; e.preventDefault(); }
    if (e.key === "ArrowRight") { vel += 120; e.preventDefault(); }
  });

  // pause when off-screen or tab hidden to save battery
  var visible = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      visible && !document.hidden ? start() : (raf && cancelAnimationFrame(raf), (raf = null));
    }).observe(el);
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { if (raf) cancelAnimationFrame(raf); raf = null; }
    else if (visible) start();
  });
  (reduce.addEventListener ? reduce.addEventListener.bind(reduce, "change") : reduce.addListener.bind(reduce))(function () {
    reduce.matches ? stop() : start();
  });

  start();
})();
