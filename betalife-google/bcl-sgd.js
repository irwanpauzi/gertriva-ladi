/* Borang BCL untuk www.totalmensgd.com (page 69b5250622c5c30011889dfb).
   Page diimport dari HTML, jadi elemen HTML_CODE asal (iframe) tak dapat dibawa.
   Skrip ini cari seksyen yang ada teks "Borang tempahan sedang dimuatkan",
   letak iframe #bcl-full di situ, dan jalankan logik asal snippet SECTION143:
   - tinggi iframe ikut mesej 'bcl-page-height' dari BCL
   - butang pakej -> postMessage {type:'bcl-pakej'} + scroll ke borang
   Skrip tracking (Insert Code) cari iframe ikut id bcl-full, jadi id kekal. */
(function () {
  var SRC = "https://totalmenmsdnbhd.bcl.my/form/betalife-google";
  var PENANDA = "Borang tempahan sedang dimuatkan";
  var f = null, sec = null;

  function cariTempat() {
    var semua = document.querySelectorAll(".ladi-section .ladi-element");
    for (var i = 0; i < semua.length; i++) {
      var el = semua[i];
      if (el.querySelector(".ladi-element")) continue;          /* elemen paling dalam sahaja */
      if ((el.textContent || "").indexOf(PENANDA) >= 0) return el;
    }
    return null;
  }

  function fit(h) {
    if (!f) return;
    h = Math.ceil(h);
    f.style.height = h + "px";
    sec.style.setProperty("height", (h + 20) + "px", "important");
    var c = sec.querySelector(".ladi-container");
    if (c) c.style.setProperty("height", (h + 20) + "px", "important");
  }

  function pasang() {
    if (document.getElementById("bcl-full")) return true;
    var teks = cariTempat();
    if (!teks) return false;
    sec = teks.closest(".ladi-section");
    var bekas = sec.querySelector(".ladi-container") || sec;
    /* sembunyi semua elemen asal seksyen (kotak + teks penanda) */
    var anak = bekas.children;
    for (var i = 0; i < anak.length; i++) anak[i].style.setProperty("display", "none", "important");
    var w = document.createElement("div");
    w.style.cssText = "position:absolute;left:0;top:10px;width:100%;z-index:5";
    f = document.createElement("iframe");
    f.id = "bcl-full";
    f.src = SRC;
    f.title = "Borang Tempahan";
    f.setAttribute("loading", "eager");
    f.style.cssText = "width:100%;height:2200px;border:0;display:block;background:#f0f2f5";
    w.appendChild(f);
    bekas.appendChild(w);
    fit(2200);
    return true;
  }

  window.addEventListener("message", function (e) {
    var d = e && e.data;
    if (d && d.type === "bcl-page-height" && d.height > 100) fit(d.height);
  });

  function pakejIkutTeks(el) {
    var t = ((el && el.textContent) || "").toLowerCase();
    if (t.indexOf("paling jimat") >= 0) return "jimat";
    if (t.indexOf("rawatan") >= 0 || t.indexOf("lengkap") >= 0) return "rawatan";
    if (t.indexOf("melegakan") >= 0) return "melegakan";
    if (t.indexOf("percubaan") >= 0) return "percubaan";
    return "";
  }
  /* butang yang LadiPage set action "scroll ke seksyen" borang (baca config LadiPage) */
  var AUTO = null;
  function senaraiAuto() {
    if (AUTO) return AUTO;
    AUTO = {};
    if (!sec) return AUTO;
    var sc = document.getElementsByTagName("script");
    for (var i = 0; i < sc.length; i++) {
      var t = (sc[i].textContent || "").trim();
      if (t.charAt(0) !== "{") continue;
      var d; try { d = JSON.parse(t); } catch (x) { continue; }
      for (var k in d) {
        var cs = d[k] && d[k].cs; if (!cs) continue;
        for (var j = 0; j < cs.length; j++) if (cs[j].a === "section" && cs[j].dw === sec.id) { AUTO[k] = 1; break; }
      }
    }
    return AUTO;
  }
  document.addEventListener("click", function (e) {
    if (!f) return;
    var b = e.target;
    while (b && b !== document && !/^BUTTON\d+$/.test(b.id || "")) b = b.parentNode;
    if (!b || b === document || !senaraiAuto()[b.id]) return;
    var pk = pakejIkutTeks(b);
    if (pk) { try { f.contentWindow.postMessage({ type: "bcl-pakej", pakej: pk }, "*"); } catch (x) {} }
    sec.scrollIntoView({ behavior: "smooth", block: "start" });
  }, true);

  var cuba = 0;
  (function ulang() {
    if (pasang() || ++cuba > 40) return;
    setTimeout(ulang, 250);
  })();
})();
