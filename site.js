
/* One-folder version: page links get the store's name in front (men-shop.html, women-cart.html). */
(function(){
  var st = document.body.getAttribute("data-store"); if (!st) return;
  var re = /^(index|shop|product|custom|story|cart|terms|privacy|family|events|gift|piece|fabrics|care)\.html/;
  function one(a){ var h = a.getAttribute("href"); if (h && re.test(h)) a.setAttribute("href", st + "-" + h); }
  function all(r){ if (r.nodeType !== 1) return; if (r.tagName === "A") one(r); r.querySelectorAll && r.querySelectorAll("a[href]").forEach(one); }
  all(document.body);
  new MutationObserver(function(ms){ ms.forEach(function(m){
    if (m.type === "attributes") one(m.target); else m.addedNodes.forEach(all);
  }); }).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ["href"]});
})();

/* Mamounia site loader. It gets the content you set in the admin's Website design tab
   (photos, products, prices, text and settings), puts it on the page, then starts the store.
   If the admin can't be reached, the site uses the last content it saw, or the built-in defaults. */
var MM_API = "https://mamounia-admin.onrender.com";   // your admin address, e.g. "https://mamounia-admin.onrender.com" (no slash at the end)

(function(){
  var store = document.body.getAttribute("data-store");
  var API = (window.MM_API || "").replace(/\/$/, "");
  window.MM_IMG = function(id){ return /^(https?:|\.|\/|data:)/.test(id) ? id : API + "/api/public/img/" + id; };
  var CK = "mamounia-site-cache-v1", started = false;

  // A store can be closed from the admin (Edit website > "Men's website: Open/Closed").
  // Its pages then show a "coming soon" screen instead of the shop.
  function lockPage(st, set){
    if (!st || document.getElementById("mm-locked")) return;
    var other = st === "men" ? "women" : "men", otherOpen = !(set || {})["locked_" + other];
    var d = document.createElement("div"); d.id = "mm-locked"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Coming soon");
    d.innerHTML = '<div class="mm-lk-in"><img src="' + st + '-logo.png" alt="Mamounia" width="1100" height="388"><p class="mm-lk-eye">Coming soon</p>' +
      '<h1>Our ' + (st === "men" ? "men\u2019s" : "women\u2019s") + ' collection is on its way</h1>' +
      '<p>Follow <a href="https://instagram.com/mamouniacollection" target="_blank" rel="noopener">@mamouniacollection</a> to hear the moment it opens.</p>' +
      (otherOpen ? '<a class="btn primary mm-lk-go" href="' + other + '-index.html">Visit the ' + (other === "men" ? "men\u2019s" : "women\u2019s") + ' collection \u2192</a>' : '') + '</div>';
    document.body.appendChild(d); document.documentElement.classList.add("mm-is-locked");
  }
  function unlockPage(){ var d = document.getElementById("mm-locked"); if (d) d.remove(); document.documentElement.classList.remove("mm-is-locked"); }
  try { var c0 = JSON.parse(localStorage.getItem(CK)); if (store && c0 && c0.data && (c0.data.settings || {})["locked_" + store]) lockPage(store, c0.data.settings); } catch(e){}

  function boot(){
    ["store.js", "extra.js", "i18n.js"].forEach(function(f){
      var s = document.createElement("script"); s.src = "" + f + (window.MM_VER ? "?v=" + window.MM_VER : ""); s.async = false; document.body.appendChild(s);
    });
  }
  function eachText(root, fn){
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null), n;
    while ((n = w.nextNode())) { var p = n.parentNode; if (p && (p.tagName === "SCRIPT" || p.tagName === "STYLE")) continue; fn(n); }
  }
  function apply(c){
    if (!c || typeof c !== "object") return;
    // products, prices, photos, badges, stock
    ["men", "women"].forEach(function(k){
      var list = c.products && c.products[k];
      if (Array.isArray(list) && list.length) PRODUCTS[k] = list.map(function(p){
        return {id: p.id, name: p.name || "", cat: p.cat, season: p.season || "all", fabric: p.fabric || "", note: p.note || "", desc: p.desc || "",
                price: p.price === "" || p.price == null ? null : +p.price, colors: p.colors || [], photos: p.photos || [],
                hidden: !!p.hidden, badge: p.badge || "", onClearance: !!p.onClearance, wasPrice: p.wasPrice ? +p.wasPrice : null, pairs: Array.isArray(p.pairs) ? p.pairs : [], fitUp: !!p.fitUp, fitW: Array.isArray(p.fitW) ? p.fitW : null, occ: p.occ && typeof p.occ === "object" ? Object.keys(p.occ).filter(function(k){ return p.occ[k]; }) : [], preorder: !!p.preorder, preorderDate: p.preorderDate || "", soldOut: !!p.soldOut && !p.preorder, sizesLeft: p.preorder ? null : p.sizesLeft || null, origin: p.origin || "", sizes: Array.isArray(p.sizes) && p.sizes.length ? p.sizes.map(String) : null,
                variants: (p.variants || []).filter(function(v){ return v && v.name; }).map(function(v){ return {name: v.name, hex: v.hex || "", hex2: v.hex2 || "", split: !!v.split, over: v.over || "", photos: v.photos || [], price: v.price != null && v.price !== "" ? +v.price : null, wasPrice: v.wasPrice ? +v.wasPrice : null, onClearance: !!v.onClearance, soldOut: !p.preorder && (!!v.soldOut || v.status === "soldout"), sizesLeft: p.preorder ? null : v.sizesLeft || null, status: v.status || "", left: v.left === "" || v.left == null ? null : +v.left, fit: Array.isArray(v.fit) && v.fit.length ? v.fit : null}; })};
      });
    });
    window.MM_SETTINGS = c.settings || {};
    window.MM_FINFO = {}; ["men", "women"].forEach(function(st){ window.MM_FINFO[st] = (((c.fabrics || {})[st]) || {}).info || {}; });
    window.MM_PAY = c.pay || {};
    if (store) { if (window.MM_SETTINGS["locked_" + store]) lockPage(store, window.MM_SETTINGS); else unlockPage(); }
    // sensible defaults, so the site never shows a [PLACEHOLDER] when a field is left empty in the admin
    var fso = (c.settings || {}).free_ship_over;
    var tokens = {"[YOUR THRESHOLD]": "$" + (fso === "" || fso == null ? "99" : String(fso).replace(/^\$/, "")), "[SHIP DAYS]": "2", "[MADE TO ORDER WEEKS]": "3", "[REPLY DAYS]": "2",
      "[YOUR POLICY]": "Returns within 14 days, unworn with tags, with a free return label", "[EID PREORDER DATE]": "March 1"};
    Object.keys(c.tokens || {}).forEach(function(t){ if (c.tokens[t]) tokens[t] = c.tokens[t]; });
    tokens["[YOUR CODE]"] = window.MM_SETTINGS.offer_code || "WELCOME10";
    window.MM_TOKENS = tokens;
    // the pages carry the default values (so robots never see a [PLACEHOLDER]); put in the admin's values and
    // join each sentence back into one piece of text, so the Arabic and Urdu translations still match it
    document.querySelectorAll("[data-tok]").forEach(function(el){ var v = tokens[el.getAttribute("data-tok")] || el.textContent, p = el.parentNode; if (!p) return; p.replaceChild(document.createTextNode(v), el); p.normalize(); });
    // fill in the [PLACEHOLDERS] everywhere (text, links and form hints)
    var keys = Object.keys(tokens);
    if (keys.length) {
      var swap = function(v){ keys.forEach(function(t){ if (v.indexOf(t) > -1) v = v.split(t).join(tokens[t]); }); return v; };
      eachText(document.body, function(n){ if (n.nodeValue.indexOf("[") > -1) { var v = swap(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; } });
      document.querySelectorAll("[href*='['],[placeholder*='['],[title*='['],[alt*='[']").forEach(function(el){
        ["href", "placeholder", "title", "alt"].forEach(function(a){ var v = el.getAttribute(a); if (v && v.indexOf("[") > -1) el.setAttribute(a, swap(v)); });
      });
      document.title = swap(document.title);
    }
    // contact details typed in the admin (Website > Text and settings) replace the ones in the pages
    var ct = c.tokens || {}, http = function(u){ return /^https:\/\//i.test(u || "") ? u : ""; };
    [["[INSTAGRAM LINK]", "instagram.com/"], ["[TIKTOK LINK]", "tiktok.com/"]].forEach(function(x){ var u = http(ct[x[0]]); if (u) document.querySelectorAll('a[href*="' + x[1] + 'mamouniacollection"],a[href*="' + x[1] + '@mamouniacollection"]').forEach(function(a){ a.href = u; }); });
    var em = String(ct["[YOUR EMAIL]"] || "").trim(), tel = String(ct["[YOUR NUMBER]"] || "").trim(), dig = tel.replace(/[^\d+]/g, "");
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) document.querySelectorAll('a[href^="mailto:mamouniacollection@"]').forEach(function(a){ a.href = "mailto:" + em; if (a.textContent.indexOf("@") > -1) a.textContent = em; });
    if (dig.replace(/\D/g, "").length >= 10 && !document.querySelector(".mm-tel")) {
      var telA = function(){ var a = document.createElement("a"); a.className = "mm-tel"; a.href = "tel:" + dig; a.dir = "ltr"; a.textContent = tel; return a; };
      document.querySelectorAll('.site-footer a[href$="-contact.html"]').forEach(function(a){ a.insertAdjacentElement("afterend", telA()); });
      document.querySelectorAll(".mm-tr-help").forEach(function(p){ if (!p.querySelector('a[href^="mailto:"]')) return; var q = document.createElement("p"); q.className = "mm-tr-help"; q.appendChild(telA()); p.insertAdjacentElement("afterend", q); });
    }
    // contact links not filled in yet: hide them instead of showing a broken link
    document.querySelectorAll("a[href*='[']").forEach(function(a){ var li = a.closest("li"); (li || a).style.display = "none"; });
    eachText(document.body, function(n){ if (/\[(YOUR EMAIL|YOUR NUMBER|WHATSAPP LINK|INSTAGRAM LINK|TIKTOK LINK)\]/.test(n.nodeValue)) { var el = n.parentNode && n.parentNode.closest ? n.parentNode.closest("li,p,span,div") : null; if (el) el.style.display = "none"; } });
    if (!store) return;
    // Our fabrics page: the list, order and new fabrics come from the admin
    var FB = (c.fabrics || {})[store], fl = document.querySelector(".fab-list");
    if (FB && Array.isArray(FB.order) && fl) {
      var finfo = FB.info || {}, ftxt = (c.text || {})[store] || {}, fimg = (c.images || {})[store] || {}, cards = [], links = [];
      var fesc = function(v){ return String(v == null ? "" : v).replace(/[&<>"]/g, function(ch){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[ch]; }); };
      FB.order.forEach(function(k){
        var f = finfo[k] || {}; if (f.hidden) return;
        var card = document.getElementById(k), d = (ftxt["fabric_" + k] || {}).en, nm = f.name || k;
        if (!card || !card.classList.contains("fab-card")) {
          if (!d || !fimg["fabric-" + k]) return;   // a new fabric shows once it has a photo and a description
          card = document.createElement("article"); card.className = "fab-card"; card.id = k;
          card.innerHTML = '<div class="fab-img"><span class="ph" data-slot="fabric-' + fesc(k) + '">Photo · ' + fesc(nm) + '</span></div><div class="fab-txt"><span class="eyebrow"></span><h2></h2><p data-text="fabric_' + fesc(k) + '"></p><dl class="fab-facts"></dl><a class="fab-shop" href="' + store + '-shop.html?fabric=' + encodeURIComponent(k) + '"></a></div>';
          card.querySelector("h2").textContent = nm; card.querySelector(".fab-shop").textContent = "Shop " + String(nm).toLowerCase() + " pieces →";
        }
        if (f.name) { card.querySelector("h2").textContent = f.name; }
        // the Arabic name beside it, on both stores
        var h2 = card.querySelector("h2"), en = String(f.name || (h2.firstChild || {}).textContent || nm).trim();
        if (!h2.querySelector(".fab-ar")) (function(h, en, n){ (function go2(){ if (!window.mmT) { if (n++ < 40) setTimeout(go2, 100); return; } if ((document.documentElement.lang || "en") !== "en" || h.querySelector(".fab-ar")) return;
          var arn = mmT(en, "ar"); if (!arn || arn === en) return; var sp = document.createElement("span"); sp.className = "fab-ar"; sp.lang = "ar"; sp.dir = "rtl"; sp.textContent = arn; h.appendChild(document.createTextNode(" ")); h.appendChild(sp); })(); })(h2, en, 0);
        var dl = card.querySelector(".fab-facts");
        if (dl) [["Feel", f.feel], ["Best for", f.best], ["Season", f.season], ["Care", f.care]].forEach(function(x){
          if (!x[1]) return;
          var row = Array.prototype.filter.call(dl.querySelectorAll("div"), function(dv){ var dt = dv.querySelector("dt"); return dt && dt.textContent === x[0]; })[0];
          if (!row) { row = document.createElement("div"); row.innerHTML = "<dt></dt><dd></dd>"; row.querySelector("dt").textContent = x[0]; dl.appendChild(row); }
          row.querySelector("dd").textContent = x[1];
        });
        if (dl && !dl.children.length) dl.remove();
        cards.push(card); links.push([k, en]);
      });
      fl.innerHTML = "";
      cards.forEach(function(cd, i){ var e = cd.querySelector(".eyebrow"); if (e) e.textContent = "Fabric " + (i < 9 ? "0" : "") + (i + 1); fl.appendChild(cd); });
      var jump = document.querySelector(".fab-jump");
      if (jump) { jump.innerHTML = ""; links.forEach(function(l){ var a = document.createElement("a"); a.href = "#" + l[0]; a.textContent = l[1]; jump.appendChild(a); }); }
    }
    // fabrics from the admin: names, feel, season and care for the product pages, the shop filter and the menu
    try { if (typeof FABRICS !== "undefined") {
      (store ? [store === "men" ? "women" : "men", store] : ["women", "men"]).forEach(function(st){ var F = (c.fabrics || {})[st]; if (!F) return; var inf = F.info || {};
        (F.order || []).concat(Object.keys(inf)).forEach(function(k){ var f = inf[k] || {}, t = ((c.text || {})[st] || {})["fabric_" + k] || {};
          if (!FABRICS[k]) FABRICS[k] = {name: f.name || k.replace(/-/g, " ").replace(/\b\w/g, function(m){ return m.toUpperCase(); }), note: t.en || ""};
          else if (f.name && st === store) FABRICS[k].name = f.name;
          if (st === store) ["feel", "season", "care"].forEach(function(x){ if (f[x]) FABRICS[k][x] = f[x]; }); });
        // a product saved with the fabric's name instead of its key still finds its fabric
        var keys = (F.order || []).concat(Object.keys(FABRICS)), nameOf = function(k){ return String((inf[k] || {}).name || (FABRICS[k] || {}).name || "").toLowerCase(); };
        (PRODUCTS[st] || []).forEach(function(p){ if (!p.fabric || FABRICS[p.fabric]) return; var v = String(p.fabric).toLowerCase(), h = keys.filter(function(k){ return nameOf(k) === v; })[0]; if (h) p.fabric = h; }); });
      try { (function(){   // care table, Made to order fabrics and the weather guide
        var F = store && (c.fabrics || {})[store]; if (!F || !Array.isArray(F.order)) return;
        var inf = F.info || {}, P = (PRODUCTS[store] || []).filter(function(p){ return !p.hidden; });
        var L = F.order.filter(function(k){ return !(inf[k] || {}).hidden && FABRICS[k] && P.some(function(p){ return p.fabric === k; }); }).map(function(k){ var f = inf[k] || {}; return {k: k, name: FABRICS[k].name, feel: f.feel || "", best: String(f.best || "").toLowerCase(), season: String(f.season || ""), care: String(f.care || "")}; });
        if (!L.length) return;
        var h = function(v){ return String(v == null ? "" : v).replace(/[&<>"]/g, function(q){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[q]; }); }, cap = function(v){ v = String(v || "").trim(); return v.charAt(0).toUpperCase() + v.slice(1); };
        var when = function(f){ return /spring|summer/i.test(f.season) ? "summer" : /winter|fall/i.test(f.season) ? "winter" : "summer winter all"; };
        var tb = document.querySelector(".care-table tbody"), rows = L.filter(function(f){ return f.care; });
        if (tb && rows.length) tb.innerHTML = rows.map(function(f){ var p = f.care.split(/\s*·\s*/); return '<tr><th scope="row"><a href="' + store + '-fabrics.html#' + h(f.k) + '">' + h(f.name) + '</a></th>' + ["Washing", "Drying", "Ironing"].map(function(t, i){ return '<td data-label="' + t + '">' + (p[i] ? h(cap(i === 2 ? p.slice(2).join(", ") : p[i])) : "–") + '</td>'; }).join("") + '</tr>'; }).join("");
        var fb = document.querySelector("[data-mto] [data-fabs]");
        if (fb) { var G = [].map.call(document.querySelectorAll("[data-mto] [name=garment]"), function(i){ return i.getAttribute("data-gar"); }).filter(Boolean);
          L.forEach(function(f){ f.when = when(f); f.g = G.filter(function(g){ return f.best.indexOf(g) > -1 || P.some(function(p){ return p.fabric === f.k && p.cat === g; }) || (g === "djellaba" && store === "men"); }); if (!f.g.length) f.g = G.slice(); });
          // every garment has something to choose for every feel
          G.forEach(function(g){ ["summer", "winter", "all"].forEach(function(w){ var fit = L.filter(function(f){ return f.when.indexOf(w) > -1; }); if (!fit.some(function(f){ return f.g.indexOf(g) > -1; })) { var a = fit.filter(function(f){ return f.when.indexOf("all") > -1; }); (a.length ? a : fit).forEach(function(f){ f.g.push(g); }); } }); });
          fb.innerHTML = L.map(function(f){ return '<label class="choice ch-card ch-fab" data-feels="' + f.when + '" data-gars="' + h(f.g.join(" ")) + '"><input type="radio" name="fabric" value="' + h(f.name) + '"><span><b>' + h(f.name) + '</b><small>' + h(f.feel) + '</small></span></label>'; }).join(""); }
        [["hot", "summer"], ["mild", "all"], ["cold", "winter"]].forEach(function(z){ var el = document.querySelector(".mm-wc-" + z[0] + " h3"); if (!el) return; var n = L.filter(function(f){ var w = when(f); return z[1] === "all" ? w.indexOf("all") > -1 : w === z[1]; }).slice(0, 5); if (n.length) el.innerHTML = n.map(function(f){ return "<span>" + h(f.name) + "</span>"; }).join(", "); });
      })(); } catch (e) { try { console.error(e); } catch (x) {} }
      var FO = store && (c.fabrics || {})[store];
      if (FO && Array.isArray(FO.order)) {
        var fk = FO.order.filter(function(k){ return !((FO.info || {})[k] || {}).hidden && FABRICS[k] && (PRODUCTS[store] || []).some(function(p){ return !p.hidden && p.fabric === k; }); });
        if (fk.length) {
          var fi = document.querySelectorAll('input[type="checkbox"][name="fabric"]:not([data-all])');
          if (fi.length) { var fl0 = fi[0].closest("label"), fp = fl0.parentNode, fn = fi[fi.length - 1].closest("label").nextSibling, ft = fl0.cloneNode(true);
            fi.forEach(function(i){ i.closest("label").remove(); });
            fk.forEach(function(k){ var l = ft.cloneNode(true), i = l.querySelector("input"), s = l.querySelector("span"); l.hidden = false; i.value = k; i.checked = false; if (s) s.textContent = FABRICS[k].name; fp.insertBefore(l, fn); }); }
          document.querySelectorAll(".mcol").forEach(function(col){ var as = col.querySelectorAll('a[href^="' + store + '-shop.html?fabric="]'); if (!as.length) return;
            var ta = as[0].cloneNode(true), nx = as[as.length - 1].nextSibling; as.forEach(function(a){ a.remove(); });
            fk.slice(0, 8).forEach(function(k){ var a = ta.cloneNode(true); a.href = store + "-shop.html?fabric=" + encodeURIComponent(k); a.textContent = FABRICS[k].name; col.insertBefore(a, nx); }); });
        }
      }
    } } catch (e) { try { console.error(e); } catch (x) {} }
    // the men's three-piece category used to be the "jacket" one: give it its own key everywhere
    try { var jw = ((c.webcats || {}).men || []).filter(function(x){ return x && x.k === "jacket" && /three|3|piece/i.test(x.name || ""); })[0];
      if (jw) { jw.k = "three-piece-jabador"; (PRODUCTS.men || []).forEach(function(p){ if (p.cat === "jacket") p.cat = "three-piece-jabador"; }); var ji = (c.images || {}).men; if (ji && ji["cat-jacket"]) ji["cat-three-piece-jabador"] = ji["cat-jacket"]; } } catch (e) {}
    // website categories edited in the admin: names, order, hidden, new ones (menus, tiles, shop filters)
    try { if (c.webcats && typeof CATS !== "undefined") ["men", "women"].forEach(function(st){
      var L = c.webcats[st]; if (!Array.isArray(L) || !L.length) return;
      var vis = L.filter(function(x){ return x && x.k && !x.hidden; }); CATS[st] = {}; CATS_PL[st] = {};
      vis.forEach(function(x){ var nm = x.name || x.k, pl = x.pl || nm + "s"; CATS[st][x.k] = nm; CATS_PL[st][x.k] = pl;
        window.MM_EXTRA_ROWS = window.MM_EXTRA_ROWS || [];
        if (x.ar || x.ur) MM_EXTRA_ROWS.push([nm, x.ar || "", x.ur || ""]);
        if (x.arPl || x.urPl) MM_EXTRA_ROWS.push([pl, x.arPl || "", x.urPl || ""]); });
      if (PRODUCTS[st]) PRODUCTS[st].forEach(function(p){ if (!CATS[st][p.cat]) p.hidden = true; });
      var pre = st + "-shop.html?cat=", keyOf = function(a){ var m = (a.getAttribute("href") || "").split("?cat=")[1] || ""; return m.split(/[&#]/)[0]; };
      // links and tiles, grouped by their parent
      var groups = [];
      document.querySelectorAll('a[href*="' + pre + '"]').forEach(function(a){ var hr = a.getAttribute("href"); if (/[&?](fabric|season)=/.test(hr) || hr.split("/").pop().indexOf(pre) !== 0) return; var g = groups.filter(function(x){ return x.p === a.parentNode; })[0]; if (!g) groups.push(g = {p: a.parentNode, els: []}); g.els.push(a); });
      groups.forEach(function(g){
        var after = g.els[g.els.length - 1].nextSibling, tpl = g.els.slice();
        g.els.forEach(function(a){ a.remove(); });
        vis.forEach(function(x, i){ var src = tpl[Math.min(i, tpl.length - 1)], a = src.cloneNode(true), pl = x.pl || (x.name || x.k) + "s";
          a.setAttribute("href", (src.getAttribute("href") || "").replace(/\?cat=[^&#]*/, "?cat=" + encodeURIComponent(x.k)));
          var b = a.querySelector(".mt-label b") || a.querySelector("b"), ph = a.querySelector("[data-slot]");
          if (ph) { ph.setAttribute("data-slot", "cat-" + x.k); if (!ph.querySelector("img")) ph.textContent = "Photo · " + (x.name || x.k); }
          if (b) b.textContent = pl; else if (!a.children.length) a.textContent = pl;
          if (i > 0 && tpl.length > 1 && i >= tpl.length) a.classList.remove("big");
          g.p.insertBefore(a, after); });
        if (g.p.style && /repeat\(\d+/.test(g.p.style.gridTemplateColumns || "")) g.p.style.gridTemplateColumns = "repeat(" + Math.min(vis.length, 4) + ",minmax(0,1fr))";
      });
      // shop page filters
      if (store === st) { var ins = document.querySelectorAll('input[name="cat"]:not([data-all])');
        if (ins.length) { var lab = ins[0].closest("label"), par = lab.parentNode, nxt = ins[ins.length - 1].closest("label").nextSibling, tl = lab.cloneNode(true);
          ins.forEach(function(i){ i.closest("label").remove(); });
          vis.forEach(function(x){ var l = tl.cloneNode(true), i = l.querySelector("input"), s = l.querySelector("span"); i.value = x.k; i.checked = false; if (s) s.textContent = x.pl || (x.name || x.k) + "s"; var cc = l.querySelector("[data-ccount]"); if (cc) { cc.setAttribute("data-ccount", x.k); cc.textContent = ""; } l.classList.remove("mm-soon"); par.insertBefore(l, nxt); }); } }
    }); } catch (e) { try { console.error(e); } catch (x) {} }
    // photos on the page (hero, category tiles, seasons, story...)
    paintPhotos(c);
    var vid = (c.video || {})[store], v = document.querySelector("[data-hero-video]");
    if (v && vid) {
      var src = v.querySelector("source");
      // if the video can't play here, hide it so the home page photo shows instead of a black box
      var fail = function(){ v.classList.remove("mm-has-video"); v.style.display = "none"; };
      src.addEventListener("error", fail); v.addEventListener("error", fail);
      src.src = /^https?:/.test(vid) ? vid : MM_IMG(vid); v.style.display = ""; v.load(); v.classList.add("mm-has-video");
      var pl = v.play && v.play(); if (pl && pl.catch) pl.catch(function(){});
      setTimeout(function(){ if (!v.videoWidth && v.readyState < 2) fail(); }, 20000);
    }
    // your own wording, with Arabic and Urdu if you added them
    var txt = (c.text || {})[store] || {}, extra = [];
    document.querySelectorAll("[data-text]").forEach(function(el){
      var t = txt[el.getAttribute("data-text")];
      if (t && t.en) { el.textContent = t.en; if (t.ar || t.ur) extra.push([t.en, t.ar || "", t.ur || ""]); }
    });
    // customer reviews: your own + customer emails + Google (if on). Shown only if turned on and there is at least one.
    (function(){
      var se = c.settings || {}, on = se["reviews_show_" + store] !== false;
      var clean = function(q){ return String(q || "").replace(/^[\u2605\u2606\s]+(\u00b7\s*)?/, "").trim(); };
      var mine = ((c.reviews || {})[store] || []).filter(function(r){ return r && clean(r.quote); }).map(function(r){ return {quote: clean(r.quote), name: r.name || "", city: r.city || "", stars: +r.stars || 5, src: r.rid ? "buyer" : (r.src || "own")}; });
      var g = null;
      var gl = g ? (g.reviews || []).map(function(r){ return {quote: r.quote, name: r.name, city: r.when || "", stars: +r.stars || 5, src: "google"}; }) : [];
      var all = [], a = 0, b = 0; while (all.length < 6 && (a < mine.length || b < gl.length)) { if (a < mine.length) all.push(mine[a++]); if (all.length < 6 && b < gl.length) all.push(gl[b++]); }
      var esc = function(t){ return String(t).replace(/[&<>"]/g, function(ch){ return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[ch]; }); };
      var gIcon = '<svg width="13" height="13" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.6 5.4 2.7 13.3l7.8 6C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"/><path fill="#FBBC05" d="M10.5 28.7c-.5-1.4-.8-3-.8-4.7s.3-3.2.8-4.7l-7.8-6C1 16.6 0 20.2 0 24s1 7.4 2.7 10.7l7.8-6z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.2-13.5-9.9l-7.8 6C6.6 42.6 14.6 48 24 48z"/></svg>';
      document.querySelectorAll("[data-reviews]").forEach(function(sec){
        if (!on) { sec.style.display = "none"; return; }
        sec.style.display = "";
        if (!all.length) { var gr = sec.querySelector("[data-rv-grid]"); if (gr) gr.innerHTML = '<figure class="mm-rvw mm-rvw-empty"><div class="mm-rvw-st">\u2605\u2605\u2605\u2605\u2605</div><blockquote>Our first customer reviews are on their way.</blockquote><figcaption><span>Already wearing Mamounia? We would love to hear how you wear it.</span><a class="mm-rvw-src" href="mailto:mamouniacollection@gmail.com?subject=My%20Mamounia%20review">Share your review \u2192</a></figcaption></figure>'; ["[data-rv-sum]", "[data-rv-more]"].forEach(function(q){ var x = sec.querySelector(q); if (x) x.hidden = true; }); return; }
        var grid = sec.querySelector("[data-rv-grid]"); if (grid) grid.innerHTML = all.map(function(r){
          var n = Math.max(1, Math.min(5, r.stars));
          return '<figure class="mm-rvw"><div class="mm-rvw-st" aria-label="' + n + ' stars">' + "\u2605\u2605\u2605\u2605\u2605".slice(0, n) + '<span>' + "\u2605\u2605\u2605\u2605\u2605".slice(0, 5 - n) + '</span></div><blockquote>' + esc(r.quote) + '</blockquote><figcaption><b>' + esc(r.name || "Customer") + '</b>' + (r.city ? '<span>' + esc(r.city) + '</span>' : '') + '<em class="mm-rvw-src">' + (r.src === "google" ? gIcon + " Google review" : r.src === "facebook" ? "Facebook review" : r.src === "buyer" ? "Verified buyer" : "Customer") + '</em></figcaption></figure>';
        }).join("");
        var sum = sec.querySelector("[data-rv-sum]");
        if (sum) { if (g && g.rating) { sum.hidden = false; sum.innerHTML = '<span class="mm-rvw-big">' + g.rating.toFixed(1) + '</span><span class="mm-rvw-st">\u2605\u2605\u2605\u2605\u2605</span><span>' + g.count + ' reviews on ' + gIcon + ' Google</span>'; } else sum.hidden = true; }
        var more = sec.querySelector("[data-rv-more]");
        if (more) { var u = g && g.url; if (u && /^https:\/\//.test(u)) { more.hidden = false; more.innerHTML = '<a class="btn ghost" href="' + esc(u) + '" target="_blank" rel="noopener">See all our reviews on Google</a>'; } else more.hidden = true; }
      });
    })();
    window.MM_EXTRA_ROWS = (window.MM_EXTRA_ROWS || []).concat(extra);
  }
  function mmAutoPhotos(products, cats, own) {
    // Every garment tile without its own photo uses one from the products, each tile a different one when possible
    var L = (products || []).filter(function(p){ return p && !p.hidden; }), used = {}, out = {};
    Object.keys(own || {}).forEach(function(k){ if (own[k]) used[own[k]] = 1; });
    var shots = function(p){ var a = []; (p.variants || []).forEach(function(v){ if (v.photos && v.photos[0]) a.push(v.photos[0]); }); if (!a.length && p.photos && p.photos[0]) a.push(p.photos[0]); return a; };
    var pick = function(key, tests){ if ((own || {})[key]) return; var spare = null;
      for (var t = 0; t < tests.length; t++) { var all = []; L.filter(tests[t]).forEach(function(p){ all = all.concat(shots(p)); });
        for (var i = 0; i < all.length; i++) if (!used[all[i]]) { used[all[i]] = 1; out[key] = all[i]; return; } spare = spare || all[0]; }
      if (spare) out[key] = spare; };
    var cat = function(c){ return function(p){ return p.cat === c; }; }, any = function(){ return true; };
    (cats || []).forEach(function(k){ pick("cat-" + k, [cat(k)]); });
    ["summer", "winter"].forEach(function(s){ pick("season-" + s, [function(p){ return p.season === s; }, function(p){ return p.season === "all"; }]); });
    pick("lines-ready", [any]); pick("lines-custom", [cat("djellaba"), any]);
    var men = (cats || []).indexOf("gandoura") > -1;
  if (!men) { pick("occ-eid", [cat("kaftan"), cat("djellaba")]); pick("occ-weddings", [cat("kaftan")]); pick("occ-henna", [cat("kimono"), cat("kaftan")]); pick("occ-everyday", [cat("abaya"), cat("jabador"), cat("djellaba")]); }   // Shop by occasion is on the women's home page only
    return out;
  }
  // photos on the page: your own first, product photos where there is none
  function paintPhotos(c){
    var imgs = Object.assign({}, (c.images || {})[store] || {});
    if (store === "men" && imgs["cat-jacket"] && !imgs["cat-three-piece-jabador"]) imgs["cat-three-piece-jabador"] = imgs["cat-jacket"];
    try { imgs = Object.assign(mmAutoPhotos(PRODUCTS[store], Object.keys(CATS[store] || {}), imgs), imgs); } catch (e) {}
    document.querySelectorAll("[data-slot]").forEach(function(el){
      var id = imgs[el.getAttribute("data-slot")];
      if (!id) return;
      var bg = "url('" + MM_IMG(id) + "')"; if (el.getAttribute("data-bg") === bg) return; el.setAttribute("data-bg", bg);
      if (el.classList.contains("coll-head")) { el.style.setProperty("--head-photo", bg); el.classList.add("mm-head-photo"); return; }   // page banner
      el.style.backgroundImage = bg;
      el.classList.add("mm-has-img");
    });
  }
  function go(c){ if (started) return; started = true; try { apply(c); } catch(e){ try { console.error(e); } catch(x){} } boot(); }

  // ?mmcheck at the end of any page address shows whether the site can reach the admin
  var check = /[?&]mmcheck/.test(location.search), t0 = Date.now();
  function report(msg, ok){
    if (!check) return;
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:99999;padding:14px 16px;border-radius:10px;font:14px/1.45 system-ui,sans-serif;color:#fff;background:" + (ok ? "#2f6b3a" : "#9b2c2c");
    d.innerHTML = "<b>Admin connection</b><br>Address in site.js: <code>" + (API || "(empty)") + "</code><br>" + msg;
    document.body.appendChild(d);
  }
  function countPhotos(c){
    var n = 0; ["men", "women"].forEach(function(k){
      ((c.products || {})[k] || []).forEach(function(p){ n += (p.photos || []).length; (p.variants || []).forEach(function(v){ n += (v.photos || []).length; }); });
      n += Object.keys((c.images || {})[k] || {}).length;
    }); return n;
  }

  if (!API) { report("No admin address is set, so the site uses its built-in content.", false); go(null); return; }
  var leaving = false; ["pointerdown", "keydown", "beforeunload", "pagehide"].forEach(function(e){ addEventListener(e, function(){ leaving = true; }, {passive: true}); });
  var cache = null; try { cache = JSON.parse(localStorage.getItem(CK)); } catch(e){}
  var fresh = cache && Date.now() - cache.at < 10 * 60e3, used = null;
  if (fresh) { used = cache.data; go(cache.data); }        // fast path: recent content, refresh quietly
  // The admin on Render's free plan falls asleep and can take up to a minute to wake up.
  // Don't keep visitors staring at a blank page: show what we have, then switch to the real content when it arrives.
  var timer = setTimeout(function(){ if (!started) { used = cache && cache.data; go(used); } }, cache ? 2500 : 6000);
  fetch(API + "/api/public/site", {cache: "no-store"}).then(function(r){ if (!r.ok) throw new Error("status " + r.status); return r.json(); }).then(function(c){
    clearTimeout(timer);
    var json = JSON.stringify(c);
    try { localStorage.setItem(CK, JSON.stringify({at: Date.now(), data: c})); } catch(e){}
    report("Reached the admin in " + ((Date.now() - t0) / 1000).toFixed(1) + " s. Photos found: " + countPhotos(c) + ".", true);
    if (!started) { used = c; go(c); return; }
    // the page started with older (or no) content: swap in the new content once
    if (JSON.stringify(used || null) !== json) {
      try { paintPhotos(c); } catch (e) {}   // changed photos show right away, on the first visit
      // anything else that changed: load the page again once for each change (never twice in a row)
      var k = "mm-swapped-" + location.pathname, h = 0; for (var i = 0; i < json.length; i++) h = (h * 31 + json.charCodeAt(i)) | 0;
      try { var last = JSON.parse(sessionStorage.getItem(k) || "{}") || {}; if (last.h === h || Date.now() - (last.at || 0) < 8000) return; if (window.scrollY >= 200 || Date.now() - t0 >= 90e3) return; sessionStorage.setItem(k, JSON.stringify({h: h, at: Date.now()})); } catch(e){ return; }
      if (leaving) return;   // the visitor already clicked something: never pull the page from under them
      location.reload();
    }
  }).catch(function(e){
    clearTimeout(timer);
    report("Could not reach the admin (" + (e && e.message || "network error") + "). Check that this address opens your admin, and that the admin is deployed.", false);
    go(cache && cache.data);
  });
})();

/* Refresh without shaking: the browser used to jump back to where you were while the page was still filling in
   (products, photos, sections), so everything shifted a few times. Now the page fills in first, then goes back
   to your spot once, smoothly. */
(function(){
  if (!("scrollRestoration" in history)) return;
  history.scrollRestoration = "manual";
  var key = "mm-scroll:" + location.pathname + location.search;
  addEventListener("pagehide", function(){ try { sessionStorage.setItem(key, String(Math.round(scrollY))); } catch (e) {} });
  var y = 0; try { y = +sessionStorage.getItem(key) || 0; } catch (e) {}
  var nav = (performance.getEntriesByType && performance.getEntriesByType("navigation")[0]) || {};
  if (!y || location.hash || (nav.type && nav.type !== "reload" && nav.type !== "back_forward")) return;
  var moved = false; addEventListener("wheel", function(){ moved = true; }, {once: true, passive: true}); addEventListener("touchstart", function(){ moved = true; }, {once: true, passive: true});
  function go(){ if (!moved) window.scrollTo({top: y, behavior: "instant"}); }
  var t0 = Date.now();
  // wait for the page to finish filling in (content from the admin, the store, the extras and the fonts), then go back once
  (function wait(){
    var ready = document.readyState === "complete" && (!document.body.getAttribute("data-store") || window.mmUnitFor || !document.querySelector("[data-product],[data-grid],[data-cart],.coll-grid"));
    if (!ready && Date.now() - t0 < 6000) return setTimeout(wait, 120);
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function(){ setTimeout(go, 400); });
  })();
})();
