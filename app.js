/* app.js — المنيو، السلة، والطلب على واتساب */
(function () {
  "use strict";
  var M = window.MENU;
  var LS_CART = "crepiano_cart_v1", LS_UI = "crepiano_ui_v1";
  var state = { brand: "c", branchId: "", cart: {}, info: {}, q: "", sel: {} };

  /* ---------- تخزين ---------- */
  function load() {
    try {
      var c = JSON.parse(localStorage.getItem(LS_CART) || "{}");
      if (c && typeof c === "object") state.cart = c;
      var u = JSON.parse(localStorage.getItem(LS_UI) || "{}");
      if (u.brand) state.brand = u.brand;
      if (u.branchId) state.branchId = u.branchId;
      if (u.info) state.info = u.info;
    } catch (e) {}
  }
  function saveCart() { try { localStorage.setItem(LS_CART, JSON.stringify(state.cart)); } catch (e) {} }
  function saveUI() {
    try { localStorage.setItem(LS_UI, JSON.stringify({ brand: state.brand, branchId: state.branchId, info: state.info })); } catch (e) {}
  }

  /* ---------- مساعدات ---------- */
  var $ = function (s) { return document.querySelector(s); };
  function el(tag, cls, txt) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (txt != null) n.textContent = txt;
    return n;
  }
  function money(n) { return String(n); }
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

  /* ---------- السلة ---------- */
  function cartLines() {
    var out = [];
    Object.keys(state.cart).forEach(function (k) {
      var l = state.cart[k];
      if (l && l.qty > 0) out.push({ key: k, line: l });
    });
    return out;
  }
  function cartCount() {
    return cartLines().reduce(function (a, x) { return a + x.line.qty; }, 0);
  }
  function cartTotal() {
    return cartLines().reduce(function (a, x) { return a + x.line.price * x.line.qty; }, 0);
  }
  function addToCart(sec, idx, item, si) {
    var price = priceOf(item, si);
    if (price == null || isNaN(price)) { toast("الصنف ده سعره مش واضح في المنيو — اسأل الفرع"); return; }
    var key = itemKey(sec.id, idx, si);
    var label = item.prices.length > 1 && sec.sizes ? sec.sizes[si] : "";
    if (!state.cart[key]) {
      state.cart[key] = { name: item.name, section: sec.name, size: label, price: price, qty: 0 };
    }
    state.cart[key].qty++;
    saveCart(); paintCart(); toast("تمت الإضافة ✓");
  }
  function bump(key, d) {
    var l = state.cart[key];
    if (!l) return;
    l.qty += d;
    if (l.qty <= 0) delete state.cart[key];
    saveCart(); paintCart();
  }

  /* ---------- رسم الهيدر ---------- */
  function paintBrands() {
    var btns = document.querySelectorAll(".brand-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle("is-on", btns[i].getAttribute("data-brand") === state.brand);
    }
    document.body.setAttribute("data-brand", state.brand);
  }
  function paintBranch() {
    var b = branch();
    $("#branchName").textContent = b ? b.name : "—";
    $("#drawerBranch").textContent = b ? b.name : "—";
    $("#sendPhone").textContent = b ? b.phones[0] : "—";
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
      };
      panel.appendChild(btn);
    });
  }

  /* ---------- رسم التبويبات والمنيو ---------- */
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
      return { id: s.id, brand: s.brand, name: s.name, sizes: s.sizes, it: hits, filtered: true };
    }).filter(Boolean);
  }
  function paintTabs(secs) {
    var tabs = $("#tabs");
    tabs.innerHTML = "";
    secs.forEach(function (s, i) {
      var b = el("button", "tab" + (i === 0 ? " is-on" : ""), s.name);
      b.type = "button";
      b.onclick = function () {
        var all = document.querySelectorAll(".tab");
        for (var j = 0; j < all.length; j++) all[j].classList.remove("is-on");
        b.classList.add("is-on");
        var target = document.getElementById("sec-" + s.id);
        if (target) {
          var off = target.getBoundingClientRect().top + window.scrollY - 160;
          window.scrollTo({ top: off, behavior: "smooth" });
        }
      };
      tabs.appendChild(b);
    });
  }
  function card(sec, raw, idx) {
    var it = parseItem(raw);
    var c = el("div", "card");
    var head = el("div", "card-head");
    var info = el("div");
    info.style.flex = "1";
    info.appendChild(el("div", "card-name", it.name));
    if (it.desc) info.appendChild(el("div", "card-desc", it.desc));
    head.appendChild(info);

    var multi = it.prices.length > 1 && sec.sizes;
    var key = sec.id + "#" + idx;
    if (!multi) {
      var price = it.prices[0];
      if (price != null) head.appendChild(el("div", "single-price", price + " ج.م"));
      else head.appendChild(el("div", "noprice", "السعر في الفرع"));
      c.appendChild(head);
      if (price != null) {
        var add1 = el("button", "add", "أضف");
        add1.type = "button";
        add1.style.marginTop = "10px";
        add1.onclick = function () { addToCart(sec, idx, it, 0); };
        c.appendChild(add1);
      }
      return c;
    }
    c.appendChild(head);
    var wrap = el("div", "prices");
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
    var add = el("button", "add", "أضف");
    add.type = "button";
    add.style.marginTop = "10px";
    add.onclick = function () { addToCart(sec, idx, it, state.sel[key] == null ? 0 : state.sel[key]); };
    c.appendChild(wrap);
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
      var wrap = el("section");
      wrap.id = "sec-" + s.id;
      wrap.appendChild(el("h2", "sec-title", s.name));
      if (s.sizes && s.it.some(function (x) { return parseItem(x).prices.length > 1; })) {
        wrap.appendChild(el("p", "sec-note", "اختار المقاس: " + s.sizes.join(" / ")));
      }
      s.it.forEach(function (raw, i) {
        wrap.appendChild(card(s, raw, i));
      });
      menu.appendChild(wrap);
    });
  }

  /* ---------- السلة (الرسم) ---------- */
  function paintCart() {
    var n = cartCount(), t = cartTotal();
    $("#cbCount").textContent = n;
    $("#cbTotal").textContent = money(t);
    $("#dTotal").textContent = money(t);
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
      var minus = el("button", "", "−"); minus.type = "button";
      minus.onclick = function () { bump(x.key, -1); };
      var num = el("span", "", String(l.qty));
      var plus = el("button", "", "+"); plus.type = "button";
      plus.onclick = function () { bump(x.key, 1); };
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
    out.push("*طلب من كريبانو — " + b.name + "*");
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
  }

  /* ---------- التثبيت ---------- */
  function layoutVars() {
    var tb = document.querySelector(".topbar").offsetHeight;
    var sw = document.querySelector(".searchwrap").offsetHeight;
    document.documentElement.style.setProperty("--st1", tb + "px");
    document.documentElement.style.setProperty("--st2", (tb + sw) + "px");
  }

  function bind() {
    document.querySelectorAll(".brand-btn").forEach(function (b) {
      b.onclick = function () {
        state.brand = b.getAttribute("data-brand");
        var list = branchesFor(state.brand);
        state.branchId = list[0].id;
        state.q = ""; $("#q").value = "";
        saveUI(); paintBrands(); paintBranch(); paintMenu(); layoutVars();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
    $("#branchBtn").onclick = function () {
      var p = $("#branchPanel");
      p.hidden = !p.hidden;
    };
    var t = null;
    $("#q").addEventListener("input", function (e) {
      clearTimeout(t);
      var v = e.target.value;
      t = setTimeout(function () { state.q = v; paintMenu(); layoutVars(); }, 160);
    });
    $("#cartBar").onclick = function () { openDrawer(true); };
    $("#closeDrawer").onclick = function () { openDrawer(false); };
    $("#scrim").onclick = function () { openDrawer(false); };
    $("#sendBtn").onclick = send;
    $("#copyBtn").onclick = copyOrder;
    ["fName", "fPhone", "fAddr", "fNotes"].forEach(function (id) {
      var n = document.getElementById(id);
      n.addEventListener("change", readForm);
    });
    window.addEventListener("resize", layoutVars);
  }

  /* ---------- ابدأ ---------- */
  load();
  var list = branchesFor(state.brand);
  if (!list.some(function (b) { return b.id === state.branchId; })) state.branchId = list[0].id;
  $("#fName").value = state.info.name || "";
  $("#fPhone").value = state.info.phone || "";
  $("#fAddr").value = state.info.addr || "";
  $("#fNotes").value = state.info.notes || "";
  paintBrands(); paintBranch(); paintMenu(); paintCart(); bind();
  layoutVars();
  setTimeout(layoutVars, 300);
})();
