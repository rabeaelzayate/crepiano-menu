/* app.js — منيو كريبانو ودفعة الحلو: العرض، السلة، والطلب على واتساب */
(function () {
  "use strict";
  var M = window.MENU;
  var LS_CART = "crepiano_cart_v1", LS_UI = "crepiano_ui_v1";
  var state = { brand: "c", branchId: "", carts: { c: {}, h: {} }, info: {}, q: "", sel: {} };

  /* صور الأقسام — مصدرها Pexels (رخصة مجانية للاستخدام التجاري) */
  var IMG = {
    "c-crip": "img/sec-c-crip.jpg", "c-mix": "img/sec-c-mix.jpg", "c-energy": "img/sec-c-energy.jpg",
    "c-pizza": "img/sec-c-pizza.jpg", "c-fatir": "img/sec-c-fatir.jpg", "c-pasta": "img/sec-c-pasta.jpg",
    "c-hawashi": "img/sec-c-hawashi.jpg", "c-sand": "img/sec-c-sand.jpg", "c-add2": "img/sec-c-add2.jpg",
    "c-sea": "img/sec-c-sea.jpg", "c-seasand": "img/sec-c-seasand.jpg", "c-meal": "img/sec-c-meal.jpg",
    "c-chicken": "img/sec-c-chicken.jpg", "c-waffle": "img/sec-c-waffle.jpg", "c-local": "img/sec-c-local.jpg",
    "c-broast": "img/sec-c-broast.jpg",
    "h-qonbula": "img/sec-h-qonbula.jpg", "h-kamin": "img/sec-h-kamin.jpg", "h-koshari": "img/sec-h-koshari.jpg",
    "h-qashtota": "img/sec-h-qashtota.jpg", "h-omali": "img/sec-h-omali.jpg", "h-roz": "img/sec-h-roz.jpg",
    "h-waffle": "img/sec-h-waffle.jpg", "h-molten": "img/sec-h-molten.jpg", "h-cheese": "img/sec-h-cheese.jpg",
    "h-batata": "img/sec-h-batata.jpg", "h-crepe": "img/sec-h-crepe.jpg", "h-tawagen": "img/sec-h-tawagen.jpg",
    "h-ice": "img/sec-h-ice.jpg", "h-new": "img/sec-h-new.jpg", "h-madlaa": "img/sec-h-madlaa.jpg",
    "h-add": "img/sec-h-add.jpg"
  };
  var ALT = {
    "c-crip": "كريب حادق محشي باللحمة مقطوع من النص",
    "c-mix": "كريب مطوي بحشوة لحمة",
    "c-energy": "كريب بالشوكولاتة والموز والفراولة",
    "c-pizza": "بيتزا مارجريتا بالجبن والطماطم",
    "c-fatir": "فطير حادق مقطع على لوح خشب",
    "c-pasta": "مكرونة بنجرسكو صوص وردي",
    "c-hawashi": "حواشي محشية باللحمة مقطعة",
    "c-sand": "سندوتش شاورما في ورق",
    "c-add2": "طبق سلطة خضار طازة",
    "c-sea": "جمبري مقلي مقرمش في طبق",
    "c-seasand": "سندوتش جمبري بالصوص والبطاطس",
    "c-meal": "طبق كبدة بالصنوبر مع ليمون",
    "c-chicken": "فرخة مشوية بتتقطع",
    "c-waffle": "وافل بالعسل على طبق",
    "c-local": "طبق شاورما فراخ مع بطاطس",
    "c-broast": "قطع فراخ بروست مقرمشة",
    "h-qonbula": "كنافة بالقشطة والفستق",
    "h-kamin": "كوب حلو بطبقات المانجو والكريمة",
    "h-koshari": "برطمان حلو بطبقات الأوريو والكريمة",
    "h-qashtota": "أكواب حلو بالقشطة والبسكوت",
    "h-omali": "أم علي بالكريمة",
    "h-roz": "أرز بلبن بالقرفة في طبق",
    "h-waffle": "وافل ساخن مقرمش",
    "h-molten": "مولتن كيك شوكولاتة مع آيس كريم",
    "h-cheese": "تشيز كيك بالكرز",
    "h-batata": "بطاطا حلوة في طبق حلو",
    "h-crepe": "كريب بالشوكولاتة والبندق",
    "h-tawagen": "طبق حلو بالصوص والفراولة",
    "h-ice": "آيس كريم في أكواب",
    "h-new": "بيت شوكولاتة محشي",
    "h-madlaa": "أكواب حلو بالفواكه الطازة",
    "h-add": "فراولة مغطاة بالشوكولاتة والصوص"
  };
  var TAG = {
    "c-crip": "حشوات فراخ ولحوم وجبن", "c-mix": "ميكسات على مزاجك", "c-energy": "كريب بالشوكولاتة والفواكه",
    "c-add1": "جبن وصوصات وبطاطس", "c-pizza": "عجينة طرية وجبن سايح", "c-fatir": "فطير حادق على الصاج",
    "c-pasta": "نجرسكو وبشاميل", "c-hawashi": "حواشي محشية", "c-sand": "سندوتشات سريعة",
    "c-add2": "سلطات وإضافات ومشروبات", "c-sea": "جمبري وفيليه بالوزن", "c-seasand": "جمبري وفيليه في سندوتش",
    "c-meal": "وجبات كاملة", "c-chicken": "فراخ على الشواية", "c-waffle": "وافل وبانكيك",
    "c-local": "وجبات أرز وشاورما", "c-broast": "بروست مقرمش",
    "h-qonbula": "أرز بلبن وفواكه وقشطة", "h-kamin": "مانجو وأيس كريم", "h-koshari": "كشري حلو بالصوصات",
    "h-qashtota": "قشطة وطبقات", "h-omali": "طبق الحلو المصري", "h-roz": "أرز بلبن بكل النكهات",
    "h-waffle": "وافل ساخن", "h-molten": "مولتن كيك سايح", "h-cheese": "تشيز كيك بارد",
    "h-batata": "بطاطا حلوة", "h-crepe": "كريب حلو", "h-tawagen": "طواجن صوص",
    "h-ice": "آيس كريم", "h-new": "بيت الشوكولاتة", "h-madlaa": "المدلعة بالفواكه", "h-add": "صوصات وإضافات"
  };
  var FEATURED = {
    c: [{ sec: "c-crip", name: "زنجر", label: "كريب زنجر" },
        { sec: "c-pizza", name: "زنجر", label: "بيتزا زنجر" },
        { sec: "c-energy", name: "نوتيلا", label: "كريب نوتيلا" },
        { sec: "c-pasta", name: "نجرسكو شاورما", label: "نجرسكو شاورما" }],
    h: [{ sec: "h-qonbula", name: "قنبلة", label: "قنبلة" },
        { sec: "h-koshari", name: "كشري دفعة", label: "كشري دفعة" },
        { sec: "h-waffle", name: "وافل فواكه", label: "وافل فواكه" },
        { sec: "h-cheese", name: "لوتس", label: "تشيز كيك لوتس" }]
  };
  var KITCHENS = [
    { brand: "c", title: "كريبانو", sub: "كريب حادق، بيتزا، فطير، بروست ووجبات", img: "img/brand-crepiano.jpg", tag: "حادق" },
    { brand: "h", title: "دفعة الحلو", sub: "كشري حلو، قشطوطة، وافل، تشيز كيك وآيس كريم", img: "img/brand-helwa.jpg", tag: "حلو" }
  ];

  /* ---------- تخزين ---------- */
  function load() {
    try {
      var c = JSON.parse(localStorage.getItem(LS_CART) || "{}");
      if (c && typeof c === "object") {
        if (c.c || c.h) {
          state.carts = { c: c.c || {}, h: c.h || {} };
        } else {
          /* سلة قديمة بصيغة واحدة: نوزعها على المطبخين حسب أول حرف من مفتاح الصنف */
          Object.keys(c).forEach(function (k) {
            var b = k.charAt(0) === "h" ? "h" : "c";
            state.carts[b][k] = c[k];
          });
        }
      }
      var u = JSON.parse(localStorage.getItem(LS_UI) || "{}");
      if (u.brand) state.brand = u.brand;
      if (u.branchId) state.branchId = u.branchId;
      if (u.info) state.info = u.info;
    } catch (e) {}
  }
  function saveCart() { try { localStorage.setItem(LS_CART, JSON.stringify(state.carts)); } catch (e) {} }
  function saveUI() {
    try { localStorage.setItem(LS_UI, JSON.stringify({ brand: state.brand, branchId: state.branchId, info: state.info })); } catch (e) {}
  }

  /* ---------- مساعدات ---------- */
  function $(s) { return document.querySelector(s); }
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function parseItem(s) {
    var p = s.split("|");
    var priceStr = p.pop() || "";
    var prices = priceStr.split(",").map(function (x) { return x.trim(); }).filter(function (x) { return x !== ""; });
    return { name: p[0], desc: p[1] || "", prices: prices };
  }
  function sectionsFor(brand) {
    return M.sections.filter(function (s) { return s.brand === brand; });
  }
  function branchesFor(brand) {
    return M.branches.filter(function (b) { return b.brand === brand; });
  }
  function branch() {
    var list = branchesFor(state.brand);
    for (var i = 0; i < list.length; i++) if (list[i].id === state.branchId) return list[i];
    return list[0];
  }
  function priceOf(item, si) {
    var p = item.prices[si];
    return p == null ? null : Number(p);
  }
  function itemKey(secId, idx, si) { return secId + "::" + idx + "::" + si; }
  function countItems(sec) { return sec.it.length; }
  function shortName(b) { return b ? String(b.name).replace(/^كريبانو\s*/, "") : "—"; }
  function brandCounts(brand) {
    var secs = sectionsFor(brand), n = 0;
    secs.forEach(function (s) { n += s.it.length; });
    return { sections: secs.length, items: n };
  }
  function flash(id) {
    var n = document.getElementById(id);
    if (!n) return;
    n.classList.add("flash");
    setTimeout(function () { n.classList.remove("flash"); }, 1200);
  }
  function scrollToId(id, extra) {
    var t = document.getElementById(id);
    if (!t) return;
    var hh = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--hh"), 10) || 62;
    var top = t.getBoundingClientRect().top + window.pageYOffset - hh - (extra == null ? 8 : extra);
    window.scrollTo({ top: top, behavior: "smooth" });
  }

  /* ---------- السلة ---------- */
  function curCart() { return state.carts[state.brand] || (state.carts[state.brand] = {}); }
  function cartLines() {
    var out = [];
    var cart = curCart();
    Object.keys(cart).forEach(function (k) {
      var l = cart[k];
      if (l && l.qty > 0) out.push({ key: k, line: l });
    });
    return out;
  }
  function cartCount() { return cartLines().reduce(function (a, x) { return a + x.line.qty; }, 0); }
  function cartTotal() { return cartLines().reduce(function (a, x) { return a + x.line.price * x.line.qty; }, 0); }
  function addToCart(sec, idx, item, si) {
    var price = priceOf(item, si);
    if (price == null || isNaN(price)) { toast("الصنف ده سعره مش واضح في المنيو — اسأل الفرع"); return; }
    var key = itemKey(sec.id, idx, si);
    var label = item.prices.length > 1 && sec.sizes ? sec.sizes[si] : "";
    var cart = curCart();
    if (!cart[key]) {
      cart[key] = { name: item.name, section: sec.name, size: label, price: price, qty: 0 };
    }
    cart[key].qty++;
    saveCart(); paintCart(); toast("تمت الإضافة ✓");
  }
  function bump(key, d) {
    var cart = curCart();
    var l = cart[key];
    if (!l) return;
    l.qty += d;
    if (l.qty <= 0) delete cart[key];
    saveCart(); paintCart();
  }

  /* ---------- الهيدر ---------- */
  function paintBrands() {
    var btns = document.querySelectorAll(".brand-btn");
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-brand") === state.brand;
      btns[i].classList.toggle("is-on", on);
      btns[i].setAttribute("aria-selected", on ? "true" : "false");
    }
    document.body.setAttribute("data-brand", state.brand);
  }
  function paintBranch() {
    var b = branch();
    $("#branchName").textContent = shortName(b);
    $("#branchBtn").setAttribute("title", b ? b.name + " — " + b.addr : "");
    $("#drawerBranch").textContent = b ? b.name : "—";
    $("#sendPhone").textContent = b ? b.phones[0] : "—";
    if (b) $("#heroCall").setAttribute("href", "tel:" + b.phones[0]);
    var panel = $("#branchPanel");
    panel.innerHTML = "";
    branchesFor(state.brand).forEach(function (br) {
      var btn = el("button", br.id === (b && b.id) ? "is-on" : "");
      btn.type = "button";
      btn.appendChild(el("strong", "", br.name));
      btn.appendChild(el("span", "bnum", br.phones.join(" / ")));
      btn.appendChild(el("span", "baddr", br.addr));
      btn.onclick = function () {
        state.branchId = br.id; saveUI(); paintBranch(); panel.hidden = true;
        $("#branchBtn").setAttribute("aria-expanded", "false");
      };
      panel.appendChild(btn);
    });
  }

  /* ---------- الهيرو والمطابخ ---------- */
  function paintHeroStats() {
    var c = brandCounts(state.brand);
    var box = $("#heroStats");
    box.innerHTML = "";
    var rows = [
      [String(c.sections), "قسم"],
      [String(c.items), "صنف"],
      [String(branchesFor(state.brand).length), "فرع"],
      ["واتساب", "الطلب"]
    ];
    rows.forEach(function (r) {
      var li = el("li");
      li.appendChild(el("b", "", r[0]));
      li.appendChild(el("span", "", r[1]));
      box.appendChild(li);
    });
  }
  function paintKitchens() {
    var grid = $("#kitchenGrid");
    grid.innerHTML = "";
    KITCHENS.forEach(function (k) {
      var a = el("a", "kitchen" + (k.brand === state.brand ? " is-on" : ""));
      a.href = "#cats";
      var img = el("img");
      img.src = k.img; img.alt = k.title; img.loading = "lazy"; img.decoding = "async";
      a.appendChild(img);
      a.appendChild(el("span", "kitchen-tag", k.tag));
      var inn = el("div", "kitchen-in");
      var cnt = brandCounts(k.brand);
      inn.appendChild(el("b", "", k.title));
      inn.appendChild(el("span", "", k.sub + " · " + cnt.items + " صنف"));
      a.appendChild(inn);
      a.onclick = function (ev) {
        ev.preventDefault();
        if (state.brand !== k.brand) setBrand(k.brand);
        setTimeout(function () { scrollToId("cats", 16); }, 60);
      };
      grid.appendChild(a);
    });
  }

  /* ---------- الأكثر طلباً ---------- */
  function findItem(secId, name) {
    var secs = M.sections.filter(function (s) { return s.id === secId; });
    if (!secs.length) return null;
    var sec = secs[0];
    for (var i = 0; i < sec.it.length; i++) {
      var it = parseItem(sec.it[i]);
      if (it.name === name) return { sec: sec, idx: i, item: it };
    }
    return null;
  }
  function paintFeatured() {
    var rail = $("#featRail");
    rail.innerHTML = "";
    (FEATURED[state.brand] || []).forEach(function (f) {
      var hit = findItem(f.sec, f.name);
      if (!hit) return;
      var it = hit.item;
      var card = el("article", "feat");
      var img = el("img");
      img.src = IMG[f.sec] || ""; img.alt = ALT[f.sec] || f.label; img.loading = "lazy"; img.decoding = "async";
      card.appendChild(img);
      var body = el("div", "feat-body");
      body.appendChild(el("div", "feat-name", f.label || it.name));
      var row = el("div", "feat-row");
      var price = el("div", "feat-price", it.prices[0] + " ج.م");
      if (it.prices.length > 1 && hit.sec.sizes) {
        price.appendChild(el("small", "", " · " + (hit.sec.sizes[0] || "")));
      }
      row.appendChild(price);
      var add = el("button", "add", "+");
      add.type = "button";
      add.setAttribute("aria-label", "أضف " + (f.label || it.name));
      add.onclick = function () { addToCart(hit.sec, hit.idx, it, 0); };
      row.appendChild(add);
      body.appendChild(row);
      card.appendChild(body);
      rail.appendChild(card);
    });
  }

  /* ---------- الأقسام ---------- */
  function paintCats() {
    var grid = $("#catGrid");
    grid.innerHTML = "";
    var secs = sectionsFor(state.brand);
    $("#catsCount").textContent = secs.length + " قسم";
    secs.forEach(function (s) {
      var a = el("a", "cat" + (IMG[s.id] ? "" : " ph"));
      a.href = "#sec-" + s.id;
      if (IMG[s.id]) {
        var img = el("img");
        img.src = IMG[s.id]; img.alt = ALT[s.id] || s.name; img.loading = "lazy"; img.decoding = "async";
        a.appendChild(img);
      }
      var inn = el("div", "cat-in");
      inn.appendChild(el("b", "", s.name));
      inn.appendChild(el("span", "", countItems(s) + " صنف · " + (TAG[s.id] || "")));
      a.appendChild(inn);
      a.onclick = function (ev) { ev.preventDefault(); scrollToId("sec-" + s.id, 96); flash("sec-" + s.id); };
      grid.appendChild(a);
    });
  }

  /* ---------- التبويبات ---------- */
  function paintTabs(secs) {
    var tabs = $("#tabs");
    tabs.innerHTML = "";
    secs.forEach(function (s) {
      var b = el("button", "tab", s.name);
      b.type = "button";
      b.setAttribute("data-target", "sec-" + s.id);
      b.onclick = function () { scrollToId("sec-" + s.id, 96); };
      tabs.appendChild(b);
    });
  }
  function markTab(id) {
    var tabs = document.querySelectorAll(".tab");
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute("data-target") === id;
      tabs[i].classList.toggle("is-on", on);
      if (on && tabs[i].scrollIntoView) {
        var r = tabs[i].getBoundingClientRect(), pr = tabs[i].parentNode.getBoundingClientRect();
        if (r.left < pr.left || r.right > pr.right) {
          tabs[i].parentNode.scrollLeft += (r.left - pr.left) - 60;
        }
      }
    }
  }

  /* ---------- المنيو ---------- */
  function visibleSections() {
    var secs = sectionsFor(state.brand);
    var q = state.q.trim();
    if (!q) return secs;
    return secs.map(function (s) {
      var hits = s.it.filter(function (x) {
        var it = parseItem(x);
        return (it.name + " " + it.desc).indexOf(q) > -1;
      });
      if (!hits.length) return null;
      return { id: s.id, brand: s.brand, name: s.name, sizes: s.sizes, it: hits };
    }).filter(Boolean);
  }
  function card(sec, raw, idx) {
    var it = parseItem(raw);
    var c = el("article", "item");
    var main = el("div", "item-main");
    main.appendChild(el("h3", "", it.name));
    if (it.desc) main.appendChild(el("div", "item-desc", it.desc));
    c.appendChild(main);

    var buy = el("div", "item-buy");
    var multi = it.prices.length > 1 && sec.sizes;
    if (!multi) {
      var price = it.prices[0];
      if (price != null) {
        var sp = el("div", "single-price", price + " ج.م");
        buy.appendChild(sp);
      } else {
        buy.appendChild(el("div", "noprice", "السعر في الفرع"));
      }
      c.appendChild(buy);
      if (price != null) {
        var add1 = el("button", "add", "أضف");
        add1.type = "button";
        add1.onclick = function () { addToCart(sec, idx, it, 0); };
        c.appendChild(add1);
      }
      return c;
    }
    var wrap = el("div", "prices");
    var key = sec.id + "#" + idx;
    var selIdx = state.sel[key] == null ? 0 : state.sel[key];
    it.prices.forEach(function (p, si) {
      var b = el("button", "pill" + (si === selIdx ? " is-on" : ""));
      b.type = "button";
      b.appendChild(el("small", "", sec.sizes[si] || ""));
      b.appendChild(el("span", "", p + " ج.م"));
      b.onclick = function () {
        state.sel[key] = si;
        var pills = wrap.querySelectorAll(".pill");
        for (var j = 0; j < pills.length; j++) pills[j].classList.remove("is-on");
        b.classList.add("is-on");
      };
      wrap.appendChild(b);
    });
    buy.appendChild(wrap);
    c.appendChild(buy);
    var add = el("button", "add", "أضف");
    add.type = "button";
    add.onclick = function () { addToCart(sec, idx, it, state.sel[key] == null ? 0 : state.sel[key]); };
    c.appendChild(add);
    return c;
  }
  function paintMenu() {
    var secs = visibleSections();
    var menu = $("#menu");
    menu.innerHTML = "";
    paintTabs(secs);
    $("#empty").hidden = secs.length > 0;
    secs.forEach(function (s) {
      var wrap = el("section", "sec");
      wrap.id = "sec-" + s.id;
      var head = el("div", "sec-head");
      var thumb = el("div", "sec-thumb" + (IMG[s.id] ? "" : " ph"));
      if (IMG[s.id]) {
        var im = el("img");
        im.src = IMG[s.id]; im.alt = ALT[s.id] || s.name; im.loading = "lazy"; im.decoding = "async";
        thumb.appendChild(im);
      } else {
        thumb.textContent = "✦";
      }
      head.appendChild(thumb);
      var htxt = el("div");
      htxt.appendChild(el("h2", "", s.name));
      var note = countItems(s) + " صنف";
      if (s.sizes && s.it.some(function (x) { return parseItem(x).prices.length > 1; })) {
        note += " · اختار المقاس: " + s.sizes.join(" / ");
      }
      htxt.appendChild(el("p", "", note));
      head.appendChild(htxt);
      wrap.appendChild(head);
      var items = el("div", "items");
      s.it.forEach(function (raw, i) { items.appendChild(card(s, raw, i)); });
      wrap.appendChild(items);
      menu.appendChild(wrap);
    });
  }

  /* ---------- الفروع ---------- */
  function paintBranchCards() {
    var grid = $("#branchGrid");
    grid.innerHTML = "";
    M.branches.forEach(function (br) {
      var c = el("div", "bcard");
      c.appendChild(el("b", "", br.name));
      c.appendChild(el("p", "", br.addr));
      var links = el("div", "blinks");
      var tel = el("a", "blink", br.phones[0]);
      tel.href = "tel:" + br.phones[0];
      links.appendChild(tel);
      var wa = el("a", "blink wa", "واتساب");
      wa.href = "https://wa.me/" + br.wa;
      wa.target = "_blank"; wa.rel = "noopener";
      links.appendChild(wa);
      c.appendChild(links);
      grid.appendChild(c);
    });
  }

  /* ---------- السلة (الرسم) ---------- */
  function paintCart() {
    var n = cartCount(), t = cartTotal();
    $("#cbCount").textContent = n;
    $("#cbCount2").textContent = n;
    $("#cbTotal").textContent = t;
    $("#dTotal").textContent = t;
    $("#cartBar").setAttribute("data-n", n);
    var list = $("#cartList");
    list.innerHTML = "";
    var lines = cartLines();
    $("#cartEmpty").hidden = lines.length > 0;
    lines.forEach(function (x) {
      var l = x.line;
      var row = el("div", "ci");
      var info = el("div", "ci-info");
      info.appendChild(el("div", "ci-name", l.name));
      if (l.size) info.appendChild(el("div", "ci-size", l.size));
      info.appendChild(el("div", "ci-price", (l.price * l.qty) + " ج.م"));
      var q = el("div", "qty");
      var plus = el("button", "", "+"); plus.type = "button";
      plus.setAttribute("aria-label", "زود");
      plus.onclick = function () { bump(x.key, 1); };
      var num = el("span", "", String(l.qty));
      var minus = el("button", "", "−"); minus.type = "button";
      minus.setAttribute("aria-label", "قلل");
      minus.onclick = function () { bump(x.key, -1); };
      q.appendChild(plus); q.appendChild(num); q.appendChild(minus);
      row.appendChild(info); row.appendChild(q);
      list.appendChild(row);
    });
    $("#sendBtn").disabled = lines.length === 0;
  }

  /* ---------- الطلب ---------- */
  function orderText() {
    var b = branch();
    var lines = cartLines();
    var out = [];
    out.push("*طلب من " + (state.brand === "h" ? "دفعة الحلو" : "كريبانو") + " — " + b.name + "*");
    out.push("———————————");
    lines.forEach(function (x) {
      var l = x.line;
      out.push("• " + l.qty + " × " + l.name + (l.size ? " (" + l.size + ")" : "") + " — " + (l.price * l.qty) + " ج.م");
    });
    out.push("———————————");
    out.push("*الإجمالي: " + cartTotal() + " ج.م*");
    out.push("");
    out.push("الاسم: " + (state.info.name || ""));
    out.push("الموبايل: " + (state.info.phone || ""));
    if (state.info.addr) out.push("العنوان: " + state.info.addr);
    if (state.info.notes) out.push("ملاحظات: " + state.info.notes);
    out.push("");
    out.push("(الفرع: " + b.addr + ")");
    return out.join("\n");
  }
  function validate() {
    var name = ($("#fName").value || "").trim();
    var phone = ($("#fPhone").value || "").trim();
    if (!name) { toast("اكتب اسمك الأول"); $("#fName").focus(); return false; }
    if (!/^0?1[0-9]{9}$/.test(phone.replace(/\s|-/g, ""))) { toast("رقم الموبايل مش مظبوط (11 رقم يبدأ بـ 01)"); $("#fPhone").focus(); return false; }
    return true;
  }
  function readForm() {
    state.info = {
      name: ($("#fName").value || "").trim(),
      phone: ($("#fPhone").value || "").trim(),
      addr: ($("#fAddr").value || "").trim(),
      notes: ($("#fNotes").value || "").trim()
    };
    saveUI();
  }
  function send() {
    if (!cartCount()) { toast("السلة فاضية"); return; }
    if (!validate()) return;
    readForm();
    var b = branch();
    var url = "https://wa.me/" + b.wa + "?text=" + encodeURIComponent(orderText());
    window.open(url, "_blank");
    toast("لو واتساب مفتحش، اضغط «نسخ الطلب» وابعته بنفسك");
  }
  function copyOrder() {
    if (!cartCount()) { toast("السلة فاضية"); return; }
    readForm();
    var txt = orderText();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () { toast("تم نسخ الطلب ✓"); }, function () { fallbackCopy(txt); });
    } else fallbackCopy(txt);
  }
  function fallbackCopy(txt) {
    var ta = document.createElement("textarea");
    ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); toast("تم نسخ الطلب ✓"); } catch (e) { toast("مش قادر أنسخ — علّم وانسخ يدوي"); }
    document.body.removeChild(ta);
  }

  /* ---------- توست ---------- */
  var toastTimer = null;
  function toast(msg) {
    var box = document.querySelector(".toast");
    if (!box) { box = el("div", "toast"); document.body.appendChild(box); }
    box.innerHTML = "";
    box.appendChild(el("span", "", msg));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { box.innerHTML = ""; }, 2600);
  }

  /* ---------- الدروار ---------- */
  function openDrawer(open) {
    $("#drawer").hidden = !open;
    $("#scrim").hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) { $("#drawer").scrollTop = 0; }
  }

  /* ---------- حركة وتمرير ---------- */
  var hdrH = 62, lastY = 0;
  function layoutVars() {
    var hdr = document.querySelector(".hdr");
    hdrH = hdr.offsetHeight;
    document.documentElement.style.setProperty("--hh", hdrH + "px");
  }
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    var hdr = document.querySelector(".hdr");
    if (y > 320 && y > lastY + 4) hdr.classList.add("is-hidden");
    else if (y < lastY - 4 || y < 200) hdr.classList.remove("is-hidden");
    lastY = y;
    spy();
  }
  var spyRaf = null;
  function spy() {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(function () {
      spyRaf = null;
      var secs = document.querySelectorAll(".sec");
      if (!secs.length) return;
      var off = hdrH + 110, cur = secs[0].id;
      for (var i = 0; i < secs.length; i++) {
        if (secs[i].getBoundingClientRect().top - off <= 0) cur = secs[i].id;
      }
      markTab(cur);
    });
  }
  function setupReveal() {
    var items = document.querySelectorAll(".sec, .cat, .feat, .kitchen, .bcard");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    for (var i = 0; i < items.length; i++) {
      if (items[i].classList.contains("reveal")) { io.observe(items[i]); }
    }
  }

  /* ---------- التثبيت ---------- */
  function setBrand(brand) {
    state.brand = brand;
    var list = branchesFor(brand);
    state.branchId = list[0].id;
    state.q = ""; $("#q").value = ""; $("#clearQ").hidden = true;
    saveUI();
    paintBrands(); paintBranch(); paintHeroStats(); paintKitchens(); paintFeatured(); paintCats(); paintMenu(); paintCart();
    layoutVars(); spy();
  }
  function bind() {
    document.querySelectorAll(".brand-btn").forEach(function (b) {
      b.onclick = function () {
        var br = b.getAttribute("data-brand");
        if (br === state.brand) return;
        setBrand(br);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
    $("#branchBtn").onclick = function () {
      var p = $("#branchPanel");
      p.hidden = !p.hidden;
      $("#branchBtn").setAttribute("aria-expanded", p.hidden ? "false" : "true");
    };
    document.addEventListener("click", function (e) {
      var p = $("#branchPanel");
      if (!p.hidden && !p.contains(e.target) && !$("#branchBtn").contains(e.target)) {
        p.hidden = true;
        $("#branchBtn").setAttribute("aria-expanded", "false");
      }
    });
    var t = null;
    $("#q").addEventListener("input", function (e) {
      clearTimeout(t);
      var v = e.target.value;
      $("#clearQ").hidden = !v;
      t = setTimeout(function () { state.q = v; paintMenu(); spy(); }, 160);
    });
    $("#clearQ").onclick = function () {
      $("#q").value = ""; state.q = ""; $("#clearQ").hidden = true; paintMenu(); $("#q").focus();
    };
    $("#cartTop").onclick = function () { openDrawer(true); };
    $("#cartBar").onclick = function () { openDrawer(true); };
    $("#closeDrawer").onclick = function () { openDrawer(false); };
    $("#scrim").onclick = function () { openDrawer(false); };
    $("#sendBtn").onclick = send;
    $("#copyBtn").onclick = copyOrder;
    ["fName", "fPhone", "fAddr", "fNotes"].forEach(function (id) {
      var n = document.getElementById(id);
      n.addEventListener("change", readForm);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { openDrawer(false); $("#branchPanel").hidden = true; }
    });
    window.addEventListener("resize", function () { layoutVars(); spy(); });
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- ابدأ ---------- */
  load();
  var list = branchesFor(state.brand);
  if (!list.length) state.brand = "c";
  list = branchesFor(state.brand);
  if (!list.some(function (b) { return b.id === state.branchId; })) state.branchId = list[0].id;
  $("#fName").value = state.info.name || "";
  $("#fPhone").value = state.info.phone || "";
  $("#fAddr").value = state.info.addr || "";
  $("#fNotes").value = state.info.notes || "";
  paintBrands(); paintBranch(); paintHeroStats(); paintKitchens(); paintFeatured();
  paintCats(); paintMenu(); paintBranchCards(); paintCart(); bind();
  layoutVars();
  setupReveal();
  setTimeout(function () { layoutVars(); spy(); }, 300);
})();
