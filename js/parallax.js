/* =====================================================================
   PARALLAX.JS — gerak hero dan kartu miring 3D
   ===================================================================== */
(() => {
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (diam) return;

  /* ---------- Hero: ikut mouse + scroll ---------- */
  const kekuatan = 16;          // ✏️ EDIT: besar gerakan parallax
  const lapisan = $$("#hero [data-depth]"), folder = $(".folder"), hero = $("#hero");
  let tx = 0, ty = 0, x = 0, y = 0;

  addEventListener("pointermove", e => {
    tx = e.clientX / innerWidth * 2 - 1;
    ty = e.clientY / innerHeight * 2 - 1;
  });

  (function gerak() {
    x += (tx - x) * .06;
    y += (ty - y) * .06;
    const s = scrollY;
    if (s < hero.offsetHeight) {
      lapisan.forEach(n => {
        const d = +n.dataset.depth;
        n.style.setProperty("--px", `${x * d * kekuatan}px`);
        n.style.setProperty("--py", `${y * d * kekuatan - s * d * .18}px`);
      });
      folder.style.setProperty("--ry", `${x * 14}deg`);
      folder.style.setProperty("--rx", `${-y * 10 + s * .03}deg`);
    }
    requestAnimationFrame(gerak);
  })();

  /* ---------- Kartu miring mengikuti kursor ---------- */
  $$(".tilt").forEach(n => {
    n.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      const r = n.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      n.style.transform = `perspective(900px) rotateX(${-py * 9}deg) rotateY(${px * 9}deg)`;
    });
    n.addEventListener("pointerleave", () => n.style.transform = "");
  });
})();
