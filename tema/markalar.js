/* Seçkin Optik — Markalar sistemi | github.com/cagataygulumser/seckin-optik
   Menüde "Markalar": masaüstünde açılır panel, mobilde açılır liste
   /p/markalar.html: tüm markalar sayfası · /search/label/<Marka>: marka bandı · ana sayfa marka kartları
   tema/seckin.js'ten sonra yüklenir; window.SO üzerinden çalışır. */
(function () {
  "use strict";
  var SO = window.SO; if (!SO) return;
  var esc = SO.esc, tl = SO.tl, norm = SO.norm, katlari = SO.katlari, kucult = SO.kucult || function (s) { return s; };
  var B = document.body;
  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
  function olay(ad, veri) { try { if (window.gtag) window.gtag("event", ad, veri || {}); } catch (e) {} }
  var EN = false; try { EN = JSON.parse(localStorage.getItem("so_dil") || '"tr"') === "en"; } catch (e) {}
  function t(tr, en) { return EN ? en : tr; }
  var SAYFA = "/p/markalar.html";

  /* ---- Marka künyeleri (yeni marka eklenince buraya bir satır yeterli; eksikse genel metin kullanılır) ---- */
  var KUNYE = {
    "Ray-Ban": { ulke: ["ABD", "USA"], yil: 1937, renk: "#F7ECEA", vurgu: "#B42318", vitrin: ["RB3025", "RB2140", "RB3016", "RB4165"],
      kisa: ["İkon çerçevelerin markası", "The home of iconic frames"],
      metin: ["Aviator, Wayfarer ve Clubmaster gibi güneş gözlüğü tarihinin en tanınan modellerini üreten Amerikan markası. Zamansız formlar, dayanıklı camlar.",
              "The American brand behind some of the most recognised sunglasses ever made: Aviator, Wayfarer and Clubmaster. Timeless shapes, durable lenses."] },
    "Vogue": { ulke: ["İtalya", "Italy"], yil: 1973, renk: "#F6EDF2", vurgu: "#9E2A5B", vitrin: ["VO5623S", "VO5496SI", "VO5678SB", "VO5613SB"],
      kisa: ["Trendleri takip edenler için", "For the trend-led"],
      metin: ["Cat eye, oversize ve geometrik formlarla moda dünyasının nabzını gözlüğe taşıyan İtalyan markası. Renkli asetatlar, degrade camlar.",
              "The Italian brand that brings the pulse of fashion to eyewear with cat-eye, oversized and geometric shapes. Colourful acetates, gradient lenses."] },
    "Lacoste": { ulke: ["Fransa", "France"], yil: 1933, renk: "#ECF4EE", vurgu: "#0B6B3A", vitrin: ["L6063S", "L6036S", "L6071S", "L268S"],
      kisa: ["Timsahın sportif zarafeti", "The crocodile's sporty elegance"],
      metin: ["Tenisçi René Lacoste'un kurduğu Fransız markası. Piké doku detayları, sportif hatlar ve hafif asetat çerçevelerle her gün takılacak modeller.",
              "The French brand founded by tennis champion René Lacoste. Piqué-textured details, sporty lines and light acetate frames made for everyday wear."] },
    "Calvin Klein": { ulke: ["ABD", "USA"], yil: 1968, renk: "#EFF1F4", vurgu: "#111827", vitrin: ["CK24535S", "CK25500S", "CKJ25617S", "CKJ26201S"],
      kisa: ["New York minimalizmi", "New York minimalism"],
      metin: ["Sade çizgileri ve modern formlarıyla bilinen New York markası. Klasik Calvin Klein ile daha genç ve cesur Calvin Klein Jeans koleksiyonları bir arada.",
              "The New York label known for clean lines and modern shapes, bringing together the classic Calvin Klein line and the younger, bolder Calvin Klein Jeans."] },
    "Versace": { ulke: ["İtalya", "Italy"], yil: 1978, renk: "#F6F1E7", vurgu: "#8A6D1F", vitrin: ["VE4480U", "VE2264", "VE4465", "VE2275"],
      kisa: ["Medusa'nın cesur ışıltısı", "The bold glow of the Medusa"],
      metin: ["Gianni Versace'nin Milano'da kurduğu ev. Altın Medusa detayları, iddialı formlar ve parlak asetat çerçevelerle göz önünde olmak isteyenler için.",
              "The house Gianni Versace founded in Milan. Gold Medusa details, bold shapes and glossy acetate frames for those who like to stand out."] },
    "Miu Miu": { ulke: ["İtalya", "Italy"], yil: 1993, renk: "#F7EEF0", vurgu: "#9E3A55", vitrin: ["MU01YS", "MU09WS", "MU54ZS", "MU08ZS"],
      kisa: ["Oyunbaz ve asi zarafet", "Playful, rebellious elegance"],
      metin: ["Miuccia Prada'nın genç ve oyunbaz markası. Saplardaki metal logo, cat-eye ve dikdörtgen formlarla moda dünyasının en çok konuşulan gözlükleri.",
              "Miuccia Prada's young, playful label. Metal logo temples and cat-eye and rectangular shapes make them some of fashion's most talked-about frames."] },
    "Dolce&Gabbana": { ulke: ["İtalya", "Italy"], yil: 1985, renk: "#F3F0EC", vurgu: "#1F1A17", vitrin: ["DG4438"],
      kisa: ["Akdeniz'in lüks ruhu", "The luxury spirit of the Mediterranean"],
      metin: ["Domenico Dolce ve Stefano Gabbana'nın Sicilya ilhamlı İtalyan evi. Altın DG logolu, güçlü hatlı asetat çerçeveler.",
              "Domenico Dolce and Stefano Gabbana's Sicily-inspired Italian house. Strong acetate frames with the gold DG logo."] },
    "Tom Ford": { ulke: ["ABD", "USA"], yil: 2005, renk: "#F2EEEA", vurgu: "#3A2A1F", vitrin: ["FT0850", "FT0937"],
      kisa: ["T imzalı sofistike çizgi", "Sophistication signed with a T"],
      metin: ["Tom Ford'un kendi adını taşıyan lüks markası. Metal T menteşeleri ve zamansız kadın formlarıyla dikkat çeker.",
              "Tom Ford's own luxury label, known for its metal T hinges and timeless feminine shapes."] },
    "Emporio Armani": { ulke: ["İtalya", "Italy"], yil: 1981, renk: "#EEF1F3", vurgu: "#1C2A36", vitrin: ["EA4150", "EA4029", "EA4251"],
      kisa: ["Modern İtalyan sadeliği", "Modern Italian simplicity"],
      metin: ["Giorgio Armani'nin şehirli ve modern çizgisi. Kartal logolu saplar, sade hatlar ve her gün takılabilecek formlar.",
              "Giorgio Armani's urban, modern line: eagle-logo temples, clean lines and shapes made for every day."] },
    "Armani Exchange": { ulke: ["ABD", "USA"], yil: 1991, renk: "#EDF0F2", vurgu: "#111111", vitrin: ["AX2012S", "AX4145S"],
      kisa: ["Şehrin sportif tarafı", "The sporty side of the city"],
      metin: ["Armani'nin genç ve şehirli markası A|X. Pilot ve dikdörtgen formlar, hafif çerçeveler ve uygun fiyatlar.",
              "Armani's young, urban A|X label: aviator and rectangular shapes, light frames and approachable prices."] },
    "Slazenger": { ulke: ["İngiltere", "UK"], yil: 1881, renk: "#EEF3EF", vurgu: "#16452F", vitrin: ["6972", "6922", "6857", "6805"],
      kisa: ["Panter logolu İngiliz klasiği", "The panther-logo British classic"],
      metin: ["1881'de Londra'da kurulan köklü spor markası. Çoğu polarize camlı, metal ve asetat çerçevelerle uygun fiyatlı güneş gözlükleri.",
              "The heritage sports brand founded in London in 1881. Affordable sunglasses in metal and acetate, most with polarised lenses."] },
    "Prada": { ulke: ["İtalya", "Italy"], yil: 1913, renk: "#F1F1EF", vurgu: "#1D2939", vitrin: ["PR16WS", "PR17WS", "PRA09S", "PS54ZS"],
      kisa: ["Milano lüksü", "Milanese luxury"],
      metin: ["Milano'nun köklü moda evinin keskin hatlı, imza detaylı gözlük koleksiyonu.",
              "Sharp lines and signature details from the historic Milanese fashion house."] },
    "Gigi Studios": { ulke: ["İspanya", "Spain"], yil: 1962, renk: "#F5EFE7", vurgu: "#9A4A1F", vitrin: [],
      kisa: ["Barselona tasarımı", "Designed in Barcelona"],
      metin: ["Barselona'da bir aile atölyesinden doğan, el işçiliği ve cesur formlarıyla öne çıkan tasarım markası.",
              "A design-led brand born from a family workshop in Barcelona, known for craftsmanship and bold shapes."] },
    "Atos Lombardini": { ulke: ["İtalya", "Italy"], yil: 0, renk: "#EEF2EC", vurgu: "#3F5F3A", vitrin: [],
      kisa: ["İtalyan moda evi", "Italian fashion house"],
      metin: ["Bologna merkezli İtalyan moda evinin şık ve rahat aksesuar çizgisi.",
              "The accessories line of the Bologna-based Italian fashion house."] }
  };
  var SEKIL = { pilot: ["Pilot", "Aviator"], "cat-eye": ["Cat eye", "Cat eye"], kare: ["Kare", "Square"], koseli: ["Köşeli", "Rectangle"], yuvarlak: ["Yuvarlak", "Round"], oval: ["Oval", "Oval"], clubmaster: ["Clubmaster", "Clubmaster"] };
  var OK = "<svg aria-hidden='true' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2' viewBox='0 0 24 24'><path d='M5 12h14M13 6l6 6-6 6'/></svg>";
  var ASAGI = "<svg aria-hidden='true' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='2.2' viewBox='0 0 24 24'><path d='M6 9l6 6 6-6'/></svg>";
  var KALKAN = "<svg aria-hidden='true' fill='none' stroke='currentColor' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.9' viewBox='0 0 24 24'><path d='M12 3l8 3v6c0 4.5-3.4 8.200-8 9-4.600-.8-8-4.500-8-9V6z'/><path d='M8.500 12l2.500 2.500 4.500-5'/></svg>";

  function k(m) { return KUNYE[m] || { ulke: ["", ""], yil: 0, renk: "#F4F6FA", vurgu: "#004EA9", vitrin: [], kisa: ["Orijinal koleksiyon", "Authentic collection"], metin: ["Koleksiyonumuzdaki " + m + " modellerinin tamamı orijinal ve faturalıdır.", "Every " + m + " model in our collection is authentic and comes with an invoice."] }; }
  function etiket(m) { return "/search/label/" + encodeURIComponent(m); }
  function sayiMetni(n) { return EN ? n + (n === 1 ? " model" : " models") : n + " model"; }
  function koken(kn) { var u = kn.ulke[EN ? 1 : 0]; if (!u) return ""; return kn.yil ? (EN ? u + " · Est. " + kn.yil : u + " · Kuruluş " + kn.yil) : u; }
  function polar(u) { return /var|evet|polar/i.test(u.polarize || ""); }
  function gorsel(u, n) { return u && u.resimler && u.resimler[0] ? kucult(u.resimler[0], n || 600) : ""; }

  /* ---- Veri: markaya göre özet ---- */
  function ozetle(hepsi) {
    var urunler = hepsi.filter(function (v) { return v.urun && v.marka; });
    var M = {};
    urunler.forEach(function (u) {
      var m = M[u.marka] = M[u.marka] || { ad: u.marka, urunler: [], kadin: 0, erkek: 0, cocuk: 0, pol: 0, indirim: 0, yeni: 0, sekil: {}, enAz: Infinity, enCok: 0 };
      m.urunler.push(u);
      var kt = katlari(u);
      if (kt.indexOf("kadin") > -1) m.kadin++;
      if (kt.indexOf("erkek") > -1) m.erkek++;
      if (kt.indexOf("cocuk") > -1) m.cocuk++;
      if (kt.indexOf("indirim") > -1) m.indirim++;
      if (polar(u)) m.pol++;
      if (u.yeni) m.yeni++;
      if (SEKIL[u.sekil]) m.sekil[u.sekil] = (m.sekil[u.sekil] || 0) + 1;
      if (isFinite(u.fiyat)) { m.enAz = Math.min(m.enAz, u.fiyat); m.enCok = Math.max(m.enCok, u.fiyat); }
    });
    var liste = Object.keys(M).map(function (a) {
      var m = M[a], kn = k(a);
      m.kunye = kn; m.say = m.urunler.length;
      var stokta = m.urunler.filter(function (u) { return u.stok !== "yok" && u.resimler.length; });
      var havuz = stokta.length ? stokta : m.urunler;
      m.vitrin = null;
      for (var i = 0; i < kn.vitrin.length && !m.vitrin; i++) m.vitrin = havuz.filter(function (u) { return u.kod === kn.vitrin[i]; })[0] || null;
      if (!m.vitrin) m.vitrin = havuz[0];
      /* farklı şekillerden seçki: vitrin + her şekilden en yeni */
      var tarihli = havuz.slice().sort(function (a, b) { return new Date(b.tarih) - new Date(a.tarih); });
      var secki = [m.vitrin], goruldu = {}; goruldu[m.vitrin.sekil + "|" + m.vitrin.kod] = 1;
      tarihli.forEach(function (u) { var key = u.sekil + "|" + u.kod; if (secki.length < 5 && !goruldu[key] && !goruldu[u.sekil]) { secki.push(u); goruldu[key] = 1; goruldu[u.sekil] = 1; } });
      tarihli.forEach(function (u) { if (secki.length < 5 && secki.indexOf(u) < 0 && !goruldu[u.sekil + "|" + u.kod]) { secki.push(u); goruldu[u.sekil + "|" + u.kod] = 1; } });
      m.secki = secki;
      m.yeniler = tarihli.slice(0, 4);
      m.sekiller = Object.keys(m.sekil).sort(function (x, y) { return m.sekil[y] - m.sekil[x]; });
      return m;
    }).sort(function (a, b) { return b.say - a.say || a.ad.localeCompare(b.ad, "tr"); });
    return { liste: liste, toplam: urunler.length };
  }

  /* ---- Ortak parçalar ---- */
  function cipler(m, sinir) {
    var c = [];
    if (m.kadin) c.push("<a class='mk-cip' href='" + etiket(m.ad) + "?kategori=kadin'>" + t("Kadın", "Women") + " <i>" + m.kadin + "</i></a>");
    if (m.erkek) c.push("<a class='mk-cip' href='" + etiket(m.ad) + "?kategori=erkek'>" + t("Erkek", "Men") + " <i>" + m.erkek + "</i></a>");
    if (m.cocuk) c.push("<a class='mk-cip' href='" + etiket(m.ad) + "?kategori=cocuk'>" + t("Çocuk", "Kids") + " <i>" + m.cocuk + "</i></a>");
    m.sekiller.slice(0, sinir || 3).forEach(function (s) { c.push("<a class='mk-cip' href='" + etiket(m.ad) + "?sekil=" + s + "'>" + SEKIL[s][EN ? 1 : 0] + " <i>" + m.sekil[s] + "</i></a>"); });
    if (m.pol) c.push("<a class='mk-cip' href='" + etiket(m.ad) + "?polarize=1'>" + t("Polarize", "Polarised") + " <i>" + m.pol + "</i></a>");
    return c.join("");
  }
  function rakamlar(m) {
    return "<dl class='mk-rakam'>" +
      "<div><dt>" + t("Model", "Models") + "</dt><dd>" + m.say + "</dd></div>" +
      (isFinite(m.enAz) ? "<div><dt>" + t("Başlangıç", "From") + "</dt><dd>" + tl(m.enAz) + "</dd></div>" : "") +
      (m.pol ? "<div><dt>" + t("Polarize", "Polarised") + "</dt><dd>" + m.pol + "</dd></div>" : (m.sekiller.length > 1 ? "<div><dt>" + t("Çerçeve şekli", "Frame shapes") + "</dt><dd>" + m.sekiller.length + "</dd></div>" : "")) +
      "</dl>";
  }
  function miniKart(u) {
    return "<a class='mk-mini' href='" + esc(u.url) + "'><span class='mk-mini-g'><img alt='" + esc(u.baslik) + "' loading='lazy' src='" + esc(gorsel(u, 400)) + "'/></span><b>" + esc(u.kod || u.model) + "</b><small>" + tl(u.fiyat) + "</small></a>";
  }
  function stil(m) { return "--mk-zemin:" + m.kunye.renk + ";--mk-vurgu:" + m.kunye.vurgu; }

  /* ================= 1) MENÜ: masaüstü paneli + mobil liste ================= */
  function menuKur(O) {
    var menu = $("#menu"), ust = $("header.ust"); if (!menu || !ust) return;
    var tet = $("a[data-markalar]", menu);
    if (!tet) { /* temada yoksa ekle (Mağaza'dan önce) */
      tet = el("<a data-markalar='1' href='" + SAYFA + "'>" + t("Markalar", "Brands") + "</a>");
      var mg = $("a[href='/#magaza']", menu); menu.insertBefore(tet, mg || null);
    }
    if (tet.getAttribute("data-mk-kuruldu")) return; tet.setAttribute("data-mk-kuruldu", "1");
    tet.classList.add("mk-tet");
    tet.setAttribute("aria-haspopup", "true"); tet.setAttribute("aria-expanded", "false"); tet.setAttribute("aria-controls", "mk-panel");
    tet.insertAdjacentHTML("beforeend", "<span class='mk-ok'>" + ASAGI + "</span>");
    if (location.pathname === SAYFA || B.classList.contains("mk-marka")) tet.classList.add("aktif");

    /* --- masaüstü paneli --- */
    var satir = O.liste.map(function (m, i) {
      return "<a class='mk-p-satir" + (i ? "" : " aktif") + "' data-m='" + esc(m.ad) + "' href='" + etiket(m.ad) + "' style='" + stil(m) + "'>" +
        "<span class='mk-p-nokta'></span><span class='mk-p-ad'>" + esc(m.ad) + "<small>" + esc(m.kunye.kisa[EN ? 1 : 0]) + "</small></span><span class='mk-p-say'>" + m.say + "</span></a>";
    }).join("");
    var panel = el("<div aria-label='" + t("Markalar", "Brands") + "' class='mk-panel' id='mk-panel' role='region'><div class='kap mk-p-ic'>" +
      "<div class='mk-p-sol'><p class='eyebrow'>" + t("Markalar", "Brands") + "</p><nav class='mk-p-liste'>" + satir + "</nav>" +
      "<a class='mk-p-tumu' href='" + SAYFA + "'>" + t("Tüm markaları keşfet", "Explore all brands") + OK + "</a>" +
      "<p class='mk-p-guven'>" + KALKAN + "<span>" + t("Hepsi %100 orijinal ve faturalı", "All 100% authentic, with invoice") + "</span></p></div>" +
      "<div class='mk-p-vitrin' id='mk-p-vitrin' aria-live='polite'></div></div></div>");
    ust.appendChild(panel);
    var vitrin = $("#mk-p-vitrin", panel), bekleA = 0, bekleK = 0;
    function vitrinYaz(ad) {
      var m = O.liste.filter(function (x) { return x.ad === ad; })[0]; if (!m) return;
      $$(".mk-p-satir", panel).forEach(function (s) { s.classList.toggle("aktif", s.getAttribute("data-m") === ad); });
      vitrin.setAttribute("style", stil(m));
      vitrin.innerHTML =
        "<a class='mk-p-gorsel' href='" + etiket(m.ad) + "' tabindex='-1'><img alt='" + esc(m.vitrin.baslik) + "' src='" + esc(gorsel(m.vitrin, 900)) + "'/></a>" +
        "<div class='mk-p-metin'><p class='mk-koken'>" + esc(koken(m.kunye)) + "</p><h3>" + esc(m.ad) + "</h3><p class='mk-acik'>" + esc(m.kunye.metin[EN ? 1 : 0]) + "</p>" +
        rakamlar(m) + "<div class='mk-cipler'>" + cipler(m, 2) + "</div>" +
        "<a class='btn btn-koyu btn-sm' href='" + etiket(m.ad) + "'>" + (EN ? "All " + esc(m.ad) + " models" : "Tüm " + esc(m.ad) + " modelleri") + OK + "</a></div>" +
        (m.yeniler.length > 1 ? "<div class='mk-p-yeni'><p>" + t("Son eklenenler", "Just added") + "</p><div>" + m.yeniler.map(miniKart).join("") + "</div></div>" : "");
    }
    vitrinYaz(O.liste[0].ad);
    function ac() { clearTimeout(bekleK); if (panel.classList.contains("acik")) return; panel.classList.add("acik"); tet.setAttribute("aria-expanded", "true"); B.classList.add("mk-panel-acik"); olay("markalar_panel"); }
    function kapat() { clearTimeout(bekleA); panel.classList.remove("acik"); tet.setAttribute("aria-expanded", "false"); B.classList.remove("mk-panel-acik"); }
    var masaustu = window.matchMedia("(min-width: 861px)");
    tet.addEventListener("mouseenter", function () { if (!masaustu.matches) return; clearTimeout(bekleK); bekleA = setTimeout(ac, 90); });
    tet.addEventListener("focus", function () { if (masaustu.matches) ac(); });
    tet.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" && masaustu.matches) { e.preventDefault(); ac(); var s = $(".mk-p-satir", panel); if (s) s.focus(); } });
    $$("a", menu).forEach(function (a) { if (a !== tet) a.addEventListener("mouseenter", function () { if (masaustu.matches) kapat(); }); });
    ust.addEventListener("mouseleave", function () { clearTimeout(bekleA); bekleK = setTimeout(kapat, 180); });
    panel.addEventListener("mouseenter", function () { clearTimeout(bekleK); });
    $$(".mk-p-satir", panel).forEach(function (s) {
      var f = function () { vitrinYaz(s.getAttribute("data-m")); };
      s.addEventListener("mouseenter", f); s.addEventListener("focus", f);
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("acik")) { kapat(); tet.focus(); } });
    document.addEventListener("focusin", function (e) { if (panel.classList.contains("acik") && !panel.contains(e.target) && e.target !== tet) kapat(); });
    window.addEventListener("scroll", function () { if (panel.classList.contains("acik") && window.scrollY > 600 && !panel.matches(":hover")) kapat(); }, { passive: true });

    /* --- mobil liste (hamburger menüsü içinde) --- */
    var mob = el("<div class='mk-mob' id='mk-mob' hidden>" + O.liste.map(function (m) {
      return "<a href='" + etiket(m.ad) + "' style='" + stil(m) + "'><span class='mk-mob-g'><img alt='' loading='lazy' src='" + esc(gorsel(m.vitrin, 300)) + "'/></span><span class='mk-mob-ad'>" + esc(m.ad) + "<small>" + esc(koken(m.kunye) || m.kunye.kisa[EN ? 1 : 0]) + "</small></span><i>" + m.say + "</i></a>";
    }).join("") + "<a class='mk-mob-tumu' href='" + SAYFA + "'>" + t("Tüm markalar", "All brands") + OK + "</a></div>");
    tet.parentNode.insertBefore(mob, tet.nextSibling);
    /* dil anahtarı dar ekranda üst bilgiden menüye taşınır (ek.js'teki tıklama dinleyicisi .so-dil button'u yakalar) */
    if (!$(".so-dil-mob", menu)) {
      var dl = EN ? "en" : "tr";
      menu.appendChild(el("<div class='so-dil so-dil-mob' role='group' aria-label='" + t("Dil", "Language") + "'><span>" + t("Dil", "Language") + "</span><button class='" + (dl === "tr" ? "aktif" : "") + "' data-dil='tr' type='button'>Türkçe</button><button class='" + (dl === "en" ? "aktif" : "") + "' data-dil='en' type='button'>English</button></div>"));
    }
    tet.addEventListener("click", function (e) {
      if (masaustu.matches) return;
      e.preventDefault();
      var acik = mob.hasAttribute("hidden");
      if (acik) mob.removeAttribute("hidden"); else mob.setAttribute("hidden", "hidden");
      tet.classList.toggle("mk-mob-acik", acik); tet.setAttribute("aria-expanded", acik ? "true" : "false");
    });
  }

  /* ================= 2) MARKALAR SAYFASI (/p/markalar.html) ================= */
  function sayfaKur(O) {
    if (location.pathname !== SAYFA || $("#mk-sayfa")) return;
    var kap = $(".sadece-tekil"); if (!kap) return;
    B.classList.add("mk-sayfa-acik");
    document.title = t("Markalar", "Brands") + " | Seçkin Optik";
    var buyuk = O.liste.filter(function (m) { return m.say >= 4; }), kucuk = O.liste.filter(function (m) { return m.say < 4; });
    var atla = O.liste.map(function (m) { return "<a href='#mk-" + norm(m.ad).replace(/[^a-z0-9]+/g, "-") + "' style='" + stil(m) + "'><span class='mk-p-nokta'></span>" + esc(m.ad) + " <i>" + m.say + "</i></a>"; }).join("");
    var bloklar = buyuk.map(function (m, i) {
      var id = "mk-" + norm(m.ad).replace(/[^a-z0-9]+/g, "-");
      var kucukler = m.secki.slice(1, 4);
      return "<section class='mk-blok" + (i % 2 ? " ters" : "") + "' id='" + id + "' style='" + stil(m) + "'>" +
        "<div class='mk-b-gorsel'><a class='mk-b-ana' href='" + etiket(m.ad) + "'><img alt='" + esc(m.vitrin.baslik) + "' src='" + esc(gorsel(m.vitrin, 1000)) + "'/><span class='mk-b-etiket'><small>" + esc(m.vitrin.kod || "") + "</small>" + tl(m.vitrin.fiyat) + "</span></a>" +
        (kucukler.length ? "<div class='mk-b-kucuk'>" + kucukler.map(function (u) { return "<a href='" + esc(u.url) + "'><img alt='" + esc(u.baslik) + "' loading='lazy' src='" + esc(gorsel(u, 400)) + "'/><span>" + esc(SEKIL[u.sekil] ? SEKIL[u.sekil][EN ? 1 : 0] : (u.kod || "")) + "</span></a>"; }).join("") + "</div>" : "") + "</div>" +
        "<div class='mk-b-metin'><p class='mk-koken'>" + esc(koken(m.kunye)) + "</p><h2>" + esc(m.ad) + "</h2><p class='mk-kisa'>" + esc(m.kunye.kisa[EN ? 1 : 0]) + "</p><p class='mk-acik'>" + esc(m.kunye.metin[EN ? 1 : 0]) + "</p>" +
        rakamlar(m) + "<p class='mk-alt-bas'>" + t("Hızlı keşif", "Quick browse") + "</p><div class='mk-cipler'>" + cipler(m, 4) + "</div>" +
        "<div class='mk-b-btn'><a class='btn btn-koyu' href='" + etiket(m.ad) + "'>" + (EN ? "All " + esc(m.ad) + " models" : "Tüm " + esc(m.ad) + " modelleri") + OK + "</a>" +
        (m.pol ? "<a class='btn btn-cizgi' href='" + etiket(m.ad) + "?polarize=1'>" + t("Polarize modeller", "Polarised models") + "</a>" : "") + "</div></div></section>";
    }).join("");
    var kartlar = kucuk.length ? "<section class='mk-diger'><div class='bolum-bas'><div><p class='eyebrow'>" + t("Seçkin koleksiyon", "Curated picks") + "</p><h2>" + t("Diğer markalar", "More brands") + "</h2></div></div><div class='mk-kartlar'>" +
      kucuk.map(markaKart).join("") + "</div></section>" : "";
    var html = "<div class='mk-sayfa' id='mk-sayfa'>" +
      "<nav class='yol'><a href='/'>" + t("Ana sayfa", "Home") + "</a><span>/</span><span>" + t("Markalar", "Brands") + "</span></nav>" +
      "<header class='mk-bas'><div><p class='eyebrow'>" + t("Markalar", "Brands") + "</p><h1>" + t("Sevdiğiniz markalar, ", "The brands you love, ") + "<em>" + t("tek adreste.", "in one place.") + "</em></h1>" +
      "<p>" + t("Koleksiyonumuzdaki her gözlük %100 orijinal ve faturalıdır. Markanızı seçin, modelleri yakından inceleyin.", "Every pair in our collection is 100% authentic and comes with an invoice. Pick a brand and take a closer look.") + "</p></div>" +
      "<dl class='mk-bas-rakam'><div><dt>" + t("Marka", "Brands") + "</dt><dd>" + O.liste.length + "</dd></div><div><dt>" + t("Model", "Models") + "</dt><dd>" + O.toplam + "</dd></div><div><dt>" + t("Orijinal", "Authentic") + "</dt><dd>%100</dd></div></dl></header>" +
      "<div class='mk-atla' role='navigation' aria-label='" + t("Markaya git", "Jump to brand") + "'>" + atla + "</div>" +
      bloklar + kartlar +
      "<aside class='mk-son'><div><h2>" + t("Aradığınız marka listede yok mu?", "Can't find your brand?") + "</h2><p>" + t("Optisyenimize yazın; stok ve sipariş durumunu birlikte kontrol edelim.", "Message our optician and we'll check stock and ordering options with you.") + "</p></div>" +
      "<a class='btn btn-acik' href='" + esc(SO.waLink(t("Merhaba, aradığım bir gözlük markası var: ", "Hello, I'm looking for an eyewear brand: "))) + "' rel='noopener' target='_blank'>" + t("WhatsApp'tan sorun", "Ask on WhatsApp") + OK + "</a></aside>" +
      "</div>";
    var eski = $("#so-yazi"); if (eski) eski.setAttribute("hidden", "hidden");
    kap.insertBefore(el(html), kap.firstChild);
    $$(".mk-atla a").forEach(function (a) {
      a.addEventListener("click", function (e) { var h = $(a.getAttribute("href")); if (!h) return; e.preventDefault(); var y = h.getBoundingClientRect().top + window.scrollY - 140; window.scrollTo({ top: y, behavior: "smooth" }); history.replaceState(null, "", a.getAttribute("href")); });
    });
    if (location.hash) { var h0 = $(location.hash); if (h0) setTimeout(function () { window.scrollTo({ top: h0.getBoundingClientRect().top + window.scrollY - 140 }); }, 60); }
  }
  function markaKart(m) {
    return "<a class='mk-kart' href='" + etiket(m.ad) + "' style='" + stil(m) + "'><span class='mk-k-g'><img alt='" + esc(m.vitrin.baslik) + "' loading='lazy' src='" + esc(gorsel(m.vitrin, 700)) + "'/></span>" +
      "<span class='mk-k-m'><small>" + esc(koken(m.kunye) || m.kunye.kisa[EN ? 1 : 0]) + "</small><b>" + esc(m.ad) + "</b><span>" + sayiMetni(m.say) + (isFinite(m.enAz) ? " · " + (EN ? "from " : "en düşük ") + tl(m.enAz) : "") + "</span></span><span class='mk-k-ok'>" + OK + "</span></a>";
  }

  /* ================= 3) MARKA LİSTESİ BANDI (/search/label/Marka) ================= */
  function bantKur(O) {
    var mm = decodeURIComponent(location.pathname).match(/\/search\/label\/([^\/?]+)/); if (!mm || $("#mk-bant")) return;
    var m = O.liste.filter(function (x) { return norm(x.ad) === norm(mm[1]); })[0]; if (!m) return;
    B.classList.add("mk-marka");
    var bas = $("#koleksiyon .bolum-bas"); if (!bas) return;
    var digerleri = O.liste.filter(function (x) { return x !== m; });
    var bant = el("<div class='mk-bant' id='mk-bant' style='" + stil(m) + "'>" +
      "<div class='mk-bant-g'><img alt='' src='" + esc(gorsel(m.vitrin, 700)) + "'/></div>" +
      "<div class='mk-bant-m'><p class='mk-koken'>" + esc(koken(m.kunye) || m.kunye.kisa[EN ? 1 : 0]) + "</p><p class='mk-acik'>" + esc(m.kunye.metin[EN ? 1 : 0]) + "</p>" + rakamlar(m) + "</div>" +
      (digerleri.length ? "<div class='mk-bant-diger'><p>" + t("Diğer markalar", "Other brands") + "</p><div>" + digerleri.map(function (x) { return "<a href='" + etiket(x.ad) + "' style='" + stil(x) + "'><span class='mk-p-nokta'></span>" + esc(x.ad) + " <i>" + x.say + "</i></a>"; }).join("") +
        "<a class='mk-bant-tumu' href='" + SAYFA + "'>" + t("Tümü", "All") + OK + "</a></div></div>" : "") +
      "</div>");
    bas.parentNode.insertBefore(bant, bas.nextSibling);
    var mt = $("a[data-markalar]"); if (mt) mt.classList.add("aktif");
  }

  /* ================= 4) ANA SAYFA: marka kartları ================= */
  function anaKur(O) {
    var mk = $("#markalar"); if (!mk || !B.classList.contains("v-ana")) return;
    mk.setAttribute("data-mk", "1"); mk.className = "mk-kartlar mk-ana";
    mk.innerHTML = O.liste.map(markaKart).join("");
    var bas = mk.parentNode && $(".bolum-bas", mk.parentNode);
    if (bas && !$(".tumu", bas)) bas.insertAdjacentHTML("beforeend", "<a class='tumu' href='" + SAYFA + "'>" + t("Tüm markalar", "All brands") + OK + "</a>");
  }

  /* ---- Başlat ---- */
  SO.feedGetir().then(function (hepsi) {
    var O = ozetle(hepsi); if (!O.liste.length) return;
    SO.markalar = O;
    var calis = function () {
      try { menuKur(O); } catch (e) {}
      try { anaKur(O); } catch (e) {}
      try { bantKur(O); } catch (e) {}
      try { sayfaKur(O); } catch (e) {}
    };
    /* seckin.js / ana.js kendi işlerini bitirsin diye bir kare bekle */
    requestAnimationFrame(function () { setTimeout(calis, 0); });
    if (location.pathname === SAYFA) document.addEventListener("so:sayfa", function () { try { sayfaKur(O); } catch (e) {} });
  }).catch(function () {});
})();
