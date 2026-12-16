/* =========================================================
   سَديل | SADEEL — جافاسكربت التصميم المخصص لثيم رائد على سلة
   + تركيب «لين» مستشارة العبايات
   الثيم يتنقل بين الصفحات بدون تحميل كامل (SPA)، فكل التحسينات
   تشتغل من جديد كل ما تتغير الصفحة.
   ========================================================= */
(function () {
  "use strict";
  if (window.__sadeelInit) return;
  window.__sadeelInit = true;

  /* ---------- الإعدادات ---------- */
  var CDN = "https://cdn.jsdelivr.net/gh/ecomnovahq/sall@289aff9198899be2392efe4131415f54e1ae7368/sadeel/";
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

  var HERO_PID = 688754577;   // نجد
  var SWATCH_PID = 839029575; // زخرف
  var LENGTHS = [[50, 140, 149], [52, 150, 154], [54, 155, 159], [56, 160, 164], [58, 165, 169], [60, 170, 190]];
  var LEN_KEY = "sadeel-len";

  /* ---------- لين ---------- */
  window.LIN_CONFIG = Object.assign({
    name: "لين",
    maxTeasers: 3,
    freeText: true,
    complements: true,
    sprite: SPRITE
  }, window.LIN_CONFIG || {});
  (function loadLin() {
    if (document.getElementById("sadeel-lin-js")) return;
    var s = document.createElement("script");
    s.id = "sadeel-lin-js";
    s.src = CDN + "lin.js";
    s.defer = true;
    (document.head || document.documentElement).appendChild(s);
  })();
  document.documentElement.style.setProperty("--sd-lin-sprite", 'url("' + SPRITE + '")');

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
    return false;
  }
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
    wordmark($("footer.store-footer .store-footer__logo"));
    var desc = $("footer.store-footer .store-footer__desc");
    if (desc && !desc.dataset.sd && /^\s*سَديل\s*SADEEL\s*$/.test(desc.textContent)) {
      desc.dataset.sd = "1";
      desc.textContent = "عبايات سودا بقصّات وتفاصيل مختارة لكل مشوار: دوام، عزيمة، زواج، تخرّج، وعمرة. ولين، مستشارتك، تختار معك العباية والطول المناسب.";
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
      var im = $(".s-product-card-image img", card);
      if (im && /res\.cloudinary\.com/.test(im.src) && !im.dataset.sdSrc) {
        im.dataset.sdSrc = "1";
        var small = img(im.src, 720);
        if (small !== im.src) im.src = small;
      }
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
    var box = $(".s-product-card-image", card);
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
      if (opts === null) { location.href = ($(".s-product-card-content-title a", card) || {}).href || location.href; return; }
      var sizeOpt = (opts || []).filter(function (o) { return /الطول|المقاس|size/i.test(o.name || ""); })[0];
      var others = (opts || []).filter(function (o) { return o !== sizeOpt && o.required; });
      if (others.length) { location.href = ($(".s-product-card-content-title a", card) || {}).href; return; }
      if (!sizeOpt) { addToCart(pid, {}, pick); return; }
      var sv = savedLen();
      bodyEl.innerHTML = '<div class="sd-sizes">' + (sizeOpt.details || []).map(function (d) {
        var out = d.is_out || d.is_out_of_stock || d.out_of_stock;
        var n = latin(d.name || "").replace(/[^\d]/g, "") || esc(d.name);
        return '<button type="button" data-oid="' + sizeOpt.id + '" data-did="' + d.id + '"' + (out ? " disabled title=\"نفد\"" : "") + (sv && String(sv.len) === n ? ' class="is-saved"' : "") + ">" + n + "</button>";
      }).join("") + "</div>" + (sv ? '<small class="sd-qpick__note">مقاسك المحفوظ ' + sv.len + "</small>" : '<small class="sd-qpick__note">50 للأقصر، 60 للأطول. الجدول في صفحة العباية.</small>');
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
        '<div class="sd-lincard sd-stitch">' +
          '<div class="sd-lincard__face">' + linFace("wave") + "</div>" +
          '<div class="sd-lincard__who"><b>لين · مستشارتك</b><span>هلا والله! وين المشوار؟</span></div>' +
          '<div class="sd-chips">' + chips + "</div>" +
          '<div class="sd-orl">أو اكتبي بكلامك</div>' +
          '<form class="sd-freeq"><label for="sdq" class="sd-sr">اكتبي طلبك للين</label><input id="sdq" class="sd-in" autocomplete="off" placeholder="مثلاً: حفلة تخرّج، أبغى شي فخم مو لامع، طولي 160"><button class="sd-btn" style="white-space:nowrap">دوّري لي</button></form>' +
        "</div>" +
      "</div>" +
      '<div class="sd-piece"><div class="sd-piece__in">' +
        '<div class="sd-vtape" aria-hidden="true"></div>' +
        '<div class="sd-vtape-n" aria-hidden="true"><span>0</span><span>30</span><span>60</span><span>90</span><span>120</span><span>150</span></div>' +
        '<div class="sd-frame"><a class="sd-frame__ph" data-hero-link href="' + esc(OCC[2].url) + '"><img data-hero-img alt="عباية نجد من سَديل"></a><span class="sd-frame__cut" aria-hidden="true"></span><span class="sd-notch sd-notch--t" aria-hidden="true"></span><span class="sd-notch sd-notch--b" aria-hidden="true"></span></div>' +
        '<span class="sd-thread" aria-hidden="true"></span>' +
        '<a class="sd-htag" data-hero-link href="' + esc(OCC[2].url) + '"><span class="sd-tag"><i></i><span><strong data-hero-name>نجد</strong><em data-hero-price></em></span></span></a>' +
        '<span class="sd-slip" style="right:-24px;top:170px;--r:2deg;animation-delay:1.3s">قصّة بشت تنسدل</span>' +
        '<span class="sd-slip" style="right:-14px;top:430px;--r:-2deg;animation-delay:1.5s">تطريز ناعم على الأطراف</span>' +
        '<div class="sd-swatch"><img class="sd-pinked" data-swatch-img alt="تفصيلة تطريز"><span>تفصيلة التطريز</span></div>' +
      "</div></div>" +
    "</div>";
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
      '<div class="sd-sizer__head"><div style="max-width:620px;display:flex;flex-direction:column;gap:14px">' + mk("04", "المقاس") +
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
      '<div class="sd-linband__txt">' + mk("05", "لين، مستشارتك") +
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
  function buildHome() {
    var main = $("#main-content");
    if (!main || $("#sd-home", main)) return;
    var wrap = el("div", "");
    wrap.id = "sd-home";

    var hero = el("section", "sd-hero sd-grid");
    hero.innerHTML = heroHTML();
    var ticker = el("div", "sd-ticker");
    ticker.setAttribute("aria-hidden", "true");
    var tk = ["وين رايحة؟", "دوام", "عزيمة", "زواج", "عمرة", "تخرّج", "سفر", "قصّات سودا", "أطوال من 50 لين 60", "لين تختار معك"].map(function (t) { return "<span>" + t + "</span>"; }).join("");
    ticker.innerHTML = '<div class="sd-ticker__tr">' + tk + tk + "</div>";
    var occ = el("section", "sd-sec");
    occ.innerHTML = occHTML();
    wrap.appendChild(hero);
    wrap.appendChild(ticker);
    wrap.appendChild(occ);

    var latest = $(".s-block--latest-products", main);
    if (latest) main.insertBefore(wrap, latest);
    else main.insertBefore(wrap, main.firstChild);

    var sizer = el("section", "sd-sec sd-sizer");
    sizer.id = "sd-sizer";
    sizer.innerHTML = sizerHTML();
    var band = el("section", "sd-linband");
    band.innerHTML = linbandHTML();
    var after = latest || wrap;
    after.parentNode.insertBefore(band, after.nextSibling);
    after.parentNode.insertBefore(sizer, after.nextSibling);

    // الأحداث
    $$("[data-occ]", hero).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-occ]", hero).forEach(function (x) { x.classList.toggle("is-on", x === b); });
        if (!askLin(null, b.getAttribute("data-occ"))) location.href = b.getAttribute("data-url");
      });
    });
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
        hi.src = img(hp.image && hp.image.url, 1000);
        var nm = splitName(hp.name);
        $("[data-hero-name]", hero).textContent = nm[0];
        $("[data-hero-price]", hero).textContent = priceNum(hp) + " ر.س";
        $$("[data-hero-link]", hero).forEach(function (a) { if (hp.url) a.href = hp.url; });
      }
      if (sp) $("[data-swatch-img]", hero).src = img(sp.image && sp.image.url, 400);
    });
    OCC.forEach(function (o) {
      fetchCategory(o.id).then(function (list) {
        var i = $('[data-occ-img="' + o.id + '"]', occ);
        var p = list[Math.min(1, list.length - 1)];
        if (i && p && p.image) i.src = img(p.image.url, 600);
        var n = $('[data-occ-n="' + o.id + '"]', occ);
        if (n && list.length) n.textContent = list.length >= 15 ? "+15 قصّة" : list.length + " قصّة";
      });
    });
    reveal(wrap);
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
    // جدول الأطوال في الوصف
    $$("article.article--main h3", mc).forEach(function (h3) {
      if (!/اختاري طولك/.test(h3.textContent)) return;
      var ul = h3.nextElementSibling;
      while (ul && ul.tagName !== "UL") ul = ul.nextElementSibling;
      if (ul && !ul.classList.contains("sd-size-ul")) {
        ul.classList.add("sd-size-ul");
        $$("li", ul).forEach(function (li) {
          var b = $("b", li);
          if (!b) return;
          var rest = li.textContent.replace(b.textContent, "").replace(/^[\s:：]+/, "");
          li.innerHTML = "<b>" + esc(b.textContent) + "</b><span>" + esc(rest) + "</span>";
          li.dataset.len = b.textContent.trim();
          li.title = "اختاري طول " + b.textContent.trim();
          li.addEventListener("click", function () { pickLen(li.dataset.len, true); });
        });
      }
    });
    // زر لين
    var form = $("form.product-form", mc);
    if (form && !$(".sd-pask", mc)) {
      var nm = h1 ? ($(".sd-n", h1) || h1).textContent.trim() : "";
      var btn = el("button", "sd-pask", '<span class="sd-av">' + linFace("abaya") + '</span><span><b>محتارة في الطول أو تبين رأي؟</b><span>اسألي لين عن «' + esc(nm) + '» وتقول لك إذا تناسب مشوارك.</span></span>');
      btn.type = "button";
      btn.addEventListener("click", function () { askLin("وش رأيك في " + nm + "؟"); });
      form.parentNode.insertBefore(btn, form.nextSibling);
    }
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
      note.innerHTML = '<span data-saved>' + (sv ? 'مقاسك المحفوظ: <b class="sd-m">' + sv.len + "</b>" : "ما تعرفين رقمك؟") + "</span>" +
        '<button type="button" data-calc>احسبيه من طولك</button>' +
        '<span class="sd-calc" hidden><label for="sdhh" class="sd-sr">طولك بالسنتيمتر</label><input id="sdhh" class="sd-in" type="number" inputmode="numeric" min="130" max="200" placeholder="طولك بالسم" style="height:38px;width:120px;font-size:14px"><button type="button" data-go>احسبي</button></span>';
      box.parentNode.insertBefore(note, box.nextSibling);
      var calc = $(".sd-calc", note), hin = $("input", calc);
      $("[data-calc]", note).addEventListener("click", function () { calc.hidden = false; this.hidden = true; if (sv && sv.h) hin.value = sv.h; hin.focus(); });
      function doCalc() {
        var h = Number(String(hin.value || "").replace(/[٠-٩]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩".indexOf(d); }));
        if (!h || h < 120 || h > 210) { hin.focus(); return; }
        var len = lenFor(h);
        saveLen(h, len);
        $("[data-saved]", note).innerHTML = 'على طولك ' + h + ' سم، رقمك <b class="sd-m">' + len + "</b>";
        calc.hidden = true;
        pickLen(len, false);
      }
      $("[data-go]", note).addEventListener("click", doCalc);
      hin.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); doCalc(); } });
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
      if (sel.value && $('option[value=""]', sel)) setSelect(sel, "");
      if (sv) pickLen(sv.len, false, box);
      syncChips(opt, sel);
    }
  }
  function setSelect(sel, v) {
    sel.value = v;
    sel.dispatchEvent(new Event("input", { bubbles: true }));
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
  function apply() {
    if (!body()) return;
    try { enhanceHeader(); } catch (e) { console.warn("[sadeel] header", e); }
    try { enhanceFooter(); } catch (e) { console.warn("[sadeel] footer", e); }
    try { enhanceCards(); } catch (e) { console.warn("[sadeel] cards", e); }
    try { enhanceTitles(); } catch (e) { console.warn("[sadeel] titles", e); }
    try { if (isPage("index")) buildHome(); } catch (e) { console.warn("[sadeel] home", e); }
    try { if (isPage("product-index")) enhanceCategory(); } catch (e) { console.warn("[sadeel] category", e); }
    try { if (isPage("product-single")) enhanceProduct(); } catch (e) { console.warn("[sadeel] product", e); }
    try { sizeChips(); } catch (e) { console.warn("[sadeel] sizes", e); }
    try { liftLin(); } catch (e) { console.warn("[sadeel] lift", e); }
  }
  // في الجوال: نرفع لين فوق شريط التنقل السفلي عشان ما تغطيه
  function liftLin() {
    var bb = $(".mobile-bottom-bar");
    var h = 0;
    if (bb && getComputedStyle(bb).display !== "none" && bb.offsetHeight) h = bb.offsetHeight + 6;
    doc.documentElement.style.setProperty("--lin-lift", h + "px");
  }
  window.addEventListener("resize", function () { try { liftLin(); } catch (e) {} });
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
  function boot() {
    apply();
    // تغيّر الصفحة: كلاس الـbody يتغير، والمحتوى ينبني من جديد
    new MutationObserver(schedule).observe(doc.body, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.closest && (t.closest("#lin-advisor") || t.closest(".swiper-wrapper"))) continue;
        schedule();
        return;
      }
    }).observe(doc.body, { childList: true, subtree: true });
    window.addEventListener("popstate", schedule);
  }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
