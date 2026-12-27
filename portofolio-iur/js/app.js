/* =====================================================================
   APP.JS — menampilkan data.js ke halaman + popup & galeri
   (Biasanya tidak perlu diedit. Isi website ada di data.js)
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (tag, props = {}) => Object.assign(document.createElement(tag), props);
const dua = n => String(n).padStart(2, "0");

/* ---------- Profil ---------- */
$$("[data-profil]").forEach(n => n.textContent = PROFIL[n.dataset.profil]);
$$("[data-kartu]").forEach(n => n.textContent = KARTU[n.dataset.kartu]);
$("#fotoKartu").src = KARTU.foto;
[["Portfolio PDF", PROFIL.pdf, "dark"], ["CV", PROFIL.cv, "yellow"]].forEach(([teks, url, gaya]) => {
  if (url) $("#unduh").append(el("a", { className: "btn " + gaya, href: url, target: "_blank", rel: "noopener", textContent: teks + " ↗" }));
});

/* ---------- Ajakan Creative Work (bagian Contact) ---------- */
const kreatif = PROFIL.creative
  ? el("a", { className: "btn yellow", href: PROFIL.creative, target: "_blank", rel: "noopener", textContent: "Lihat Portfolio Creative Work ↗" })
  : el("button", { className: "btn yellow", disabled: true, textContent: "Portfolio Creative Work — On Going" });
$("#kreatif").append(kreatif);

/* ---------- Pengalaman & skill ---------- */
PENGALAMAN.forEach(p => {
  const li = el("li", { className: "reveal" });
  li.innerHTML = `<time>${p.tahun}</time><div><b>${p.judul}</b><p>${p.ket}</p></div>`;
  $("#timeline").append(li);
});
SKILL.forEach(s => {
  const d = el("div", { className: "skill tilt" });
  d.innerHTML = `<h3>${s.kategori}</h3><ul>${s.item.map(([n, l]) => `<li>${n}<span class="tag ${l}">${l}</span></li>`).join("")}</ul>`;
  $("#skills").append(d);
});

/* ---------- Pita berjalan  ✏️ EDIT: teksnya ---------- */
$("#tape").textContent = "CAUTION: EYE CANDY ▲ VISUALLY PLEASING // INDULGE WITH CARE ▲ IHYAULUM.R PROJECT ▲ ".repeat(8);

/* ---------- Kontak ---------- */
Object.assign($("#mailLink"), { textContent: PROFIL.email, href: "mailto:" + PROFIL.email });
$("#copyMail").onclick = async e => {
  const btn = e.currentTarget;
  try { await navigator.clipboard.writeText(PROFIL.email); btn.textContent = "Tersalin ✓"; }
  catch { btn.textContent = "Salin manual ya"; }
  setTimeout(() => btn.textContent = "Salin email", 1800);
};
SOSIAL.forEach(s => {
  const li = el("li");
  const a = el(s.url ? "a" : "div");
  if (s.url) Object.assign(a, { href: s.url, target: "_blank", rel: "noopener" });
  a.innerHTML = `<small>${s.nama}</small><b>${s.akun}</b>`;
  li.append(a); $("#socials").append(li);
});

/* ---------- Kartu identitas (balik) ---------- */
$$(".flip").forEach(b => b.onclick = () => {
  const flipped = $("#idCard").classList.toggle("flipped");
  $(".id-face.front").inert = flipped;
  $(".id-face.back").inert = !flipped;
  $(flipped ? ".back .flip" : ".front .flip").focus({ preventScroll: true });
});

/* ---------- Popup proyek ---------- */
let galeriAktif = [], posisi = 0;

function bukaProyek(i) {
  const p = PROYEK[i], d = $("#projectDialog");
  d.style.setProperty("--c", p.warna);

  // Tombol bawah popup: 3D VIEW, 2D PDF VIEW, POSTER
  const tiga = el("button", { textContent: "3D VIEW", onclick: () => {
    d.close();
    pilih3D(i);
    $(".v3").scrollIntoView({ behavior: "instant" });
  } });
  const tautan = (teks, url) => url
    ? el("a", { textContent: teks, href: url, target: "_blank", rel: "noopener" })
    : el("button", { textContent: teks, disabled: true, title: "Segera tersedia", innerHTML: `${teks}<small>segera</small>` });
  $("#pBar").replaceChildren(tiga, tautan("2D PDF VIEW", p.pdf2d), tautan("POSTER", p.poster));
  $("#pKat").textContent = `${dua(i + 1)} / ${p.kategori}`;
  $("#pTitle").textContent = p.judul;
  $("#pSub").textContent = p.sub;
  $("#pDesc").textContent = p.deskripsi;
  $("#pDetail").innerHTML = Object.entries(p.detail).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  galeriAktif = p.galeri;
  $("#pGallery").replaceChildren(...p.galeri.map((src, n) => {
    const b = el("button", { onclick: () => lihat(n) });
    b.append(el("img", { src, alt: `${p.judul} ${n + 1}`, loading: "lazy" }));
    return b;
  }));
  d.showModal();
  d.scrollTop = $(".pm-head").scrollTop = $(".pm-body").scrollTop = 0;
}

function lihat(n) {
  posisi = (n + galeriAktif.length) % galeriAktif.length;
  $("#lbImg").src = galeriAktif[posisi];
  $("#lbCount").textContent = `${posisi + 1} / ${galeriAktif.length}`;
  if (!$("#lightbox").open) $("#lightbox").showModal();
}
$("#lightbox .prev").onclick = () => lihat(posisi - 1);
$("#lightbox .next").onclick = () => lihat(posisi + 1);
addEventListener("keydown", e => {
  if (!$("#lightbox").open) return;
  if (e.key === "ArrowLeft") lihat(posisi - 1);
  if (e.key === "ArrowRight") lihat(posisi + 1);
});

// Tutup popup: tombol ✕ atau klik area gelap
$$("dialog").forEach(d => d.addEventListener("click", e => {
  if (e.target.closest("[data-close]") || e.target === d) d.close();
}));

/* ---------- Menu aktif & animasi muncul saat scroll ---------- */
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$(".nav nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main > section").forEach(s => spy.observe(s));

const muncul = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); muncul.unobserve(e.target); }
}), { threshold: .15 });
$$(".reveal").forEach(n => muncul.observe(n));

/* ---------- Logo: hitam di latar terang, putih di latar gelap ---------- */
const logo = $(".brand");
function warnaLogo() {
  const r = logo.getBoundingClientRect();
  const bawah = document.elementsFromPoint(r.left + r.width / 2, r.top + r.height / 2)
    .find(n => !n.closest(".nav, dialog, #iur") && n.closest("[data-tema]"));
  if (bawah) logo.classList.toggle("gelapkan", bawah.closest("[data-tema]").dataset.tema === "terang");
}
addEventListener("scroll", warnaLogo, { passive: true });
addEventListener("resize", warnaLogo);
addEventListener("iur:selesai", warnaLogo);
warnaLogo();
