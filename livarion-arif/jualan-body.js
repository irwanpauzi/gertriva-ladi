/* ============================================================
   LIVARION ARIF FLOW BARU — PAGE JUALAN v1.0 (2026-12-29). Pakej 1 botol RM99, 3 botol RM199, 5 botol RM299.
   Tempat: LadiPage 6923f1b948f7bd0012c99d07 (www.livarion.my) -> Settings > Insert Code > Body. Fail ini dijana (python3 ladipage/bina-skrip.py); ubah jualan-sumber.js, borang.js, kongsi.js.
   Elemen dicari ikut NAMA FAIL gambar dan AYAT, bukan ID (ID LadiPage berubah setiap import).
   ============================================================ */
(function () {
  if (window.__lvrFlow) return; window.__lvrFlow = 1;

  /* ===== TETAPAN ===== */
  var RIBEN_SENGET = true;     /* riben senget macam rujukan. false = lurus */
  var VIDEO = { azhar: "https://www.youtube.com/shorts/QflJLYc9Z6s", mas: "https://www.youtube.com/shorts/ztWZFeqsmdI", akak: "https://www.youtube.com/shorts/3xWH-H8rF5U", pakcik: "https://www.youtube.com/shorts/8D39y8B3jzI", abang: "https://www.youtube.com/shorts/Iqmuk_aR6sM" };
  var TEMPATAN = location.protocol === "file:", ASAS = TEMPATAN ? "gambar/" : "https://cdn.jsdelivr.net/gh/irwanpauzi/gertriva-ladi@f1deda9839e9a905eae1ee71f04c390746d8fe21/livarion-arif/gambar/";
  var UJIAN = /[?&]ujian=1(&|$)/.test(location.search);
  /* telefon yang minta "kurangkan gerakan": hanya skrol automatik dan denyutan butang video dimatikan. Animasi organ, meter dan slider ialah ISI page, jadi mesti tetap bergerak */
  var TENANG = !!(window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches);
  var F = "'Be Vietnam Pro',sans-serif";

  /* ===== TETAPAN BERSAMA: page jualan + page terima kasih (ladipage/kongsi.js) ===== */
  /* Set n8n LIVARION ARIF sendiri (workflow "Livarion Arif ..."). JANGAN letak alamat n8n page lain di sini: tempahan akan bercampur. Kosong = sistem dimatikan, COD jadi lead LadiPage sahaja */
  var N8N = "https://n8n.gbnetwork-76294039.gbnet.cloud/webhook/livarion-arif-";      /* + "tempah" / "semak". n8n mencipta link Bayarcash, menerima callback dan mengesahkan bayaran */
  var TQ = "https://www.livarion.my/thankyou";          /* page terima kasih. Kalau alamat page ditukar, tukar juga const TQ dalam nod n8n "Sahkan Tempahan" */
  var JUALAN = "https://www.livarion.my/";            /* page jualan */
  var WA = "60147683846";                                   /* WhatsApp pengesahan tempahan (Arif) */
  var CAPI_N8N = false;                                     /* true HANYA bila n8n dah ada token Conversions API pixel ini dan menghantar InitiateCheckout + Purchase sendiri */
  var AWALAN = "laFB";                                      /* awalan simpanan dalam pelayar pelanggan */
  var PENERIMA = "TOTALMEN (M) SDN. BHD.";
  var POS_TIMUR = 15, TIMUR = /^(Sabah|Sarawak|WP Labuan)$/;                          /* harga dan pos kena sama dengan n8n: nod Sahkan Tempahan */
  var PAKEJ = {
    "1": { nama: "PAKEJ MELEGAKAN", harga: 99, biasa: 129, sub: "1 botol + 2 ebook + stokin terapi", dapat: "2 ebook bernilai RM50 dan stokin terapi", hadiah: "2 Ebook (nilai RM50), Stokin Terapi", g: "lv-pk-1", tag: "JIMAT RM30" },
    "3": { nama: "PAKEJ PENJAGAAN MAKSIMUM", harga: 199, biasa: 387, sub: "3 botol + 2 ebook + Kinoki, tasbih, stokin", dapat: "2 ebook bernilai RM50, Kinoki, tasbih digital dan stokin terapi", hadiah: "2 Ebook (nilai RM50), Kinoki, Tasbih Digital, Stokin Terapi", g: "lv-pk-3", tag: "PALING LARIS" },
    "5": { nama: "PAKEJ PALING JIMAT", harga: 299, biasa: 645, sub: "5 botol + 2 ebook + Kinoki, tasbih, stokin", dapat: "2 ebook bernilai RM50, Kinoki, tasbih digital dan stokin terapi", hadiah: "2 Ebook (nilai RM50), Kinoki, Tasbih Digital, Stokin Terapi", g: "lv-pk-5", tag: "JIMAT RM346" }
  };
  /* ebook hadiah: [tajuk, fail PDF]. Dalam WhatsApp, link ialah page jualan + "?ebook=1" (buka panel ebook) */
  var EBOOK = [["Makan Sedap Tanpa Beban Hati", "https://cdn.jsdelivr.net/gh/irwanpauzi/gertriva-ladi@f1deda9839e9a905eae1ee71f04c390746d8fe21/livarion-arif/ebook/makan-sedap-tanpa-beban-hati.pdf"], ["Pelan 45 Hari Hati &amp; Ginjal", "https://cdn.jsdelivr.net/gh/irwanpauzi/gertriva-ladi@f1deda9839e9a905eae1ee71f04c390746d8fe21/livarion-arif/ebook/pelan-45-hari-hati-ginjal.pdf"]];
  var BAYAR = { fpx: "Online Banking (FPX)", spaylater: "SPayLater", kad: "Kad Kredit / Debit", cod: "COD" };
  var RE_REF = /^LA-[A-Z0-9]{8,20}$/;
  function sv(d, w) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (w || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  var IK_TIK = "M5 12.500l4.500 4.500L19 7.500", IK_PERISAI = "M12 3l7.500 2.800v5.400c0 4.800-3 8-7.500 9.800-4.500-1.800-7.500-5-7.500-9.800V5.800zM8.700 12l2.400 2.400 4.300-4.500",
    IK_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a9.900 9.900 0 0 0-8.500 15L2 22l5.200-1.400A9.900 9.900 0 1 0 12 2zm5.700 14c-.2.700-1.400 1.300-2 1.400-.5.100-1.200.100-1.900-.1-.4-.1-1-.3-1.700-.6-3-1.300-5-4.300-5.100-4.500-.1-.2-1.200-1.600-1.200-3.100s.8-2.200 1-2.500c.3-.3.600-.3.800-.3h.600c.2 0 .4 0 .7.500l.9 2.200c.1.200.1.300 0 .5l-.3.500-.5.500c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.400 2.400 1.500.3.200.5.100.6 0l.9-1c.2-.3.4-.2.700-.1l2.100 1c.3.100.5.200.5.300.1.200.1.600-.1 1.100z"/></svg>';
  function kira(d) { var p = PAKEJ[d.pakej] || PAKEJ["3"], pos = d.timur || TIMUR.test(d.negeri || "") ? POS_TIMUR : 0; return { p: p, pos: pos, jumlah: p.harga + pos }; }
  function buatRef() { var s = Math.floor((Date.now() - 1767225600000) / 1000).toString(36), h = "23456789ABCDEFGHJKMNPQRSTUVWXYZ", r = ""; for (var i = 0; i < 4; i++) r += h.charAt(Math.floor(Math.random() * h.length)); return ("LA-" + ("00000" + s).slice(-6) + r).toUpperCase(); }
  /* tempahan terakhir pada pelayar ini (7 hari): page terima kasih tunjuk alamat, dan borang boleh diisi semula */
  function simpan(d) { var s = JSON.stringify(d); try { localStorage.setItem(AWALAN + "_tempahan", s); } catch (e) {} try { sessionStorage.setItem(AWALAN + "_tempahan", s); } catch (e) {} }
  function baca() {
    var d = null; ["localStorage", "sessionStorage"].forEach(function (n) { if (!d) try { d = JSON.parse(window[n].getItem(AWALAN + "_tempahan") || "null"); } catch (e) {} });
    return d && RE_REF.test(String(d.ref)) && PAKEJ[d.pakej] && BAYAR[d.bayar] && Date.now() - (+d.masa || 0) < 6048e5 ? d : null;
  }
  function tunggu(t) { return new Promise(function (r) { setTimeout(r, t); }); }
  function minta(url, pilihan, had) {
    return new Promise(function (ya, tak) {
      var t = setTimeout(function () { tak(new Error("masa tamat")); }, had);
      fetch(url, pilihan).then(function (r) { return r.json(); }).then(function (j) { clearTimeout(t); ya(j); }, function (e) { clearTimeout(t); tak(e); });
    });
  }
  /* no. order sama: n8n tak buat tempahan kedua, jadi selamat dihantar semula bila internet terputus */
  function hantarN8N(b) {
    b.fbp = kuki("_fbp"); b.fbc = klikIklan();
    var p = { method: "POST", headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify(b), keepalive: true };
    return minta(N8N + "tempah", p, 15000).then(null, function () { return tunggu(1500).then(function () { return minta(N8N + "tempah", p, 15000); }); });
  }
  /* ===== padanan iklan Meta (untuk naikkan EMQ) =====
     _fbp dan _fbc ikut dihantar bersama order. Bila CAPI_N8N = true, n8n menghantar event dari server bersama data ini. Sekarang belum: pixel page ini tiada token dalam n8n. */
  function kuki(n) { var m = new RegExp("(?:^|; )" + n + "=([^;]*)").exec(document.cookie), v = ""; try { v = m ? decodeURIComponent(m[1]) : ""; } catch (e) {} return /^fb\.\d\.\d{10,14}\../.test(v) ? v : ""; }
  /* klik iklan: pixel menyimpan fbclid dalam kuki _fbc. Kalau pixel lambat atau disekat, nilai yang sama dibina sendiri daripada alamat page */
  function klikIklan() {
    var k = AWALAN + "_fbc", m = /[?&]fbclid=([\w.-]{10,500})/.exec(location.search), c = kuki("_fbc"), s = ""; try { s = localStorage.getItem(k) || ""; } catch (e) {}
    if (m && s.slice(-m[1].length - 1) !== "." + m[1]) { s = "fb.1." + Date.now() + "." + m[1]; try { localStorage.setItem(k, s); } catch (e) {} }
    return c && (!m || c.indexOf(m[1]) > 0) ? c : s || c;
  }
  klikIklan();
  /* butiran pelanggan untuk pixel. fbevents.js menukar semuanya kepada SHA-256 dalam pelayar sebelum dihantar. Bentuknya mesti sama dengan nod n8n "Bina event".
     Negeri tak dihantar dari sini: fbevents.js memotongnya kepada 2 huruf (Sabah dan Sarawak jadi "sa"). n8n menghantar nama penuh. */
  function padanan(d) {
    function h(s) { return String(s || "").toLowerCase().replace(/[^0-9a-z\u00c0-\uffff]/g, ""); }
    var t = String(d.tel || "").replace(/\D/g, "").replace(/^0+/, ""), W = String(d.nama || "").split(/\s+/).map(h).filter(function (x) { return x && !/^(bin|binti|bt|bte|al|ap|anak)$/.test(x); }), p = { country: "my" }, x;
    var q = { em: String(d.email || "").replace(/\s/g, "").toLowerCase(), ph: t && (/^60/.test(t) ? t : "60" + t), fn: W[0], ln: W.length > 1 ? W[W.length - 1] : "", ct: h(d.daerah), zp: String(d.poskod || "").replace(/\D/g, ""), external_id: String(d.ref || "").toLowerCase() };
    for (x in q) if (q[x]) p[x] = q[x]; return p;
  }
  function pixel() { var c = window.ladi_conversion_api; return (c && c.facebook && c.facebook.pixels) || []; }      /* nombor pixel dalam Settings LadiPage */
  function selamat(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function pergi(u) { if (window.__gdPergi) window.__gdPergi(u); else location.href = u; }
  /* event iklan melalui pixel dalam Settings LadiPage. Order ujian = tiada event. id = sekali sahaja bagi setiap order.
     CAPI_N8N = false (sekarang): SEMUA event melalui ladi_fbq. LadiPage menghantar event pelayar DAN salinan servernya (Conversions API dalam Settings)
     dengan ID rawak yang sama, jadi Meta kira sekali. Jangan tukar kepada fbq terus selagi n8n tak menghantar salinan server: separuh API akan hilang.
     CAPI_N8N = true: event yang ada id (InitiateCheckout, Purchase, CompletePayment) terus melalui fbq dengan id order, sepadan dengan event n8n. */
  function ev(nama, d, id) {
    if (UJIAN || d.ujian) return; var q = kira(d), n = +d.pakej || 1, cuba = 0, k = AWALAN + "_ev_" + nama + "_" + (id || "");
    if (id) try { if (localStorage.getItem(k)) return; } catch (e) {}
    (function h() {
      var f = id && CAPI_N8N ? window.fbq : window.ladi_fbq || (cuba > 9 ? window.fbq : null); if (!f || (id && (!window.fbq || !pixel().length))) { if (++cuba < 30) setTimeout(h, 300); return; }
      try {
        if (id) pixel().forEach(function (p) { window.fbq("init", p, padanan(d)); });
        f(nama === "CompletePayment" ? "trackCustom" : "track", nama, { content_name: "LIVARION " + n + " Botol", content_type: "product", content_ids: ["livarion-" + n], value: q.jumlah, currency: "MYR", num_items: n }, id && CAPI_N8N ? { eventID: id } : {}); if (id) localStorage.setItem(k, "1");
      } catch (e) {}
    })();
  }
  /* st: cod / berjaya = sahkan tempahan (dengan hadiah); borang = tempahan dihantar melalui WhatsApp; lain = pertanyaan */
  function mesejWA(d, st) {
    var siap = st === "cod" || st === "berjaya", b = [siap ? "Salam, saya nak sahkan tempahan LIVARION." : st === "borang" ? "Salam, saya nak buat tempahan LIVARION." : "Salam, saya nak tanya tentang tempahan LIVARION saya.", ""], q = PAKEJ[d.pakej] ? kira(d) : null;
    if (d.ref) b.push("No. tempahan: " + d.ref);
    if (q) b.push("Pakej: " + q.p.nama + " (" + d.pakej + " Botol) - RM" + q.jumlah + (q.pos ? " (termasuk pos RM" + q.pos + ")" : ""));
    if (BAYAR[d.bayar]) b.push("Bayaran: " + (d.bayar === "cod" ? "COD (bayar semasa terima)" : BAYAR[d.bayar] + (st === "berjaya" ? " - SUDAH DIBAYAR" : st === "gagal" ? " - BELUM BERJAYA" : " - belum disahkan")));
    if (d.nama) b.push("Nama: " + d.nama, "No. Tel: " + d.tel, "Alamat: " + d.alamat + ", " + d.poskod + " " + d.daerah + ", " + d.negeri);
    b.push("", "Terima kasih.");
    if (siap) { if (q) b.push("", "Hadiah percuma: " + q.p.hadiah); b.push("", "Baca 2 ebook saya di sini:", JUALAN + "?ebook=1"); }
    return "https://wa.me/" + WA + "?text=" + encodeURIComponent(b.join("\n"));
  }

  /* ===== alat bersama ===== */
  try {
    document.documentElement.setAttribute("translate", "no");
    var mt = document.createElement("meta"); mt.name = "google"; mt.content = "notranslate"; document.head.appendChild(mt);
  } catch (e) {}
  function semua(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function teks(e) { return String((e && e.textContent) || "").replace(/\s+/g, " ").trim(); }
  function kot(e) { return e.getBoundingClientRect(); }
  function buat(t, k, h) { var e = document.createElement(t); if (k) e.className = k; if (h != null) e.innerHTML = h; return e; }
  function seksyen(e) { return e && e.closest(".ladi-section, #lvr > section"); }
  var AYAT = ".ladi-paragraph, .ladi-headline, #lvr p, #lvr h1, #lvr h2, #lvr button, #lvr a";
  function cari(re, dalam) { return semua(AYAT, dalam).filter(function (e) { return re.test(teks(e)); }); }
  /* LadiPage simpan gambar sebagai latar CSS: baca nama fail daripada peraturan gaya (tak terjejas oleh lazyload) */
  var PETA = {};
  function namaFail(u) { var m = /\/([A-Za-z0-9_-]+?)(?:-\d{14}-[\w-]+)?\.(?:webp|png|jpe?g|gif)/.exec("/" + String(u).split("?")[0].split("/").pop()); return m ? m[1] : ""; }
  function petaGambar() {
    function tambah(n, e) { if (n && (PETA[n] = PETA[n] || []).indexOf(e) < 0) PETA[n].push(e); }
    function baca(R) {
      for (var i = 0; R && i < R.length; i++) {
        var r = R[i], b; if (r.cssRules && r.cssRules.length && !r.selectorText) { baca(r.cssRules); continue; }
        b = r.style && r.style.backgroundImage; if (!b || !/url\(/.test(b) || !r.selectorText) continue;
        var n = namaFail(b.replace(/^url\(["']?|["']?\)$/g, "")); if (n) try { semua(r.selectorText).forEach(function (e) { tambah(n, e); }); } catch (x) {}
      }
    }
    semua("#lvr img").forEach(function (i) { tambah(namaFail(i.getAttribute("src")), i); });
    for (var i = 0; i < document.styleSheets.length; i++) try { baca(document.styleSheets[i].cssRules); } catch (e) {}
  }
  function gambar(n) { return PETA[n] || []; }
  function halang(e) { e.preventDefault(); e.stopPropagation(); if (e.stopImmediatePropagation) e.stopImmediatePropagation(); }
  function pesan(t, ok) {
    var m = document.getElementById("gb-m"); if (!m) { m = buat("div", "x"); m.id = "gb-m"; var g = buat("style"); g.textContent = "#gb-m{position:fixed;z-index:90000060;left:50%;bottom:22px;width:calc(100% - 32px);max-width:460px;transform:translate(-50%,0);padding:14px 18px;border-radius:13px;background:#b3110f;color:#fff;font:700 15px/1.45 " + F + ";text-align:center;box-shadow:0 12px 30px rgba(0,0,0,.3);transition:opacity .25s;box-sizing:border-box}#gb-m.x{opacity:0;pointer-events:none}"; document.head.appendChild(g); m.setAttribute("role", "alert"); document.body.appendChild(m); }
    m.style.background = ok ? "#1b6b37" : ""; m.textContent = t; m.className = ""; clearTimeout(m.gd); m.gd = setTimeout(function () { m.className = "x"; }, 5200);
  }

  /* ===== alat ===== */
  function el(e) { return (e && e.closest(".ladi-element")) || e; }
  function luncur(e, jarak) {
    if (!e) return; var y = kot(e).top + window.pageYOffset - (jarak || 0);
    try { window.scrollTo({ top: y, behavior: TENANG ? "auto" : "smooth" }); } catch (x) { window.scrollTo(0, y); }
  }
  function bilaNampak(e, f, r) {
    if (!("IntersectionObserver" in window)) { f(true); return; }
    new IntersectionObserver(function (L) { f(L[L.length - 1].isIntersecting); }, { threshold: r || 0.35 }).observe(e);
  }
  function bekas(g) { return g.closest(".ladi-image") || g; }
  /* LadiPage guna background-size:cover. Bila tinggi kotak berpecahan (16.25px), Chrome bundarkan ke atas dan gambar membesar: huruf hujung logo hilang pada skrin komputer */
  function logoPenuh() {
    ["bayar-spaylater", "bayar-fpx", "bayar-kad", "lv-logo", "lv-logo-putih"].forEach(function (n) {
      gambar(n).forEach(function (g) { if (g.tagName !== "IMG") g.style.setProperty("background-size", "100% 100%", "important"); });
    });
  }

  buat("i"); (function () {
    var s = buat("style"); s.textContent =
      ".gd-o{position:relative;width:100%;font-family:" + F + "}.gd-o *{box-sizing:border-box;margin:0;padding:0}.gd-o .pt{width:93.75%;margin:0 auto}" +
      ".gd-o .gd-kd{margin:4px 6px 0;height:158px;padding:14px 16px 0;border-radius:16px;background:#fff;border:1.5px solid #dcebe1;box-shadow:0 4px 9px rgba(20,60,35,.10)}.gd-o .gd-kh{font:400 14.5px/1.45 " + F + "}" +
      ".gd-o .gd-ka{display:flex;align-items:center;gap:9px}.gd-o .gd-kn{min-width:32px;height:23px;padding:0 8px;border-radius:99px;background:#e2473d;color:#fff;text-align:center;font:800 13px/23px " + F + "}.gd-o .gd-kl{font:700 12.5px/1.3 " + F + ";color:#d8372d}" +
      ".gd-o .gd-kt{margin-top:7px;font:800 18px/1.25 " + F + ";color:#1b4a2a}.gd-o .gd-kh{margin-top:5px;color:#4b5c51}" +
      ".gd-o .sg{display:grid;grid-template-columns:repeat(8,1fr);gap:0;margin:2px 19px 0}.gd-o button{height:29px;padding:0 3px;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}.gd-o button i{display:block;height:5px;border-radius:9px;background:#dde5e0;transition:background .3s}" +
      ".gd-t{position:absolute;left:0;top:0;width:100%;height:100%;cursor:pointer;-webkit-tap-highlight-color:transparent;z-index:3}.gd-t svg{position:absolute;left:3.75%;top:5.2%;width:12.1%;height:auto;opacity:0;transform:scale(.4);transition:opacity .15s,transform .25s cubic-bezier(.3,1.6,.6,1)}.gd-t[aria-checked=true] svg{opacity:1;transform:none}.gd-t:focus-visible{outline:3px solid #f2b31b;outline-offset:-3px}" +
      ".gd-k{position:absolute;top:50%;left:4%;z-index:4;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:50%;background:#fff;border:5px solid #2f8a4c;box-shadow:0 3px 8px rgba(0,0,0,.35);transition:left 1.9s cubic-bezier(.3,.7,.3,1)}" +
      "#gd-h{position:fixed;z-index:9990;left:50%;top:8px;width:calc(100% - 36px);max-width:680px;transform:translate(-50%,-140%);opacity:0;transition:transform .3s,opacity .3s;display:grid;grid-template-columns:74px repeat(3,1fr);gap:8px;align-items:center;padding:9px 12px;border-radius:16px;background:#fffcf0;box-shadow:0 8px 24px rgba(20,60,35,.28);pointer-events:none;box-sizing:border-box}#gd-h.on{transform:translate(-50%,0);opacity:1}" +
      "#gd-h .b{width:64px;height:64px;padding-top:9px;border-radius:50%;background:#fff;border:4px solid #1b4a2a;box-sizing:border-box;text-align:center;color:#1b4a2a;font:800 11px/1.2 " + F + "}#gd-h .b b{display:block;font:800 24px/1.05 " + F + "}" +
      "#gd-h .k{padding:8px 2px 7px;border-radius:11px;border:1.5px dashed #b9cbbf;color:#9db0a4;text-align:center;font:700 12px/1.3 " + F + ";transition:background .3s,color .3s}#gd-h .k svg{display:block;width:21px;height:21px;margin:0 auto 2px}#gd-h .k.on{background:#1b4a2a;border:1.5px solid #1b4a2a;color:#fff}" +
      ".gv-p{position:absolute;z-index:40;width:74px;height:74px;margin:-37px 0 0 -37px;border-radius:50%;cursor:pointer;-webkit-tap-highlight-color:transparent}.gv-p:after{content:'';position:absolute;inset:8px;border-radius:50%;border:3px solid rgba(255,255,255,.9);animation:gdnadi 1.8s ease-out infinite}@keyframes gdnadi{0%{transform:scale(.92);opacity:.9}100%{transform:scale(1.55);opacity:0}}" +
      "#gv-l{position:absolute;z-index:90;overflow:hidden;background:#06180f}#gv-l iframe,#gv-l video{position:absolute;left:0;top:0;width:100%;height:100%;border:0;background:#06180f;object-fit:contain}" +
      ".gd-x{position:absolute;z-index:2;right:8px;top:8px;width:38px;height:38px;border-radius:50%;background:rgba(0,0,0,.62);cursor:pointer;-webkit-tap-highlight-color:transparent}.gd-x svg{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px 0 0 -9px;stroke:#fff;stroke-width:2.6;stroke-linecap:round;pointer-events:none}" +
      "#gd-z{position:fixed;z-index:90000090;left:0;top:0;right:0;bottom:0;overflow:auto;background:rgba(6,20,12,.88);-webkit-overflow-scrolling:touch}#gd-z img{display:block;width:calc(100% - 24px);max-width:860px;height:auto;margin:58px auto 30px;border-radius:8px;background:#fff}#gd-z .gd-x{position:fixed;right:12px;top:10px;background:#fff}#gd-z .gd-x svg{stroke:#12351e}" +
      ".gd-kcl{cursor:pointer;transition:opacity .25s,box-shadow .25s}.gd-kcl.lain{opacity:.5}.gd-kcl.ini{box-shadow:0 0 0 3px #1b4a2a;border-radius:9px}" +
      "#gd-p{position:fixed;z-index:9980;left:12px;bottom:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));box-sizing:border-box;width:calc(100% - 24px);max-width:336px;display:flex;align-items:center;gap:10px;padding:8px 30px 8px 8px;border-radius:15px;background:#fff;border:1px solid #bfe0cb;border-left:5px solid #1f8a47;box-shadow:0 10px 30px rgba(12,50,28,.26);font:500 14.5px/1.4 " + F + ";color:#26352c;text-align:left;pointer-events:none;transition:transform .45s cubic-bezier(.2,.9,.3,1.1),opacity .3s,visibility .45s}#gd-p.x{transform:translateY(130%);opacity:0;visibility:hidden}" +
      "#gd-p img{flex:0 0 58px;width:58px;height:58px;object-fit:contain;padding:3px;border-radius:10px;background:#eaf4ed;box-sizing:border-box}#gd-p b{font-weight:800;font-size:15.5px;color:#12351e}#gd-p i{font-style:normal;font-weight:800;font-size:14px;color:#c40d1c;white-space:nowrap}#gd-p u{text-decoration:none;color:#52645a;font-size:14px}#gd-p .t{position:absolute;right:0;top:0;width:34px;height:34px;color:#6b7a71;cursor:pointer;pointer-events:auto;-webkit-tap-highlight-color:transparent}#gd-p .t svg{position:absolute;left:11px;top:9px;width:15px;height:15px;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}#gd-p.x .t{pointer-events:none}" +
      ".gd-cop{position:absolute;z-index:5;width:72px;height:72px;transform:rotate(9deg);filter:drop-shadow(0 4px 6px rgba(90,0,0,.3));pointer-events:none}.gd-cop svg{display:block;width:100%;height:100%}.gd-cop text{font:800 15px 'Be Vietnam Pro',sans-serif;fill:#fff;text-anchor:middle}.gd-cop .b{font-size:19.5px;fill:#ffe14a}" +
      ".gd-lr{position:absolute;z-index:6;right:50%;top:-14px;transform:translateX(50%);display:flex;align-items:center;gap:4px;height:25px;padding:0 9px 0 7px;border-radius:99px;background:#d11f1f;background:linear-gradient(180deg,#ee2f2a,#bd1217);font:800 11.5px/25px 'Be Vietnam Pro',sans-serif;color:#fff;white-space:nowrap;box-shadow:0 3px 8px rgba(0,0,0,.3);pointer-events:none}.gd-lr svg{width:14px;height:14px;color:#ffd45a}" +
      "@media (prefers-reduced-motion:reduce){.gv-p:after{animation:none}}";
    (document.head || document.documentElement).appendChild(s);
  })();
  /* ===== kad pakej 3 botol: cop PALING LARIS pada gambar, riben pada butang tab ===== */
  var MAHKOTA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 8l4.600 3.600L12 4.500l4.400 7.100L21 8l-1.700 10.500H4.700z"/></svg>';
  function paksa(e, o) { for (var k in o) e.style.setProperty(k, o[k], "important"); }
  /* Panel tab yang tertutup tiada saiz, jadi kedudukan dibaca daripada CSS, bukan daripada paparan. */
  function cop() {
    function bunga(a, b) { for (var i = 0, r = [], j, s; i < 44; i++) { j = i % 2 ? b : a; s = i * Math.PI / 22; r.push((50 + j * Math.sin(s)).toFixed(1) + " " + (50 - j * Math.cos(s)).toFixed(1)); } return "M" + r.join("L") + "z"; }
    return '<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="gd-cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0342e"/><stop offset="1" stop-color="#b00e13"/></linearGradient></defs><path d="' + bunga(50, 45.5) + '" fill="#f2b31b"/><path d="' + bunga(46, 41.5) +
      '" fill="url(#gd-cg)"/><circle cx="50" cy="50" r="36.5" fill="none" stroke="#ffd45a" stroke-width="1.6"/><path d="M39.500 33.500l-2-11.500 6.700 4.800L50 18l5.800 8.800 6.700-4.800-2 11.500z" fill="#ffd45a"/><text x="50" y="51">PALING</text><text x="50" y="70.500" class="b">LARIS</text></svg>';
  }
  function kadPakej() {
    function px(e, n) { return parseFloat(getComputedStyle(e)[n]) || 0; }
    cari(/^PAKEJ PENJAGAAN MAKSIMUM$/).forEach(function (t) {
      var e = el(t), g = e.parentElement, a = px(e, "top"), i, c; if (e === t || t.getAttribute("data-gk") || !/BELI COD/.test(teks(g))) return; t.setAttribute("data-gk", "1");
      Array.prototype.forEach.call(g.children, function (x) { if (!i && x !== e && x.querySelector(".ladi-image") && px(x, "width") > 90 && px(x, "top") < a + 90) i = x; }); if (!i) return;
      c = document.createElement("div"); c.className = "gd-cop"; c.setAttribute("role", "img"); c.setAttribute("aria-label", "Paling laris"); c.innerHTML = cop(); c.style.left = px(i, "left") + px(i, "width") - 56 + "px"; c.style.top = px(i, "top") - 8 + "px"; i.style.translate = "-9px 10px"; g.appendChild(c);
    });
    if (!document.querySelector(".gd-lr")) semua(".ladi-element").filter(function (x) { return /^3 Botol RM ?199$/i.test(teks(x)); }).slice(0, 1).forEach(function (x) { var c = document.createElement("div"); c.className = "gd-lr"; c.innerHTML = MAHKOTA + "PALING LARIS"; x.appendChild(c); });
  }
  var PANGKAH = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';

  /* ===== 1. animasi organ hidup ===== */
var LVR_BABAK=[
 ['01','PUNCANYA','Selalunya bermula dari cara makan','Manis, berminyak, makan lewat malam, kurang bergerak. Hari-hari macam ni, hati yang tanggung dulu.'],
 ['02','DALAM DARAH','Gula dan lemak naik','Hati yang kena proses. Gula yang berlebihan pula ditukar jadi lemak.'],
 ['03','DI HATI','Hati mula simpan lemak','Sikit-sikit lemak terkumpul dalam hati. Masa ni selalunya tak rasa sakit langsung.'],
 ['04','DI HATI','Hati kerja lebih masa','Hati yang penuh lemak susah nak buat kerja. Badan mula berat, cepat letih, perut kembung.'],
 ['05','HATI KE BUAH PINGGANG','Buah pinggang pun terkesan','Kajian 1.2 juta orang: yang ada hati berlemak lebih berisiko dapat masalah buah pinggang.'],
 ['06','DI BUAH PINGGANG','Kencing berbuih, kerap ke tandas','Buah pinggang tapis darah siang malam. Bila terbeban, tandanya nampak pada air kencing.'],
 ['07','SATU BADAN','Letih, perut buncit, kaki bengkak','Bila tanda dah keluar, baru kita perasan. Padahal hati dah lama terbeban.'],
 ['✓','JAWAPANNYA','LIVARION, 6 bahan untuk hati','Milk thistle, artichoke, dandelion dan 3 lagi. Kunyah 1 tablet sebelum makan, 2 kali sehari.']];
function lvrOrgan(hos,asas){
 var g='http://www.w3.org/2000/svg',i=function(f,x,y,w,h,id,o){return '<image id="'+id+'" href="'+asas+f+'.webp" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" opacity="'+(o||0)+'"/>'};
 var lb=function(x,y,t,a,x1,y1,x2,y2){return '<path d="M'+x1+' '+y1+'L'+x2+' '+y2+'" stroke="#9fb5a7" stroke-width="1" stroke-dasharray="1.5 3" stroke-linecap="round"/><text x="'+x+'" y="'+y+'" text-anchor="'+a+'" class="lb">'+t+'</text>'};
 var pil=function(id,x,y,w,t,c){return '<g id="'+id+'" opacity="0"><rect x="'+(x-w/2)+'" y="'+(y-11)+'" width="'+w+'" height="22" rx="11" fill="'+c+'"/><text x="'+x+'" y="'+(y+3.900)+'" text-anchor="middle" class="pl">'+t+'</text></g>'};
 hos.innerHTML='<svg xmlns="'+g+'" viewBox="0 0 360 462" style="display:block;width:100%;height:auto" role="img" aria-label="Animasi lemak terkumpul di hati, kemudian buah pinggang dan badan terkesan"><defs>'+
 '<style>.lb{font:700 9.500px "Be Vietnam Pro",sans-serif;fill:#74877b;letter-spacing:1px}.pl{font:800 10.500px "Be Vietnam Pro",sans-serif;fill:#fff;letter-spacing:.2px}</style>'+
 '<radialGradient id="gA"><stop offset="0" stop-color="#ff7a1f" stop-opacity=".6"/><stop offset=".55" stop-color="#ff8a2a" stop-opacity=".24"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gM"><stop offset="0" stop-color="#e02a2a" stop-opacity=".55"/><stop offset=".55" stop-color="#e02a2a" stop-opacity=".22"/><stop offset="1" stop-color="#e02a2a" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="gH"><stop offset="0" stop-color="#4fd07d" stop-opacity=".55"/><stop offset="1" stop-color="#4fd07d" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="gB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3faf5"/><stop offset="1" stop-color="#e2f0e7"/></linearGradient></defs>'+
 '<path d="M161 78v12c0 13-16 18-44 25-36 9-55 24-57 60l-8 281h256l-8-281c-2-36-21-51-57-60-28-7-44-12-44-25V78" fill="url(#gB)" stroke="#a9c6b4" stroke-width="1.300"/>'+
 '<circle cx="180" cy="44" r="40" fill="#f3faf5" stroke="#a9c6b4" stroke-width="1.300"/>'+
 '<circle id="gL" cx="178" cy="206" r="112" fill="url(#gA)" opacity="0"/><circle id="gK2" cx="181" cy="352" r="96" fill="url(#gM)" opacity="0"/><circle id="gP" cx="180" cy="270" r="150" fill="url(#gH)" opacity="0"/>'+
 '<path id="mk1" d="M180 56C181 96 176 116 176 178" fill="none" stroke="#e9b8a8" stroke-width="9" stroke-linecap="round" opacity=".55"/>'+
 '<path id="sl1" d="M186 250C190 280 150 286 138 326M186 250C186 282 214 286 224 326" fill="none" stroke="#d6574b" stroke-width="5" stroke-linecap="round" opacity=".5"/>'+
 '<g id="gS">'+i('o-hati',76,140,206,144.400,'h0',1)+i('o-hati-lemak',76,140,206,144.400,'h1')+'</g>'+
 '<g id="gG">'+i('o-ginjal',102,300,158,128.500,'k0',1)+i('o-ginjal-beban',102,300,158,128.500,'k1')+'</g>'+
 '<path id="p1" d="M136 326C150 286 190 280 186 250" fill="none"/><path id="p2" d="M226 326C214 286 186 282 186 250" fill="none"/><path id="p3" d="M181 412V452" fill="none"/>'+
 lb(350,180,'HATI','end',272,176,318,176)+lb(350,352,'BUAH','end',262,350,316,350)+'<text x="350" y="364" text-anchor="end" class="lb">PINGGANG</text>'+
 '<g id="gX"></g>'+
 '<g fill="none" stroke="#1b4a2a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g id="m0"><path d="M-12 2h24a12 9 0 0 1-24 0zM-9 2c0-6 4-9 9-9s9 3 9 9M-3-11c-1-2 1-3 0-5M3-11c-1-2 1-3 0-5"/></g><g id="m1"><path d="M-8-9H8L6 11H-6zM-7-2H7M2-9l3-7h4"/></g><g id="m2"><path d="M-9-4L-7 11H7L9-4zM-6-4v-8M-2-4v-10M2-4v-9M6-4v-7M-9-4H9"/></g></g>'+
 pil('t0',180,120,102,'GULA & LEMAK','#d11f1f')+pil('t1',132,296,130,'LEMAK TERKUMPUL','#d11f1f')+pil('t2',132,296,130,'KERJA LEBIH MASA','#d11f1f')+pil('t3',181,440,124,'KENCING BERBUIH','#d11f1f')+pil('t4',180,100,92,'CEPAT LETIH','#d11f1f')+pil('t5',181,292,104,'PERUT BUNCIT','#d11f1f')+pil('t6',181,440,104,'KAKI BENGKAK','#d11f1f')+pil('t7',192,440,164,'HATI & GINJAL DIJAGA','#1b6b37')+
 '<g id="gB2" opacity="0"><ellipse cx="50" cy="446" rx="32" ry="5" fill="#10301c" opacity=".22"/>'+i('o-botol',22,340,55,106,'iK',1)+'</g></svg>';
 var $=function(n){return hos.querySelector('#'+n)},set=function(n,a,v){$(n).setAttribute(a,v)},K={},bul=function(n){for(var k=[],j=0;j<n;j++){var c=document.createElementNS(g,'circle');c.setAttribute('opacity',0);$('gX').appendChild(c);k.push(c)}return k};
 K.m=bul(12);K.l=bul(16);K.d=bul(14);K.k=bul(9);K.h=bul(16);
 var L={};['mk1','p1','p2','p3'].forEach(function(n){L[n]=$(n).getTotalLength()});
 var tk=function(n,r){var q=$(n).getPointAtLength(L[n]*Math.max(0,Math.min(1,r)));return [q.x,q.y]},pec=function(x){return x-Math.floor(x)},rw=function(j){return pec(Math.sin(j*127.1+3.7)*43758.5)},ltk=function(c,x,y,r,f,o){c.setAttribute('cx',x);c.setAttribute('cy',y);c.setAttribute('r',r);c.setAttribute('fill',f);c.setAttribute('opacity',Math.max(0,o))};
 /*        0  1   2   3   4   5   6   7 */
 var Q={l:[0, .15,.8, 1,  1,  1,  1,  0],b:[0,0, .2, 1, .6, .4, .6, 0],k:[0,0,0,0,.5,1,1,0],r:[0,0,0,0,.6,1,.6,0],h:[0,0,0,0,0,0,0,1],s:[.4,.5,.5,.5,1,.8,.6,.6]},P=function(k,s,z,e){return Q[k][z]+(Q[k][s]-Q[k][z])*e};
 return {lukis:function(s,u,z){
  if(z==null)z=s;var e=Math.min(1,u/.55);e=e*e*(3-2*e);var q=function(k){return P(k,s,z,e)},w=Math.sin(u*3.4),j,p,r,t;
  set('h1','opacity',q('l'));set('k1','opacity',q('k'));set('gL','opacity',q('b')*(.75+.25*w));set('gK2','opacity',q('r')*(.75+.25*w));set('gP','opacity',q('h')*(.8+.2*w));set('sl1','opacity',.25+.5*q('s'));
  t=1+.010*Math.sin(u*2.3)+.030*q('b')*(.5+.5*w);set('gS','transform','translate(178 212) scale('+t+') translate(-178 -212)');t=1+.008*Math.sin(u*2.6)+.026*q('r')*(.5+.5*w);set('gG','transform','translate(181 362) scale('+t+') translate(-181 -362)');
  for(j=0;j<12;j++){r=pec(u*.42+j/12);p=tk('mk1',r);ltk(K.m[j],p[0]+(rw(j)-.5)*7,p[1],2+rw(j+4)*2.400,['#f2b31b','#fff3c4','#d9772a'][j%3],(s<2?e:0)*Math.min(1,6*r,5*(1-r)))}
  for(j=0;j<16;j++){t=pec(rw(j)+u*.10);ltk(K.l[j],108+rw(j+3)*128,176+rw(j+8)*56+4*Math.sin(u*1.500+j),1.500+rw(j+5)*4.200*(.6+.4*Math.sin(u*2+j)),j%2?'#ffd24a':'#fff0b0',(q('l')-(s==7?1:0))*.85*(rw(j+2)*.4+.6))}
  for(j=0;j<14;j++){r=pec(u*.40+j/14);p=tk(j%2?'p1':'p2',1-r);ltk(K.d[j],p[0]+(rw(j)-.5)*4,p[1],2.200+rw(j+6)*1.600,s==7?'#38b264':j%3?'#ffc93a':'#c93a30',(s>=4?e:0)*Math.min(1,6*r,6*(1-r)))}
  for(j=0;j<9;j++){r=pec(u*.50+j/9);p=tk('p3',r);ltk(K.k[j],p[0]+(rw(j)-.5)*16,p[1],2+rw(j+3)*3,j%2?'#ffe27a':'#ffffff',(s==5?e:0)*.95*Math.min(1,6*r,4*(1-r)));K.k[j].setAttribute('stroke','#e0ac1c');K.k[j].setAttribute('stroke-width',.9)}
  for(j=0;j<16;j++){r=pec(u*.34+j/16);p=r<.5?tk('mk1',r*2):[178+(rw(j)-.5)*150*(r-.5)*2,190+(rw(j+2)*70-20)*(r-.5)*2+8];ltk(K.h[j],p[0]+(rw(j)-.5)*6,p[1],2+rw(j+4)*2.200,['#38b264','#7fd69c','#f3e3b5'][j%3],(s==7?e:0)*Math.min(1,7*r,5*(1-r)))}
  for(j=0;j<3;j++){t=s==0?(u<.5?e:1):s==1&&z==0?1-e:0;$('m'+j).setAttribute('transform','translate('+([34,66,98][j]+(j-1)*2)+' '+(52+5*Math.sin(u*3.200+j*1.700))+') scale(1.250)');set('m'+j,'opacity',t)}
  var T=[s==1,s==2,s==3||s==4,s==5,s==6,s==6,s==6,s==7];for(j=0;j<8;j++){t=T[j]?Math.max(0,Math.min(1,(u-.3-.22*(j%3))/.35)):0;set('t'+j,'opacity',t)}
  set('gB2','opacity',q('h'));set('gB2','transform','translate(0 '+(18*(1-q('h')))+')');
 }}}
  function organ() {
    var g = gambar("organ-gerak")[0]; if (!g || document.querySelector(".gd-o")) return;
    var w = g.closest(".ladi-image"), h = buat("div", "gd-o"), pt, i;
    h.innerHTML = '<div class="pt"></div><div class="gd-kd" aria-live="off"><div class="gd-ka"><div class="gd-kn"></div><div class="gd-kl"></div></div><div class="gd-kt"></div><div class="gd-kh"></div></div><div class="sg"></div>';
    pt = h.querySelector(".pt"); var sg = h.querySelector(".sg"), B = [];
    for (i = 0; i < 8; i++) (function (k) { var b = buat("button", "", "<i></i>"); b.type = "button"; b.setAttribute("aria-label", "Babak " + (k + 1) + ": " + LVR_BABAK[k][2]); b.addEventListener("click", function () { tukar(k); }); sg.appendChild(b); B.push(b.firstChild); })(i);
    /* GIF sandaran tidak lagi dimuat */
    if (w) { g.style.setProperty("background-image", "none", "important"); g.style.setProperty("display", "none", "important"); w.style.overflow = "visible"; w.appendChild(h); h.style.position = "absolute"; h.style.left = h.style.top = "0"; }
    else { g.style.display = "none"; g.removeAttribute("src"); g.parentNode.insertBefore(h, g.nextSibling); h.style.width = "384px"; h.style.maxWidth = "100%"; h.style.margin = "10px auto 0"; }
    var o = lvrOrgan(pt, ASAS), s = 0, z = 7, mula = 0, jalan = false, akhir = 0, TEMPOH = 4600;
    function q(k) { return h.querySelector("." + k); }
    function tulis() {
      var b = LVR_BABAK[s], ya = s === 7;
      q("gd-kn").textContent = b[0]; q("gd-kl").textContent = b[1]; q("gd-kt").textContent = b[2]; q("gd-kh").textContent = b[3];
      q("gd-kn").style.background = ya ? "#1b6b37" : "#e2473d"; q("gd-kl").style.color = ya ? "#1b6b37" : "#d8372d";
      for (var k = 0; k < 8; k++) B[k].style.background = k <= s ? (ya ? "#2f8a4c" : "#e2473d") : "#dde5e0";
    }
    function tukar(k) { z = s; s = k; mula = performance.now(); tulis(); o.lukis(s, 0, z); }
    function lukis(t) {
      if (!jalan) return;
      if (t - mula > TEMPOH) tukar((s + 1) % 8);
      if (t - akhir > 30) { akhir = t; o.lukis(s, Math.max(0, (t - mula) / 1000), z); }
      requestAnimationFrame(lukis);
    }
    tulis(); o.lukis(0, 2, 7);
    function gerak(ada) { if (ada && !jalan) { jalan = true; mula = performance.now() - 600; requestAnimationFrame(lukis); } else if (!ada) jalan = false; }
    bilaNampak(h, gerak, 0.15);
    setInterval(function () { var r = kot(h), t = window.innerHeight; if (!document.hidden && !jalan && Math.min(r.bottom, t) - Math.max(r.top, 0) > Math.min(r.height, t) * 0.3) gerak(true); }, 1000);      /* jaring keselamatan kalau pelayar tak lapor kad ini kelihatan */
  }

  /* ===== 2. senarai semak simptom ===== */
  function semakan() {
    var N = ["letih", "perut", "buih", "kerap", "kaki", "selera"], G = N.map(function (n) { return gambar("lv-s-" + n)[0]; }).filter(Boolean);
    if (G.length < 6 || document.querySelector(".gd-t")) return;
    var ayat = cari(/^Ada 3 tanda atau lebih\?/)[0], sek = seksyen(G[0]), ra = ayat && kot(ayat), garis = [];
    if (ra) garis = semua(".ladi-box, .sm-s > div", sek).filter(function (b) { var r = kot(b); return r.height > 3 && r.height < 10 && r.width > 20 && r.bottom <= ra.top + 4 && r.top > ra.top - 60; }).sort(function (a, b) { return kot(a).left - kot(b).left; });
    var T = [];
    function kira() {
      var n = T.filter(function (t) { return t.getAttribute("aria-checked") === "true"; }).length;
      garis.forEach(function (b, i) { b.style.setProperty("background", i < n ? (n < 3 ? "#f2a11b" : "#d11f1f") : "#ffffff", "important"); });
      if (ayat) ayat.textContent = n < 3 ? n + " dari 6 tanda. Pilih 3 untuk lihat keputusan." : "Anda ada " + n + " tanda. Jangan tangguh lagi, hati dan buah pinggang anda perlukan perhatian!";
    }
    G.forEach(function (g) {
      var b = bekas(g), t = buat("div", "gd-t", '<svg viewBox="0 0 58 58" aria-hidden="true"><rect x="2" y="2" width="54" height="54" rx="12" fill="#1f8a47" stroke="#fff" stroke-width="3"/><path d="M16 30l9 9 17-19" fill="none" stroke="#fff" stroke-width="6.500" stroke-linecap="round" stroke-linejoin="round"/></svg>');
      t.setAttribute("role", "checkbox"); t.setAttribute("aria-checked", "false"); t.tabIndex = 0;
      var j = cari(/^[A-Z ]{6,}$/, sek).map(function (x) { var r = kot(x), q = kot(b); return [Math.abs(r.left + r.width / 2 - q.left - q.width / 2) + Math.abs(r.bottom - q.top), teks(x)]; }).sort(function (a, c) { return a[0] - c[0]; })[0];
      t.setAttribute("aria-label", j ? j[1] : "Simptom");
      function tekan(e) { e.preventDefault(); e.stopPropagation(); t.setAttribute("aria-checked", t.getAttribute("aria-checked") === "true" ? "false" : "true"); kira(); }
      t.addEventListener("click", tekan); t.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") tekan(e); });
      if (b.tagName === "IMG") { var p = buat("div"); p.style.position = "relative"; b.parentNode.insertBefore(p, b); p.appendChild(b); p.appendChild(t); } else b.appendChild(t);
      T.push(t);
    });
    /* tajuk di atas dan ayat di bawah gambar pun boleh ditekan */
    sek.addEventListener("click", function (e) {
      if (e.target.closest(".gd-t, a, .ladi-button")) return;
      for (var i = 0; i < T.length; i++) { var r = kot(T[i]); if (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top - 30 && e.clientY <= r.bottom + 60) { T[i].click(); return; } }
    });
    kira();
  }

  /* ===== 3. meter ===== */
  function meter() {
    var a = cari(/^METER TENAGA BADAN$/)[0], b = a && cari(/^Asyik Letih$/, seksyen(a))[0], n = a && cari(/^SEGAR$/, seksyen(a))[0]; if (!a || !b || !n || document.querySelector(".gd-k")) return;
    var ra = kot(a), rb = kot(b), bar = semua(".ladi-box, .mt-b", seksyen(a)).filter(function (x) { var r = kot(x); return r.height > 8 && r.height < 24 && r.width > 180 && r.top > ra.top && r.bottom <= rb.top + 6; })[0]; if (!bar) return;
    var p = bar.closest(".ladi-element") || bar; if (getComputedStyle(p).position === "static") p.style.position = "relative";
    var k = buat("div", "gd-k"); p.appendChild(k);
    /* kotak LadiPage selebar "SEGAR" sahaja: RINGAN lebih panjang, jadi huruf hujungnya jatuh ke baris kedua. Sebaris, rapat ke kanan, lebihannya ke kiri */
    paksa(n, { display: "flex", "justify-content": "flex-end", "white-space": "nowrap" });
    var sudah = false;
    bilaNampak(p, function (ada) {
      if (!ada || sudah) return; sudah = true; k.style.left = "96%";
      ["LETIH", "BERAT", "RINGAN", "SEGAR"].forEach(function (t, i) { setTimeout(function () { n.textContent = t; }, i * 560); });
    }, 0.9);
  }

  /* ===== 4. pengira hari ===== */
  var hari = null;
  function pengiraHari() {
    var P = cari(/^HARI \d+ ·/), k1 = cari(/^Botol 1$/)[0], tamat = cari(/^PALING LARIS · CUKUP/)[0]; if (P.length < 4 || !k1 || hari) return;
    var KT = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8.500 3h7v3h-7zM7.500 6h9c1 .8 1.500 2 1.500 3.200V19a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9.200C6 8 6.500 6.800 7.500 6zM6 11h12M6 16.500h12"/></svg>';
    var d = buat("div", "", '<div class="b">HARI<b>0</b></div>' + [1, 2, 3].map(function (i) { return '<div class="k">' + KT + "Botol " + i + "</div>"; }).join("")); d.id = "gd-h"; d.setAttribute("aria-hidden", "true"); document.body.appendChild(d);
    hari = { d: d, n: d.querySelector("b"), k: semua(".k", d), P: P.map(function (e) { return { e: e, h: +/\d+/.exec(teks(e))[0] }; }), k1: k1, tamat: tamat || P[P.length - 1] };
  }
  function kemasHari() {
    if (!hari) return; var y = window.innerHeight * 0.42, on = kot(hari.k1).bottom < 40 && kot(hari.tamat).top > 150; hari.d.classList.toggle("on", on); if (!on) return;
    var n = 0, i, P = hari.P; for (i = 0; i < P.length; i++) { var a = kot(P[i].e).top; if (a > y) break; n = P[i].h; if (P[i + 1]) { var b = kot(P[i + 1].e).top; if (b > y) n = Math.floor(P[i].h + (P[i + 1].h - P[i].h) * (y - a) / Math.max(1, b - a)); } }
    if (hari.n.textContent !== String(n)) hari.n.textContent = n;
    hari.k.forEach(function (k, j) { k.classList.toggle("on", n > j * 15); });
  }

  /* ===== 5. tarikh + riben senget ===== */
  function tarikh() {
    var t = cari(/^Tawaran Hari Ini$/)[0]; if (!t || tarikh.siap) return; tarikh.siap = 1;
    function tulis() { var d = new Date(), j = d.getHours(), m = d.getMinutes(); t.textContent = d.getDate() + "/" + (d.getMonth() + 1) + "/" + d.getFullYear() + " " + (j % 12 || 12) + ":" + (m < 10 ? "0" : "") + m + (j < 12 ? " am" : " pm"); }
    tulis(); setInterval(tulis, 20000);
  }
  /* pusingkan ayat bersama kotak latarnya (kotak terkecil yang membalut ayat) */
  function senget() {
    if (!RIBEN_SENGET || senget.siap) return; senget.siap = 1;
    [[/^LIVARION Jaga Hati & Buah Pinggang Sekali$/, -1.6, "#formula"], [/^Saya dah jaga makan/, -1.6], [/^Hanya Buka, Kunyah/, -1.6], [/^(FEEDBACK|PENJELASAN) : (?!Antara)/, -1.2], [/^Harga Promosi \+ Hadiah/, -1.4], [/^Tawaran Hari Ini$|^\d+\/\d+\/\d{4} /, -1.4]].forEach(function (x) {
      cari(x[0]).forEach(function (t) {
        var s = seksyen(t); if (x[2] && s.querySelector("h1")) return;      /* bukan yang di hero */
        var e = el(t), r = kot(t), L = [e];
        if (e.classList && e.classList.contains("ladi-element")) {
          var b = semua(".ladi-box", s).map(function (q) { return [el(q), kot(q)]; }).filter(function (q) { return q[1].left <= r.left + 3 && q[1].right >= r.right - 3 && q[1].top <= r.top + 3 && q[1].bottom >= r.bottom - 3 && q[1].height < r.height + 60; }).sort(function (a, c) { return a[1].width * a[1].height - c[1].width * c[1].height; })[0];
          if (b) L.push(b[0]);
        }
        L.forEach(function (q) { var k = kot(q), cx = r.left + r.width / 2, cy = r.top + r.height / 2; q.style.transformOrigin = (cx - k.left) + "px " + (cy - k.top) + "px"; q.style.rotate = x[1] + "deg"; });
      });
    });
  }

  /* Penukar LadiPage kadang-kadang meletakkan sebaris elemen DI BELAKANG kotak pejal bekasnya (import 2026-12-29: baris SPayLater hilang di bawah kotak putih jadual bayaran). Kotak pejal yang
     menutup penuh adik-beradik yang nombor ID-nya lebih besar (dibuat selepas kotak itu, jadi sepatutnya di atas) dialih ke belakang */
  function lapisan() {
    var no = function (e) { return +(/(\d+)$/.exec(e.id) || [0, 0])[1]; };
    semua(".ladi-group,.ladi-section > .ladi-container").forEach(function (g) {
      [].filter.call(g.children, function (c) { return /^BOX/.test(c.id); }).forEach(function (b) {
        var w = b.querySelector(".ladi-box"), q = kot(b), lama; if (!w || !q.width || !q.height || !/^rgb\(/.test(getComputedStyle(w).backgroundColor)) return;
        for (var x = b.previousElementSibling; x; x = x.previousElementSibling) { var r = kot(x);
          if (r.width && r.height && no(x) > no(b) && r.left >= q.left - 2 && r.right <= q.right + 2 && r.top >= q.top - 2 && r.bottom <= q.bottom + 2) lama = x; }
        if (lama) g.insertBefore(b, lama);
      });
    });
  }

  /* ===== 6. slider: gambar kecil. Tiada nombor slaid (bilangan buat testimoni nampak sikit) ===== */
  var SLIDER = [];
  function slider() {
    if (SLIDER.length) return;
    semua(".ladi-carousel, #lvr .krs").forEach(function (c) {
      var ladi = c.classList.contains("ladi-carousel"), isi = c.querySelector(ladi ? ".ladi-carousel-content" : ".trek"); if (!isi || isi.children.length < 2) return;
      /* slider yang duduk terus dalam seksyen ditindih kumpulan tajuk selepasnya: jari kena tajuk, slider tak boleh dileret. Naikkan ia satu lapisan */
      if (ladi && c.parentElement.parentElement.classList.contains("ladi-container")) c.parentElement.style.zIndex = 1;
      SLIDER.push({ c: c, isi: isi, ladi: ladi, n: isi.children.length, i: -1 });
    });
    var nama = ["anfendi", "zul", "nazrah", "mariam", "aysah", "sim", "tenaga", "gilbert"], kecil = nama.map(function (n) { return gambar("k-" + n)[0]; }).filter(Boolean).map(bekas), utama = SLIDER.filter(function (s) { return s.c.contains(gambar("c-anfendi")[0] || null); })[0];
    if (utama && kecil.length === 8) {
      utama.kecil = kecil;
      kecil.forEach(function (k, i) { k.classList.add("gd-kcl"); k.setAttribute("role", "button"); k.tabIndex = 0; k.setAttribute("aria-label", "Lihat testimoni " + (i + 1)); k.addEventListener("click", function () { keSlaid(utama, i); }); k.addEventListener("keydown", function (e) { if (e.key === "Enter") keSlaid(utama, i); }); });
    }
    setInterval(kemasSlider, 350); kemasSlider(); SLIDER.forEach(gerakSendiri);
  }
  /* LadiPage mengunci semua slider sebaik jari menyentuhnya (24 jam) dan hanya membukanya pada touchend. Bila sentuhan itu bertukar jadi tatalan page, telefon menghantar
     touchcancel, yang LadiPage tak layan: semua slider, leret dan anak panah beku. Buka kunci itu sendiri sebaik tiada jari di skrin. */
  var JARI = 0;
  function bukaKunci() {
    if (JARI) return; try {
      var R = window.LadiPageScript.runtime, id = R.current_element_mouse_down_carousel, T = R.timenext_carousel || {}, k; if (id) R.current_element_mouse_down_carousel = null;
      for (k in T) if (T[k] > Date.now() + 60000) { delete T[k]; id = k; }
      if (id) { var q = document.getElementById(id).querySelector(".ladi-carousel-content"), x = q.getAttribute("data-left"); q.style.removeProperty("transition-duration"); if (q.style.left && x) q.style.left = x; }      /* slaid yang tertarik separuh kembali ke tempatnya */
    } catch (e) {}
  }
  ["touchstart", "touchend", "touchcancel"].forEach(function (n) { document.addEventListener(n, function (e) { JARI = e.touches ? e.touches.length : 0; if (!JARI) setTimeout(bukaKunci, 60); }, { passive: true, capture: true }); });
  /* gerak sendiri: 2.5 s selepas nampak, kemudian setiap 4 s. Menatal page tak menghentikannya; menyentuh slider itu sendiri = rehat 6 s, tekan gambar kecil = 10 s */
  function gerakSendiri(s) {
    var kanan = s.ladi && s.c.querySelector(".ladi-carousel-arrow-right"), nampak = false; s.rehat = s.rehat || 0; if (!kanan && !s.c.classList.contains("gd-krs")) return;
    function rehat(t) { s.rehat = Math.max(s.rehat, Date.now() + t); } s.tangguh = rehat;
    bilaNampak(s.c, function (ada) { if (ada && !nampak) rehat(2500); nampak = ada; }, 0.4);
    s.c.addEventListener("touchstart", function () { s.lepas = s.rehat; rehat(6000); }, { passive: true }); s.c.addEventListener("touchcancel", function () { s.rehat = s.lepas || 0; rehat(1500); }, { passive: true });
    s.c.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") rehat(10000); });
    setInterval(function () { if (!nampak || document.hidden || JARI || Date.now() < s.rehat) return; bukaKunci(); if (kanan) kanan.click(); else tatal(s, (indeks(s) + 1) % s.n); rehat(4000); }, 500);
  }
  function indeks(s) {
    var a = s.isi.children[0], b = s.isi.children[1], w = b.offsetLeft - a.offsetLeft || b.offsetWidth || 1, x = s.ladi ? -(parseFloat(s.isi.style.left) || 0) : s.isi.scrollLeft;
    return Math.max(0, Math.min(s.n - 1, Math.round(x / w)));
  }
  function slaidNampak(s, i) { var a = kot(s.isi.children[i]), b = kot(s.c); return a.width > 0 && a.left >= b.left - 8 && a.right <= b.right + 8; }
  function kemasSlider() {
    if (document.hidden) return;
    SLIDER.forEach(function (s) {
      /* desktop: beberapa slaid nampak serentak, jadi slaid hujung tak pernah sampai ke tepi kiri. Tanda slaid yang ditekan selagi ia nampak dan slider belum bergerak sendiri */
      var i = indeks(s), p = s.pilih; if (p != null) { if (Date.now() < s.rehat || i === s.di) { s.di = i; if (slaidNampak(s, p)) i = p; } else s.pilih = null; }
      if (i === s.i) return; s.i = i; if (s.tangguh) s.tangguh(4000);
      if (s.kecil) s.kecil.forEach(function (k, j) { k.classList.toggle("ini", j === i); k.classList.toggle("lain", j !== i); });
    });
  }
  /* slider yang ditatal secara asli: .gd-krs, dan semua slider dalam pratonton tempatan */
  function tatal(s, i) {
    var ke = s.isi.children[i].offsetLeft - s.isi.children[0].offsetLeft, g = s.giliran = (s.giliran || 0) + 1; s.isi.scrollTo({ left: ke, behavior: "smooth" });
    setTimeout(function () { if (g === s.giliran && !JARI && indeks(s) !== i) s.isi.scrollTo({ left: ke, behavior: "auto" }); }, 900);
  }
  function keSlaid(s, i) {
    s.rehat = Date.now() + 10000; s.pilih = i; bukaKunci();
    if (!s.ladi) { tatal(s, i); return; }
    /* cara rasmi LadiPage: terus ke slaid itu (nombor bermula 1). LadiPage mengabaikan arahan semasa slaid masih bergerak (350 ms), jadi semak semula setiap 430 ms sehingga sampai; tekanan terbaru menang */
    var e = s.c.closest(".ladi-element"), n = 0, api = null, lama = null, giliran = s.giliran = (s.giliran || 0) + 1; try { if (e && e.id && typeof window.ladi === "function") api = window.ladi(e.id); } catch (x) {}
    var kiri = s.c.querySelector(".ladi-carousel-arrow-left"), kanan = s.c.querySelector(".ladi-carousel-arrow-right");
    (function langkah() {
      var k = indeks(s), x = s.isi.style.left; if (giliran !== s.giliran || k === i || (x === lama && slaidNampak(s, i)) || n++ > s.n) return; lama = x;
      try { if (api && api.index) api.index(i + 1); else (k < i ? kanan : kiri).click(); } catch (x) { (k < i ? kanan : kiri).click(); }
      setTimeout(langkah, 430);
    })();
  }

  /* ===== 7. video dalam kad ===== */
  var poster = [], aktif = null;
  function idSah(s) { s = String(s || "").trim(); if (/^(https:\/\/|video\/)[^\s"<>]+\.mp4(\?[^\s"<>]*)?$/i.test(s)) return s; var m = /([A-Za-z0-9_-]{11})(?:[?&#].*)?$/.exec(s); return m ? m[1] : ""; }
  function cariKad(g, rt) {
    for (var x = g.parentElement, n = 0; x && n < 9; x = x.parentElement, n++) {
      var r = kot(x); if (r.width > 680 || r.height > 950 || x.classList.contains("ladi-section") || x.classList.contains("ladi-container")) return null;
      if (r.left <= rt.left + 2 && r.right >= rt.right - 2 && r.top <= rt.top + 2 && r.bottom >= rt.bottom - 2) return x;
    }
    return null;
  }
  function cariPoster() {
    if (poster.length) return;
    [["azhar", /^En\. Azhar, 65 tahun/, 1], ["mas", /^Kak Mas, 59 tahun/, 1], ["akak", /^Akak, pengguna LIVARION/, 1], ["pakcik", /^Untuk yang selalu tidur lewat/, 1], ["abang", /^Untuk yang rasa badan masih sihat/, 1]].forEach(function (j) {
      var id = idSah(VIDEO[j[0]]), g = gambar("lv-v-" + j[0])[0]; if (!id || !g) return; g = bekas(g);
      var rg = kot(g), t = cari(j[1], seksyen(g)).filter(function (e) { var r = kot(e); return r.top >= rg.bottom - 4 && r.top < rg.bottom + 120; })[0], kad = t && cariKad(g, kot(t));
      if (kad) poster.push({ el: g, kad: kad, id: id, tegak: j[2], nama: j[0] });
    });
    poster.forEach(function (p) {
      if (getComputedStyle(p.kad).position === "static") p.kad.style.position = "relative";
      var b = buat("div", "gv-p"); b.tabIndex = 0; b.setAttribute("role", "button"); b.setAttribute("aria-label", "Tonton video");
      b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); buka(p); } });
      p.btn = b; p.kad.appendChild(b);
    });
    letak(); window.addEventListener("resize", letak); window.addEventListener("load", letak);
  }
  /* kedudukan dalam peratus kad: tak terjejas oleh skala LadiPage */
  function letak() {
    poster.forEach(function (p) {
      var k = kot(p.kad), r = kot(p.el), c = getComputedStyle(p.kad), bl = parseFloat(c.borderLeftWidth) || 0, bt = parseFloat(c.borderTopWidth) || 0, lw = (k.width - bl * 2) / 100, lh = (k.height - bt * 2) / 100; if (!lw || !lh) return;
      p.btn.style.left = ((r.left - k.left - bl + r.width / 2) / lw) + "%"; p.btn.style.top = ((r.top - k.top - bt + r.height * 0.7) / lh) + "%";      /* 70%: di bawah muka, sama dengan butang dalam gambar */
    });
  }
  function jeda() {
    var l = document.getElementById("gv-l"), m = l && l.querySelector("video,iframe"); if (!m) return;
    try { if (m.pause) m.pause(); else m.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', "*"); } catch (e) {}
  }
  /* panjangkan ruang gambar sebanyak dh: LadiPage guna kedudukan mutlak, jadi pada setiap aras turunkan apa yang di bawah gambar,
     tinggikan kotak latar dan bekas yang memuatkan gambar, kemudian seksyen. Setiap perubahan disimpan untuk dipulihkan. */
  var ubah = [];
  function gaya(e, p, v) { ubah.push([e, p, e.style.getPropertyValue(p), e.style.getPropertyPriority(p)]); e.style.setProperty(p, v, "important"); }
  function pulih() { while (ubah.length) { var u = ubah.pop(); if (u[2]) u[0].style.setProperty(u[1], u[2], u[3]); else u[0].style.removeProperty(u[1]); } }
  function panjang(p, dh) {
    var sek = p.el.closest(".ladi-section"); if (!sek) { gaya(p.el, "margin-bottom", dh + "px"); return; }
    var g = kot(p.el), x = p.el.closest(".ladi-element"), kerja = [], i, e, r;
    while (x && x !== sek) {
      var adik = x.parentElement.children;
      for (i = 0; i < adik.length; i++) {
        e = adik[i]; if (e === x || !e.classList.contains("ladi-element")) continue; r = kot(e);
        if (r.top >= g.bottom - 3) kerja.push([e, "translate", "0 " + dh + "px"]);
        else if (r.top <= g.top + 3 && r.bottom >= g.bottom + 20 && r.left <= g.left + 4 && r.right >= g.right - 4) kerja.push([e, "height", (e.offsetHeight + dh) + "px"]);
      }
      var bapa = x.parentElement.closest(".ladi-element"); if (!bapa || !sek.contains(bapa)) break;
      kerja.push([bapa, "height", (bapa.offsetHeight + dh) + "px"]); x = bapa;
    }
    var c = sek.querySelector(".ladi-container"); kerja.push([sek, "height", (sek.offsetHeight + dh) + "px"]); if (c) kerja.push([c, "height", (c.offsetHeight + dh) + "px"]);
    kerja.forEach(function (k) { gaya(k[0], k[1], k[2]); });
  }
  function tutupVideo() {
    if (!aktif) return; var l = document.getElementById("gv-l"), v = l && l.querySelector("video");
    if (v) { try { v.pause(); v.removeAttribute("src"); v.load(); } catch (e) {} }
    if (l) l.parentNode.removeChild(l); pulih(); aktif.btn.style.display = ""; aktif = null; letak();
  }
  function buka(p) {
    var asal = kot(p.el).top; tutupVideo();
    var k = kot(p.kad), g = kot(p.el), c = getComputedStyle(p.kad), tinggi = p.tegak ? Math.max(g.height, Math.min(g.width * 16 / 9, window.innerHeight * 0.72, 620)) : g.height;
    var l = buat("div"); l.id = "gv-l"; l.className = p.tegak ? "t" : "l";
    l.style.left = (g.left - k.left - (parseFloat(c.borderLeftWidth) || 0)) + "px"; l.style.top = (g.top - k.top - (parseFloat(c.borderTopWidth) || 0)) + "px"; l.style.width = g.width + "px"; l.style.height = tinggi + "px";
    l.innerHTML = (/\.mp4/i.test(p.id) ? '<video src="' + p.id + '" controls autoplay playsinline webkit-playsinline preload="auto"></video>' :
      '<iframe src="https://www.youtube-nocookie.com/embed/' + p.id + '?autoplay=1&playsinline=1&rel=0&enablejsapi=1" title="Video LIVARION" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>') + '<div class="gd-x" id="gv-x" role="button" tabindex="0" aria-label="Tutup video">' + PANGKAH + "</div>";
    if (tinggi > g.height + 1) panjang(p, Math.round(tinggi - g.height));
    p.kad.appendChild(l); p.btn.style.display = "none"; aktif = p;
    var v = l.querySelector("video"); if (v) { v.addEventListener("ended", tutupVideo); try { var j = v.play(); if (j && j.catch) j.catch(function () {}); } catch (e) {} }
    var d = kot(p.el).top - asal; if (Math.abs(d) > 1) window.scrollBy(0, d);
    var r = kot(l); if (r.top < 8 || r.bottom > window.innerHeight - 76) window.scrollBy({ top: r.top - Math.max(10, (window.innerHeight - 76 - r.height) / 3), behavior: "smooth" });
  }

  /* ===== 8. sijil besar ===== */
  function sijil() {
    [["lv-kkm", "a4-kkm", "Surat KKM untuk LIVARION"], ["lv-coa", "a4-coa", "Laporan makmal Halvec untuk LIVARION"]].forEach(function (x) {
      var g = gambar(x[0])[0]; if (!g || g.getAttribute("data-gd")) return; g.setAttribute("data-gd", "1"); g = bekas(g);
      g.style.cursor = "zoom-in"; g.setAttribute("role", "button"); g.tabIndex = 0; g.setAttribute("aria-label", "Besarkan: " + x[2]);
      function buka() {
        var z = buat("div", "", '<img src="' + ASAS + x[1] + '.webp" alt="' + x[2] + '"><div class="gd-x" role="button" tabindex="0" aria-label="Tutup">' + PANGKAH + "</div>"); z.id = "gd-z"; document.body.appendChild(z);
        z.addEventListener("click", function (e) { if (e.target.tagName !== "IMG") tutupZum(); }); z.querySelector(".gd-x").focus();
      }
      g.addEventListener("click", buka); g.addEventListener("keydown", function (e) { if (e.key === "Enter") buka(); });
    });
  }
  function tutupZum() { var z = document.getElementById("gd-z"); if (z) z.parentNode.removeChild(z); }

  /* ===== 9. borang tempahan LadiPage (ladipage/borang.js) =====
     Medan borang ialah medan LadiPage sebenar, jadi LadiPage simpan lead (termasuk nombor telefon yang ditaip tetapi tempahan belum dihantar).
     Skrip: lukis kad pakej + cara bayaran, ringkasan ikut pakej dan negeri, poskod -> daerah + negeri, semak medan, kemudian hantar ke n8n
     serentak dengan LadiPage. COD -> page terima kasih. Online -> n8n cipta link Bayarcash dan pelanggan dibawa ke situ; Bayarcash bawa balik ke
     page terima kasih, yang bertanya n8n sama ada bayaran lepas. Status TIDAK pernah diambil daripada pelayar pelanggan.
     Suis kecemasan: kosongkan N8N dalam kongsi.js = COD jadi lead LadiPage + skrin "diterima", bayaran online ditutup dengan mesej jujur. */
  var fb = null, sibuk = false, ambilLadi = null, ladiSiap = false, ringkas = null, poskodLepas = "";
  function borang() {
    if (fb && document.contains(fb)) return fb;
    var r = semua('form input[name="pakej"]'); fb = null;
    for (var i = 0; i < r.length; i++) if (r[i].form && !r[i].closest(".ladi-popup")) { fb = r[i].form; break; }
    return fb;
  }
  function seksyenTempah() { return seksyen(borang()) || seksyen(cari(/^Langkah Terakhir/)[0]) || null; }
  function medan(n) { var f = borang(); return f && f.querySelector('[name="' + n + '"]'); }
  function isi(n) { var e = medan(n); return e ? String(e.value || "").replace(/\s+/g, " ").trim() : ""; }
  function letakNilai(e, v) { if (!e || e.value === v) return; e.value = v; if (e.hasAttribute("data-selected")) e.setAttribute("data-selected", v);["input", "change"].forEach(function (t) { var x; try { x = new Event(t, { bubbles: true }); } catch (q) { x = document.createEvent("Event"); x.initEvent(t, true, false); } x.gd = 1; e.dispatchEvent(x); }); }
  function kunci(r) { var v = r.value, m; if (r.name === "pakej") { m = /(\d)\s*botol/i.exec(v); return m && PAKEJ[m[1]] ? m[1] : ""; } return /fpx/i.test(v) ? "fpx" : /spay/i.test(v) ? "spaylater" : /kad|card/i.test(v) ? "kad" : /cod/i.test(v) ? "cod" : ""; }
  function radio(n) { var f = borang(); return f ? semua('input[name="' + n + '"]', f) : []; }
  function dipilih(n) { var r = radio(n).filter(function (x) { return x.checked; })[0]; return r ? kunci(r) : ""; }
  function pilihRadio(n, k) { radio(n).forEach(function (r) { if (kunci(r) !== k || r.checked) return; r.click(); if (!r.checked) { r.checked = true; } }); kemasBorang(); }
  var RE_TEL = /^0(1\d{8,9}|[3-9]\d{7,8})$/;      /* mudah alih atau talian tetap Malaysia; sama dengan n8n */
  function telBersih(v) { var d = String(v || "").replace(/\D/g, ""); if (/^00?60/.test(d)) d = d.replace(/^0+60/, "0"); else if (/^60/.test(d)) d = "0" + d.slice(2); else if (/^1\d{8,9}$/.test(d)) d = "0" + d; return d.replace(/^00+/, "0"); }

  /* ---------- kad ---------- */
  var GAYA_BORANG =
    ".gb-b{position:relative!important;display:grid!important;width:100%!important;height:100%;margin:0!important;padding:0!important;box-sizing:border-box;gap:12px;font-family:" + F + ";text-align:left}" +
    ".gb-b *{box-sizing:border-box}.gb-b .gb-k{position:relative!important;display:block!important;width:auto!important;height:auto!important;min-width:0;margin:0!important;padding:0!important;border:1.5px solid #b9cbbf!important;border-radius:11px!important;background:#fff!important;color:#16231b!important;font:500 13px/1.35 " + F + "!important;transition:background .15s,border-color .15s;-webkit-tap-highlight-color:transparent}" +
    ".gb-b .gb-k>span{display:none!important}.gb-b .gb-k>input{position:absolute!important;z-index:3;left:0;top:0;width:100%!important;height:100%!important;margin:0!important;opacity:0;cursor:pointer;-webkit-appearance:none;appearance:none}" +
    ".gb-b .gb-k.on{background:#1f8a47!important;background:linear-gradient(180deg,#27a055,#187a3d)!important;border-color:#146833!important;color:#fff!important;box-shadow:0 5px 14px rgba(20,104,51,.28)}.gb-b .gb-k:focus-within{outline:3px solid rgba(242,179,27,.75);outline-offset:2px}" +
    ".gb-t{position:absolute;left:9px;top:9px;width:22px;height:22px;border-radius:6px;border:1.5px solid #b9cbbf;background:#fff;color:transparent}.gb-t svg{display:block;width:100%;height:100%}.gb-k.on .gb-t{border-color:#fff;color:#187a3d}" +
    ".gb-pakej{grid-auto-rows:1fr}.gb-pakej .gb-k>div.gb-i{height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px 8px 7px}.gb-b .gb-g{display:block!important;height:84px!important;width:auto!important;max-width:60%!important;margin:0!important}.gb-n{margin-top:6px;font:800 15.5px/1.35 " + F + ";text-align:center;white-space:nowrap}.gb-n b{color:#e01212;font-weight:800}.gb-k.on .gb-n b{color:#ffe14a}.gb-s{margin-top:1px;font:500 12.5px/1.35 " + F + ";text-align:center;color:#46574c;white-space:nowrap}.gb-k.on .gb-s{color:#eafff0}" +
    ".gb-e{position:absolute;z-index:2;right:10px;top:-11px;padding:4px 11px;border-radius:7px;background:#f2b31b;background:linear-gradient(180deg,#ffcb45,#eea90f);font:800 12px/1.3 " + F + ";color:#16231b;box-shadow:0 2px 5px rgba(0,0,0,.18)}.gb-3 .gb-e{display:flex;align-items:center;gap:5px;padding:5px 12px 5px 9px;border-radius:99px;top:-13px;background:#d11f1f;background:linear-gradient(180deg,#ee2f2a,#bd1217);color:#fff}.gb-e svg{width:15px;height:15px;color:#ffd45a}" +
    ".gb-b.gb-bayar{gap:12px;grid-auto-rows:1fr}.gb-bayar .gb-k>div.gb-i{height:100%;display:flex;align-items:center;gap:12px;padding:0 12px 0 46px}.gb-bayar .gb-t{left:13px;top:50%;margin-top:-11px;border-radius:50%}" +
    ".gb-l{flex:0 0 84px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#fff}.gb-b .gb-l img{display:block!important;width:auto!important;height:auto!important;max-width:78px!important;max-height:26px!important;margin:0!important}.gb-cod .gb-l{background:none}.gb-c{width:46px;height:46px;border-radius:50%;background:#e4f1e8;color:#1b4a2a;padding:9px}.gb-c svg{display:block;width:100%;height:100%}.gb-k.on .gb-c{background:#fff}" +
    ".gb-u{flex:1;min-width:0;text-align:left;white-space:nowrap}.gb-v{font:800 16.5px/1.3 " + F + "}.gb-v i{font:700 12.5px/1.3 " + F + ";font-style:normal}.gb-w{margin-top:2px;font:500 13.5px/1.35 " + F + ";color:#46574c}.gb-k.on .gb-w{color:#eafff0}" +
    ".gb-salah{border-color:#e01212!important;box-shadow:0 0 0 3px rgba(224,18,18,.14)!important}.gb-isi{border-color:#1f8a47!important;box-shadow:0 0 0 4px rgba(31,138,71,.18)!important;transition:box-shadow .3s,border-color .3s}.gb-p{display:inline-block;width:27px;height:27px;margin:-3px 9px -7px 0;vertical-align:baseline}.gb-p svg{display:block;width:100%;height:100%}" +
    ".gb-pakej .gb-n,.gb-pakej .gb-s{white-space:normal}.gb-pakej:not(.gb-2){gap:14px}.gb-pakej:not(.gb-2) .gb-k>div.gb-i{display:grid;grid-template-columns:78px 1fr;grid-template-rows:1fr auto auto 1fr;column-gap:11px;padding:8px 10px 8px 42px}.gb-pakej:not(.gb-2) .gb-t{top:50%;margin-top:-11px;left:11px}.gb-pakej:not(.gb-2) .gb-g{grid-column:1;grid-row:1/5;align-self:center;justify-self:center;max-width:78px!important;height:auto!important;max-height:88px!important}.gb-pakej:not(.gb-2) .gb-n{grid-column:2;grid-row:2;margin:0;text-align:left;font-size:16px;line-height:1.3}.gb-pakej:not(.gb-2) .gb-n b{font-size:18px;white-space:nowrap}.gb-pakej:not(.gb-2) .gb-s{grid-column:2;grid-row:3;margin-top:3px;text-align:left;font-size:13.5px}" +
    ".gb-pakej.gb-2{grid-template-columns:1fr 1fr 1fr}.gb-pakej.gb-2 .gb-n b{display:block;font-size:19px}.gb-b.gb-2 .gb-g{height:74px!important;max-width:78%!important}@media (prefers-reduced-motion:reduce){.gb-b .gb-k,.gb-isi{transition:none}}";
  var IK_COD = "M9 3.500h9v7H9zM12 3.500v2.500h3V3.500M3 14.500h3.500c2 0 3 1.500 5 1.500h2.500a1.500 1.500 0 0 1 0 3H10M14.500 17l4.500-2.200a1.500 1.500 0 0 1 1.500 2.600L14 21H3";
  var CARA = { fpx: ["bayar-fpx", "Online Banking", "Terus dari akaun bank anda"], spaylater: ["bayar-spaylater", "SPayLater", "Ambil dulu, bayar kemudian"], kad: ["bayar-kad", "Kad Kredit / Debit", "Visa atau Mastercard"], cod: ["", "COD <i>(Cash On Delivery)</i>", "Barang sampai, baru bayar"] };
  function lukisKad(n) {
    var R = radio(n); if (!R.length || R[0].closest(".gb-b")) return;
    var L = R.map(function (r) { return r.closest(".ladi-form-checkbox-item") || r.closest("label"); }), b = L[0].parentNode;
    if (!b.classList.contains("ladi-form-checkbox-box-item")) {                     /* page tempatan: label biasa, bukan elemen LadiPage */
      var h = L[L.length - 1].getBoundingClientRect().bottom - L[0].getBoundingClientRect().top; b = buat("div"); b.style.cssText = "margin-top:16px!important;height:" + h + "px"; L[0].parentNode.insertBefore(b, L[0]);
      L.forEach(function (x) { b.appendChild(x); semuaTeks(x); });
    } else {
      var it = b.closest(".ladi-element"), kn = b.closest(".ladi-form-item-container"), fi = b.closest(".ladi-form-item"), lt = kn && kn.querySelector(".ladi-form-item-background");
      [kn, fi].forEach(function (x) { if (x) ["border:0", "background:transparent", "padding:0", "box-shadow:none", "height:100%", "overflow:visible"].forEach(function (y) { y = y.split(":"); x.style.setProperty(y[0], y[1], "important"); }); });
      if (lt) lt.style.setProperty("display", "none", "important"); if (it) it.style.setProperty("overflow", "visible", "important");
    }
    b.className += " gb-b gb-" + n;
    R.forEach(function (r, i) {
      var k = kunci(r), x = L[i], p = PAKEJ[k], T = '<div class="gb-t">' + sv(IK_TIK, 3.4) + "</div>"; x.className += " gb-k gb-" + (k || "x"); r.setAttribute("aria-label", r.value);
      var d = buat("div", "gb-i"); d.setAttribute("aria-hidden", "true");
      if (n === "pakej" && p) d.innerHTML = T + '<div class="gb-e">' + (k === "3" ? MAHKOTA : "") + p.tag + '</div><img class="gb-g" loading="lazy" src="' + ASAS + p.g + '.webp" alt=""><div class="gb-n">' + p.nama + " <b>RM" + p.harga + '</b></div><div class="gb-s">' + p.sub + "</div>";
      else if (n === "bayar" && CARA[k]) d.innerHTML = T + '<div class="gb-l">' + (k === "cod" ? '<div class="gb-c">' + sv(IK_COD, 1.7) + "</div>" : '<img loading="lazy" src="' + ASAS + CARA[k][0] + '.webp" alt="">') + '</div><div class="gb-u"><div class="gb-v">' + CARA[k][1] + '</div><div class="gb-w">' + CARA[k][2] + "</div></div>";
      else d.textContent = r.value;
      x.appendChild(d);
    });
    saizKad(n);
  }
  /* LadiPage simpan tinggi elemen radio daripada paparan komputer dan guna semula di telefon. Jadi tinggi kad dikira di sini ikut lebar elemen, dan tak melebihi ruang sebelum elemen seterusnya. */
  var TINGGI = { pakej: [372, 214], bayar: [308, 308] };
  function saizKad(n) {
    var b = document.querySelector(".gb-b.gb-" + n), it = b && b.closest(".ladi-element"), a, dua, had = 1e4; if (!b) return;
    a = kot(it || b); dua = a.width >= 480; b.classList.toggle("gb-2", dua); if (!it || !a.width) return;
    semua(".ladi-element", borang()).forEach(function (e) { if (e.contains(it) || it.contains(e)) return; var r = kot(e); if (r.width && r.height && r.top > a.top + 40 && r.left < a.right && r.right > a.left) had = Math.min(had, r.top - a.top); });
    b.style.height = Math.max(120, Math.min(TINGGI[n][n === "pakej" && dua ? 1 : 0], had - 10)) + "px";
  }
  window.addEventListener("resize", function () { saizKad("pakej"); saizKad("bayar"); });
  function semuaTeks(x) { Array.prototype.slice.call(x.childNodes).forEach(function (c) { if (c.nodeType === 3) { var s = buat("span"); s.textContent = c.nodeValue; x.replaceChild(s, c); } }); }

  /* ---------- ringkasan pesanan ---------- */
  function cariRingkasan() {
    var s = seksyenTempah(), o = { pos: [] }; if (!s) return o;
    cari(/^(PAKEJ (MELEGAKAN|PENJAGAAN MAKSIMUM|PALING JIMAT)|-RM ?\d+|RM ?\d+|PERCUMA|Termasuk: .+|Email.*|TEMPAH SEKARANG)$/, s).concat(semua("label[for]", s)).forEach(function (e) {
      if (e.closest(".gb-b, .ladi-form-checkbox-item, .bo-r") || e.querySelector(".ladi-paragraph, .ladi-headline")) return; var t = teks(e);
      if (/^PAKEJ /.test(t)) o.nama = o.nama || e; else if (/^-/.test(t)) o.jimat = e; else if (/^PERCUMA$/.test(t)) o.pos = e; else if (/^Termasuk/.test(t)) o.dapat = e; else if (/^Email/.test(t)) o.email = e; else if (/^TEMPAH/.test(t)) o.butang = e;
      else if (/^RM/.test(t)) { if (/line-through/.test(getComputedStyle(e).textDecorationLine || getComputedStyle(e).textDecoration || "") || /387/.test(t)) o.asal = e; else o.jumlah = e; }
    });
    return o;
  }
  function tulis(e, t) { if (e && teks(e) !== t) e.textContent = t; }
  function kiraan() { return kira({ pakej: dipilih("pakej"), negeri: isi("negeri") }); }
  function kemasBorang() {
    var f = borang(); if (!f) return; if (!ringkas) ringkas = cariRingkasan();
    var q = kiraan(), y = dipilih("bayar"), r = ringkas;
    semua(".gb-k", f).forEach(function (x) { var i = x.querySelector("input"); x.classList.toggle("on", !!(i && i.checked)); });
    tulis(r.nama, q.p.nama); tulis(r.asal, "RM" + q.p.biasa); tulis(r.jimat, "-RM" + (q.p.biasa - q.p.harga)); tulis(r.jumlah, "RM" + q.jumlah);
    if (r.pos && r.pos.nodeType) { tulis(r.pos, q.pos ? "RM" + q.pos : "PERCUMA"); r.pos.style.color = q.pos ? "#16231b" : ""; }
    if (r.dapat) { var h = "Termasuk: " + q.p.dapat; if (teks(r.dapat) !== h) r.dapat.innerHTML = "<b>Termasuk:</b> " + q.p.dapat; }
    tulis(r.email, "Email (tak wajib)");
    if (r.butang) { var t = y === "cod" ? "TEMPAH SEKARANG" : "TERUSKAN KE BAYARAN"; if (teks(r.butang) !== t || !r.butang.querySelector(".gb-p")) r.butang.innerHTML = '<span class="gb-p">' + sv(IK_PERISAI, 2.2) + "</span>" + t; }
  }

  /* ---------- poskod -> daerah + negeri ---------- */
  /* Data: malaysia-postcodes 3.0.0 (lesen ISC), 2,929 poskod. Bentuk mampat: Negeri>Bandar + poskod pertama + beza (asas 36), "*n" = ulang n kali */
  var DATA_P = "Johor>Ayer Baloi82100|Ayer Hitam86100|Ayer Tawar 2:81920|Bandar Penawar81930u|Bandar Tenggara81440|Batu Anam85100|Batu Pahat83000a*5|Bekok86500|Benut82200|Bukit Gambir84800|Chaah85400|Endau86900-2r-|Gelang Patah81550a|Gerisek84700a|Gugusan Taib Andak81450|Ibrahim International Business District80888|Iskandar Puteri79000-1e--1e--1e--1e--1e--70-1116213121296262223f51g92216e42ec2k12|Jementah85200a|Johor Bahru80000-1e--1e-a-14--1e--1e--1e--1e--1e--2s-21*42621*4912*642226244262624222442*4824222c22a22242213oaaak-1e--2s-2*4-28-2-32-aa-28--1e--1e-a|Kahang86700|Kluang860007|Kota Tinggi8190073|Kukup82300|Kulai81000a*5|Labis85300|Layang-Layang81850|Masai81750a|Mersing86800a|Muar8400073a*4-1e--2s--2s--32-|Pagoh84600|Paloh86600|Panchor84500|Parit Jawa84150a|Parit Raja86400|Parit Sulong83500|Pasir Gudang81700|Pekan Nenas81500|Pengerang81600ku|Pontian82000aaa|Rengam86300|Rengit83100|Segamat85000aaauaa|Semerah83600a|Senai81400a|Senggarang83200|Seri Gading83300|Seri Medan83400|Simpang Rengam86200|Sungai Mati844009|Tangkak84900-2i-|Ulu Tiram81800a|Yong Peng83700a;Kedah>Alor Setar05000-1e--1e--1e--1e--1e--1e--1e--1e--1e-a-14-21*42422112c222c114224c2224422646226114222cg13621*44a64aa-7i--78--77--15-k-2i-|Ayer Hitam06150|Baling09100|Bandar Baharu34950|Bandar Bahru14290-2s-|Bedong08100a|Bukit Kayu Hitam06050|Changloon06010|Gurun08300u-d2-|Jeniang08320-ak-|Jitra0600072|Karangan09700|Kepala Batas0620072|Kodiang06100|Kota Kuala Muda0850072|Kota Sarang Semut06800|Kuala Kedah06600|Kuala Ketil09300a|Kuala Nerang06300|Kuala Pegang09110|Kulim09000721a|Kupang09200|Langgar065007|Langkawi0700072-2j-|Lunas09600|Merbok0840072|Padang Serai09400a|Pendang06700721aua|Pokok Sena06350-1e-|Serdang09800a|Sik08200a-3m-|Simpang Empat06650u|Sungai Petani08000721-ge-|Yan06900a;Kelantan>Ayer Lanas17700|Bachok16020akaak-5u-aaukk|Cherang Ruku16700|Dabong18200|Gua Musang18300|Jeli17600|Kem Desa Pahlawan16500|Ketereh16450|Kota Bharu15000-1e--1e--1e-91-14--2s--1e--1e--2s-21*424221*44532*462215224624244422244221122242112*5a22a2112621124a*6-6w-2k-2i-9-15-|Kuala Balah17610|Kuala Krai18000ku|Machang18500|Melor16400|Pasir Mas17000721a*6|Pasir Puteh16800|Pulai Chondong16600|Rantau Panjang17200|Selising16810|Tanah Merah17500721a-27-|Temangan18400|Tumpat16080-3c-a|Wakaf Bharu16040-5u-g;Melaka>Alor Gajah780009|Asahan771009|Ayer Keroh75450|Bemban77200|Durian Tunggal761009|Jasin77000711|Kem Trendak76200|Kuala Sungai Baru78200|Lubok China78100|Masjid Tanah7830072|Melaka75000-1e--1e--1e--1e--1e-a-14--1e--1e-uu-ri-|Merlimau77300|Selandar77500|Sungai Rambai77400|Sungai Udang76300|Tanjong Kling764009;Negeri Sembilan>Bahau7210072|Bandar Baru Enstek71760|Bandar Seri Jempol7212072|Batu Kikir7220072|Gemas7340091a-1o-|Gemencheh7320072-2j-9|Johol731009|Kota713509|Kuala Klawang716009-15-9|Kuala Pilah7200072-dn-72|Labu7190072|Linggi711509|Mantin7170072-15-9|Nilai7180072-15-|Port Dickson71000721-qe--13-|Pusat Bandar Palong73430a*4|Rantau711009-2j-9|Rembau713009-2j-9|Rompin7350072|Seremban70000-2s--2s--2s--2s--1e--1e-21*424411e22462217246242444222442211a6242a22a662112ea*6-6o--cs-9-8n--50-|Si Rusa710509-5b-9|Simpang Durian724009|Simpang Pertang7230072|Tampin7300072|Tanjong Ipoh715009-15-9;Pahang>Balok26080k-1e--14-|Bandar Pusat Jengka26400a*6p5-ge-|Bandar Tun Abdul Razak26900-2r-|Benta27300a|Bentong2870072laa|Brinchang39100|Bukit Fraser49000|Bukit Goh26050-14-|Chenor28100|Chini26690|Damak27030|Dong27400|Gambang26300a*7|Genting Highlands69000|Jaya Gading26250|Jerantut27000aakaaak-1o-|Karak28600aa|Kemayan28340-14-|Kuala Krau28050|Kuala Lipis27200721|Kuala Rompin26800aa|Kuantan25000kka-1e--1e--1e--1e--1e-ku-46-21*4213221124532*462211422466242242*54221122624222c22841182112ea*6-6o-aauka-1y--14-|Lanchang28500|Lurah Bilut28800|Maran26500|Mentakab2840072|Muadzam Shah26700|Padang Tengku27100|Pekan26600721a*5k|Raub27600721aa-14-|Ringlet39200|Sega27660|Sungai Koyan27650|Sungai Lembing26200|Sungai Ruan27500|Tanah Rata39000721|Temerloh28000721aaa|Triang28200-2s-aaak;Perak>Ayer Tawar32400|Bagan Datoh36100|Bagan Serai34300a|Bandar Seri Iskandar32610|Batu Gajah3100072|Batu Kurau34500aa|Behrang Stesen35950|Bidor35500|Bota32600|Bruas32700|Changkat Jering34850|Changkat Keruing32500|Chemor31200|Chenderiang35300|Chenderong Balai36600|Chikus36750|Enggor33600|Gerik33300aa|Gopeng31600a|Hutan Melintang36400|Intan33200|Ipoh30000aa-28--2s-5-19--1e--1e--1e--1e--1e-21*422241*4482242422112244664244222442312261142*4a228221124231268a*f-1o-2*6-24-2-a0--1e-72-15--1e--46-m|Jeram31850|Kampar31900721au|Kampung Gajah36800a|Kampung Kepayang31300|Kamunting34600|Kuala Kangsar33000721aaa|Kuala Kurau34350|Kuala Sepetang34650|Lambor Kanan32900-2r-|Langkap36700|Lenggong33400aa|Lumut32200|Malim Nawar31700|Manong33800|Matang34750|Padang Rengas33700|Pangkor32300|Pantai Remis34900a|Parit32800a|Parit Buntar34200|Pengkalan Hulu33100|Pusing31550a|Rantau Panjang34140|Sauk33500|Selama34100ka|Selekoh3620072|Seri Manjung32040a|Simpang34700|Simpang Ampat Semanggol34400|Sitiawan32000aa|Slim River35800k|Sungai Siput31050-1e-k|Sungai Sumun3630072|Sungkai35600|TLDM Lumut32100|Taiping340007111aa|Tanjong Malim35900721|Tanjong Piandang34250|Tanjong Rambutan31250|Tanjong Tualang31800|Tapah3500072|Tapah Road35400|Teluk Intan360007111aa-28-|Temoh35350|Trolak35700|Trong34800|Tronoh31750|Ulu Bernam36500|Ulu Kinta31150-1d-;Perlis>Arau0260072|Kaki Bukit02200|Kangar0100072-dn-21*42422116536264154462424442*542211226242*4a22c4621124e-jm--1e--1e-|Kuala Perlis02000|Padang Besar02100|Simpang Ampat0270072-2j-;Pulau Pinang>Ayer Itam11500|Balik Pulau11000aa|Batu Ferringhi11100|Batu Maung11960|Bayan Lepas11900aau|Bukit Mertajam1400072b|Butterworth12000-2s--2s--2s--b4-aa-7i-a9bu-9q-9-av-|Gelugor11700|Jelutong116009|Kepala Batas13200aa|Kubang Semang14400|Nibong Tebal14300aa|Penaga13100a|Penang Hill11300|Perai13600-2s-|Permatang Pauh13500|Pulau Pinang10000-1e--1e--1e--1e--1e--1e--1e--1e--1e-aau21*4242226a422441162424624821124451282426c2c1182112eka*e-1o-a-1y--1o-a-9g-9|Simpang Ampat1410019a|Sungai Jawi14200|Tanjong Bungah11200|Tasek Gelugor13300a|Usm Pulau Pinang11800;Sabah>Beaufort89800711|Beluran9010072|Beverly88700|Bongawan89700711|Inanam88857|Keningau89000711|Kota Belud89150711|Kota Kinabalu88000-2s-a-14--1e-k-28--2s--1e-82-14-22112*761524264112*a442442*91122312112*6a2282211821214a-1e-h1*xa1*z1*k511121*ap1*6-2a-21*9|Kota Kinabatangan90200|Kota Marudu89100711|Kuala Penyu89740711|Kudat89050711|Kunak9120072|Lahad Datu9110081*km|Likas88856|Membakut89720711|Menumbok89760711|Nabawan89950711|Pamol90400|Papar89600711|Penampang89500711|Putatan887211*4|Ranau89300711bu7|Sandakan9000081-83-7-ax-1*921*u|Semporna91300711|Sipitang89850711|Tambunan89650711|Tamparuli89250711|Tanjung Aru88858|Tawau9100071*sab|Tenghilan89260|Tenom89900711|Tuaran89200711;Sarawak>Asajaya94600|Balingian96350|Baram98050711|Bau9400072|Bekenu9815072|Belaga96900-1e--1d-|Belawai96150|Betong9570072|Bintangor965007111|Bintulu97000431*8-7x-|Dalat9630072|Daro96200|Debak95500|Engkilili95800|Julau96600|Kabong94650|Kanowit9670072|Kapit9680072|Kota Samarahan94300|Kuching93000akk-1e--1e--1e--1e--1e--1e--1e--1e--1e-21*6621*47238a112*4424242444222442211224116242ea2116225d462*w-3s-2*8-22-|Lawas9885072|Limbang98700711|Lingga94900|Long Lama98300|Lubok Antu95900|Lundu9450072|Lutong9810072|Matu96250|Miri98000711|Mukah96400a|Nanga Medamit98750|Niah98200|Pusa94950|Pusat Mel Miri98070|Roban95300|Saratok9540072|Sarikei96100711|Sebauh97100|Sebuyau94850|Serian9470072-15-a|Sibu96000711|Sibu Jaya96010|Siburan94200|Simunjan9480072|Song96850|Spaoh95600|Sri Aman95000711|Sundar98800|Tatau97200;Selangor>Ampang68000|Bandar Baru Bangi43650|Bandar Puncak Alam42300|Bangi43600|Banting42700|Batang Berjuntai4560072ba|Batang Kali443009l|Batu Caves68100|Beranang437001|Bukit Rotan45700|Cheras432007|Cyberjaya63000-2s--2s--2s-|Dengkil438007|Hulu Langat43100|Jenjarom42600a9|Jeram45800|KLIA64000|Kajang4300072-f9-|Kapar422009|Kerling44100|Klang41000-1e-ku-1e-a-14-5-19--1d-11-2r--2s-6-1i-qe-1y-2saaaku-3c-2*9-20--32--1e-|Kuala Kubu Baru44000aa-2i-|Kuala Selangor45000a|Pelabuhan Klang42000711|Petaling Jaya46000-14-auk-1e-a-14--2s--1e--1e--1o--14-514-11-22dig-1s-5143h8a*81*q-1i-a-2i-2*9c-8m-133111-2i-ak-aa-19a91k|Puchong47100a*9|Pulau Carey42960-13-|Pulau Indah429007d|Pulau Ketam42940|Rasa44200|Rawang4800091au-1e--5k-2|Sabak Bernam4520072|Sekinchan45400|Semenyih43500|Sepang43900|Serdang43400|Serendah48200-1e-|Seri Kembangan43300-2r-|Shah Alam40000-2s--14-aa919l-1e--1e--1e--1e-91uaaaka2127539d621946242482*54312282442e22a4621*44aa2*g-1w-2*5-2i-c3-23--14k-|Subang Airport47200a|Subang Jaya4750073-2i-1982aaa-63l-|Sungai Ayer Tawar45100|Sungai Besar45300|Sungai Buloh47000kb|Sungai Pelek43950-1d-|Tanjong Karang45500|Tanjong Sepat42800|Telok Panglima Garang42425-23-72;Terengganu>Ajil21800aa|Al Muktatfi Billah Shah23400|Ayer Puteh24050|Bukit Besi23200|Bukit Payong21400|Ceneh24060|Chalok21450|Cukai24000721aaa|Dungun2300072-15-|Jerteh22000a*4|Kampung Raja22200|Kemasek24200721a|Kerteh24300|Ketengah Jaya23300-19-|Kijal2410072|Kuala Berang21700|Kuala Besut2230072|Kuala Terengganu20000-1e-uk-2s--2s--2s--2s-21*424221*4c2*54221122442*44244424442211224224222e28221124221124a82aa-50-2*f-1o-9191a*99-2j-91a-28-9|Marang21600a|Paka23100|Permaisuri22100721a|Sungai Tong21500;WP Kuala Lumpur>Kuala Lumpur50000-1e--12-c-1e--1e--1e--1e--1e--1e-kuaaa91a221*442149112*54222112242*44422242*611311311226111342*b1322112*5112112224662*r42*u-2b-11121*z1*9-12-11a-2s--2s--2s--9g--1o--2s--2s--2i-a-2s-9-2j-aa-lo--2s--2s--8c--5k--2s--5a-a-1e--1e--2s--9g--cs--2s--2g-ck-28-u-aa-aa-50-2*h-1k-a-2s--p0--2s--2s--dw--82-a-2s--2s-9-dn--82-a1-2r--2s-6-dq--2s--5a-a|Setapak53300;WP Labuan>Labuan870007121*n;WP Putrajaya>Putrajaya620007-17-2-1c--1e--1e--1e--1e--5k-21*442221*422212124312441j4224262226211a2231422g4235624111942-88-", PETA_P = null;
  var AWAL = [["Perlis", /^0[12]/], ["Kedah", /^0[5-9]/], ["Pulau Pinang", /^1[0-4]/], ["Kelantan", /^1[5-8]/], ["Terengganu", /^2[0-4]/], ["Pahang", /^(2[5-8]|39|49|69)/], ["Perak", /^3[0-6]/], ["Selangor", /^(4[0-8]|6[3-8])/], ["WP Kuala Lumpur", /^(5\d|60)/],
  ["WP Putrajaya", /^62/], ["Negeri Sembilan", /^7[0-3]/], ["Melaka", /^7[5-8]/], ["Johor", /^(79|8[0-6])/], ["WP Labuan", /^87/], ["Sabah", /^(8[89]|9[01])/], ["Sarawak", /^9[3-8]/]];
  function petaPoskod() {
    if (PETA_P) return PETA_P; PETA_P = {};
    DATA_P.split(";").forEach(function (x) {
      var q = x.split(">"); if (q[1]) q[1].split("|").forEach(function (y) {
        var m = /^(.*?\D)(\d{5})(.*)$/.exec(y), k, r = /-([0-9a-z]+)-|([0-9a-z])(?:\*([0-9a-z]))?/g, z, n; if (!m) return; k = +m[2]; function t() { PETA_P[("0000" + k).slice(-5)] = [q[0], m[1].replace(/:$/, "")]; } t();
        while ((z = r.exec(m[3]))) { n = z[3] ? parseInt(z[3], 36) : 1; while (n--) { k += parseInt(z[1] || z[2], 36); t(); } }
      });
    });
    return PETA_P;
  }
  function kilat(e) { if (!e) return; e = bingkai(e); e.classList.add("gb-isi"); setTimeout(function () { e.classList.remove("gb-isi"); }, 1300); }
  function isiPoskod() {
    var p = medan("poskod"), d = medan("daerah"), n = medan("negeri"); if (!p) return; var v = p.value.replace(/\D/g, "").slice(0, 5); if (p.value !== v) p.value = v;
    if (v.length < 5) { poskodLepas = ""; return; } if (v === poskodLepas) return; poskodLepas = v;
    var z = petaPoskod()[v], ng = z ? z[0] : (AWAL.filter(function (a) { return a[1].test(v); })[0] || [""])[0];
    if (n && ng && semua("option", n).some(function (o) { return o.value === ng; })) { letakNilai(n, ng); buangSalah(n); kilat(n); }
    if (d) { if (z) { letakNilai(d, z[1]); buangSalah(d); kilat(d); } else { letakNilai(d, ""); d.placeholder = "Taip daerah / bandar anda"; } }
    if (!ng) { tandaSalah(p); pesan("Poskod " + v + " tak dijumpai. Sila semak semula."); } else buangSalah(p);
    kemasBorang();
  }

  /* ---------- semakan ---------- */
  function kumpul() { return { pakej: dipilih("pakej") || "3", bayar: dipilih("bayar") || "cod", nama: isi("name"), tel: telBersih(isi("phone")), email: isi("email").replace(/\s/g, ""), alamat: isi("address"), poskod: isi("poskod").replace(/\D/g, ""), daerah: isi("daerah"), negeri: isi("negeri") }; }
  function kurang(d) {
    var K = []; function k(n, t) { K.push([n, t]); }
    if (d.nama.length < 3) k("name", "nama penuh");
    if (!RE_TEL.test(d.tel)) k("phone", isi("phone") ? "no. telefon yang betul" : "no. telefon");
    if (d.email && !/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;.]{2,}$/.test(d.email)) k("email", "email yang betul");      /* tak wajib untuk semua cara bayaran; kalau kosong, n8n hantar alamat sandaran kepada Bayarcash */
    if (d.alamat.length < 6) k("address", "alamat");
    if (!/^\d{5}$/.test(d.poskod)) k("poskod", "poskod 5 angka");
    if (d.daerah.length < 2) k("daerah", "daerah / bandar");
    if (!d.negeri) k("negeri", "negeri");
    return K;
  }
  function bingkai(e) { return e.closest(".ladi-form-item-container") || e; }      /* LadiPage: bingkai ada pada bekas, medan sendiri border:none */
  function tandaSalah(e) { if (e) { bingkai(e).classList.add("gb-salah"); e.setAttribute("aria-invalid", "true"); } }
  function buangSalah(e) { if (e) { bingkai(e).classList.remove("gb-salah"); e.removeAttribute("aria-invalid"); } }
  function tunjukSilap(K) {
    K.forEach(function (x) { tandaSalah(medan(x[0])); }); pesan("Sila isi: " + K.map(function (x) { return x[1]; }).join(", ") + "."); var e = medan(K[0][0]); if (!e) return;
    luncur(e, 120); setTimeout(function () { try { e.focus({ preventScroll: true }); } catch (x) { } }, TENANG ? 0 : 420);
  }

  /* ---------- hantar ---------- */
  /* No. tempahan ikut masuk ke lead LadiPage: LadiPage membaca setiap medan bernama dalam .ladi-form-item-container */
  function tanamRef(d) {
    var f = borang(); if (!f || !window.LadiPageScript) return;
    [["no_tempahan", d.ref], ["jumlah", "RM" + kira(d).jumlah]].forEach(function (x, i) {
      var e = f.querySelector('[name="' + x[0] + '"]'); if (!e) { var k = buat("div", "ladi-element ladi-hidden", '<div class="ladi-form-item-container"><div class="ladi-form-item"><input type="text" name="' + x[0] + '" tabindex="' + (90 + i) + '"></div></div>'); k.id = "LVA_" + x[0].toUpperCase(); k.style.display = "none"; f.appendChild(k); e = k.querySelector("input"); }
      e.value = x[1];
    });
  }
  function kirim(d) {
    var b = { tq: TQ, url: location.href.split("#")[0].slice(0, 600) }; ["ref", "pakej", "bayar", "nama", "tel", "email", "alamat", "poskod", "daerah", "negeri", "asal"].forEach(function (k) { b[k] = d[k] || ""; });
    if (UJIAN) b.ujian = true; return hantarN8N(b);
  }
  function keTQ(ref) {
    if (TQ) { pergi(TQ + "?order_number=" + ref + (UJIAN ? "&ujian=1" : "")); return; }
    var d = baca(); sibuk = false; if (!d || d.ref !== ref) return; papar("siap", d); ev("Purchase", d, ref);
  }
  var lamaLokal = null, ASAL_URL = /[?&]asal=(LA-[A-Z0-9]{8,20})(?:&|$)/.exec(location.search);
  function mulaHantar(d, adaLadi) {
    var l = lamaLokal = baca(), umur = l ? Date.now() - l.masa : 0, sama = l && l.siap && l.tel === d.tel; sibuk = true; ladiSiap = !adaLadi;
    var L = adaLadi ? Promise.race([new Promise(function (r) { ambilLadi = r; }), tunggu(8000)]) : Promise.resolve();
    /* tekan Back kemudian hantar COD yang serupa: guna order tadi, jangan jadi dua bungkusan. Order ujian tak dikira: ia tak pernah sampai kepada sesiapa */
    if (sama && (UJIAN || !l.ujian) && d.bayar === "cod" && l.bayar === "cod" && umur < 18e5 && l.pakej === d.pakej && l.alamat === d.alamat && l.poskod === d.poskod) { papar("simpan", l); L.then(function () { keTQ(l.ref); }); return; }
    if (!d.asal && sama && l.bayar !== "cod" && !l.dibayar && umur < 108e5) d.asal = l.ref;      /* order online tadi belum dibayar: yang baru menggantikannya */
    if (!d.asal && ASAL_URL) d.asal = ASAL_URL[1];                                       /* "Pilih cara bayaran lain" ditekan dalam pelayar lain (balik dari app Shopee) */
    d.ref = buatRef(); d.jualan = JUALAN; d.masa = Date.now(); d.siap = false; if (UJIAN) d.ujian = true; simpan(d); if (adaLadi) tanamRef(d);
    ev("InitiateCheckout", d, d.ref + "-ic"); hantarOrder(d, L);
  }
  var MEDAN_N8N = { nama: ["name", "nama penuh"], tel: ["phone", "no. telefon yang betul"], email: ["email", "email yang betul"], alamat: ["address", "alamat"], poskod: ["poskod", "poskod 5 angka"], daerah: ["daerah", "daerah / bandar"], negeri: ["negeri", "negeri"] };
  function hantarOrder(d, L) {
    /* Sistem tempahan belum disambung: tempahan COD ialah lead LadiPage. Skrin "diterima" hanya keluar selepas LadiPage sahkan lead disimpan */
    if (!N8N) { sibuk = true; papar("simpan", d); L.then(function () { sibuk = false; if (!ladiSiap) { papar("ralat", d); return; } d.siap = true; simpan(d); keTQ(d.ref); }); return; }
    sibuk = true; papar(d.bayar === "cod" ? "simpan" : "buka", d);
    kirim(d).then(function (j) {
      if (!j || !j.ok || (d.bayar !== "cod" && !j.url && !j.sudah)) { var x = new Error((j && j.sebab) || "jawapan kosong"); x.sebab = j && j.sebab; throw x; }
      if (j.sudah) { if (lamaLokal && lamaLokal.ref === j.ref) { lamaLokal.dibayar = true; simpan(lamaLokal); } }      /* order lama sebenarnya dah dibayar: jangan bayar dua kali */
      else { d.siap = true; if (j.url) d.url = j.url; if (j.ujian) d.ujian = true; simpan(d); }
      return L.then(function () { if (j.sudah || d.bayar === "cod") keTQ(j.ref || d.ref); else { pergi(j.url); setTimeout(function () { var a = document.querySelector("#gb-s [data-gb=url]"); if (a) { a.href = j.url; a.style.display = ""; } }, 6000); } });
    }).then(null, function (e) {
      sibuk = false; if (window.console) console.warn("laFB hantar:", e && e.message);
      if (e && MEDAN_N8N[e.sebab]) { tutupStatus(); tunjukSilap([MEDAN_N8N[e.sebab]]); L.then(function () { pulihBorang(d); }); } else papar(e && e.sebab === "bayarcash" ? "tutupbayar" : "ralat", d);
    });
  }
  function cubaHantar(e) {
    if (sibuk) { if (!window.LadiPageScript) halang(e); return; }                    /* acara susulan LadiPage bagi tempahan yang sama: biar lalu */
    var t = medan("phone"), d = kumpul(), K = kurang(d); if (t && d.tel) letakNilai(t, d.tel);
    if (K.length) { halang(e); tunjukSilap(K); return; }
    if (!N8N && d.bayar !== "cod") { halang(e); papar("belumonline", d); return; }      /* jangan simpan lead "FPX" yang tak boleh dibayar */
    if (!window.LadiPageScript) halang(e); mulaHantar(d, !!window.LadiPageScript);
  }
  /* LadiPage memanggil fungsi ini SELEPAS lead disimpan, sebagai ganti mesej "terima kasih" asalnya */
  var asalHook = window.ladipage_before_thankyou;
  window.ladipage_before_thankyou = function (el, lanjut) {
    var f = borang(); if (!f || !el || !(el === f || el.contains(f))) { if (typeof asalHook === "function") asalHook(el, lanjut); else if (typeof lanjut === "function") lanjut(); return; }
    ladiSiap = true; if (ambilLadi) ambilLadi(1);
  };

  /* ---------- skrin penuh: sedang simpan / membuka bayaran / ralat ---------- */
  var GAYA_STATUS =
    "html.gb-buka,html.gb-buka body{overflow:hidden!important}html.gb-buka .ladipage-message{display:none!important}#gb-s{position:fixed;z-index:90000080;left:0;top:0;right:0;bottom:0;overflow:auto;-webkit-overflow-scrolling:touch;background:#e9f2ec;background:linear-gradient(180deg,#f5faf6,#dcebe1);font-family:" + F + ";color:#16231b;text-align:center}#gb-s *{box-sizing:border-box;margin:0;padding:0}" +
    "#gb-s .k{width:100%;max-width:480px;margin:0 auto;padding:34px 20px 40px}#gb-s .lg{display:block;width:210px;height:auto;margin:0 auto 30px}#gb-s .o{position:relative;width:84px;height:84px;margin:0 auto;border-radius:50%}#gb-s .o.x{padding:20px;background:#d11f1f;color:#fff;box-shadow:0 10px 24px rgba(209,31,31,.28)}#gb-s .o.y{padding:20px;background:#1f8a47;color:#fff;box-shadow:0 10px 24px rgba(31,138,71,.3)}#gb-s .o svg{display:block;width:44px;height:44px}" +
    "#gb-s .o.p{background:#fff;box-shadow:0 8px 20px rgba(20,60,35,.14)}#gb-s .o.p:after{content:'';position:absolute;inset:12px;border-radius:50%;border:6px solid #d9eadf;border-top-color:#1f8a47;animation:gbputar .9s linear infinite}@keyframes gbputar{to{transform:rotate(360deg)}}" +
    "#gb-s h2{margin-top:20px;font:800 26px/1.28 " + F + ";color:#1b4a2a}#gb-s .p{margin-top:10px;font:500 16px/1.6 " + F + ";color:#26352c}#gb-s .c{margin-top:20px;padding:16px 18px;border-radius:14px;background:#fff;border:1px solid #cbdcd1;box-shadow:0 8px 22px rgba(20,60,35,.1)}#gb-s .r{display:flex;justify-content:space-between;gap:14px;padding:7px 0;font:500 14.5px/1.45 " + F + ";color:#46574c;text-align:left}#gb-s .r b{flex:1;text-align:right;font-weight:700;color:#16231b;overflow-wrap:anywhere}#gb-s .r+.r{border-top:1px dashed #d5e2d9}#gb-s .r.j b{font:800 21px/1.2 " + F + ";color:#e01212}" +
    "#gb-s .b{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:62px;margin-top:14px;padding:12px 14px;border:0;border-radius:14px;font:800 18px/1.3 " + F + ";text-decoration:none;cursor:pointer;-webkit-tap-highlight-color:transparent}#gb-s .b svg{flex:none;width:27px;height:27px}#gb-s .b.w{background:#1f8a47;color:#fff;box-shadow:0 5px 0 #0f5629}#gb-s .b.e{background:#f2b31b;background:linear-gradient(180deg,#ffcb45,#e7a008);color:#16231b;box-shadow:0 5px 0 #a87300}#gb-s .b.n{min-height:54px;background:#fff;border:2px solid #1b4a2a;color:#1b4a2a;font-size:16px}#gb-s .t{display:inline-block;margin-top:20px;padding:6px 10px;border:0;background:none;font:700 14.5px/1.4 " + F + ";color:#1b4a2a;text-decoration:underline;cursor:pointer}" +
    "#gb-s .c.eb{border:3px solid #f2b31b}#gb-s .c.eb .p{margin:0}" +
    "@media (prefers-reduced-motion:reduce){#gb-s .o.p:after{animation-duration:2.4s}}";
  var IK_X = "M6.500 6.500l11 11M17.500 6.500l-11 11";
  function papar(k, d) {
    var s = document.getElementById("gb-s"), q = kira(d); if (!s) { s = buat("div"); s.id = "gb-s"; s.setAttribute("role", "dialog"); s.setAttribute("aria-modal", "true"); s.setAttribute("aria-live", "polite"); document.body.appendChild(s); }
    s.setAttribute("data-k", k); document.documentElement.classList.add("gb-buka"); tutupVideo();
    var T = {
      simpan: ["p", "", "Sedang simpan tempahan anda..", "Sekejap ya. Jangan tutup page ini."],
      buka: ["p", "", "Membuka halaman bayaran..", "Anda akan dibawa ke halaman bayaran selamat Bayarcash.<br>Nama penerima: <b>" + PENERIMA + "</b>"],
      siap: ["y", IK_TIK, "Tempahan anda dah diterima!", "Tekan butang hijau untuk sahkan di WhatsApp, supaya barang cepat diproses.<br>Sediakan <b>RM" + q.jumlah + "</b> bila kurier sampai."],
      ebook: ["y", IK_TIK, "Ini 2 ebook percuma anda!", "Tekan butang di bawah untuk baca. Simpan dalam telefon supaya senang cari."],
      belumonline: ["x", IK_X, "Bayaran online belum dibuka.", "Butiran anda masih ada dalam borang. Tukar ke COD dan bayar bila barang sampai."],
      ralat: ["x", IK_X, "Tempahan belum sampai kepada kami.", "Mungkin internet terputus sekejap. Cuba lagi, atau hantar tempahan ini terus di WhatsApp."],
      tutupbayar: ["x", IK_X, "Halaman bayaran tak dapat dibuka.", "Sistem bayaran tak menjawab sekejap. Butiran anda masih ada. Cuba lagi, atau tukar ke COD dan bayar bila barang sampai."]
    }[k], h = '<div class="k"><img class="lg" src="' + ASAS + 'lv-logo.webp" width="760" height="93" alt="LIVARION"><div class="o ' + T[0] + '">' + (T[1] ? sv(T[1], 3) : "") + "</div><h2>" + T[2] + '</h2><p class="p">' + T[3] + "</p>";
    function bt(a, t, c) { return '<button type="button" class="b ' + c + '" data-gb="' + a + '">' + t + "</button>"; }
    function rs(a, v) { return '<div class="r">' + a + "<b>" + selamat(v) + "</b></div>"; }
    var eb = '<div class="c eb"><p class="p"><b>' + (k === "siap" ? "Hadiah anda dah boleh dibaca" : "Selamat membaca") + "</b></p>" + EBOOK.map(function (e) { return '<a class="b e" href="' + e[1] + '" target="_blank" rel="noopener">' + e[0] + "</a>"; }).join("") + "</div>";
    if (k === "ebook") h += eb + '<button type="button" class="t" data-gb="tutup">Tutup</button>';
    else if (k === "siap") h += '<div class="c">' + rs("No. tempahan", d.ref) + rs("Pakej", q.p.nama) + rs("Hadiah", q.p.hadiah) + rs("Nama", d.nama) + rs("Alamat", d.alamat + ", " + d.poskod + " " + d.daerah + ", " + d.negeri) + rs("Cara bayaran", BAYAR[d.bayar]) + '<div class="r j">Jumlah<b>RM' + q.jumlah + '</b></div></div><a class="b w" href="' + selamat(mesejWA(d, "cod")) + '" target="_blank" rel="noopener">' + IK_WA + 'SAHKAN DI WHATSAPP</a>' + eb + '<button type="button" class="t" data-gb="tutup">Kembali ke page</button>';
    else if (k === "belumonline") h += bt("cod", "TUKAR KE COD", "e") + '<a class="b n" href="' + selamat(mesejWA(d, "borang")) + '" target="_blank" rel="noopener">' + IK_WA + 'HANTAR DI WHATSAPP</a><button type="button" class="t" data-gb="borang">Kembali ke borang</button>';
    else if (T[0] === "x") h += '<div class="c"><div class="r">Pakej<b>' + q.p.nama + '</b></div><div class="r">Cara bayaran<b>' + BAYAR[d.bayar] + '</b></div><div class="r j">Jumlah<b>RM' + q.jumlah + "</b></div></div>" + bt("ulang", "CUBA LAGI", "e") + (d.bayar !== "cod" ? bt("cod", "TUKAR KE COD", "n") : "") + '<a class="b n" href="' + selamat(mesejWA(d, "borang")) + '" target="_blank" rel="noopener">' + IK_WA + 'HANTAR DI WHATSAPP</a><button type="button" class="t" data-gb="borang">Kembali ke borang</button>';
    else if (k === "buka") h += '<a class="t" data-gb="url" style="display:none">Page bayaran tak terbuka? Tekan sini</a>';
    s.innerHTML = h + "</div>"; s.scrollTop = 0;
  }
  function tutupStatus() { var s = document.getElementById("gb-s"); if (s) s.parentNode.removeChild(s); document.documentElement.classList.remove("gb-buka"); skrol(); }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("#gb-s button[data-gb]"), d = baca(), a, n; if (!b || sibuk) return; halang(e); a = b.getAttribute("data-gb");
    if (a === "tutup") tutupStatus();
    else if (a === "cod" && !N8N) { tutupStatus(); pilihRadio("bayar", "cod"); luncur(borang() && borang().querySelector("[type=submit],.ladi-button"), 260); pesan("Dah tukar ke COD. Tekan TEMPAH SEKARANG.", true); }
    else if (a === "ulang" && !N8N) { tutupStatus(); var u = borang() && borang().querySelector("[type=submit],.ladi-button"); if (u) u.click(); }
    else if (a === "borang" || !d) { tutupStatus(); if (d) pulihBorang(d); luncur(seksyenTempah(), 8); }
    else if (a === "ulang") hantarOrder(d, Promise.resolve());                        /* no. order sama */
    else { n = {}; Object.keys(d).forEach(function (k) { n[k] = d[k]; }); n.asal = d.ref; n.bayar = "cod"; delete n.url; mulaHantar(n, false); }
  }, true);

  /* ---------- borang diisi semula: tekan Back dari page bayaran, atau "Pilih cara bayaran lain" di page terima kasih (?borang=1) ----------
     Bila Back ditekan, LadiPage memuat semula page (jenis navigasi jadi "reload") dan memulangkan nama, telefon dan alamat sahaja. Sebab itu
     jenis navigasi dan medan nama tak boleh dijadikan syarat; order yang baru dan belum dibayar sentiasa diisi semula. */
  function isiSemula(d) {
    pilihRadio("pakej", d.pakej); pilihRadio("bayar", d.bayar); poskodLepas = d.poskod || "";
    [["name", "nama"], ["phone", "tel"], ["email", "email"], ["address", "alamat"], ["poskod", "poskod"], ["daerah", "daerah"], ["negeri", "negeri"]].forEach(function (x) { if (d[x[1]]) letakNilai(medan(x[0]), d[x[1]]); }); kemasBorang();
  }
  /* LadiPage MENGOSONGKAN borang (termasuk pilihan pakej) selepas lead disimpan, lebih kurang sesaat kemudian. Kalau order kemudian ditolak atau pelanggan kembali ke borang,
     isi semula supaya mereka tak perlu taip semuanya. Hanya bila nama dan alamat kosong: apa yang pelanggan dah taip tak disentuh. */
  function pulihBorang(d) { [0, 400, 1000, 2000, 3500].forEach(function (t) { setTimeout(function () { if (!sibuk && borang() && !isi("name") && !isi("address")) isiSemula(d); }, t); }); }
  function sambungBorang() {
    if (sambungBorang.siap || !borang()) return; sambungBorang.siap = 1; if (/[?&]ebook=1(&|$)/.test(location.search)) papar("ebook", {}); var ke = /[?&]borang=1(&|$)/.test(location.search), d = baca(), umur = d ? Date.now() - d.masa : 0;
    if (d && !d.dibayar && (ke || umur < (d.bayar === "cod" ? 18e5 : 108e5))) isiSemula(d); if (!ke) return;      /* had masa sama dengan mulaHantar */
    function lompat() { window.scrollTo(0, kot(seksyenTempah()).top + window.pageYOffset - 8); } lompat(); setTimeout(lompat, 600);
  }
  window.addEventListener("pageshow", function (e) { if (!e.persisted) return; var d = baca(); sibuk = false; tutupStatus(); if (d && !d.dibayar) pulihBorang(d); kemasBorang(); });      /* Back dari page bank */

  function binaBorang() {
    if (!document.getElementById("gb-g")) { var g = buat("style"); g.id = "gb-g"; g.textContent = GAYA_BORANG + GAYA_STATUS; document.head.appendChild(g); }
    var f = borang(); if (!f || f.getAttribute("data-gb")) return; f.setAttribute("data-gb", "1"); f.setAttribute("novalidate", "");
    ringkas = cariRingkasan(); lukisKad("pakej"); lukisKad("bayar");
    [["name", "name", ""], ["phone", "tel", "tel"], ["email", "email", "email"], ["address", "street-address", ""], ["poskod", "postal-code", "numeric"], ["daerah", "address-level2", ""], ["negeri", "address-level1", ""]].forEach(function (x) { var e = medan(x[0]); if (!e) return; e.setAttribute("autocomplete", x[1]); if (x[2]) e.setAttribute("inputmode", x[2]); });
    var p = medan("poskod"); if (p) p.setAttribute("maxlength", "5"); if (!dipilih("pakej")) pilihRadio("pakej", "3"); if (!dipilih("bayar")) pilihRadio("bayar", "cod"); kemasBorang(); sambungBorang();
  }
  document.addEventListener("input", function (e) { var f = borang(), x = e.target; if (!f || !x || x.form !== f) return; if (!e.gd) buangSalah(x); if (x.name === "poskod" && !e.gd) isiPoskod(); if (!e.gd && /^(name|phone|address)$/.test(x.name) && !f.gdMula) { f.gdMula = 1; ev("AddToCart", kumpul()); } }, true);
  document.addEventListener("change", function (e) { var f = borang(), x = e.target; if (!f || !x || x.form !== f) return; if (x.name === "poskod" && !e.gd) isiPoskod(); if (x.name === "negeri" && !e.gd) buangSalah(x); kemasBorang(); }, true);
  document.addEventListener("focusout", function (e) { var f = borang(), x = e.target; if (!f || !x || x.form !== f || x.name !== "phone" || !x.value) return; var t = telBersih(x.value); if (RE_TEL.test(t) && x.value !== t) letakNilai(x, t); }, true);      /* sebelum LadiPage menangkap nombor itu */
  document.addEventListener("submit", function (e) { var f = borang(); if (f && e.target === f) cubaHantar(e); }, true);

  /* ===== klik ===== */
  function pakejButang(b) {                                                              /* pakej ikut nama dalam panel yang sama; "" jika lebih daripada satu */
    for (var x = b.parentElement, n = 0; x && n < 14; x = x.parentElement, n++) { var s = teks(x), K = [["1", /PAKEJ MELEGAKAN/], ["3", /PAKEJ PENJAGAAN MAKSIMUM/], ["5", /PAKEJ PALING JIMAT/]].filter(function (k) { return k[1].test(s); }); if (K.length) return K.length > 1 ? "" : K[0][0]; }
    return "";
  }
  document.addEventListener("click", function (e) {
    var x = e.target; if (!x || !x.closest) return;
    if (x.closest("#gv-x")) { e.preventDefault(); e.stopPropagation(); tutupVideo(); return; }
    if (x.closest("#gv-l, #gd-z")) return;
    for (var i = 0; i < poster.length; i++) {
      if (poster[i] === aktif) continue; var r = kot(poster[i].el);
      if (x.closest(".gv-p") === poster[i].btn || (e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom)) { e.preventDefault(); e.stopPropagation(); buka(poster[i]); return; }
    }
    var b = x.closest(".ladi-button, #lvr a[role=button], #lvr button[type=submit]"), t = b && teks(b); if (!b) return;
    if (b.closest("form") && b.closest("form") === borang()) { cubaHantar(e); return; }
    if (/^(BAYAR ONLINE|BELI COD)$/.test(t)) {
      var k = pakejButang(b); if (!k) return; binaBorang(); pilihRadio("pakej", k); pilihRadio("bayar", /COD/.test(t) ? "cod" : "fpx");
      var y0 = window.pageYOffset; setTimeout(function () { if (Math.abs(window.pageYOffset - y0) <= 40) luncur(seksyenTempah(), 8); }, 350);     /* tatal sendiri hanya jika butang tak membawa ke mana-mana */
    }
  }, true);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { tutupVideo(); tutupZum(); } });

  /* ===== accordion: tolak elemen yang LadiPage tertinggal ===== */
  function pantauAkor(a) {
    var sek = a.closest(".ladi-section"); if (!sek) return; function kd(e) { var r = kot(e); return { t: r.top + window.pageYOffset, b: r.bottom + window.pageYOffset, l: r.left, r: r.right }; }
    var ra = kd(a), h0 = ra.b - ra.t, cal = [];
    semua(".ladi-element", sek).forEach(function (e) { if (a.contains(e) || e.contains(a) || !e.offsetParent) return; var q = kd(e); if (q.t >= ra.b - 8 && q.l < ra.r - 2 && q.r > ra.l + 2) cal.push({ e: e, t: q.t }); });
    cal = cal.filter(function (c) { for (var j = 0; j < cal.length; j++) if (cal[j] !== c && cal[j].e.contains(c.e)) return false; return true; });
    var akhir = -1, sama = 0, n = 0;
    (function tunggu() {
      var h = kot(a).height; if (Math.abs(h - akhir) < 0.5) sama++; else sama = 0; akhir = h; n++;
      if ((sama < 5 || n < 15) && n < 120) { requestAnimationFrame(tunggu); return; }
      var dh = h - h0; if (Math.abs(dh) < 1) return;
      cal.forEach(function (c) { if (Math.abs(kd(c.e).t - c.t) > 1) return; var y = parseFloat(c.e.getAttribute("data-gty") || "0") + dh; c.e.setAttribute("data-gty", String(y)); c.e.style.translate = "0 " + y + "px"; });
    })();
  }
  function akor() {
    semua(".ladi-accordion").forEach(function (a) {
      if (a.getAttribute("data-gt")) return; a.setAttribute("data-gt", "1");
      (a.querySelector(".accordion-menu") || a).addEventListener("click", function () { try { pantauAkor(a); } catch (x) {} }, true);
    });
  }

  /* ===== popup kecil: siapa baru tempah =====
     Order SEBENAR 30 hari kebelakang daripada rekod excel pemilik (ladipage/bina-pembeli.py): nama ditutup, negeri, pakej, tarikh. "x hari lepas" dikira daripada tarikh sebenar order, dan
     order yang melebihi 30 hari tak ditunjuk lagi, jadi popup berhenti sendiri kalau data tak dikemas kini. Tak muncul pada hero, semasa borang nampak, atau semasa video/skrin lain dibuka. */
  var POPUP = true, PEMBELI = "261226:Ham,6,1;Muz,14,1;Ju,0,1;Kha,14,5;Zai,12,1;Ism,7,1;Rah,13,1|261214:Ros,12,3;Gha,14,3;Yus,12,3|261213:Taj,2,1;Zai,14,3;Sur,14,3|261211:Idr,13,5;Ch,0,3;Nas,3,3;Ha,5,3|261210:Al,12,5;Siv,10,3|261209:Fau,13,5|261207:Fau,13,5;Zak,1,1;Azl,1,3|261206:Aze,13,1;Alf,12,3|261204:Rok,8,3;At,0,3;Fai,7,3|261203:Ai,14,3|261130:Kam,5,3", NEGERI_P = "Johor,Kedah,Kelantan,Kuala Lumpur,Labuan,Melaka,Negeri Sembilan,Pahang,Perak,Perlis,Pulau Pinang,Putrajaya,Sabah,Sarawak,Selangor,Terengganu".split(",");
  function popupPembeli() {
    var L = [], k = AWALAN + "_pop", kini = new Date(), i = 0, n = 0, tukar = 0, p; if (!POPUP || document.getElementById("gd-p")) return;
    try { if (sessionStorage.getItem(k + "x")) return; i = +localStorage.getItem(k) || 0; } catch (e) {}
    kini = new Date(kini.getFullYear(), kini.getMonth(), kini.getDate());
    PEMBELI.split("|").forEach(function (h) {
      var m = /^(\d\d)(\d\d)(\d\d):(.+)$/.exec(h), t = m && Math.round((kini - new Date(2000 + +m[1], m[2] - 1, +m[3])) / 864e5); if (!m || t < 0 || t > 30) return;
      m[4].split(";").forEach(function (x) { x = x.split(","); if (PAKEJ[x[2]] && NEGERI_P[x[1]]) L.push({ n: x[0], g: NEGERI_P[x[1]], b: x[2], t: t === 0 ? "hari ini" : t === 1 ? "semalam" : t + " hari lepas" }); });
    });
    if (!L.length) return;
    p = buat("div", "x"); p.id = "gd-p"; p.setAttribute("aria-hidden", "true"); document.body.appendChild(p);
    p.addEventListener("click", function (e) { if (!e.target.closest(".t")) return; p.className = "x"; clearInterval(jam); try { sessionStorage.setItem(k + "x", "1"); } catch (x) {} });
    function boleh() {
      var f = borang(), r = f && kot(f); return !document.hidden && window.pageYOffset > window.innerHeight * 1.3 && !(r && r.top < window.innerHeight && r.bottom > 0) && !aktif && !document.getElementById("gb-s") && !document.getElementById("gd-z");
    }
    /* butang page (anak panah slider, beli, video, soalan) berada di tempat popup: popup mengalah, supaya butang itu tak tertutup dan tak tersalah tekan */
    function adaButang() {
      var w = Math.min(336, window.innerWidth - 24), y = window.innerHeight - 14, x, j, E, q; for (x = 24; x < w + 12; x += 26) for (j = 6; j < 96; j += 22) {
        E = document.elementsFromPoint ? document.elementsFromPoint(x, y - j) : []; for (q = 0; q < E.length; q++) if (!p.contains(E[q]) && E[q].closest(".ladi-button, .accordion-menu, .gv-p, .gd-kcl, a[href], button, input, textarea, select")) return true;
      } return false;
    }
    function elak() { if (!p.className && (!boleh() || adaButang())) { p.className = "x"; tukar = Date.now() + 5000; } }
    window.addEventListener("scroll", elak, { passive: true });
    /* mula 6 saat selepas melepasi hero; nampak 6 saat, rehat 14 saat; paling banyak 12 kali setiap lawatan */
    var jam = setInterval(function () {
      var s = Date.now(), ada = !p.className, o; if (!boleh()) { p.className = "x"; tukar = Math.max(tukar, s + (ada ? 14000 : 3000)); return; }
      elak(); if (ada && p.className) return; if (!tukar) tukar = s + 6000; if (s < tukar || (!ada && adaButang())) return; if (ada) { p.className = "x"; tukar = s + 14000; if (n >= 12) clearInterval(jam); return; }
      o = L[i % L.length]; i = (i + 1) % L.length; n++; try { localStorage.setItem(k, i); } catch (e) {}
      p.innerHTML = '<img src="' + ASAS + PAKEJ[o.b].g + ".webp" + '" alt=""><div><b>' + o.n + "***</b> dari " + o.g + "<br><i>" + PAKEJ[o.b].nama + "</i><br><u>tempah " + o.b + " botol, " + o.t + '</u></div><div class="t" role="button" aria-label="Tutup">' + PANGKAH + "</div>";
      p.className = ""; tukar = s + 6000;
    }, 500);
  }

  var tunda = 0;
  function skrol() { if (tunda) return; tunda = requestAnimationFrame(function () { tunda = 0; try { kemasHari(); if (aktif && !document.fullscreenElement && !document.webkitFullscreenElement) { var r = kot(aktif.kad); if (r.bottom < 0 || r.top > window.innerHeight) jeda(); } } catch (e) {} }); }
  function mula() {
    try { petaGambar(); } catch (e) {}
    [lapisan, kadPakej, logoPenuh, organ, semakan, meter, pengiraHari, tarikh, slider, cariPoster, sijil, binaBorang, akor, senget, popupPembeli].forEach(function (f) { try { f(); } catch (e) { if (UJIAN && window.console) console.log("laFB", f.name, e.message); } });
    skrol();
  }
  window.addEventListener("scroll", skrol, { passive: true }); window.addEventListener("resize", skrol);
  if (document.readyState !== "loading") mula(); else document.addEventListener("DOMContentLoaded", mula);
  window.addEventListener("load", mula);
})();
