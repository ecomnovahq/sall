/* =========================================================
   سَديل | SADEEL — جافاسكربت التصميم المخصص لثيم رائد على سلة
   + تركيب «لين» مستشارة العبايات
   الثيم يتنقل بين الصفحات بدون تحميل كامل (SPA)، فكل التحسينات
   تشتغل من جديد كل ما تتغير الصفحة.
   ========================================================= */
(function () {
  "use strict";
  // معاينة نسخة تجريبية في متصفح واحد فقط (للتطوير): localStorage.setItem("sadeel-dev", "<commit>")
  try {
    var dev = localStorage.getItem("sadeel-dev");
    if (dev && /^[0-9a-f]{7,40}$/.test(dev) && !window.__sadeelDev) {
      window.__sadeelDev = dev;
      var base = "https://cdn.jsdelivr.net/gh/ecomnovahq/sall@" + dev + "/sadeel/";
      var dl = document.createElement("link"); dl.rel = "stylesheet"; dl.href = base + "sadeel-custom.css"; document.head.appendChild(dl);
      var ds = document.createElement("script"); ds.src = base + "sadeel-custom.js"; document.head.appendChild(ds);
      return;
    }
  } catch (e) {}
  if (window.__sadeelInit) return;
  window.__sadeelInit = true;
  var MOBILE = window.matchMedia && matchMedia("(max-width: 767px)").matches;

  /* ---------- الإعدادات ---------- */
  var CDN = "https://cdn.jsdelivr.net/gh/ecomnovahq/sall@b8b49f3e3349935bd5541e1492f99f1717a6eb19/sadeel/";
  var SPRITE = CDN + "lin-sprite.webp";
  var ORIGIN = location.origin;
  var STORE_ID = 783859196;

  var OCC = [
    { k: "daily", t: "دوام", full: "عبايات الدوام", id: 1263077712, slug: "عبايات-الدوام", nt: "سادة ومريحة، تمشي مع يومك من الصبح" },
    { k: "azima", t: "عزيمة", full: "عبايات العزايم", id: 2037181015, slug: "عبايات-العزايم", nt: "تفاصيل هادية تبيّن من قريب" },
    { k: "wedding", t: "زواج ومناسبة", full: "عبايات المناسبات والأعراس", id: 1995650898, slug: "عبايات-المناسبات-والأعراس", nt: "لمعة وتطريز يليقون بالليلة" },
    { k: "grad", t: "تخرّج", full: "عبايات التخرّج", id: 622209105, slug: "عبايات-التخرّج", nt: "أنيقة وتطلع حلوة بالصور" },
    { k: "umrah", t: "عمرة وسفر", full: "عبايات العمرة والسفر", id: 1087919699, slug: "عبايات-العمرة-والسفر", nt: "واسعة وخفيفة، تريحك في الحركة" }
  ];
  OCC.forEach(function (o) { o.url = ORIGIN + "/" + o.slug + "/c" + o.id; });

  // الصفحات التعريفية (معرّفاتها من لوحة سلة)
  var PAGES = [
    { id: 1590441823, t: "سياسة الاستبدال والاسترجاع", sh: "الاستبدال والاسترجاع", s: "سياسة-الإستبدال-والإسترجاع" },
    { id: 255296139, t: "الشحن والتوصيل", sh: "الشحن والتوصيل", s: "الشحن-والتوصيل" },
    { id: 1495048596, t: "دليل المقاسات", sh: "دليل المقاسات", s: "دليل-المقاسات" },
    { id: 545795472, t: "الأسئلة الشائعة", sh: "الأسئلة الشائعة", s: "الأسئلة-الشائعة" },
    { id: 1030316938, t: "من نحن", sh: "من نحن", s: "من-نحن" },
    { id: 1278372754, t: "سياسة الخصوصية والاستخدام", sh: "الخصوصية والاستخدام", s: "سياسة-الخصوصية-والاستخدام" }
  ];
  PAGES.forEach(function (p) { p.url = ORIGIN + "/" + encodeURIComponent(p.s) + "/page-" + p.id; });
  function pageUrl(id) { var p = PAGES.filter(function (x) { return x.id === id; })[0]; return p ? p.url : ORIGIN; }
  var PHONE = "+966568666715", PHONE_TXT = "+966 56 866 6715";
  var ALL_URL = ORIGIN + "/search?q=" + encodeURIComponent("عباية");
  function ic(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + "</svg>"; }
  var I = {
    truck: ic('<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>'),
    back: ic('<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>'),
    ruler: ic('<rect x="2.5" y="7" width="19" height="10" rx="1"/><path d="M6.5 7v4M10.5 7v3M14.5 7v4M18.5 7v3"/>'),
    chat: ic('<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>'),
    phone: ic('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>'),
    pin: ic('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>'),
    search: ic('<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>'),
    spark: ic('<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>'),
    shield: ic('<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
    cal: ic('<rect x="3.5" y="5" width="17" height="15" rx="1"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    check: ic('<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'),
    arrow: ic('<path d="M15 6l-6 6 6 6"/>'),
    card: ic('<rect x="2.5" y="5.5" width="19" height="13" rx="1.5"/><path d="M2.5 9.5h19M6 15h4"/>')
  };
  var HERO_PID = 688754577;   // نجد
  var SWATCH_PID = 839029575; // زخرف
  var LENGTHS = [[50, 140, 149], [52, 150, 154], [54, 155, 159], [56, 160, 164], [58, 165, 169], [60, 170, 190]];
  var LEN_KEY = "sadeel-len";

  /* ---------- لين ---------- */
  window.LIN_CONFIG = Object.assign({
    name: "لين",
    maxTeasers: MOBILE ? 0 : 3,
    freeText: true,
    complements: true,
    sprite: SPRITE
  }, window.LIN_CONFIG || {});
  // لين (≈200KB) ما تنحمل مع الصفحة: بعد ما تكتمل الصفحة أو أول لمسة/تمرير، أيهم أول
  function loadLin() {
    if (document.getElementById("sadeel-lin-js")) return;
    var s = document.createElement("script");
    s.id = "sadeel-lin-js";
    s.src = CDN + "lin.js";
    s.async = true;
    s.onload = linLoaded;
    (document.head || document.documentElement).appendChild(s);
  }
  // بعد ما تتحمل لين: نشيل الزر المؤقت، وفي الجوال نوقف وميض الهالة (يرسم كل فريم ويثقّل التمرير)
  function linLoaded() {
    var n = 0, iv = setInterval(function () {
      var host = document.getElementById("lin-advisor");
      if (host && host.shadowRoot) {
        clearInterval(iv);
        if (MOBILE && !host.shadowRoot.getElementById("sd-lin-lite")) {
          var st = document.createElement("style");
          st.id = "sd-lin-lite";
          st.textContent = ".glow{animation:none!important;opacity:.55}";
          host.shadowRoot.appendChild(st);
        }
        var ph = document.getElementById("sd-linfab");
        if (ph) ph.remove();
      } else if (++n > 100) clearInterval(iv);
    }, 100);
  }
  function whenIdle(fn, ms) {
    function go() { if ("requestIdleCallback" in window) requestIdleCallback(fn, { timeout: 3000 }); else setTimeout(fn, 200); }
    if (document.readyState === "complete") setTimeout(go, ms);
    else window.addEventListener("load", function () { setTimeout(go, ms); });
  }
  if (MOBILE) {
    // الجوال: لين (≈450KB جافاسكربت) ما تشتغل إلا لما العميلة تضغط عليها.
    // نحمّل الملف بهدوء في الخلفية (بدون تشغيل) عشان تفتح بسرعة لما تنضغط
    whenIdle(function () {
      if (document.getElementById("sadeel-lin-js") || document.getElementById("sd-lin-pf")) return;
      var l = document.createElement("link");
      l.id = "sd-lin-pf"; l.rel = "prefetch"; l.as = "script"; l.href = CDN + "lin.js";
      document.head.appendChild(l);
    }, 4000);
  } else whenIdle(loadLin, 1500);
  // الثيم يعيد كتابة style حق <html>، فنحط المتغيرات في <style> خاص فينا
  var LIFT = 0;
  var varsEl = document.createElement("style");
  varsEl.id = "sd-vars";
  function setVars() {
    varsEl.textContent = ':root{--sd-lin-sprite:url("' + SPRITE + '");' + (LIFT > 0 ? "--lin-lift:" + LIFT + "px;" : "") + "}";
    if (!varsEl.parentNode) (document.head || document.documentElement).appendChild(varsEl);
  }
  setVars();

  /* ---------- أدوات ---------- */
  var doc = document;
  function $(s, r) { return (r || doc).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); }
  function el(tag, cls, html) { var e = doc.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function body() { return doc.body; }
  function isPage(c) { return body() && body().classList.contains(c); }
  function linPos(m) {
    var M = ["present", "think", "love", "thumbs", "please", "abaya", "info", "ok", "wait", "wow", "sorry", "confused", "hug", "wave", "yay", "bag", "phone", "laptop", "bye", "thanks"];
    var i = Math.max(0, M.indexOf(m));
    return (i % 5) * 25 + "% " + Math.floor(i / 5) * (100 / 3) + "%";
  }
  function linFace(m) { return '<span class="sd-lin" style="background-position:' + linPos(m) + '" aria-hidden="true"></span>'; }
  function img(url, w) {
    if (!url) return "";
    return String(url).replace(/\/image\/upload\/w_\d+,h_\d+,c_limit,f_auto,q_auto(:best)?\//, "/image/upload/w_" + (w || 900) + ",c_limit,f_auto,q_auto/");
  }
  function lenFor(h) {
    h = Number(h) || 0;
    if (h < LENGTHS[0][1]) return LENGTHS[0][0];
    for (var i = 0; i < LENGTHS.length; i++) if (h >= LENGTHS[i][1] && h <= LENGTHS[i][2]) return LENGTHS[i][0];
    return LENGTHS[LENGTHS.length - 1][0];
  }
  function savedLen() { try { var v = JSON.parse(localStorage.getItem(LEN_KEY) || "null"); return v && v.len ? v : null; } catch (e) { return null; } }
  function saveLen(h, len) { try { localStorage.setItem(LEN_KEY, JSON.stringify({ h: h, len: len, t: Date.now() })); } catch (e) {} }
  function lin() { return window.LIN && typeof window.LIN.open === "function" ? window.LIN : null; }
  function askLin(text, occ) {
    var L = lin();
    if (L) { if (occ && L.start) L.start({ occ: occ }); else if (text && L.ask) L.ask(text); else L.open(); return true; }
    // لين لسه ما تحمّلت: نحمّلها الحين ونفتحها أول ما تجهز (آخر طلب بس)
    loadLin();
    var ph = document.getElementById("sd-linfab");
    if (ph) ph.classList.add("is-loading");
    linPending = { text: text, occ: occ };
    if (!linWait) {
      var t0 = Date.now();
      linWait = setInterval(function () {
        if (lin()) { clearInterval(linWait); linWait = null; var q = linPending; linPending = null; if (q) askLin(q.text, q.occ); }
        else if (Date.now() - t0 > 15000) { clearInterval(linWait); linWait = null; linPending = null; }
      }, 150);
    }
    return true;
  }
  var linPending = null, linWait = null;
  // كاش بسيط في المتصفح (الزيارة الثانية تطلع فورية)
  function cacheGet(k, ttl) { try { var v = JSON.parse(localStorage.getItem(k) || "null"); if (v && Date.now() - v.t < (ttl || 432e5)) return v.d; } catch (e) {} return null; }
  function cacheSet(k, d) { try { localStorage.setItem(k, JSON.stringify({ t: Date.now(), d: d })); } catch (e) {} }
  // مقاس صور البطاقات: مقاس واحد في كل المتجر عشان المتصفح يعيد استخدامها
  var CW = MOBILE ? 480 : 640;
  // صور بطاقات الثيم تجي بعرض 2160 (نص ميجا للصورة). نبدلها قبل ما تنحمل
  function fixCardImg(im) {
    if (!im) return;
    var src = im.getAttribute("src") || "";
    // نعدّل فقط الرابط الكبير حق الثيم (w_..,h_..) — الرابط المعدّل ما يطابق، فما فيه تكرار
    if (/\/image\/upload\/w_\d+,h_\d+,c_limit/.test(src)) im.setAttribute("src", img(src, CW));
    im.dataset.sdSrc = "1";
  }
  function fixCardImgs(root) { $$(".s-product-card-image img", root).forEach(fixCardImg); }
  // صور البطاقات: نبدل الرابط الكبير قبل ما يبدأ تحميله (يشتغل من أول سطر، قبل ما يكتمل بناء الصفحة)
  new MutationObserver(function (muts) {
    for (var i = 0; i < muts.length; i++) {
      var m = muts[i];
      if (m.type === "attributes") {
        if (m.target.tagName === "IMG" && m.target.closest(".s-product-card-image")) fixCardImg(m.target);
        continue;
      }
      var ad = m.addedNodes;
      for (var j = 0; j < ad.length; j++) {
        var n = ad[j];
        if (n.nodeType !== 1) continue;
        if (n.tagName === "IMG") { if (n.closest(".s-product-card-image")) fixCardImg(n); }
        else if (n.querySelector && n.querySelector(".s-product-card-image img")) fixCardImgs(n);
      }
    }
  }).observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
  fixCardImgs();
  var sallaReady = new Promise(function (res) {
    var ok = function () { return window.salla && salla.product && typeof salla.product.fetch === "function"; };
    if (ok()) return res(true);
    var t = setInterval(function () { if (ok()) { clearInterval(t); res(true); } }, 250);
    setTimeout(function () { clearInterval(t); res(ok()); }, 15000);
  });
  var productCache = {};
  function fetchSelected(ids) {
    var key = ids.join(",");
    if (productCache[key]) return productCache[key];
    productCache[key] = sallaReady.then(function (ok) {
      if (!ok) return [];
      return salla.product.fetch({ source: "selected", source_value: ids }).then(function (r) { return (r && r.data) || []; });
    }).catch(function () { return []; });
    return productCache[key];
  }
  function fetchCategory(id) {
    var key = "c" + id;
    if (productCache[key]) return productCache[key];
    productCache[key] = sallaReady.then(function (ok) {
      if (!ok) return [];
      return salla.product.fetch({ source: "categories", source_value: [id] }).then(function (r) { return (r && r.data) || []; });
    }).catch(function () { return []; });
    return productCache[key];
  }
  function priceNum(p) {
    var v = p && p.price;
    if (v && typeof v === "object") v = v.amount;
    return Math.round(Number(v) || 0);
  }
  function latin(s) { return String(s).replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }).replace(/٫/g, ".").replace(/٬/g, ""); }
  function splitName(n) {
    var s = String(n || "").trim(), i = s.indexOf(" · ");
    return i > 0 ? [s.slice(0, i).trim(), s.slice(i + 3).trim()] : [s, ""];
  }
  var MK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 7h18v10H3z"/><path d="M7 7v4M11 7v6M15 7v4M19 7v6"/></svg>';
  function mk(n, t) { return '<div class="sd-mk">' + MK_ICON + "<b>" + n + "</b><span>" + esc(t) + "</span></div>"; }

  /* ---------- الهيدر ---------- */
  function wordmark(target, cls) {
    if (!target || target.classList.contains("sd-has-word")) return;
    var im = $("img", target);
    if (im && !/placeholder/.test(im.getAttribute("src") || "")) return; // لو انرفع لوقو حقيقي نخليه
    target.classList.add("sd-has-word");
    target.appendChild(el("span", "sd-word " + (cls || ""), "<b>سَديل</b><small>SADEEL · عبايات</small>"));
  }
  function enhanceHeader() {
    wordmark($(".site-header__brand"));
    var topInner = $(".site-header__topnav-inner");
    if (topInner && !$(".sd-strip", topInner)) {
      var msgs = ["عبايات سودا لكل مشوار", "أطوال من 50 لين 60", "لين تساعدك تختارين"];
      var strip = el("div", "sd-strip", msgs.map(function (m) { return "<span>" + m + "</span>"; }).join("<i></i>"));
      topInner.insertBefore(strip, topInner.firstChild);
    }
    var actions = $(".site-header__actions");
    if (actions && !$(".sd-askl", actions)) {
      var b = el("button", "sd-askl", '<span>اسألي لين</span><span class="sd-av">' + linFace("wave") + "</span>");
      b.type = "button";
      b.setAttribute("aria-label", "اسألي لين، مستشارة العبايات");
      b.addEventListener("click", function () { if (!askLin()) location.href = OCC[0].url; });
      actions.insertBefore(b, actions.firstChild);
    }
    // تمييز التصنيف الحالي
    var path = decodeURIComponent(location.pathname);
    $$(".site-header__mainmenu .main-menu > li").forEach(function (li) {
      var a = $("a", li), on = false;
      if (a) { try { on = decodeURIComponent(new URL(a.href).pathname) === path; } catch (e) {} }
      li.classList.toggle("is-current", on);
    });
  }

  /* ---------- الفوتر ---------- */
  function enhanceFooter() {
    var f = $("footer.store-footer");
    if (!f) return;
    f.classList.add("sd-footer");
    wordmark($(".store-footer__logo", f));
    var desc = $(".store-footer__desc", f);
    if (desc && /^\s*سَديل\s*SADEEL\s*$/.test(desc.textContent)) {
      desc.textContent = "عبايات سودا بقصّات وتفاصيل مختارة لكل مشوار: دوام، عزيمة، زواج، تخرّج، وعمرة. ولين، مستشارتك، تختار معك العباية والطول المناسب.";
    }
    // شريط الضمانات
    var inner = $(".store-footer__inner", f);
    if (inner && !$(".sd-ftrust", f)) {
      var items = [
        [I.truck, "نوصل لكل مدن المملكة", "الشحن من جدة", pageUrl(255296139)],
        [I.back, "استبدال واسترجاع خلال 5 أيام", "بشروط واضحة", pageUrl(1590441823)],
        [I.ruler, "أطوال من 50 لين 60", "مع حاسبة المقاس", pageUrl(1495048596)],
        [I.chat, "لين تساعدك تختارين", "اسأليها بكلامك", "#lin"]
      ];
      var t = el("div", "sd-ftrust", '<div class="sd-wrap">' + items.map(function (x) {
        return '<a href="' + esc(x[3]) + '"' + (x[3] === "#lin" ? " data-lin" : "") + '><span class="sd-ftrust__i">' + x[0] + "</span><span><b>" + x[1] + "</b><small>" + x[2] + "</small></span></a>";
      }).join("") + "</div>");
      inner.parentNode.insertBefore(t, inner);
      var la = $("[data-lin]", t);
      if (la) la.addEventListener("click", function (e) { e.preventDefault(); askLin(); });
    }
    var grid = $(".store-footer__inner > .container", f);
    var brand = $(".store-footer__brand", f);
    if (brand && !$(".sd-flin", brand)) {
      var b = el("button", "sd-flin", '<span class="sd-av">' + linFace("wave") + "</span><span>محتارة؟ اسألي لين</span>");
      b.type = "button";
      b.addEventListener("click", function () { askLin(); });
      var after = $(".store-footer__desc", brand);
      if (after && after.nextSibling) brand.insertBefore(b, after.nextSibling); else brand.appendChild(b);
    }
    if (grid && !$(".sd-fcats", grid)) {
      var c = el("div", "sd-fcats", "<h3>تسوّقي حسب المشوار</h3><ul>" + OCC.map(function (o) {
        return '<li><a href="' + esc(o.url) + '">' + esc(o.full) + "</a></li>";
      }).join("") + '<li><a href="' + esc(ALL_URL) + '">كل العبايات</a></li></ul>');
      grid.insertBefore(c, $(".store-footer__links", grid) || null);
    }
    var lh = $(".store-footer__links h3", f);
    if (lh && /روابط مهمة/.test(lh.textContent)) lh.textContent = "مساعدة ومعلومات";
    var ch = $(".store-footer__contact-list h3", f);
    if (ch && /تواصل معنا/.test(ch.textContent)) ch.textContent = "تواصلي معنا";
    var contact = $(".store-footer__contact-list", f);
    if (contact && !$(".sd-fcity", contact)) {
      contact.appendChild(el("p", "sd-fcity", I.pin + "<span>جدة، المملكة العربية السعودية</span>"));
    }
  }

  /* ---------- بطاقات المنتجات ---------- */
  function enhanceCards(root) {
    $$(".s-product-card-entry", root).forEach(function (card) {
      if (card.dataset.sdCard === "1") return;
      var a = $(".s-product-card-content-title a", card);
      if (!a) return;
      var parts = splitName(a.textContent);
      if (parts[1]) a.innerHTML = '<span class="sd-n">' + esc(parts[0]) + '</span><span class="sd-f">' + esc(parts[1]) + "</span>";
      var imgBox = $(".s-product-card-image", card), price = $(".s-product-card-price", card);
      if (imgBox && price && !$(".sd-tag", imgBox)) {
        var num = latin(price.textContent || "").replace(/[^\d.]/g, "").replace(/\.0+$/, "");
        var old = $(".before-price, .line-through, s", price);
        if (num) {
          var tag = el("span", "sd-tag", '<i></i><b>' + esc(num) + '</b><i class="sicon-sar"></i>');
          if (old) tag.setAttribute("data-sale", "1");
          imgBox.appendChild(tag);
          if (!old) card.classList.add("sd-tagged");
        }
      }
      fixCardImg($(".s-product-card-image img", card));
      quickAddGuard(card);
      card.dataset.sdCard = "1";
    });
  }

  /* إضافة سريعة من البطاقة: نسأل عن الطول أول بدل ما سلة تختار طول تلقائي */
  var optCache = {};
  function productOptions(id) {
    if (optCache[id]) return optCache[id];
    optCache[id] = sallaReady.then(function () {
      return salla.product.fetchOptions([Number(id)]).then(function (r) {
        var p = r && r.data && r.data[0];
        return (p && p.options) || [];
      });
    }).catch(function () { delete optCache[id]; return null; });
    return optCache[id];
  }
  function quickAddGuard(card) {
    var m = (card.id || "").match(/(\d+)$/);
    if (!m) return;
    var pid = m[1];
    var footer = $(".s-product-card-content-footer", card);
    if (!footer || footer.dataset.sdGuard) return;
    footer.dataset.sdGuard = "1";
    footer.addEventListener("click", function (e) {
      var addBtn = e.target.closest && e.target.closest("salla-add-product-button");
      if (!addBtn) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      openQuickPick(card, pid);
    }, true);
  }
  function openQuickPick(card, pid) {
    var box = $(".s-product-card-image, .sd-pc__im", card);
    if (!box) return;
    var old = $(".sd-qpick", box);
    if (old) { old.remove(); return; }
    $$(".sd-qpick").forEach(function (x) { x.remove(); });
    var pick = el("div", "sd-qpick", '<div class="sd-qpick__h"><b>اختاري الطول</b><button type="button" class="sd-qpick__x" aria-label="إغلاق">×</button></div><div class="sd-qpick__body"><span class="sd-qpick__load">لحظة…</span></div>');
    box.appendChild(pick);
    $(".sd-qpick__x", pick).addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); pick.remove(); });
    pick.addEventListener("click", function (e) { e.stopPropagation(); });
    productOptions(pid).then(function (opts) {
      var bodyEl = $(".sd-qpick__body", pick);
      var link = ($(".s-product-card-content-title a, .sd-pc__name", card) || {}).href;
      if (opts === null) { location.href = link || location.href; return; }
      var sizeOpt = (opts || []).filter(function (o) { return /الطول|المقاس|size/i.test(o.name || ""); })[0];
      var others = (opts || []).filter(function (o) { return o !== sizeOpt && o.required; });
      if (others.length) { location.href = link; return; }
      if (!sizeOpt) { addToCart(pid, {}, pick); return; }
      var sv = savedLen();
      bodyEl.innerHTML = '<div class="sd-sizes">' + (sizeOpt.details || []).map(function (d) {
        var out = d.is_out || d.is_out_of_stock || d.out_of_stock;
        var n = latin(d.name || "").replace(/[^\d]/g, "") || esc(d.name);
        return '<button type="button" data-len="' + n + '" data-oid="' + sizeOpt.id + '" data-did="' + d.id + '"' + (out ? " disabled title=\"نفد\"" : "") + (sv && String(sv.len) === n ? ' class="is-saved"' : "") + ">" + n + "</button>";
      }).join("") + "</div>" + '<small class="sd-qpick__note">' + (sv ? "مقاسك المحفوظ " + sv.len + " · " : "ما تعرفين رقمك؟ ") + '<button type="button" data-qcalc>احسبيه</button></small>';
      var qbox = $(".sd-sizes", bodyEl);
      $("[data-qcalc]", bodyEl).addEventListener("click", function (e) {
        e.preventDefault();
        openCalc({ verb: "أضيفيها بطول", avail: availIn(qbox), pick: function (len) { pickLen(len, false, qbox); } });
      });
      $$("button[data-did]", bodyEl).forEach(function (b) {
        b.addEventListener("click", function (e) {
          e.preventDefault();
          var o = {}; o[b.getAttribute("data-oid")] = Number(b.getAttribute("data-did"));
          $$("button[data-did]", bodyEl).forEach(function (x) { x.classList.toggle("is-on", x === b); });
          addToCart(pid, o, pick);
        });
      });
    });
  }
  function addToCart(pid, options, pick) {
    var bodyEl = $(".sd-qpick__body", pick);
    sallaReady.then(function () {
      return salla.cart.addItem({ id: Number(pid), quantity: 1, options: options });
    }).then(function () {
      bodyEl.innerHTML = '<span class="sd-qpick__ok">انضافت لسلتك ✓</span>';
      setTimeout(function () { pick.remove(); }, 1600);
    }).catch(function () {
      bodyEl.innerHTML = '<span class="sd-qpick__load">ما زبطت الإضافة، جربي من صفحة العباية.</span>';
    });
  }

  /* ---------- العناوين ---------- */
  function enhanceTitles() {
    $$(".s-block--latest-products .s-block__title").forEach(function (t) {
      if (t.dataset.sd) return;
      t.dataset.sd = "1";
      t.insertBefore(el("div", "", mk("03", "وصلت جديد")), t.firstChild);
      var h = $("h2", t);
      if (h && /أحدث المنتجات/.test(h.textContent)) h.textContent = "آخر القصّات اللي وصلتنا";
    });
  }

  /* ---------- الرئيسية ---------- */
  function heroHTML() {
    var chips = OCC.map(function (o) { return '<button type="button" class="sd-chip" data-occ="' + o.k + '" data-url="' + esc(o.url) + '">' + o.t + "</button>"; }).join("");
    return '<div class="sd-wrap">' +
      '<div class="sd-hero__txt">' +
        mk("01", "عبايات سودا، ودليلتك لين") +
        "<h1><span>قولي لي وين رايحة،</span><span>وعلينا العباية.</span></h1>" +
        '<p class="sd-hero__lead">قصّات سودا بأطوال من 50 لين 60. و«لين»، مستشارتك، تختار لك العبايات اللي تناسب مشوارك وميزانيتك، وتقول لك ليش اختارتها.</p>' +
        '<div class="sd-hero__cta"><a class="sd-btn" href="#sd-shelf" data-go-shelf>تسوّقي العبايات</a><button type="button" class="sd-btn sd-btn--ghost" data-hero-lin><span class="sd-av">' + linFace("wave") + "</span>اسألي لين</button></div>" +
        '<div class="sd-lincard sd-stitch">' +
          '<div class="sd-lincard__face">' + linFace("wave") + "</div>" +
          '<div class="sd-lincard__who"><b>لين · مستشارتك</b><span>هلا والله! وين المشوار؟</span></div>' +
          '<div class="sd-chips">' + chips + "</div>" +
          '<div class="sd-orl">أو اكتبي بكلامك</div>' +
          '<form class="sd-freeq"><label for="sdq" class="sd-sr">اكتبي طلبك للين</label><input id="sdq" class="sd-in" autocomplete="off" placeholder="' + (MOBILE ? "مثلاً: عزيمة، طولي 160" : "مثلاً: حفلة تخرّج، أبغى شي فخم مو لامع، طولي 160") + '"><button class="sd-btn" style="white-space:nowrap">دوّري لي</button></form>' +
        "</div>" +
      "</div>" +
      '<div class="sd-piece"><div class="sd-piece__in">' +
        '<div class="sd-vtape" aria-hidden="true"></div>' +
        '<div class="sd-vtape-n" aria-hidden="true"><span>0</span><span>30</span><span>60</span><span>90</span><span>120</span><span>150</span></div>' +
        '<div class="sd-frame"><a class="sd-frame__ph" data-hero-link href="' + esc(OCC[2].url) + '"><img data-hero-img alt="عباية نجد من سَديل" fetchpriority="high" decoding="async"></a><span class="sd-frame__cut" aria-hidden="true"></span><span class="sd-notch sd-notch--t" aria-hidden="true"></span><span class="sd-notch sd-notch--b" aria-hidden="true"></span></div>' +
        '<span class="sd-thread" aria-hidden="true"></span>' +
        '<a class="sd-htag" data-hero-link href="' + esc(OCC[2].url) + '"><span class="sd-tag"><i></i><span><strong data-hero-name>نجد</strong><em data-hero-price></em></span></span></a>' +
        '<span class="sd-slip" style="right:-24px;top:170px;--r:2deg;animation-delay:1.3s">قصّة بشت تنسدل</span>' +
        '<span class="sd-slip" style="right:-14px;top:430px;--r:-2deg;animation-delay:1.5s">تطريز ناعم على الأطراف</span>' +
        '<div class="sd-swatch"><img class="sd-pinked" data-swatch-img alt="تفصيلة تطريز"><span>تفصيلة التطريز</span></div>' +
      "</div></div>" +
    "</div>";
  }
  var PERKS = [
    [I.truck, "نوصل لكل مدن المملكة", "الشحن من جدة، والتكلفة تطلع لك قبل الدفع", 255296139],
    [I.back, "استبدال واسترجاع خلال 5 أيام", "وإذا فيه عيب أو غلط منّا نعوضك", 1590441823],
    [I.ruler, "أطوال من 50 لين 60", "وحاسبة تطلع لك رقم عبايتك من طولك", 1495048596],
    [I.card, "ادفعي بالطريقة اللي تناسبك", "مدى، فيزا وماستركارد، وApple Pay", 255296139]
  ];
  function perksHTML() {
    return '<div class="sd-wrap">' +
      '<div class="sd-head"><div>' + mk("04", "ليش سَديل؟") + '<h2 class="sd-h2">تسوّقي وانتي مرتاحة</h2></div></div>' +
      '<div class="sd-perks">' + PERKS.map(function (p) {
        return '<a class="sd-perk" href="' + esc(pageUrl(p[3])) + '"><span class="sd-perk__i">' + p[0] + "</span><b>" + p[1] + "</b><small>" + p[2] + "</small></a>";
      }).join("") + "</div></div>";
  }
  function occHTML() {
    return '<div class="sd-wrap">' +
      '<div class="sd-head"><div>' + mk("02", "وين رايحة؟") + '<h2 class="sd-h2">خمسة مشاوير، ولكل مشوار قصّة</h2></div><a class="sd-more" href="' + esc(OCC[0].url) + '">تصفحي العبايات</a></div>' +
      '<div class="sd-occs">' + OCC.map(function (o, i) {
        return '<a class="sd-occ sd-reveal" style="transition-delay:' + i * 70 + 'ms" href="' + esc(o.url) + '">' +
          '<span class="sd-occ__im"><img class="sd-pinked" data-occ-img="' + o.id + '" alt="' + esc(o.full) + '" loading="lazy"></span>' +
          '<span class="sd-occ__r1"><b>' + o.t + '</b><span data-occ-n="' + o.id + '"></span></span>' +
          '<span class="sd-occ__nt">' + o.nt + "</span></a>";
      }).join("") + "</div></div>";
  }
  function sizerHTML() {
    var ticks = [145, 150, 155, 160, 165, 170, 175, 180].map(function (c) { return "<span>" + c + "</span>"; }).join("");
    return '<div class="sd-wrap">' +
      '<div class="sd-sizer__head"><div style="max-width:620px;display:flex;flex-direction:column;gap:14px">' + mk("05", "المقاس") +
        '<h2 class="sd-h2">مقاسك بالطول، مو بالحرف</h2><p>حرّكي المؤشر على المتر لين طولك، ونقول لك رقم عبايتك. نحفظه لك، وتلقينه جاهز في صفحة كل عباية.</p></div>' +
        '<div style="display:flex;align-items:flex-end;gap:6px"><div class="sd-bubble">مو متأكدة؟ قيسي من أعلى الكتف لين الكعب، أو قولي لي طولك وأحسبها لك.</div><div class="sd-sizer__lin">' + linFace("think") + "</div></div></div>" +
      '<div class="sd-tape"><div class="sd-tape__ticks">' + ticks + '</div><div class="sd-tape__pin" data-pin><span><b data-cm>160</b> سم</span></div><label for="sdh" class="sd-sr">طولك بالسنتيمتر</label><input type="range" id="sdh" min="145" max="180" step="1" value="160"></div>' +
      '<div class="sd-tape-res"><div><span>طولك <b class="sd-m" data-hout>160</b> سم، عبايتك</span><b class="sd-big" data-lout>56</b><span>· مع الكعب: <b class="sd-m" data-lheel>58</b></span></div>' +
        '<button type="button" class="sd-btn sd-btn--dark" data-save>احفظي مقاسي <span class="sd-m" data-lbtn>56</span></button></div>' +
    "</div>";
  }
  function linbandHTML() {
    return '<div class="sd-sadu" aria-hidden="true"></div><div class="sd-wrap">' +
      '<div class="sd-linband__face">' + linFace("abaya") + "</div>" +
      '<div class="sd-linband__txt">' + mk("06", "لين، مستشارتك") +
        "<h2>محتارة؟ لين تختار معك.</h2>" +
        "<p>قولي لها وين رايحة وكم ميزانيتك وطولك، وتطلع لك العبايات اللي تناسبك من تشكيلتنا، مع سبب كل اختيار. وتقدرين تضيفين للسلة من المحادثة نفسها.</p>" +
        "<ul><li>تفهم كلامك العادي</li><li>تحسب طولك</li><li>تقارن بين القصّات</li><li>تضيف للسلة</li></ul>" +
        '<button type="button" class="sd-btn" data-lin-open>كلّمي لين</button>' +
      "</div></div>";
  }
  function updateSizer(sec, h) {
    h = Number(h);
    var len = lenFor(h), heel = Math.min(60, len + 2);
    var range = $("#sdh", sec), pin = $("[data-pin]", sec);
    var pct = (h - Number(range.min)) / (Number(range.max) - Number(range.min)) * 96 + 2;
    pin.style.left = pct + "%";
    $("[data-cm]", sec).textContent = h;
    $("[data-hout]", sec).textContent = h;
    $("[data-lout]", sec).textContent = len;
    $("[data-lheel]", sec).textContent = heel;
    $("[data-lbtn]", sec).textContent = len;
  }
  // صورة وعدد لكل مشوار: نفس الصورة في الرئيسية والقائمة (المتصفح يحملها مرة وحدة)
  var THUMBS = cacheGet("sd-thumbs"), thumbsP = null;
  function occThumbs() {
    if (THUMBS) return Promise.resolve(THUMBS);
    if (thumbsP) return thumbsP;
    thumbsP = Promise.all(OCC.map(function (o) {
      return fetchCategory(o.id).then(function (list) {
        var p = list[Math.min(1, list.length - 1)];
        return [o.id, p && p.image ? { src: img(p.image.url, CW), n: list.length } : null];
      }, function () { return [o.id, null]; });
    })).then(function (rows) {
      var m = {};
      rows.forEach(function (r) { if (r[1]) m[r[0]] = r[1]; });
      if (Object.keys(m).length) { THUMBS = m; cacheSet("sd-thumbs", m); }
      thumbsP = null;
      return m;
    });
    return thumbsP;
  }
  function whenNear(node, fn, margin) {
    if (!("IntersectionObserver" in window)) { fn(); return; }
    var io2 = new IntersectionObserver(function (es) {
      if (es.some(function (e) { return e.isIntersecting; })) { io2.disconnect(); fn(); }
    }, { rootMargin: margin || "400px 0px" });
    io2.observe(node);
  }
  function buildHome() {
    var main = $("#main-content");
    if (!main || $("#sd-home", main)) return;
    var wrap = el("div", "");
    wrap.id = "sd-home";
    wrap.setAttribute("data-sd-home", "1");

    var hero = el("section", "sd-hero sd-grid");
    hero.innerHTML = heroHTML();
    var ticker = el("div", "sd-ticker");
    ticker.setAttribute("aria-hidden", "true");
    var tk = ["وين رايحة؟", "دوام", "عزيمة", "زواج", "عمرة", "تخرّج", "سفر", "قصّات سودا", "أطوال من 50 لين 60", "لين تختار معك"].map(function (t) { return "<span>" + t + "</span>"; }).join("");
    ticker.innerHTML = '<div class="sd-ticker__tr">' + tk + tk + "</div>";
    var occ = el("section", "sd-sec");
    occ.id = "sd-occ-sec";
    occ.innerHTML = occHTML();
    wrap.appendChild(hero);
    wrap.appendChild(ticker);
    wrap.appendChild(occ);
    var shelf = el("section", "sd-sec sd-shelf");
    shelf.id = "sd-shelf";
    shelf.innerHTML = shelfHTML();
    wrap.appendChild(shelf);

    var latest = $(".s-block--latest-products", main);
    if (latest) main.insertBefore(wrap, latest);
    else main.insertBefore(wrap, main.firstChild);

    var sizer = el("section", "sd-sec sd-sizer");
    sizer.id = "sd-sizer";
    sizer.setAttribute("data-sd-home", "1");
    sizer.innerHTML = sizerHTML();
    var band = el("section", "sd-linband");
    band.setAttribute("data-sd-home", "1");
    band.innerHTML = linbandHTML();
    var perks = el("section", "sd-sec sd-perksec");
    perks.setAttribute("data-sd-home", "1");
    perks.innerHTML = perksHTML();
    var after = latest || wrap;
    after.parentNode.insertBefore(band, after.nextSibling);
    after.parentNode.insertBefore(sizer, after.nextSibling);
    after.parentNode.insertBefore(perks, after.nextSibling);

    // الأحداث
    $$("[data-occ]", hero).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-occ]", hero).forEach(function (x) { x.classList.toggle("is-on", x === b); });
        if (!askLin(null, b.getAttribute("data-occ"))) location.href = b.getAttribute("data-url");
      });
    });
    $("[data-go-shelf]", hero).addEventListener("click", function (e) {
      e.preventDefault();
      var t = $("#sd-occ-sec") || $("#sd-shelf");
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    $("[data-hero-lin]", hero).addEventListener("click", function () { askLin(); });
    $(".sd-freeq", hero).addEventListener("submit", function (e) {
      e.preventDefault();
      var q = ($("#sdq", hero).value || "").trim();
      if (!q) { $("#sdq", hero).focus(); return; }
      if (!askLin(q)) location.href = ORIGIN + "/search?q=" + encodeURIComponent(q);
    });
    $("[data-lin-open]", band).addEventListener("click", function () { if (!askLin()) location.href = OCC[0].url; });

    var range = $("#sdh", sizer), sv = savedLen();
    if (sv && sv.h) range.value = Math.min(180, Math.max(145, sv.h));
    updateSizer(sizer, range.value);
    range.addEventListener("input", function () { updateSizer(sizer, range.value); });
    $("[data-save]", sizer).addEventListener("click", function () {
      var h = Number(range.value), len = lenFor(h);
      saveLen(h, len);
      var b = this;
      b.innerHTML = "حفظناه ✓ <span class=\"sd-m\">" + len + "</span>";
      setTimeout(function () { b.innerHTML = 'احفظي مقاسي <span class="sd-m" data-lbtn>' + lenFor(range.value) + "</span>"; }, 2200);
    });

    // الصور والأسعار من المتجر
    fetchSelected([HERO_PID, SWATCH_PID]).then(function (list) {
      var hp = list.filter(function (p) { return Number(p.id) === HERO_PID; })[0] || list[0];
      var sp = list.filter(function (p) { return Number(p.id) === SWATCH_PID; })[0] || list[1] || hp;
      if (hp) {
        var hi = $("[data-hero-img]", hero);
        var hs = img(hp.image && hp.image.url, MOBILE ? 800 : 1000);
        if (hi.getAttribute("src") !== hs) hi.src = hs;
        cacheSet("sd-hero", { src: hs, name: hp.name, price: priceNum(hp), url: hp.url });
        var nm = splitName(hp.name);
        $("[data-hero-name]", hero).textContent = nm[0];
        $("[data-hero-price]", hero).textContent = priceNum(hp) + " ر.س";
        $$("[data-hero-link]", hero).forEach(function (a) { if (hp.url) a.href = hp.url; });
      }
      if (sp && !MOBILE) $("[data-swatch-img]", hero).src = img(sp.image && sp.image.url, 400);
    });
    // صورة الهيرو تبدأ تحميل فورًا: من الكاش، وإلا الصورة المعروفة لعباية «نجد»
    var hc = cacheGet("sd-hero", 6048e5) || { src: "https://res.cloudinary.com/duwdjzges/image/upload/w_" + (MOBILE ? 800 : 1000) + ",c_limit,f_auto,q_auto/v1778396396/products/ase2xvsy4nd2gmlhd5o1.jpg", name: "نجد", price: 149, url: "" };
    if (hc && hc.src) {
      $("[data-hero-img]", hero).src = hc.src;
      var hn = splitName(hc.name);
      $("[data-hero-name]", hero).textContent = hn[0];
      $("[data-hero-price]", hero).textContent = hc.price + " ر.س";
      $$("[data-hero-link]", hero).forEach(function (a) { if (hc.url) a.href = hc.url; });
    }
    // صور المشاوير: من الكاش (12 ساعة)، وإلا نجيبها لما يقرب القسم من الشاشة
    whenNear(occ, function () {
      occThumbs().then(function (m) {
        OCC.forEach(function (o) {
          var t = m[o.id]; if (!t) return;
          var i = $('[data-occ-img="' + o.id + '"]', occ), n = $('[data-occ-n="' + o.id + '"]', occ);
          if (i && t.src && i.getAttribute("src") !== t.src) i.src = t.src;
          if (n && t.n) n.textContent = t.n >= 15 ? "+15 قصّة" : t.n + " قصّة";
        });
      });
    }, "600px 0px");
    whenNear(shelf, function () { initShelf(shelf); }, "700px");
    reveal(wrap);
  }

  /* ---------- رفّ المشاوير: بدل قائمة «أحدث المنتجات» الطويلة ---------- */
  var SHELF = [{ k: "new", t: "وصل جديد", all: "شوفي كل العبايات", url: ORIGIN + "/search?q=" + encodeURIComponent("عباية") }].concat(OCC.map(function (o) {
    return { k: o.k, t: o.t, id: o.id, all: "شوفي كل " + o.full, url: o.url };
  }));
  var SHELF_N = 8;
  function fetchLatest() {
    if (productCache.latest) return productCache.latest;
    productCache.latest = sallaReady.then(function (ok) {
      if (!ok) return [];
      return salla.product.fetch({ source: "latest" }).then(function (r) { return (r && r.data) || []; });
    }).catch(function () { delete productCache.latest; return []; });
    return productCache.latest;
  }
  function shelfHTML() {
    return '<div class="sd-wrap">' +
      '<div class="sd-head"><div>' + mk("03", "تسوّقي حسب المشوار") + '<h2 class="sd-h2">اختاري مشوارك، ونطلّع لك قصّاته</h2></div></div>' +
      '<div class="sd-tabs" role="tablist" aria-label="المشاوير">' + SHELF.map(function (t, i) {
        return '<button type="button" role="tab" id="sdt-' + t.k + '" data-tab="' + t.k + '" aria-controls="sd-shelf-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + t.t + "</button>";
      }).join("") + "</div>" +
      '<div class="sd-shelf__panel" id="sd-shelf-panel" role="tabpanel" aria-labelledby="sdt-new" aria-live="polite">' +
        '<div class="sd-shelf__grid"></div>' +
        '<div class="sd-shelf__foot"><a class="sd-btn sd-btn--ghost" data-all href="#"></a></div>' +
      "</div></div>";
  }
  function pcardHTML(p) {
    var nm = splitName(p.name), price = priceNum(p), reg = Math.round(Number(p.regular_price) || 0);
    var sale = p.is_on_sale && reg > price, out = !!p.is_out_of_stock;
    var u = esc(p.url || "#");
    return '<article class="sd-pc" id="sd-pc-' + p.id + '">' +
      '<div class="sd-pc__im"><a href="' + u + '" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" alt="" src="' + esc(img(p.image && p.image.url, CW)) + '"></a>' +
        '<span class="sd-tag"' + (sale ? ' data-sale="1"' : "") + "><i></i>" + (sale ? "<s>" + reg + "</s>" : "") + "<b>" + price + '</b><i class="sicon-sar"></i></span>' +
        (out ? '<span class="sd-pc__out">نفدت</span>' : "") + "</div>" +
      '<div class="sd-pc__tx"><a class="sd-pc__name" href="' + u + '"><span class="sd-n">' + esc(nm[0]) + "</span>" + (nm[1] ? '<span class="sd-f">' + esc(nm[1]) + "</span>" : "") + "</a>" +
        (p.subtitle ? '<p class="sd-pc__sub">' + esc(p.subtitle) + "</p>" : "") +
        '<button type="button" class="sd-pc__add"' + (out ? " disabled" : "") + ">" + (out ? "نفدت الكمية" : "أضيفيها للسلة") + "</button></div>" +
    "</article>";
  }
  function initShelf(sec) {
    var tabs = $$("[role=tab]", sec), grid = $(".sd-shelf__grid", sec), all = $("[data-all]", sec), panel = $("#sd-shelf-panel", sec);
    var cur = null;
    function show(k, focus, user) {
      var t = SHELF.filter(function (x) { return x.k === k; })[0] || SHELF[0];
      cur = t.k;
      tabs.forEach(function (b) {
        var on = b.getAttribute("data-tab") === t.k;
        b.setAttribute("aria-selected", on ? "true" : "false");
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus({ preventScroll: true });
        if (on && user) {
          var row = b.parentNode, br = b.getBoundingClientRect(), rr = row.getBoundingClientRect();
          if (br.left < rr.left || br.right > rr.right) row.scrollBy({ left: br.left < rr.left ? br.left - rr.left - 16 : br.right - rr.right + 16, behavior: "smooth" });
        }
      });
      panel.setAttribute("aria-labelledby", "sdt-" + t.k);
      all.textContent = t.all;
      all.href = t.url;
      grid.classList.add("is-loading");
      (t.k === "new" ? fetchLatest() : fetchCategory(t.id)).then(function (list) {
        if (cur !== t.k) return;
        list = (list || []).slice(0, SHELF_N);
        grid.innerHTML = list.length ? list.map(pcardHTML).join("") : '<p class="sd-shelf__empty">لحظة، نجهّز القصّات…</p>';
        grid.scrollLeft = 0;
        grid.classList.remove("is-loading");
        $$(".sd-pc", grid).forEach(function (card) {
          var add = $(".sd-pc__add", card);
          var pid = card.id.replace("sd-pc-", "");
          if (add && !add.disabled) add.addEventListener("click", function () { openQuickPick(card, pid); });
        });
        if (list.length) doc.documentElement.classList.add("sd-shelf-on");
        else doc.documentElement.classList.add("sd-noshelf");
      });
    }
    tabs.forEach(function (b, i) {
      b.addEventListener("click", function () { show(b.getAttribute("data-tab"), false, true); });
      b.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowLeft" ? 1 : e.key === "ArrowRight" ? -1 : 0; // RTL
        if (e.key === "Home") d = -i; if (e.key === "End") d = tabs.length - 1 - i;
        if (!d) return;
        e.preventDefault();
        var n = tabs[(i + d + tabs.length) % tabs.length];
        show(n.getAttribute("data-tab"), true, true);
      });
    });
    show("new");
  }

  /* ---------- صفحة التصنيف ---------- */
  function enhanceCategory() {
    var h1 = $("#main-content > .container > h1, #main-content h1");
    if (!h1 || h1.dataset.sd) return;
    var path = decodeURIComponent(location.pathname), o = null;
    OCC.forEach(function (x) { if (path.indexOf("/c" + x.id) !== -1) o = x; });
    h1.dataset.sd = "1";
    if (!o) return;
    var box = el("div", "sd-cathead");
    box.innerHTML = mk(String(OCC.indexOf(o) + 1).padStart(2, "0"), "مشوار: " + o.t);
    h1.parentNode.insertBefore(box, h1);
    box.appendChild(h1);
    box.appendChild(el("p", "", o.nt + ". محتارة بينها؟ لين تقارن لك وتختار على طولك وميزانيتك."));
  }

  /* ---------- صفحة المنتج ---------- */
  function enhanceProduct() {
    var mc = $(".main-content") || $("#main-content");
    if (!mc) return;
    var h1 = $("h1", mc);
    if (h1 && !h1.dataset.sd) {
      var parts = splitName(h1.textContent);
      if (parts[1]) { h1.innerHTML = '<span class="sd-n">' + esc(parts[0]) + '</span><span class="sd-f">' + esc(parts[1]) + "</span>"; }
      h1.dataset.sd = "1";
    }
    // جدول الأطوال في الوصف صار مكرر (عندنا أزرار الطول + جدول المقاسات المنبثق)، فنخفيه
    $$("article.article--main h3", mc).forEach(function (h3) {
      if (!/اختاري طولك/.test(h3.textContent) || h3.classList.contains("sd-hide")) return;
      h3.classList.add("sd-hide");
      var n = h3.nextElementSibling;
      while (n && n.tagName !== "H3") { n.classList.add("sd-hide"); n = n.nextElementSibling; }
    });
    // الجوال: الوصف الطويل يتطوى عشان الطول وزر السلة يطلعون بدري
    var art = $("article.article--main", mc);
    if (MOBILE && art && !art.dataset.sdClamp && art.scrollHeight > 420) {
      art.dataset.sdClamp = "1";
      art.classList.add("sd-clamp");
      var more = el("button", "sd-more-btn", "اقرئي التفاصيل كاملة");
      more.type = "button";
      more.addEventListener("click", function () {
        var open = art.classList.toggle("is-open");
        more.textContent = open ? "اختصري التفاصيل" : "اقرئي التفاصيل كاملة";
      });
      art.parentNode.insertBefore(more, art.nextSibling);
    }
    // زر لين
    var form = $("form.product-form", mc);
    if (form && !$(".sd-pask", mc)) {
      var nm = h1 ? ($(".sd-n", h1) || h1).textContent.trim() : "";
      var btn = el("button", "sd-pask", '<span class="sd-av">' + linFace("abaya") + '</span><span><b>محتارة في الطول أو تبين رأي؟</b><span>اسألي لين عن «' + esc(nm) + '» وتقول لك إذا تناسب مشوارك.</span></span>');
      btn.type = "button";
      btn.addEventListener("click", function () { askLin("وش رأيك في " + nm + "؟"); });
      form.parentNode.insertBefore(btn, form.nextSibling);
    }
    if (form && !$(".sd-pperks", mc)) {
      var pk = el("ul", "sd-pperks", [PERKS[0], PERKS[1], PERKS[3]].map(function (p) {
        return '<li><a href="' + esc(pageUrl(p[3])) + '"><span class="sd-perk__i">' + p[0] + "</span><span><b>" + p[1] + "</b><small>" + p[2] + "</small></span></a></li>";
      }).join(""));
      var ref = $(".sd-pask", mc);
      (ref || form).parentNode.insertBefore(pk, (ref || form).nextSibling);
    }
  }
  /* ---------- نافذة منبثقة (جدول المقاسات + حاسبة المقاس) ---------- */
  var IC_RULER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="2.5" y="7" width="19" height="10" rx="1"/><path d="M6.5 7v4M10.5 7v3M14.5 7v4M18.5 7v3"/></svg>';
  var IC_CALC = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="5" r="2.2"/><path d="M12 7.5v13M8 11h8M7 20.5h10"/><path d="M19.5 4v16M18 5.5h3M18 18.5h3"/></svg>';
  function savedLine(sv) { return sv ? 'مقاسك المحفوظ: <b class="sd-m">' + sv.len + "</b>" + (sv.h ? ' <span class="sd-soft">(طولك ' + sv.h + " سم)</span>" : "") : "ما تعرفين رقمك؟"; }
  function availIn(box) {
    return function (len) {
      var b = $$("button", box).filter(function (x) { return x.dataset.len === String(len); })[0];
      return b ? !b.disabled : null;
    };
  }
  var openModalEl = null, lockY = 0;
  function lockScroll(on) {
    var b = doc.body, h = doc.documentElement;
    if (on) {
      lockY = window.scrollY || h.scrollTop || 0;
      b.style.position = "fixed"; b.style.top = -lockY + "px"; b.style.left = "0"; b.style.right = "0"; b.style.width = "100%";
      h.classList.add("sd-lock");
    } else {
      b.style.position = ""; b.style.top = ""; b.style.left = ""; b.style.right = ""; b.style.width = "";
      h.classList.remove("sd-lock");
      var prev = h.style.scrollBehavior; h.style.scrollBehavior = "auto";
      window.scrollTo(0, lockY);
      h.style.scrollBehavior = prev;
    }
  }
  function modal(title, cls) {
    if (openModalEl) openModalEl.close();
    var back = doc.activeElement;
    var m = el("div", "sd-modal " + (cls || ""));
    m.innerHTML = '<div class="sd-modal__bg" data-x></div>' +
      '<div class="sd-modal__p" role="dialog" aria-modal="true" aria-labelledby="sd-mt" tabindex="-1">' +
        '<div class="sd-modal__h"><h3 id="sd-mt">' + title + '</h3><button type="button" class="sd-modal__x" data-x aria-label="إغلاق">×</button></div>' +
        '<div class="sd-modal__b"></div>' +
      "</div>";
    var panel = $(".sd-modal__p", m);
    function close() {
      if (!m.parentNode) return;
      m.classList.add("is-out");
      lockScroll(false);
      doc.removeEventListener("keydown", onKey, true);
      setTimeout(function () { m.remove(); }, 220);
      openModalEl = null;
      if (back && back.focus && doc.contains(back)) try { back.focus({ preventScroll: true }); } catch (e) {}
    }
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key !== "Tab") return;
      var f = $$('button:not([disabled]), input, a[href], [tabindex="0"]', panel).filter(function (x) { return x.offsetParent !== null; });
      if (!f.length) return;
      if (e.shiftKey && doc.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && doc.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
    m.addEventListener("click", function (e) { if (e.target.closest("[data-x]")) close(); });
    m.addEventListener("click", function (e) { e.stopPropagation(); });
    doc.addEventListener("keydown", onKey, true);
    lockScroll(true);
    doc.body.appendChild(m);
    setTimeout(function () { panel.focus({ preventScroll: true }); }, 30);
    openModalEl = { el: m, body: $(".sd-modal__b", m), close: close };
    return openModalEl;
  }
  var MEASURE_SVG = '<svg class="sd-measure" viewBox="0 0 150 250" aria-hidden="true">' +
    '<circle cx="62" cy="26" r="15" fill="#1C1A1D"/>' +
    '<path d="M44 48 Q62 40 80 48 L98 232 Q62 240 26 232 Z" fill="#1C1A1D"/>' +
    '<path d="M44 48 L30 118 M80 48 L94 118" stroke="#1C1A1D" stroke-width="9" stroke-linecap="round"/>' +
    '<path d="M62 48 L62 232" stroke="#D9B26A" stroke-width="1" stroke-dasharray="3 4" opacity=".6"/>' +
    '<path d="M84 46 H128 M100 236 H128" stroke="#6B2340" stroke-width="1.3" stroke-dasharray="4 3"/>' +
    '<rect x="122" y="40" width="14" height="202" fill="#F1E3CF" stroke="#6B2340" stroke-width="1.2"/>' +
    '<path d="M122 60h6M122 80h4M122 100h6M122 120h4M122 140h6M122 160h4M122 180h6M122 200h4M122 220h6" stroke="#6B2340" stroke-width="1.2"/>' +
    '<path d="M129 50 L129 232" stroke="#8C1D2C" stroke-width="2"/><path d="M125 56 L129 46 L133 56 M125 226 L129 236 L133 226" fill="none" stroke="#8C1D2C" stroke-width="2"/>' +
    "</svg>";
  function openChart(ctx) {
    var M = modal("جدول المقاسات", "sd-modal--chart");
    var sv = savedLen();
    M.body.innerHTML =
      '<div class="sd-chart__how">' + MEASURE_SVG + '<div><b>كيف تعرفين رقمك؟</b><p>رقم العباية على طولك. وأنتِ واقفة، قيسي من أعلى الكتف لين الكعب، أو خذي طولك الكامل وقارنيه بالجدول.</p></div></div>' +
      '<table class="sd-chart"><thead><tr><th scope="col">رقم العباية</th><th scope="col">طولك</th>' + (ctx ? '<th scope="col"><span class="sd-sr">اختيار</span></th>' : "") + "</tr></thead><tbody>" +
      LENGTHS.map(function (L, i) {
        var range = i === 0 ? "لين " + L[2] + " سم" : i === LENGTHS.length - 1 ? L[1] + " سم وفوق" : L[1] + " – " + L[2] + " سم";
        var av = ctx ? ctx.avail(L[0]) : null;
        var mine = sv && Number(sv.len) === L[0];
        return '<tr class="' + (mine ? "is-mine" : "") + (av === false ? " is-out" : "") + '"><td><b>' + L[0] + "</b>" + (mine ? '<em>مقاسك</em>' : "") + "</td><td>" + range + "</td>" +
          (ctx ? "<td>" + (av === false ? '<span class="sd-chart__na">نافد</span>' : av === null ? "" : '<button type="button" data-len="' + L[0] + '">اختاري</button>') + "</td>" : "") + "</tr>";
      }).join("") + "</tbody></table>" +
      '<ul class="sd-chart__tips"><li>تلبسين كعب عالي غالبًا؟ خذي الرقم اللي بعده.</li><li>بين رقمين؟ الأطول أضمن، والتقصير سهل.</li>' + (ctx ? "<li>الأطوال المشطوبة نافدة في هذي العباية حاليًا.</li>" : "") + "</ul>" +
      '<div class="sd-modal__act"><button type="button" class="sd-btn" data-go-calc>' + IC_CALC + "احسبيه لي من طولي</button></div>";
    $$("button[data-len]", M.body).forEach(function (b) {
      b.addEventListener("click", function () { ctx.pick(Number(b.dataset.len)); M.close(); });
    });
    $("[data-go-calc]", M.body).addEventListener("click", function () { openCalc(ctx); });
  }
  function openCalc(ctx) {
    var M = modal("احسبي مقاسك", "sd-modal--calc");
    var sv = savedLen();
    var h0 = sv && sv.h ? sv.h : 160, heel0 = sv && sv.heel ? 1 : 0;
    M.body.innerHTML =
      '<p class="sd-calc2__q">كم طولك؟</p>' +
      '<div class="sd-calc2__h"><button type="button" data-step="-1" aria-label="أقصر بسنتيمتر">−</button>' +
        '<label><input type="number" inputmode="numeric" min="135" max="195" value="' + h0 + '" aria-label="طولك بالسنتيمتر"><span>سم</span></label>' +
        '<button type="button" data-step="1" aria-label="أطول بسنتيمتر">+</button></div>' +
      '<input class="sd-calc2__r" type="range" min="135" max="195" step="1" value="' + h0 + '" aria-label="طولك بالسنتيمتر">' +
      '<div class="sd-calc2__ends" aria-hidden="true"><span>135</span><span>165</span><span>195</span></div>' +
      '<div class="sd-calc2__heel" role="radiogroup" aria-label="وش تلبسين غالبًا مع العباية؟"><span>غالبًا ألبس</span>' +
        '<button type="button" role="radio" data-heel="0">فلات أو عادي</button><button type="button" role="radio" data-heel="1">كعب عالي</button></div>' +
      '<div class="sd-calc2__res"><div class="sd-calc2__face"></div><div><span>عبايتك</span><b data-res></b><small data-why></small></div></div>' +
      '<p class="sd-calc2__msg" data-msg hidden></p>' +
      '<div class="sd-modal__act"><button type="button" class="sd-btn" data-use></button><button type="button" class="sd-linkbtn" data-chart>' + IC_RULER + "شوفي الجدول</button></div>";
    var B = M.body, num = $("input[type=number]", B), rng = $(".sd-calc2__r", B), heel = heel0, len = 0, h = h0;
    function clamp(v) { v = Math.round(Number(latin(v)) || 0); return Math.min(195, Math.max(135, v)); }
    function calc() {
      len = lenFor(h);
      if (heel) len = Math.min(60, len + 2);
      $$("[data-heel]", B).forEach(function (b) { b.setAttribute("aria-checked", String(b.dataset.heel) === String(heel) ? "true" : "false"); });
      $("[data-res]", B).textContent = len;
      $("[data-why]", B).textContent = "على طولك " + h + " سم" + (heel ? " مع الكعب" : "");
      rng.style.setProperty("--p", ((h - 135) / 60 * 100) + "%");
      var av = ctx ? ctx.avail(len) : null, msg = $("[data-msg]", B), use = $("[data-use]", B);
      var face = $(".sd-calc2__face", B);
      if (av === false) {
        face.innerHTML = linFace("sorry");
        msg.hidden = false;
        msg.textContent = "طول " + len + " نافد في هذي العباية حاليًا. لين تقدر تقترح لك قصّة قريبة متوفرة بطولك.";
        use.textContent = "اسألي لين عن بديل";
        use.dataset.mode = "lin";
      } else {
        face.innerHTML = linFace(h >= 170 ? "wow" : "ok");
        msg.hidden = true;
        use.textContent = ctx ? ctx.verb + " " + len : "احفظي مقاسي " + len;
        use.dataset.mode = "use";
      }
    }
    function setH(v, from) { h = clamp(v); if (from !== "num") num.value = h; if (from !== "rng") rng.value = h; calc(); }
    rng.addEventListener("input", function () { setH(rng.value, "rng"); });
    num.addEventListener("input", function () { var v = Number(latin(num.value)); if (v >= 135 && v <= 195) setH(v, "num"); });
    num.addEventListener("change", function () { setH(num.value); });
    $$("[data-step]", B).forEach(function (b) { b.addEventListener("click", function () { setH(h + Number(b.dataset.step)); }); });
    $$("[data-heel]", B).forEach(function (b) { b.addEventListener("click", function () { heel = Number(b.dataset.heel); calc(); }); });
    $("[data-chart]", B).addEventListener("click", function () { openChart(ctx); });
    $("[data-use]", B).addEventListener("click", function () {
      if (this.dataset.mode === "lin") { M.close(); askLin("أبي عباية طولها " + len + " متوفرة"); return; }
      try { localStorage.setItem(LEN_KEY, JSON.stringify({ h: h, len: len, heel: heel, t: Date.now() })); } catch (e) {}
      if (ctx) ctx.pick(len);
      var u = this;
      u.textContent = "حفظناه ✓";
      setTimeout(function () { M.close(); }, ctx ? 350 : 900);
    });
    setH(h0);
  }

  function sizeChips() {
    $$(".s-product-options-wrapper").forEach(function (wrap) { $$(".s-product-options-option", wrap).forEach(function (opt) { chipsFor(wrap, opt); }); });
  }
  function chipsFor(wrap, opt) {
    {
      var label = $(".s-product-options-option-label", opt);
      var sel = $("select", opt);
      if (!sel || !label || !/الطول|المقاس|size/i.test(label.textContent)) return;
      if ($(".sd-sizes", opt)) { syncChips(opt, sel); return; }
      var choices = $$("option", sel).filter(function (o) { return o.value; });
      if (!choices.length) return;
      var box = el("div", "sd-sizes");
      box.setAttribute("role", "radiogroup");
      box.setAttribute("aria-label", "اختاري الطول");
      choices.forEach(function (o) {
        var b = el("button", "", esc(o.textContent.trim().replace(/[^\d]/g, "") || o.textContent.trim()));
        b.type = "button";
        b.dataset.v = o.value;
        b.dataset.len = (o.textContent.match(/\d+/) || [""])[0];
        b.setAttribute("role", "radio");
        if (o.disabled || /نفد|غير متوفر|out/i.test(o.textContent)) { b.disabled = true; b.title = "نفد"; }
        b.addEventListener("click", function () { setSelect(sel, o.value); syncChips(opt, sel); });
        box.appendChild(b);
      });
      var content = $(".s-product-options-option-content", opt) || opt;
      content.parentNode.insertBefore(box, content.nextSibling);
      var note = el("div", "sd-sizes-note");
      var sv = savedLen();
      note.innerHTML = '<span data-saved>' + savedLine(sv) + "</span>" +
        '<span class="sd-szbtns"><button type="button" class="sd-szb" data-chart>' + IC_RULER + "جدول المقاسات</button>" +
        '<button type="button" class="sd-szb sd-szb--fill" data-calc>' + IC_CALC + "احسبي مقاسك</button></span>";
      box.parentNode.insertBefore(note, box.nextSibling);
      var ctx = {
        verb: "اختاري طول",
        avail: availIn(box),
        pick: function (len) { pickLen(len, false, box); $("[data-saved]", note).innerHTML = savedLine(savedLen()); }
      };
      $("[data-chart]", note).addEventListener("click", function () { openChart(ctx); });
      $("[data-calc]", note).addEventListener("click", function () { openCalc(ctx); });
      wrap.classList.add("sd-has-chips");
      sel.addEventListener("change", function () { box.classList.remove("sd-need"); syncChips(opt, sel); });
      // بدل فقاعة المتصفح (تطلع بالإنجليزي أحيانًا وفوق قائمة مخفية): ننبه على الأزرار نفسها
      sel.addEventListener("invalid", function (e) {
        e.preventDefault();
        box.classList.remove("sd-need"); void box.offsetWidth; box.classList.add("sd-need");
        box.setAttribute("data-msg", "اختاري طولك أول");
        box.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      // سلة تختار أول طول تلقائيًا (50)، فنلغيه عشان ما تنطلب عباية بطول غلط بالغلط
      var want = "";
      if (sv) {
        var sb = $$("button", box).filter(function (x) { return x.dataset.len === String(sv.len) && !x.disabled; })[0];
        if (sb) want = sb.dataset.v;
      }
      if ($('option[value=""]', sel) && sel.value !== want) {
        if (want) setSelect(sel, want);
        // بدون حدث change: الحدث يخلي سلة تفحص الطول الافتراضي (50 النافد) وتطلع رسالة «الكمية غير متوفرة»
        else sel.value = "";
      }
      // «اختاري الطول أول» في الشريط الثابت: الضغط عليها يودّيها لأزرار الطول
      var frm = sel.closest("form"), oos = frm && $(".sticky-product-bar", frm);
      if (oos && !oos.dataset.sd) {
        oos.dataset.sd = "1";
        oos.addEventListener("click", function (e) {
          if (!frm.classList.contains("sd-nolen") || (e.target.closest && e.target.closest("button, a, input"))) return;
          box.scrollIntoView({ behavior: "smooth", block: "center" });
          box.classList.remove("sd-need"); void box.offsetWidth; box.classList.add("sd-need");
          box.setAttribute("data-msg", "اختاري طولك من هنا");
        });
      }
      syncChips(opt, sel);
    }
  }
  function setSelect(sel, v) {
    if (sel.value === v) return;
    sel.value = v;
    sel.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function syncChips(opt, sel) {
    $$(".sd-sizes button", opt).forEach(function (b) {
      var on = sel.value && b.dataset.v === sel.value;
      b.classList.toggle("is-on", !!on);
      b.setAttribute("aria-checked", on ? "true" : "false");
    });
    // قبل اختيار الطول: سلة تكتب «نفدت الكمية» لأن الطول الافتراضي (50) نافد، فنبدلها بتنبيه لطيف
    var form = sel.closest("form");
    var avail = $$(".sd-sizes button", opt).some(function (b) { return !b.disabled; });
    if (form) form.classList.toggle("sd-nolen", !sel.value && avail);
  }
  function pickLen(len, scroll, scope) {
    var b = $$(".sd-sizes button", scope).filter(function (x) { return x.dataset.len === String(len) && !x.disabled; })[0];
    if (b) { b.click(); if (scroll) b.scrollIntoView({ behavior: "smooth", block: "center" }); }
  }

  /* ---------- ظهور تدريجي ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (ents) {
    ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal(root) {
    $$(".sd-reveal:not(.is-in)", root).forEach(function (x) { if (io) io.observe(x); else x.classList.add("is-in"); });
  }

  /* ---------- التشغيل ---------- */
  // زر لين المؤقت في الجوال (خفيف): أول ضغطة تحمّل لين وتفتحها
  function linPlaceholder() {
    if (!MOBILE || lin() || document.getElementById("sd-linfab") || !body()) return;
    if (document.getElementById("lin-advisor")) return;
    var b = el("button", "sd-linfab", linFace("wave"));
    b.id = "sd-linfab";
    b.type = "button";
    b.setAttribute("aria-label", "اسألي لين، مستشارتك");
    b.addEventListener("click", function () { askLin(); });
    body().appendChild(b);
  }
  var actedPath = null;
  function apply() {
    if (!body()) return;
    // صفحة جديدة: نرجع نخفي رسائل الفحص الأولي لين تضغط العميلة من جديد
    if (actedPath && actedPath !== location.pathname) { doc.documentElement.classList.remove("sd-acted"); actedPath = null; }
    // الثيم يغيّر الصفحة بدون تحميل، فنشيل أقسام الرئيسية لو طلعنا منها
    if (!isPage("index")) {
      $$("[data-sd-home]").forEach(function (n) { n.remove(); });
      doc.documentElement.classList.remove("sd-shelf-on");
    } else if ($("#sd-shelf .sd-pc")) doc.documentElement.classList.add("sd-shelf-on");
    try { enhanceHeader(); } catch (e) { console.warn("[sadeel] header", e); }
    try { enhanceFooter(); } catch (e) { console.warn("[sadeel] footer", e); }
    try { enhanceCards(); } catch (e) { console.warn("[sadeel] cards", e); }
    try { enhanceTitles(); } catch (e) { console.warn("[sadeel] titles", e); }
    try { if (isPage("index")) buildHome(); } catch (e) { console.warn("[sadeel] home", e); }
    try { if (isPage("product-index")) enhanceCategory(); } catch (e) { console.warn("[sadeel] category", e); }
    try { if (isPage("product-single")) enhanceProduct(); } catch (e) { console.warn("[sadeel] product", e); }
    try { sizeChips(); } catch (e) { console.warn("[sadeel] sizes", e); }
    try { liftLin(); linPlaceholder(); } catch (e) { console.warn("[sadeel] lift", e); }
    try { enhanceDrawer(); enhanceBottomBar(); if (body().classList.contains("menu-opened")) fillDrawerTiles(); } catch (e) { console.warn("[sadeel] drawer", e); }
    try { enhanceInfoPage(); } catch (e) { console.warn("[sadeel] page", e); }
    try { enhanceCart(); enhanceEmpty(); } catch (e) { console.warn("[sadeel] cart", e); }
  }
  function fillDrawerTiles() {
    var wrap = $(".sd-dr");
    if (!wrap || wrap.dataset.tiles) return;
    wrap.dataset.tiles = "1";
    occThumbs().then(function (m) {
      OCC.forEach(function (o) {
        var im = $('[data-tile="' + o.id + '"]', wrap);
        if (im && m[o.id] && m[o.id].src) im.src = m[o.id].src;
      });
    });
  }
  function enhanceBottomBar() {
    $$(".mobile-bottom-bar__item").forEach(function (it) {
      if (it.dataset.sd) return;
      var t = $$("span", it).filter(function (x) { return !x.children.length && /القائمة الرئيسية/.test(x.textContent); })[0];
      if (t) { t.textContent = "الأقسام"; it.dataset.sd = "1"; }
    });
  }
  function policyUrl() {
    return pageUrl(1590441823);
  }
  function closeDrawer() { var x = $(".site-nav-drawer__close"); if (x) x.click(); }
  function enhanceDrawer() {
    var root = $(".site-nav-drawer-root");
    if (!root) return;
    wordmark($(".site-nav-drawer__brand", root));
    var list = $(".site-nav-drawer__panel .site-nav-drawer__list", root);
    if (!list || list.dataset.sd) return;
    list.dataset.sd = "1";
    root.classList.add("sd-drawer");
    // روابط التصنيفات من قائمة سلة نفسها (لو تغيّرت من اللوحة) وإلا من القائمة الثابتة
    var hrefs = {};
    $$("a.site-nav-drawer__link", list).forEach(function (a) {
      var path = "";
      try { path = decodeURIComponent(new URL(a.href).pathname); } catch (e) {}
      OCC.forEach(function (o) { if (path.indexOf("/c" + o.id) !== -1) hrefs[o.id] = a.href; });
    });
    var wrap = el("div", "sd-dr",
      '<form class="sd-dr-search" role="search"><label for="sd-dr-q" class="sd-sr">ابحثي في المتجر</label><input id="sd-dr-q" type="search" enterkeyhint="search" placeholder="دوّري عن عباية، مثلاً: تطريز" autocomplete="off"><button type="submit" aria-label="بحث">' + I.search + "</button></form>" +
      '<div class="sd-dr-h"><b>وين رايحة؟</b><span>اختاري مشوارك ونوريك قصّاته</span></div>' +
      '<div class="sd-dr-tiles">' + OCC.map(function (o, i) {
        return '<a class="sd-dr-tile' + (i === OCC.length - 1 ? " is-wide" : "") + '" href="' + esc(hrefs[o.id] || o.url) + '"><img alt="" data-tile="' + o.id + '"><span><b>' + o.t + "</b><small>" + o.nt + "</small></span></a>";
      }).join("") + "</div>" +
      '<div class="sd-dr-quick">' +
        '<a href="' + esc(ALL_URL) + '">' + I.spark + "<span>كل العبايات</span></a>" +
        '<button type="button" data-dr-chart>' + I.ruler + "<span>جدول المقاسات</span></button>" +
        '<button type="button" data-dr-lin><span class="sd-av">' + linFace("wave") + "</span><span>اسألي لين</span></button>" +
      "</div>" +
      '<nav class="sd-dr-help" aria-label="مساعدة"><b>مساعدة</b>' + PAGES.map(function (p) {
        return '<a href="' + esc(p.url) + '">' + esc(p.sh) + I.arrow + "</a>";
      }).join("") + "</nav>" +
      '<a class="sd-dr-call" href="tel:' + PHONE + '">' + I.phone + '<span>تواصلي معنا<small><bdi dir="ltr">' + PHONE_TXT + "</bdi></small></span></a>");
    list.parentNode.insertBefore(wrap, list);
    list.classList.add("sd-dr-orig");
    // صور المربعات ما تنحمل إلا لما تنفتح القائمة
    $(".sd-dr-search", wrap).addEventListener("submit", function (e) {
      e.preventDefault();
      var q = ($("input", this).value || "").trim();
      if (!q) { $("input", this).focus(); return; }
      location.href = ORIGIN + "/search?q=" + encodeURIComponent(q);
    });
    $("[data-dr-lin]", wrap).addEventListener("click", function () { closeDrawer(); setTimeout(function () { askLin(); }, 250); });
    $("[data-dr-chart]", wrap).addEventListener("click", function () { closeDrawer(); setTimeout(function () { openChart(null); }, 250); });
  }

  /* ---------- السلة ---------- */
  function enhanceCart() {
    if (!isPage("cart")) return;
    var sub = $(".cart-submit-wrap");
    var layout = sub && sub.closest(".container") && $(".cart-item") ? $(".cart-item").closest(".flex-col") : null;
    if (layout && !$(".sd-carthead")) {
      var n = $$(".cart-item").length;
      var h = el("div", "sd-carthead", mk("·", "سلتك") + "<h2>سلتك فيها " + (n === 1 ? "قطعة وحدة" : n === 2 ? "قطعتين" : n + " قطع") + '</h2><p>راجعي الطول لكل عباية قبل ما تكملين الطلب.</p>');
      layout.parentNode.insertBefore(h, layout);
    }
    $$(".cart-item").forEach(function (it) {
      if (it.dataset.sd) return;
      it.dataset.sd = "1";
      var a = $$("a", it).filter(function (x) { return x.textContent.trim().length > 2 && !x.querySelector("img"); })[0];
      if (a) {
        var parts = splitName(a.textContent);
        if (parts[1]) a.innerHTML = '<span class="sd-n">' + esc(parts[0]) + '</span><span class="sd-f">' + esc(parts[1]) + "</span>";
      }
      var im = $("img", it);
      if (im && /res\.cloudinary\.com/.test(im.src) && !im.dataset.sdSrc) { im.dataset.sdSrc = "1"; var big = img(im.src, 320); if (big !== im.src) im.src = big; }
    });
    if (sub && !$(".sd-cart-trust")) {
      var t = el("div", "sd-cart-trust",
        '<p>' + I.back + '<span>استبدال واسترجاع خلال 5 أيام <a href="' + esc(pageUrl(1590441823)) + '">التفاصيل</a></span></p>' +
        "<p>" + I.truck + "<span>نوصل لكل مدن المملكة، والتكلفة تظهر في الخطوة الجاية</span></p>" +
        "<p>" + I.shield + "<span>دفع آمن عبر بوابات الدفع في سلة</span></p>" +
        '<a class="sd-cart-more" href="' + esc(ALL_URL) + '">' + I.arrow + "<span>كمّلي التسوق</span></a>");
      sub.parentNode.insertBefore(t, sub.nextSibling);
    }
  }
  /* الحالة الفاضية (السلة، المفضلة، نتائج البحث) */
  function enhanceEmpty() {
    $$(".no-content-placeholder").forEach(function (ph) {
      if (ph.dataset.sd) return;
      ph.dataset.sd = "1";
      ph.classList.add("sd-empty");
      var cart = isPage("cart");
      if (cart) { var p = $("p", ph); if (p) p.textContent = "سلتك فاضية"; }
      var x = el("div", "sd-empty__x",
        (cart ? '<span class="sd-empty__sub">ابدئي من مشوارك، أو خلي لين تختار معك.</span>' : '<span class="sd-empty__sub">جربي تختارين مشوارك، أو اسألي لين.</span>') +
        '<div class="sd-empty__occ">' + OCC.map(function (o) { return '<a class="sd-chip" href="' + esc(o.url) + '">' + o.t + "</a>"; }).join("") + "</div>" +
        '<div class="sd-empty__act"><a class="sd-btn" href="' + esc(ALL_URL) + '">تصفحي العبايات</a><button type="button" class="sd-btn sd-btn--ghost" data-lin>اسألي لين</button></div>' +
        '<div class="sd-empty__sug"><b>ممكن تعجبك</b><div class="sd-empty__grid"></div></div>');
      ph.appendChild(x);
      var back = $("a.btn", ph);
      if (back) back.style.display = "none";
      $("[data-lin]", x).addEventListener("click", function () { askLin(); });
      fetchLatest().then(function (list) {
        var g = $(".sd-empty__grid", x);
        g.innerHTML = (list || []).slice(0, 4).map(pcardHTML).join("");
        $$(".sd-pc", g).forEach(function (card) {
          var add = $(".sd-pc__add", card), pid = card.id.replace("sd-pc-", "");
          if (add && !add.disabled) add.addEventListener("click", function () { openQuickPick(card, pid); });
        });
      });
    });
  }

  /* ---------- الصفحات التعريفية ---------- */
  function enhanceInfoPage() {
    if (!isPage("page-single")) return;
    var box = $(".content--single-page");
    if (!box || box.dataset.sd) return;
    var entry = $(".content-entry", box), h1 = $("h1", box);
    if (!entry || !h1) return;
    box.dataset.sd = "1";
    var pid = Number((decodeURIComponent(location.pathname).match(/page-(\d+)/) || [])[1]);
    box.classList.add("sd-pg");
    var main = el("div", "sd-pg__main");
    var head = el("header", "sd-pg__head", mk("·", "صفحات مساعدة"));
    box.insertBefore(main, h1);
    head.appendChild(h1);
    main.appendChild(head);
    main.appendChild(entry);
    var nav = el("nav", "sd-pg__nav", "<b>صفحات مساعدة</b>" + PAGES.map(function (p) {
      return '<a href="' + esc(p.url) + '"' + (p.id === pid ? ' aria-current="page"' : "") + ">" + esc(p.sh) + "</a>";
    }).join(""));
    nav.setAttribute("aria-label", "صفحات مساعدة");
    box.insertBefore(nav, main);
    // «باختصار» تصير بطاقات
    $$("h2", entry).forEach(function (h2) {
      if (!/باختصار/.test(h2.textContent)) return;
      var ul = h2.nextElementSibling;
      if (!ul || ul.tagName !== "UL" || ul.classList.contains("sd-facts")) return;
      ul.classList.add("sd-facts");
      var icons = [I.cal, I.check, I.truck, I.shield];
      $$("li", ul).forEach(function (li, i) {
        var t = el("span", "sd-facts__t");
        while (li.firstChild) t.appendChild(li.firstChild);
        li.appendChild(el("span", "sd-facts__i", icons[i % icons.length]));
        li.appendChild(t);
      });
    });
    // الأسئلة الشائعة: سؤال وجواب ينطوي
    if (pid === 545795472 || $$("h3", entry).length >= 4) {
      $$("h3", entry).forEach(function (h3, i) {
        var d = el("details", "sd-faq");
        if (i === 0) d.open = true;
        var sm = el("summary", "", esc(h3.textContent.trim()));
        d.appendChild(sm);
        var body = el("div", "sd-faq__a");
        var n = h3.nextElementSibling;
        while (n && n.tagName !== "H3" && n.tagName !== "H2") { var nx = n.nextElementSibling; body.appendChild(n); n = nx; }
        d.appendChild(body);
        h3.parentNode.replaceChild(d, h3);
      });
    }
    // دليل المقاسات: أزرار الحاسبة + الجدول التفاعلي
    if (pid === 1495048596) {
      var first = $("p", entry);
      var act = el("div", "sd-pg__act", '<button type="button" class="sd-btn" data-calc>' + IC_CALC + 'احسبي مقاسك</button><button type="button" class="sd-btn sd-btn--ghost" data-lin>اسألي لين</button>');
      if (first) first.parentNode.insertBefore(act, first.nextSibling); else entry.insertBefore(act, entry.firstChild);
      $("[data-calc]", act).addEventListener("click", function () { openCalc(null); });
      $("[data-lin]", act).addEventListener("click", function () { askLin("أبي أعرف رقم عبايتي"); });
      $$("h2", entry).forEach(function (h2) {
        if (!/جدول الأطوال/.test(h2.textContent)) return;
        var ul = h2.nextElementSibling;
        if (!ul || ul.tagName !== "UL") return;
        var sv = savedLen();
        ul.classList.add("sd-lens");
        $$("li", ul).forEach(function (li) {
          var b = $("strong, b", li);
          if (!b) return;
          var n = b.textContent.replace(/[^\d]/g, "");
          var rest = li.textContent.replace(b.textContent, "").replace(/^[\s:：]+/, "");
          li.innerHTML = "<b>" + esc(n) + "</b><span>" + esc(rest) + "</span>" + (sv && String(sv.len) === n ? "<em>مقاسك</em>" : "");
          if (sv && String(sv.len) === n) li.classList.add("is-mine");
        });
      });
    }
    // خاتمة لكل صفحة
    if (!$(".sd-pg__cta", main)) {
      var cta = el("div", "sd-pg__cta", '<span class="sd-av">' + linFace("present") + '</span><div><b>عندك سؤال ثاني؟</b><small>لين تجاوبك على طول، أو كلمينا على <bdi dir="ltr">' + PHONE_TXT + "</bdi></small></div>" +
        '<div class="sd-pg__cta-b"><button type="button" class="sd-btn" data-lin>اسألي لين</button><a class="sd-btn sd-btn--ghost" href="tel:' + PHONE + '">اتصلي بنا</a></div>');
      main.appendChild(cta);
      $("[data-lin]", cta).addEventListener("click", function () { askLin(); });
    }
  }
  // في الجوال: نرفع لين فوق شريط التنقل السفلي عشان ما تغطيه
  function liftLin() {
    var h = 0, vh = window.innerHeight;
    $$(".mobile-bottom-bar, .sticky-product-bar, section.sticky-product-bar").forEach(function (b) {
      var cs = getComputedStyle(b);
      if (cs.display === "none" || cs.visibility === "hidden" || !(cs.position === "fixed" || cs.position === "sticky")) return;
      var r = b.getBoundingClientRect();
      // أي شريط ثابت في النص السفلي من الشاشة (حتى لو فوقه شريط ثاني)
      if (r.height && r.height < vh * 0.5 && r.top > vh * 0.45 && r.bottom > vh - 200) h = Math.max(h, vh - r.top + 6);
    });
    h = Math.round(h);
    if (h !== LIFT || !varsEl.parentNode) { LIFT = h; setVars(); }
  }
  window.addEventListener("resize", function () { try { liftLin(); } catch (e) {} });
  // شريط «أضف للسلة» الثابت يطلع مع التمرير في صفحة المنتج، فنعيد الحساب أثناء التمرير
  var liftT = 0;
  window.addEventListener("scroll", function () {
    if (liftT) return;
    liftT = setTimeout(function () { liftT = 0; try { liftLin(); } catch (e) {} }, 180);
  }, { passive: true });
  // الهوية فاتحة فقط: لو الزائرة اختارت الداكن قبل، نرجّعه فاتح
  function keepLight() {
    var h = doc.documentElement;
    if (h.classList.contains("dark")) h.classList.remove("dark");
    if (/(^|;\s*)theme_color_scheme=dark/.test(doc.cookie)) doc.cookie = "theme_color_scheme=light; path=/; max-age=31536000";
  }
  keepLight();
  new MutationObserver(keepLight).observe(doc.documentElement, { attributes: true, attributeFilter: ["class"] });
  var timer = 0;
  function schedule() { clearTimeout(timer); timer = setTimeout(apply, 120); }
  function ready() {
    var h = doc.documentElement;
    if (h.classList.contains("sd-ready")) return;
    h.classList.add("sd-ready");
  }
  function boot() {
    fixCardImgs();
    apply();
    // شاشة التحميل: تختفي لما تجهز الصفحة (في الرئيسية: لما تطلع صورة الهيرو)، وبحد أقصى ثانيتين ونص
    var t0 = Date.now();
    (function tick() {
      if (doc.documentElement.classList.contains("sd-ready")) return;
      var ms = Date.now() - t0, ok = false, main = $("#main-content");
      if (isPage("index")) {
        var hi = $("[data-hero-img]");
        ok = !!(hi && ((hi.complete && hi.naturalWidth > 0) || ms > 700));
      } else ok = !!(main && main.children.length && ms > 100);
      if (ok || ms > 1200) { requestAnimationFrame(function () { requestAnimationFrame(ready); }); return; }
      setTimeout(tick, 80);
    })();

    // تغيّر الصفحة: كلاس الـbody يتغير، والمحتوى ينبني من جديد
    new MutationObserver(schedule).observe(doc.body, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.closest && (t.closest("#lin-advisor") || t.closest(".swiper-wrapper") || t.closest(".sd-modal") || t.closest(".sd-qpick") || t.closest(".sd-shelf__grid") || t.closest(".sd-ticker"))) continue;
        schedule();
        return;
      }
    }).observe(doc.body, { childList: true, subtree: true });
    window.addEventListener("popstate", schedule);
    doc.addEventListener("click", function () { setTimeout(function () { if (body().classList.contains("menu-opened")) fillDrawerTiles(); }, 60); }, true);
    // أول ضغطة من العميلة على زر/خيار في الصفحة: من هنا الرسائل تظهر عادي (شوف CSS: sd-acted)
    function acted(e) {
      if (!e.isTrusted) return; // بس ضغطات العميلة نفسها، مو أحداث سلة البرمجية
      var t = e.target && e.target.closest && e.target.closest("button, select, input, label, [role=button], [role=radio], salla-add-product-button, salla-quick-buy, salla-button");
      if (!t || (t.closest("a[href]") && t.tagName !== "BUTTON")) return;
      doc.documentElement.classList.add("sd-acted");
      actedPath = location.pathname;
    }
    doc.addEventListener("click", acted, true);
    doc.addEventListener("change", acted, true);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
