/* ============================================================
   BETALIFE GOOGLE — VIDEO DALAM KAD v1.0 (LadiPage 6b1d71ee2474e6db9601d6cc) (modul video Livarion Google v1.1 / GERTRIVA Brunei v1.5)
   Tempat: Settings > Insert Code > Body, SELEPAS import terakhir (import MCP memadam Insert Code). Borang BCL: skrip berasingan, kemudian.
   Poster (Prof Ilham, 5 shorts @Totalmen_HQ, Dr. Ahmad Mustaqim, mesej suara) dapat butang main; tekan -> video main TERUS dalam kad
   (tiada popup), ruang memanjang ikut video menegak, jalur "Dulu > Sekarang" + petikan kekal di bawah. Satu video pada satu masa.
   Poster dicari ikut TEKS nama di bawahnya (ID elemen LadiPage berubah setiap import). Tukar link di VIDEO; "" = gambar biasa.
   ============================================================ */
(function () {
  if (window.__btlV) return; window.__btlV = 1;
  var VIDEO = {
    ilham:   "",   /* hero: video/betalife-prof-ilham.mp4 -> muat naik ke LadiPage, tampal link .mp4 di sini */
    alim:    "https://www.youtube.com/shorts/pnn31a9uIYI",
    sepuluh: "https://www.youtube.com/shorts/IBiDiXkNp2A",
    seminggu: "https://www.youtube.com/shorts/IXGLicqSTtY",
    rekomen: "https://www.youtube.com/shorts/vVKyZFPvHak",
    anak:    "https://www.youtube.com/shorts/GHTRhSDhMgc",
    skeptik: "https://www.youtube.com/shorts/-_SpelC-5sQ",
    dr:      "https://s.ladicdn.com/64d0957e7550bc001218243b/whatsapp-video-2025-02-28-at-24556-pm-20250301033658-cgrfv.mp4",
    sg1:     "https://www.youtube.com/shorts/Bf-KqglYE64",
    sg2:     "https://www.youtube.com/shorts/dFU6biimwS4",
    vn:      ""    /* mesej suara: video/betalife-voice-note.mp4 -> muat naik ke LadiPage, tampal link .mp4 di sini */
  };
  function teks(e) { return String(e.textContent || "").replace(/\s+/g, " ").trim(); }

  /* ---------- video: cari gambar ikut teks nama di bawahnya (ID elemen LadiPage berubah setiap import) ---------- */
  var JENIS = [["ilham", /^Prof Ilham, Formulator$/, 1], ["alim", /^En\. Alim Shah bin Abdullah$/, 1], ["anak", /^Anak yang belikan untuk ayahnya$/, 1],
               ["skeptik", /^Pengguna yang dulu skeptikal$/, 1], ["dr", /^Dr\. Ahmad Mustaqim$/, 1], ["sg1", /^Pakcik yang dulu susah kencing$/, 1],
               ["sg2", /^Abang dari Pasir Ris$/, 1], ["vn", /^Mesej suara pelanggan setia$/, 0],
               ["sepuluh", /^Abang, hari ke-10 amalkan$/, 1], ["seminggu", /^Pakcik yang kata jangan takut cuba$/, 1], ["rekomen", /^Abang yang dah cuba sebulan lebih$/, 1]];
  var poster = [], aktif = null;
  function idSah(s) { s = String(s || "").trim(); if (/^https:\/\/[^\s"<>]+\.mp4(\?[^\s"<>]*)?$/i.test(s)) return s; var m = /([A-Za-z0-9_-]{11})(?:[?&#].*)?$/.exec(s); return m ? m[1] : ""; }
  /* kad = bekas terkecil yang memuatkan gambar DAN nama; pemain diletak di dalamnya, jadi ia ikut kad bila page diskrol */
  function cariKad(el, rt) {
    for (var x = el.parentElement, n = 0; x && n < 8; x = x.parentElement, n++) {
      var r = x.getBoundingClientRect();
      if (r.width > 960 || r.height > 900 || x.classList.contains("ladi-section") || x.classList.contains("ladi-container")) return null;
      if (r.left <= rt.left + 2 && r.right >= rt.right - 2 && r.top <= rt.top + 2 && r.bottom >= rt.bottom - 2) return x;
    }
    return null;
  }
  function cariPoster() {
    var t = document.querySelectorAll(".ladi-paragraph, .ladi-headline, .ct-n, .hero-n, .dr-n"), g = document.querySelectorAll(".ladi-image, .ladi-box, .ct-g, .hero-gbr, .hero-dr"), i, j, k;
    for (k = 0; k < JENIS.length; k++) {
      var id = idSah(VIDEO[JENIS[k][0]]); if (!id) continue;
      for (i = 0; i < t.length; i++) {
        if (!JENIS[k][1].test(teks(t[i]))) continue;
        var rt = t[i].getBoundingClientRect(); if (!rt.width) continue;
        var cx = rt.left + rt.width / 2, pilih = null, jarak = 1e9;
        for (j = 0; j < g.length; j++) {
          var r = g[j].getBoundingClientRect();
          if (r.width < 220 || r.height < 170 || r.height > 560 || cx < r.left || cx > r.right || r.bottom > rt.top + 3) continue;
          if (rt.top - r.bottom < jarak) { jarak = rt.top - r.bottom; pilih = g[j]; }
        }
        var kadnya = pilih && jarak < 330 ? cariKad(pilih, rt) : null;
        if (kadnya) poster.push({ el: pilih, kad: kadnya, id: id, tegak: JENIS[k][2], nama: JENIS[k][0] });
        break;
      }
    }
    if (!poster.length) return;
    var st = document.createElement("style");
    st.textContent = ".gv-p{position:absolute;z-index:40;width:58px;height:58px;margin:-29px 0 0 -29px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 6px 18px rgba(0,0,0,.32),0 0 0 6px rgba(255,255,255,.28);cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .2s}" +
      ".gv-p:hover{transform:scale(1.07)}.gv-p:active{transform:scale(.95)}" +
      ".gv-p svg{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;fill:#d3202a;pointer-events:none}" +
      "#gv-l{position:absolute;z-index:90;overflow:hidden;background:#06180f}" +
      "#gv-l iframe,#gv-l video{position:absolute;left:0;top:0;width:100%;height:100%;border:0;background:#06180f;object-fit:contain}" +
      "#gv-x{position:absolute;z-index:2;right:8px;top:8px;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.62);cursor:pointer;-webkit-tap-highlight-color:transparent}" +
      "#gv-x svg{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;stroke:#fff;stroke-width:2.6;stroke-linecap:round;pointer-events:none}";
    document.head.appendChild(st);
    poster.forEach(function (p) {
      if (getComputedStyle(p.kad).position === "static") p.kad.style.position = "relative";
      var b = document.createElement("div"); b.className = "gv-p"; b.tabIndex = 0; b.setAttribute("role", "button"); b.setAttribute("aria-label", "Tonton video");
      b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19.6 12z"/></svg>';             /* pusat segi tiga = 12,12 */
      b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); buka(p); } });
      p.btn = b; p.kad.appendChild(b);
    });
    letak(); window.addEventListener("resize", letak); window.addEventListener("load", letak);
    window.addEventListener("scroll", function () {
      if (!aktif || document.fullscreenElement || document.webkitFullscreenElement) return;
      var r = aktif.kad.getBoundingClientRect(); if (r.bottom < 0 || r.top > window.innerHeight) jeda();              /* jeda sahaja: mengecilkan kad di luar skrin akan melompatkan page */
    }, { passive: true });
  }
  /* kedudukan dalam peratus kad: tak terjejas oleh skala LadiPage */
  function kotakGambar(p) {
    var k = p.kad.getBoundingClientRect(), r = p.el.getBoundingClientRect(), w = k.width / 100, h = k.height / 100, c = getComputedStyle(p.kad);
    var bl = parseFloat(c.borderLeftWidth) || 0, bt = parseFloat(c.borderTopWidth) || 0, lw = (k.width - bl * 2) / 100, lh = (k.height - bt * 2) / 100;
    return w && h ? { l: (r.left - k.left - bl) / lw, t: (r.top - k.top - bt) / lh, w: r.width / lw, h: r.height / lh } : null;
  }
  function letak() {
    poster.forEach(function (p) {
      var g = kotakGambar(p); if (!g) return;
      p.btn.style.left = (g.l + g.w / 2) + "%"; p.btn.style.top = (g.t + g.h / 2) + "%";
    });
  }
  function jeda() {
    var l = document.getElementById("gv-l"), m = l && l.querySelector("video,iframe"); if (!m) return;
    try { if (m.pause) m.pause(); else m.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', "*"); } catch (e) {}
  }
  /* panjangkan ruang gambar sebanyak dh: LadiPage guna kedudukan mutlak, jadi pada setiap aras (kad -> seksyen) turunkan apa yang di bawah gambar,
     tinggikan kotak latar dan bekas yang memuatkan gambar, kemudian seksyen. Setiap perubahan disimpan untuk dipulihkan. */
  var ubah = [];
  function gaya(e, p, v) { ubah.push([e, p, e.style.getPropertyValue(p), e.style.getPropertyPriority(p)]); e.style.setProperty(p, v, "important"); }
  function pulih() { while (ubah.length) { var u = ubah.pop(); if (u[2]) u[0].style.setProperty(u[1], u[2], u[3]); else u[0].style.removeProperty(u[1]); } }
  function panjang(p, dh) {
    var sek = p.el.closest(".ladi-section");
    if (!sek) { gaya(p.el, "margin-bottom", dh + "px"); return; }                                                  /* pratonton tempatan (susun atur biasa) */
    var g = p.el.getBoundingClientRect(), x = p.el.closest(".ladi-element"), kerja = [], i, e, r;
    while (x && x !== sek) {
      var adik = x.parentElement.children;
      for (i = 0; i < adik.length; i++) {
        e = adik[i]; if (e === x || !e.classList.contains("ladi-element")) continue;
        r = e.getBoundingClientRect();
        if (r.top >= g.bottom - 3) kerja.push([e, "translate", "0 " + dh + "px"]);
        else if (r.top <= g.top + 3 && r.bottom >= g.bottom + 20 && r.left <= g.left + 4 && r.right >= g.right - 4) kerja.push([e, "height", (e.offsetHeight + dh) + "px"]);
      }
      var bapa = x.parentElement.closest(".ladi-element"); if (!bapa || !sek.contains(bapa)) break;
      kerja.push([bapa, "height", (bapa.offsetHeight + dh) + "px"]); x = bapa;
    }
    var c = sek.querySelector(".ladi-container"); kerja.push([sek, "height", (sek.offsetHeight + dh) + "px"]); if (c) kerja.push([c, "height", (c.offsetHeight + dh) + "px"]);
    for (i = 0; i < kerja.length; i++) gaya(kerja[i][0], kerja[i][1], kerja[i][2]);
  }
  function tutupVideo() {
    if (!aktif) return;
    var l = document.getElementById("gv-l"), v = l && l.querySelector("video");
    if (v) { try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} }
    if (l) l.parentNode.removeChild(l);
    pulih(); aktif.btn.style.display = ""; aktif = null; letak();
  }
  function buka(p) {
    var asal = p.el.getBoundingClientRect().top; tutupVideo();
    var k = p.kad.getBoundingClientRect(), g = p.el.getBoundingClientRect(), c = getComputedStyle(p.kad), rad = getComputedStyle(p.el);
    var tinggi = p.tegak ? Math.max(g.height, Math.min(g.width * 16 / 9, window.innerHeight * 0.72, 620)) : g.height, mp4 = /^https:/.test(p.id);
    var l = document.createElement("div"); l.id = "gv-l"; l.className = p.tegak ? "t" : "l";
    l.style.left = (g.left - k.left - (parseFloat(c.borderLeftWidth) || 0)) + "px"; l.style.top = (g.top - k.top - (parseFloat(c.borderTopWidth) || 0)) + "px";
    l.style.width = g.width + "px"; l.style.height = tinggi + "px";
    l.style.borderRadius = (parseFloat(rad.borderTopLeftRadius) || 17) + "px " + (parseFloat(rad.borderTopRightRadius) || 17) + "px 0 0";
    l.innerHTML = (mp4 ? '<video src="' + p.id + '" controls autoplay playsinline webkit-playsinline preload="auto"></video>' :
      '<iframe src="https://www.youtube-nocookie.com/embed/' + p.id + '?autoplay=1&playsinline=1&rel=0&enablejsapi=1" title="Video TOTALMEN Betalife" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>') +
      '<div id="gv-x" role="button" tabindex="0" aria-label="Tutup video"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></div>';
    if (tinggi > g.height + 1) panjang(p, Math.round(tinggi - g.height));
    p.kad.appendChild(l); p.btn.style.display = "none"; aktif = p;
    var v = l.querySelector("video");
    if (v) { v.addEventListener("ended", tutupVideo); try { var j = v.play(); if (j && j.catch) j.catch(function () {}); } catch (e) {} }
    /* video lama di atas mungkin baru mengecil: kekalkan kad ini di tempatnya, kemudian pastikan seluruh video nampak */
    var d = p.el.getBoundingClientRect().top - asal; if (Math.abs(d) > 1) window.scrollBy(0, d);
    var r = l.getBoundingClientRect();
    if (r.top < 8 || r.bottom > window.innerHeight - 8) window.scrollBy({ top: r.top - Math.max(10, (window.innerHeight - r.height) / 3), behavior: "smooth" });
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") tutupVideo(); });

  document.addEventListener("click", function (e) {
    var x = e.target, i, r;
    if (x.closest && x.closest("#gv-x")) { e.preventDefault(); e.stopPropagation(); tutupVideo(); return; }
    if (x.closest && x.closest("#gv-l")) return;                                                                  /* kawalan video sendiri */
    for (i = 0; i < poster.length; i++) {
      if (poster[i] === aktif) continue;
      r = poster[i].el.getBoundingClientRect();
      if ((x.closest && x.closest(".gv-p") === poster[i].btn) || (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)) {
        e.preventDefault(); e.stopPropagation(); buka(poster[i]); return;
      }
    }
  }, true);
  function mula() { try { if (!poster.length) cariPoster(); } catch (e) {} }
  if (document.readyState !== "loading") mula();
  document.addEventListener("DOMContentLoaded", mula);
  window.addEventListener("load", mula);
})();
