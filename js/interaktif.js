/* =====================================================================
   INTERAKTIF.JS — lampu ON/OFF, titik penjelasan, X-Ray, dan Urai
   Isi teksnya ada di data.js pada bagian "interaktif".
   ===================================================================== */
function Interaktif3D({ cfg, model, scene, camera, kontrol, stage, besar, AWAL }) {
  const info = $("#v3Info"), warna = new THREE.Color(cfg.warnaCahaya);

  /* ---------- Siapkan bagian-bagian model ---------- */
  model.updateMatrixWorld(true);
  const daftar = [];
  model.traverse(o => o.isMesh && daftar.push(o));      // urutan = nomor "mesh" di data.js
  const induk = new THREE.Group();
  scene.add(induk);
  daftar.forEach((m, i) => {
    induk.attach(m);
    const lama = [m.material].flat()[0];
    const solid = lama.opacity >= .95;
    m.material = new THREE.MeshStandardMaterial({
      color: lama.color.clone(), roughness: .6, metalness: .1, side: THREE.DoubleSide,
      transparent: !solid, opacity: solid ? 1 : lama.opacity,
    });
    m.userData = { asal: m.position.clone(), geser: new THREE.Vector3(), opasitas: m.material.opacity, nomor: i };
  });
  cfg.bagian.forEach(b => b.mesh.forEach(i => daftar[i]?.userData.geser.fromArray(b.urai).multiplyScalar(besar)));

  const kotakAwal = new THREE.Box3().setFromObject(induk);
  const ukuran = kotakAwal.getSize(new THREE.Vector3());

  /* ---------- Cahaya lampu, pendar, dan dinding ---------- */
  const kanvas = el("canvas", { width: 128, height: 128 }), g = kanvas.getContext("2d");
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(.35, "rgba(255,255,255,.3)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const tekstur = new THREE.CanvasTexture(kanvas);

  const sumber = cfg.lensa.map(i => daftar[i]).filter(Boolean).map(lensa => {
    const pos = new THREE.Box3().setFromObject(lensa).getCenter(new THREE.Vector3());
    const arah = pos.y > 0 ? 1 : -1;
    const lampu = new THREE.PointLight(warna, 0, besar * 2.6, 2);
    lampu.position.copy(pos).add(new THREE.Vector3(0, arah * besar * .18, 0));
    const pendar = new THREE.Sprite(new THREE.SpriteMaterial({ map: tekstur, color: warna, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    pendar.position.copy(pos).add(new THREE.Vector3(0, arah * ukuran.y * .28, 0));
    pendar.scale.setScalar(besar * .85);
    scene.add(lampu, pendar);
    return { lampu, pendar };
  });
  const dinding = new THREE.Mesh(new THREE.PlaneGeometry(besar * 12, besar * 12),
    new THREE.MeshStandardMaterial({ color: "#8a7f74", roughness: 1 }));
  dinding.position.z = kotakAwal.min.z + ukuran.z * .1;   // menempel di belakang bracket
  dinding.visible = false;
  scene.add(dinding);
  const lampuRuang = scene.children.filter(o => o.isHemisphereLight || o.isDirectionalLight)
    .map(l => ({ l, awal: l.intensity }));

  /* ---------- Panel ---------- */
  const keadaan = { nyala: false, xray: false, urai: false, terang: .8, pilih: -1 };
  info.innerHTML = `
    <div class="v3-mode">
      <button class="saklar" data-mode="nyala" aria-pressed="false">💡 Lampu OFF</button>
      <button data-mode="xray" aria-pressed="false">X-Ray</button>
      <button data-mode="urai" aria-pressed="false">Urai</button>
      <label>Terang <input type="range" min="20" max="100" value="80"></label>
    </div>
    <div class="v3-nomor"></div>
    <div aria-live="polite"><h3></h3><p></p></div>`;
  info.hidden = false;
  const nomor = info.querySelector(".v3-nomor");

  const pin = cfg.bagian.map((b, k) => {
    const chip = el("button", { textContent: `${k + 1}. ${b.nama}`, onclick: () => pilih(k) });
    nomor.append(chip);
    const titik = el("button", { className: "v3-pin", textContent: k + 1, title: b.nama, onclick: () => pilih(k) });
    titik.setAttribute("aria-label", b.nama);
    stage.append(titik);
    return { chip, titik };
  });

  let tujuan = null;          // arah kamera saat fokus ke satu bagian
  function pilih(k) {
    keadaan.pilih = keadaan.pilih === k ? -1 : k;
    const b = cfg.bagian[keadaan.pilih];
    if (b) {
      if (b.dalam) keadaan.xray = true;
      kontrol.autoRotate = false;
      $('[data-aksi="putar"]').setAttribute("aria-pressed", false);
      const belakang = b.urai[2] < 0, samping = b.urai[0] > 0;
      tujuan = new THREE.Vector3(samping ? 1 : .75, .3, belakang ? -.45 : .8).setLength(besar * 1.6);
    } else tujuan = AWAL.clone();
    terapkan();
  }

  function terapkan() {
    const { nyala, xray, urai, terang } = keadaan, b = cfg.bagian[keadaan.pilih];
    info.querySelector("h3").textContent = b ? b.nama : "Kenali lampunya";
    info.querySelector("p").textContent = b ? b.ket : cfg.intro;
    pin.forEach((p, k) => [p.chip, p.titik].forEach(n => n.setAttribute("aria-pressed", k === keadaan.pilih)));
    info.querySelectorAll("[data-mode]").forEach(n => n.setAttribute("aria-pressed", keadaan[n.dataset.mode]));
    info.querySelector(".saklar").textContent = "💡 Lampu " + (nyala ? "ON" : "OFF");

    daftar.forEach(m => {
      const i = m.userData.nomor, mat = m.material;
      const cangkang = cfg.cangkang.includes(i), lensa = cfg.lensa.includes(i);
      const dipilih = b && b.mesh.includes(i);
      mat.opacity = cangkang && xray ? .2 : m.userData.opasitas;
      mat.transparent = mat.opacity < 1;
      mat.depthWrite = !mat.transparent;
      mat.emissive.set(0);
      if (nyala && cangkang) mat.emissive.copy(warna).multiplyScalar(.32 * terang);
      if (nyala && lensa) mat.emissive.copy(warna).multiplyScalar(1.4 * terang);
      if (dipilih && !(cangkang && nyala)) mat.emissive.set("#e8a23a").multiplyScalar(.45);
      mat.needsUpdate = true;
    });
    sumber.forEach(({ lampu, pendar }) => {
      lampu.intensity = nyala ? 2.4 * terang : 0;
      pendar.material.opacity = nyala ? .85 * terang : 0;
    });
    lampuRuang.forEach(({ l, awal }) => l.intensity = nyala ? awal * .3 : awal);
    scene.background = nyala ? new THREE.Color("#15110d") : null;
    dinding.visible = nyala && !urai;
  }

  info.querySelector(".v3-mode").onclick = e => {
    const m = e.target.closest("[data-mode]")?.dataset.mode;
    if (m) { keadaan[m] = !keadaan[m]; terapkan(); }
  };
  info.querySelector("input").oninput = e => { keadaan.terang = e.target.value / 100; terapkan(); };
  const batalFokus = () => tujuan = null;
  kontrol.addEventListener("start", batalFokus);
  terapkan();

  const v = new THREE.Vector3(), kotak = new THREE.Box3();
  return {
    frame() {
      // geser halus saat mode Urai
      daftar.forEach(m => {
        v.copy(m.userData.asal);
        if (keadaan.urai) v.add(m.userData.geser);
        m.position.lerp(v, .12);
      });
      if (tujuan) {
        camera.position.lerp(tujuan, .08);
        if (camera.position.distanceTo(tujuan) < besar * .01) tujuan = null;
      }
      // posisi titik angka mengikuti model
      const w = stage.querySelector(".v3-screen").clientWidth, h = stage.querySelector(".v3-screen").clientHeight;
      cfg.bagian.forEach((b, k) => {
        kotak.makeEmpty();
        b.mesh.forEach(i => daftar[i] && kotak.expandByObject(daftar[i]));
        if (b.titik) {
          const s = kotak.getSize(new THREE.Vector3());
          v.set(...b.titik).multiply(s).add(kotak.min);
        } else kotak.getCenter(v);
        v.project(camera);
        const t = pin[k].titik;
        t.style.translate = `${(v.x + 1) / 2 * w}px ${(1 - v.y) / 2 * h}px`;
        t.hidden = v.z > 1;
      });
    },
    reset() {
      Object.assign(keadaan, { xray: false, urai: false, pilih: -1 });
      tujuan = null;
      terapkan();
    },
    hentikan() {
      pin.forEach(p => p.titik.remove());
      info.hidden = true;
      info.replaceChildren();
      tekstur.dispose();
    },
  };
}
