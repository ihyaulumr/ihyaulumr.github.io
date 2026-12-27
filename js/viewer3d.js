/* =====================================================================
   VIEWER3D.JS — penampil model 3D milikmu (.glb atau link embed)
   Model tidak dibuat di sini. Isi "model3d" / "embed3d" di data.js.
   ===================================================================== */
(() => {
  const wadah = $(".v3"), screen = $("#v3Screen"), overlay = $("#v3Overlay"),
        bar = $("#v3Bar"), buka = $("#v3Buka"), stage = $("#v3Stage");
  let sesi = 0, aktif = null;          // aktif = tampilan 3D yang sedang jalan

  /* ---------- Daftar proyek di samping ---------- */
  const tombol = PROYEK.map((p, i) => {
    const b = el("button", { onclick: () => pilih(i) });
    const ada = p.model3d || p.embed3d;
    b.style.setProperty("--w", p.warna);
    b.innerHTML = `<img src="${p.galeri[0]}" alt=""><span>${p.judul}<small>${p.sub}</small></span><em class="${ada ? "ada" : ""}">${ada ? "3D" : "Soon"}</em>`;
    const li = el("li"); li.append(b); $("#v3List").append(li);
    return b;
  });

  function bersihkan() {
    sesi++;
    if (aktif) aktif.hentikan();
    aktif = null;
    bar.hidden = buka.hidden = true;
    overlay.replaceChildren();
  }

  function pesan(judul, ket = "") {
    const d = el("div");
    d.append(el("b", { textContent: judul }), el("br"), el("small", { textContent: ket }));
    overlay.replaceChildren(d);
    return d;
  }

  function pilih(i) {
    const p = PROYEK[i];
    bersihkan();
    wadah.style.setProperty("--c", p.warna);
    $("#v3Judul").textContent = p.judul;
    tombol.forEach((b, k) => b.setAttribute("aria-current", k === i));
    screen.replaceChildren(el("img", { src: p.galeri[0], alt: p.judul }));

    if (p.embed3d) {
      Object.assign(buka, { hidden: false, href: p.embed3d });
      overlay.replaceChildren(el("button", { textContent: "Klik untuk menjelajah 3D", onclick: () => {
        screen.replaceChildren(el("iframe", { src: p.embed3d, title: "3D " + p.judul, allow: "fullscreen; xr-spatial-tracking", allowFullscreen: true }));
        overlay.replaceChildren();
      } }));
    } else if (p.model3d) {
      overlay.replaceChildren(el("button", { textContent: "Klik untuk memuat model 3D", onclick: () => muat(p) }));
    } else {
      pesan("3D model coming soon", p.judul);
    }
  }
  window.pilih3D = pilih;          // dipakai tombol "3D VIEW" di popup

  /* ---------- Memuat file .glb ---------- */
  function muat(p) {
    const s = ++sesi;
    if (location.protocol === "file:") return pesan("Buka dengan Live Server", "File .glb tidak bisa dimuat lewat klik dua kali.");
    const kotak = pesan(p.judul, "Memuat model…");
    const prog = el("progress", { max: 100 });
    kotak.append(prog);

    const loader = new THREE.GLTFLoader();
    loader.setDRACOLoader(new THREE.DRACOLoader().setDecoderPath("js/vendor/draco/"));
    loader.load(p.model3d,
      gltf => { if (s === sesi) tampilkan(gltf.scene, p); },
      e => { if (s === sesi && e.total) { prog.value = e.loaded / e.total * 100; kotak.querySelector("small").textContent = `Memuat ${(e.loaded / 1e6).toFixed(1)} / ${(e.total / 1e6).toFixed(1)} MB`; } },
      err => { console.error(err); if (s === sesi) pesan("Model gagal dimuat", "Cek nama file di data.js: " + p.model3d); });
  }

  function tampilkan(model, p) {
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); }
    catch { return pesan("Perangkat ini tidak mendukung 3D"); }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    /* ✏️ EDIT: pencahayaan model */
    scene.add(new THREE.HemisphereLight(0xffffff, 0x555555, .9));
    const matahari = new THREE.DirectionalLight(0xffffff, .7);
    matahari.position.set(5, 10, 7);
    scene.add(matahari, model);

    // Material yang nyaris solid (mis. 98% dari SketchUp) dibuat solid agar tidak tampil belang
    model.traverse(o => [o.material].flat().forEach(m => {
      if (m && m.transparent && m.opacity >= .95) Object.assign(m, { transparent: false, opacity: 1, depthWrite: true, needsUpdate: true });
    }));

    // Pusatkan model dan atur jarak kamera otomatis, berapa pun ukuran aslinya
    const kotak = new THREE.Box3().setFromObject(model);
    const besar = kotak.getSize(new THREE.Vector3()).length() || 1;
    model.position.sub(kotak.getCenter(new THREE.Vector3()));
    const camera = new THREE.PerspectiveCamera(40, 1, besar / 500, besar * 20);
    const AWAL = new THREE.Vector3(.7, .4, .9).setLength(besar * 1.7);   // ✏️ 1.7 = jarak kamera awal
    camera.position.copy(AWAL);

    screen.replaceChildren(renderer.domElement);
    overlay.replaceChildren();
    bar.hidden = false;

    const kontrol = new THREE.OrbitControls(camera, renderer.domElement);
    kontrol.enableDamping = true;
    kontrol.autoRotate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    kontrol.autoRotateSpeed = 1.2;            // ✏️ EDIT: kecepatan putar
    $('[data-aksi="putar"]').setAttribute("aria-pressed", kontrol.autoRotate);

    const ukur = new ResizeObserver(() => {
      renderer.setSize(screen.clientWidth, screen.clientHeight, false);
      camera.aspect = screen.clientWidth / screen.clientHeight;
      camera.updateProjectionMatrix();
    });
    ukur.observe(screen);
    const extra = p.interaktif
      ? Interaktif3D({ cfg: p.interaktif, model, scene, camera, kontrol, stage, besar, AWAL })
      : null;
    renderer.setAnimationLoop(() => { extra?.frame(); kontrol.update(); renderer.render(scene, camera); });

    aktif = {
      zoom: f => camera.position.sub(kontrol.target).multiplyScalar(f).add(kontrol.target),
      putar: () => kontrol.autoRotate = !kontrol.autoRotate,
      reset: () => { extra?.reset(); kontrol.target.set(0, 0, 0); camera.position.copy(AWAL); },
      hentikan: () => {
        renderer.setAnimationLoop(null); ukur.disconnect(); kontrol.dispose(); extra?.hentikan();
        scene.traverse(o => {
          o.geometry?.dispose();
          [o.material].flat().forEach(m => { if (m) { Object.values(m).forEach(v => v?.isTexture && v.dispose()); m.dispose(); } });
        });
        renderer.dispose(); renderer.forceContextLoss();
      },
    };
  }

  bar.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || !aktif) return;
    const a = b.dataset.aksi;
    if (a === "masuk") aktif.zoom(.8);
    if (a === "keluar") aktif.zoom(1.25);
    if (a === "putar") b.setAttribute("aria-pressed", aktif.putar());
    if (a === "reset") aktif.reset();
    if (a === "penuh") document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen?.();
  });

  if (PROYEK.length) pilih(0);
})();
