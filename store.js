(function(){
  var store = document.body.getAttribute("data-store");
  /* ---------- Fit: each measured piece vs. the customer's height and bust (saved once on this device) ---------- */
  var FITK = "mamounia-fit";
  function fitMe(){ try { var f = JSON.parse(localStorage.getItem(FITK)); return f && f.h > 0 && f.b > 0 ? f : null; } catch(e){ return null; } }
  function inch(cm){ return Math.round(cm / 2.54); }
  function ftin(n){ n = Math.round(n); return Math.floor(n / 12) + "'" + (n % 12) + '"'; }
  function unitNow(){ try { return localStorage.getItem("mm-unit") === "cm" ? "cm" : "in"; } catch(e){ return "in"; } }
  function uLen(i){ return unitNow() === "cm" ? Math.round(i * 2.54) + " cm" : Math.round(i) + " in"; }
  function uRng(a, b){ return unitNow() === "cm" ? Math.round(a * 2.54) + "–" + Math.round(b * 2.54) + " cm" : a + "–" + b + " in"; }
  function uHt(i){ return unitNow() === "cm" ? Math.round(i * 2.54) + " cm" : ftin(i); }
  function fitFacts(f){   // garment chest, the most bust it fits comfortably, and the height it reaches the floor on
    var g = f.chest * 2 / 2.54, floor = f.length / 2.54 + (store === "men" ? 10 : 9);
    return {from: Math.round(g - 17), upTo: Math.round(g - 11), len: Math.round(f.length / 2.54), floor: floor, sleeve: f.sleeve ? Math.round(f.sleeve / 2.54) : null};
  }
  function fitVerdict(f, me){
    me = me || fitMe(); if (!me || !f) return null;
    var g = f.chest * 2 / 2.54, ease = g - me.b, d = me.h - fitFacts(f).floor, w = ease < 10 ? "snug" : ease > 22 ? "roomy" : "", l = d < -2 ? "long" : d > 5 ? "short" : "";
    return {ok: !w && !l, w: w, l: l, text: !w && !l ? "Fits you" : [w === "snug" ? "Snug on you" : w === "roomy" ? "Very roomy on you" : "", l === "long" ? "Long on you" : l === "short" ? "Short on you" : ""].filter(Boolean).join(" · ")};
  }
  function fitsAny(v){ var me = fitMe(); return !!(me && v && v.fit && v.fit.some(function(f){ var r = fitVerdict(f, me); return f.left > 0 && r && r.ok; })); }
  window.mmFit = {me: fitMe, verdict: fitVerdict, facts: fitFacts, ftin: ftin,
    set: function(h, b){ try { localStorage.setItem(FITK, JSON.stringify({h: h, b: b})); } catch(e){} },
    clear: function(){ try { localStorage.removeItem(FITK); } catch(e){} }};
  if (!store) return;
  var items = PRODUCTS[store].filter(function(p){ return !p.hidden; }), cats = CATS[store];
  // Colors: each product can have colors, each color its own photos (set in the admin)
  // A color circle: one color, or two when the piece has a trim color (the name follows the main color)
  function swStyle(v){ v = v || {}; var ok = function(h){ return /^#[0-9a-f]{3,8}$/i.test(h || ""); }; return "--c:" + (ok(v.hex) ? v.hex : "#ccc") + (ok(v.hex2) ? ";--c2:" + v.hex2 + (v.split ? ";--sp:1" : "") : ""); }
  window.mmSwStyle = swStyle;
  function vlist(p){ return p.variants && p.variants.length ? p.variants : null; }
  function vfind(p, name){ var vs = vlist(p); if (!vs) return null; name = String(name || "").toLowerCase(); for (var i = 0; i < vs.length; i++) if (vs[i].name.toLowerCase() === name) return vs[i]; return vs[0]; }
  function vph(p, v){ return v && v.photos && v.photos.length ? v.photos : (p.photos || []); }
  function photo(p, i, v){ var list = vph(p, v === undefined ? (vlist(p) || [])[0] : v), id = list[i || 0]; return id ? MM_IMG(id) : null; }
  function swatches(p, cur){
    var vs = vlist(p); if (!vs) return "";
    return '<span class="sw-row" aria-label="Colors">' + vs.map(function(v, i){ return '<span class="sw' + ((cur ? v === cur : i === 0) ? " on" : "") + '" data-sw="' + i + '" title="' + esc(v.name) + '" style="' + swStyle(v) + '"></span>'; }).join("") + (vs.length > 1 ? '<span class="sw-n">' + vs.length + ' colors</span>' : '<span class="sw-n">' + esc(vs[0].name) + '</span>') + '</span>';
  }
  window.mmVariant = {list: vlist, find: vfind, photos: vph};
  // 5 or fewer pieces left (from the admin's count, the measured pieces or the stock by size): "Running out" (we never show how many are left)
  var LOW = 5;
  function leftOf(x){ if (!x) return null; if (x.status === "left" && x.left > 0) return x.left; if (x.sizesLeft) { var n = 0; for (var k in x.sizesLeft) if (x.sizesLeft[k] > 0) n += x.sizesLeft[k]; return n; } return null; }
  function stockTag(v, p){ var x = v || p; if (!x || x.soldOut || (p && p.soldOut)) return ""; var n = leftOf(x); if (n == null && v && p) n = leftOf(p);
    if (n > 0 && n <= LOW) return "Running out"; if (x.status === "left" || x.status === "limited") return "Limited stock"; return ""; }
  window.mmStockTag = stockTag;
  function badge(p, v){ if (!p.soldOut && ((v && v.onClearance) || (!v && p.onClearance) || (v === null && vlist(p) && vlist(p)[0].onClearance))) return '<span class="badge clr">Clearance</span>'; if (p.preorder) return '<span class="badge pre">Pre-order</span>'; if (v && v.soldOut && !p.soldOut) return '<span class="badge sold">Out of stock</span>'; if (!p.soldOut && stockTag(v, p)) { var tg = stockTag(v, p); if (window.matchMedia && matchMedia("(max-width:700px)").matches) tg = tg.replace("Running out · only", "Only"); return '<span class="badge hot">' + tg + '</span>'; } return p.soldOut ? '<span class="badge sold">Out of stock</span>' : p.badge ? '<span class="badge hot">' + esc(p.badge) + '</span>' : (p.fabric && FABRICS[p.fabric] ? '<span class="badge ready">' + FABRICS[p.fabric].name + '</span>' : ''); }
  var KEY = "mamounia-cart-" + store;

  function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  // a color can have its own price (clearance) and its own old price; otherwise the product's are used
  function unitOf(p, v){ return v && v.price != null ? v.price : p.price; }
  function wasOf(p, v){ return v && v.wasPrice ? v.wasPrice : v && v.price != null ? (p.wasPrice || (p.price > v.price ? p.price : null)) : p.wasPrice; }
  // the small label on every crossed-out price: its words are typed in the admin (Website > Crossed-out prices). Empty = no label
  function dealTag(){ var t = (window.MM_SETTINGS || {}).deal_text; t = String(t == null ? "Opening discount" : t).trim(); return t ? ' <span class="mm-deal">' + esc(t) + '</span>' : ""; }
  function priceHtml(p, v){ var now = unitOf(p, v), was = wasOf(p, v); return was && now && was > now ? '<s class="was">' + money(was) + '</s> <span class="now">' + money(now) + '</span>' + dealTag() : money(now); }
  function unitFor(p, color){ return unitOf(p, vlist(p) ? vfind(p, color) : null); }
  window.mmUnitFor = unitFor;
  /* ---------- Men's set: a jabador with a Sha'ra djellaba is $10 off (one jabador per djellaba) ----------
     The amount is in the admin (Marketing > Codes); the server takes the same amount off at checkout. */
  function setAmt(){ var a = (window.MM_SETTINGS || {}).bundle_jab; a = a === "" || a == null ? 10 : parseFloat(a); return store === "men" && a > 0 ? a : 0; }
  function isSha(p){ return !!p && p.cat === "djellaba" && /^sha/i.test(p.fabric || ""); }
  function isJab(p){ return !!p && p.cat === "jabador"; }
  // off: total taken off; by[i]: how many pieces of bag line i get it; dj / jab: pieces still without their match
  function setCalc(c){
    var amt = setAmt(), r = {amt: amt, off: 0, by: {}, dj: [], jab: []}; if (!amt) return r;
    var n = 0; c.forEach(function(it){ if (isSha(find(it.id))) n += it.qty; });
    var used = 0;
    c.forEach(function(it, i){ var p = find(it.id); if (!isJab(p) || !(unitFor(p, it.color) > amt)) return; var k = Math.min(it.qty, n - used); if (k > 0) { r.by[i] = k; used += k; r.off += k * amt; } if (it.qty > k) r.jab.push(it); });
    var left = used; c.forEach(function(it){ if (!isSha(find(it.id))) return; var k = Math.min(it.qty, left); left -= k; if (it.qty > k) r.dj.push(it); });
    r.off = Math.round(r.off * 100) / 100; return r;
  }
  window.mmSetOff = function(){ return setCalc(readCart()).off; };
  function inStock(p, v){ return !!p && !p.hidden && !p.soldOut && !p.preorder && p.price && !(v && v.soldOut); }
  // the other half of the set, in the matching color AND the same size: jabador for a Sha'ra djellaba, Sha'ra djellaba for a jabador.
  // Before a size is picked it has to share at least one size with the piece. If its own color has no such size left, the plain jabador takes over.
  function hasSize(x, s){ var l = (x.v && x.v.sizesLeft) || x.p.sizesLeft; return !l || l[s] > 0; }
  function mateOf(p, v, size){
    if (!isSha(p) && !isJab(p)) return null;
    var l = (v && v.sizesLeft) || p.sizesLeft, want = size ? [size] : l ? Object.keys(l).filter(function(s){ return l[s] > 0; }) : [];
    function fits(x){ return !want.length || want.some(function(s){ return hasSize(x, s); }); }
    var hit = null, any = null, last = null;
    if (isSha(p)) {
      var o = overOf(v) || trimFor(p, v); if (o && isJab(o.p) && inStock(o.p, o.v) && fits(o)) return o;
      items.forEach(function(q){ if (!isJab(q) || trimmed(q)) return; (vlist(q) || [null]).forEach(function(w){ var x = {p: q, v: w}; if (!hit && inStock(q, w) && fits(x)) hit = x; }); }); return hit;
    }
    items.forEach(function(q){ if (!isSha(q)) return; (vlist(q) || [null]).forEach(function(w){ var x = {p: q, v: w}; if (!inStock(q, w) || !fits(x)) return; if (!last) last = x; var h = w && (overOf(w) || trimFor(q, w)); if (!any && !(h && trimmed(h.p))) any = x;
      if (!hit && h && h.p.id === p.id && (!v || !h.v || h.v.name === v.name)) hit = x; }); });
    return hit || any || last;
  }
  function setMate(p, v, size){ return setAmt() ? mateOf(p, v, size) : null; }
  function setSizes(x){ var l = (x.v && x.v.sizesLeft) || x.p.sizesLeft, z = x.p.sizes || (l ? Object.keys(l) : ["S", "M", "L", "XL", "XXL"]); return z.map(function(s){ return {s: s, out: !!l && !(l[s] > 0)}; }); }
  // The card. where: "page" (adds both pieces) or "bag" (adds the missing one)
  function setCard(p, v, where, size){
    var x = setMate(p, v, size); if (!x) return ""; var amt = setAmt(), jabIsMate = isJab(x.p), j = jabIsMate ? x : {p: p, v: v}, was = unitOf(j.p, j.v); if (!(was > amt)) return "";
    var im = photo(x.p, 0, x.v), url = "product.html?id=" + encodeURIComponent(x.p.id) + (x.v ? "&color=" + encodeURIComponent(x.v.name) : "");
    var jp = '<s class="was">' + money(was) + '</s> <b class="now">' + money(was - amt) + '</b>', sz = setSizes(x);
    return '<section class="mm-set" data-set data-id="' + esc(x.p.id) + '" data-color="' + esc(x.v ? x.v.name : "") + '" data-where="' + where + '" aria-label="Set offer">' +
      '<div class="mm-set-h"><span class="mm-set-off"><b>' + money(amt) + '</b> <span>off the jabador</span></span><p>' + (jabIsMate ? "Because you're getting the Sha'ra djellaba." : "When you get it with its Sha'ra djellaba.") + '</p></div>' +
      '<div class="mm-set-b"><a class="mm-set-ph" href="' + url + '" tabindex="-1" aria-hidden="true">' + (im ? '<img src="' + im + '" alt="">' : "") + '</a><div class="mm-set-t"><a class="mm-set-n" href="' + url + '">' + esc(x.p.name) + '</a>' +
      (x.v ? '<em><i class="sw" style="' + swStyle(x.v) + '"></i><span>' + esc(x.v.name) + '</span></em>' : "") +
      (jabIsMate ? '<span class="mm-set-p">' + jp + '</span>' : '<span class="mm-set-p"><b class="now">' + money(unitOf(x.p, x.v)) + '</b></span>') + '</div></div>' +
      (jabIsMate ? "" : '<p class="mm-set-you"><span>Your jabador</span> <span>' + jp + '</span></p>') +
      '<div class="mm-set-f"><div class="mm-set-z" role="group" aria-label="Size"><span>' + (jabIsMate ? "Jabador size" : "Djellaba size") + '</span>' + sz.map(function(z){ return '<button type="button" data-sz="' + esc(z.s) + '" aria-pressed="' + ((sz.length === 1 || z.s === size) && !z.out) + '"' + (z.out ? ' disabled title="Out of stock"' : "") + '>' + esc(z.s) + '</button>'; }).join("") + '</div>' +
      '<button type="button" class="btn mm-set-go" data-set-add>' + (where === "page" ? "Add both to bag" : jabIsMate ? "Add the jabador" : "Add the djellaba") + '</button></div><p class="mm-set-msg" role="alert"></p></section>';
  }
  function putIn(c, id, size, color){ var hit = null; c.forEach(function(it){ if (it.id === id && it.size === size && it.color === color) hit = it; }); if (hit) hit.qty++; else c.push({id: id, size: size, color: color, qty: 1}); }
  document.addEventListener("click", function(e){
    var box = e.target.closest && e.target.closest("[data-set]"); if (!box) return;
    var z = e.target.closest("[data-sz]"), msg = box.querySelector(".mm-set-msg");
    if (z) { box.querySelectorAll("[data-sz]").forEach(function(b){ b.setAttribute("aria-pressed", b === z ? "true" : "false"); }); msg.textContent = ""; return; }
    if (!e.target.closest("[data-set-add]")) return;
    var pick = box.querySelector('[data-sz][aria-pressed="true"]'), mateJab = isJab(find(box.getAttribute("data-id"))), page = box.getAttribute("data-where") === "page", main = page && window.__mmPick ? window.__mmPick() : null;
    if (page && !(main && main.size)) { msg.textContent = mateJab ? "Choose your djellaba size above first." : "Choose your jabador size above first."; var ms = document.querySelector("[data-size-msg]"), sb = document.querySelector("[data-product] .sizes"); if (ms) ms.textContent = "Please choose a size."; if (sb) sb.scrollIntoView({block: "center", behavior: "smooth"}); return; }
    if (!pick) { msg.textContent = mateJab ? "Choose the jabador size." : "Choose the djellaba size."; return; }
    var c = readCart(), id = box.getAttribute("data-id"), col = box.getAttribute("data-color"), s = pick.getAttribute("data-sz");
    if (main) putIn(c, main.id, main.size, main.color); putIn(c, id, s, col); writeCart(c);
    if (cartBox) renderCart(); else window.mmOpenBag(id + "|" + s + "|" + col);
  });
  // one bag line's price, with the set price when it applies
  function linePrice(it, i, sc, u){ if (u == null) return money(null); var k = sc.by[i]; return k ? '<s class="was">' + money(u * it.qty) + '</s> ' + money(u * it.qty - k * sc.amt) : money(u * it.qty); }
  function lineNote(i, sc){ return sc.by[i] ? '<span class="mm-set-note"><b>' + money(sc.by[i] * sc.amt) + '</b> <span>off with your djellaba</span></span>' : ""; }
  // what to offer in the bag: the piece missing from a set
  function setForBag(c, sc){ var it = sc.dj[0] || sc.jab[0]; if (!it || !setAmt()) return ""; var p = find(it.id); return p ? setCard(p, vlist(p) ? vfind(p, it.color) : null, "bag", it.size) : ""; }
  window.mmPriceHtml = priceHtml;
  function money(n){ return n == null ? "Price on request" : "$" + Number(n).toFixed(2).replace(/\.00$/, ""); }
  function find(id){ for (var i=0;i<items.length;i++) if (items[i].id===id) return items[i]; return null; }
  function readCart(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch(e){ return window.__cart || []; } }
  function writeCart(c){ window.__cart = c; try { localStorage.setItem(KEY, JSON.stringify(c)); } catch(e){} updateCount(); }
  function updateCount(){
    var n = readCart().reduce(function(a,b){ return a + b.qty; }, 0);
    document.querySelectorAll(".cart-count").forEach(function(el){ el.textContent = n; el.setAttribute("data-n", n); });
  }
  // A product card. v = one color (the shop shows each color as its own card); withSw = color circles under it
  // Complete the look: which pieces are worn together. The admin can set its own rules (Website > Settings) and
  // pick exact pieces per product ("Goes with"); otherwise these traditional pairings are used.
  var PAIR_DEFAULT = {men: {djellaba: ["jabador", "belgha", "tarbouch"], jabador: ["djellaba", "selham", "belgha"], kaftan: ["selham", "belgha"], selham: ["kaftan", "jabador", "djellaba"],
    gandoura: ["belgha", "tarbouch"], jacket: ["jabador", "belgha"], "three-piece-jabador": ["belgha", "tarbouch"], belgha: [], tarbouch: []}, women: {}};
  function pairRules(){ var r = ((window.MM_SETTINGS || {}).pairs || {})[store]; return r && typeof r === "object" && Object.keys(r).length ? r : (PAIR_DEFAULT[store] || {}); }
  function lookFor(p, n){
    var ok = function(x){ return x && x.id !== p.id && !x.hidden && !x.soldOut && x.price; }, out = [];
    (p.pairs || []).forEach(function(id){ var x = items.filter(function(q){ return q.id === id; })[0]; if (ok(x) && out.indexOf(x) < 0) out.push(x); });
    var cats0 = pairRules()[p.cat] || [];
    cats0.forEach(function(c){ var x = items.filter(function(q){ return q.cat === c && ok(q) && out.indexOf(q) < 0; }).sort(function(a, b){ return (a.season === p.season ? 0 : 1) - (b.season === p.season ? 0 : 1); })[0]; if (x) out.push(x); });
    return out.slice(0, n || 3);
  }
  // the jabador shown under a djellaba color ("Worn over" in the admin): {p, v}
  function overOf(v){ var o = String((v && v.over) || "").split("|"); if (!o[1]) return null; var q = items.filter(function(x){ return x.id === o[0]; })[0]; if (!q) return null;
    var w = (vlist(q) || []).filter(function(x){ return x.name === o[1]; })[0]; return w ? {p: q, v: w} : null; }
  // A jabador that comes in several trims (grey, red, gold) is only suggested with the stripe of its own color.
  function trimmed(q){ return !!q && q.cat === "jabador" && (vlist(q) || []).length > 1; }
  function striped(q){ return !!q && q.cat === "djellaba" && (/strip/i.test(q.name || "") || /^sha/i.test(q.fabric || "")); }
  function tone(n){ return String(n || "").trim().toLowerCase().split(/\s+/)[0]; }
  function trimFor(dj, v){ var o = overOf(v); if (o) return trimmed(o.p) ? o : null; if (!striped(dj) || !v || !v.name) return null; var hit = null;
    items.forEach(function(q){ if (!hit && trimmed(q) && !q.hidden) (vlist(q) || []).forEach(function(w){ if (!hit && tone(w.name) === tone(v.name)) hit = {p: q, v: w}; }); }); return hit; }
  function lookLine(p){ var names = (pairRules()[p.cat] || []).map(function(c){ return (cats[c] || c).toLowerCase(); }); return names.length ? "A " + (cats[p.cat] || "piece").toLowerCase() + " is traditionally worn with a " + names.slice(0, 2).join(" or a ") + "." : "Pieces chosen to go with this one."; }
  window.mmLookFor = lookFor;
  function card(p, v, withSw){
    if (v === undefined || typeof v === "number") v = null;
    var cur = v || (vlist(p) || [])[0] || null;
    var href = "product.html?id=" + p.id + (cur ? "&color=" + encodeURIComponent(cur.name) : "");
    var a = photo(p, 0, cur), b = photo(p, 1, cur);
    return '<a class="card" href="' + href + '" data-pid="' + p.id + '">' +
      '<div class="img">' + (a ? '<img class="pimg" src="' + a + '" alt="' + esc(p.name) + '" loading="lazy">' + (b ? '<img class="pimg alt" src="' + b + '" alt="" loading="lazy">' : '') : '<div class="ph">Photo · ' + esc(p.name) + '</div>') + badge(p, v) +
      '<span class="qv-btn" role="button" tabindex="0" data-qv="' + p.id + '" aria-label="Quick view: ' + esc(p.name) + '" title="Quick view"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg></span></div>' +
      // one card per color: the color is the title and the product name moves to the small label above it
      '<span class="kind">' + (v ? esc(p.name) : cats[p.cat]) + ' · ' + SEASONS[p.season] + '</span>' +
      '<h3>' + esc(v ? v.name : p.name) + '</h3><span class="price">' + priceHtml(p, cur) + '</span>' + (fitsAny(cur) ? '<span class="fit-tag">✓ Fits you</span>' : '') + (withSw ? swatches(p, cur) : '') + '</a>';
  }
  window.mmCard = card;
  // Hovering (or tapping) a color circle shows that color's photos and points the card at that color
  function swShow(sw){
    var c = sw.closest(".card"); if (!c) return;
    var all = PRODUCTS.men.concat(PRODUCTS.women), p = null;
    for (var i = 0; i < all.length; i++) if (all[i].id === c.getAttribute("data-pid")) p = all[i];
    var v = p && vlist(p) && vlist(p)[+sw.getAttribute("data-sw")]; if (!v) return;
    var imgs = c.querySelectorAll(".img .pimg"), a = photo(p, 0, v), b = photo(p, 1, v);
    if (imgs[0] && a) imgs[0].src = a;
    if (imgs[1]) { if (b) imgs[1].src = b; imgs[1].style.display = b ? "" : "none"; }
    c.href = c.getAttribute("href").replace(/([?&]id=[^&]+).*$/, "$1") + "&color=" + encodeURIComponent(v.name);
    c.querySelectorAll(".sw").forEach(function(x){ x.classList.toggle("on", x === sw); });
  }
  document.addEventListener("pointerover", function(e){ var sw = e.target.closest && e.target.closest(".sw[data-sw]"); if (sw) swShow(sw); });
  document.addEventListener("pointerdown", function(e){ var sw = e.target.closest && e.target.closest(".sw[data-sw]"); if (sw) swShow(sw); });
  // Shop dropdown in the header: opens on hover (mouse) or click/tap, closes on Escape or outside click.
  var navBtn = document.querySelector(".nav-btn"), megaEl = document.getElementById("mega");
  if (navBtn && megaEl) {
    var hideT;
    function openMega(){ clearTimeout(hideT); megaEl.hidden = false; navBtn.setAttribute("aria-expanded", "true"); }
    function closeMega(){ megaEl.hidden = true; navBtn.setAttribute("aria-expanded", "false"); }
    function later(){ clearTimeout(hideT); hideT = setTimeout(closeMega, 180); }
    navBtn.addEventListener("click", function(){ megaEl.hidden ? openMega() : closeMega(); });
    if (window.matchMedia("(hover: hover) and (min-width: 861px)").matches) {
      navBtn.addEventListener("mouseenter", openMega);
      navBtn.addEventListener("mouseleave", later);
      megaEl.addEventListener("mouseenter", openMega);
      megaEl.addEventListener("mouseleave", later);
    }
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !megaEl.hidden) { closeMega(); navBtn.focus(); } });
    document.addEventListener("click", function(e){ if (!megaEl.hidden && !megaEl.contains(e.target) && !navBtn.contains(e.target)) closeMega(); });
  }

  // Header: full logo at the top of the page, wordmark once you scroll
  var hdr = document.querySelector(".site-header");
  if (hdr) {
    var compact = false;
    var onScroll = function(){
      var y = window.scrollY;
      // Shrink after 140px, grow back only near the very top, so the height change can't bounce it back and forth
      if (!compact && y > 140) { compact = true; hdr.classList.add("compact"); }
      else if (compact && y < 8) { compact = false; hdr.classList.remove("compact"); }
    };
    window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  }

  // Moving blur when switching between the Men's and Women's stores
  var COLORS = {men:"#0E4A36", women:"#8C3B5A"};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function makeSwitcher(target){
    var sw = document.createElement("div");
    sw.className = "switcher";
    sw.innerHTML = '<span class="sw-color" style="background:' + COLORS[target] + '"></span><img src="' + target + '-logo-light.png" alt="">';
    document.body.appendChild(sw);
    return sw;
  }
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    var m = a.getAttribute("href").match(/^(men|women)-/);
    if (!m || m[1] === store) return;
    e.preventDefault();
    var href = a.href;
    try { sessionStorage.setItem("mm-switch", m[1]); } catch(err){}
    if (reduce) { location.href = href; return; }
    var sw = makeSwitcher(m[1]);
    document.documentElement.classList.add("leaving");
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ sw.classList.add("in"); }); });
    setTimeout(function(){ location.href = href; }, 700);
  });
  // Arriving from the other store: start covered, then sweep away and un-blur
  if (document.documentElement.classList.contains("arriving")) {
    window.__arrived = true;
    try { sessionStorage.removeItem("mm-switch"); } catch(err){}
    var sw2 = makeSwitcher(store);
    sw2.style.transition = "none"; sw2.classList.add("in");
    void sw2.offsetWidth; sw2.style.transition = "";
    document.documentElement.classList.remove("arriving");
    document.documentElement.classList.add("leaving");
    setTimeout(function(){
      document.documentElement.classList.remove("leaving");
      sw2.classList.add("out");
      setTimeout(function(){ sw2.remove(); }, 750);
    }, reduce ? 0 : 380);
  }

  var params = new URLSearchParams(location.search);

  // Featured grid on the home page
  var feat = document.querySelector("[data-featured]");
  // "New this season": everything is new, so it shows a different mix on every visit and changes by itself every few seconds
  if (feat) (function(){
    var pool = items.slice(), per = 4, at = 0, paused = false, reduceM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (var i = pool.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = pool[i]; pool[i] = pool[j]; pool[j] = t; }
    function show(){
      var set = []; for (var k = 0; k < Math.min(per, pool.length); k++) set.push(pool[(at + k) % pool.length]);
      feat.innerHTML = set.map(function(p){ return card(p, null, true); }).join("");
      if (window.__mmFeatHook) window.__mmFeatHook(feat);
    }
    show();
    // the season edit above takes some pieces; they never show here at the same time
    // the season edit above keeps its 4 pieces; "New this season" shows the others first and, when there aren't 4 others,
    // fills the row with season pieces in a different order so both rows never look the same
    window.__mmFeatExclude = function(ids){
      var others = pool.filter(function(p){ return ids.indexOf(p.id) < 0; }), same = pool.filter(function(p){ return ids.indexOf(p.id) > -1; }).reverse();
      pool = others.length >= per ? others : others.concat(same); at = 0; show();
    };
    if (pool.length <= per) return;
    feat.addEventListener("mouseenter", function(){ paused = true; }); feat.addEventListener("mouseleave", function(){ paused = false; });
    feat.addEventListener("focusin", function(){ paused = true; }); feat.addEventListener("focusout", function(){ paused = false; });
    feat.addEventListener("touchstart", function(){ paused = true; setTimeout(function(){ paused = false; }, 12000); }, {passive: true});
    setInterval(function(){
      if (paused || document.hidden || pool.length <= per) return;
      var r = feat.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      at = (at + per) % pool.length;
      if (reduceM) return show();
      feat.classList.add("mm-swap"); setTimeout(function(){ show(); feat.classList.remove("mm-swap"); }, 380);
    }, 7000);
  })();

  // Shop page: arched garment doors, season switch, fabric and color menus
  var grid = document.querySelector("[data-grid]");
  if (grid) {
    var form = document.querySelector("[data-filters]");
    var title = document.querySelector("[data-shop-title]"), eyebrow = document.querySelector("[data-shop-eyebrow]"), intro = document.querySelector("[data-shop-intro]");
    var baseEyebrow = eyebrow ? eyebrow.textContent : "", baseIntro = intro ? intro.textContent : "";
    var INTRO = {
      djellaba: store === "men" ? "The hooded Moroccan robe, for Jumu'ah, Eid and every day." : "The hooded Moroccan robe, for every day and every occasion.",
      gandoura: store === "men" ? "Full-length robes without a hood, with embroidery at the neck and chest." : "Light, loose robes made for hot days.", "three-piece-jabador": "A robe, a top and trousers, made to be worn together.", jabador: "A matching tunic and trousers, the classic Eid set.",
      jacket: "The djellaba's hood and trim, cut as a jacket.", kaftan: "Flowing kaftans for Eid, weddings and henna nights.",
      kimono: "Two-piece sets with an easy, open cut.", abaya: "Full-length abayas for every day.",
      summer: "Light, breathable fabrics made for hot summers.", winter: "Warmer, heavier fabrics for cold months."
    };
    // garment and season work like tabs: one at a time
    function single(name, el){
      var all = form.querySelector('input[name="' + name + '"][data-all]'), list = form.querySelectorAll('input[name="' + name + '"]');
      if (el === all || !el.checked) { list.forEach(function(i){ i.checked = i === all; }); return; }
      list.forEach(function(i){ if (i !== el) i.checked = false; });
    }
    function setOne(name, v){ var el = form.querySelector('input[name="' + name + '"][value="' + (v || "").replace(/"/g, "") + '"]'); if (el) { el.checked = true; single(name, el); } }
    if (params.get("cat")) setOne("cat", params.get("cat"));
    if (params.get("season")) setOne("season", params.get("season"));
    if (params.get("fabric")) form.querySelectorAll('input[name="fabric"]').forEach(function(i){ i.checked = i.value === params.get("fabric"); });
    var q = (params.get("q") || "").trim().toLowerCase();
    // Collections (Ramadan, Eid...): only the ones turned on in the admin, with the pieces ticked for them
    var OCCS = {
      ramadan: ["The Ramadan edit", "Ramadan Kareem", "Soft, modest pieces for taraweeh, iftar and the evenings in between."],
      eidfitr: ["The Eid al-Fitr collection", "Eid Mubarak", store === "men" ? "Djellabas, kaftans and jabadors for the Eid prayer, the family visits and the whole day." : "Kaftans, djellabas and sets for the Eid prayer, the family visits and the photos."],
      eidadha: ["The Eid al-Adha collection", "Eid al-Adha Mubarak", "Elegant, comfortable and modest, for the prayer, the gatherings and the long days with family."],
      eid: ["The Eid collection", "Eid Mubarak", store === "men" ? "Djellabas, kaftans and jabadors for the Eid prayer, the family visits and the whole day." : "Kaftans, djellabas and sets for the Eid prayer, the family visits and the photos."],
      weddings: ["Weddings", "The celebration edit", "Elegant pieces for weddings and walimas."],
      henna: ["Henna nights", "The henna edit", "Light, colorful pieces for henna nights and evening gatherings."],
      everyday: ["Everyday", "Every day", "Easy, modest pieces for work, errands, the masjid and everything in between."],
      spring: ["The spring collection", "Spring", "Lighter fabrics and softer colors for the new season."],
      fall: ["The fall collection", "Fall", "Rich colors and a little more weight for cooler days."]
    };
    var occKey = params.get("occ") || "";
    if (!OCCS[occKey] || (occKey === "henna" && store === "men")) occKey = "";
    // "eid" = pieces ticked for either Eid; if nothing is ticked yet, use the garments that suit the occasion
    var occKeys = occKey === "eid" ? ["eid", "eidfitr", "eidadha"] : [occKey];
    var occHas = function(p){ return (p.occ || []).some(function(k){ return occKeys.indexOf(k) > -1; }); };
    var OCC_FB = {eid: ["kaftan", "djellaba", "gandoura"], eidfitr: ["kaftan", "djellaba", "gandoura"], eidadha: ["kaftan", "djellaba", "gandoura"], ramadan: ["abaya", "jabador", "djellaba", "gandoura"],
      weddings: ["kaftan"], henna: ["kimono", "kaftan"], everyday: ["abaya", "jabador", "djellaba", "gandoura"], spring: ["kaftan", "kimono", "gandoura"], fall: ["djellaba", "jacket", "abaya"]};
    if (store === "men") { OCC_FB.eid = OCC_FB.eidfitr = OCC_FB.eidadha = ["djellaba", "jabador", "gandoura", "three-piece-jabador"]; OCC_FB.weddings = ["three-piece-jabador", "jabador"]; OCC_FB.everyday = ["djellaba", "gandoura", "jabador"]; }
    var occTicked = occKey && items.some(occHas);
    var occMatch = function(p){ return !occKey || (occTicked ? occHas(p) : (OCC_FB[occKey] || []).indexOf(p.cat) > -1); };
    var OCC_C = {eid: ["#0A3326", "#D4AF5A", 1], henna: ["#5E2A36", "#D7B26A", 1], everyday: ["#EFE6D3", "#8A5A2B", 0], ramadan: ["#0F1830", "#C9A24A", 1], eidfitr: ["#0A3326", "#D4AF5A", 1], eidadha: ["#163A33", "#C7A25A", 1], weddings: ["#5E2A36", "#D7B26A", 1], spring: ["#F4E1E3", "#A0495E", 0], fall: ["#EAD7C0", "#8A4A22", 0]};
    if (occKey) { var ch0 = document.querySelector(".coll-head"), oc = OCC_C[occKey];
      var arEl = document.querySelector("[data-coll-ar]"); if (arEl) arEl.textContent = {ramadan: "رمضان كريم", eid: "عيد مبارك", eidfitr: "عيد مبارك", eidadha: "عيد أضحى مبارك", weddings: "أفراح", henna: "ليلة الحنّاء", everyday: "كل يوم", spring: "ربيع", fall: "خريف"}[occKey];
      if (ch0) { ch0.classList.add("mm-occ", oc[2] ? "mm-occ-dark" : "mm-occ-light"); ch0.style.setProperty("--oc-bg", oc[0]); ch0.style.setProperty("--oc-gold", oc[1]);
        ch0.style.setProperty("--oc-pat", 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><g fill="none" stroke="' + oc[1] + '" stroke-width="1" opacity=".55"><rect x="22" y="22" width="36" height="36"/><rect x="22" y="22" width="36" height="36" transform="rotate(45 40 40)"/><circle cx="40" cy="40" r="9"/><path d="M0 0l14 14M80 0L66 14M0 80l14-14M80 80L66 66M40 0v8M40 80v-8M0 40h8M80 40h-8"/></g></svg>') + '")'); } }
    window.mmMatch = function(p, qq){ var hay = [p.name, cats[p.cat], (FABRICS[p.fabric] || {}).name, SEASONS[p.season], (p.colors || []).concat((p.variants || []).map(function(v){ return v.name; })).join(" "), p.note, p.badge].join(" ").toLowerCase();
      return qq.split(/\s+/).filter(Boolean).every(function(w){ return hay.indexOf(w.replace(/s$/, "")) > -1; }); };
    // hide garments with no pieces
    form.querySelectorAll('input[name="cat"]:not([data-all])').forEach(function(i){ if (!items.some(function(p){ return p.cat === i.value; })) i.closest("label").classList.add("mm-soon"); });
    form.querySelectorAll('input[name="fabric"]').forEach(function(i){ if (!items.some(function(p){ return p.fabric === i.value; })) i.closest("label").hidden = true; });
    // Color menu, built from the colors you added in the admin
    var allColors = {};
    items.forEach(function(p){ (vlist(p) || []).forEach(function(v){ var k = v.name.toLowerCase(); if (!allColors[k]) allColors[k] = v; }); });
    var ck = Object.keys(allColors), cslot = form.querySelector("[data-color-slot]");
    if (ck.length && cslot) {
      cslot.outerHTML = '<fieldset><legend>Color</legend><div class="sw-filter">' + ck.map(function(k){ var v = allColors[k];
        return '<label class="swf" title="' + esc(v.name) + '"><input type="checkbox" name="color" value="' + esc(k) + '"><span style="' + swStyle(v) + '"></span><em>' + esc(v.name) + '</em></label>'; }).join("") + '</div></fieldset>';
      var pc = (params.get("color") || "").toLowerCase(); if (pc) form.querySelectorAll('input[name="color"]').forEach(function(i){ i.checked = i.value === pc; });
    }
    // one menu open at a time; click outside closes
    var dds = form.querySelectorAll("[data-dd]");
    dds.forEach(function(d){ d.addEventListener("toggle", function(){ if (d.open) dds.forEach(function(o){ if (o !== d) o.open = false; }); }); });
    document.addEventListener("click", function(e){ dds.forEach(function(d){ if (d.open && !d.contains(e.target)) d.open = false; }); });
    // Notes between the pieces: the wording and the place change with what you're looking at
    var NOTE = {
      all: ["Cut and sewn in Morocco. Not sure of your size? Tell us your height and we check it before we ship.", "Or have one made to your measurements →", "custom.html"],
      djellaba: ["A djellaba should fall just above the ankle. Send us your height and we'll tell you which size does.", "Need another length? Have one made →", "custom.html"],
      "three-piece-jabador": ["Three pieces that already go together. Tell us your height and we check the length before it ships.", "Or have one made to measure →", "custom.html"],
      gandoura: ["Made loose on purpose, with room for sujood. Tell us your height and we confirm the size before it ships.", "Or have one made to measure →", "custom.html"],
      jabador: store === "men" ? ["Wear it on its own, or as the layer under a djellaba.", "See the djellabas →", "shop.html?cat=djellaba"] : ["Not sure of your size? Send us your height and bust and we pick it for you.", "Contact us →", "contact.html"],
      jacket: ["The hood and trim of a djellaba, cut short to wear over a thobe or with jeans.", "Want it in another fabric? →", "custom.html"],
      kaftan: ["Wearing it to a wedding or a henna night? Try it on first at our next pop-up.", "Find our next pop-up →", "events.html"],
      kimono: ["Two pieces, one easy set. Tell us your height and we check the length before it ships.", "Or have one made to measure →", "custom.html"],
      abaya: ["Want a different sleeve or length? Our artisans can make it to your measurements.", "Design your own →", "custom.html"],
      summer: ["Light weaves for summer heat that still feel right at the masjid.", "Shop the winter pieces too →", "shop.html?season=winter"],
      winter: ["Heavier weaves for cold mornings and walks to Fajr.", "Or have one made in your fabric →", "custom.html"],
      fabric: ["Love this fabric? Our artisans can sew it into any garment, to your measurements.", "Design your own →", "custom.html"],
      gift: ["Giving it as a gift? We add your message in Arabic, English or Urdu.", "Make it a gift →", "gift.html"],
      popup: ["See it in person before you buy: we bring the collection to pop-ups across DFW.", "Find us →", "events.html"]
    };
    // A fabric inside a garment: one photo, and the color circles of every piece in it
    function subCard(cat, f, ps, season){
      var name = ps.length === 1 && ps[0].name ? ps[0].name : FABRICS[f].name + " " + String(cats[cat]).replace(/\s*&\s*Dress(es)?$/i, ""), sw = [], seen = {}, nCards = 0, first = null, prices = [];   // one product: its own name
      ps.forEach(function(p){
        var vs = vlist(p); nCards += vs ? vs.length : 1; if (p.price != null) prices.push(p.price);
        if (!vs) { var a0 = photo(p, 0); if (a0 && !first) first = [a0, photo(p, 1)]; return; }
        vs.forEach(function(v){ var k = v.name.toLowerCase(); if (seen[k]) return; seen[k] = 1; var a = photo(p, 0, v); sw.push({name: v.name, hex: v.hex || "#ccc", hex2: v.hex2 || "", split: !!v.split, a: a, b: photo(p, 1, v)}); if (a && !first) first = [a, photo(p, 1, v)]; });
      });
      var one = ps.length === 1 && nCards <= 1;
      var href = one ? "product.html?id=" + ps[0].id : "shop.html?cat=" + cat + "&fabric=" + f + (season ? "&season=" + season : "");
      var min = prices.length ? Math.min.apply(null, prices) : null, many = prices.length > 1 && Math.max.apply(null, prices) !== min;
      return '<a class="card' + (one ? "" : " sub-card") + '" href="' + href + '">' +
        '<div class="img">' + (first ? '<img class="pimg" src="' + first[0] + '" alt="' + esc(name) + '" loading="lazy">' + (first[1] ? '<img class="pimg alt" src="' + first[1] + '" alt="" loading="lazy">' : '') : '<div class="ph">Photo · ' + esc(name) + '</div>') + '</div>' +
        '<span class="kind">' + (sw.length ? sw.length + (sw.length === 1 ? " color" : " colors") : nCards + (nCards === 1 ? " piece" : " pieces")) + '</span>' +
        '<h3>' + esc(name) + '</h3><span class="price">' + (many ? "From " : "") + money(min) + '</span>' +
        (sw.length ? '<span class="sw-row" aria-label="Colors">' + sw.map(function(x, i){ return '<span class="sw' + (i === 0 ? " on" : "") + '" data-sub-a="' + esc(x.a || "") + '" data-sub-b="' + esc(x.b || "") + '" title="' + esc(x.name) + '" style="' + swStyle(x) + '"></span>'; }).join("") + '</span>' : '') +
        '<span class="sub-go">' + (one ? "View the piece" : sw.length ? "See all colors" : "See all pieces") + ' <span aria-hidden="true">→</span></span></a>';
    }
    function subShow(sw){
      var c = sw.closest(".card"), a = sw.getAttribute("data-sub-a"), b = sw.getAttribute("data-sub-b"), imgs = c.querySelectorAll(".img .pimg");
      if (a) { if (imgs[0]) imgs[0].src = a; else c.querySelector(".img").innerHTML = '<img class="pimg" src="' + a + '" alt="">'; }
      if (imgs[1]) { if (b) imgs[1].src = b; imgs[1].style.display = b && a ? "" : "none"; }
      c.querySelectorAll(".sw").forEach(function(x){ x.classList.toggle("on", x === sw); });
    }
    grid.addEventListener("pointerover", function(e){ var sw = e.target.closest && e.target.closest(".sw[data-sub-a]"); if (sw) subShow(sw); });
    grid.addEventListener("pointerdown", function(e){ var sw = e.target.closest && e.target.closest(".sw[data-sub-a]"); if (sw) subShow(sw); });
    function noteHTML(n, look){
      var img = look === "light" ? store + "-rosette.png" : store + "-rosette-light.png", inner = '<span class="eyebrow">Mamounia</span><p>' + esc(n[0]) + '</p><a href="' + n[2] + '">' + esc(n[1]) + '</a>';
      return '<aside class="coll-story ' + look + '"><img src="' + img + '" alt="">' + (look.indexOf("wide") > -1 ? '<div>' + inner + '</div>' : inner) + '</aside>';
    }
    function hash(k){ var h = 7; for (var i = 0; i < k.length; i++) h = (h * 31 + k.charCodeAt(i)) % 9973; return h; }
    function placeNotes(cards, key, hkey){
      var n = cards.length; if (n < 3) return cards;
      var h = hash(hkey || key), main = NOTE[key] || (key.indexOf("fab-") === 0 ? NOTE.fabric : NOTE.all);
      var spots = [2, 4, 3, 5, 1], looks = ["dark", "light", "dark wide", "light wide"];
      var at = Math.min(spots[h % spots.length], n), out = cards.slice();
      out.splice(at, 0, noteHTML(main, looks[h % looks.length]));
      if (n >= 8) {  // a second, different note further down
        var second = (h % 2) ? NOTE.gift : NOTE.popup, at2 = Math.min(at + 5 + (h % 3), out.length);
        out.splice(at2, 0, noteHTML(second, looks[(h + 1) % looks.length]));
      }
      return out;
    }
    var first = true;
    function apply(){
      var pick = function(k){ return Array.prototype.map.call(form.querySelectorAll('input[name="' + k + '"]:checked'), function(i){ return i.value; }).filter(Boolean); };
      var c = pick("cat"), s = pick("season"), t = pick("fabric"), cl = pick("color");
      var base = function(p){ return occMatch(p) && (!s.length || s.indexOf(p.season) > -1 || p.season === "all") && (!t.length || t.indexOf(p.fabric) > -1) && (!q || mmMatch(p, q)); };
      var list = items.filter(function(p){ return (!c.length || c.indexOf(p.cat) > -1) && base(p); });
      var cards = [];
      // One garment picked and no fabric yet: show its fabrics first (Gabardine Djellaba, Sousdi Djellaba...).
      // Picking one then shows every piece in it, each color as its own card.
      var grouped = c.length === 1 && !t.length && !cl.length && !q;
      if (grouped) {
        var order = [], by = {};
        list.forEach(function(p){ var f = p.fabric && FABRICS[p.fabric] ? p.fabric : ""; if (!f) { cards.push(card(p, null, true)); return; } if (!by[f]) { by[f] = []; order.push(f); } by[f].push(p); });
        cards = order.map(function(f){ return subCard(c[0], f, by[f], s[0]); }).concat(cards);
      } else list.forEach(function(p){
        var vs = vlist(p);
        if (!vs) { if (!cl.length) cards.push(card(p)); return; }
        vs.forEach(function(v){ if (!cl.length || cl.indexOf(v.name.toLowerCase()) > -1) cards.push(card(p, v)); });
      });
      var n = cards.length;
      var nkey = c.length === 1 ? c[0] : s.length === 1 ? s[0] : t.length === 1 ? "fab-" + t[0] : "all";
      cards = placeNotes(cards, nkey, nkey + (c.length === 1 && s.length === 1 ? "-" + s[0] : "") + (t.length ? "-" + t.join("") : ""));
      grid.innerHTML = n ? cards.join("") : ((function(){ var c = form.querySelector('input[name="cat"]:checked:not([data-all])'); return c && !items.some(function(p){ return p.cat === c.value; }); })() ? '<div class="empty coll-empty"><h3>Products coming soon</h3><p>We are preparing this collection. Check back soon, or have one made to your measurements.</p><a class="btn" href="custom.html">Design your own</a></div>' : '<div class="empty coll-empty"><h3>Nothing here yet</h3><p>No pieces match these choices. Try another fabric or season.</p></div>');
      grid.querySelectorAll(".card, .coll-story").forEach(function(el, i){ el.classList.add("rv", "in"); el.style.setProperty("--i", Math.min(i, 10)); });
      grid.classList.remove("enter"); void grid.offsetWidth; grid.classList.add("enter");
      document.querySelector("[data-count]").textContent = grouped ? n + (n === 1 ? " style" : " styles") + " · pick one to see every color" : n + (n === 1 ? " piece" : " pieces");
      // counts on the garment doors
      form.querySelectorAll("[data-ccount]").forEach(function(el){ var k = el.getAttribute("data-ccount"); var nn = items.filter(function(p){ return (!k || p.cat === k) && base(p); }).reduce(function(n, p){ var v = vlist(p); return n + (v ? v.filter(function(x){ return !cl.length || cl.indexOf(x.name.toLowerCase()) > -1; }).length : 1); }, 0); el.textContent = (k && !items.some(function(p){ return p.cat === k; })) ? "Coming soon" : nn; });
      dds.forEach(function(d){ var k = d.querySelectorAll("input:checked").length; d.querySelector("[data-dd-n]").textContent = k ? k : ""; d.classList.toggle("has", k > 0); });
      // the heading follows what you picked
      var head = "Shop All", eb = baseEyebrow, it = baseIntro, layer = "all";
      if (c.length === 1) { head = catPl(store, c[0]); it = INTRO[c[0]] || baseIntro; layer = "cat-" + c[0]; }
      var sub = c.length === 1 && t.length === 1 && FABRICS[t[0]];
      if (sub) { head = FABRICS[t[0]].name + " " + catPl(store, c[0]); it = FABRICS[t[0]].note || it; }
      var cr = document.querySelector(".coll-head .crumbs");
      if (cr) cr.innerHTML = '<a href="index.html">Home</a> / ' + (c.length === 1 ? '<a href="shop.html">Shop</a> / ' + (sub ? '<a href="shop.html?cat=' + c[0] + '">' + esc(catPl(store, c[0])) + '</a> / ' + esc(FABRICS[t[0]].name) : esc(catPl(store, c[0]))) : 'Shop');
      var back = document.querySelector("[data-back]");
      if (back) { back.hidden = !sub; if (sub) { back.href = "shop.html?cat=" + c[0]; back.textContent = "← All " + catPl(store, c[0]); } }
      if (s.length === 1) { if (c.length === 1) eb = SEASONS[s[0]] + " · " + baseEyebrow; else { head = SEASONS[s[0]] + " Collection"; it = INTRO[s[0]]; layer = "season-" + s[0]; } }
      if (!c.length && !s.length && t.length === 1 && FABRICS[t[0]]) { head = FABRICS[t[0]].name; it = FABRICS[t[0]].note || baseIntro; }
      if (occKey) { var O = OCCS[occKey]; if (!c.length && !s.length && !t.length) { head = O[0]; eb = O[1]; it = O[2]; } else eb = O[0] + " · " + baseEyebrow;
        if (cr) cr.innerHTML = '<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / ' + (c.length === 1 ? '<a href="shop.html?occ=' + occKey + '">' + esc(O[0]) + '</a> / ' + esc(catPl(store, c[0])) : esc(O[0])); }
      if (q) { head = "Results for “" + params.get("q").trim() + "”"; }
      if (title && title.textContent !== head) { title.textContent = head; if (!first) { title.classList.remove("swap"); void title.offsetWidth; title.classList.add("swap"); } }
      if (eyebrow) eyebrow.textContent = eb; if (intro) intro.textContent = it;
      var hasImg = false;
      document.querySelectorAll(".cw-layer").forEach(function(l){ var on = l.getAttribute("data-layer") === layer; l.classList.toggle("on", on); if (on && l.classList.contains("mm-has-img")) hasImg = true; });
      var ch = document.querySelector(".coll-head"); if (ch) ch.classList.toggle("has-img", hasImg);
      var rl = document.querySelector("[data-rule]"); if (rl) rl.src = rl.src.replace(/-rule(-light)?\.png/, hasImg ? "-rule-light.png" : "-rule.png");
      var any = c.length || s.length || t.length || cl.length || q; document.querySelector("[data-clear]").hidden = !any;
      if (!first) { var u = new URLSearchParams(); if (c.length === 1) u.set("cat", c[0]); if (s.length === 1) u.set("season", s[0]); if (t.length === 1) u.set("fabric", t[0]); if (cl.length === 1) u.set("color", cl[0]); if (q) u.set("q", params.get("q")); if (occKey) u.set("occ", occKey);
        try { history.replaceState(null, "", location.pathname + (u.toString() ? "?" + u : "")); } catch(e){} }
      first = false;
    }
    form.addEventListener("change", function(e){ var el = e.target; if (el.name === "cat" || el.name === "season") single(el.name, el); apply(); });
    document.querySelector("[data-clear]").addEventListener("click", function(){
      form.querySelectorAll("input").forEach(function(i){ i.checked = i.hasAttribute("data-all"); }); q = ""; apply();
    });
    apply();
  }

  // Product page
  var pp = document.querySelector("[data-product]");
  if (pp) {
    var p = find(params.get("id")) || items[0];
    // products with their own width letters (e.g. kaftans that run big, velour gandoura with one ML size): rebuild the width table
    if (p.fitW && p.fitW.length) (function(){
      var t = pp.querySelector(".mm-sg table.sizes-t tbody"); if (!t) return;
      var BASE = store === "men" ? [[null,65,null,37],[66,70,38,41],[71,75,42,45],[76,80,46,49],[81,85,50,53],[86,null,54,null]]
                                 : [[null,60,null,33],[61,63,34,35],[64,65,36,37],[66,69,38,40],[70,73,41,43],[74,77,44,46],[78,null,47,null]];
      function lab(hi){ for (var i = 0; i < p.fitW.length; i++) if (p.fitW[i][0] == null || (hi != null && hi < p.fitW[i][0] + 0.5)) return p.fitW[i][1]; return p.fitW[p.fitW.length - 1][1]; }
      var g = [];
      BASE.forEach(function(r){ var z = lab(r[1]), last = g[g.length - 1]; if (last && last.z === z) { last.r[1] = r[1]; last.r[3] = r[3]; } else g.push({z: z, r: r.slice()}); });
      g.forEach(function(x){ p.fitW.forEach(function(f){ if (f[1] === x.z && f[2]) x.r[0] = f[2]; }); });   // a size with its own starting width (e.g. SM from 58 cm)
      function h5(x){ var v = Math.round(x * 2) / 2; return String(v); }
      function rng(lo, hi, u, f){ return lo == null ? "up to " + f(hi) + " " + u : hi == null ? f(lo) + " " + u + " and up" : f(lo) + "–" + f(hi) + " " + u; }
      function id(x){ return String(x); }
      function cm(x){ return x == null ? null : Math.round(x * 2.54); }
      function inn(x){ return x == null ? null : x / 2.54; }
      function cell(a, b){ return '<span class="u-in">' + a + '</span><span class="u-cm">' + b + '</span>'; }
      t.innerHTML = g.map(function(x){ var r = x.r;
        return '<tr><td><b>' + x.z + '</b></td><td>' + cell(rng(inn(r[0]), inn(r[1]), "in", h5), rng(r[0], r[1], "cm", id)) + '</td><td>' + cell(rng(r[2], r[3], "in", id), rng(cm(r[2]), cm(r[3]), "cm", id)) + '</td></tr>'; }).join("");
      var ex = pp.querySelector(".mm-sg p b"); if (ex && /^L /.test(ex.textContent) && !g.some(function(x){ return x.z === "L"; })) ex.textContent = "M/L" + ex.textContent.slice(1);
      var sg = pp.querySelector(".mm-sg"); if (sg) { var u = "in"; try { u = localStorage.getItem("mm-unit") || "in"; } catch(e){} sg.classList.toggle("u-is-in", u === "in"); sg.classList.toggle("u-is-cm", u === "cm"); }
    })();
    document.title = p.name + " | " + (store === "men" ? "Men's" : "Women's") + " Moroccan " + (cats[p.cat] || "Clothing") + " | Mamounia";
    // Google: this page's own title, description and product details (price, stock, photos), so it can show in search and Shopping
    try {
      var seoD = String(p.desc || "").replace(/^\s*-\s*/gm, "").replace(/\s+/g, " ").trim() || (p.name + ": a " + (store === "men" ? "men's" : "women's") + " Moroccan " + String(cats[p.cat] || "garment").toLowerCase() + ((FABRICS[p.fabric] || {}).name ? " in " + FABRICS[p.fabric].name.toLowerCase() : "") + ", made in Morocco and shipped from the U.S.");
      var seoUrl = "https://www.mamouniacollection.com/" + store + "-product.html?id=" + encodeURIComponent(p.id);
      var setMeta = function(sel, attr, val){ var m = document.head.querySelector(sel); if (!m) { m = document.createElement(sel.indexOf("link") === 0 ? "link" : "meta"); var mm = sel.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/); if (mm) m.setAttribute(mm[1], mm[2]); document.head.appendChild(m); } m.setAttribute(attr, val); };
      setMeta('meta[name="description"]', "content", seoD.slice(0, 300));
      setMeta('link[rel="canonical"]', "href", seoUrl);
      setMeta('meta[property="og:title"]', "content", document.title);
      setMeta('meta[property="og:description"]', "content", seoD.slice(0, 300));
      setMeta('meta[property="og:url"]', "content", seoUrl);
      var seoPh = (p.photos && p.photos.length ? p.photos : [].concat.apply([], (p.variants || []).map(function(v){ return v.photos || []; }))).slice(0, 8).map(function(id){ return MM_IMG(id); }).filter(function(u){ return /^https?:/.test(u); });
      if (seoPh[0]) setMeta('meta[property="og:image"]', "content", seoPh[0]);
      var seoV = vfind(p, params.get("color")), seoRaw = seoV && seoV.price != null && +seoV.price > 0 ? seoV.price : p.price;
      var seoPrice = parseFloat(String(seoRaw == null ? "" : seoRaw).replace(/[^0-9.]/g, ""));
      var ld = {"@context": "https://schema.org", "@type": "Product", name: p.name, description: seoD.slice(0, 4900), sku: p.id, brand: {"@type": "Brand", name: "Mamounia"},
        category: (store === "men" ? "Men" : "Women") + " > " + (cats[p.cat] || "Clothing"), image: seoPh, url: seoUrl};
      if (FABRICS[p.fabric] && FABRICS[p.fabric].name) ld.material = FABRICS[p.fabric].name;
      if (p.variants && p.variants.length) ld.color = p.variants.map(function(v){ return v.name; }).filter(Boolean).join(", ");
      if (seoPrice > 0) ld.offers = {"@type": "Offer", url: seoUrl, priceCurrency: "USD", price: seoPrice.toFixed(2), itemCondition: "https://schema.org/NewCondition",
        availability: p.soldOut ? "https://schema.org/OutOfStock" : p.preorder ? "https://schema.org/PreOrder" : "https://schema.org/InStock",
        hasMerchantReturnPolicy: {"@type": "MerchantReturnPolicy", applicableCountry: "US", returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow", merchantReturnDays: 14, returnMethod: "https://schema.org/ReturnByMail", returnFees: "https://schema.org/FreeReturn"}};
      var ldEl = document.getElementById("mm-ld-product"); if (!ldEl) { ldEl = document.createElement("script"); ldEl.type = "application/ld+json"; ldEl.id = "mm-ld-product"; document.head.appendChild(ldEl); }
      ldEl.textContent = JSON.stringify(ld);
    } catch (e) {}
    pp.querySelectorAll("[data-p]").forEach(function(el){
      var k = el.getAttribute("data-p");
      if (k === "name") el.textContent = p.name;
      if (k === "kind") el.textContent = cats[p.cat] + " · " + SEASONS[p.season];
      if (k === "price") el.innerHTML = priceHtml(p, vfind(p, params.get("color")));
      if (k === "photo") el.setAttribute("data-photo-slot", "");
      if (k === "cat") { el.textContent = catPl(store, p.cat); el.href = "shop.html?cat=" + p.cat; }
      if (k === "badge") { if (p.preorder) { el.textContent = "Pre-order"; el.className = "badge pre"; } else if (p.soldOut) { el.textContent = "Out of stock"; el.className = "badge sold"; } else if (p.badge) { el.textContent = p.badge; el.className = "badge hot"; } else if (p.fabric && FABRICS[p.fabric]) { el.textContent = FABRICS[p.fabric].name; el.className = "badge ready"; } else el.hidden = true; }
    });
    // Gallery: shows the photos of the chosen color
    var thumbs = pp.querySelector(".thumbs"), slot = pp.querySelector("[data-photo-slot]"), curV = vfind(p, params.get("color")), shown = [];
    function gallery(v){
      shown = vph(p, v);
      if (shown.length) {
        var m = pp.querySelector("[data-main]");
        if (!m) { slot.outerHTML = '<img class="pimg main-img" data-main alt="' + esc(p.name) + '">'; m = pp.querySelector("[data-main]"); }
        m.classList.remove("swap"); void m.offsetWidth; m.classList.add("swap"); m.src = MM_IMG(shown[0]);
        if (thumbs) { thumbs.hidden = shown.length < 2; thumbs.innerHTML = shown.map(function(id, i){ return '<button type="button" class="thumb' + (i === 0 ? " on" : "") + '" data-i="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + MM_IMG(id) + '" alt="" loading="lazy"></button>'; }).join(""); }
      } else if (slot && !pp.querySelector("[data-main]")) slot.textContent = "Photo · " + p.name + (v ? " · " + v.name : "");
    }
    // Hover to zoom: the photo enlarges and follows the mouse, so customers can see the weave and the stitching
    var zoomBox = pp.querySelector(".gallery .main");
    if (zoomBox && matchMedia("(hover: hover)").matches) {
      zoomBox.classList.add("zoomable");
      zoomBox.addEventListener("mousemove", function(e){
        var m = zoomBox.querySelector("[data-main]"); if (!m) return;
        var r = zoomBox.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 100, y = (e.clientY - r.top) / r.height * 100;
        m.style.transformOrigin = Math.max(0, Math.min(100, x)) + "% " + Math.max(0, Math.min(100, y)) + "%";
        zoomBox.classList.add("zooming");
      });
      zoomBox.addEventListener("mouseleave", function(){ zoomBox.classList.remove("zooming"); });
    }
    if (thumbs) thumbs.addEventListener("click", function(e){ var t = e.target.closest(".thumb"); if (!t) return; var m = pp.querySelector("[data-main]"); if (m) m.src = MM_IMG(shown[+t.getAttribute("data-i")]); thumbs.querySelectorAll(".thumb").forEach(function(x){ x.classList.toggle("on", x === t); }); });
    gallery(curV);
    var f = FABRICS[p.fabric] || {name:"", note:""};
    var shipLine = p.preorder ? "Made in Morocco. Pre-order: ships " + (p.preorderDate ? "around " + p.preorderDate : "as soon as it arrives") + "." : "Made in Morocco. In stock and ships within a few days.";
    var parts = [shipLine];
    if (p.note) parts.push(p.note + ".");
    if (f.note) parts.push(f.note);
    parts.push(p.season === "summer" ? "Light, breathable fabric for warm weather." : p.season === "winter" ? "Warm, heavier fabric for cold months." : "Comfortable all year.");
    var dEl = pp.querySelector("[data-desc]");
    if (p.desc) {   // the full description written in the admin: paragraphs and "- " bullet points
      var html = String(p.desc).trim().split(/\n\s*\n/).map(function(block){
        var lines = block.split("\n").map(function(l){ return l.trim(); }).filter(Boolean);
        if (lines.length && lines.every(function(l){ return /^[-•]\s*/.test(l); })) return '<ul class="mm-pdesc-list">' + lines.map(function(l){ return "<li>" + esc(l.replace(/^[-•]\s*/, "")) + "</li>"; }).join("") + "</ul>";
        return "<p>" + esc(lines.join(" ")) + "</p>";
      }).join("") + '<p class="mm-pdesc-ship">' + esc(shipLine) + '</p>';
      var box = document.createElement("div"); box.className = "mm-pdesc"; box.setAttribute("data-desc", ""); box.innerHTML = html; dEl.parentNode.replaceChild(box, dEl);
    } else dEl.innerHTML = parts.map(function(x){ return "<span>" + esc(x) + "</span>"; }).join(" ");
    var fab = pp.querySelector("[data-fabric]"); if (fab) { var fbox = fab.parentNode;
      if (f.name && f.care) fbox.innerHTML = '<dl class="mm-fabfacts">' + [["Fabric", f.name], ["Feel", f.feel], ["Season", f.season], ["Care", f.care]].filter(function(x){ return x[1]; }).map(function(x){ return "<div><dt>" + x[0] + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>";
      else if (f.name) fab.textContent = f.name;
      else { if (fab.previousSibling) fab.previousSibling.nodeValue = ""; fab.remove(); if (fbox.firstChild) { var ln = fbox.lastChild; ln.nodeValue = String(ln.nodeValue || "").replace(/^\.\s*/, ""); } } }
    var sel = pp.querySelector("[data-colors]"), colBox = sel.closest("div");
    var vsP = vlist(p);
    if (vsP) {
      colBox.innerHTML = '<span class="opt-label">Color: <b data-cname>' + esc(curV.name) + '</b></span><div class="sw-pick" role="radiogroup" aria-label="Color">' +
        vsP.map(function(v, i){ return '<button type="button" role="radio" class="swp' + (v === curV ? " on" : "") + '" aria-checked="' + (v === curV) + '" data-i="' + i + '" title="' + esc(v.name) + '" style="' + swStyle(v) + '"><span class="sr">' + esc(v.name) + '</span></button>'; }).join("") + '</div>';
      colBox.addEventListener("click", function(e){
        var b = e.target.closest(".swp"); if (!b) return;
        curV = vsP[+b.getAttribute("data-i")];
        pp.querySelectorAll('[data-p="price"]').forEach(function(el){ el.innerHTML = priceHtml(p, curV); });
        colBox.querySelectorAll(".swp").forEach(function(x){ x.classList.toggle("on", x === b); x.setAttribute("aria-checked", x === b); });
        colBox.querySelector("[data-cname]").textContent = curV.name; gallery(curV); if (window.__mmStockUI) window.__mmStockUI(); if (window.__mmOver) window.__mmOver();
        try { var u = new URL(location.href); u.searchParams.set("color", curV.name); history.replaceState(null, "", u); } catch(x){}
      });
      colBox.addEventListener("mouseover", function(e){ var b = e.target.closest(".swp"); if (b) colBox.querySelector("[data-cname]").textContent = vsP[+b.getAttribute("data-i")].name; });
      colBox.addEventListener("mouseleave", function(){ colBox.querySelector("[data-cname]").textContent = curV.name; });
    } else {
      sel.innerHTML = (p.colors || []).map(function(c){ return "<option>" + esc(c) + "</option>"; }).join("");
      if (!(p.colors || []).length) colBox.hidden = true;
    }
    var size = null;
    // The sizes this piece comes in (set per product in the admin). Without a list, the page keeps S to XXL.
    if (p.sizes) { var szBox = pp.querySelector(".sizes"); if (szBox) szBox.innerHTML = p.sizes.map(function(z){ return '<button type="button" aria-pressed="false">' + esc(z) + '</button>'; }).join("");
      if (p.sizes.length === 1) setTimeout(function(){ var b1 = pp.querySelector(".sizes button"); if (b1 && !b1.disabled) b1.click(); }, 0);
      if (p.sizes.length === 1 && /^one size$/i.test(p.sizes[0]) && szBox) {
        var os = document.createElement("p"); os.className = "mm-onesize"; os.textContent = "One size: cut loose to fit most women, from about US S to XL.";
        if (store === "men") os.textContent = "One size: cut loose to fit most men, from about US S to XL.";
        szBox.parentNode.insertBefore(os, szBox.nextSibling);
        var fo = pp.querySelector("[data-fit-open]"); if (fo) fo.hidden = true;
      } }
    // Sizes that are sold out (from the admin's stock) can't be picked; with stock split by color, it follows the chosen color
    function stockUI(){
      var left = (curV && curV.sizesLeft) || p.sizesLeft, out = p.soldOut || (curV && curV.soldOut), ab = pp.querySelector("[data-add]");
      pp.querySelectorAll(".sizes button").forEach(function(b){ var n = left ? (/^one size$/i.test(b.textContent) ? leftOf({sizesLeft: left}) : (left[b.textContent] || 0)) : null, gone = out || (n != null && n <= 0);
        b.disabled = gone; b.title = gone ? "Out of stock" : ""; if (gone && b.getAttribute("aria-pressed") === "true") { b.setAttribute("aria-pressed", "false"); size = null; } });
      ab.disabled = !!out; ab.textContent = out ? (curV && curV.soldOut && !p.soldOut ? "Out of stock in " + curV.name : "Out of stock") : p.preorder ? "Pre-order now" : "Add to bag";
      var note = pp.querySelector(".mm-stock-note"); if (!note) { note = document.createElement("p"); note.className = "mm-stock-note"; ab.parentNode.insertBefore(note, ab); }
      var tg = out ? "" : p.preorder ? "Pre-order" + (p.preorderDate ? " · ships around " + p.preorderDate : " · ships as soon as it arrives") : stockTag(curV, p);
      note.textContent = tg ? tg + (!p.preorder && curV && vsP && leftOf(curV) != null ? " in " + curV.name : "") : ""; note.hidden = !tg; note.classList.toggle("pre", !!p.preorder);
      // out of stock (whole piece, this color, or some sizes): "email me when it's back"
      var someGone = !out && !p.preorder && [].some.call(pp.querySelectorAll(".sizes button"), function(b){ return b.disabled; });
      if (window.mmBackInStock) window.mmBackInStock(pp, ab, p, curV, out ? "out" : someGone ? "sizes" : "");
      fitUI();
    }
    // Measured pieces: what each size really is, and how it fits the customer
    function fitUI(){   // green tick on the sizes that fit the customer; the "Find my size" window reads the measurements from here
      var fits = curV && curV.fit, me = fitMe();
      pp.querySelectorAll(".sizes button").forEach(function(b){
        var f = fits && fits.filter(function(x){ return x.size === b.textContent; })[0], r = f && fitVerdict(f, me);
        b.classList.toggle("fits", !!(r && r.ok && !b.disabled));
      });
    }
    window.__mmFits = function(){ return (curV && curV.fit) || null; };
    window.__mmStockUI = stockUI; stockUI();
    pp.querySelectorAll(".sizes button").forEach(function(b){
      b.addEventListener("click", function(){
        pp.querySelectorAll(".sizes button").forEach(function(x){ x.setAttribute("aria-pressed", "false"); });
        b.setAttribute("aria-pressed", "true"); size = b.textContent;
        pp.querySelector("[data-size-msg]").textContent = ""; fitUI();
        if ((isSha(p) || isJab(p)) && window.__mmOver) window.__mmOver();   // the set offer follows the size
      });
    });
    pp.querySelector("[data-add]").addEventListener("click", function(){
      if (!size) { pp.querySelector("[data-size-msg]").textContent = "Please choose a size."; return; }
      var c = readCart(), color = vsP ? curV.name : ((p.colors || []).length ? sel.value : ""), hit = null;
      c.forEach(function(it){ if (it.id === p.id && it.size === size && it.color === color) hit = it; });
      if (hit) hit.qty++; else c.push({id:p.id, size:size, color:color, qty:1});
      writeCart(c);
      document.querySelectorAll(".cart-count").forEach(function(el){ el.classList.remove("pop"); void el.offsetWidth; el.classList.add("pop"); });
      if (window.mmOpenBag) window.mmOpenBag(p.id + "|" + size + "|" + color);
      else { var t = document.querySelector(".toast"); t.classList.add("show"); clearTimeout(window.__tt); window.__tt = setTimeout(function(){ t.classList.remove("show"); }, 3500); }
    });
    // The set offer sits right under "Add to bag" and follows the chosen color
    window.__mmPick = function(){ return {id: p.id, size: size, color: vsP ? curV.name : ((p.colors || []).length ? sel.value : "")}; };
    function setBox(){
      var old = pp.querySelector("[data-set]"), ab = pp.querySelector("[data-add]"), h = inStock(p, curV) ? setCard(p, curV, "page", size) : ""; if (old) old.remove();
      if (h && ab) ab.insertAdjacentHTML("afterend", h); return h ? setMate(p, curV, size) : null;
    }
    // other parts of the page add their own buttons under "Add to bag" later: keep the offer first
    function setFirst(){ var ab = pp.querySelector("[data-add]"), bx = pp.querySelector("[data-set]"); if (ab && bx && ab.nextElementSibling !== bx) ab.parentNode.insertBefore(bx, ab.nextSibling); }
    [0, 400, 1200].forEach(function(t){ setTimeout(setFirst, t); });
    // "Wear it with": a small card under the photos. The match for the color on screen comes first, in its own color.
    function wearList(){
      var out = [], used = {}, add = function(q, v){ if (q && q.id !== p.id && !used[q.id] && !q.hidden && !q.soldOut && q.price && !(v && v.soldOut)) { used[q.id] = 1; out.push({p: q, v: v || (vlist(q) || [])[0] || null}); } };
      var o = isSha(p) ? mateOf(p, curV, size) : overOf(curV) || (p.cat === "djellaba" ? trimFor(p, curV) : null);
      if (p.cat === "djellaba") {
        if (o) { add(o.p, o.v); return out; }
        (p.pairs || []).forEach(function(id){ var q = items.filter(function(x){ return x.id === id; })[0]; if (q && !trimmed(q)) add(q); });
        if (!out.some(function(x){ return x.p.cat === "jabador"; })) { var pl = items.filter(function(q){ return q.cat === "jabador" && !trimmed(q) && !q.hidden && !q.soldOut && q.price; })[0]; if (pl) { out.unshift({p: pl, v: (vlist(pl) || [])[0] || null}); used[pl.id] = 1; } }
        if (!out.length) lookFor(p, 3).forEach(function(q){ if (!trimmed(q)) add(q); });
        return out.slice(0, 3);
      }
      if (trimmed(p)) { items.forEach(function(q){ if (q.cat === "djellaba") (vlist(q) || []).forEach(function(v){ var h = trimFor(q, v); if (h && curV && h.p.id === p.id && h.v.name === curV.name) add(q, v); }); }); return out.slice(0, 3); }
      var others = {};
      if (o) { add(o.p, o.v); (vlist(p) || []).forEach(function(v){ var x = overOf(v); if (x && x.p.id !== o.p.id) others[x.p.id] = 1; }); }
      else if (curV) items.forEach(function(q){ var m = (vlist(q) || []).filter(function(v){ return v.over === p.id + "|" + curV.name; })[0]; if (m) add(q, m); });
      (p.pairs || []).forEach(function(id){ if (!others[id]) add(items.filter(function(q){ return q.id === id; })[0]); });
      if (!out.length) lookFor(p, 3).forEach(function(q){ if (!trimmed(q)) add(q, q.cat === "djellaba" ? (vlist(q) || []).filter(function(v){ return !trimFor(q, v); })[0] : null); });
      return out.slice(0, 3);
    }
    function wearBox(){
      var gal = pp.querySelector(".gallery"), col = pp.querySelector(".pcol"), box = pp.querySelector("[data-wear]"), l0 = wearList(), so = setBox(), l = so ? l0.filter(function(x){ return x.p.id !== so.p.id; }) : l0;
      if (gal && !col) { col = document.createElement("div"); col.className = "pcol"; gal.parentNode.insertBefore(col, gal); col.appendChild(gal); }
      if (!l.length) { if (box) box.remove(); return l0; }
      if (!box && col) { box = document.createElement("aside"); box.className = "mm-wear"; box.setAttribute("data-wear", ""); box.setAttribute("aria-label", "Wear it with"); col.appendChild(box); }
      if (box) box.innerHTML = '<div class="mm-wear-h"><span>Wear it with</span></div><div class="mm-wear-l">' + l.map(function(x){ var im = photo(x.p, 0, x.v);
        return '<a class="mm-wear-i" href="product.html?id=' + encodeURIComponent(x.p.id) + (x.v ? "&color=" + encodeURIComponent(x.v.name) : "") + '"><span class="mm-wear-ph">' + (im ? '<img src="' + im + '" alt="" loading="lazy">' : "") + '</span><span class="mm-wear-t"><b>' + esc(x.p.name) + '</b>' + (x.v ? '<em><i class="sw" style="' + swStyle(x.v) + '"></i><span>' + esc(x.v.name) + '</span></em>' : "") + '<span class="price">' + priceHtml(x.p, x.v) + '</span></span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></a>'; }).join("") + '</div>';
      return l0;
    }
    function overLine(){ var box = pp.querySelector("[data-over]"), o = overOf(curV); if (!o) { if (box) box.remove(); return; }
      if (!box) { box = document.createElement("p"); box.className = "mm-over"; box.setAttribute("data-over", ""); colBox.appendChild(box); }
      box.innerHTML = '<span>Worn here over the</span> <a href="product.html?id=' + encodeURIComponent(o.p.id) + '&color=' + encodeURIComponent(o.v.name) + '"><span>' + esc(o.p.name) + '</span> · <span>' + esc(o.v.name) + '</span></a>. <span>Sold separately.</span>'; }
    var rel = document.querySelector("[data-related]"), look = wearBox().map(function(x){ return x.p; });
    window.__mmOver = function(){ overLine(); wearBox(); };
    overLine();
    if (rel) rel.innerHTML = items.filter(function(x){ return x.id !== p.id && look.indexOf(x) < 0; }).slice(0, 4).map(function(x){ return card(x, null, true); }).join("");
  }

  // Clearance page: every piece on clearance in this store
  var clg = document.querySelector("[data-clearance]");
  if (clg) {
    var cl = [];   // one card per color on clearance (or the product, when it has no colors)
    items.forEach(function(x){ if (x.soldOut) return; var vs = vlist(x); if (vs) vs.forEach(function(v){ if (v.onClearance && !v.soldOut) cl.push([x, v]); }); else if (x.onClearance) cl.push([x, null]); });
    var ce = document.querySelector("[data-clearance-empty]");
    if (cl.length) clg.innerHTML = cl.map(function(a){ return card(a[0], a[1], true); }).join(""); else if (ce) { ce.hidden = false; clg.hidden = true; }
    var cn = document.querySelector("[data-clearance-n]"); if (cn) cn.textContent = cl.length ? cl.length + (cl.length === 1 ? " piece" : " pieces") : "";
  }
  // Clearance link in the menu and the footer, only while there are pieces on clearance
  if (items.some(function(x){ return !x.soldOut && (x.onClearance || (vlist(x) || []).some(function(v){ return v.onClearance && !v.soldOut; })); })) {
    var mc = document.querySelector("#mega .mcol"), sa = mc && mc.querySelector('a[href$="-shop.html"]');
    if (mc && !mc.querySelector(".nav-clr")) { var a1 = document.createElement("a"); a1.href = store + "-clearance.html"; a1.className = "nav-clr"; a1.textContent = "Clearance"; mc.insertBefore(a1, sa ? sa.nextSibling : null); }
    var fs = document.querySelector('.site-footer a[href*="-shop.html?cat="]');
    if (fs && !document.querySelector(".foot-clr")) { var a2 = document.createElement("a"); a2.href = store + "-clearance.html"; a2.className = "foot-clr"; a2.textContent = "Clearance"; fs.parentNode.insertBefore(a2, fs); }
  }
  // Cart page
  var cartBox = document.querySelector("[data-cart]");
  function renderCart(){
    var c = readCart();
    if (!c.length) {
      cartBox.innerHTML = '<div class="empty">Your bag is empty. <a href="shop.html">Start shopping</a></div>';
    } else {
      var sc0 = setCalc(c);
      cartBox.innerHTML = c.map(function(it, i){
        var p = find(it.id) || {name:"Item", price:null};
        var cv = vlist(p) ? vfind(p, it.color) : undefined, cimg = photo(p, 0, cv);
        return '<div class="cart-item">' + (cimg ? '<img class="pimg cart-img" src="' + cimg + '" alt="">' : '<div class="ph">Photo</div>') + '<div class="grow"><h3>' + esc(p.name) + '</h3><span class="muted">Size ' + esc(it.size) + (it.color ? ' · ' + esc(it.color) : '') + '</span>' + lineNote(i, sc0) + '<br><button class="remove" data-rm="' + i + '">Remove</button></div>' +
          '<div class="qty"><button aria-label="Less" data-dec="' + i + '">−</button><span>' + it.qty + '</span><button aria-label="More" data-inc="' + i + '">+</button></div>' +
          '<strong style="min-width:90px;text-align:right">' + linePrice(it, i, sc0, unitFor(p, it.color)) + '</strong></div>';
      }).join("") + setForBag(c, sc0);
    }
    var total = 0, known = true;
    c.forEach(function(it){ var p = find(it.id), u = p ? unitFor(p, it.color) : null; if (u == null) known = false; else total += u * it.qty; });
    total = Math.round((total - setCalc(c).off) * 100) / 100;
    document.querySelector("[data-subtotal]").textContent = c.length ? (known ? money(total) : "—") : "$0";
    var sumEl = document.querySelector(".cart .summary"), fsEl = sumEl && sumEl.querySelector(".mm-fs-wrap");
    if (sumEl && !fsEl) { fsEl = document.createElement("div"); fsEl.className = "mm-fs-wrap"; sumEl.insertBefore(fsEl, sumEl.firstChild.nextSibling); }
    if (fsEl) fsEl.innerHTML = c.length && known ? fsBar(total) : "";
    document.querySelector("[data-checkout]").disabled = !c.length;
  }
  // Instagram / Facebook shop: their checkout opens this page as ?products=ID:QTY,ID:QTY (the IDs of the product feed).
  // The pieces go in the bag with their size and color. Another store's pieces open (or are linked to) that store's bag.
  function fromShop(){
    var raw = params.get("products"); if (!raw) return;
    var slug = function(v){ return String(v || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30); };
    var map = Object.create(null), oth = store === "men" ? "women" : "men";
    [store, oth].forEach(function(st){ (PRODUCTS[st] || []).forEach(function(p){
      if (p.hidden) return;
      (p.variants && p.variants.length ? p.variants : [null]).forEach(function(v){
        var col = v ? v.name : (p.colors || [])[0] || "", zs = {}; [v && v.sizes, p.sizes, ["S", "M", "L", "XL", "XXL"]].forEach(function(l){ (Array.isArray(l) ? l : []).forEach(function(z){ zs[z] = 1; }); });
        [v && v.sizesLeft, p.sizesLeft].forEach(function(o){ for (var z in (o || {})) zs[z] = 1; });
        for (var z in zs) { var id = [p.id, slug(col), slug(z)].filter(Boolean).join("-").slice(0, 50); if (!map[id]) map[id] = {st: st, id: p.id, size: z, color: col}; }
      });
    }); });
    var mine = [], rest = [], lost = 0;
    raw.split(",").slice(0, 40).forEach(function(x){
      var k = x.lastIndexOf(":"), id = (k > 0 ? x.slice(0, k) : x).trim(), q = Math.min(20, Math.max(1, parseInt(k > 0 ? x.slice(k + 1) : 1, 10) || 1)), m = map[id]; if (!id) return;
      if (!m) lost++; else if (m.st === store) mine.push({m: m, q: q}); else rest.push(id + ":" + q);
    });
    var there = oth + "-cart.html?products=" + encodeURIComponent(rest.join(","));
    if (!mine.length && rest.length) { location.replace(there); return; }
    if (mine.length) {
      var c = readCart();
      mine.forEach(function(x){ var hit = null; c.forEach(function(it){ if (it.id === x.m.id && it.size === x.m.size && it.color === x.m.color) hit = it; });
        if (hit) hit.qty = x.q; else c.push({id: x.m.id, size: x.m.size, color: x.m.color, qty: x.q}); });
      writeCart(c);
      params.delete("products"); params.delete("cart_origin"); var qs = params.toString();   // so a refresh never puts removed pieces back
      try { history.replaceState(null, "", location.pathname + (qs ? "?" + qs : "")); } catch (e) {}
    }
    var say = [];
    if (rest.length) say.push('Your ' + oth + '\u2019s pieces are in the ' + oth + '\u2019s bag, with their own checkout. <a href="' + esc(there) + '">Open the ' + oth + '\u2019s bag</a>');
    if (lost) say.push((lost > 1 ? lost + " pieces are" : "One piece is") + ' no longer available. <a href="shop.html">See the shop</a>');
    if (say.length) { var n = document.createElement("p"); n.className = "muted mm-from-shop"; n.setAttribute("role", "status"); n.innerHTML = say.join("<br>"); cartBox.parentNode.insertBefore(n, cartBox); }
  }
  if (cartBox) {
    try { fromShop(); } catch (e) {}
    cartBox.addEventListener("click", function(e){
      var c = readCart(), b = e.target;
      if (b.dataset.inc) c[b.dataset.inc].qty++;
      else if (b.dataset.dec) { var i = b.dataset.dec; c[i].qty--; if (c[i].qty < 1) c.splice(i, 1); }
      else if (b.dataset.rm) c.splice(b.dataset.rm, 1);
      else return;
      writeCart(c); renderCart();
    });
    document.querySelector("[data-checkout]").addEventListener("click", function(){
      // Connect checkout here: send the cart to your backend / Stripe Checkout, or open a Stripe Payment Link.
      var msg = document.querySelector("[data-checkout-msg]");
      if (msg) msg.textContent = "Checkout is not connected yet. Add your Stripe link or backend in assets/store.js.";
    });
    renderCart();
  }


  /* ---------- Side bag: slides in from the right when you tap the bag or add a piece ---------- */
  var onCartPage = !!cartBox, bag = null, bagVeil = null, lastFocus = null, flashKey = "";
  var BAG_ICON = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M5 8h14l-1.5 12h-11z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>';
  function buildBag(){
    if (bag) return;
    bagVeil = document.createElement("div"); bagVeil.className = "bag-veil";
    bag = document.createElement("aside"); bag.className = "bag"; bag.setAttribute("role", "dialog"); bag.setAttribute("aria-modal", "true"); bag.setAttribute("aria-labelledby", "bag-title"); bag.tabIndex = -1;
    bag.innerHTML = '<div class="bag-head"><div><span class="bag-eyebrow">Mamounia · ' + (store === "men" ? "Men" : "Women") + '</span><h2 id="bag-title">Your bag <em data-bag-n></em></h2></div>' +
      '<button type="button" class="bag-x" data-bag-close aria-label="Close the bag"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<img class="bag-rule" src="' + store + '-rule.png" alt="">' +
      '<div class="bag-body" data-bag-body></div><div class="bag-foot" data-bag-foot></div>';
    document.body.appendChild(bagVeil); document.body.appendChild(bag);
    bagVeil.addEventListener("click", closeBag);
    bag.addEventListener("click", function(e){
      var t = e.target.closest("button, a"); if (!t) return;
      if (t.hasAttribute("data-bag-close")) { e.preventDefault(); closeBag(); return; }
      var c = readCart(), i;
      if ((i = t.getAttribute("data-binc")) !== null) c[+i].qty++;
      else if ((i = t.getAttribute("data-bdec")) !== null) { c[+i].qty--; if (c[+i].qty < 1) { removeRow(+i); return; } }
      else if ((i = t.getAttribute("data-brm")) !== null) { removeRow(+i); return; }
      else return;
      writeCart(c); renderBag();
    });
    document.addEventListener("keydown", function(e){
      if (!document.body.classList.contains("bag-open")) return;
      if (e.key === "Escape") closeBag();
      if (e.key === "Tab") {  // keep the keyboard inside the bag
        var f = bag.querySelectorAll("button:not([disabled]), a[href]"); if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
  }
  function removeRow(i){
    var row = bag.querySelector('[data-row="' + i + '"]');
    var go = function(){ var c = readCart(); c.splice(i, 1); writeCart(c); renderBag(); };
    if (row) { row.classList.add("out"); setTimeout(go, 280); } else go();
  }
  function renderBag(){
    var c = readCart(), n = c.reduce(function(a, b){ return a + b.qty; }, 0), body = bag.querySelector("[data-bag-body]"), foot = bag.querySelector("[data-bag-foot]");
    bag.querySelector("[data-bag-n]").textContent = n ? "(" + n + ")" : "";
    if (!c.length) {
      var picks = items.filter(function(p){ return !p.soldOut; }).slice(0, 2);
      body.innerHTML = '<div class="bag-empty"><span class="bag-arch">' + BAG_ICON + '</span><h3>Your bag is empty</h3><p>Every piece is made in Morocco and ships from the USA.</p><a class="btn" href="shop.html">Start shopping</a></div>' +
        (picks.length ? '<div class="bag-recs"><span class="bag-eyebrow">You might like</span><div class="bag-rec-row">' + picks.map(recCard).join("") + '</div></div>' : "");
      foot.innerHTML = ""; foot.hidden = true; return;
    }
    foot.hidden = false;
    var total = 0, known = true, sc = setCalc(c), offer = setForBag(c, sc);
    body.innerHTML = '<ul class="bag-list">' + c.map(function(it, i){
      var p = find(it.id) || {name: "Item", price: null};
      var cv = vlist(p) ? vfind(p, it.color) : undefined, img = photo(p, 0, cv);
      var u = p.id ? unitFor(p, it.color) : null; if (u == null) known = false; else total += u * it.qty;
      var key = it.id + "|" + it.size + "|" + it.color;
      return '<li class="bag-item' + (key === flashKey ? " new" : "") + '" data-row="' + i + '" style="--d:' + (i * 60) + 'ms">' +
        '<a class="bag-img" href="product.html?id=' + encodeURIComponent(p.id || it.id) + (it.color ? "&color=" + encodeURIComponent(it.color) : "") + '">' + (img ? '<img src="' + img + '" alt="">' : '<span class="ph"></span>') + '</a>' +
        '<div class="bag-info"><h3>' + esc(p.name) + '</h3><span class="bag-meta">Size ' + esc(it.size) + (it.color ? ' · ' + esc(it.color) : '') + '</span>' + lineNote(i, sc) +
        '<div class="bag-row"><div class="bag-qty"><button type="button" data-bdec="' + i + '" aria-label="One less">−</button><span aria-live="polite">' + it.qty + '</span><button type="button" data-binc="' + i + '" aria-label="One more">+</button></div>' +
        '<strong>' + linePrice(it, i, sc, u) + '</strong></div>' +
        '<button type="button" class="bag-rm" data-brm="' + i + '">Remove</button></div></li>';
    }).join("") + '</ul>' + offer;
    total = Math.round((total - sc.off) * 100) / 100;
    // complete the look: pieces not already in the bag
    var inBag = c.map(function(it){ return it.id; }), recs = [];
    c.forEach(function(it){ var bp = items.filter(function(q){ return q.id === it.id; })[0]; if (!bp) return; var bv = (vlist(bp) || []).filter(function(v){ return v.name === it.color; })[0], tm = isSha(bp) ? mateOf(bp, bv, it.size) : bp.cat === "djellaba" ? trimFor(bp, bv) : null, l = lookFor(bp, 9).filter(function(x){ return !trimmed(x); });
      if (tm) l = [Object.assign({}, tm.p, {variants: [tm.v]})]; else if (bp.cat === "djellaba" && !l.some(function(x){ return x.cat === "jabador"; })) { var pj = items.filter(function(x){ return x.cat === "jabador" && !trimmed(x) && !x.hidden && !x.soldOut && x.price; })[0]; if (pj) l.unshift(pj); }
      l.forEach(function(x){ if (inBag.indexOf(x.id) < 0 && !recs.some(function(r){ return r.id === x.id; })) recs.push(x); }); });
    if (!recs.length) recs = items.filter(function(p){ return inBag.indexOf(p.id) < 0 && !p.soldOut && !trimmed(p); });
    if (offer) { var oid = (offer.match(/data-id="([^"]+)"/) || [])[1]; recs = recs.filter(function(r){ return r.id !== oid; }); }
    recs = recs.slice(0, 2);
    if (recs.length) body.innerHTML += '<div class="bag-recs"><span class="bag-eyebrow">Complete the look</span><div class="bag-rec-row">' + recs.map(recCard).join("") + '</div></div>';
    foot.innerHTML = fsBar(known ? total : null) + '<div class="bag-sub"><span>Subtotal</span><strong>' + (known ? money(total) : "—") + '</strong></div>' +
      '<p class="bag-note">We confirm your sizes and send a secure payment link, usually the same day.</p>' +
      '<a class="btn bag-go" href="cart.html?checkout=1">Checkout <span aria-hidden="true">→</span></a>' +
      '<a class="bag-view" href="cart.html">View full bag</a>';
    flashKey = "";
  }
  // free US shipping: a thin bar that fills up as the bag gets closer to the free shipping amount
  function fsBar(total){
    var lim = parseFloat(String((window.MM_SETTINGS || {}).free_ship_over || "99").replace(/[^\d.]/g, "")) || 99;
    if (total == null || !(total > 0)) return "";
    var left = Math.max(0, lim - total), pct = Math.min(100, Math.round(total / lim * 100));
    return '<div class="mm-fs' + (left ? "" : " done") + '"><p>' + (left ? 'You are <b>' + money(left) + '</b> away from free US shipping' : '<b>Free US shipping</b> is unlocked') + '</p><span class="mm-fs-bar"><i style="width:' + pct + '%"></i></span></div>';
  }
  window.mmFsBar = fsBar;
  function recCard(p){
    var img = photo(p, 0);
    return '<a class="bag-rec" href="product.html?id=' + encodeURIComponent(p.id) + ((vlist(p) || []).length === 1 ? "&color=" + encodeURIComponent(vlist(p)[0].name) : "") + '">' + (img ? '<img src="' + img + '" alt="">' : '<span class="ph"></span>') +
      '<span class="bag-rec-n">' + esc(p.name) + '</span><span class="bag-rec-p">' + money(p.price) + '</span></a>';
  }
  function openBag(){
    buildBag(); renderBag();
    lastFocus = document.activeElement;
    var sw = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.setProperty("--sbw", sw + "px");
    void bag.offsetWidth;
    document.body.classList.add("bag-open");
    setTimeout(function(){ var x = bag.querySelector(".bag-x"); if (x) x.focus({preventScroll: true}); }, 60);
  }
  function closeBag(){
    if (!bag) return;
    document.body.classList.remove("bag-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll: true});
  }
  window.mmOpenBag = function(key){ flashKey = key || ""; openBag(); };
  if (!onCartPage) {
    document.addEventListener("click", function(e){
      var a = e.target.closest && e.target.closest('a.icon-btn[href$="cart.html"]');
      if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); openBag();
      var cnt = a.querySelector(".cart-count"); if (cnt) { cnt.classList.remove("pop"); void cnt.offsetWidth; cnt.classList.add("pop"); }
    });
  }


  /* ---------- Page transitions: the photo you click grows into the product page ---------- */
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest('a.card[href*="product.html"]'); if (!a || e.target.closest(".qv-btn")) return;
    document.querySelectorAll(".card .img").forEach(function(x){ x.style.viewTransitionName = ""; });
    var box = a.querySelector(".img"), im = a.querySelector(".img .pimg");
    if (box) box.style.viewTransitionName = "mm-hero";
    try { var id = (a.getAttribute("href").match(/[?&]id=([^&]+)/) || [])[1]; if (im && id) sessionStorage.setItem("mm-hero", JSON.stringify({id: decodeURIComponent(id), src: im.currentSrc || im.src})); else sessionStorage.removeItem("mm-hero"); } catch(x){}
  }, true);

  /* ---------- Quick view: see a piece, pick a size and add it without leaving the page ---------- */
  var qv = null, qvVeil = null, qvFocus = null, QSIZES = ["S", "M", "L", "XL", "XXL"];
  function closeQV(){ if (!qv) return; document.body.classList.remove("qv-open"); if (qvFocus && qvFocus.focus) qvFocus.focus({preventScroll: true}); }
  function openQV(p, colorName){
    if (!qv) {
      qvVeil = document.createElement("div"); qvVeil.className = "bag-veil qv-veil";
      qv = document.createElement("aside"); qv.className = "bag qv"; qv.setAttribute("role", "dialog"); qv.setAttribute("aria-modal", "true"); qv.setAttribute("aria-label", "Quick view"); qv.tabIndex = -1;
      document.body.appendChild(qvVeil); document.body.appendChild(qv);
      qvVeil.addEventListener("click", closeQV);
      document.addEventListener("keydown", function(e){ if (e.key === "Escape" && document.body.classList.contains("qv-open")) closeQV(); });
    }
    var vs = vlist(p), cur = vs ? (vfind(p, colorName) || vs[0]) : null, size = null, shown = [];
    var color = function(){ return cur ? cur.name : ""; };
    qv.innerHTML = '<div class="bag-head"><div><span class="bag-eyebrow">' + esc(cats[p.cat] || "") + ' · ' + esc(SEASONS[p.season] || "") + '</span><h2>' + esc(p.name) + '</h2></div>' +
      '<button type="button" class="bag-x" data-qx aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>' +
      '<div class="bag-body qv-body"><div class="qv-main" data-qmain></div><div class="qv-thumbs" data-qthumbs></div>' +
      '<div class="qv-price">' + priceHtml(p) + '</div>' +
      (vs ? '<div class="qv-opt"><span class="opt-label">Color: <b data-qcn></b></span><div class="sw-pick">' + vs.map(function(v, i){ return '<button type="button" class="swp" data-qc="' + i + '" title="' + esc(v.name) + '" style="' + swStyle(v) + '"><span class="sr">' + esc(v.name) + '</span></button>'; }).join("") + '</div></div>' : '') +
      '<div class="qv-opt"><span class="opt-label">Size</span><div class="sizes" role="group" aria-label="Size">' + (p.sizes || QSIZES).map(function(z){ var gone = false; return '<button type="button" aria-pressed="false" data-qs="' + z + '"' + (gone ? ' disabled title="Sold out"' : '') + '>' + z + '</button>'; }).join("") + '</div><p class="qv-msg" role="alert" data-qmsg></p></div></div>' +
      '<div class="bag-foot"><button type="button" class="btn bag-go" data-qadd>Add to bag</button><a class="bag-view" data-qfull href="#">View full details</a></div>';
    function paint(){
      shown = vph(p, cur);
      var m = qv.querySelector("[data-qmain]"), t = qv.querySelector("[data-qthumbs]");
      m.innerHTML = shown.length ? '<img src="' + MM_IMG(shown[0]) + '" alt="' + esc(p.name) + '">' : '<div class="ph">Photo · ' + esc(p.name) + (cur ? ' · ' + esc(cur.name) : '') + '</div>';
      t.innerHTML = shown.length > 1 ? shown.slice(0, 5).map(function(id, i){ return '<button type="button" class="thumb' + (i === 0 ? " on" : "") + '" data-qt="' + i + '" aria-label="Photo ' + (i + 1) + '"><img src="' + MM_IMG(id) + '" alt=""></button>'; }).join("") : "";
      if (vs) { qv.querySelector("[data-qcn]").textContent = cur.name; qv.querySelectorAll("[data-qc]").forEach(function(b){ b.classList.toggle("on", vs[+b.getAttribute("data-qc")] === cur); }); }
      var left = (cur && cur.sizesLeft) || p.sizesLeft, out = p.soldOut || (cur && cur.soldOut), qa = qv.querySelector("[data-qadd]");
      qv.querySelectorAll("[data-qs]").forEach(function(b){ var n = left ? (/^one size$/i.test(b.getAttribute("data-qs")) ? leftOf({sizesLeft: left}) : (left[b.getAttribute("data-qs")] || 0)) : null, g = out || (n != null && n <= 0); b.disabled = g; b.title = g ? "Sold out" : ""; if (g && size === b.getAttribute("data-qs")) { size = null; b.setAttribute("aria-pressed", "false"); } });
      qa.disabled = !!out; qa.textContent = out ? (cur && cur.soldOut && !p.soldOut ? "Out of stock in " + cur.name : "Out of stock") : p.preorder ? "Pre-order now" : "Add to bag";
      var qn = qv.querySelector(".mm-stock-note"); if (!qn) { qn = document.createElement("p"); qn.className = "mm-stock-note"; qa.parentNode.insertBefore(qn, qa); }
      var qt = out ? "" : stockTag(cur, p); qn.textContent = qt ? qt + (cur && leftOf(cur) != null ? " in " + cur.name : "") : ""; qn.hidden = !qt;
      qv.querySelector("[data-qfull]").href = "product.html?id=" + encodeURIComponent(p.id) + (cur ? "&color=" + encodeURIComponent(cur.name) : "");
    }
    qv.onclick = function(e){
      var b = e.target.closest("button, a"); if (!b) return;
      if (b.hasAttribute("data-qx")) return closeQV();
      if (b.hasAttribute("data-qc")) { cur = vs[+b.getAttribute("data-qc")]; return paint(); }
      if (b.hasAttribute("data-qt")) { var im = qv.querySelector("[data-qmain] img"); if (im) im.src = MM_IMG(shown[+b.getAttribute("data-qt")]); qv.querySelectorAll(".thumb").forEach(function(x){ x.classList.toggle("on", x === b); }); return; }
      if (b.hasAttribute("data-qs")) { size = b.getAttribute("data-qs"); qv.querySelectorAll("[data-qs]").forEach(function(x){ x.setAttribute("aria-pressed", x === b); }); qv.querySelector("[data-qmsg]").textContent = ""; return; }
      if (b.hasAttribute("data-qadd")) {
        if (!size) { qv.querySelector("[data-qmsg]").textContent = "Please choose a size."; return; }
        var c = readCart(), hit = null, col = color();
        c.forEach(function(it){ if (it.id === p.id && it.size === size && it.color === col) hit = it; });
        if (hit) hit.qty++; else c.push({id: p.id, size: size, color: col, qty: 1});
        writeCart(c); document.body.classList.remove("qv-open");
        setTimeout(function(){ window.mmOpenBag(p.id + "|" + size + "|" + col); }, 260);
      }
    };
    paint();
    qvFocus = document.activeElement;
    document.body.style.setProperty("--sbw", (window.innerWidth - document.documentElement.clientWidth) + "px");
    void qv.offsetWidth; document.body.classList.add("qv-open");
    setTimeout(function(){ var x = qv.querySelector(".bag-x"); if (x) x.focus({preventScroll: true}); }, 60);
  }
  function qvFrom(btn, e){
    e.preventDefault(); e.stopPropagation();
    var p = find(btn.getAttribute("data-qv")); if (!p) return;
    var a = btn.closest("a"), m = a && (a.getAttribute("href") || "").match(/[?&]color=([^&]+)/);
    openQV(p, m ? decodeURIComponent(m[1]) : "");
  }
  document.addEventListener("click", function(e){ var b = e.target.closest && e.target.closest(".qv-btn"); if (b) qvFrom(b, e); }, true);
  document.addEventListener("keydown", function(e){ if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("qv-btn")) qvFrom(e.target, e); });

  // Made-to-order and waitlist forms (demo: show a thank-you; connect to your backend)
  document.querySelectorAll("form[data-demo]").forEach(function(f){
    f.addEventListener("submit", function(e){
      e.preventDefault();
      var done = document.getElementById(f.getAttribute("data-demo"));
      if (done) { f.style.display = "none"; done.style.display = "block"; done.scrollIntoView({block:"center"}); }
    });
  });

  // Newsletter discount. The card opens by itself once (first visit to the store home),
  // and can always be reopened from the "Get 10% off" tab and the signup band above the footer.
  // Change the discount and code here.
  var OFFER = { percent: (window.MM_SETTINGS || {}).offer_percent || "10%", code: (window.MM_SETTINGS || {}).offer_code || "WELCOME10" };
  var WELCOME = {
    men: { title: "Welcome to the Men's store", text: "Join the list for your first-order discount, plus early access to new djellabas and Eid collections." },
    women: { title: "Welcome to the Women's store", text: "Join the list for your first-order discount, plus first look at new kaftans and Eid collections." }
  };
  var seenKey = "mamounia-welcome-" + store, joinedKey = "mamounia-joined-" + store;
  function getFlag(k){ try { return localStorage.getItem(k) === "1"; } catch(e){ return !!(window.__flags || {})[k]; } }
  function setFlag(k){ window.__flags = window.__flags || {}; window.__flags[k] = true; try { localStorage.setItem(k, "1"); } catch(e){} }
  var lastFocus = null;

  function showCode(container){
    container.querySelectorAll("[data-nl-form]").forEach(function(f){ f.hidden = true; });
    container.querySelectorAll("[data-nl-done]").forEach(function(d){ d.hidden = false; });
  }
  function onJoin(){
    setFlag(joinedKey); setFlag(seenKey);
    // Connect to your email list here (Mailchimp, Klaviyo or your backend).
    var tab = document.querySelector(".nl-tab"); if (tab) tab.hidden = true;
    showCode(document);
  }

  function openNl(){
    if (document.querySelector(".nl-veil")) return;
    lastFocus = document.activeElement;
    var art = document.querySelector(".nl-band svg.pattern");
    var w = WELCOME[store], joined = getFlag(joinedKey);
    var veil = document.createElement("div");
    veil.className = "nl-veil";
    veil.innerHTML =
      '<div class="nl-card" role="dialog" aria-modal="true" aria-labelledby="nl-title">' +
        '<button class="nl-x" type="button" aria-label="Close">×</button>' +
        '<div class="nl-art">' + (art ? art.outerHTML.replace("nl-src", "").replace(/id="([\w-]+)"/, 'id="nlP"').replace(/url\(#[\w-]+\)/, "url(#nlP)") : "") +
          '<div class="nl-door"><img class="nl-ros" src="' + store + '-rosette.png" alt=""><b>' + OFFER.percent + '</b><span>off your<br>first order</span></div></div>' +
        '<div class="nl-body"><img class="nl-brand" src="' + store + '-logo.png" alt="Mamounia"><span class="eyebrow">Mamounia newsletter</span><h2 id="nl-title">' + w.title + '</h2><p class="muted">' + w.text + '</p>' +
          '<form data-nl-form' + (joined ? ' hidden' : '') + '><label for="nl-email" class="sr">Email address</label><input id="nl-email" class="field" type="email" required placeholder="Your email address"><button class="btn" type="submit">Get my ' + OFFER.percent + ' off</button>' +
            '<button class="nl-skip" type="button" data-nl-close>No thanks, take me to the store</button></form>' +
          '<div class="nl-code" data-nl-done' + (joined ? '' : ' hidden') + '><p>You are on the list. Use this code at checkout:</p><div class="code">' + OFFER.code + '</div><button class="btn" type="button" data-nl-close>Start shopping</button></div>' +
          '<p class="nl-fine">One email a week at most. Unsubscribe anytime.</p></div>' +
      '</div>';
    function closeNl(){ setFlag(seenKey); veil.classList.remove("show"); setTimeout(function(){ veil.remove(); }, 400); document.removeEventListener("keydown", onKey); if (lastFocus && lastFocus.focus) lastFocus.focus({preventScroll:true}); }
    function onKey(e){ if (e.key === "Escape") closeNl(); }
    veil.addEventListener("click", function(e){ if (e.target === veil || e.target.closest(".nl-x") || e.target.closest("[data-nl-close]")) closeNl(); });
    veil.querySelector("[data-nl-form]").addEventListener("submit", function(e){ e.preventDefault(); onJoin(); });
    document.body.appendChild(veil);
    requestAnimationFrame(function(){ veil.classList.add("show"); });
    document.addEventListener("keydown", onKey);
    var f = veil.querySelector("#nl-email"); if (f && !joined) f.focus({preventScroll:true});
  }

  // Phone: the shop's filters fold behind one "Filters" button
  (function(){
    var form = document.querySelector("[data-filters]"); if (!form) return;
    var btn = document.createElement("button"); btn.type = "button"; btn.className = "mm-ftoggle"; btn.setAttribute("aria-expanded", "false");
    function label(){ var n = form.querySelectorAll("input:checked:not([data-all])").length; btn.innerHTML = '<span>' + (form.classList.contains("open") ? "Hide filters" : "Filters") + '</span><em>' + (n ? n + " on" : "Garment, season, fabric, color") + '</em>'; }
    btn.addEventListener("click", function(){ form.classList.toggle("open"); btn.setAttribute("aria-expanded", form.classList.contains("open")); label(); });
    form.addEventListener("change", label);
    form.parentNode.insertBefore(btn, form); label();
  })();

  // Floating "Get 10% off" tab on every page until the visitor joins
  var tab = document.createElement("button");
  tab.type = "button"; tab.className = "nl-tab";
  tab.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="8" width="18" height="13" rx="1"/><path d="M3 12h18M12 8v13M12 8c-1.5-3-5-4-5-1.5S10 8 12 8zM12 8c1.5-3 5-4 5-1.5S14 8 12 8z"/></svg><span>Get ' + OFFER.percent + ' off</span>';
  tab.hidden = getFlag(joinedKey);
  tab.addEventListener("click", openNl);
  document.body.appendChild(tab);
  // at the very bottom the tab steps aside, so it never covers the copyright line
  (function(){ var ft = document.querySelector(".site-footer .copy"); if (ft && window.IntersectionObserver) new IntersectionObserver(function(e){ tab.classList.toggle("away", e[e.length - 1].isIntersecting); }).observe(ft); })();

  // Signup band above the footer
  document.querySelectorAll("[data-nl-inline]").forEach(function(f){
    if (getFlag(joinedKey)) showCode(f.parentNode);
    f.addEventListener("submit", function(e){ e.preventDefault(); onJoin(); });
  });
  document.querySelectorAll("[data-offer]").forEach(function(el){ el.textContent = OFFER.percent; });
  document.querySelectorAll("[data-offer-code]").forEach(function(el){ el.textContent = OFFER.code; });

  // Open by itself once, on the store home
  var sessionKey = "mamounia-nl-session-" + store, shownThisVisit = false;
  try { shownThisVisit = sessionStorage.getItem(sessionKey) === "1"; } catch(e){ shownThisVisit = !document.body.hasAttribute("data-home"); }
  // Only on the store home, never for search/Pinterest robots or shoppers coming from a product link,
  // and only after a few seconds, so nobody ever has to sign up to see the products.
  var isBot = /bot|crawl|spider|slurp|pinterest|google|bing|facebookexternalhit|meta-externalagent|headless|lighthouse/i.test(navigator.userAgent || "") || navigator.webdriver;
  var fromAd = /pinterest|pin\.it|google|facebook|instagram|tiktok/i.test(document.referrer || "") || /[?&](utm_|gclid|fbclid|epik)/.test(location.search);
  if (!shownThisVisit && !getFlag(joinedKey) && document.body.hasAttribute("data-home") && !isBot && !fromAd) {
    try { sessionStorage.setItem(sessionKey, "1"); } catch(e){}
    setTimeout(function(){ if (!document.querySelector(".nl-veil")) openNl(); }, 5000);
  }

  updateCount();
})();
