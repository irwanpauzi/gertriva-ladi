/* ============================================================
   LIVARION FLOW BARU — PAGE TERIMA KASIH v1.0 (2026-12-27). Asal: Gertriva Flow Disember v1.2
   Tempat: LadiPage 692a991029550d0050c6939f (www.livarion.my/thankyou) -> Settings > Insert Code > Body. Fail ini dijana (python3 ladipage/bina-skrip.py); ubah tq-sumber.js, kongsi.js.
     1. Tanya n8n status sebenar tempahan (n8n pula tanya Bayarcash). Status dalam alamat page TIDAK dipercayai: sesiapa boleh menaipnya.
     2. Tunjuk SATU daripada 7 seksyen: cod, berjaya, semak, proses, belum, gagal, tiada. Seksyen dikenal ikut nama gambar ikonnya, kemudian ayatnya.
     3. Kad "Butiran Tempahan Anda"; mesej WhatsApp siap diisi (dengan link ebook); TERUSKAN BAYARAN / CUBA BAYAR SEMULA; TUKAR KE COD.
     4. Event Purchase + CompletePayment sekali sahaja bagi setiap tempahan, selepas n8n sahkan. Order ujian = tiada event.
   Tengok semua rupa: tambah ?contoh=cod di hujung alamat page (atau berjaya, semak, proses, belum, gagal, tiada).
   ============================================================ */
(function () {
  if (window.__lvrTQ) return; window.__lvrTQ = 1;
  var UJIAN = /[?&]ujian=1(&|$)/.test(location.search), CONTOH = false, F = "'Be Vietnam Pro',sans-serif";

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
  var EBOOK = [["Makan Sedap Tanpa Beban Hati", "https://cdn.jsdelivr.net/gh/irwanpauzi/gertriva-ladi@49bcf5afecddb8bb48e4cde029fe7113283daec5/livarion-arif/ebook/makan-sedap-tanpa-beban-hati.pdf"], ["Pelan 45 Hari Hati &amp; Ginjal", "https://cdn.jsdelivr.net/gh/irwanpauzi/gertriva-ladi@49bcf5afecddb8bb48e4cde029fe7113283daec5/livarion-arif/ebook/pelan-45-hari-hati-ginjal.pdf"]];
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

  /* ===== seksyen ===== */
  var KEADAAN = { cod: /^Terima kasih! Tempahan/, berjaya: /^Terima kasih! Bayaran/, semak: /sedang sahkan bayaran/, proses: /^Bank masih/, belum: /belum selesai/, gagal: /^Bayaran anda tak berjaya/, tiada: /belum jumpa tempahan/ };
  var S = {}, kini = "", d = {}, st = null, sibuk = false, giliran = 0, jamPerlahan = 0, akhirTanya = 0, LAJU = window.__gtqLaju || 1;
  function cariSeksyen() {
    petaGambar();
    Object.keys(KEADAAN).forEach(function (k) { S[k] = seksyen(gambar("tq-" + k)[0]) || seksyen(cari(KEADAAN[k])[0]); });
    S.ringkas = seksyen(cari(/^No\. tempahan, pakej/)[0]) || seksyen(cari(/^Butiran Tempahan/)[0]); S.langkah = seksyen(cari(/^Apa jadi lepas/)[0]); S.ebook = seksyen(gambar("lv-tq-ebook-1")[0]);
    cari(/^Seksyen ini keluar bila:/).forEach(function (e) { (e.closest(".ladi-element") || e).style.setProperty("visibility", "hidden", "important"); });      /* nota untuk orang yang mengubah page dalam builder */
    semua(".ladi-lazyload").forEach(function (e) { e.classList.remove("ladi-lazyload"); });      /* seksyen yang tersorok semasa page dibuka tetap memuatkan gambarnya */
    Object.keys(PETA).forEach(function (n) { gambar(n).forEach(function (g) { if (g.tagName !== "IMG") g.style.setProperty("background-size", "100% 100%", "important"); if (n === "tq-semak") g.classList.add("gtq-pusing"); }); });
  }
  function papar(e, ya) { if (e) { if (ya) e.style.removeProperty("display"); else e.style.setProperty("display", "none", "important"); } }
  function tunjuk(k) {
    var siap = k === "cod" || k === "berjaya", mula = !kini, x; kini = k;
    Object.keys(KEADAAN).forEach(function (n) { papar(S[n], n === k); }); papar(S.langkah, siap); papar(S.ebook, siap); papar(S.ringkas, !!PAKEJ[d.pakej]);
    if (k === "gagal" && (x = cari(/^Sebab:/, S.gagal)[0])) x.textContent = "Sebab: " + sebabMelayu(st && st.sebab);
    kad(); semua('a[href*="wa.me/"]').forEach(function (a) { a.href = mesejWA(d, kini); a.target = "_blank"; a.rel = "noopener"; });
    document.documentElement.classList.remove("gtq-tunggu"); if (!S[k] && window.__gtqSandar) window.__gtqSandar();
    if (!mula) window.scrollTo(0, 0);
  }
  function sebabMelayu(s) {
    s = String(s || ""); return /insufficient|not enough/i.test(s) ? "baki akaun tak mencukupi" : /limit|exceed/i.test(s) ? "melebihi had bayaran harian" : /cancel|abandon|batal/i.test(s) ? "bayaran dibatalkan" : /time[ -]?(d )?out|expire|no response|unavailable|offline|unable to connect/i.test(s) ? "bank tak menjawab tadi" :
      /\botp\b|3-?d ?s|authent|password/i.test(s) ? "pengesahan bank tak lengkap" : /\bcard\b/i.test(s) ? "kad tak diterima" : "bank tak luluskan bayaran ini";
  }

  /* ===== kad butiran tempahan ===== */
  function kad() {
    var s = S.ringkas, q, k, b, online = d.bayar !== "cod", siap = kini === "cod" || kini === "berjaya"; if (!s || !PAKEJ[d.pakej]) return; q = kira(d); k = s.querySelector(".gtq-k");
    function r(l, v, c) { return '<div class="r' + (c ? " " + c : "") + '">' + l + "<b>" + v + "</b></div>"; }
    if (!k) {
      k = buat("div", "gtq-k"); b = s.querySelector(".ladi-container") || s.querySelector(".w") || s; var t = cari(/^No\. tempahan, pakej/, s)[0], atas = 1e6;
      (function sorok(bekas, y) {      /* LadiPage mengumpulkan tajuk + petak contoh dalam satu GROUP: masuk ke dalamnya dan sorok petak sahaja */
        Array.prototype.slice.call(bekas.children).forEach(function (c) {
          if (t && c.contains(t) && /Butiran Tempahan/.test(teks(c))) return sorok(c.querySelector(".ladi-group") || c, y + c.offsetTop);
          if ((t && c.contains(t)) || !teks(c)) { if (c.offsetHeight) atas = Math.min(atas, y + c.offsetTop); c.style.setProperty("display", "none", "important"); }
        });
      })(b, 0);
      if (b.classList.contains("ladi-container")) { k.className += " gtq-ldp"; k.style.top = (atas < 1e6 ? atas : 60) + "px"; } b.appendChild(k); if (window.ResizeObserver) new ResizeObserver(susunSemula).observe(k);      /* font yang siap dimuat kemudian menukar tinggi kad */
    }
    k.innerHTML = r("No. tempahan", selamat(d.ref)) + r("Pakej", q.p.nama + ' <span style="white-space:nowrap">(' + d.pakej + " Botol)</span>") + r("Cara bayaran", online ? BAYAR[d.bayar] || "Online" : "COD, bayar bila barang sampai") +
      (online ? r("Status", { berjaya: "Sudah dibayar", semak: "Sedang disemak", proses: "Menunggu bank" }[kini] || "Belum dibayar", kini === "berjaya" ? "ya" : kini === "semak" || kini === "proses" ? "tg" : "tak") : "") +
      (d.nama && d.alamat ? r("Hantar ke", selamat(d.nama) + "<br>" + selamat(d.alamat + ", " + d.poskod + " " + d.daerah + ", " + d.negeri), "al") : "") + (q.pos ? r("Termasuk pos", "RM" + q.pos) : "") + r("Jumlah", "RM" + q.jumlah, "j") +
      (kini === "berjaya" ? '<div class="n">Dalam penyata bank, bayaran ini tertulis<br>BAYARCASH SDN. BHD.</div>' : "");
    susun(siap);
  }
  /* elemen LadiPage berkedudukan tetap: tinggi seksyen dikira semula ikut tinggi kad */
  function susun(siap) { var s = S.ringkas, k = s && s.querySelector(".gtq-k"), j = siap ? 10 : 38; if (!k) return; if (k.classList.contains("gtq-ldp")) s.style.setProperty("height", k.offsetTop + k.offsetHeight + j + "px", "important"); else s.style.paddingBottom = j + "px"; }
  function susunSemula() { susun(kini === "cod" || kini === "berjaya"); }
  window.addEventListener("resize", susunSemula); window.addEventListener("load", susunSemula); if (document.fonts && document.fonts.ready) document.fonts.ready.then(susunSemula);

  /* ===== semak status melalui n8n ===== */
  function tanya() { akhirTanya = Date.now(); return minta(N8N + "semak?ref=" + encodeURIComponent(d.ref) + "&t=" + akhirTanya, { cache: "no-store" }, 12000); }
  function guna(r) { var L = baca(), u = d.ujian; d = L && L.ref === r ? L : { ref: r }; if (u) d.ujian = true; if (!CONTOH) try { history.replaceState(history.state, "", location.pathname + "?order_number=" + r + (UJIAN ? "&ujian=1" : "")); } catch (e) {} }      /* buang status, amaun dan tandatangan daripada alamat page */
  /* jawapan n8n -> nama keadaan. "" = n8n sendiri tak dapat menjawab sekarang */
  function nilai(j) {
    if (!j || (!j.ok && j.ada !== false)) return ""; if (j.ada === false) return "tiada"; st = j; st.t = Date.now();
    if (j.status === "diganti") return RE_REF.test(j.ganti || "") ? "ganti" : "belum";
    ["pakej", "bayar", "timur"].forEach(function (k) { if (j[k] != null) d[k] = j[k]; }); if (j.ujian) { d.ujian = true; lencana("UJIAN: tempahan ini tak dihantar dan tak dikira"); }
    return { dibayar: "berjaya", cod: "cod", gagal: "gagal", menunggu: j.proses ? "proses" : "belum" }[j.status] || "belum";
  }
  var JEDA = [1200, 2000, 2500, 3000, 4000, 5000, 6000, 8000];
  function mulaSemak() {
    var g = ++giliran, n = 0, takJumpa = 0, lompat = 0; clearTimeout(jamPerlahan); tunjuk("semak");
    (function satu() {
      tanya().then(nilai, function () { return ""; }).then(function (k) {
        if (g !== giliran) return;
        if (k === "ganti") { if (++lompat < 6) { guna(st.ganti); satu(); return; } k = "belum"; }
        if (k === "berjaya" || k === "cod" || k === "gagal" || (k === "tiada" && ++takJumpa > 1) || (k === "belum" && (n > 1 || st.status !== "menunggu")) || n >= JEDA.length) { habis(k || "proses"); return; }
        kad(); setTimeout(function () { if (g === giliran) satu(); }, JEDA[n++] * LAJU);
      });
    })();
  }
  function habis(k) {
    if (k !== kini) tunjuk(k); else { kad(); }
    if (k === "berjaya" || k === "cod") { var L = baca(); if (k === "berjaya" && L && L.ref === d.ref && !L.dibayar) { L.dibayar = true; simpan(L); } ev("Purchase", d, d.ref); ev("CompletePayment", d, d.ref); return; }
    if (k !== "tiada") perlahan(0);
  }
  /* bayaran boleh lulus lewat, atau dibuat dalam tab lain: terus tengok setiap 15 saat selama 10 minit */
  function perlahan(n) { clearTimeout(jamPerlahan); if (n < 40) jamPerlahan = setTimeout(function () { if (document.visibilityState === "hidden" || sibuk) perlahan(n); else sekali(n); }, 15000 * LAJU); }
  function sekali(n) {
    var g = giliran; tanya().then(nilai, function () { return ""; }).then(function (k) {
      if (g !== giliran || sibuk) return; if (k === "ganti") { guna(st.ganti); mulaSemak(); return; } if (k && k !== "tiada" && k !== kini) habis(k); else perlahan(n + 1);
    });
  }
  function lihatSemula() { if (!sibuk && !CONTOH && /^(proses|belum|gagal)$/.test(kini) && Date.now() - akhirTanya > 3000 * LAJU) sekali(0); }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") lihatSemula(); });
  window.addEventListener("pageshow", function (e) { if (!e.persisted) return; sibuk = false; lapis(""); akhirTanya = 0; lihatSemula(); });      /* tekan Back dari page bayaran */

  /* ===== butang ===== */
  function ikutAyat(t) { return /WHATSAPP/i.test(t) ? "wa" : /^(TERUSKAN BAYARAN|CUBA BAYAR)/i.test(t) ? "bayar" : /^TUKAR KE COD/i.test(t) ? "cod" : /^SEMAK SEMULA/i.test(t) ? "semak" : /^(Pilih cara|ISI BORANG)/i.test(t) ? "borang" : ""; }
  document.addEventListener("click", function (e) {
    var t = e.target, a = t && t.closest && (t.closest("a[href]") || t.closest(".ladi-button")), h, m, x; if (!a || a.closest("#gtq-l")) return;
    h = a.getAttribute("href") || ""; m = /[?&]aksi=(\w+)/.exec(h); x = m ? m[1] : /wa\.me\//.test(h) ? "wa" : ikutAyat(teks(a)); if (!x) return; halang(e);
    if (CONTOH) pesan("Ini contoh paparan sahaja."); else if (x === "wa") bukaWA(mesejWA(d, kini)); else if (sibuk) return; else if (x === "semak") mulaSemak();
    else if (x === "borang") pergi(JUALAN + "?borang=1" + (d.ref && kini !== "tiada" ? "&asal=" + d.ref : "") + (UJIAN ? "&ujian=1" : "")); else if (x === "cod") tukarCOD(); else if (x === "bayar") bayarLagi();
  }, true);
  function bukaWA(u) { var w = null; if (window.__gdPergi) { window.__gdPergi(u); return; } try { w = window.open(u, "_blank"); } catch (e) {} if (!w) location.href = u; }
  function sedia(t) { giliran++; clearTimeout(jamPerlahan); sibuk = true; lapis(t, "Sekejap ya. Jangan tutup page ini."); }
  function pulih(t) { sibuk = false; lapis(""); pesan(t); perlahan(0); }
  /* order baru menggantikan order ini. n8n menyalin butiran pelanggan daripada order lama, jadi ia menjadi walaupun page dibuka dalam pelayar lain */
  function orderBaru(bayar) {
    var b = { ref: buatRef(), asal: d.ref, bayar: bayar, salin: true, tq: TQ, url: JUALAN }; if (UJIAN || d.ujian) b.ujian = true;
    return hantarN8N(b).then(function (j) {
      if (!j || !j.ok || (bayar !== "cod" && !j.url && !j.sudah)) throw new Error((j && j.sebab) || "jawapan kosong"); if (j.sudah) return j;
      var n = {}; Object.keys(d).forEach(function (k) { n[k] = d[k]; }); n.ref = j.ref || b.ref; n.asal = d.ref; n.bayar = bayar; n.masa = Date.now(); n.siap = true; n.url = j.url || ""; n.dibayar = false; if (j.ujian) n.ujian = true; simpan(n); return j;
    });
  }
  function selesai(j) { sibuk = false; lapis(""); guna(j.ref); mulaSemak(); }
  function tukarCOD() {
    sedia("Menukar ke COD.."); orderBaru("cod").then(function (j) { if (j.sudah) return selesai(j); sibuk = false; lapis(""); guna(j.ref); if (PAKEJ[d.pakej]) habis("cod"); else mulaSemak(); })
      .then(null, function () { pulih("Tak dapat tukar ke COD sekarang. Cuba sekali lagi, atau tekan WhatsApp."); });
  }
  /* status ditanya sekali lagi dahulu supaya pelanggan tak bayar dua kali */
  function bayarLagi() {
    sedia("Membuka halaman bayaran.."); tanya().then(nilai, function () { return ""; }).then(function (k) {
      if (k === "berjaya" || k === "cod" || k === "proses") { sibuk = false; lapis(""); habis(k); return; } if (k === "ganti") { sibuk = false; lapis(""); guna(st.ganti); mulaSemak(); return; }
      if (st && st.url && (k || Date.now() - st.t < 24e4)) { keBayaran(st.url); return; }
      return orderBaru(d.bayar).then(function (j) { if (j.sudah) selesai(j); else { guna(j.ref); keBayaran(j.url); } });
    }).then(null, function () { pulih("Halaman bayaran tak dapat dibuka sekarang. Cuba sekali lagi, atau tukar ke COD."); });
  }
  function keBayaran(u) { pergi(u); setTimeout(function () { var a = document.querySelector("#gtq-l a"); if (a) { a.href = u; a.style.display = ""; } }, 6000); }

  /* ===== lapisan "sekejap ya" + lencana ujian ===== */
  function lapis(t, p) {
    var e = document.getElementById("gtq-l"); if (!t) { if (e) e.parentNode.removeChild(e); return; } if (!e) { e = buat("div"); e.id = "gtq-l"; e.setAttribute("role", "alert"); document.body.appendChild(e); }
    e.innerHTML = '<div class="o"></div><h2>' + t + "</h2><p>" + p + '</p><a style="display:none">Page bayaran tak terbuka? Tekan sini</a>';
  }
  function lencana(t) { if (document.getElementById("gtq-u")) return; var e = buat("div", "", t); e.id = "gtq-u"; document.body.appendChild(e); }
  function gaya() {
    var g = buat("style"); g.textContent = "html,body{background:#eaf3ed!important}.gtq-pusing{animation:gtqpusing 1.1s linear infinite}@keyframes gtqpusing{to{transform:rotate(360deg)}}" +
      ".gtq-k{position:relative;box-sizing:border-box;width:100%;max-width:640px;margin:12px auto 0;padding:8px 18px 10px;border-radius:14px;background:#fff;border:1px solid #cbdcd1;box-shadow:0 10px 26px rgba(20,60,35,.1);font-family:" + F + "}.gtq-k.gtq-ldp{position:absolute;z-index:5;left:50%;width:calc(100% - 36px);margin:0;transform:translateX(-50%)}.gtq-k *{box-sizing:border-box}" +
      ".gtq-k .r{display:flex;justify-content:space-between;gap:14px;padding:10px 0;font:500 14.5px/1.45 " + F + ";color:#56675c;text-align:left}.gtq-k .r+.r{border-top:1px dashed #d5e2d9}.gtq-k b{flex:1;min-width:0;font-weight:700;color:#16231b;text-align:right;overflow-wrap:anywhere}.gtq-k .al b{font-weight:500}.gtq-k .ya b{color:#187a3d}.gtq-k .tak b{color:#d11f1f}.gtq-k .tg b{color:#a06a00}.gtq-k .j{align-items:center}.gtq-k .j b{font:800 25px/1.2 " + F + ";color:#187a3d}.gtq-k .n{padding:10px 0 6px;border-top:1px dashed #d5e2d9;font:500 12.5px/1.5 " + F + ";color:#56675c;text-align:center}" +
      "#gtq-l{position:fixed;z-index:90000080;left:0;top:0;right:0;bottom:0;padding:24vh 24px 0;background:#e9f2ec;color:#16231b;text-align:center;font-family:" + F + "}#gtq-l .o{width:64px;height:64px;margin:0 auto;border-radius:50%;border:7px solid #d3e6da;border-top-color:#1f8a47;animation:gtqpusing .9s linear infinite}#gtq-l h2{margin:22px 0 0;font:800 25px/1.3 " + F + ";color:#1b4a2a}#gtq-l p{margin:8px 0 0;font:500 16px/1.6 " + F + "}#gtq-l a{display:inline-block;margin-top:26px;font:700 15px/1.4 " + F + ";color:#1b4a2a}" +
      "#gtq-u{position:fixed;z-index:9000;left:50%;bottom:10px;transform:translateX(-50%);width:max-content;max-width:calc(100% - 24px);padding:7px 14px;border-radius:99px;background:#16231b;color:#ffd45c;font:700 12.5px/1.4 " + F + ";text-align:center;pointer-events:none;opacity:.94}@media (prefers-reduced-motion:reduce){.gtq-pusing,#gtq-l .o{animation-duration:3s}}";
    document.head.appendChild(g);
  }

  /* ===== mula ===== */
  function mula() {
    gaya(); cariSeksyen(); var L = baca(), c = /[?&]contoh=(\w+)/.exec(location.search), m = /[?&]order_number=([^&]*)/i.exec(location.search), r = m ? m[1].toUpperCase() : "";
    if (c && KEADAAN[c[1]]) {
      CONTOH = UJIAN = true; st = { sebab: "Insufficient Funds" }; d = { ref: "LA-CONTOH0001", pakej: "3", bayar: c[1] === "cod" ? "cod" : "fpx", nama: "Nama Pelanggan", tel: "0123456789", alamat: "No. 12, Jalan Contoh 3, Taman Contoh", poskod: "43000", daerah: "Kajang", negeri: "Selangor" };
      if (c[1] === "tiada") d = {}; lencana("CONTOH PAPARAN: " + c[1]); tunjuk(c[1]); return;
    }
    if (!RE_REF.test(r)) r = L ? L.ref : ""; if (!r) { tunjuk("tiada"); return; }
    guna(r); if (UJIAN) d.ujian = true; if (d.ujian) lencana("UJIAN: tempahan ini tak dihantar dan tak dikira");
    if (d.siap && d.bayar === "cod") habis("cod"); else mulaSemak();      /* COD: n8n dah terima sebelum pelanggan sampai ke sini */
  }
  mula();
})();
