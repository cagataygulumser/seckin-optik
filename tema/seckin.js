/* Seçkin Optik — Blogger teması v2.0 | github.com/cagataygulumser/seckin-optik */
(function(){
"use strict";
/* ---------- AYARLAR (buradan düzenleyin) ---------- */
var AYAR = {
  fiyatTablosu: "", /* Google E-Tablolar kimliği: fiyat ve stok buradan okunur (boşsa kapalı) */
  satisAktif: false, /* PayTR hazır olunca true yapın */
  whatsapp: "905418672454",
  telefon: "+902862176636",
  sayfaBasi: 12,
  sozlesme: "/p/mesafeli-satis-sozlesmesi.html",
  onBilgi: "/p/on-bilgilendirme-formu.html",
  iade: "/p/iade-ve-degisim.html",
  sunucu: "",
  odeme: "/p/odeme.html"
};
try{if(window.SO_AYAR)for(var _k in window.SO_AYAR)AYAR[_k]=window.SO_AYAR[_k]}catch(e){}
/* --------------------------------------------------- */
var B = document.body;
/* Online satış kapalıyken kargo vaadi gösterilmez. Temadaki ve sayfalardaki sabit yazılar burada düzeltilir;
   satisAktif:true olunca bu bölüm çalışmaz, özgün yazılar geri gelir. */
function satisKapaliYazilari(){
  if(AYAR.satisAktif)return;
  function hepsi(s,f){Array.prototype.forEach.call(document.querySelectorAll(s),f)}
  function degis(el,a,b){if(el.innerHTML.search(a)>-1)el.innerHTML=el.innerHTML.replace(a,b)}
  function simge(e,yol){var k=e.parentNode.querySelector(".ik svg");if(k)k.innerHTML=yol}
  hepsi(".duyuru",function(e){degis(e,/Aynı gün\s*<b>\s*ücretsiz kargo\s*<\/b>/,"Online satış <b>çok yakında</b>")});
  hepsi("p.alt",function(e){degis(e,/seçin, aynı gün kargoda\./,"seçin, fiyatı WhatsApp'tan sorun.")});
  hepsi(".hero-rakam div",function(e){if(/Ücretsiz kargo/.test(e.textContent))e.innerHTML="<b>WhatsApp</b><span>Fiyat sorun</span>"});
  hepsi("li>span",function(e){if(!/^\s*Aynı gün kargo/.test(e.textContent))return;simge(e,"<path d='M4 20l1.3-4A8 8 0 1 1 8.2 18.9z'/><path d='M9 11h6M9 14h4'/>");e.innerHTML="<a href='"+waLink("Merhaba, bir güneş gözlüğünün fiyatını öğrenmek istiyorum.")+"' rel='noopener' target='_blank'>WhatsApp'tan fiyat sor</a><small>Online satış çok yakında</small>"});
  hepsi("li>span",function(e){if(!/^\s*Güvenli ödeme\s*PayTR/.test(e.textContent))return;simge(e,"<path d='M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z'/><circle cx='12' cy='9.500' r='2.500'/>");e.innerHTML="Mağazada deneyin<small>Çanakkale ve Gelibolu</small>"});
  hepsi("footer .odeme",function(e){e.style.display="none"});
  hepsi(".neden-kart p",function(e){degis(e,/faturalı ve garantili olarak gönderilir/,"faturalı ve garantili olarak teslim edilir")});
  hepsi(".so-kart",function(e){if(/Siparişiniz aynı gün kargoya verilir/.test(e.textContent))e.innerHTML="<span class='so-rakam'>Çok yakında</span><h3>Online satış</h3><p>Sitemizde ve pazar yerlerinde açılıyor. Şimdilik fiyatı WhatsApp'tan sorabilirsiniz.</p>"});
  hepsi("details",function(e){
    var b=e.querySelector("summary"),p=e.querySelector("p");if(!b||!p)return;
    if(/^Kargo ücretli mi/.test(b.textContent)){b.textContent="Online sipariş verebilir miyim?";p.textContent="Online satış çok yakında sitemizde ve pazar yerlerinde açılacak. Şimdilik fiyat ve stok bilgisini WhatsApp'tan sorabilir, modelleri mağazamızda deneyebilirsiniz."}
    else if(/^Siparişim ne zaman kargoya/.test(b.textContent)){b.textContent="Ürünü nasıl teslim alırım?";p.textContent="Mağazamızdan teslim alabilirsiniz. Diğer teslimat seçenekleri için WhatsApp'tan bize yazın."}
  });
}
var KAT = {kadin:"Kadın",erkek:"Erkek",unisex:"Unisex",cocuk:"Çocuk",optik:"Optik",indirim:"İndirimli",tumu:"Tümü"};
var ETIKET_KAT = {"kadın":"kadin","kadin":"kadin","erkek":"erkek","unisex":"unisex","çocuk":"cocuk","cocuk":"cocuk","optik":"optik","indirim":"indirim","indirimli":"indirim"};
function $(s,c){return (c||document).querySelector(s)}
function $$(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function tl(n){if(!isFinite(n))return"";return new Intl.NumberFormat("tr-TR",{style:"currency",currency:"TRY",minimumFractionDigits:n%1?2:0,maximumFractionDigits:2}).format(n)}
function sayi(v){if(v==null||v==="")return NaN;v=String(v).trim();if(/,\d{1,2}$/.test(v))v=v.replace(/\./g,"").replace(",",".");return parseFloat(v.replace(/[^\d.]/g,""))}
document.addEventListener('error',function(e){var i=e.target;if(i&&i.tagName==='IMG'&&/\/img\/urunler\/k\/[^\/]+\.webp$/.test(i.src)&&!i.dataset.kg){i.dataset.kg=1;i.src=i.src.replace(/\/k\/([^\/]+)\.webp$/,'/$1.jpg')}},true);
function kucult(src,n){if(!src)return src;var km=/^(.*\/seckin-optik(?:@[^\/]+)?\/img\/urunler\/)([^\/?]+)\.(?:jpg|png)$/.exec(src);if(km&&n&&n<=600)return km[1]+"k/"+km[2]+".webp";if(/blogger\.googleusercontent|bp\.blogspot/.test(src)){return src.replace(/\/s\d+(-[a-z]+)?\//,"/s"+n+"/").replace(/=s\d+(-[a-z]+)?$/,"=s"+n).replace(/\/w\d+-h\d+(-[a-z]+)?\//,"/s"+n+"/")}return src}
function norm(s){return String(s||"").toLocaleLowerCase("tr-TR").replace(/ı/g,"i").replace(/[ğ]/g,"g").replace(/ü/g,"u").replace(/ş/g,"s").replace(/ö/g,"o").replace(/ç/g,"c").replace(/[^a-z0-9]+/g,"")}
function waLink(metin){return "https://wa.me/"+AYAR.whatsapp+"?text="+encodeURIComponent(metin)}
function satisYaziDene(){try{satisKapaliYazilari()}catch(e){}}
satisYaziDene();document.addEventListener("DOMContentLoaded",satisYaziDene);window.addEventListener("load",satisYaziDene);

/* WhatsApp bağlantıları */
var genelWa = waLink("Merhaba Seçkin Optik, bilgi almak istiyorum.");
["ust-wa","wa-yuzen","magaza-wa","alt-wa"].forEach(function(id){var a=document.getElementById(id);if(a)a.href=genelWa});
var yil=$("#yil");if(yil)yil.textContent=new Date().getFullYear();

/* Menü & arama */
$("#menu-ac").addEventListener("click",function(){$("#menu").classList.toggle("acik")});
$("#arama-ac").addEventListener("click",function(){var c=$("#arama-cubuk");c.classList.toggle("gizli");if(!c.classList.contains("gizli"))$("#q").focus()});

/* Ürün verisini çözümle */
/* Yazıda data-sekil / data-deneme yoksa kullanılan yedek değerler */
var EKV={"VJ2015 W44/71":{s:"oval"},"LMB AL909 C9":{s:"pilot"},"0VO5553S 314800 54":{s:"kare"},
  "PR A01S 15O10C 53":{s:"koseli",d:"prada-pr-a01s-15o10c.png|144"},"GGS 6705/1":{s:"cat-eye",d:"gigi-studios-ggs-6705-1.png|146"},
  "RB 0316S 6826J5 53":{s:"clubmaster",d:"ray-ban-rb0316s-6826j5.png|145"}};
/* Model koduna göre çerçeve şekli ve seri (yazıda data-sekil / data-aile yoksa kullanılır) */
var SEKIL_KOD={pilot:"RB3025 RB3791 RB3386 RB3659M L275S PS54ZS VE2275 AX2012S 6972 6805 CBS1477 CBS2085 CBS2103 AX2034S AX2061S",clubmaster:"RB3016 RB0316S CBS2123",
  yuvarlak:"RB3447 RB3647N RB3681 RB3548 RB3565 RB2180 VO5544SI VO5707S CKJ20705S L6061S L6030S L6008S L6034S L197S 6857 6914 6861 CBS2032 CBS2142 CBS2119 CBS1478",
  oval:"VO5616S RB4441D RB2232 RB3832 CKJ26202S VE4480U VE2264 MU54ZS MU04ZS MUA54S CBS2113 CBS2108 CBS2125 CBS2126 CBS2136 CBS2143 CBS2087",
  koseli:"VO5493S VO4309S VO5715SI VO4349S RB4455 RB3728 RB4954 RB3928 RB3445 RB3522 VO5547SI VO5584S VO5440S VO5666S VO5565S VO4346S L268S L198S CKJ25200S CK24533S CK21131S PR16WS PRA01S VE4465 MU08ZS MU11ZS PRB05S CBS1413 CBS2127 CBS2153 CBS2141 CBS2107 CBS2149",
  "cat-eye":"VO5672S VO5607S VO5678SB VO2943SB VO5496SI VO5520S VO5634SB VO5597SI VO5593SI VO5566S VO4316S VO5649SI VO5623S VO5567S VO5230S VO5585S CK24535S CKJ25618S CKJ24207S PRA09S PRA09S MU01YS MU09WS MU56ZS EA4251 EA2153 FT0850 FT0937 CBS2104 CBS2138 CBS2155 CBS2048 CBS2109",
  kare:"VO5352S VO5435SI VO5638SU VO5553S VO5426S VO5618S VO4237SD VO5361S VO5534SI RB3794M RB0840S RB3857 RBR0502S RB2193 RB4165 RB4374 RB2234 RB4181 RB2195 RB2222 RB4387 RB3663 RB3793 RB4439D RB4323 RB4378 RB2140 RB3715M RB8336M RB3750 RB2231 RB3588 VO5648SI VO5409S VO5586S VO5561S VO4215SD VO4199S VO5558S VO4294SI VO5583S VO5612SB VO5601S VO5404S VO4289S VO4322S VO5613SB L6074S L6059S L6036SPH L6040S L6028S L6063S L6039S L6073S L907S L6036SP L6071S L6031S L6041S L915S L6036S CKJ26602S CKJ25617S CK25538S CKJ22642S CK25500S CK25501S CK25506S CKJ26201S PR17WS PR19WS PRA17S L261S AX4145S EA4150 EA4029 DG4438 6921 6922 6967 6826 CBS2078 CBS2080 CBS2147 CBS2135 CBS2110 CB200XL CBS2134 CBS2129 CBS2128 AX4112SU AX4160S"};
var AILE_KOD={wayfarer:"RB2140 RB0840S RBR0502S",clubmaster:"RB3016 RB0316S",ferrari:"RB3794M RB3715M RB8336M RB3659M"};
function modelKodu(m){var t=String(m||"").trim().split(/\s+/);if(/^RB$/i.test(t[0])&&t[1])return ("RB"+t[1]).toUpperCase();return (t[0]||"").replace(/^0(?=[A-Z])/,"").toUpperCase()}
function kodda(harita,kod){if(!kod)return "";for(var k in harita)if((" "+harita[k]+" ").indexOf(" "+kod+" ")>-1)return k;return ""}
/* Ön, yan ve arka açı görselleri bulunan ürünler (img/urunler/AD-2.jpg, -3.jpg, -4.jpg) */
var EK_KOK="https://cagataygulumser.github.io/seckin-optik/img/urunler/";
var EK_ACI=["armani-exchange-ax4160s-8379-11:3","armani-exchange-ax2061s-6000-87:3","ray-ban-rb0840s-1406-b1","ray-ban-rb0840s-901-31","ray-ban-rb0840s-902-1a","ray-ban-rb2140-901","ray-ban-rb2140-901-58","ray-ban-rb2180-601-71","ray-ban-rb2180-6166-13","ray-ban-rb2193-901-31","ray-ban-rb2193-901-58","ray-ban-rb2195-901-31","ray-ban-rb2222-901-31","ray-ban-rb2231-1417-r5","ray-ban-rb2232-954-62","ray-ban-rb2234-901-48","ray-ban-rb2234-954-r5","ray-ban-rb3016-1367-b1","ray-ban-rb3025-9001a5","ray-ban-rb3386-003-8g","ray-ban-rb3386-004-13","ray-ban-rb3445-004","ray-ban-rb3447-001-3m","ray-ban-rb3522-004-9a","ray-ban-rb3548-001-bh","ray-ban-rb3548-9202-3f","ray-ban-rb3565-001-bh","ray-ban-rb3565-002-71","ray-ban-rb3588-9014-80","ray-ban-rb3647n-9068-3f","ray-ban-rb3659m-f028-71","ray-ban-rb3663-002-31","ray-ban-rb3663-004-58","ray-ban-rb3681-001-13","ray-ban-rb3715m-f001-71","ray-ban-rb3728-9213-6v","ray-ban-rb3750-002-31","ray-ban-rb3791-001-mg","ray-ban-rb3793-001-31","ray-ban-rb3794m-f031-71","ray-ban-rb3832-001-51","ray-ban-rb3857-9196-r5","ray-ban-rb3928-001-73","ray-ban-rb3928-001-s2","ray-ban-rb4165-710-13","ray-ban-rb4181-601","ray-ban-rb4181-601-9a","ray-ban-rb4323-710-33","ray-ban-rb4374-601-31","ray-ban-rb4378-710-13","ray-ban-rb4387-601-71","ray-ban-rb4439d-710-87","ray-ban-rb4441d-6779-73","ray-ban-rb4455-6677-71","ray-ban-rb4954-601-87","ray-ban-rb8336m-f118-6p","ray-ban-rbr0502s-6707-gr","ray-ban-rbr0502s-6708-3a","vogue-vo2943sb-299013","vogue-vo2943sb-w656-t5","vogue-vo4199s-5075i6","vogue-vo4215sd-5152i6","vogue-vo4237sd-51488h","vogue-vo4289s-280-9a","vogue-vo4294si-352-11","vogue-vo4294si-548-80","vogue-vo4309s-5152-5q","vogue-vo4316s-280-8g","vogue-vo4316s-848-3","vogue-vo4322s-280-9a","vogue-vo4346s-352-87","vogue-vo4346s-51351f","vogue-vo4349s-352-87","vogue-vo5230s-287590","vogue-vo5230s-w44-11","vogue-vo5352s-286514","vogue-vo5361s-282613","vogue-vo5404s-297180","vogue-vo5409s-307611","vogue-vo5426s-w65613","vogue-vo5440s-300071","vogue-vo5493s-30564l","vogue-vo5496si-27644l","vogue-vo5496si-w44-11","vogue-vo5496si-w65613","vogue-vo5520s-3086e8","vogue-vo5520s-w44-t3","vogue-vo5520s-w65613","vogue-vo5534si-w44-36","vogue-vo5544si-276136","vogue-vo5544si-w44-11","vogue-vo5547si-257113","vogue-vo5547si-30568g","vogue-vo5547si-w44-11","vogue-vo5553s-w44-8g","vogue-vo5553s-w656t5","vogue-vo5558s-313387","vogue-vo5561s-26058g","vogue-vo5561s-31474l","vogue-vo5561s-3150u6","vogue-vo5561s-w44-11","vogue-vo5561s-w65613","vogue-vo5565s-w44-11","vogue-vo5566s-31228g","vogue-vo5567s-238613","vogue-vo5583s-w65613","vogue-vo5584s-316482","vogue-vo5584s-w44-87","vogue-vo5584s-w65673","vogue-vo5585s-314748","vogue-vo5585s-w65673","vogue-vo5586s-3161-3","vogue-vo5586s-328483","vogue-vo5586s-w65681","vogue-vo5593si-w44-11","vogue-vo5597si-w656e2","vogue-vo5601s-3086e8","vogue-vo5607s-287590","vogue-vo5607s-312487","vogue-vo5607s-317511","vogue-vo5612sb-2571t5","vogue-vo5612sb-w44-87","vogue-vo5613sb-w44-t3","vogue-vo5613sb-w65673","vogue-vo5616s-24268g","vogue-vo5616s-w44-11","vogue-vo5618s-w65673","vogue-vo5623s-w44-t3","vogue-vo5623s-w65613","vogue-vo5634sb-w44-8g","vogue-vo5638su-w65613","vogue-vo5648si-w44-8g","vogue-vo5649si-w44-36","vogue-vo5649si-w65648","vogue-vo5666s-w44-87","vogue-vo5672s-w44-8g","vogue-vo5678sb-2386t5","vogue-vo5678sb-272614","vogue-vo5678sb-294011","vogue-vo5678sb-w44-87","vogue-vo5707s-32939a","vogue-vo5715si-w44-11","lacoste-l6074s-240","lacoste-l6059s-410","calvin-klein-ckj20705s-001","lacoste-l6061s-038","lacoste-l6040s-001:3","lacoste-l268s-035","lacoste-l6030s-214","lacoste-l6008s-035","lacoste-l6028s-002","lacoste-l6063s-214","lacoste-l6063s-001","lacoste-l6039s-214:3","lacoste-l6034s-275","lacoste-l6073s-223","lacoste-l6059s-001","lacoste-l6071s-001","lacoste-l6039s-301:3","lacoste-l6031s-424","lacoste-l6041s-001:3","lacoste-l268s-710","lacoste-l275s-318","lacoste-l268s-210","calvin-klein-ckj25200s-717","calvin-klein-ckj26602s-235","calvin-klein-ckj25617s-400","calvin-klein-ck25538s-235","calvin-klein-ckj25617s-050","calvin-klein-ckj22642s-309","calvin-klein-ckj26202s-705","calvin-klein-ck24535s-240","calvin-klein-ck25500s-001","calvin-klein-ck25501s-001","calvin-klein-ck24533s-272","calvin-klein-ckj25618s-235","calvin-klein-ck25506s-235","calvin-klein-ckj24207s-505","calvin-klein-ckj26201s-770","calvin-klein-ck21131s-438","prada-pr16ws-1ab5s0","prada-ps54zs-1bo02g","prada-pr17ws-1ab5s0","prada-pra01s-16k08z","prada-pra09s-1ab5s0","prada-pr19ws-1ab06z","prada-pr16ws-2au6s1","versace-ve4480u-gb1-87","versace-ve2275-1002-80","versace-ve4465-gb1-87","versace-ve2264-1002-87","prada-pra17s-15w04d","lacoste-l261s-002","miu-miu-mu01ys-1ab5d1","miu-miu-mu08zs-1ab5s0","miu-miu-mu11zs-16k07o","miu-miu-mu54zs-zvn08z","miu-miu-mu09ws-19l09t","miu-miu-mu56zs-5ak09z","miu-miu-mu08zs-vau06b","miu-miu-mu04zs-14240d","miu-miu-mua54s-26c09z","prada-prb05s-22a20i","emporio-armani-ea4150-5063-87","emporio-armani-ea4029-5001-t3","emporio-armani-ea4029-5063-8g","emporio-armani-ea4251-6264-2c","dolce-gabbana-dg4438-501-87","tom-ford-ft0850-01b","tom-ford-ft0937-01b","captain-brooks-cbs1413-c7","captain-brooks-cbs2032-c4","captain-brooks-cbs2078-c3:3","captain-brooks-cbs2080-c4:3","captain-brooks-cbs2080-c1:3","captain-brooks-cbs2104-c1:3","captain-brooks-cbs2104-c3:3","captain-brooks-cbs2113-c4:3","captain-brooks-cbs2127-c1:3","captain-brooks-cbs2108-c4:2","captain-brooks-cbs2135-c1:2","captain-brooks-cbs2143-c3:2","captain-brooks-cbs2107-c4:2","captain-brooks-cbs1477-c1:2","captain-brooks-cbs2142-c4:2","captain-brooks-cb200xl-c3:2","captain-brooks-cbs2134-c3:2","captain-brooks-cbs2109-c3:2","captain-brooks-cbs1478-c4:2","captain-brooks-cb200xl-c4:2","captain-brooks-cbs2134-c1:2","captain-brooks-cbs2136-c2:2","captain-brooks-cbs2138-c1:2","captain-brooks-cbs2087-c1:2","captain-brooks-cbs2119-c1:2","captain-brooks-cbs2149-c1:2","captain-brooks-cbs2128-c1:2","captain-brooks-cbs2153-c1:2","captain-brooks-cbs2032-c1:2","captain-brooks-cbs2129-c3:2"];

/* ---------- Fiyat / stok tablosu (Google E-Tablolar) ---------- */
var FIYAT={};
function tlSayi(v){v=String(v||"").replace(/[₺TLtl\s]/g,"");if(!v)return NaN;if(v.indexOf(",")>-1&&v.indexOf(".")>-1)v=v.replace(/\./g,"").replace(",",".");else if(v.indexOf(",")>-1)v=v.replace(",",".");return parseFloat(v)}
function csvOku(t){var r=[],s=[],h="",q=false;for(var i=0;i<t.length;i++){var c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){h+='"';i++}else q=false}else h+=c}else if(c==='"')q=true;else if(c===","){s.push(h);h=""}else if(c==="\n"){s.push(h);r.push(s);s=[];h=""}else if(c!=="\r")h+=c}if(h||s.length){s.push(h);r.push(s)}return r}
function fiyatUygula(o){var x=FIYAT[(o.model||"").trim().toUpperCase()];if(x){if(isFinite(x.f)&&x.f>0)o.fiyat=x.f;if(isFinite(x.e))o.eski=x.e>o.fiyat?x.e:NaN;if(x.s)o.stok=x.s}return o}
var FIYAT_P=AYAR.fiyatTablosu?fetch("https://docs.google.com/spreadsheets/d/"+AYAR.fiyatTablosu+"/gviz/tq?tqx=out:csv").then(function(r){return r.text()}).then(function(t){
  var rows=csvOku(t),h=(rows.shift()||[]).map(function(x){return x.trim().toLowerCase()});
  var iK=h.indexOf("model"),iF=h.indexOf("satış fiyatı"),iE=h.indexOf("eski fiyat"),iS=h.indexOf("stok");
  rows.forEach(function(r){var k=(r[iK]||"").trim().toUpperCase();if(!k)return;var st=(r[iS]||"").trim().toLowerCase();
    FIYAT[k]={f:tlSayi(r[iF]),e:tlSayi(r[iE]),s:st?(/yok|0|tükendi|hayır/.test(st)?"yok":"var"):""}});
}).catch(function(){}):Promise.resolve();
function cozumle(html){
  var doc=new DOMParser().parseFromString("<div id='k'>"+(html||"")+"</div>","text/html");
  var k=doc.getElementById("k"); var u=k.querySelector(".so-urun");
  var resimler=$$("img",k).map(function(i){return i.getAttribute("src")}).filter(Boolean).map(function(r){var m=/\/seckin-optik@[^\/]+\/img\/urunler\/(.+)$/.exec(r);return m?EK_KOK+m[1]:r});
  /* Ek açılar: yazıda tek görsel varsa ve img/urunler/AD-2..4.jpg depoda duruyorsa galeriye eklenir */
  if(resimler.length===1){var em=/\/img\/urunler\/([a-z0-9-]+)-1\.jpg$/.exec(resimler[0]);
    if(em){var ea=EK_ACI.indexOf(em[1])>=0?4:EK_ACI.indexOf(em[1]+":3")>=0?3:EK_ACI.indexOf(em[1]+":2")>=0?2:0;for(var n=2;n<=ea;n++)resimler.push(EK_KOK+em[1]+"-"+n+".jpg")}}
  if(!u)return {urun:false,resimler:resimler,metin:(k.textContent||"").trim()};
  var d=u.dataset; u.parentNode.removeChild(u);
  $$("img",k).forEach(function(i){var p=i.closest("a")||i;var s=p.parentNode;p.parentNode.removeChild(p);if(s&&s!==k&&!s.textContent.trim()&&!s.querySelector("img"))s.parentNode&&s.parentNode.removeChild(s)});
  var f=sayi(d.fiyat), e=sayi(d.eskiFiyat);
  return fiyatUygula({urun:true,marka:d.marka||"",model:d.model||"",fiyat:f,eski:(e>f?e:NaN),paytr:(d.paytr||"").trim(),
    stok:(d.stok||"var").toLowerCase(),tur:(d.tur||"gunes").toLowerCase(),cinsiyet:d.cinsiyet||"",
    renk:d.renk||"",cerceve:d.cerceve||"",cerceveRenk:d.cerceveRenk||"",cam:d.cam||"",camRenk:d.camRenk||"",
    filtre:d.filtre||"",polarize:d.polarize||"",olcu:d.olcu||"",garanti:d.garanti||"",kutu:d.kutu||"",barkod:d.barkod||"",
    yeni:(d.yeni||"")==="evet",kod:modelKodu(d.model),aile:(d.aile||kodda(AILE_KOD,modelKodu(d.model))).toLowerCase(),sekil:(d.sekil||(EKV[d.model]||{}).s||kodda(SEKIL_KOD,modelKodu(d.model))||"").toLowerCase(),deneme:d.deneme||(EKV[d.model]||{}).d||"",resimler:resimler,aciklama:k.innerHTML.trim()});
}
function indirimYuzde(u){return isFinite(u.eski)&&u.eski>u.fiyat?Math.round((1-u.fiyat/u.eski)*100):0}
function katlari(u){
  var c=norm(u.cinsiyet), r=[];
  if(u.tur==="optik")r.push("optik");
  if(c.indexOf("kadin")>-1)r.push("kadin");
  if(c.indexOf("erkek")>-1)r.push("erkek");
  if(c.indexOf("unisex")>-1)r.push("unisex","kadin","erkek");
  if(c.indexOf("cocuk")>-1)r.push("cocuk");
  if(indirimYuzde(u))r.push("indirim");
  return r;
}

/* Feed'den tüm yayınları çek */
var _feedSoz=null;
function feedGetir(){
  if(_feedSoz)return _feedSoz;
  _feedSoz=feedGetir_();return _feedSoz;
}
function feedGetir_(){
  var hepsi=[];
  function sayfa(bas){
    return fetch("/feeds/posts/default?alt=json&max-results=150&start-index="+bas).then(function(r){return r.json()}).then(function(j){
      var e=(j.feed&&j.feed.entry)||[];
      e.forEach(function(en){
        var url="";(en.link||[]).forEach(function(l){if(l.rel==="alternate")url=l.href});
        var html=(en.content&&en.content.$t)||(en.summary&&en.summary.$t)||"";
        var v=cozumle(html);
        v.baslik=en.title.$t; v.url=url; v.tarih=en.published.$t;
        v.etiketler=(en.category||[]).map(function(c){return c.term});
        if(!v.resimler.length&&en.media$thumbnail)v.resimler=[en.media$thumbnail.url.replace(/\/s72-c\//,"/s800/")];
        hepsi.push(v);
      });
      if(e.length===150)return sayfa(bas+150);
      return hepsi;
    });
  }
  return sayfa(1);
}

/* Satın alma penceresi */
var MODAL=$("#modal");
function haberVer(u){window.open(waLink("Merhaba, "+(u.marka+" "+u.model).trim()+" stoğa gelince haber verir misiniz? "+(u.url||location.href)),"_blank","noopener")}
function satinAl(u){
  if(u.stok==="yok"){haberVer(u);return}
  if(window.SoSepet){window.SoSepet.ekle(u,1);return}
  var var_=u.stok!=="yok";
  var ilkResim=kucult(u.resimler[0],300)||"";
  if(!AYAR.satisAktif){
    var adK=(u.marka+" "+u.model).trim();
    MODAL.innerHTML="<div class='modal-kutu'><div class='modal-ust'>"+(ilkResim?"<img alt='' src='"+esc(ilkResim)+"'/>":"")+
      "<div><p class='eyebrow'>"+esc(u.marka)+"</p><h3 id='modal-baslik'>"+esc(u.model||u.baslik)+"</h3><strong>"+tl(u.fiyat)+"</strong></div>"+
      "<button aria-label='Kapat' class='ikon-btn modal-kapat' data-kapat='1' type='button'><svg fill='none' stroke='currentColor' stroke-linecap='round' stroke-width='2' viewBox='0 0 24 24'><path d='M6 6l12 12M18 6L6 18'/></svg></button></div>"+
      "<div class='modal-ic'><div class='yakinda'><span class='yakinda-ik'><svg fill='none' stroke='currentColor' stroke-linecap='round' stroke-width='2' viewBox='0 0 24 24'><circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/></svg></span><div><b>Online satış çok yakında aktif</b><p>Güvenli ödeme altyapımızın kurulumu tamamlanmak üzere. Bu ürünü şimdilik WhatsApp'tan ya da mağazamızdan sipariş edebilirsiniz.</p></div></div>"+
      "<a class='btn btn-ana btn-tam' href='"+waLink("Merhaba, "+adK+" ("+tl(u.fiyat)+") sipariş vermek istiyorum. "+(u.url||location.href))+"' rel='noopener' target='_blank'>WhatsApp ile sipariş ver</a>"+
      "<button class='btn btn-cizgi btn-tam' data-kapat='1' style='margin-top:10px' type='button'>Alışverişe devam et</button></div></div>";
    MODAL.classList.remove("gizli");document.documentElement.style.overflow="hidden";
    return;
  }
  var odemeVar=!!u.paytr&&var_;
  var optikNot=u.tur==="optik"?"<p class='not' style='margin:0 0 14px'>Bu ürün <b>çerçevedir</b>. Numaralı cam için siparişinizden sonra reçetenizi WhatsApp'tan iletin; cam seçenekleri ve fiyatı için sizi arayalım.</p>":"";
  MODAL.innerHTML=
    "<div class='modal-kutu'>"+
      "<div class='modal-ust'>"+(ilkResim?"<img alt='' src='"+esc(ilkResim)+"'/>":"")+
        "<div><p class='eyebrow'>"+esc(u.marka)+"</p><h3 id='modal-baslik'>"+esc(u.model||u.baslik)+"</h3><strong>"+tl(u.fiyat)+"</strong></div>"+
        "<button aria-label='Kapat' class='ikon-btn modal-kapat' data-kapat='1' type='button'><svg fill='none' stroke='currentColor' stroke-linecap='round' stroke-width='2' viewBox='0 0 24 24'><path d='M6 6l12 12M18 6L6 18'/></svg></button>"+
      "</div>"+
      "<div class='modal-ic'>"+
        (!var_?"<p class='not' style='margin:0 0 14px'>Bu ürün şu an stokta yok. WhatsApp'tan yazın, gelince haber verelim.</p>":"")+
        optikNot+
        (odemeVar?
          "<p>Ödemenizi <b>PayTR güvenli ödeme sayfasında</b> yapacaksınız. Ad, adres ve iletişim bilgilerinizi orada girin; taksit seçenekleri kartınıza göre gösterilir.</p>"+
          "<label class='onay-kutu'><input id='onay' type='checkbox'/><span><a href='"+AYAR.onBilgi+"' target='_blank'>Ön Bilgilendirme Formu</a>'nu ve <a href='"+AYAR.sozlesme+"' target='_blank'>Mesafeli Satış Sözleşmesi</a>'ni okudum, onaylıyorum.</span></label>"+
          "<button class='btn btn-ana btn-tam' disabled='disabled' id='ode' type='button'>Güvenli ödemeye geç · "+tl(u.fiyat)+"</button>"+
          "<a class='btn btn-cizgi btn-tam' style='margin-top:10px' href='"+waLink("Merhaba, "+(u.marka+" "+u.model).trim()+" ("+tl(u.fiyat)+") hakkında bilgi almak istiyorum. "+(u.url||location.href))+"' rel='noopener' target='_blank'>Önce WhatsApp'tan soru sor</a>"+
          "<p class='guvenli'><svg fill='none' stroke='currentColor' stroke-width='2' viewBox='0 0 24 24'><rect height='10' rx='2' width='16' x='4' y='11'/><path d='M8 11V8a4 4 0 0 1 8 0v3'/></svg>256-bit SSL · Kart bilgileriniz Seçkin Optik'e iletilmez</p>"
        :
          "<p>Bu ürünü WhatsApp üzerinden sipariş edebilirsiniz. Size ödeme bağlantısını hemen gönderelim.</p>"+
          "<a class='btn btn-ana btn-tam' href='"+waLink("Merhaba, "+(u.marka+" "+u.model).trim()+" ("+tl(u.fiyat)+") sipariş vermek istiyorum. "+(u.url||location.href))+"' rel='noopener' target='_blank'>WhatsApp ile sipariş ver</a>"
        )+
      "</div>"+
    "</div>";
  MODAL.classList.remove("gizli"); document.documentElement.style.overflow="hidden";
  var onay=$("#onay",MODAL), ode=$("#ode",MODAL);
  if(onay&&ode){
    onay.addEventListener("change",function(){ode.disabled=!onay.checked});
    ode.addEventListener("click",function(){
      if(!onay.checked)return;
      try{if(window.gtag)gtag("event","begin_checkout",{currency:"TRY",value:u.fiyat,items:[{item_name:(u.marka+" "+u.model).trim()}]})}catch(e){}
      window.open(u.paytr,"_blank","noopener");
    });
  }
}
function modalKapat(){MODAL.classList.add("gizli");MODAL.innerHTML="";document.documentElement.style.overflow=""}
MODAL.addEventListener("click",function(e){if(e.target===MODAL||e.target.closest("[data-kapat]"))modalKapat()});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!MODAL.classList.contains("gizli"))modalKapat()});

/* Ürün kartı */
function kart(u,i){
  var y=indirimYuzde(u), r1=kucult(u.resimler[0],600), r2=kucult(u.resimler[1],600);
  var rozet=u.stok==="yok"?"<span class='rozet tukendi'>Tükendi</span>":(y?"<span class='rozet'>%"+y+" indirim</span>":(u.yeni?"<span class='rozet yeni'>Yeni</span>":""));
  var ozet=[u.cinsiyet,u.tur==="optik"?"Optik çerçeve":"Güneş gözlüğü",u.cerceve].filter(Boolean).join(" · ");
  return "<article class='kart' data-url='"+esc(u.url)+"'>"+rozet+
    "<a aria-label='"+esc(u.baslik)+"' class='kart-gorsel"+(r2?" cift":"")+"' href='"+esc(u.url)+"'>"+(r1?"<img alt='"+esc(u.baslik)+"' loading='lazy' src='"+esc(r1)+"'/>":"")+(r2?"<img alt='' class='ikinci' loading='lazy' src='"+esc(r2)+"'/>":"")+"</a>"+
    "<div class='kart-govde'><p class='eyebrow'>"+esc(u.marka)+"</p><h3><a href='"+esc(u.url)+"'>"+esc(u.model||u.baslik)+"</a></h3><p class='ozet'>"+esc(ozet)+"</p>"+
    "<div class='fiyat'><strong>"+tl(u.fiyat)+"</strong>"+(isFinite(u.eski)?"<del>"+tl(u.eski)+"</del>":"")+"</div>"+
    "<div class='kart-aksiyon'><button class='btn "+(u.stok==="yok"?"btn-cizgi":"btn-ana")+"' data-al='"+i+"' type='button'>"+(u.stok==="yok"?"Gelince haber ver":"Sepete ekle")+"</button><a class='btn btn-cizgi' href='"+esc(u.url)+"'>İncele</a></div></div></article>";
}

/* ---------- LİSTE GÖRÜNÜMÜ ---------- */
function listeKur(hepsi){
  var urunler=hepsi.filter(function(v){return v.urun});
  var yazilar=hepsi.filter(function(v){return !v.urun});
  var D={kat:"tumu",marka:"",q:"",sira:"yeni",goster:AYAR.sayfaBasi};
  var path=decodeURIComponent(location.pathname), qs=new URLSearchParams(location.search);
  var m=path.match(/\/search\/label\/([^\/?]+)/);
  var rehberMi=false;
  if(m){var et=m[1], k=ETIKET_KAT[et.toLocaleLowerCase("tr-TR")];
    if(k)D.kat=k; else if(norm(et)==="rehber")rehberMi=true; else D.marka=et;
  }
  if(rehberMi){
    B.classList.add("rehber-liste");
    $("#liste-ust").textContent="Gözlük Rehberi";$("#liste-baslik").textContent="Optisyeninizden notlar";
    document.getElementById("koleksiyon").style.paddingTop="40px";
    var rf=$(".filtre");if(rf)rf.style.display="none";
    $("#sonuc-bilgi").textContent=yazilar.length?yazilar.length+" yazı":"Henüz yazı yok.";
    var rg=$("#urunler");rg.className="rehber";
    rg.innerHTML=yazilar.map(function(y){return "<a class='rehber-kart' href='"+esc(y.url)+"'><div class='rg' style=\"background-image:url('"+esc(kucult(y.resimler[0],800)||"")+"')\"></div><div class='ic'><p class='eyebrow'>Rehber</p><h3>"+esc(y.baslik)+"</h3></div></a>"}).join("");
    try{document.dispatchEvent(new CustomEvent("so:liste"))}catch(e){}
    return;
  }
  if(qs.get("q"))D.q=qs.get("q");
  if(qs.get("kategori")&&KAT[qs.get("kategori")])D.kat=qs.get("kategori");

  /* başlık */
  var lb=$("#liste-baslik"), lu=$("#liste-ust");
  if(!B.classList.contains("v-ana")){
    if(D.q){lu.textContent="Arama";lb.textContent="“"+D.q+"” için sonuçlar"}
    else if(D.marka){lu.textContent="Marka";lb.textContent=D.marka+" gözlükleri"}
    else if(D.kat!=="tumu"){lu.textContent="Kategori";lb.textContent=KAT[D.kat]+(D.kat==="optik"?" çerçeveler":D.kat==="indirim"?" ürünler":" gözlükleri")}
    document.getElementById("koleksiyon").style.paddingTop="40px";
  }
  /* markalar */
  var markalar={};urunler.forEach(function(u){if(u.marka)markalar[u.marka]=(markalar[u.marka]||0)+1});
  var mlist=Object.keys(markalar).sort(function(a,b){return a.localeCompare(b,"tr")});
  var ms=$("#marka-sec");
  mlist.forEach(function(mk){var o=document.createElement("option");o.value=mk;o.textContent=mk+" ("+markalar[mk]+")";ms.appendChild(o)});
  if(D.marka){var var_=mlist.filter(function(x){return norm(x)===norm(D.marka)})[0];if(var_){D.marka=var_;ms.value=var_}
    else{/* marka olmayan etiket (ör. Güneş Gözlüğü): tüm koleksiyon */
      var etAd=D.marka;D.marka="";
      if(!B.classList.contains("v-ana")&&!D.q&&D.kat==="tumu"){lu.textContent="Koleksiyon";lb.textContent=/^güneş gözlüğü$/i.test(etAd.toLocaleLowerCase("tr-TR"))?"Güneş gözlükleri":etAd}}}
  var mk=$("#markalar");
  if(mk&&!mk.hasAttribute("data-mk"))mk.innerHTML=mlist.map(function(x){return "<a href='/search/label/"+encodeURIComponent(x)+"'>"+esc(x)+"</a>"}).join("");
  /* kategori sayıları */
  $$("[data-say]").forEach(function(p){var k=p.getAttribute("data-say");var n=urunler.filter(function(u){return katlari(u).indexOf(k)>-1}).length;if(n)p.textContent=n+" model"});
  /* hero */
  var vitrin=urunler.filter(function(u){return u.resimler.length&&u.stok!=="yok"});
  vitrin.sort(function(a,b){return (b.yeni?1:0)-(a.yeni?1:0)||new Date(b.tarih)-new Date(a.tarih)});
  if(vitrin[0]){var v0=vitrin[0];$("#hero-sol").innerHTML="<img alt='"+esc(v0.baslik)+"' src='"+esc(kucult(v0.resimler[0],900))+"'/>";var he=$("#hero-etiket");he.href=v0.url;he.innerHTML="<small>"+esc(v0.marka)+"</small>"+esc(v0.model||v0.baslik)+"<span>"+tl(v0.fiyat)+"</span>";he.classList.remove("gizli")}
  /* rehber */
  if(yazilar.length&&B.classList.contains("v-ana")){
    $("#rehber-bolum").classList.remove("gizli");
    $("#rehber").innerHTML=yazilar.slice(0,3).map(function(y){return "<a class='rehber-kart' href='"+esc(y.url)+"'><div class='rg' style=\"background-image:url('"+esc(kucult(y.resimler[0],800)||"")+"')\"></div><div class='ic'><p class='eyebrow'>Rehber</p><h3>"+esc(y.baslik)+"</h3></div></a>"}).join("");
  }
  /* ara kutusu */
  var fa=$("#filtre-ara"); fa.value=D.q;
  $$(".cip").forEach(function(c){c.classList.toggle("aktif",c.getAttribute("data-kat")===D.kat)});
  $$(".menu a[data-kat]").forEach(function(a){a.classList.toggle("aktif",a.getAttribute("data-kat")===D.kat&&!B.classList.contains("v-ana"))});

  var gorunen=[];
  function ciz(){
    var q=norm(D.q);
    gorunen=urunler.filter(function(u){
      if(D.kat!=="tumu"&&katlari(u).indexOf(D.kat)<0)return false;
      if(D.marka&&u.marka!==D.marka)return false;
      if(window.SO_SUZ&&!window.SO_SUZ(u))return false;
      if(q){if(window.SO_ARA){if(!window.SO_ARA(u,D.q,urunler))return false}
        else if(norm([u.baslik,u.marka,u.model,u.renk,u.camRenk,u.cerceve,u.etiketler.join(" ")].join(" ")).indexOf(q)<0)return false}
      return true;
    });
    gorunen.sort(function(a,b){
      if(D.sira==="artan")return a.fiyat-b.fiyat;
      if(D.sira==="azalan")return b.fiyat-a.fiyat;
      if(D.sira==="indirim")return indirimYuzde(b)-indirimYuzde(a);
      if(q&&window.SO_PUAN){var dp=window.SO_PUAN(b,D.q,urunler)-window.SO_PUAN(a,D.q,urunler);if(dp)return dp}return (a.stok==="yok")-(b.stok==="yok")||new Date(b.tarih)-new Date(a.tarih);
    });
    var g=$("#urunler");
    if(!gorunen.length){g.innerHTML="<div class='bos-durum'><p><b>Aradığınız modeli bulamadık.</b></p><p>Model kodunu WhatsApp'tan gönderin, stok ve fiyat bilgisini hemen iletelim.</p><a class='btn btn-bogaz' href='"+waLink("Merhaba, şu modeli arıyorum: "+D.q)+"' rel='noopener' target='_blank'>WhatsApp'tan sor</a></div>"}
    else g.innerHTML=gorunen.slice(0,D.goster).map(function(u,i){return kart(u,i)}).join("");
    $("#sonuc-bilgi").textContent=gorunen.length+" ürün"+(D.kat!=="tumu"?" · "+KAT[D.kat]:"")+(D.marka?" · "+D.marka:"");
    $("#daha").classList.toggle("gizli",gorunen.length<=D.goster);
    try{document.dispatchEvent(new CustomEvent("so:liste"))}catch(e){}
  }
  window.SO.liste={D:D,ciz:ciz,urunler:urunler,yazilar:yazilar,gorunen:function(){return gorunen}};
  $("#urunler").addEventListener("click",function(e){var b=e.target.closest("[data-al]");if(b)satinAl(gorunen[+b.getAttribute("data-al")])});
  $("#cipler").addEventListener("click",function(e){var c=e.target.closest(".cip");if(!c)return;D.kat=c.getAttribute("data-kat");D.goster=AYAR.sayfaBasi;$$(".cip").forEach(function(x){x.classList.toggle("aktif",x===c)});ciz()});
  ms.addEventListener("change",function(){D.marka=ms.value;D.goster=AYAR.sayfaBasi;ciz()});
  $("#sira-sec").addEventListener("change",function(e){D.sira=e.target.value;ciz()});
  var t;fa.addEventListener("input",function(){clearTimeout(t);t=setTimeout(function(){D.q=fa.value;D.goster=AYAR.sayfaBasi;ciz()},180)});
  $("#daha-btn").addEventListener("click",function(){D.goster+=AYAR.sayfaBasi;ciz()});
  ciz();
}

/* ---------- ÜRÜN SAYFASI ---------- */
function urunSayfa(){
  var govde=$("#so-govde"); if(!govde)return;
  var u=cozumle(govde.innerHTML);
  if(!u.urun){ /* normal sayfa veya rehber yazısı */
    var yol=$("#so-yol"); if(yol&&B.classList.contains("v-sayfa"))yol.innerHTML="<a href='/'>Ana sayfa</a><span>/</span><span>"+esc($("#so-baslik").textContent)+"</span>";
    return false;
  }
  u.baslik=$("#so-baslik").textContent.trim(); u.url=location.href.split("?")[0].split("#")[0];
  u.etiketler=$$("#so-etiketler span").map(function(s){return s.textContent});
  B.classList.add("urun-var");
  var y=indirimYuzde(u), var_=u.stok!=="yok";
  var olcu=(u.olcu||"").split(/[-\/ ]+/).filter(Boolean);
  var satir=function(k,v){return v?"<tr><th>"+k+"</th><td>"+esc(v)+"</td></tr>":""};
  var anaKat=katlari(u)[0];
  var art=$("#so-yazi");
  art.className="";
  art.innerHTML=
    "<nav class='yol'><a href='/'>Ana sayfa</a><span>/</span>"+(anaKat&&KAT[anaKat]?"<a href='/?kategori="+anaKat+"#koleksiyon'>"+KAT[anaKat]+"</a><span>/</span>":"")+(u.marka?"<a href='/search/label/"+encodeURIComponent(u.marka)+"'>"+esc(u.marka)+"</a><span>/</span>":"")+"<span>"+esc(u.model||u.baslik)+"</span></nav>"+
    "<div class='urun-sayfa'>"+
      "<div><div class='galeri-ana' id='g-ana'>"+(y?"<span class='rozet'>%"+y+" indirim</span>":"")+"<img alt='"+esc(u.baslik)+"' src='"+esc(kucult(u.resimler[0],1200)||"")+"'/></div>"+
        (u.resimler.length>1?"<div class='galeri-kucuk' id='g-kucuk'>"+u.resimler.map(function(r,i){return "<button class='"+(i?"":"aktif")+"' data-i='"+i+"' type='button' aria-label='Görsel "+(i+1)+"'><img alt='' loading='lazy' src='"+esc(kucult(r,200))+"'/></button>"}).join("")+"</div>":"")+
      "</div>"+
      "<div class='urun-bilgi'>"+
        "<p class='eyebrow'>"+esc(u.marka)+(u.tur==="optik"?" · Optik çerçeve":" · Güneş gözlüğü")+"</p>"+
        "<h1>"+esc(u.baslik)+"</h1>"+
        "<p class='urun-kod'>"+esc(u.model)+(u.barkod?" · Barkod "+esc(u.barkod):"")+"</p>"+
        "<div class='urun-fiyat'><strong>"+tl(u.fiyat)+"</strong>"+(isFinite(u.eski)?"<del>"+tl(u.eski)+"</del><span class='ind'>%"+y+"</span>":"")+"<small>"+(AYAR.satisAktif?"KDV dahil · Kartınıza göre taksit seçenekleri ödeme sayfasında":"KDV dahil · Online satış çok yakında")+"</small></div>"+
        "<div class='stok"+(var_?"":" yok")+"'>"+(var_?(AYAR.satisAktif?"Stokta · Aynı gün kargoda":"Stokta"):"Şu an stokta yok")+"</div>"+
        (u.tur==="optik"?"<div class='not'><b>Numaralı cam mı istiyorsunuz?</b> Çerçeveyi satın aldıktan sonra reçetenizi WhatsApp'tan gönderin; cam seçeneklerini ve fiyatını optisyenimiz size iletsin.</div>":"")+
        "<div class='urun-btnler'>"+
          "<button class='btn btn-ana' id='satin-al' type='button'>"+(var_?"Sepete ekle":"Gelince haber ver")+"</button>"+(!var_?"":AYAR.satisAktif?"<button class='btn btn-koyu' id='hemen-al' type='button'>Hemen satın al</button>":"<a class='btn btn-koyu' href='"+waLink("Merhaba, "+(u.marka+" "+u.model).trim()+" fiyatını öğrenmek istiyorum. "+u.url)+"' id='fiyat-sor' rel='noopener' target='_blank'>WhatsApp'tan fiyat sor</a>")+
          "<a class='btn btn-cizgi' href='"+waLink("Merhaba, "+(u.marka+" "+u.model).trim()+" hakkında bilgi almak istiyorum. "+u.url)+"' rel='noopener' target='_blank'>Optisyene sor (WhatsApp)</a>"+
        "</div>"+
        "<ul class='vaatler'>"+
          "<li><svg fill='none' stroke='currentColor' stroke-width='1.8' viewBox='0 0 24 24'><path d='M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z'/><path d='M8.5 12l2.5 2.5 4.5-5'/></svg>%100 orijinal, faturalı</li>"+
          "<li><svg fill='none' stroke='currentColor' stroke-width='1.8' viewBox='0 0 24 24'><path d='M3 7h11v9H3zM14 10h4l3 3v3h-7z'/><circle cx='7' cy='17.5' r='1.8'/><circle cx='17' cy='17.5' r='1.8'/></svg>"+(AYAR.satisAktif?"Aynı gün ücretsiz kargo":"Online satış çok yakında")+"</li>"+
          "<li><svg fill='none' stroke='currentColor' stroke-width='1.8' viewBox='0 0 24 24'><path d='M4 12a8 8 0 1 0 2.3-5.7M4 4v4h4'/></svg>14 gün içinde iade</li>"+
          "<li><svg fill='none' stroke='currentColor' stroke-width='1.8' viewBox='0 0 24 24'><rect height='14' rx='2' width='20' x='2' y='5'/><path d='M2 10h20'/></svg>"+esc(u.garanti||"2 yıl")+" garanti</li>"+
        "</ul>"+
        "<table class='ozellik'><tbody>"+
          satir("Marka",u.marka)+satir("Model",u.model)+satir("Cinsiyet",u.cinsiyet)+satir("Renk",u.renk)+satir("Çerçeve",u.cerceve)+satir("Çerçeve rengi",u.cerceveRenk)+
          satir("Cam",u.cam)+satir("Cam rengi",u.camRenk)+satir("Polarize",u.polarize)+satir("Filtre",u.filtre)+satir("Kutu içeriği",u.kutu||"Orijinal kılıf + temizleme bezi")+
        "</tbody></table>"+
        (olcu.length>=2?"<div class='olcu-sema'><div><b>"+esc(olcu[0])+"</b><span>Ekartman (mm)</span></div><div><b>"+esc(olcu[1])+"</b><span>Köprü (mm)</span></div>"+(olcu[2]?"<div><b>"+esc(olcu[2])+"</b><span>Sap (mm)</span></div>":"")+"</div>":"")+
        (u.aciklama?"<div class='aciklama'>"+(AYAR.satisAktif?u.aciklama:u.aciklama.replace(/birlikte gönderilir/g,"birlikte teslim edilir"))+"</div>":"")+
      "</div>"+
    "</div>"+
    "<section class='bolum gizli' id='benzer-bolum' style='padding-top:16px'><div class='bolum-bas'><div><p class='eyebrow'>Bunlara da bakın</p><h2>Benzer modeller</h2></div></div><div class='urunler' id='benzer'></div></section>";

  /* galeri */
  var ana=$("#g-ana");
  var gk=$("#g-kucuk");if(gk)gk.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;$$("button",gk).forEach(function(x){x.classList.toggle("aktif",x===b)});$("img",ana).src=kucult(u.resimler[+b.getAttribute("data-i")],1200)});
  ana.addEventListener("click",function(){ana.classList.toggle("zoom")});
  ana.addEventListener("mousemove",function(e){if(!ana.classList.contains("zoom"))return;var r=ana.getBoundingClientRect();$("img",ana).style.transformOrigin=((e.clientX-r.left)/r.width*100)+"% "+((e.clientY-r.top)/r.height*100)+"%"});
  /* satın al */
  var ha=$("#hemen-al");if(ha)ha.addEventListener("click",function(){if(window.SoSepet){window.SoSepet.ekle(u,1,true);location.href=AYAR.odeme}});
  $("#satin-al").addEventListener("click",function(){
    if(!var_){haberVer(u);return}
    satinAl(u);
  });
  var mob=$("#mobil-al");
  mob.innerHTML="<div><strong>"+tl(u.fiyat)+"</strong>"+(isFinite(u.eski)?"<del>"+tl(u.eski)+"</del>":"")+"</div><button class='btn btn-ana' type='button'>"+(var_?"Sepete ekle":"Haber ver")+"</button>";
  mob.classList.remove("gizli");
  $("button",mob).addEventListener("click",function(){$("#satin-al").click()});
  /* başlık etiketi + yapılandırılmış veri */
  document.title=(u.marka?u.marka+" ":"")+(u.model||u.baslik)+" | "+tl(u.fiyat)+" | Seçkin Optik";
  var ld={"@context":"https://schema.org","@type":"Product",name:u.baslik,image:u.resimler,brand:{"@type":"Brand",name:u.marka},sku:u.model,gtin13:u.barkod||undefined,
    offers:{"@type":"Offer",priceCurrency:"TRY",price:isFinite(u.fiyat)?u.fiyat.toFixed(2):undefined,availability:var_?"https://schema.org/InStock":"https://schema.org/OutOfStock",url:u.url,
      seller:{"@type":"Organization",name:"Seçkin Optik"},shippingDetails:AYAR.satisAktif?{"@type":"OfferShippingDetails",shippingRate:{"@type":"MonetaryAmount",value:"0",currency:"TRY"},shippingDestination:{"@type":"DefinedRegion",addressCountry:"TR"}}:undefined}};
  var s=document.createElement("script");s.type="application/ld+json";s.textContent=JSON.stringify(ld);document.head.appendChild(s);
  window.SO_URUN=u;try{document.dispatchEvent(new CustomEvent("so:urun"))}catch(e){}
  return u;
}

function benzerKur(hepsi,u){
  var adaylar=hepsi.filter(function(v){return v.urun&&v.url.split("?")[0]!==u.url&&v.stok!=="yok"});
  var kat=katlari(u);
  adaylar.forEach(function(v){v._p=(v.marka===u.marka?3:0)+(v.tur===u.tur?2:0)+katlari(v).filter(function(k){return kat.indexOf(k)>-1}).length+(Math.abs(v.fiyat-u.fiyat)<u.fiyat*.4?1:0)});
  adaylar.sort(function(a,b){return b._p-a._p});
  var sec=adaylar.slice(0,4); if(!sec.length)return;
  $("#benzer-bolum").classList.remove("gizli");
  var g=$("#benzer");g.innerHTML=sec.map(function(v,i){return kart(v,i)}).join("");
  g.addEventListener("click",function(e){var b=e.target.closest("[data-al]");if(b)satinAl(sec[+b.getAttribute("data-al")])});
}

window.SO={AYAR:AYAR,feedGetir:feedGetir,cozumle:cozumle,tl:tl,esc:esc,waLink:waLink,kucult:kucult,yolEsle:yolEsle,katlari:katlari,norm:norm,indirimYuzde:indirimYuzde,kart:kart,satinAl:satinAl,KAT:KAT};
/* ---------- BAŞLAT ---------- */
var tekil=B.classList.contains("v-tekil");
function yolEsle(u){try{return new URL(u,location.href).pathname}catch(e){return u}}
function sayfaYaz(baslik,html,etk){var kap=$(".sadece-tekil");if(!kap)return;kap.insertAdjacentHTML("afterbegin","<article class='yazi' id='so-yazi'><nav class='yol' id='so-yol'><a href='/'>Ana sayfa</a><span>/</span><span>"+esc(baslik)+"</span></nav><h1 id='so-baslik'>"+esc(baslik)+"</h1><div class='yazi-govde' id='so-govde'>"+html+"</div><div hidden='hidden' id='so-etiketler'>"+(etk||[]).map(function(e){return "<span>"+esc(e)+"</span>"}).join("")+"</div></article>");satisYaziDene()}
function _sayfaOlay(){try{document.dispatchEvent(new CustomEvent("so:sayfa"))}catch(e){}}
function hataYaz(){var si=$("#sonuc-bilgi");if(si)si.textContent="Ürünler yüklenemedi. Sayfayı yenileyin."}
function basla(){Promise.race([FIYAT_P,new Promise(function(r){setTimeout(r,2500)})]).then(basla0)}
function basla0(){if(!tekil){feedGetir().then(listeKur).catch(hataYaz);return}var aktif=urunSayfa();if(aktif)feedGetir().then(function(h){benzerKur(h,aktif)}).catch(function(){})}
if(tekil&&!$("#so-govde")){var sayfaMi=B.classList.contains("v-sayfa");var p=location.pathname;function ara(bas){return fetch((sayfaMi?"/feeds/pages/default":"/feeds/posts/default")+"?alt=json&max-results=150&start-index="+bas).then(function(r){return r.json()}).then(function(j){var en_=(j.feed&&j.feed.entry)||[],bul=null;en_.forEach(function(en){(en.link||[]).forEach(function(l){if(l.rel==="alternate"&&yolEsle(l.href)===p)bul=en})});if(bul||en_.length<150)return bul;return ara(bas+150)})}ara(1).then(function(bul){if(bul)sayfaYaz(bul.title.$t,(bul.content&&bul.content.$t)||"",(bul.category||[]).map(function(c){return c.term}));basla();_sayfaOlay()}).catch(basla)}else{basla();_sayfaOlay()}
})();
