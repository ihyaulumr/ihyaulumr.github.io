/* =====================================================================
   TUNNEL.JS — terowongan proyek 3D (kartu melayang ke arah kamera)
   ===================================================================== */
(() => {
  /* ✏️ EDIT: pengaturan terowongan */
  const JARAK_Z = 750;       // jarak antar kartu (kedalaman)
  const SCROLL_PER_KARTU = 70; // panjang scroll per proyek (% tinggi layar)

  const section = $("#project"), world = $("#world"), n = PROYEK.length;
  const diam = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!diam) section.style.height = `${100 + (n - 1) * SCROLL_PER_KARTU}svh`;

  // Bentuk folder (koordinat mengikuti file desain). Bagian dalam berlubang untuk gambar.
  const BINGKAI = `<svg viewBox="138 76 1125 838" aria-hidden="true"><path fill-rule="evenodd" d="
    M138 123 L168 80 Q172 76 180 76 H532 Q540 76 545 82 L573 119 Q576 123 582 123 H1230 Q1262 123 1262 155 V880 Q1262 913 1229 913 H175 Q138 913 138 877 Z
    M165 219 Q165 213 170 208 L178 199 Q182 195 190 195 H547 Q556 195 561 189 L584 163 Q589 157 597 157 H866 Q872 157 877 163 L904 191 Q908 195 913 195 H1104 Q1113 195 1118 189 L1141 162 Q1144 157 1152 157 H1222 Q1236 157 1236 171 V354 Q1236 360 1230 364 L1190 399 Q1185 403 1185 411 V623 Q1185 629 1190 634 L1230 668 Q1236 674 1236 682 V847 Q1236 881 1202 881 H890 Q883 881 878 875 L855 848 Q850 842 843 842 H563 Q554 842 549 848 L522 877 Q518 881 510 881 H200 Q165 881 165 846 V682 Q165 676 171 672 L210 639 Q216 635 216 628 V410 Q216 404 210 399 L171 365 Q165 360 165 352 Z"/></svg>`;

  const kartu = PROYEK.map((p, i) => {
    const b = el("button", { className: "card", onclick: () => bukaProyek(i) });
    b.style.setProperty("--c", p.warna);
    // Bingkai folder mengikuti "FRAME FOLDER PADA PROJECT.svg"; warnanya ikut p.warna
    b.innerHTML = `<img src="${p.galeri[0]}" alt="">${BINGKAI}<span class="nama">${p.judul}</span><span class="nomor">${dua(i + 1)}</span>`;
    // Fokus keyboard ikut memajukan terowongan
    b.addEventListener("focus", () => { if (b.matches(":focus-visible")) keProyek(i); });
    world.append(b);
    return b;
  });

  const jangkauan = () => section.offsetHeight - $("#tunnelView").offsetHeight;
  function keProyek(i) {
    const atas = section.getBoundingClientRect().top + scrollY;
    scrollTo({ top: atas + jangkauan() * (n > 1 ? i / (n - 1) : 0), behavior: diam ? "auto" : "smooth" });
  }

  /* Index & garis penanda */
  $("#totalBadge").textContent = n;
  $("#aTotal").textContent = dua(n);
  const ticks = PROYEK.map((p, i) => {
    const t = el("button", { title: p.judul, innerHTML: "<i></i>", onclick: () => keProyek(i) });
    t.setAttribute("aria-label", p.judul);
    $("#ticks").append(t);

    const row = el("button", { onclick: () => { $("#indexDialog").close(); bukaProyek(i); } });
    row.style.setProperty("--c", p.warna);
    row.innerHTML = `<img src="${p.galeri[0]}" alt=""><span><b>${dua(i + 1)} · ${p.judul}</b><small>${p.sub}</small></span>`;
    $("#indexList").append(row);
    return t;
  });
  $("#btnIndex").onclick = () => $("#indexDialog").showModal();

  let aktif = -1;
  function setAktif(i) {
    if (i === aktif) return;
    aktif = i;
    $("#aNum").textContent = dua(i + 1);
    $("#aTitle").textContent = PROYEK[i].judul;
    $("#aSub").textContent = `${PROYEK[i].sub} · ${PROYEK[i].kategori}`;
    ticks.forEach((t, k) => t.classList.toggle("on", k === i));
  }
  setAktif(0);
  if (diam) return;

  let halus = 0, mx = 0, my = 0, tx = 0, ty = 0;
  addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });

  (function render(waktu) {
    const r = section.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) {
      const progres = Math.min(1, Math.max(0, -r.top / jangkauan()));
      halus += (progres * (n - 1) - halus) * .09;
      mx += (tx - mx) * .05; my += (ty - my) * .05;
      const rx = Math.min(innerWidth * .4, 640), ry = Math.min(innerHeight * .28, 250);
      kartu.forEach((c, i) => {
        const d = i - halus;                       // 0 = paling depan
        const sudut = i * 2.1;
        const dekat = Math.min(1, Math.abs(d));    // kartu aktif berada di tengah
        const x = Math.cos(sudut) * rx * dekat - mx * 60;
        const y = Math.sin(sudut) * ry * dekat - my * 40 + Math.sin(waktu / 900 + i) * 6;
        const z = -d * JARAK_Z;
        const op = d < 0 ? Math.max(0, 1 + d * 2.2) : Math.max(0, 1 - (d - 1) / 3);
        c.style.transform = `translate3d(${x}px,${y}px,${z}px) rotateY(${-x * .025 + mx * 8}deg) rotateX(${y * .03}deg)`;
        c.style.opacity = op;
        c.style.zIndex = 100 - Math.round(d * 10);
        c.style.pointerEvents = op > .3 ? "auto" : "none";
      });
      setAktif(Math.round(halus));
    }
    requestAnimationFrame(render);
  })(0);
})();
