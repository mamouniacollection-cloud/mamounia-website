/* Mamounia features: Islamic-calendar seasons, DFW weather and comfort, prayer notes, size finder,
   family sets, reserve & try at events, Eid gifts, masjid give-back, piece tags, and sending
   website requests to the Mamounia Admin.
   EDIT THE SETTINGS IN MM BELOW. */
var MM = {
  // The admin address is set once, in assets/site.js (MM_API).
  API: window.MM_API || "",
  CITY: {name: "Allen", lat: 33.1032, lon: -96.6706},
  FAMILY_DEAL: "[X]%",        // discount on family sets of 3 or more pieces
  INSTAGRAM: "https://www.instagram.com/mamouniacollection/",
  // Shown on the "Find us" page when the admin isn't connected. With the admin connected,
  // events ticked "Show on website" in the Events tab appear instead.
  EVENTS: [],
  // The store follows the Islamic calendar. These dates are only a backup: the site works out
  // Ramadan, Eid al-Fitr and Eid al-Adha by itself every year (see "the Islamic-calendar season" below).
  SEASONS: [
    {from: "2026-11-01", to: "2027-01-08", key: "winter", text: "Ramadan begins in about {days:2027-02-08} days. Shop early for Ramadan and Eid.", cta: ["Shop now", "shop.html"]},
    {from: "2027-01-09", to: "2027-02-07", key: "preramadan", text: "Ramadan begins in {days:2027-02-08} days. Taraweeh pieces are in.", cta: ["Shop for Ramadan", "shop.html"]},
    {from: "2027-02-08", to: "2027-03-03", key: "ramadan", text: "Ramadan Mubarak. Order by March 3 to have it before Eid: {left:2027-03-03T23:59:00-06:00}", cta: ["Shop Eid outfits", "shop.html"]},
    {from: "2027-03-04", to: "2027-03-07", key: "pickup", text: "Too late for shipping? Reserve online and pick up in Allen before Eid.", cta: ["Reserve and pick up", "events.html"]},
    {from: "2027-03-08", to: "2027-03-08", key: "chandraat", text: "Chand Raat tonight: last-minute Eid outfits, pick up in Allen.", cta: ["Reserve now", "events.html"]},
    {from: "2027-03-09", to: "2027-03-11", key: "eid", text: "Eid Mubarak from Mamounia. Share your Eid photos with #MamouniaEid", cta: ["Shop the collection", "shop.html"]},
    {from: "2027-03-12", to: "2027-05-06", key: "spring", text: (document.body.getAttribute("data-store") === "men" ? "Wedding season is here." : "Wedding and henna season is here."), cta: ["Shop now", "shop.html"]},
    {from: "2027-05-07", to: "2027-05-11", key: "dhulhijjah", text: "The best ten days. Order by May 11 for Eid al-Adha: {left:2027-05-11T23:59:00-05:00}", cta: ["Shop for Eid", "shop.html"]},
    {from: "2027-05-12", to: "2027-05-15", key: "pickup", text: "Eid al-Adha is close. Reserve online and pick up in Allen.", cta: ["Reserve and pick up", "events.html"]},
    {from: "2027-05-16", to: "2027-05-18", key: "eid", text: "Eid al-Adha Mubarak from Mamounia.", cta: ["Send a gift", "gift.html"]},
    {from: "2027-05-19", to: "2027-09-30", key: "summer", text: (document.body.getAttribute("data-store") === "men" ? "Summer is here: light Sousdi and Sha'ra djellabas are in." : "Summer is here: light crepe kaftans are in."), cta: ["Shop summer", "shop.html?season=summer"]},
    {from: "2027-10-01", to: "2027-12-31", key: "winter", text: "Cold days are here: warm djellabas and wool are in.", cta: ["Shop winter", "shop.html?season=winter"]}
  ],
  // Notes for the person who prays in it. Edit per category.
  PRAY: {
    men: {djellaba: ["Hood for Fajr", "Room for sujood"], gandoura: ["Full length", "Room for sujood"], "three-piece-jabador": ["Robe, top and trousers", "Room for sujood"],
          jabador: ["Tunic and serwal", "Room for sujood"], jacket: ["Layers over a thobe"]},
    women: {djellaba: ["Hooded, full length", "Modest in sujood"], kaftan: ["Full length", "For Eid and weddings"], kimono: ["Top and pants", "Easy to pray in"], abaya: ["Full length, loose", "Fits any hijab"], jabador: ["Tunic and pants"]}
  },
  // When each fabric is comfortable in DFW (months 1-12) and its comfortable temperature range (°F).
  COMFORT: {
    gabardine: {m: [3,4,5,6,7,8,9,10], lo: 65, hi: 95}, striped: {m: [3,4,5,9,10,11], lo: 58, hi: 88},
    sousdi: {m: [10,11,12,1,2,3,4], lo: 45, hi: 75}, jim: {m: [4,5,6,7,8,9,10], lo: 65, hi: 95},
    linen: {m: [5,6,7,8,9], lo: 75, hi: 100}, melifa: {m: [11,12,1,2,3], lo: 35, hi: 68},
    bouclette: {m: [12,1,2], lo: 25, hi: 55}, suede: {m: [11,12,1,2], lo: 35, hi: 65},
    crepe: {m: [3,4,5,6,7,8,9,10,11], lo: 55, hi: 95}, mobra: {m: [11,12,1,2,3], lo: 40, hi: 70}
  },
  // the fabrics of today come from the admin's Fabrics page: their season decides the months and the temperatures
  comfortOf: function(season){ var s = String(season || "");
    if (/spring|summer/i.test(s)) return {m: [4,5,6,7,8,9], lo: 70, hi: 115};
    if (/fall|autumn/i.test(s)) return {m: [10,11,12,1,2,3], lo: 25, hi: 65};
    if (/winter/i.test(s)) return {m: [11,12,1,2], lo: 5, hi: 58};
    return {m: [1,2,3,4,5,6,7,8,9,10,11,12], lo: 50, hi: 95}; },
  // Starting size guide by height (inches). It gets better as customers send "how it fit" reports.
  FIT: {men: [["S", 0, 65], ["M", 65, 69], ["L", 69, 72], ["XL", 72, 75], ["XXL", 75, 99]],
        women: [["S", 0, 61], ["M", 61, 64], ["L", 64, 67], ["XL", 67, 70], ["XXL", 70, 99]]},
  HEAVY: {men: 210, women: 180}   // above this weight (lb), suggest one size up
};

// Settings from the admin's Website design tab win over the defaults above
(function(s){ if (!s) return;
  if (s.family_deal) MM.FAMILY_DEAL = s.family_deal;
  if (s.instagram) MM.INSTAGRAM = s.instagram; if (s.city) MM.CITY.name = s.city;
})(window.MM_SETTINGS);

(function(){
  var store = document.body.getAttribute("data-store"); if (!store) return;
  var $ = function(s, r){ return (r || document).querySelector(s); };
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); };
  var items = PRODUCTS[store].filter(function(p){ return !p.hidden; }), cats = CATS[store];
  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var params = new URLSearchParams(location.search);
  function today(){ var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function findAny(id){ var all = PRODUCTS.men.concat(PRODUCTS.women); for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }
  function storeOf(id){ return /^m/.test(id) ? "men" : "women"; }
  function firstPhoto(p){ var v = p.variants && p.variants[0]; return (v && v.photos && v.photos[0]) || (p.photos && p.photos[0]) || null; }

  /* ---------- sending to the admin ---------- */
  function send(type, data){
    var body = JSON.stringify({type: type, store: store, page: location.pathname.split("/").pop(), data: data});
    if (!MM.API) { try { console.warn("Mamounia: set MM.API in assets/extra.js so website requests reach the admin.", body); } catch(e){} return Promise.resolve({ok: true, offline: true}); }
    return fetch(MM.API.replace(/\/$/, "") + "/api/public/request", {method: "POST", headers: {"Content-Type": "application/json"}, body: body})
      .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ return {ok: r.ok, error: j.error}; }); })
      .catch(function(){ return {ok: false, error: "We couldn't send that. Check your connection and try again."}; });
  }
  window.mmSend = send;
  function formData(f){ var o = {}; new FormData(f).forEach(function(v, k){ if (typeof v === "string" && v.trim()) o[k] = o[k] ? o[k] + ", " + v : v.trim(); }); return o; }
  // Newsletter sign-ups and the made-to-order form go to the admin too
  document.addEventListener("submit", function(e){
    var f = e.target;
    if (f.hasAttribute("data-nl-form")) { var em = f.querySelector("input[type=email]"); if (em && em.value) send("newsletter", {email: em.value}); }
    if (f.getAttribute("data-demo") === "mto-done") send("custom", formData(f));
  }, true);

  /* ---------- back in stock: email me when it's back ---------- */
  window.mmBackInStock = function(pp, ab, p, v, mode){
    var box = pp.querySelector(".mm-bis");
    if (!mode) { if (box) box.remove(); return; }
    if (!box) { box = document.createElement("div"); box.className = "mm-bis"; ab.parentNode.insertBefore(box, ab.nextSibling); }
    var gone = [].filter.call(pp.querySelectorAll(".sizes button"), function(b){ return b.disabled; }).map(function(b){ return b.textContent.trim(); });
    var key = "mm-bis-" + p.id + "-" + (v ? v.name : ""), sent = null; try { sent = localStorage.getItem(key); } catch(e){}
    if (sent) { box.innerHTML = '<p class="mm-bis-ok">✓ We will email ' + esc(sent) + ' when it is back.</p>'; return; }
    var form = '<form class="mm-bis-f">' + (mode === "sizes" && gone.length > 1 ? '<select class="field" name="size" aria-label="Size">' + gone.map(function(z){ return '<option>' + esc(z) + '</option>'; }).join("") + '</select>' : mode === "sizes" ? '<input type="hidden" name="size" value="' + esc(gone[0] || "") + '">' : "") +
      '<input class="field" type="email" name="email" required placeholder="Your email" autocomplete="email"><button class="btn" type="submit">Notify me</button></form><p class="mm-err" role="alert"></p>';
    box.innerHTML = mode === "out"
      ? '<p class="mm-bis-h"><b>Out of stock' + (v && !p.soldOut ? " in " + esc(v.name) : "") + '.</b> Leave your email and we will tell you the moment it is back.</p>' + form
      : '<button type="button" class="mm-bis-open">Your size is out of stock? Get an email when it is back</button><div hidden>' + form + '</div>';
    var op = box.querySelector(".mm-bis-open"); if (op) op.addEventListener("click", function(){ op.hidden = true; op.nextSibling.hidden = false; op.nextSibling.querySelector("input[type=email]").focus(); });
    box.querySelector("form").addEventListener("submit", function(e){
      e.preventDefault(); var f = e.target, em = f.email.value.trim(), b = f.querySelector("button"); b.disabled = true;
      var sz = f.size ? f.size.value : "";
      send("restock", {email: em, piece: p.name + (v ? " · " + v.name : "") + (sz ? " · size " + sz : ""), product_id: p.id, color: v ? v.name : "", size: sz}).then(function(r){
        if (!r.ok) { b.disabled = false; box.querySelector(".mm-err").textContent = r.error || "Couldn't save. Try again."; return; }
        try { localStorage.setItem(key, em); } catch(x){}
        box.innerHTML = '<p class="mm-bis-ok">✓ Done. We will email ' + esc(em) + ' when it is back.</p>';
      });
    });
  };
  if (window.__mmStockUI) window.__mmStockUI();

  /* ---------- referrals and store credit ---------- */
  (function(){
    var q = new URLSearchParams(location.search), RS = window.MM_SETTINGS || {};
    var pct = RS.ref_friend_percent === "" || RS.ref_friend_percent == null ? 10 : +RS.ref_friend_percent, give = RS.ref_credit === "" || RS.ref_credit == null ? 10 : +RS.ref_credit;
    // a friend's link (?ref=CODE) is remembered for 30 days; a private credit link (?credit=KEY) stays on this device
    if (q.get("ref")) {
      try { localStorage.setItem("mm-ref", JSON.stringify({code: q.get("ref").toUpperCase().replace(/[^A-Z0-9-]/g, ""), t: Date.now()})); } catch(x){}
      if (pct > 0) setTimeout(function(){ note("A friend sent you " + pct + "% off. It's already waiting in your bag."); }, 1600);
    }
    try { var rr = JSON.parse(localStorage.getItem("mm-ref") || "null"); if (rr && Date.now() - rr.t > 30 * 864e5) localStorage.removeItem("mm-ref"); } catch(x){}
    if (q.get("credit")) { try { localStorage.setItem("mm-credit", q.get("credit").replace(/[^a-f0-9]/g, "")); } catch(x){} setTimeout(function(){ note("Your store credit is on this device. It shows in your bag at checkout."); }, 800); }
    function note(t){ var n = document.createElement("div"); n.className = "mm-note"; n.setAttribute("role", "status"); n.textContent = t; document.body.appendChild(n); requestAnimationFrame(function(){ n.classList.add("show"); }); setTimeout(function(){ n.classList.remove("show"); setTimeout(function(){ n.remove(); }, 500); }, 6000); }
    if (RS.ref_off || !(give > 0)) { window.mmRefer = null; document.querySelectorAll(".mm-refer-link").forEach(function(b){ b.hidden = true; }); return; }
    var dir = location.href.split("?")[0].replace(/[^/]*$/, "");
    function link(code){ return dir + store + "-index.html?ref=" + code; }
    function post(path, body){ return fetch(MM.API.replace(/\/$/, "") + path, {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)}).then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ return {ok: r.ok, j: j}; }); }); }
    function shareBox(code, credit){
      var l = link(code);
      return '<p class="muted">Send this link to friends. They get <b>' + pct + '% off</b> their order, and you get <b>$' + give + ' store credit</b> when they buy.</p>' +
        '<div class="mm-ref-link"><input class="field" readonly value="' + esc(l) + '" aria-label="Your link"><button class="btn" type="button" data-copy>Copy</button></div>' +
        '<p class="small muted">Or tell them your code: <b>' + esc(code) + '</b></p>' +
        (credit != null ? '<p class="mm-ref-bal">Your store credit: <b>$' + (+credit).toFixed(2) + '</b>' + (credit > 0 ? ' · it comes off at checkout' : '') + '</p>' : '') +
        (navigator.share ? '<button class="btn ghost" type="button" data-share>Share…</button>' : '');
    }
    window.mmRefer = function(){
      if (document.querySelector(".mm-ref-veil") || !MM.API) return;
      var v = document.createElement("div"); v.className = "nl-veil mm-ref-veil";
      v.innerHTML = '<div class="nl-card mm-ref-card" role="dialog" aria-modal="true" aria-labelledby="ref-t"><button class="nl-x" type="button" aria-label="Close">×</button><div class="nl-body">' +
        '<img class="nl-brand" src="' + store + '-logo.png" alt="Mamounia"><span class="eyebrow">Refer a friend</span><h2 id="ref-t">Give ' + pct + '%, get $' + give + '</h2><div data-ref-body><p class="muted">Loading…</p></div></div></div>';
      var body = v.querySelector("[data-ref-body]");
      function close(){ v.classList.remove("show"); setTimeout(function(){ v.remove(); }, 400); }
      v.addEventListener("click", function(e){
        if (e.target === v || e.target.closest(".nl-x")) return close();
        if (e.target.closest("[data-copy]")) { var i = v.querySelector(".mm-ref-link input"); i.select(); try { navigator.clipboard.writeText(i.value); } catch(x){ document.execCommand("copy"); } e.target.textContent = "Copied"; }
        if (e.target.closest("[data-share]")) navigator.share({title: "Mamounia", text: "Here's " + pct + "% off Moroccan clothing at Mamounia:", url: v.querySelector(".mm-ref-link input").value}).catch(function(){});
      });
      document.addEventListener("keydown", function k(e){ if (e.key === "Escape") { close(); document.removeEventListener("keydown", k); } });
      document.body.appendChild(v); requestAnimationFrame(function(){ v.classList.add("show"); });
      function form(){
        body.innerHTML = '<p class="muted">Your friends get <b>' + pct + '% off</b> their order. You get <b>$' + give + ' store credit</b> for every new customer who buys with your link.</p>' +
          '<form class="mm-ref-form"><input class="field" name="name" required placeholder="Your name" autocomplete="name"><input class="field" name="email" type="email" required placeholder="Your email" autocomplete="email"><button class="btn" type="submit">Get my link</button><p class="mm-err" role="alert"></p></form>';
        body.querySelector("form").addEventListener("submit", function(e){
          e.preventDefault(); var f = e.target, b = f.querySelector("button"); b.disabled = true; b.textContent = "One moment…";
          post("/api/public/ref-join", {name: f.name.value, email: f.email.value, store: store, base: dir.replace(/\/$/, "")}).then(function(r){
            if (!r.ok) { b.disabled = false; b.textContent = "Get my link"; f.querySelector(".mm-err").textContent = r.j.error || "Something went wrong. Try again."; return; }
            if (r.j.key) { try { localStorage.setItem("mm-credit", r.j.key); } catch(x){}
              body.innerHTML = shareBox(r.j.code, 0) + '<p class="small mm-ref-keep"><b>Keep this private link</b> to spend your credit from any phone or computer:<br><a href="' + esc(dir + store + "-cart.html?credit=" + r.j.key) + '">' + esc(dir + store + "-cart.html?credit=" + r.j.key) + '</a><br>On this device your credit shows in the bag by itself. We also emailed you both links.</p>'; }
            else body.innerHTML = shareBox(r.j.code, null) + '<p class="small muted">You already joined with this email. Your credit shows in the bag on the device you joined from. On a new device? Message us and we will send your credit link.</p>';
          }).catch(function(){ b.disabled = false; b.textContent = "Get my link"; });
        });
      }
      var key = null; try { key = localStorage.getItem("mm-credit"); } catch(x){}
      if (!key) return form();
      post("/api/public/wallet", {key: key}).then(function(r){ if (r.ok) body.innerHTML = '<p>Welcome back, ' + esc(r.j.name || "") + '.</p>' + shareBox(r.j.code, r.j.credit); else form(); }).catch(form);
    };
    // "Refer a friend" in the footer of every page
    var fc = document.querySelector(".site-footer .foot > div");
    if (fc) { var a = document.createElement("a"); a.href = "#refer"; a.textContent = "Refer a friend, get $" + give; a.addEventListener("click", function(e){ e.preventDefault(); window.mmRefer(); }); fc.appendChild(a); }
    if (location.hash === "#refer" || q.get("refer")) setTimeout(window.mmRefer, 500);
  })();

  /* ---------- 1. the Islamic-calendar season ---------- */
  var t = today(), season = null;
  // Work out this year's Ramadan, Eid al-Fitr and Eid al-Adha from the Islamic (Umm al-Qura) calendar,
  // so the banner never needs new dates. Expected dates; the moon sighting can move them by a day.
  (function(){
    try {
      var fmt = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura", {day: "numeric", month: "numeric", year: "numeric"});
      var hij = function(d){ var o = {}; fmt.formatToParts(d).forEach(function(x){ o[x.type] = x.value; }); return [+o.month, +o.day]; };
      if (hij(new Date(2027, 1, 8))[0] !== 9) return;     // this browser can't do the Islamic calendar: keep the backup dates
      var ymd = function(d){ return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); };
      var add = function(d, n){ var x = new Date(d); x.setDate(x.getDate() + n); return x; };
      var now = new Date(); now.setHours(12, 0, 0, 0);
      var find = function(from, m, day){ for (var i = 0; i < 420; i++) { var d = add(from, i), h = hij(d); if (h[0] === m && h[1] === day) return d; } return null; };
      var A = find(add(now, -3), 12, 10);                     // the next Eid al-Adha (or the one happening now)
      if (!A) return;
      var R = find(add(A, -110), 9, 1), E = find(add(A, -80), 10, 1);   // that year's 1 Ramadan and Eid al-Fitr
      if (!R || !E) return;
      var nextR = find(add(A, 200), 9, 1);
      var month = function(d){ return d.toLocaleDateString("en-US", {month: "long", day: "numeric"}); };
      var list = [], put = function(from, to, key, text, cta){ if (to >= from) list.push({from: ymd(from), to: ymd(to), key: key, text: text, cta: cta}); };
      var fillers = function(from, to, ram){   // the quiet months: winter or summer, by the weather
        for (var d = new Date(from); d <= to; ) {
          var m = d.getMonth() + 1, summer = m >= 5 && m <= 9, end = new Date(d.getFullYear(), summer ? 9 : (m >= 10 ? 16 : 4), 0);
          if (end > to) end = to;
          var soon = ram && (ram - d) / 864e5 < 120;
          if (summer) put(d, end, "summer", (document.body.getAttribute("data-store") === "men" ? "Summer is here: light Sousdi and Sha'ra djellabas are in." : "Summer is here: light crepe kaftans are in."), ["Shop summer", "shop.html?season=summer"]);
          else put(d, end, "winter", soon ? "Ramadan begins in about {days:" + ymd(ram) + "} days. Shop early for Ramadan and Eid." : "Cold days are here: warm djellabas and wool are in.", soon ? ["Shop now", "shop.html"] : ["Shop winter", "shop.html?season=winter"]);
          d = add(end, 1);
        }
      };
      fillers(add(now, -1), add(R, -31), R);
      put(add(R, -30), add(R, -1), "preramadan", "Ramadan begins in {days:" + ymd(R) + "} days. Taraweeh pieces are in.", ["Shop for Ramadan", "shop.html"]);
      put(R, add(E, -7), "ramadan", "Ramadan Mubarak. Order by {date:" + ymd(add(E, -7)) + "} to have it before Eid: {left:" + ymd(add(E, -7)) + "T23:59:00}", ["Shop Eid outfits", "shop.html"]);
      put(add(E, -6), add(E, -2), "pickup", "Too late for shipping? Reserve online and pick up in Allen before Eid.", ["Reserve and pick up", "events.html"]);
      put(add(E, -1), add(E, -1), "chandraat", "Chand Raat tonight: last-minute Eid outfits, pick up in Allen.", ["Reserve now", "events.html"]);
      put(E, add(E, 2), "eid", "Eid Mubarak from Mamounia. Share your Eid photos with #MamouniaEid", ["Shop the collection", "shop.html"]);
      put(add(E, 3), add(A, -10), "spring", (document.body.getAttribute("data-store") === "men" ? "Wedding season is here." : "Wedding and henna season is here."), ["Shop now", "shop.html"]);
      put(add(A, -9), add(A, -5), "dhulhijjah", "The best ten days. Order by {date:" + ymd(add(A, -5)) + "} for Eid al-Adha: {left:" + ymd(add(A, -5)) + "T23:59:00}", ["Shop for Eid", "shop.html"]);
      put(add(A, -4), add(A, -1), "pickup", "Eid al-Adha is close. Reserve online and pick up in Allen.", ["Reserve and pick up", "events.html"]);
      put(A, add(A, 2), "eid", "Eid al-Adha Mubarak from Mamounia.", ["Send a gift", "gift.html"]);
      fillers(add(A, 3), add(A, 380), nextR);
      if (list.length) MM.SEASONS = list;
      MM.DATES = {ramadan: ymd(R), eid: ymd(E), adha: ymd(A)};
    } catch(e){}
  })();
  MM.SEASONS.forEach(function(s){ if (t >= s.from && t <= s.to) season = s; });
  window.MM_SEASON = season; window.MM_DATES = MM.DATES || null;
  var MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  // Numbers and dates go in their own <b> so the words around them can be translated
  function fill(text){
    return text.replace(/\{days:([\d-]+)\}/g, function(_, d){ return '<b class="mm-n">' + Math.max(0, Math.ceil((new Date(d + "T00:00:00") - new Date()) / 864e5)) + '</b>'; })
               .replace(/\{date:([\d-]+)\}/g, function(_, d){ var x = new Date(d + "T12:00:00"); return '<b class="mm-n">' + MONTH_NAMES[x.getMonth()] + " " + x.getDate() + '</b>'; })
               .replace(/\{left:([^}]+)\}/g, function(_, d){ return '<b class="mm-left" data-until="' + d + '"></b>'; });
  }
  function tick(){
    document.querySelectorAll(".mm-left").forEach(function(el){
      var ms = new Date(el.getAttribute("data-until")) - new Date();
      if (ms <= 0) { el.textContent = "closed"; return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      el.textContent = (d ? d + "d " : "") + h + "h " + ("0" + m).slice(-2) + "m left";
    });
  }
  if (season) {
    document.body.classList.add("season-" + season.key);
    var ann = $(".announce .ann-row > span");
    if (ann && !/-(shop|product|piece)\.html/.test(location.pathname)) ann.innerHTML = '<span class="mm-season">' + fill(season.text) + '</span> <a class="mm-season-cta" href="' + season.cta[1] + '">' + esc(season.cta[0]) + '<span aria-hidden="true"> →</span></a>';
    tick(); setInterval(tick, 30000);
  }
  // product pages: the top bar shows the shipping offer
  var annS = $(".announce .ann-row > span");
  if (annS && /-(shop|product|piece)\.html/.test(location.pathname)) annS.innerHTML = '<span class="mm-ship-ann">Free US shipping over $' + (String((window.MM_SETTINGS || {}).free_ship_over || "99").replace(/[^\d.]/g, "") || "99") + ', or on qualifying orders.</span>';
  // A "this season" edit on the home page
  var slot = $("[data-season-slot]");
  if (slot && season) {
    var want = {ramadan: ["abaya","jabador","kaftan","gandoura"], preramadan: ["abaya","jabador","kaftan","gandoura"], pickup: null, chandraat: null, eid: null,
                dhulhijjah: null, spring: ["kaftan","kimono","gandoura","jabador"], summer: "summer", winter: "winter"}[season.key];
    // winter shows only true winter pieces (not all-season), summer only summer pieces
    // winter shows winter pieces first, then all-season ones (summer the same); never the same pieces as "New this season"
    var list = items.filter(function(p){ return want === "summer" || want === "winter" ? p.season === want || p.season === "all" || !p.season : want ? want.indexOf(p.cat) > -1 : true; })
      .sort(function(a, b){ return (b.season === want) - (a.season === want); });
    // always 4 here: when there aren't 4 winter/all-season pieces, fill with the rest (djellabas first)
    if (list.length < 4 && (want === "winter" || want === "summer")) list = list.concat(items.filter(function(p){ return list.indexOf(p) < 0; }).sort(function(a, b){ return (b.cat === "djellaba") - (a.cat === "djellaba"); }));
    list = list.slice(0, 4);
    if (window.__mmFeatExclude && list.length) window.__mmFeatExclude(list.map(function(p){ return p.id; }));
    // "Our Style Concierge": what to wear now, in plain words (the weather line under the hero adds today's temperature)
    var title = "What should I wear?";
    var sub = {winter: "For the cold days in DFW, our Style Concierge recommends warm djellabas.", preramadan: "For taraweeh and iftar, our Style Concierge recommends modest, easy pieces.", ramadan: "For taraweeh and Eid, our Style Concierge recommends these pieces.", pickup: "Still time for Eid: our Style Concierge recommends these ready-to-wear pieces.", chandraat: "For Chand Raat and Eid morning, our Style Concierge recommends these pieces.", eid: "For the days of Eid, our Style Concierge recommends these pieces.", spring: document.body.getAttribute("data-store") === "men" ? "For weddings, our Style Concierge recommends these pieces." : "For weddings and henna nights, our Style Concierge recommends these pieces.", dhulhijjah: "For Eid al-Adha, our Style Concierge recommends these pieces.", summer: "For the hot days in DFW, our Style Concierge recommends light, breathable pieces."}[season.key] || "Our Style Concierge recommends these pieces.";
    slot.innerHTML = '<div class="wrap"><div class="row-head"><div><span class="eyebrow">Our Style Concierge</span><h2>' + esc(title) + '</h2><p class="muted mm-season-sub">' + esc(sub) + '</p></div><a class="btn ghost" href="' + season.cta[1] + '">' + esc(season.cta[0]) + '</a></div><div class="grid" data-season-grid></div></div>';
    var g = $("[data-season-grid]");
    g.innerHTML = list.map(function(p){ return window.mmCard(p, null, true); }).join("");
    slot.hidden = !list.length; tick();
  }

  /* ---------- 3. DFW weather ---------- */
  function weather(){
    if (weather.p) return weather.p;
    weather.p = fetch("https://api.open-meteo.com/v1/forecast?latitude=" + MM.CITY.lat + "&longitude=" + MM.CITY.lon + "&current=temperature_2m&temperature_unit=fahrenheit&timezone=America%2FChicago")
      .then(function(r){ return r.json(); }).then(function(j){ return Math.round(j.current.temperature_2m); }).catch(function(){ return null; });
    return weather.p;
  }
  (function(){ var fi = (window.MM_FINFO || {})[store] || {}; Object.keys(fi).forEach(function(k){ if (fi[k] && fi[k].season) MM.COMFORT[k] = MM.comfortOf(fi[k].season); }); })();
  var wx = $("[data-weather]");
  if (wx) weather().then(function(tf){
    if (tf == null) return;
    var mine = {}; items.forEach(function(p){ if (MM.COMFORT[p.fabric] && !p.hidden && !p.soldOut) mine[p.fabric] = true; });
    var fits = Object.keys(mine).filter(function(k){ var c = MM.COMFORT[k]; return tf >= c.lo && tf <= c.hi; });
    var pick = fits.sort(function(a, b){ return (MM.COMFORT[a].hi - MM.COMFORT[a].lo) - (MM.COMFORT[b].hi - MM.COMFORT[b].lo); })[0];
    var name = pick && FABRICS[pick] ? FABRICS[pick].name : null;
    // every fixed phrase sits in its own element so the Arabic and Urdu sites translate it; names and numbers stay separate
    wx.innerHTML = '<div class="wrap mm-wx-row"><span class="mm-temp" dir="ltr">' + tf + '°F</span><span><span>Today in DFW.</span> ' +
      (name ? '<span>Our Style Concierge recommends:</span> <b>' + esc(name) + '</b>' : '<span>Layer up or keep it light.</span>') + '</span>' +
      (pick ? '<a href="shop.html?fabric=' + pick + '"><span>Shop this fabric</span> →</a>' : '') + '</div>';
    wx.hidden = false;
  });

  /* ---------- product page: prayer notes, DFW comfort, size finder, reserve / gift links ---------- */
  var pp = $("[data-product]");
  if (pp) {
    var p = (function(){ var id = params.get("id"); for (var i = 0; i < items.length; i++) if (items[i].id === id) return items[i]; return items[0]; })();
    var notes = (MM.PRAY[store] || {})[p.cat] || [];
    var c = MM.COMFORT[p.fabric];
    function span(ms){ // turn a list of months into "Mar–Oct" style ranges
      var on = function(m){ return ms.indexOf(((m - 1 + 12) % 12) + 1) > -1; }, start = null, out = [];
      for (var k = 1; k <= 12; k++) if (on(k) && !on(k - 1)) start = k;
      if (ms.length === 12) return "All year";
      for (var m = 1; m <= 12; m++) if (on(m) && !on(m - 1)) { var e = m; while (on(e + 1) && e - m < 11) e++; out.push(MONTHS[m - 1] + (e !== m ? "–" + MONTHS[(e - 1) % 12] : "")); }
      return out.join(", ");
    }
    // Tags at the top, next to the fabric: each kind has its own color
    var kindOf = function(n){ return /fajr|sujood|wudu|jumu|pray|hijab/i.test(n) ? "pray" : /eid|wedding|henna/i.test(n) ? "occ" : "cut"; };
    var tags = [];
    tags.push([p.season === "summer" ? "sum" : p.season === "winter" ? "win" : "alls", p.season === "summer" ? "Summer · light" : p.season === "winter" ? "Winter · warm" : "All seasons"]);
    notes.forEach(function(n){ if (kindOf(n) !== "pray") tags.push([kindOf(n), n]); });   // no fabric chip, no prayer chips
    var top = document.createElement("div"); top.className = "mm-top";
    top.innerHTML = '<div class="mm-tags" aria-label="About this piece">' + tags.map(function(t, i){ return '<span class="mm-tag t-' + t[0] + '" style="--i:' + i + '">' + esc(t[1]) + '</span>'; }).join("") + '</div>' +
      (c ? '<div class="mm-season-line"><span class="mm-bar" aria-hidden="true">' + MONTHS.map(function(m, i){ return '<i class="' + (c.m.indexOf(i + 1) > -1 ? "on" : "") + (i === new Date().getMonth() ? " now" : "") + '"></i>'; }).join("") + '</span>' +
      '<span class="mm-sl-txt">Best in DFW: <b>' + span(c.m) + '</b><span data-wx-line hidden></span></span></div>' : '');
    var bdg = pp.querySelector('[data-p="badge"]');
    if (bdg) { if (bdg.classList.contains("ready")) bdg.hidden = true; bdg.parentNode.insertBefore(top, bdg.nextSibling);
      if (!bdg.hidden && bdg.textContent.trim()) { bdg.classList.add("mm-tag-badge"); top.querySelector(".mm-tags").insertBefore(bdg, top.querySelector(".mm-tags").firstChild); } }   // badge sits in the same row as the tags
    else pp.querySelector(".info").insertBefore(top, pp.querySelector(".info").firstChild);
    var box = document.createElement("div"); box.className = "mm-extras";
    box.innerHTML = '<div class="mm-good"><div class="mm-acts"><a href="gift.html?item=' + p.id + '">Gift it</a></div></div>';
    var add = pp.querySelector("[data-add]"); add.parentNode.insertBefore(box, add.nextSibling);
    if (c) weather().then(function(tf){
      if (tf == null) return; var el = pp.querySelector("[data-wx-line]");
      el.textContent = " · " + tf + "°F in " + MM.CITY.name + " now" + (tf < c.lo ? ", layer up" : tf > c.hi ? ", a warm day for it" : ", a good day for it");
      el.hidden = false;
    });
    // Size finder: type your height, see where you stand on the size scale, and pick the size in one tap
    var fitBtn = pp.querySelector("[data-fit-open]");
    if (fitBtn) {
      var chart = MM.FIT[store], LO = 56, HI = 82, fp = null, fits = null, pick = null, cm = false, H = 0, B = 0, W = 0;   // H, B in inches, W in lb, whatever unit is on screen
      var bw = store === "men" ? "Chest" : "Bust";
      var yOf = function(inches){ var lo = fits ? 0 : LO; return 300 - (Math.max(lo, Math.min(HI, inches)) - lo) / (HI - lo) * 270; };   // px inside the drawing
      var ftin = function(n){ n = Math.round(n); return cm ? Math.round(n * 2.54) + " cm" : Math.floor(n / 12) + "′" + (n % 12 ? (n % 12) + "″" : ""); };
      var len = function(n){ return cm ? Math.round(n * 2.54) + " cm" : Math.round(n) + " in"; };
      var rng = function(a, b){ return cm ? Math.round(a * 2.54) + "–" + Math.round(b * 2.54) + " cm" : a + "–" + b + " in"; };
      var fesc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); };
      var draw = function(inches, on){
        var bands = fits ? fits.map(function(f, i){   // measured piece: its own sizes, each with the bust (chest) it is best for
          var h = Math.min(92, 250 / fits.length), y = 300 - h * (i + 1), x = window.mmFit.facts(f), sel = f.size === on;
          return '<g class="fr' + (f.left > 0 ? "" : " out") + '" data-fsize="' + fesc(f.size) + '"><rect x="116" y="' + y + '" width="82" height="' + h + '" class="fb' + (sel ? " on" : "") + '"/><text x="157" y="' + (y + h / 2 + 5) + '" text-anchor="middle" class="ft' + (sel ? " on" : "") + '"' + (f.size.length > 11 ? ' textLength="74" lengthAdjust="spacingAndGlyphs"' : '') + '>' + fesc(f.size) + '</text><text x="204" y="' + (y + h / 2 + 4) + '" class="fl">' + rng(x.from, x.upTo) + '</text></g>';
        }).join("") : chart.map(function(r, i){
          var y1 = yOf(Math.min(HI, r[2])), y2 = yOf(Math.max(LO, r[1])), sel = r[0] === on;
          return '<rect x="150" y="' + y1 + '" width="74" height="' + (y2 - y1) + '" class="fb' + (sel ? " on" : "") + '"/><text x="187" y="' + ((y1 + y2) / 2 + 5) + '" text-anchor="middle" class="ft' + (sel ? " on" : "") + '">' + r[0] + '</text>' +
            (i ? '<text x="230" y="' + (y2 + 4) + '" class="fl">' + ftin(r[1]) + '</text>' : '');
        }).join("");
        var fig = "", cx = fits ? 60 : 78;
        if (inches) {
          var top = yOf(inches), T = 300 - top, hr = T * 0.065, sh = top + hr * 2 + T * 0.03, hem = 300 - T * 0.05;
          fig = '<g class="fig"><circle cx="' + cx + '" cy="' + (top + hr) + '" r="' + hr + '"/>' +
            '<path d="M' + (cx - T * 0.11) + ',' + sh + ' Q' + cx + ',' + (sh - T * 0.03) + ' ' + (cx + T * 0.11) + ',' + sh + ' L' + (cx + T * 0.14) + ',' + hem + ' L' + (cx - T * 0.14) + ',' + hem + ' Z"/>' +
            '<path class="fz" d="M' + cx + ',' + (sh + 2) + ' V' + (sh + T * 0.3) + '"/>' +
            '<rect x="' + (cx - T * 0.055) + '" y="' + hem + '" width="' + (T * 0.045) + '" height="' + (300 - hem) + '"/><rect x="' + (cx + T * 0.01) + '" y="' + hem + '" width="' + (T * 0.045) + '" height="' + (300 - hem) + '"/></g>' +
            '<line class="fm" x1="16" x2="' + (fits ? 106 : 224) + '" y1="' + top + '" y2="' + top + '"/><text class="fh" x="16" y="' + (top - 7) + '">' + ftin(inches) + '</text>';
        }
        return '<svg viewBox="0 0 270 316" role="img" aria-label="Size scale"><line class="fg" x1="14" x2="256" y1="300.5" y2="300.5"/>' + bands + fig + '</svg>';
      };
      var fld = function(name, ph, val, label, dec){ return '<input class="field" name="' + name + '" type="number" min="0" step="' + (dec ? "any" : "1") + '" inputmode="' + (dec ? "decimal" : "numeric") + '" placeholder="' + ph + '" aria-label="' + label + '" value="' + (val || (val === 0 ? 0 : "")) + '">'; };
      var fields = function(){   // the boxes, in the unit on screen, keeping what was typed
        var hi = Math.round(H);
        fp.querySelector("[data-fflds]").innerHTML = '<div class="lbl"><span>Height</span>' +
          (cm ? fld("hcm", "cm", H ? Math.round(H * 2.54) : "", "Height") : '<span class="mm-hw">' + fld("ft", "ft", H ? Math.floor(hi / 12) : "", "Feet") + fld("in", "in", H ? hi % 12 : "", "Inches") + '</span>') + '</div>' +
          (fits ? '<div class="lbl"><span>' + bw + '</span>' + fld("bu", cm ? "cm" : "in", B ? (cm ? Math.round(B * 2.54) : Math.round(B)) : "", bw, true) + '</div>'
                : '<div class="lbl"><span>Weight (optional)</span>' + fld("wt", cm ? "kg" : "lb", W ? Math.round(cm ? W / 2.2046 : W) : "", "Weight") + '</div>');
        fp.querySelectorAll(".mm-unit button").forEach(function(b){ b.setAttribute("aria-pressed", String((b.dataset.u === "cm") === cm)); });
      };
      var read = function(){
        var f = fp.querySelector("form").elements;
        H = cm ? (+f.hcm.value || 0) / 2.54 : (+f.ft.value ? +f.ft.value * 12 + (+f["in"].value || 0) : 0);
        if (fits) B = (+f.bu.value || 0) / (cm ? 2.54 : 1); else W = (+f.wt.value || 0) * (cm ? 2.2046 : 1);
      };
      var best = function(me){   // the size that sits closest to the customer, among those that fit and are in stock
        var ok = fits.filter(function(f){ return f.left > 0 && window.mmFit.verdict(f, me).ok; });
        var off = function(f){ return Math.abs(f.chest * 2 / 2.54 - me.b - 16) + Math.abs(me.h - window.mmFit.facts(f).floor - 1); };
        return ok.sort(function(a, b){ return off(a) - off(b); }).map(function(f){ return f.size; });
      };
      var calc = function(look){   // look = a size tapped on the drawing
        var out = fp.querySelector("[data-fout]"), use = fp.querySelector("[data-fuse]"), hOk = H >= 48 && H <= 90, html = "", dead = false; pick = null;
        if (!fits) {
          if (!hOk) html = '<span class="muted">Enter your height to see your size.</span>';
          else {
            var h = Math.round(H), idx = 0; chart.forEach(function(r, i){ if (h >= r[1] && h < r[2]) idx = i; });
            var up = W > MM.HEAVY[store] && idx < chart.length - 1; if (up) idx++;
            pick = chart[idx][0];
            html = '<span class="fitp-lbl">Your size</span><b>' + pick + '</b>' + (up ? '<span class="muted small">One size up for comfort across the shoulders.</span>' : '');
          }
        } else {
          var me = hOk && B >= 24 && B <= 71 ? {h: Math.round(H), b: Math.round(B)} : null, l = me ? best(me) : [];
          pick = look || l[0] || null;
          var f = pick && fits.filter(function(x){ return x.size === pick; })[0];
          if (f) { var x = window.mmFit.facts(f), v = me && window.mmFit.verdict(f, me); dead = !(f.left > 0);
            html = '<span class="fitp-lbl">' + (look && look !== l[0] ? "Size" : "Your size") + '</span><b>' + fesc(pick) + '</b>' + (v ? '<span class="mm-fit-v ' + (v.ok ? "ok" : "no") + '">' + v.text + '</span>' : '') +
              '<dl class="fitp-m"><div><dt>Best for ' + bw.toLowerCase() + '</dt><dd>' + rng(x.from, x.upTo) + '</dd></div><div><dt>Length</dt><dd>' + len(x.len) + '</dd></div>' + (x.sleeve ? '<div><dt>Sleeve from the neck</dt><dd>' + len(x.sleeve) + '</dd></div>' : '') + '</dl>';
          } else html = me ? '<span class="muted">No size in this color fits you well. Try another color, or have it made to measure.</span>' : '<span class="muted">Enter your height and ' + bw.toLowerCase() + ', or tap a size to see its real measurements.</span>';
        }
        out.innerHTML = html; use.disabled = !pick || dead; use.textContent = pick ? (dead ? "Out of stock" : "Choose size " + pick) : "Choose my size";
        fp.querySelector("[data-fdraw]").innerHTML = draw(hOk ? H : 0, pick);
      };
      var openFit = function(){
        if (!fp) {
          fp = document.createElement("div"); fp.className = "fitp"; fp.setAttribute("role", "dialog"); fp.setAttribute("aria-modal", "true"); fp.setAttribute("aria-label", "Find my size");
          fp.innerHTML = '<div class="fitp-card"><button type="button" class="bag-x fitp-x" aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
            '<div class="fitp-draw" data-fdraw></div><form class="fitp-form" novalidate><span class="eyebrow">Mamounia</span><h2>Find my size</h2>' +
            '<span class="mm-unit fitp-unit" role="group" aria-label="Units"><button type="button" data-u="in">in</button><button type="button" data-u="cm">cm</button></span>' +
            '<div class="fitp-flds" data-fflds></div><div class="fitp-out" data-fout role="status"></div>' +
            '<button class="btn" type="submit" data-fuse disabled>Choose my size</button><p class="muted small"><span data-fnote></span> <a href="custom.html">Have it made to measure</a>.</p></form></div>';
          document.body.appendChild(fp);
          var f = fp.querySelector("form");
          f.addEventListener("input", function(){ read(); calc(); });
          f.addEventListener("submit", function(e){ e.preventDefault(); if (!pick || fp.querySelector("[data-fuse]").disabled) return;
            if (fits && H >= 48 && H <= 90 && B >= 24 && B <= 71) window.mmFit.set(Math.round(H), Math.round(B));   // remembered on this device for the "Fits you" marks
            var hit = null; pp.querySelectorAll(".sizes button").forEach(function(b){ if (b.textContent === pick) hit = b; });
            var msgEl = pp.querySelector("[data-size-msg]");
            if (hit && !hit.disabled) hit.click(); else if (hit) { if (msgEl) msgEl.textContent = "Size " + pick + " is sold out right now."; }
            else if (msgEl) msgEl.textContent = "This piece doesn't come in " + pick + ". Pick the closest size, or have it made to measure.";
            closeFit(); });
          fp.addEventListener("click", function(e){
            if (e.target === fp || e.target.closest(".fitp-x")) return closeFit();
            var u = e.target.closest(".mm-unit button"), s = e.target.closest("[data-fsize]");
            if (u && (u.dataset.u === "cm") !== cm) { var keep = pick; cm = !cm; fields(); calc(fits ? keep : null); }
            if (s) calc(s.getAttribute("data-fsize"));
          });
          document.addEventListener("keydown", function(e){ if (e.key === "Escape" && fp.classList.contains("open")) closeFit(); });
        }
        fits = window.__mmFits ? window.__mmFits() : null; if (fits && !fits.length) fits = null;
        try { cm = localStorage.getItem("mm-unit") === "cm"; } catch(e){}
        var saved = fits && window.mmFit.me(); if (saved && !H) { H = saved.h; B = saved.b; }
        fp.querySelector("[data-fnote]").textContent = fits ? "Every piece is measured by hand. Want an exact fit?" : "A starting guide based on height. Between two sizes or want an exact fit?";
        fields(); calc();
        void fp.offsetWidth; fp.classList.add("open"); document.body.classList.add("fitp-open");
        setTimeout(function(){ fp.querySelector("input").focus({preventScroll: true}); }, 80);
      };
      var closeFit = function(){ fp.classList.remove("open"); document.body.classList.remove("fitp-open"); fitBtn.focus({preventScroll: true}); };
      fitBtn.addEventListener("click", openFit);
    }
  }

  /* ---------- made to order: the fabric list follows the garment and the feel you pick ---------- */
  var mto = $("[data-mto]");
  if (mto) {
    var fabs = mto.querySelectorAll(".ch-fab"), hint = mto.querySelector("[data-fab-hint]");
    var syncFab = function(){
      var g = mto.querySelector("[name=garment]:checked"), f = mto.querySelector("[name=feel]:checked");
      var gk = g ? g.getAttribute("data-gar") : "", fk = f ? f.getAttribute("data-feel") : "", n = 0, firstOk = null, curOk = false;
      fabs.forEach(function(l){
        var ok = (" " + l.getAttribute("data-feels") + " ").indexOf(" " + fk + " ") > -1 && (" " + l.getAttribute("data-gars") + " ").indexOf(" " + gk + " ") > -1;
        var inp = l.querySelector("input"); l.hidden = !ok; inp.disabled = !ok;
        if (ok) { l.style.setProperty("--i", n); n++; if (!firstOk) firstOk = inp; if (inp.checked) curOk = true; } else inp.checked = false;
      });
      if (!curOk && firstOk) firstOk.checked = true;
      if (hint) hint.textContent = n ? "Fabrics our artisans use for a " + (g ? g.value.toLowerCase() : "piece") + " with a " + (f ? f.value.split(" · ")[0].toLowerCase() : "") + " feel." : "Tell us in the notes what you have in mind and we will suggest a fabric.";
      var box = mto.querySelector("[data-fabs]"); box.classList.remove("in"); void box.offsetWidth; box.classList.add("in");
    };
    mto.addEventListener("change", function(e){ if (e.target.name === "garment" || e.target.name === "feel") syncFab(); });
    syncFab();
  }

  /* ---------- Our story: chapters reveal and the gold line draws as you read ---------- */
  if (document.querySelector(".st-hero")) {
    var stEls = document.querySelectorAll("[data-st]"), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if ("IntersectionObserver" in window && !reduce) {
      var sio = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); sio.unobserve(e.target); } }); }, {rootMargin: "0px 0px -12% 0px", threshold: 0.12});
      stEls.forEach(function(el){ el.classList.add("st-rv"); sio.observe(el); });
    }
    var track = document.querySelector(".st-track"), line = document.querySelector(".st-line i"), hero = document.querySelector(".st-hero-bg");
    var onScroll = function(){
      if (track && line) { var r = track.getBoundingClientRect(), vh = window.innerHeight, pr = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height)); line.style.transform = "scaleY(" + pr + ")"; }
      if (hero && !reduce) { var y = window.scrollY; if (y < window.innerHeight * 1.2) hero.style.transform = "translateY(" + (y * 0.25) + "px) scale(" + (1.06 - Math.min(y, 600) / 600 * 0.06) + ")"; }
    };
    window.addEventListener("scroll", onScroll, {passive: true}); window.addEventListener("resize", onScroll); onScroll();
  }

  /* ---------- the Our story feel on every page: soft reveals as you scroll ---------- */
  (function(){
    var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.documentElement.classList.add("mm-fx");
    if (reduce || !("IntersectionObserver" in window)) return;
    var sel = ".care-rule,.care-box,.care-table-wrap,.fab-card,.legal-sec,.mm-page>*,.choices>*,.mto-sub,.coll-grid>*,.product .info>*";
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, {rootMargin: "0px 0px -8% 0px", threshold: 0.08});
    var seen = typeof WeakSet === "function" ? new WeakSet() : null;
    function scan(root){
      (root || document).querySelectorAll(sel).forEach(function(el){
        if ((seen && seen.has(el)) || el.closest(".st-hero,.st-chapters,.st-note,.st-promises,.st-cta,.st-open,.mega,.site-header,.site-footer,.bag,[hidden]") || el.hasAttribute("data-st") || el.classList.contains("rv")) return;
        if (seen) seen.add(el);
        var sib = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
        el.style.setProperty("--rv-d", Math.min(sib, 6) * 0.07 + "s");
        el.classList.add("mm-sr"); io.observe(el);
      });
    }
    scan();
    // product cards and other blocks the shop adds after load
    var mo = new MutationObserver(function(ms){ for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { scan(); break; } });
    var main = document.querySelector("main"); if (main) mo.observe(main, {childList: true, subtree: true});
  })();

  /* ---------- cart: order requests ---------- */
  var sum = $(".cart .summary");
  if (sum) {
    var btn = sum.querySelector("[data-checkout]");
    var of = document.createElement("form"); of.className = "mm-order"; of.hidden = true;
    of.innerHTML = '<p class="small">Leave your details. We confirm stock and send you a secure payment link, usually the same day.</p>' +
      '<input class="field" name="name" required placeholder="Full name" aria-label="Full name"><input class="field" name="phone" type="tel" required placeholder="Phone or WhatsApp" aria-label="Phone"><input class="field" name="email" type="email" placeholder="Email (optional)" aria-label="Email">' +
      '<input class="field" name="address" placeholder="Shipping address, or write: pickup in Allen" aria-label="Address"><input class="field" name="height" placeholder="Your height and weight (optional, helps us check the size)" aria-label="Height and weight">' +
      '<button class="btn" type="submit">Send my order</button><p class="mm-err" role="alert"></p>';
    sum.insertBefore(of, btn.nextSibling);
    function openForm(){ of.hidden = false; btn.hidden = true; if (alt) alt.hidden = true; var m = $("[data-checkout-msg]"); if (m) m.textContent = ""; of.querySelector("input").focus(); }
    // Card payments (Stripe) when they're switched on in the admin; otherwise an order request
    var card = !!(window.MM_PAY && window.MM_PAY.card) && !!MM.API, alt = null;
    if (card) {
      btn.textContent = "Checkout · pay by card";
      alt = document.createElement("button"); alt.type = "button"; alt.className = "mm-alt-pay"; alt.textContent = "Or send an order request and pay later";
      btn.parentNode.insertBefore(alt, btn.nextSibling); alt.addEventListener("click", openForm);
    }
    btn.addEventListener("click", function(e){
      e.stopImmediatePropagation();
      if (!card) return openForm();
      var cart = []; try { cart = JSON.parse(localStorage.getItem("mamounia-cart-" + store)) || []; } catch(x){ cart = window.__cart || []; }
      if (!cart.length) return;
      var sh = window.__mmShipQ && window.__mmShipQ();
      if (!sh) { if (window.__mmShipFocus) window.__mmShipFocus(); return; }
      var ad = window.__mmAddr ? window.__mmAddr() : {};
      if (ad.missing) return;
      var msg = $("[data-checkout-msg]"), old = btn.textContent; btn.disabled = true; btn.textContent = "Opening secure payment…"; if (msg) msg.textContent = "";
      fetch(MM.API.replace(/\/$/, "") + "/api/public/checkout", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(Object.assign({store: store, items: cart, country: sh.country, zip: sh.zip}, window.__mmDisc ? window.__mmDisc() : {}, {address: ad.address, pickup: ad.pickup, cityConfirmed: !!window.__mmCityOk}))})
        .then(function(r){ return r.json().catch(function(){ return {}; }).then(function(j){ return {ok: r.ok, j: j}; }); })
        .then(function(r){ if (r.ok && r.j.url) { location.href = r.j.url; return; }
          if (r.j.confirm) window.__mmCityOk = true;
          if (r.j.field && window.__mmAddrErr) window.__mmAddrErr(r.j.error);
          throw new Error(r.j.error || ""); })
        .catch(function(err){ btn.disabled = false; btn.textContent = old; if (msg) msg.textContent = (err && err.message) || "Card payment couldn't start. Try again, or send an order request below."; });
    }, true);
    // ---- shipping quote: the customer's ZIP decides it (free when the order qualifies) ----
    var SK = "mm-ship-" + store, shipLine = sum.querySelector(".line.muted span:last-child"), shipQ = null;
    var sq = document.createElement("div"); sq.className = "mm-shipq";
    sq.innerHTML = '<div class="mm-shipq-row"><select class="field" aria-label="Country"><option value="US">US</option><option value="CA">Canada</option></select>' +
      '<input class="field" inputmode="text" autocomplete="postal-code" placeholder="ZIP code" aria-label="ZIP or postal code" maxlength="7"><button type="button" class="mm-shipq-go">Check</button></div>' +
      '<p class="mm-shipq-msg" aria-live="polite"></p><p class="mm-shipq-note">Free US shipping over $' + (String((window.MM_SETTINGS || {}).free_ship_over || "99").replace(/[^\d.]/g, "") || "99") + ', or on qualifying orders.</p>';
    if (shipLine && shipLine.parentNode) shipLine.parentNode.parentNode.insertBefore(sq, shipLine.parentNode.nextSibling);
    var qSel = sq.querySelector("select"), qZip = sq.querySelector("input"), qMsg = sq.querySelector(".mm-shipq-msg");
    try { var saved = JSON.parse(sessionStorage.getItem(SK)); if (saved) { qSel.value = saved.country; qZip.value = saved.zip; } } catch(x){}
    qSel.addEventListener("change", function(){ qZip.placeholder = qSel.value === "CA" ? "Postal code" : "ZIP code"; shipQ = null; if (qZip.value) quote(); });
    function cartNow(){ try { return JSON.parse(localStorage.getItem("mamounia-cart-" + store)) || []; } catch(x){ return window.__cart || []; } }
    function quote(){
      var c = cartNow(), zip = qZip.value.trim(); if (!c.length || !zip || !MM.API) return;
      qMsg.textContent = "Checking…"; qMsg.className = "mm-shipq-msg";
      fetch(MM.API.replace(/\/$/, "") + "/api/public/ship-quote", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({store: store, items: c, country: qSel.value, zip: zip})})
        .then(function(r){ return r.json().then(function(j){ return {ok: r.ok, j: j}; }); })
        .then(function(r){
          if (!r.ok) { shipQ = null; qMsg.textContent = r.j.error || "Couldn't check that code."; qMsg.className = "mm-shipq-msg err"; if (shipLine) shipLine.textContent = "At checkout"; return; }
          shipQ = r.j; try { sessionStorage.setItem(SK, JSON.stringify({country: r.j.country, zip: qZip.value.trim()})); } catch(x){}
          if (shipLine) shipLine.textContent = r.j.local ? (r.j.free ? "Free · we deliver" : "$" + r.j.charge.toFixed(2) + " · we deliver") : r.j.free ? "Free" : "$" + r.j.charge.toFixed(2);
          if (r.j.local) { qMsg.className = "mm-shipq-msg ok"; qMsg.textContent = "Local delivery: you're within " + r.j.radius + " miles of Allen, so we bring your order to your door ourselves" + (r.j.free ? ", for free." : " for $" + r.j.charge.toFixed(2) + "."); return; }
          qMsg.className = "mm-shipq-msg " + (r.j.free ? "ok" : "");
          qMsg.textContent = r.j.free ? (r.j.why === "over" ? "Free shipping: your order is over the free shipping amount." : "Good news: your order qualifies for free shipping.") : "Shipping to " + r.j.zip + ": $" + r.j.charge.toFixed(2) + (r.j.helped ? ". We already covered part of it for you." : ".");
        })
        .catch(function(){ qMsg.textContent = "Couldn't check right now. Shipping is shown at checkout."; });
    }
    sq.querySelector(".mm-shipq-go").addEventListener("click", quote);
    qZip.addEventListener("keydown", function(e){ if (e.key === "Enter") { e.preventDefault(); quote(); } });
    var subEl = sum.querySelector("[data-subtotal]");
    if (subEl) new MutationObserver(function(){ if (qZip.value) quote(); }).observe(subEl, {childList: true, characterData: true, subtree: true});
    if (qZip.value) setTimeout(quote, 400);
    window.__mmShipQ = function(){ return shipQ ? {country: shipQ.country, zip: qZip.value.trim()} : null; };
    window.__mmShipFocus = function(){ qZip.focus(); qMsg.textContent = "Enter your ZIP code to see your shipping price first."; qMsg.className = "mm-shipq-msg err"; };

    // ---- shipping address: typed here, with the ZIP locked to the one we quoted (Stripe doesn't ask again) ----
    var STATES = "AL AK AZ AR CA CO CT DE DC FL GA HI ID IL IN IA KS KY LA ME MD MA MI MN MS MO MT NE NV NH NJ NM NY NC ND OH OK OR PA RI SC SD TN TX UT VT VA WA WV WI WY PR".split(" ");
    var PROV = "AB BC MB NB NL NS NT NU ON PE QC SK YT".split(" ");
    var pickupAt = (window.MM_SETTINGS || {}).pickup_place || "";
    var ab = document.createElement("div"); ab.className = "mm-addr";
    ab.innerHTML = '<p class="mm-addr-h">Ship to</p>' +
      (pickupAt ? '<label class="mm-credit mm-pick"><input type="checkbox"> <span>Pick up for free in ' + esc(pickupAt) + ' instead</span></label>' : '') +
      '<div class="mm-addr-f"><input class="field" name="name" autocomplete="shipping name" placeholder="Full name" aria-label="Full name">' +
      '<input class="field" name="line1" autocomplete="shipping address-line1" placeholder="Street address" aria-label="Street address">' +
      '<input class="field" name="line2" autocomplete="shipping address-line2" placeholder="Apt, suite (optional)" aria-label="Apartment or suite">' +
      '<div class="mm-addr-3"><input class="field" name="city" autocomplete="shipping address-level2" placeholder="City" aria-label="City">' +
      '<select class="field" name="state" autocomplete="shipping address-level1" aria-label="State"></select>' +
      '<span class="mm-addr-zip" title="To change it, check another ZIP code above"></span></div></div>' +
      '<p class="mm-addr-msg" role="alert"></p>';
    (sq.parentNode ? sq.parentNode : sum).insertBefore(ab, sq.parentNode ? sq.nextSibling : btn);
    var aSel = ab.querySelector("select"), aZip = ab.querySelector(".mm-addr-zip"), aMsg = ab.querySelector(".mm-addr-msg"), pick = ab.querySelector(".mm-pick input"), AK = "mm-addr";
    function states(){ var ca = qSel.value === "CA", cur = aSel.value; aSel.innerHTML = '<option value="">' + (ca ? "Province" : "State") + '</option>' + (ca ? PROV : STATES).map(function(x){ return '<option' + (x === cur ? " selected" : "") + '>' + x + '</option>'; }).join(""); }
    states(); qSel.addEventListener("change", states);
    try { var sv = JSON.parse(localStorage.getItem(AK) || "null"); if (sv) ["name", "line1", "line2", "city"].forEach(function(k){ if (sv[k]) ab.querySelector("[name=" + k + "]").value = sv[k]; }), sv.state && (aSel.value = sv.state); } catch(x){}
    function zipShow(){ var z = shipQ ? shipQ.zip : ""; aZip.textContent = z ? (qSel.value === "CA" ? z.slice(0, 3) + " " + z.slice(3) : z) : "ZIP"; aZip.classList.toggle("on", !!z); }
    setInterval(zipShow, 600); zipShow();
    window.__mmAddrErr = function(t){ aMsg.textContent = t; ab.scrollIntoView({block: "center", behavior: "smooth"}); };
    ab.addEventListener("input", function(){ aMsg.textContent = ""; window.__mmCityOk = false; }); ab.addEventListener("change", function(){ aMsg.textContent = ""; });
    if (pick) pick.addEventListener("change", function(){ ab.querySelector(".mm-addr-f").hidden = pick.checked; aMsg.textContent = ""; });
    window.__mmAddr = function(){
      if (pick && pick.checked) return {pickup: true};
      var o = {}; ["name", "line1", "line2", "city"].forEach(function(k){ o[k] = ab.querySelector("[name=" + k + "]").value.trim(); }); o.state = aSel.value;
      var miss = ["name", "line1", "city", "state"].filter(function(k){ return !o[k]; });
      if (miss.length) { aMsg.textContent = "Fill in your shipping address: " + miss.map(function(k){ return {name: "name", line1: "street", city: "city", state: qSel.value === "CA" ? "province" : "state"}[k]; }).join(", ") + "."; var f = ab.querySelector(miss[0] === "state" ? "select" : "[name=" + miss[0] + "]"); f.focus(); f.scrollIntoView({block: "center", behavior: "smooth"}); return {missing: true}; }
      aMsg.textContent = ""; try { localStorage.setItem(AK, JSON.stringify(o)); } catch(x){}
      return {address: o};
    };

    // ---- discount code (one per order) and store credit ----
    var dc = document.createElement("div"); dc.className = "mm-disc";
    dc.innerHTML = '<div class="mm-disc-row"><input class="field" placeholder="Discount or referral code" aria-label="Discount or referral code" autocomplete="off" autocapitalize="characters" maxlength="24"><button type="button" class="mm-shipq-go">Apply</button></div>' +
      '<p class="mm-disc-msg" aria-live="polite"></p><div class="mm-disc-on" hidden></div>' +
      '<label class="mm-credit" hidden><input type="checkbox" checked> <span></span></label>' +
      '<div class="line mm-disc-line" hidden><span></span><strong></strong></div><div class="line mm-credit-line" hidden><span>Store credit</span><strong></strong></div>' +
      '<div class="line mm-total-line" hidden><span>Total before shipping</span><strong></strong></div>';
    ab.parentNode.insertBefore(dc, ab.nextSibling);
    var dIn = dc.querySelector("input"), dMsg = dc.querySelector(".mm-disc-msg"), dOn = dc.querySelector(".mm-disc-on"), cr = dc.querySelector(".mm-credit");
    var applied = null, wallet = null, CK = "mm-code-" + store;
    function subNow(){ var t = 0; cartNow().forEach(function(it){ var p = PRODUCTS[store].filter(function(x){ return x.id === it.id; })[0]; var u = p && (window.mmUnitFor ? window.mmUnitFor(p, it.color) : p.price); if (u) t += u * it.qty; }); if (window.mmSetOff) t -= window.mmSetOff(); return Math.round(t * 100) / 100; }
    function m2(n){ return "$" + n.toFixed(2); }
    function totals(){
      var sub = subNow(), off = applied ? Math.round(sub * applied.percent) / 100 : 0;
      var useCr = wallet && wallet.credit > 0 && cr.querySelector("input").checked ? Math.max(0, Math.min(wallet.credit, Math.round((sub - off - 0.5) * 100) / 100)) : 0;
      var dl = dc.querySelector(".mm-disc-line"), cl = dc.querySelector(".mm-credit-line"), tl = dc.querySelector(".mm-total-line");
      dl.hidden = !off; if (off) { dl.querySelector("span").textContent = applied.label + " (" + applied.percent + "% off)"; dl.querySelector("strong").textContent = "−" + m2(off); }
      cl.hidden = !useCr; if (useCr) cl.querySelector("strong").textContent = "−" + m2(useCr);
      tl.hidden = !(off || useCr); tl.querySelector("strong").textContent = m2(Math.max(0, sub - off - useCr));
    }
    function showApplied(){
      dOn.hidden = !applied; dc.querySelector(".mm-disc-row").hidden = !!applied;
      if (applied) dOn.innerHTML = '<span><b>' + esc(applied.code) + '</b> · ' + (applied.percent ? applied.percent + '% off' : 'referral saved') + '</span><button type="button" aria-label="Remove code">Remove</button>';
      totals();
    }
    function applyCode(code, quiet){
      code = String(code || "").toUpperCase().replace(/[^A-Z0-9-]/g, ""); if (!code || !MM.API) return;
      if (!quiet) { dMsg.textContent = "Checking…"; dMsg.className = "mm-disc-msg"; }
      fetch(MM.API.replace(/\/$/, "") + "/api/public/code", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({store: store, code: code, wallet: wallet && wallet.key})})
        .then(function(r){ return r.json().then(function(j){ return {ok: r.ok, j: j}; }); })
        .then(function(r){
          if (!r.ok) { if (!quiet) { dMsg.textContent = r.j.error || "That code doesn't work."; dMsg.className = "mm-disc-msg err"; } return; }
          applied = r.j; dMsg.textContent = r.j.kind === "referral" ? "A friend sent you here. Thank you for coming!" : ""; dMsg.className = "mm-disc-msg ok";
          try { sessionStorage.setItem(CK, r.j.code); } catch(x){}
          showApplied();
        }).catch(function(){ if (!quiet) dMsg.textContent = "Couldn't check right now. Try again."; });
    }
    dc.querySelector(".mm-shipq-go").addEventListener("click", function(){ applyCode(dIn.value); });
    dIn.addEventListener("keydown", function(e){ if (e.key === "Enter") { e.preventDefault(); applyCode(dIn.value); } });
    dOn.addEventListener("click", function(e){ if (!e.target.closest("button")) return; applied = null; dIn.value = ""; dMsg.textContent = ""; try { sessionStorage.removeItem(CK); localStorage.removeItem("mm-ref"); } catch(x){} showApplied(); });
    cr.querySelector("input").addEventListener("change", totals);
    if (subEl) new MutationObserver(totals).observe(subEl, {childList: true, characterData: true, subtree: true});
    // the code from this visit, or a friend's referral link
    var startCode = null; try { startCode = sessionStorage.getItem(CK) || (JSON.parse(localStorage.getItem("mm-ref") || "null") || {}).code; } catch(x){}
    // store credit, from the customer's private credit link
    var wkey = null; try { wkey = localStorage.getItem("mm-credit"); } catch(x){}
    if (wkey && MM.API) fetch(MM.API.replace(/\/$/, "") + "/api/public/wallet", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({key: wkey})})
      .then(function(r){ return r.ok ? r.json() : null; }).then(function(j){
        if (j) { wallet = {key: wkey, credit: +j.credit || 0, code: j.code}; if (wallet.credit > 0) { cr.hidden = false; cr.querySelector("span").textContent = "Use my " + m2(wallet.credit) + " store credit"; } totals(); }
        if (startCode && !(j && j.code === startCode)) applyCode(startCode, true);
      }).catch(function(){ if (startCode) applyCode(startCode, true); });
    else if (startCode) applyCode(startCode, true);
    window.__mmDisc = function(){ return {code: applied ? applied.code : "", wallet: wallet ? wallet.key : "", useCredit: !!(wallet && cr.querySelector("input").checked)}; };
    var rl = document.createElement("button"); rl.type = "button"; rl.className = "mm-refer-link"; rl.textContent = "Refer a friend, get store credit →";
    rl.addEventListener("click", function(){ if (window.mmRefer) window.mmRefer(); });
    if (window.mmRefer) sum.appendChild(rl);

    // back from Stripe after paying
    var paidId = new URLSearchParams(location.search).get("paid");
    if (paidId) {
      try { localStorage.removeItem("mamounia-cart-" + store); } catch(x){} window.__cart = [];
      var ph1 = document.querySelector("main h1"); if (ph1) ph1.textContent = "Order confirmed";
      var ono = String(paidId).replace(/^cs_(test_|live_)?/, "").slice(-8).toUpperCase().replace(/[^A-Z0-9]/g, "");
      $("[data-cart]").innerHTML = '<div class="done mm-ty" style="display:block"><span class="eyebrow">Order #' + ono + '</span><h2>Thank you, your order is paid</h2><p class="muted">Here is what happens next.</p>' +
        '<ol class="mm-ty-steps"><li><b>Receipt in your email</b><span>On its way now. Check your spam folder if you don\'t see it in a few minutes.</span></li>' +
        '<li><b>We prepare your pieces</b><span>We check, steam and pack each piece by hand, usually within 1 to 2 days. Handmade and pre-order pieces take longer; we\'ll tell you when.</span></li>' +
        '<li><b>On its way to you</b><span>You get an email with your tracking link as soon as it ships. You can also follow it any time on our <a href="' + store + '-track.html?o=' + ono + '">Track your order</a> page.</span></li></ol>' +
        '<a class="btn ghost" href="' + store + '-shop.html">Keep shopping</a></div>';
      document.querySelectorAll(".cart-count").forEach(function(el){ el.textContent = "0"; el.setAttribute("data-n", "0"); });
      if (sum) sum.hidden = true;
      try { localStorage.removeItem("mm-ref"); sessionStorage.removeItem("mm-code-" + store); } catch(x){}
      var R0 = window.MM_SETTINGS || {};
      if (!R0.ref_off) { var inv = document.createElement("div"); inv.className = "mm-refer-invite";
        inv.innerHTML = '<span class="eyebrow">Share Mamounia</span><h3>Give your friends ' + (R0.ref_friend_percent || 10) + '% off, get $' + (R0.ref_credit || 10) + ' for you</h3><p class="muted">When a friend orders with your link, you get store credit to spend on your next piece.</p><button class="btn" type="button">Get my link</button>';
        inv.querySelector("button").addEventListener("click", function(){ if (window.mmRefer) window.mmRefer(); });
        var dn = $("[data-cart] .done"); if (dn) dn.appendChild(inv); }
      // Google Customer Reviews: Google offers the buyer a short survey after delivery (stars and the Top Quality Store badge)
      try {
        var gApi = String(window.MM_API || "").replace(/\/$/, "");
        if (gApi) fetch(gApi + "/api/public/paid-info?s=" + encodeURIComponent(paidId)).then(function(r){ return r.json(); }).then(function(o){
          if (!o || !o.email) return;
          var dd = new Date(Date.now() + 7 * 864e5).toISOString().slice(0, 10);
          window.renderOptIn = function(){ window.gapi.load("surveyoptin", function(){ window.gapi.surveyoptin.render({merchant_id: 5941031590, order_id: o.order, email: o.email, delivery_country: o.country || "US", estimated_delivery_date: dd, opt_in_style: "CENTER_DIALOG"}); }); };
          var gs = document.createElement("script"); gs.src = "https://apis.google.com/js/platform.js?onload=renderOptIn"; gs.async = true; gs.defer = true; document.head.appendChild(gs);
        }).catch(function(){});
      } catch(x){}
    }
    // coming from the side bag's Checkout button: open the order form straight away
    if (/[?&]checkout/.test(location.search)) setTimeout(function(){ if (!btn.disabled) { btn.click(); of.scrollIntoView({block: "center", behavior: "smooth"}); } }, 300);
    of.addEventListener("submit", function(e){
      e.preventDefault();
      var cart = []; try { cart = JSON.parse(localStorage.getItem("mamounia-cart-" + store)) || []; } catch(x){ cart = window.__cart || []; }
      if (!cart.length) return;
      var d = formData(of);
      d.items = cart.map(function(it){ var q = findAny(it.id) || {name: it.id}; return it.qty + "× " + q.name + " (size " + it.size + (it.color ? ", " + it.color : "") + ")"; }).join("; ");
      of.querySelector("button").disabled = true;
      send("order", d).then(function(r){
        if (!r.ok) { of.querySelector(".mm-err").textContent = r.error || "Couldn't send. Try again."; of.querySelector("button").disabled = false; return; }
        try { localStorage.removeItem("mamounia-cart-" + store); } catch(x){}
        window.__cart = [];
        $("[data-cart]").innerHTML = '<div class="done" style="display:block"><h2>Order received</h2><p class="muted">Thank you, ' + esc(d.name) + '. We will message you at ' + esc(d.phone) + ' to confirm and send your payment link.</p></div>';
        of.hidden = true; document.querySelectorAll(".cart-count").forEach(function(el){ el.textContent = "0"; el.setAttribute("data-n", "0"); });
      });
    });
  }

  /* ---------- shared bits for the new pages ---------- */
  function productOptions(st, sel){
    var cs = CATS[st];
    return PRODUCTS[st].map(function(p){ return '<option value="' + p.id + '"' + (p.id === sel ? " selected" : "") + '>' + esc(p.name) + ' · ' + esc(cs[p.cat]) + '</option>'; }).join("");
  }
  var SIZES = '<option value="">Size</option><option>S</option><option>M</option><option>L</option><option>XL</option><option>XXL</option><option value="Not sure">Not sure</option>';
  function wire(form, type, collect, done){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var d = formData(form); if (collect) collect(d);
      var b = form.querySelector("button[type=submit]"); b.disabled = true;
      send(type, d).then(function(r){
        b.disabled = false;
        if (!r.ok) { form.querySelector(".mm-err").textContent = r.error || "Couldn't send. Try again."; return; }
        form.hidden = true; var el = document.getElementById(done); el.hidden = false; el.style.display = "block"; el.scrollIntoView({block: "center", behavior: "smooth"});
      });
    });
  }

  /* ---------- 4. Family sets ---------- */
  var fam = $("[data-family]");
  if (fam) {
    var roles = [["Father", "men"], ["Mother", "women"], ["Son", "men"], ["Daughter", "women"], ["Grandfather", "men"], ["Grandmother", "women"], ["Brother", "men"], ["Sister", "women"], ["Uncle", "men"], ["Aunt", "women"]];
    var roleSt = {}; roles.forEach(function(r){ roleSt[r[0].toLowerCase()] = r[1]; });
    var fallback = [["White", "#F7F5EF"], ["Cream", "#EFE3C8"], ["Sand", "#D8C3A0"], ["Sea green", "#8FC3B5"], ["Emerald", "#0E4A36"], ["Navy", "#1F2F5A"], ["Burgundy", "#7A2234"], ["Black", "#1A1A1A"]];
    // the colors we really have: every color added to a product in the admin, men and women together
    var stock = [], seenC = {};
    ["men", "women"].forEach(function(st){ PRODUCTS[st].forEach(function(p){ if (p.hidden) return; (p.variants || []).forEach(function(v){ var k = v.name.toLowerCase(); if (!seenC[k]) { seenC[k] = 1; stock.push([v.name, v.hex || "#ccc", v.hex2 || "", !!v.split]); } }); }); });
    var hasStock = stock.length > 0, colors = hasStock ? stock : fallback;
    var has = function(p, name){ return (p.variants || []).some(function(v){ return v.name.toLowerCase() === String(name).toLowerCase(); }); };
    var first = params.get("item"), rows = $("[data-members]", fam), form = $("form", fam);
    var roleList = function(){ $("#mm-roles", fam).innerHTML = roles.map(function(r){ return '<option value="' + esc(window.mmT ? mmT(r[0]) : r[0]) + '">'; }).join(""); };
    roleList(); setTimeout(roleList, 500); document.addEventListener("change", function(e){ if (e.target && e.target.id === "lang") setTimeout(roleList, 0); });
    var matching = function(){ return form.querySelector('[name=match]:checked').getAttribute("data-m") === "1"; };
    var famColor = function(){ var c = form.querySelector('[name=color]:checked'); return c ? c.value : ""; };
    function fillPieces(r, keep){
      var st = r.querySelector("[name=grp]").value, piece = r.querySelector("[name=piece]"), m = matching() && hasStock, fc = famColor(), cur = keep || piece.value, any = false;
      piece.innerHTML = PRODUCTS[st].filter(function(p){ return !p.hidden; }).map(function(p){
        var ok = !m || has(p, fc); if (ok) any = true;
        return '<option value="' + p.id + '"' + (ok ? "" : " disabled") + '>' + esc(p.name) + ' · ' + esc(CATS[st][p.cat]) + (ok ? "" : " (not in " + esc(fc) + ")") + '</option>';
      }).join("");
      var opt = piece.querySelector('option[value="' + cur + '"]');
      if (opt && !opt.disabled) piece.value = cur; else { var f1 = piece.querySelector("option:not([disabled])"); if (f1) piece.value = f1.value; else piece.selectedIndex = -1; }
      r.classList.toggle("none", !any);
      r.querySelector(".mm-none").textContent = any ? "" : "No " + (st === "men" ? "men's" : "women's") + " piece in " + fc + " yet. Pick another color, or choose \"No, each chooses\".";
      fillColors(r);
    }
    function fillSizes(r){
      var sz = r.querySelector("[name=size]"), pc = findAny(r.querySelector("[name=piece]").value), cur = sz.value;
      var list = (pc && pc.sizes) || ["S", "M", "L", "XL", "XXL"];
      sz.innerHTML = '<option value="">Size</option>' + list.map(function(z){ return '<option' + (z === cur ? " selected" : "") + '>' + esc(z) + '</option>'; }).join("") + '<option value="Not sure">Not sure</option>';
    }
    function fillColors(r){
      fillSizes(r);
      var col = r.querySelector("[name=pcolor]"), pc = findAny(r.querySelector("[name=piece]").value), m = matching();
      col.hidden = m; if (m) return;
      var vs = (pc && pc.variants) || [], cur = col.value;
      col.innerHTML = vs.length ? vs.map(function(v){ return '<option' + (v.name === cur ? " selected" : "") + '>' + esc(v.name) + '</option>'; }).join("") : '<option value="">Color: we will confirm</option>';
    }
    function addRow(role, st, item){
      var r = document.createElement("div"); r.className = "mm-member v2";
      r.innerHTML = '<input class="field" name="who" list="mm-roles" value="' + esc(role || "") + '" placeholder="Who? Choose or type a name" aria-label="Who is it for" autocomplete="off">' +
        '<select class="field" name="grp" aria-label="Collection"><option value="men">Men\'s</option><option value="women">Women\'s</option></select>' +
        '<select class="field" name="piece" aria-label="Piece"></select><select class="field" name="pcolor" aria-label="Color" hidden></select>' +
        '<select class="field" name="size" aria-label="Size">' + SIZES + '</select><button type="button" class="mm-x" aria-label="Remove">×</button><p class="mm-none" role="status"></p>';
      var who = r.querySelector("[name=who]"), grp = r.querySelector("[name=grp]");
      grp.value = st || roleSt[String(role || "").toLowerCase()] || store;
      // in Arabic or Urdu, show the role in that language (typed names stay as typed)
      setTimeout(function(){ if (role && window.mmT) { var tv = mmT(role); if (tv && tv !== role) who.value = tv; } }, 500);
      var findRole = function(v){ v = v.trim().toLowerCase(); if (roleSt[v]) return roleSt[v]; for (var i = 0; i < roles.length; i++) if (window.mmT && mmT(roles[i][0]).toLowerCase() === v) return roles[i][1]; return null; };
      who.addEventListener("input", function(){ var g = findRole(who.value); if (g && g !== grp.value) { grp.value = g; fillPieces(r); } });
      grp.addEventListener("change", function(){ fillPieces(r); });
      r.querySelector("[name=piece]").addEventListener("change", function(){ fillColors(r); });
      r.querySelector(".mm-x").addEventListener("click", function(){ r.remove(); count(); });
      rows.appendChild(r); fillPieces(r, item); count();
      return r;
    }
    function count(){ var n = rows.children.length; $("[data-fam-count]", fam).textContent = n + (n === 1 ? " piece" : " pieces") + (n >= 3 ? " · family set price applies (" + MM.FAMILY_DEAL + " off)" : " · add " + (3 - n) + " more for the family set price"); }
    function refresh(){
      var m = matching(); $("[data-famcolor]", fam).hidden = !m; fam.classList.toggle("is-match", m);
      $("[data-fc-name]", fam).textContent = m ? famColor() : "";
      Array.prototype.forEach.call(rows.children, function(r){ fillPieces(r); });
    }
    $("[data-colors]", fam).innerHTML = colors.map(function(c, i){ return '<label class="mm-swatch"><input type="radio" name="color" value="' + esc(c[0]) + '"' + (i === 0 ? " checked" : "") + '><span style="' + (window.mmSwStyle ? mmSwStyle({hex: c[1], hex2: c[2], split: c[3]}) : "--c:" + c[1]) + '"></span><em>' + esc(c[0]) + '</em></label>'; }).join("");
    $("[data-fc-note]", fam).textContent = hasStock ? "These are the colors we have in stock right now, across the men's and women's stores." : "Pick the color you have in mind and we will tell you which pieces we have in it.";
    // coming from a product page: start on that piece and one of its colors
    var fp = first && findAny(first);
    if (fp && fp.variants && fp.variants.length) { var pre = form.querySelector('[name=color][value="' + fp.variants[0].name.replace(/"/g, "") + '"]'); if (pre) pre.checked = true; }
    form.addEventListener("change", function(e){ if (e.target.name === "match" || e.target.name === "color") refresh(); });
    $("[data-add-member]", fam).addEventListener("click", function(){ var r = addRow("", store); r.querySelector("[name=who]").focus(); });
    var fs = first ? storeOf(first) : store;
    addRow(fs === "men" ? "Father" : "Mother", fs, first); addRow(fs === "men" ? "Mother" : "Father", fs === "men" ? "women" : "men"); addRow(fs === "men" ? "Son" : "Daughter", fs);
    refresh();
    wire(form, "family", function(d){
      var m = matching();
      d.pieces = Array.prototype.map.call(rows.children, function(r){ var pc = findAny(r.querySelector("[name=piece]").value), col = m ? famColor() : r.querySelector("[name=pcolor]").value;
        return (r.querySelector("[name=who]").value.trim() || "Family member") + ": " + (pc ? pc.name : "no piece chosen") + " (" + (col || "color to confirm") + ", " + (r.querySelector("[name=size]").value || "size?") + ")"; }).join("; ");
      if (!m) delete d.color;
      delete d.who; delete d.piece; delete d.size; delete d.grp; delete d.pcolor;
    }, "fam-done");
  }

  /* ---------- 5. Find us + reserve and try ---------- */
  var ev = $("[data-events]");
  if (ev) {
    function show(list){
      var up = (list || []).filter(function(x){ return (x.end || x.date) >= today() && (!x.store || x.store === "both" || x.store === store); }).sort(function(a, b){ return a.date < b.date ? -1 : 1; });
      var sel = $("[name=event]", ev.parentNode);
      if (!up.length) { ev.innerHTML = '<div class="mm-ev-soon"><span class="mm-ar" aria-hidden="true">قريبًا</span><h2>Our next pop-ups are on the way</h2><p>We set up at bazaars, Eid markets and community events around DFW. Be the first to know where we will be, or pick up your pieces in ' + esc(MM.CITY.name) + ' anytime.</p><div class="mm-ev-soon-acts"><a class="btn" href="#newsletter">Tell me first</a><a class="btn ghost" href="#reserve">Reserve for pickup in ' + esc(MM.CITY.name) + '</a></div><ul class="mm-ev-soon-list"><li><b>Try before you buy</b>Reserve your size and try it on in person.</li><li><b>Pay only if it fits</b>Nothing to pay until you are happy.</li><li><b>See every fabric</b>Touch the melifa and every other fabric yourself.</li></ul></div>'; }
      else { ev.innerHTML = up.map(function(x, k){ var d = new Date(x.date + "T12:00:00"), e2 = x.end && x.end > x.date ? new Date(x.end + "T12:00:00") : null;
        var days = Math.round((d - new Date(today() + "T12:00:00")) / 864e5), when = days <= 0 ? (e2 ? "Happening now" : "Today") : days === 1 ? "Tomorrow" : "In " + days + " days";
        var dayTxt = d.toLocaleDateString("en-US", {weekday: "long", month: "long", day: "numeric"}) + (e2 ? " – " + e2.toLocaleDateString("en-US", {weekday: "long", month: "long", day: "numeric"}) : "");
        var time = x.timeFrom ? x.timeFrom + (x.timeTo ? " – " + x.timeTo : "") : "";
        var addr = x.address || x.place || "", maps = addr ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((x.place && x.address ? x.place + ", " : "") + addr) : "";
        var who = x.store === "men" ? "Men's pieces" : x.store === "women" ? "Women's pieces" : "Men's and women's pieces";
        return '<article class="mm-ev2' + (k === 0 ? ' first' : '') + '">' +
          '<div class="mm-ev2-date"><span>' + MONTHS[d.getMonth()] + '</span><b>' + d.getDate() + (e2 ? '<small>–' + e2.getDate() + '</small>' : '') + '</b><em>' + esc(when) + '</em></div>' +
          '<div class="mm-ev2-body"><p class="eyebrow">We\'ll be there</p><h3>' + esc(x.name) + '</h3>' +
          '<ul class="mm-ev2-facts"><li><b>When</b>' + esc(dayTxt) + (time ? '<br>' + esc(time) : '') + '</li>' +
          (x.place || x.address ? '<li><b>Where</b>' + esc(x.place || "") + (x.address ? (x.place ? '<br>' : '') + esc(x.address) : '') + '</li>' : '') +
          (x.spot ? '<li><b>Find us</b>' + esc(x.spot) + '</li>' : '') +
          '<li><b>Bringing</b>' + esc(who) + (x.bring ? '<br>' + esc(x.bring) : '') + '</li></ul>' +
          (x.offer ? '<p class="mm-ev2-offer">' + esc(x.offer) + '</p>' : '') +
          (x.note ? '<p class="mm-ev2-note">' + esc(x.note) + '</p>' : '') +
          '<div class="mm-ev2-acts">' + (maps ? '<a class="btn" href="' + esc(maps) + '" target="_blank" rel="noopener">Get directions</a>' : '') +
          '<button class="btn ghost" type="button" data-ics="' + k + '">Add to calendar</button>' +
          '<a class="btn ghost" href="#reserve" data-ev-res="' + esc(x.name) + '">Reserve to try there</a>' +
          (x.link ? '<a class="mm-ev2-link" href="' + esc(x.link) + '" target="_blank" rel="noopener">Event page ↗</a>' : '') + '</div></div></article>'; }).join("");
        ev.querySelectorAll("[data-ics]").forEach(function(b){ b.addEventListener("click", function(){ var x = up[+b.getAttribute("data-ics")], dd = function(s){ return s.replace(/-/g, ""); };
          var endD = new Date((x.end && x.end > x.date ? x.end : x.date) + "T12:00:00"); endD.setDate(endD.getDate() + 1);
          var ics = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Mamounia//Find us//EN","BEGIN:VEVENT","UID:" + (x.id || x.date) + "@mamouniacollection.com","DTSTAMP:" + new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z","DTSTART;VALUE=DATE:" + dd(x.date),"DTEND;VALUE=DATE:" + dd(endD.toISOString().slice(0, 10)),"SUMMARY:Mamounia at " + x.name,"LOCATION:" + [x.place, x.address].filter(Boolean).join(", ").replace(/,/g, "\\,"),"DESCRIPTION:" + [x.timeFrom ? "Hours: " + x.timeFrom + (x.timeTo ? " - " + x.timeTo : "") : "", x.spot ? "Find us: " + x.spot : "", x.offer || ""].filter(Boolean).join(" | ").replace(/,/g, "\\,"),"END:VEVENT","END:VCALENDAR"].join("\r\n");
          var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([ics], {type: "text/calendar"})); a.download = "mamounia-" + x.date + ".ics"; document.body.appendChild(a); a.click(); a.remove(); }); });
        ev.querySelectorAll("[data-ev-res]").forEach(function(a){ a.addEventListener("click", function(){ var sel2 = $("[name=event]", ev.parentNode), want = a.getAttribute("data-ev-res"); if (sel2) Array.prototype.forEach.call(sel2.options, function(o, i){ if (o.textContent.indexOf(want) === 0) sel2.selectedIndex = i; }); }); });
      }
      if (sel) sel.innerHTML = up.map(function(x){ return '<option>' + esc(x.name + " · " + new Date(x.date + "T12:00:00").toLocaleDateString("en-US", {month: "short", day: "numeric"})) + '</option>'; }).join("") + '<option>Pickup in ' + esc(MM.CITY.name) + ' (we will text you a time)</option>';
    }
    if (MM.API) fetch(MM.API.replace(/\/$/, "") + "/api/public/events").then(function(r){ return r.json(); }).then(show).catch(function(){ show(MM.EVENTS); }); else show(MM.EVENTS);
    var rf = $("[data-reserve]");
    var rrows = $("[data-res-items]", rf);
    function resRow(item){
      if (rrows.children.length >= 4) return;
      var r = document.createElement("div"); r.className = "mm-member";
      r.innerHTML = '<select class="field" name="r_store" aria-label="Store"><option value="men">Men</option><option value="women">Women</option></select><select class="field" name="r_piece" aria-label="Piece"></select><select class="field" name="r_size" aria-label="Size">' + SIZES + '</select><button type="button" class="mm-x" aria-label="Remove">×</button>';
      var st = r.querySelector("[name=r_store]"), pc = r.querySelector("[name=r_piece]");
      st.value = item ? storeOf(item) : store; pc.innerHTML = productOptions(st.value, item);
      var sz = r.querySelector("[name=r_size]"), sizesOf = function(){ var x = findAny(pc.value), l = (x && x.sizes) || []; if (l.length) sz.innerHTML = '<option value="">Size</option>' + l.map(function(z){ return "<option>" + esc(z) + "</option>"; }).join("") + '<option value="Not sure">Not sure</option>'; else sz.innerHTML = SIZES; };
      sizesOf(); pc.addEventListener("change", sizesOf);
      st.addEventListener("change", function(){ pc.innerHTML = productOptions(st.value); sizesOf(); });
      r.querySelector(".mm-x").addEventListener("click", function(){ r.remove(); });
      rrows.appendChild(r);
    }
    resRow(params.get("item"));
    $("[data-res-add]", rf).addEventListener("click", function(){ resRow(); });
    wire(rf, "reserve", function(d){
      d.pieces = Array.prototype.map.call(rrows.children, function(r){ var x = findAny(r.querySelector("[name=r_piece]").value); return (x ? x.name : "") + " (" + (r.querySelector("[name=r_size]").value || "size?") + ")"; }).join("; ");
      delete d.r_store; delete d.r_piece; delete d.r_size;
    }, "res-done");
  }

  /* ---------- 7. Eid gifts ---------- */
  var gf = $("[data-gift]");
  if (gf) {
    var gp = $("[name=item]", gf), gst = $("[name=gstore]", gf);
    var gi = params.get("item"); gst.value = gi ? storeOf(gi) : store; gp.innerHTML = productOptions(gst.value, gi);
    gst.addEventListener("change", function(){ gp.innerHTML = productOptions(gst.value); });
    var lt = $("[name=lang]", gf), msg = $("[name=message]", gf);
    var ph = {English: "Eid Mubarak! Wishing you a blessed Eid.", Arabic: "عيد مبارك، وكل عام وأنتم بخير", Urdu: "عید مبارک! اللہ آپ کو خوش رکھے"};
    lt.addEventListener("change", function(){ msg.placeholder = ph[lt.value]; msg.dir = lt.value === "English" ? "ltr" : "rtl"; });
    wire(gf, "gift", function(d){ var x = findAny(d.item); d.item = x ? x.name : d.item; delete d.gstore; }, "gift-done");
  }

  /* ---------- search: a panel under the header with live results from both stores ---------- */
  var sBtn = document.querySelector('.icon-btn[aria-label="Search"]');
  if (sBtn) {
    var panel = document.createElement("div"); panel.className = "mm-search"; panel.hidden = true;
    panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Search");
    panel.innerHTML = '<div class="wrap"><form class="mm-s-form" role="search"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>' +
      '<input type="search" name="q" autocomplete="off" placeholder="Search djellabas, kaftans, colors, fabrics…" aria-label="Search"><button type="button" class="mm-s-x" aria-label="Close search">×</button></form>' +
      '<div class="mm-s-hints"><span>Try:</span>' + (store === "men" ? ["Djellaba", "Kaftan", "Melifa", "Summer", "White"] : ["Kaftan", "Abaya", "Kimono", "Crepe", "Winter"]).map(function(h){ return '<button type="button">' + h + '</button>'; }).join("") + '</div>' +
      '<div class="mm-s-res" aria-live="polite"></div></div>';
    document.querySelector(".site-header").appendChild(panel);
    var inp = panel.querySelector("input"), res = panel.querySelector(".mm-s-res");
    var CN = {men: "Men's", women: "Women's"};
    function match(p, qq){ var cs = CATS[storeOf(p.id)]; var hay = [p.name, cs[p.cat], (FABRICS[p.fabric] || {}).name, SEASONS[p.season], (p.colors || []).concat((p.variants || []).map(function(v){ return v.name; })).join(" "), p.note, p.badge].join(" ").toLowerCase();
      return qq.split(/\s+/).filter(Boolean).every(function(w){ return hay.indexOf(w.replace(/s$/, "")) > -1; }); }
    function runSearch(){
      var qq = inp.value.trim().toLowerCase(); if (!qq) { res.innerHTML = ""; return; }
      var mine = PRODUCTS[store].filter(function(p){ return !p.hidden && match(p, qq); });
      var other = store === "men" ? "women" : "men", theirs = PRODUCTS[other].filter(function(p){ return !p.hidden && match(p, qq); });
      var row = function(p){ var fp = firstPhoto(p), ph = fp ? '<img src="' + MM_IMG(fp) + '" alt="">' : '<span class="mm-s-ph"></span>';
        return '<a class="mm-s-item" href="product.html?id=' + p.id + '">' + ph + '<span><b>' + esc(p.name) + '</b><em>' + esc(CATS[storeOf(p.id)][p.cat]) + (p.price != null ? ' · $' + p.price : '') + '</em></span></a>'; };
      res.innerHTML = (mine.length ? '<div class="mm-s-grid">' + mine.slice(0, 6).map(row).join("") + '</div><a class="mm-s-all" href="shop.html?q=' + encodeURIComponent(inp.value.trim()) + '">' + (mine.length === 1 ? 'See it in the shop' : 'See all ' + mine.length + ' results') + ' →</a>'
        : '<p class="muted">Nothing in the ' + CN[store] + ' store for “' + esc(inp.value.trim()) + '”.</p>') +
        (theirs.length ? '<a class="mm-s-other" href="' + (/(men|women)-[a-z]+\.html/.test(location.pathname) ? other + '-shop.html?q=' : '../' + other + '/shop.html?q=') + encodeURIComponent(inp.value.trim()) + '">' + theirs.length + ' result' + (theirs.length > 1 ? "s" : "") + ' in the ' + CN[other] + ' store →</a>' : "");
    }
    function openS(){ panel.hidden = false; requestAnimationFrame(function(){ panel.classList.add("open"); }); inp.focus(); }
    function closeS(){ panel.classList.remove("open"); setTimeout(function(){ panel.hidden = true; }, 250); }
    sBtn.addEventListener("click", function(e){ e.preventDefault(); panel.hidden ? openS() : closeS(); });
    panel.querySelector(".mm-s-x").addEventListener("click", closeS);
    inp.addEventListener("input", runSearch);
    panel.querySelector("form").addEventListener("submit", function(e){ e.preventDefault(); if (inp.value.trim()) location.href = (document.querySelector(".mm-s-all") || {}).href || "shop.html?q=" + encodeURIComponent(inp.value.trim()); });
    panel.querySelectorAll(".mm-s-hints button").forEach(function(b){ b.addEventListener("click", function(){ inp.value = b.textContent; runSearch(); inp.focus(); }); });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !panel.hidden) closeS(); if (e.key === "/" && panel.hidden && !/INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName || "")) { e.preventDefault(); openS(); } });
    document.addEventListener("click", function(e){ if (!panel.hidden && !panel.contains(e.target) && !sBtn.contains(e.target)) closeS(); });
    var q0 = params.get("q"); if (q0 && document.querySelector("[data-grid]")) inp.value = q0;
  }

  /* ---------- home page: clear header over the hero until you scroll ---------- */
  var hdr = document.querySelector(".site-header"), hero = document.querySelector(".hero-video");
  if (hdr && hero && document.body.hasAttribute("data-home")) {
    document.body.classList.add("mm-overlay");
    hdr.querySelectorAll(".logo img").forEach(function(im){
      var lt = im.cloneNode(); lt.classList.add("lt"); lt.alt = ""; lt.src = im.getAttribute("src").replace(/\.png$/, "-light.png"); im.parentNode.appendChild(lt);
    });
    var ann = document.querySelector(".announce");
    var place = function(){
      var h = ann ? ann.offsetHeight : 0;
      hdr.style.setProperty("--hdr-top", Math.max(0, h - window.scrollY) + "px");
      hdr.classList.toggle("over", !hdr.classList.contains("compact"));
    };
    window.addEventListener("scroll", place, {passive: true}); window.addEventListener("resize", place); place();
    // Hovering the header keeps it clear. It turns white only while the Shop menu or search is open,
    // or while the pointer is on the bag (and while the side bag is open).
    var bagHover = false, nb = hdr.querySelector(".nav-btn"), bagA = hdr.querySelector('a.icon-btn[href$="cart.html"]');
    var sync = function(){
      var on = (nb && nb.getAttribute("aria-expanded") === "true") || !!hdr.querySelector(".mm-search.open") || bagHover || document.body.classList.contains("bag-open");
      hdr.classList.toggle("solid", on);
    };
    if (bagA) {
      bagA.addEventListener("mouseenter", function(){ bagHover = true; sync(); });
      bagA.addEventListener("mouseleave", function(){ bagHover = false; sync(); });
      bagA.addEventListener("focus", function(){ bagHover = true; sync(); });
      bagA.addEventListener("blur", function(){ bagHover = false; sync(); });
    }
    var mo = new MutationObserver(sync);
    if (nb) mo.observe(nb, {attributes: true, attributeFilter: ["aria-expanded"]});
    mo.observe(document.body, {attributes: true, attributeFilter: ["class"]});
    mo.observe(hdr, {subtree: true, attributes: true, attributeFilter: ["class"]});
    sync();
  }

  var swl = document.querySelector(".switch-store");
  if (swl) swl.style.setProperty("--other-ros", "url('" + "" + (store === "men" ? "women" : "men") + "-rosette-light.png')");

  /* ---------- look and feel: section ornaments, scroll reveal, cart count pop ---------- */
  document.querySelectorAll(".section-head h2, .row-head h2").forEach(function(h){
    if (h.parentNode.querySelector(".mm-rule")) return;
    var img = document.createElement("img"); img.className = "mm-rule"; img.alt = ""; img.setAttribute("aria-hidden", "true");
    var dark = h.closest(".dark, .nl-band, .line-card.dark");
    img.src = "" + store + "-rule" + (dark ? "-light" : "") + ".png";
    h.parentNode.insertBefore(img, h.nextSibling);
  });
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var targets = document.querySelectorAll(".section-head, .row-head, .gallery-grid > *, .cats-row > *, .occ-grid > *, .grid > .card, .mm-way, .lines > *, .seasons > *, .trust-item, .mm-ev, .line-card");
    if (targets.length) {
      document.documentElement.classList.add("mm-rv");
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, {rootMargin: "0px 0px -8% 0px", threshold: 0.08});
      targets.forEach(function(t, i){
        var r = t.getBoundingClientRect();
        if (r.top < innerHeight) { t.classList.add("rv", "in"); return; }   // already on screen: no hiding
        t.classList.add("rv"); var sib = t.parentNode ? Array.prototype.indexOf.call(t.parentNode.children, t) : 0;
        t.style.transitionDelay = Math.min(sib, 5) * 0.08 + "s"; io.observe(t);
      });
    }
  }
  var cc = document.querySelector(".cart-count"), last = cc ? cc.textContent : "";
  if (cc) new MutationObserver(function(){ if (cc.textContent !== last) { last = cc.textContent; cc.classList.remove("pop"); void cc.offsetWidth; cc.classList.add("pop"); } }).observe(cc, {childList: true, characterData: true, subtree: true});

  /* ---------- 9. Piece tag page ---------- */
  var pc = $("[data-piece]");
  if (pc) {
    var id = params.get("id"), x = findAny(id) || items[0], xs = storeOf(x.id), f = FABRICS[x.fabric] || {name: ""};
    $("[data-piece-name]").textContent = x.name;
    $("[data-piece-meta]").textContent = CATS[xs][x.cat] + (f.name ? " · " + f.name : "") + " · Made in " + (x.origin || "Morocco");
    if (firstPhoto(x)) $("[data-piece-photo]").outerHTML = '<img class="pimg" src="' + MM_IMG(firstPhoto(x)) + '" alt="' + esc(x.name) + '">'; else $("[data-piece-photo]").textContent = "Photo · " + x.name;
    var care = {
      en: ["Hand wash cold with mild soap.", "Dry flat, out of direct sun.", "Iron on low, inside out.", "Store folded; heavy pieces stretch on a hanger."],
      ar: ["اغسل يدويًا بماء بارد وصابون لطيف.", "جففه مفرودًا بعيدًا عن الشمس المباشرة.", "اكوِه على حرارة منخفضة من الداخل.", "احفظه مطويًا، فالقطع الثقيلة تتمدد على العلاقة."],
      ur: ["ہلکے صابن اور ٹھنڈے پانی میں ہاتھ سے دھوئیں۔", "سیدھا پھیلا کر، دھوپ سے دور سکھائیں۔", "اندر کی طرف سے ہلکی آنچ پر استری کریں۔", "تہہ کر کے رکھیں، بھاری کپڑے ہینگر پر کھنچ جاتے ہیں۔"]
    };
    // the same care as the Care guide: what the admin's Fabrics page says for this fabric
    var fcare = String((((window.MM_FINFO || {})[xs] || {})[x.fabric] || {}).care || "").split("·").map(function(t){ t = t.trim(); return t.charAt(0).toUpperCase() + t.slice(1); }).filter(Boolean);
    if (fcare.length) { fcare.push("Keep pieces on a hanger in a breathable cover, away from sun and damp."); care.en = fcare; }
    function careOf(l){ if (!fcare.length || l === "en" || !window.mmT) return fcare.length ? fcare : care[l];
      return fcare.map(function(t){ var o = mmT(t, l); return o === t ? mmT(t.charAt(0).toLowerCase() + t.slice(1), l) : o; }); }
    var tabs = $("[data-care-tabs]"), list = $("[data-care]");
    function careIn(l){ list.innerHTML = careOf(l).map(function(s){ return "<li>" + esc(s) + "</li>"; }).join(""); list.dir = l === "en" ? "ltr" : "rtl"; list.setAttribute("data-no-i18n", "");
      tabs.querySelectorAll("button").forEach(function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-l") === l ? "true" : "false"); }); }
    tabs.addEventListener("click", function(e){ var b = e.target.closest("button"); if (b) careIn(b.getAttribute("data-l")); });
    careIn("en");
    var ff = $("[data-fit]");
    var fz = ff && ff.querySelector("select[name=size]"); if (fz && x.sizes && x.sizes.length) fz.innerHTML = '<option value="">Choose</option>' + x.sizes.map(function(z){ return "<option>" + esc(z) + "</option>"; }).join("");
    wire(ff, "fit", function(d){ d.piece = x.name; }, "fit-done");
    var ig = $("[data-ig]"); if (ig) { if (MM.INSTAGRAM && MM.INSTAGRAM.indexOf("[") < 0) ig.href = MM.INSTAGRAM; else ig.style.display = "none"; }
  }
})();

/* Moroccan touch: a small gold Arabic word above section titles */
(function(){
  var W = ["أناقة","أصالة","صنعة","تراث","جمال","بركة","كرم"];
  function run(){
    var n = 0;
    document.querySelectorAll(".section-head").forEach(function(h){
      if (h.querySelector(".mm-ar")) { n++; return; }
      var s = document.createElement("span"); s.className = "mm-ar"; s.setAttribute("aria-hidden","true");
      s.textContent = W[n++ % W.length]; h.insertBefore(s, h.firstChild);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run); else run();
  setTimeout(run, 1500);
})();

/* Empty categories stay on the site and say "Coming soon" */
(function(){
  function run(){
    if (typeof PRODUCTS === "undefined") return;
    var st = document.body.getAttribute("data-store"); if (!st || !PRODUCTS[st]) return;
    var list = PRODUCTS[st].filter(function(p){ return !p.hidden; });
    document.querySelectorAll('a.mtile[href*="cat="], a.gtile[href*="cat="]').forEach(function(a){
      var m = a.getAttribute("href").match(/cat=([^&#]+)/); if (!m) return; m[1] = decodeURIComponent(m[1]);
      var has = list.some(function(p){ return p.cat === m[1]; });
      var em = a.querySelector(".mt-label em"); if (!em) return;
      if (!has) { em.textContent = "Coming soon"; a.classList.add("mm-soon"); } else a.classList.remove("mm-soon");
    });
  }
  window.addEventListener("load", function(){ run(); setTimeout(run, 1500); setTimeout(run, 4000); });
})();

/* Collection header: a gold Moroccan word that follows the chosen garment or season */
(function(){
  var ar = document.querySelector("[data-coll-ar]"); if (!ar) return;
  var W = {djellaba: "جلابة", kaftan: "قفطان", kimono: "كيمونو", abaya: "عباية", jabador: "جابادور", gandoura: /men-/.test(location.pathname) && !/women-/.test(location.pathname) ? "قفطان" : "قندورة", jacket: "جاكيت", "three-piece-jabador": "جبادور", summer: "صيف", winter: "شتاء"};
  function set(){ var c = document.querySelector('input[name="cat"]:checked:not([data-all])'), s = document.querySelector('input[name="season"]:checked');
    var k = (c && c.value) || (s && s.value) || ""; ar.textContent = W[k] || "أناقة"; }
  document.addEventListener("change", function(e){ if (e.target && /^(cat|season)$/.test(e.target.name)) setTimeout(set, 30); });
  window.addEventListener("load", set); setTimeout(set, 600);
})();

/* Corner arches: a few more of the zellige corner pieces, every other section, so they are spread evenly (not on every section) */
(function(){
  var src = document.querySelector(".z-frame > svg.zc.tl"); if (!src) return;
  var box = src.parentNode, set = ["tl", "tr", "bl", "br"].map(function(k){ return box.querySelector(":scope > svg.zc." + k); }).filter(Boolean);
  if (set.length < 4) return;
  var prevHad = true;   // the top photo counts as "decorated", so the first section after it stays plain
  document.querySelectorAll("main > section").forEach(function(sec){
    if (/\b(hero|trust|dark|page-head|coll-head)\b/.test(sec.className) || sec.hasAttribute("hidden") || sec.offsetHeight < 260) return;
    var has = !!sec.querySelector(":scope > svg.zc");
    if (!has && !prevHad) {
      sec.classList.add("z-frame", "mm-zx");
      set.forEach(function(s){ sec.insertBefore(s.cloneNode(true), sec.firstChild); });
      has = true;
    }
    prevHad = has;
  });
})();

/* Footer: how customers can pay (matches what is turned on in Stripe), as small card logos */
(function(){
  var bar = document.querySelector(".site-footer .copy"); if (!bar || bar.querySelector(".mm-pay")) return;
  var L = {"Visa": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#fff\"/><text x=\"24\" y=\"20\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"13\" font-weight=\"900\" font-style=\"italic\" fill=\"#1A1F71\" letter-spacing=\"-.3\">VISA</text></svg>", "Mastercard": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#fff\"/><circle cx=\"19.5\" cy=\"15\" r=\"8\" fill=\"#EB001B\"/><circle cx=\"28.5\" cy=\"15\" r=\"8\" fill=\"#F79E1B\"/><path d=\"M24 8.4a8 8 0 0 1 0 13.2 8 8 0 0 1 0-13.2z\" fill=\"#FF5F00\"/></svg>", "American Express": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#1F72CD\"/><text x=\"24\" y=\"14\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"7\" font-weight=\"900\" fill=\"#fff\" letter-spacing=\".4\">AMERICAN</text><text x=\"24\" y=\"22\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"7\" font-weight=\"900\" fill=\"#fff\" letter-spacing=\".4\">EXPRESS</text></svg>", "Discover": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#fff\"/><text x=\"23.2\" y=\"18.4\" text-anchor=\"end\" direction=\"ltr\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"7.2\" font-weight=\"700\" fill=\"#231F20\">DISC</text><circle cx=\"27.2\" cy=\"15.8\" r=\"3.4\" fill=\"#F48120\"/><text x=\"31\" y=\"18.4\" direction=\"ltr\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"7.2\" font-weight=\"700\" fill=\"#231F20\">VER</text></svg>", "Apple Pay": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#000\"/><path fill=\"#fff\" d=\"M15.3 10.6c.5-.6.8-1.4.7-2.2-.7 0-1.6.5-2.1 1.1-.5.5-.9 1.4-.8 2.1.8.1 1.6-.4 2.2-1zm.7 1.2c-1.2-.1-2.2.7-2.7.7-.6 0-1.4-.6-2.3-.6-1.2 0-2.3.7-2.9 1.8-1.2 2.1-.3 5.3.9 7 .6.8 1.3 1.8 2.2 1.7.9 0 1.2-.6 2.3-.6s1.4.6 2.3.6c1 0 1.6-.9 2.1-1.7.7-1 1-1.9 1-1.9s-1.9-.8-2-3c0-1.9 1.5-2.7 1.6-2.8-.9-1.3-2.3-1.4-2.5-1.4z\"/><text x=\"31\" y=\"19.5\" text-anchor=\"middle\" font-family=\"-apple-system,Helvetica,Arial,sans-serif\" font-size=\"10\" font-weight=\"500\" fill=\"#fff\">Pay</text></svg>", "Google Pay": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#fff\"/><path d=\"M17.6 15.2c0-.5 0-.9-.1-1.3H12v2.5h3.2a2.7 2.7 0 0 1-1.2 1.8v1.5h1.9c1.1-1 1.7-2.5 1.7-4.5z\" fill=\"#4285F4\"/><path d=\"M12 20.9c1.6 0 3-.5 3.9-1.4l-1.9-1.5c-.5.4-1.2.6-2 .6-1.6 0-2.9-1-3.3-2.4H6.7v1.5A5.9 5.9 0 0 0 12 20.9z\" fill=\"#34A853\"/><path d=\"M8.7 16.2a3.5 3.5 0 0 1 0-2.3v-1.5H6.7a5.9 5.9 0 0 0 0 5.3z\" fill=\"#FBBC04\"/><path d=\"M12 11.5c.9 0 1.6.3 2.2.9l1.7-1.7A5.9 5.9 0 0 0 6.7 12.4l2 1.5c.4-1.4 1.7-2.4 3.3-2.4z\" fill=\"#EA4335\"/><text x=\"30.5\" y=\"19.5\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"10\" font-weight=\"500\" fill=\"#5F6368\">Pay</text></svg>", "Amazon Pay": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#fff\"/><text x=\"24\" y=\"15\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"8.6\" font-weight=\"700\" fill=\"#232F3E\">amazon</text><path d=\"M14.5 18.2c5.5 3 13.5 3 19 0\" fill=\"none\" stroke=\"#FF9900\" stroke-width=\"1.5\" stroke-linecap=\"round\"/><path d=\"M31.6 17.3l2.2.7-.6 2.2\" fill=\"none\" stroke=\"#FF9900\" stroke-width=\"1.3\" stroke-linecap=\"round\"/><text x=\"24\" y=\"26.4\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"5.6\" font-weight=\"700\" fill=\"#232F3E\">pay</text></svg>", "Cash App Pay": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#00D64F\"/><text x=\"24\" y=\"21\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"15\" font-weight=\"900\" fill=\"#fff\">$</text></svg>", "Link": "<svg viewBox=\"0 0 48 30\"><rect width=\"48\" height=\"30\" rx=\"3\" fill=\"#00D66F\"/><text x=\"24\" y=\"19.5\" text-anchor=\"middle\" font-family=\"Arial,Helvetica,sans-serif\" font-size=\"11\" font-weight=\"700\" fill=\"#011E0F\">link</text></svg>"};
  var d = document.createElement("span"); d.className = "mm-pay"; d.setAttribute("role", "list"); d.setAttribute("aria-label", "We accept: " + Object.keys(L).join(", "));
  d.innerHTML = '<em>Secure payment</em>' + Object.keys(L).map(function(k){ return '<i role="listitem" title="' + k + '">' + L[k].replace("<svg ", '<svg aria-label="' + k + '" ') + '</i>'; }).join("");
  var kids = bar.children; if (kids.length > 1) bar.insertBefore(d, kids[kids.length - 1]); else bar.appendChild(d);
})();

/* "Draped in Heritage" under the logo in the footer (both stores) */
(function(){
  var lg = document.querySelector(".site-footer .foot-logo"); if (!lg || document.querySelector(".foot-tag")) return;
  var t = document.createElement("span"); t.className = "foot-tag"; t.textContent = "Draped in Heritage";
  // logo and words in one column, so the words sit exactly centered under the logo
  var w = document.createElement("div"); w.className = "foot-brandcol"; lg.parentNode.insertBefore(w, lg); w.appendChild(lg); w.appendChild(t);
})();

/* WhatsApp: a small round button in the corner, only once the WhatsApp link is filled in the admin */
(function(){
  var tries = 0;
  (function wait(){
    var T = window.MM_TOKENS; if (!T) { if (tries++ < 40) setTimeout(wait, 250); return; }
    var link = T["[WHATSAPP LINK]"] || ""; if (!/^https?:\/\//.test(link)) return;
    document.querySelectorAll("a[data-wa]").forEach(function(x){ x.href = link; x.target = "_blank"; x.rel = "noopener"; x.style.display = ""; });
    if (document.querySelector(".mm-wa")) return;
    var a = document.createElement("a"); a.className = "mm-wa"; a.href = link; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", "Message us on WhatsApp");
    a.innerHTML = '<svg viewBox="0 0 32 32" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.3 19.4L3 29l6.8-1.8A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-4 1 1.1-3.9-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.4 14.4 0 0 0 5.5 4.9c2 .9 2.8.9 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.5z"/></svg>';
    document.body.appendChild(a);
  })();
})();

/* Phones: a sticky "Add to bag" bar on product pages once the real button scrolls away */
(function(){
  var pp = document.querySelector("[data-product]"); if (!pp) return;
  var real, bar, mo;
  function setup(){
    real = pp.querySelector("[data-add]"); if (!real) return false;
    bar = document.createElement("div"); bar.className = "mm-stick"; bar.setAttribute("aria-hidden", "true");
    bar.innerHTML = '<div class="mm-stick-t"><b></b><span></span></div><button type="button" class="btn" tabindex="-1"></button>';
    document.body.appendChild(bar);
    var bt = bar.querySelector("button");
    function sync(){
      real = pp.querySelector("[data-add]") || real;
      var h = pp.querySelector("h1"), pr = pp.querySelector("[data-price], .price");
      bar.querySelector("b").textContent = h ? h.textContent : ""; var sp = bar.querySelector("span"), sh = pr ? Array.prototype.filter.call(pr.childNodes, function(n){ return !(n.classList && n.classList.contains("mm-deal")); }).map(function(n){ return n.nodeName === "S" ? "<s>" + n.textContent + "</s>" : n.textContent.replace(/</g, "&lt;"); }).join("").trim() : ""; if (sp.innerHTML !== sh) sp.innerHTML = sh;
      bt.textContent = real.textContent; bt.disabled = real.disabled;
    }
    sync(); mo = new MutationObserver(sync); mo.observe(pp, {subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["disabled"]});
    bt.addEventListener("click", function(){
      // no size picked yet: take them to the size buttons; otherwise add straight away
      var need = pp.querySelector(".sizes, [data-sizes]");
      real.click();
      if (need && !document.body.classList.contains("bag-open")) real.scrollIntoView({block: "center", behavior: "smooth"});
    });
    function onScroll(){ var r = (pp.querySelector("[data-add]") || real).getBoundingClientRect(), ft = document.querySelector(".site-footer .copy"), nearEnd = ft && ft.getBoundingClientRect().top < innerHeight, off = r.bottom < 0 && r.height > 0 && !nearEnd; bar.classList.toggle("on", off); bar.setAttribute("aria-hidden", off ? "false" : "true"); }
    addEventListener("scroll", onScroll, {passive: true}); onScroll();
    return true;
  }
  var n = 0; (function wait(){ if (!setup() && n++ < 40) setTimeout(wait, 250); })();
})();

/* Track your order page */
(function(){
  var box = document.querySelector(".mm-track"); if (!box) return;
  var API = String(window.MM_API || "").replace(/\/$/, ""), f = box.querySelector(".mm-tr-form"), out = box.querySelector(".mm-tr-out"), err = f.querySelector(".mm-err");
  var esc = function(v){ return String(v == null ? "" : v).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]; }); };
  function show(j){
    var steps = [["Order placed", j.placed ? new Date(j.placed).toLocaleDateString(undefined, {month: "long", day: "numeric"}) : ""],
      [j.preorder ? "Being made for you" : "Being prepared", j.preorder ? String(j.preorder).replace(/^PRE-ORDER:\s*/, "") : "We check, press and pack your pieces."],
      [j.local ? "Out for delivery" : j.pickup ? "Ready for pickup" : "Shipped", j.tracking ? esc(j.carrier) + " " + esc(j.tracking) + (j.carrierStatus ? " · " + esc(j.carrierStatus) : "") : ""],
      [j.pickup ? "Picked up" : "Delivered", j.delivered || ""]];
    out.innerHTML = '<div class="mm-tr-card"><span class="eyebrow">Order #' + esc(j.no) + '</span><h2>' + esc(steps[j.step][0]) + '</h2>' +
      '<ol class="mm-tr-steps">' + steps.map(function(s, i){ return '<li class="' + (i < j.step ? "past" : i === j.step ? "now" : "") + '"><span class="dot"></span><b>' + esc(s[0]) + '</b>' + (s[1] && i <= j.step ? '<small>' + s[1] + '</small>' : "") + '</li>'; }).join("") + '</ol>' +
      (j.carrierUrl ? '<a class="btn ghost" href="' + esc(j.carrierUrl) + '" target="_blank" rel="noopener">See it on the ' + esc(j.carrier) + ' website</a>' : "") +
      (j.items && j.items.length ? '<div class="mm-tr-items"><span class="eyebrow">In this order</span><ul>' + j.items.map(function(it){ return '<li>' + esc(it.name) + (it.size ? ', size ' + esc(it.size) : '') + (it.color ? ', ' + esc(it.color) : '') + (it.qty > 1 ? ' × ' + it.qty : '') + '</li>'; }).join("") + '</ul></div>' : "") + '</div>';
    out.hidden = false; f.hidden = true;
  }
  function ask(body){
    err.textContent = ""; var b = f.querySelector("button"); b.disabled = true; b.textContent = "Checking…";
    fetch(API + "/api/public/track", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify(body)})
      .then(function(r){ return r.json().then(function(j){ return {ok: r.ok, j: j}; }); })
      .then(function(r){ if (!r.ok) { err.textContent = r.j.error || "We couldn't find that order."; f.hidden = false; out.hidden = true; } else show(r.j); })
      .catch(function(){ err.textContent = "We couldn't check right now. Please try again in a minute."; f.hidden = false; })
      .then(function(){ b.disabled = false; b.textContent = "Track my order"; });
  }
  f.addEventListener("submit", function(e){ e.preventDefault(); var no = f.no.value.trim(), em = f.email.value.trim(); if (!no || !em) { err.textContent = "Type your order number and your email."; return; } ask({no: no, email: em}); });
  var q = new URLSearchParams(location.search); if (q.get("o")) { f.no.value = q.get("o"); if (q.get("k")) { f.hidden = true; ask({no: q.get("o"), k: q.get("k")}); } }
})();

/* Gift card (on the gift pages) */
(function(){
  var box = document.querySelector(".mm-gc"); if (!box) return;
  var f = box.querySelector("form"), err = f.querySelector(".mm-err"), other = f.querySelector(".mm-gc-other input"), amt = 100;
  var show = function(){ f.querySelector("[data-gc-total]").textContent = "$" + amt; box.querySelector(".mm-gc-amt").textContent = "$" + amt; };
  f.querySelectorAll(".mm-gc-amts button").forEach(function(b){ b.addEventListener("click", function(){ f.querySelectorAll(".mm-gc-amts button").forEach(function(x){ x.classList.remove("on"); }); b.classList.add("on"); other.value = ""; amt = +b.dataset.a; show(); }); });
  other.addEventListener("input", function(){ var v = Math.round(+other.value || 0); if (v) { f.querySelectorAll(".mm-gc-amts button").forEach(function(x){ x.classList.remove("on"); }); amt = v; show(); } });
  var d = f.sendOn; if (d) d.min = new Date().toISOString().slice(0, 10);
  if (/[?&]gift=sent/.test(location.search)) { f.innerHTML = '<span class="eyebrow">Gift card</span><h2>Thank you, it\'s on its way</h2><p class="muted">We emailed the gift card' + "" + '. You also get a receipt from us by email.</p>'; box.scrollIntoView(); return; }
  f.addEventListener("submit", function(e){
    e.preventDefault(); err.textContent = "";
    if (!(amt >= 25 && amt <= 1000)) { err.textContent = "Pick an amount between $25 and $1,000."; return; }
    if (!f.toName.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.toEmail.value.trim())) { err.textContent = "Type their name and email."; return; }
    if (!f.from.value.trim()) { err.textContent = "Type your name, so they know who it's from."; return; }
    var b = f.querySelector("button[type=submit]"); b.disabled = true;
    fetch(String(window.MM_API || "").replace(/\/$/, "") + "/api/public/giftcard", {method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({store: box.dataset.store, amount: amt, toName: f.toName.value, toEmail: f.toEmail.value, message: f.message.value, from: f.from.value, sendOn: f.sendOn.value})})
      .then(function(r){ return r.json().then(function(j){ return {ok: r.ok, j: j}; }); })
      .then(function(r){ if (r.ok && r.j.url) location.href = r.j.url; else { err.textContent = r.j.error || "Couldn't start the payment."; b.disabled = false; } })
      .catch(function(){ err.textContent = "Couldn't connect. Please try again."; b.disabled = false; });
  });
})();

/* Wishlist: a heart on every piece; saved pieces open from the heart in the header (kept on this device) */
(function(){
  var store = document.body.getAttribute("data-store"); if (!store) return;
  var KEY = "mm-wish-" + store, HEART = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 8 3.6 4.5 7.1 4.5c2 0 3.6 1.1 4.9 2.9 1.3-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.5 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" fill="var(--wf,none)" stroke="currentColor" stroke-width="1.6"/></svg>';
  function get(){ try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch(e){ return []; } }
  function put(l){ try { localStorage.setItem(KEY, JSON.stringify(l)); } catch(e){} paint(); }
  function has(id){ return get().indexOf(id) > -1; }
  function toggle(id){ var l = get(), i = l.indexOf(id); if (i > -1) l.splice(i, 1); else l.unshift(id); put(l.slice(0, 60)); }
  function esc(v){ return String(v == null ? "" : v).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]; }); }
  function paint(){
    var l = get();
    document.querySelectorAll(".wl-btn").forEach(function(b){ var on = l.indexOf(b.dataset.wl) > -1; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    var n = document.querySelector(".wl-head em"), t = l.length ? String(l.length) : ""; if (n && n.textContent !== t) n.textContent = t;
    if (panel && !panel.hidden) fill();
  }
  // hearts on product cards
  function addHearts(root){
    (root || document).querySelectorAll(".card[data-pid] .img").forEach(function(im){
      if (im.querySelector(".wl-btn")) return; var id = im.parentNode.getAttribute("data-pid");
      var b = document.createElement("span"); b.className = "wl-btn"; b.dataset.wl = id; b.setAttribute("role", "button"); b.tabIndex = 0; b.setAttribute("aria-label", "Save to wishlist"); b.innerHTML = HEART;
      im.appendChild(b);
    });
    paint();
  }
  document.addEventListener("click", function(e){
    var b = e.target.closest && e.target.closest(".wl-btn"); if (!b) return;
    e.preventDefault(); e.stopPropagation(); toggle(b.dataset.wl);
    b.classList.add("pop"); setTimeout(function(){ b.classList.remove("pop"); }, 400);
  }, true);
  var wlRaf = 0; new MutationObserver(function(){ if (!wlRaf) wlRaf = requestAnimationFrame(function(){ wlRaf = 0; if (document.querySelector(".card[data-pid] .img:not(:has(.wl-btn))")) addHearts(); }); }).observe(document.body, {childList: true, subtree: true});
  // product page: a "Save" button under Add to bag
  var pid = new URLSearchParams(location.search).get("id");
  if (pid && document.querySelector("[data-product]")) {
    (function wait(n){ var add = document.querySelector("[data-product] [data-add]"); if (!add) { if (n < 40) setTimeout(function(){ wait(n + 1); }, 250); return; }
      if (document.querySelector(".wl-save")) return;
      var s = document.createElement("button"); s.type = "button"; s.className = "btn ghost wl-btn wl-save"; s.dataset.wl = pid; s.innerHTML = HEART + '<span>Save to wishlist</span>';
      add.parentNode.insertBefore(s, add.nextSibling); paint();
      new MutationObserver(function(){ var t = s.querySelector("span"); if (t) t.textContent = s.classList.contains("on") ? "Saved" : "Save to wishlist"; }).observe(s, {attributes: true, attributeFilter: ["class"]});
    })(0);
  }
  // header heart + panel
  var bagLink = document.querySelector('.icon-btn[aria-label="Shopping bag"]'), panel = null;
  if (bagLink) {
    var h = document.createElement("button"); h.type = "button"; h.className = "icon-btn wl-head"; h.setAttribute("aria-label", "Wishlist"); h.innerHTML = HEART + "<em></em>";
    bagLink.parentNode.insertBefore(h, bagLink);
    h.addEventListener("click", function(){ open(); });
  }
  function fill(){
    var all = ((window.PRODUCTS || {})[store] || []), l = get().map(function(id){ return all.filter(function(p){ return p.id === id && !p.hidden; })[0]; }).filter(Boolean);
    var body = panel.querySelector(".wl-body");
    body.innerHTML = l.length ? '<ul class="wl-list">' + l.map(function(p){ var ph = (((p.variants || [])[0] || {}).photos || [])[0] || (p.photos || [])[0];
      return '<li><a href="' + store + '-product.html?id=' + encodeURIComponent(p.id) + '">' + (ph ? '<img src="' + esc(window.MM_IMG(ph)) + '" alt="">' : '<span class="ph"></span>') + '<span><b>' + esc(p.name) + '</b><small>' + (p.price ? "$" + (+p.price).toFixed(2).replace(/\.00$/, "") : "") + (p.soldOut ? " · Out of stock" : "") + '</small></span></a><button type="button" class="wl-x" data-wlx="' + esc(p.id) + '" aria-label="Remove">×</button></li>'; }).join("") + '</ul>'
      : '<p class="wl-empty">Tap the heart on any piece to save it here.</p>';
  }
  function open(){
    if (!panel) {
      panel = document.createElement("div"); panel.className = "wl-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Wishlist");
      panel.innerHTML = '<div class="wl-shade" data-wlc></div><aside><div class="wl-top"><h2>Wishlist</h2><button type="button" class="wl-close" data-wlc aria-label="Close">×</button></div><div class="wl-body"></div></aside>';
      document.body.appendChild(panel);
      panel.addEventListener("click", function(e){ if (e.target.closest("[data-wlc]")) close(); var x = e.target.closest("[data-wlx]"); if (x) toggle(x.dataset.wlx); });
      document.addEventListener("keydown", function(e){ if (e.key === "Escape" && !panel.hidden) close(); });
    }
    fill(); panel.hidden = false; requestAnimationFrame(function(){ panel.classList.add("open"); });
  }
  function close(){ panel.classList.remove("open"); setTimeout(function(){ panel.hidden = true; }, 300); }
  addHearts();
})();

/* No jump when the header gets smaller while scrolling: the space it gives up is kept, so the page doesn't move */
(function(){
  var hdr = document.querySelector(".site-header"); if (!hdr) return;
  var full = 0, was = hdr.classList.contains("compact");
  function measureFull(){ if (!hdr.classList.contains("compact")) full = hdr.offsetHeight; }
  measureFull(); addEventListener("resize", function(){ if (!hdr.classList.contains("compact")) { hdr.style.marginBottom = ""; measureFull(); } });
  new MutationObserver(function(){
    var now = hdr.classList.contains("compact"); if (now === was) return; was = now;
    if (!now) { hdr.style.marginBottom = ""; requestAnimationFrame(measureFull); return; }
    if (!full) return;
    var fit = function(){ var d = full - hdr.offsetHeight; hdr.style.marginBottom = d > 0 ? d + "px" : ""; };
    fit(); var n = 0, t = setInterval(function(){ fit(); if (++n > 10) clearInterval(t); }, 40);   // follows the shrinking animation
  }).observe(hdr, {attributes: true, attributeFilter: ["class"]});
})();

/* Visitor count for the admin (no cookies, nothing personal): page views, pieces looked at, adds to bag, checkouts.
   Open any page with ?notrack once on your own phone or computer so your own visits aren't counted (?track to undo). */
(function(){
  try {
    var q = location.search;
    if (/[?&]notrack\b/.test(q)) localStorage.setItem("mm-notrack", "1");
    if (/[?&]track\b/.test(q)) localStorage.removeItem("mm-notrack");
    if (localStorage.getItem("mm-notrack") || navigator.webdriver) return;
  } catch (e) {}
  var API = String(window.MM_API || "").replace(/\/$/, ""); if (!API) return;
  var v; try { v = localStorage.getItem("mm-vid"); if (!v) { v = Math.random().toString(36).slice(2) + Date.now().toString(36); localStorage.setItem("mm-vid", v); } } catch (e) { v = "anon" + Math.random().toString(36).slice(2); }
  var st = document.body.getAttribute("data-store") || "", m = matchMedia("(max-width:760px)").matches ? 1 : 0;
  var ref = ""; try { var rh = document.referrer ? new URL(document.referrer).hostname : ""; if (rh && rh !== location.hostname) ref = rh; } catch (e) {}
  function send(t, id){
    var body = JSON.stringify({t: t, v: v, st: st, id: id || "", p: location.pathname, r: t === "view" ? ref : "", m: m});
    try { if (navigator.sendBeacon && navigator.sendBeacon(API + "/api/public/hit", new Blob([body], {type: "text/plain"}))) return; } catch (e) {}
    try { fetch(API + "/api/public/hit", {method: "POST", body: body, keepalive: true, headers: {"Content-Type": "text/plain"}}); } catch (e) {}
  }
  var pid = document.querySelector("[data-product]") ? new URLSearchParams(location.search).get("id") : "";
  send("view", pid);
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("[data-product] [data-add], [data-qadd]");
    if (a && !a.disabled) { var qid = a.closest("[data-qv-id]"); send("add", pid || (qid && qid.getAttribute("data-qv-id")) || ""); }
    if (e.target.closest && e.target.closest("[data-checkout], .bag-go[href*='checkout']")) send("checkout");
  }, true);
})();

/* ---------- Website looks: Ramadan, Eid, Eid al-Adha, winter, summer, weddings, sale, opening ----------
   Chosen in the admin (Website → Website look). "Automatic" follows the Islamic calendar and the seasons.
   Each look recolors the whole site (background, buttons, top bar, page tops, footer), adds a zellige border under the menu,
   a greeting in Moroccan calligraphy on the home photo and a full-width "edit" band under it. */
(function(){
  var S = window.MM_SETTINGS || {}, pick = S.site_theme || "classic";
  var q = new URLSearchParams(location.search).get("look"); if (q) pick = q;   // ?look=ramadan to preview a look
  var st = document.body.getAttribute("data-store") || "women", men = st === "men";
  var LOOKS = {
    ramadan: {ar: "رمضان كريم", eye: "Ramadan Kareem", art: "moon", c: ["#0F1830", "#C9A24A", "#E9DFC4"],
      band: {k: "The Ramadan edit", h: "Dressed for taraweeh, iftar and the nights in between", p: "Soft, modest pieces for the blessed month, in the fabrics you'll reach for every evening.", a: ["Shop the Ramadan edit", "-shop.html"], b: ["Gift cards", "-gift.html"]}},
    eid: {ar: "عيد مبارك", eye: "Eid Mubarak", art: "rosette", c: ["#0A3326", "#D4AF5A", "#F3E7C4"],
      band: {k: "The Eid edit", h: "Your Eid outfit, ready to ship", p: men ? "Djellabas, kaftans and jabadors for prayer, family and the whole day." : "Kaftans, djellabas and sets for the morning prayer, the family visits and the photos.", a: ["Shop for Eid", "-shop.html"], b: ["Gift cards", "-gift.html"]}},
    adha: {ar: "عيد الأضحى مبارك", eye: "Eid al-Adha Mubarak", art: "door", c: ["#163A33", "#C7A25A", "#E3ECE6"],
      band: {k: "For the blessed days", h: "Pieces for Eid al-Adha", p: "Elegant, comfortable and modest, for the prayer, the gatherings and the long days with family.", a: ["Shop the collection", "-shop.html"], b: ["Gift cards", "-gift.html"]}},
    winter: {ar: "دفء الشتاء", eye: "The winter edit", art: "star16", c: [men ? "#082A1F" : "#3E1426", "#C08A4A", "#EADBC8"],
      band: {k: "Djellaba season", h: "Warm layers for cold days", p: men ? "Heavy melifa, tweed and hebba: thick, soft fabrics that keep you warm." : "Melifa, velour and faux suede: soft, heavy fabrics that keep you warm and modest.", a: ["Shop winter", "-shop.html"], b: ["Our fabrics", "-fabrics.html"]}},
    summer: {ar: "صيف", eye: "The summer edit", art: "sun", c: ["#8A4626", "#E0A15E", "#FBF1E1"],
      band: {k: "Light & breathable", h: "Easy pieces for warm days", p: men ? "Sousdi, Sha'ra and light melifa that breathe in the summer heat and still look polished." : "Light crepe that breathes in the summer heat and still looks polished.", a: ["Shop summer", "-shop.html"], b: ["Care guide", "-care.html"]}},
    wedding: {ar: "مبروك", eye: men ? "Wedding season" : "Wedding & henna season", art: "henna", c: ["#5E2A36", "#C9A24A", "#F7E6E3"],
      band: {k: men ? "Weddings" : "Weddings & henna nights", h: men ? "Dressed for the celebration" : "Weddings, henna nights and walimas", p: men ? "Jabadors, three pieces and djellabas for the groom, his family and the guests." : "Kaftans and djellabas for the henna night, the wedding and the walima.", a: ["Shop the collection", "-shop.html"], b: ["Design your own", "-custom.html"]}},
    sale: {ar: "تخفيضات", eye: "The sale is on", art: "pct", c: ["#5A1212", "#F0C9A8", "#FBE9E4"],
      band: {k: "Limited time", h: S.sale_text || "The sale is on", p: S.sale_code ? "Use code " + S.sale_code + " at checkout. While stock lasts." : "Selected pieces, while stock lasts.", a: ["Shop the sale", S.sale_link === "clearance" ? "-clearance.html" : "-shop.html"], b: ["See clearance", "-clearance.html"]}},
    opening: {ar: "مرحبا بكم", eye: "Now open", art: "door", c: ["#17110C", "#D4AF5A", "#F3E9D2"],
      band: {k: "Grand opening", h: S.opening_text || "Welcome to Mamounia", p: "Moroccan djellabas, kaftans and jabadors, shipped from the U.S. Thank you for being here from the start.", a: ["Shop the collection", "-shop.html"], b: ["Find us at events", "-events.html"]}}
  };
  var key = pick;
  if (pick === "auto") key = "classic";   // never automatic: only the look chosen in the admin is shown
  if (!LOOKS[key]) return;
  var L = LOOKS[key], html = document.documentElement, C = L.c;
  html.classList.add("th", "th-" + key); html.setAttribute("data-look", key);
  var esc = function(v){ return String(v == null ? "" : v).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;"}[c]; }); };
  var enc = function(svg){ return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")'; };
  // zellige border: a chain of 8-point stars in the look's colors (under the menu, above the footer)
  var star8 = function(cx, cy, r){ var d = ""; for (var i = 0; i < 16; i++) { var a = Math.PI * i / 8, rr = i % 2 ? r * .62 : r; d += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(2) + " " + (cy + rr * Math.sin(a)).toFixed(2); } return d + "Z"; };
  html.style.setProperty("--th-strip", enc('<svg xmlns="http://www.w3.org/2000/svg" width="36" height="14" viewBox="0 0 36 14"><rect width="36" height="14" fill="' + C[0] + '"/><path d="M0 1.2H36M0 12.8H36" stroke="' + C[1] + '" stroke-width=".8"/><path d="' + star8(18, 7, 4.6) + '" fill="' + C[1] + '"/><circle cx="18" cy="7" r="1.5" fill="' + C[0] + '"/><path d="M0 7h5M31 7h5" stroke="' + C[1] + '" stroke-width=".8"/><circle cx="0" cy="7" r="1.6" fill="' + C[1] + '"/><circle cx="36" cy="7" r="1.6" fill="' + C[1] + '"/></svg>'));
  // page-top pattern: an 8-point star lattice in the look's gold (replaces the pink/green zellige while a look is on)
  html.style.setProperty("--th-pat", enc('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 80 80"><g fill="none" stroke="' + C[1] + '" stroke-width="1"><rect x="22" y="22" width="36" height="36"/><rect x="22" y="22" width="36" height="36" transform="rotate(45 40 40)"/><circle cx="40" cy="40" r="9"/><path d="M0 0l14 14M80 0L66 14M0 80l14-14M80 80L66 66M40 0v8M40 80v-8M0 40h8M80 40h-8"/></g><g fill="' + C[1] + '"><circle cx="0" cy="0" r="2.2"/><circle cx="80" cy="0" r="2.2"/><circle cx="0" cy="80" r="2.2"/><circle cx="80" cy="80" r="2.2"/></g></svg>'));
  // big line-art ornament for the home photo and the band
  function rosette(n, r1, r2){ var d = ""; for (var i = 0; i < n * 2; i++) { var a = Math.PI * i / n - Math.PI / 2, rr = i % 2 ? r2 : r1; d += (i ? "L" : "M") + (100 + rr * Math.cos(a)).toFixed(1) + " " + (100 + rr * Math.sin(a)).toFixed(1); } return d + "Z"; }
  function petals(n, r, w){ var g = ""; for (var i = 0; i < n; i++) g += '<ellipse cx="100" cy="' + (100 - r) + '" rx="' + w + '" ry="' + (r * .55) + '" transform="rotate(' + (360 / n * i) + ' 100 100)"/>'; return g; }
  var ART = {
    moon: '<path d="M128 34a68 68 0 1 0 0 132a56 56 0 1 1 0-132z"/><path d="' + star8(150, 58, 9).replace(/(\d+\.\d+) (\d+\.\d+)/g, function(m){ return m; }) + '"/><path d="M60 0v26M86 0v14"/><g transform="translate(51 26)"><path d="M9 0l6 6H3z"/><path d="M3 6h12l4 14-4 14H3L-1 20z"/><path d="M9 9v22M1 20h16"/><path d="M5 34h8l-4 6z"/></g><g transform="translate(77 14) scale(.8)"><path d="M9 0l6 6H3z"/><path d="M3 6h12l4 14-4 14H3L-1 20z"/><path d="M9 9v22M1 20h16"/><path d="M5 34h8l-4 6z"/></g><circle cx="168" cy="98" r="2"/><circle cx="40" cy="150" r="1.6"/><circle cx="162" cy="146" r="1.4"/>',
    rosette: '<circle cx="100" cy="100" r="86"/><circle cx="100" cy="100" r="78"/><path d="' + rosette(8, 70, 40) + '"/><path d="' + rosette(8, 52, 30) + '"/><rect x="58" y="58" width="84" height="84" transform="rotate(22.5 100 100)"/><rect x="58" y="58" width="84" height="84" transform="rotate(67.5 100 100)"/><circle cx="100" cy="100" r="16"/><path d="' + star8(100, 100, 9) + '"/>',
    door: '<path d="M40 190V92a60 60 0 0 1 120 0v98"/><path d="M52 190V96a48 48 0 0 1 96 0v94"/><path d="' + star8(100, 96, 22) + '"/><circle cx="100" cy="96" r="8"/><path d="M28 190h144"/><path d="M100 150v40M76 160h48"/>',
    star16: '<circle cx="100" cy="100" r="88"/><path d="' + rosette(16, 80, 56) + '"/><path d="' + rosette(8, 56, 30) + '"/><circle cx="100" cy="100" r="22"/><path d="' + star8(100, 100, 13) + '"/>',
    sun: '<circle cx="100" cy="100" r="34"/><circle cx="100" cy="100" r="26"/><path d="' + rosette(16, 86, 46) + '"/><path d="' + star8(100, 100, 12) + '"/>',
    henna: '<g>' + petals(12, 70, 10) + '</g><g>' + petals(8, 44, 9) + '</g><circle cx="100" cy="100" r="16"/><circle cx="100" cy="100" r="88"/>' + (function(){ var g = ""; for (var i = 0; i < 24; i++) { var a = Math.PI * i / 12; g += '<circle cx="' + (100 + 82 * Math.cos(a)).toFixed(1) + '" cy="' + (100 + 82 * Math.sin(a)).toFixed(1) + '" r="2"/>'; } return g; })(),
    pct: '<path d="M40 190V92a60 60 0 0 1 120 0v98"/><circle cx="80" cy="96" r="12"/><circle cx="120" cy="148" r="12"/><path d="M130 82L70 162"/><path d="M28 190h144"/>'
  };
  function artSvg(cls){ return '<svg class="' + cls + '" viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true">' + ART[L.art] + '</svg>'; }
  html.style.setProperty("--th-dark", C[0]); html.style.setProperty("--th-gold", C[1]); html.style.setProperty("--th-light", C[2]);
  function home(){
    var hero = document.querySelector(".hero");
    if (hero && !hero.querySelector(".th-greet")) {
      var copy = hero.querySelector(".hero-copy");
      if (copy) { var g = document.createElement("div"); g.className = "th-greet"; g.innerHTML = '<span class="th-ar" lang="ar">' + esc(L.ar) + '</span><span class="th-eye">' + esc(L.eye) + '</span>'; copy.insertBefore(g, copy.firstChild); }
      var o = document.createElement("div"); o.className = "th-heroart"; o.innerHTML = artSvg(""); hero.appendChild(o);
    }
    var trust = document.querySelector(".trust");
    if (trust && !document.querySelector(".th-band")) {
      var B = L.band, band = document.createElement("section"); band.className = "th-band";
      var occFor = {ramadan: "ramadan", eid: "eidfitr", adha: "eidadha", wedding: "weddings"}[key];
      var collOn = (S.coll_on || {})[occFor] && typeof PRODUCTS !== "undefined" && (PRODUCTS[document.body.getAttribute("data-store")] || []).some(function(p){ return !p.hidden && (p.occ || []).indexOf(occFor) > -1; });
      if (occFor && collOn) B = Object.assign({}, B, {a: [B.a[0], "-shop.html?occ=" + occFor]});
      band.innerHTML = '<div class="wrap th-band-in"><div class="th-band-art">' + artSvg("") + '</div><div class="th-band-txt"><span class="th-band-ar" lang="ar">' + esc(L.ar) + '</span><span class="th-band-k">' + esc(B.k) + '</span><h2>' + esc(B.h) + '</h2><p>' + esc(B.p) + '</p><div class="btn-row"><a class="btn th-b-main" href="' + st + B.a[1] + '">' + esc(B.a[0]) + '</a><a class="btn th-b-ghost" href="' + st + B.b[1] + '">' + esc(B.b[0]) + '</a></div></div></div>';
      trust.parentNode.insertBefore(band, trust);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", home); else home();
  // sale / opening take over the top bar (same height, nothing moves)
  if (key === "sale" || key === "opening") {
    var txt = key === "sale" ? (S.sale_text || "The sale is on") : (S.opening_text || "We're open. Welcome to Mamounia");
    var code = key === "sale" && S.sale_code ? ' · code <b>' + esc(S.sale_code) + '</b>' : "";
    var href = st + (key === "sale" && S.sale_link === "clearance" ? "-clearance.html" : "-shop.html");
    var annRow = document.querySelector(".announce .ann-row > span");
    if (annRow) annRow.innerHTML = '<span class="mm-season">' + esc(txt) + code + '</span> <a class="mm-season-cta" href="' + href + '">Shop now →</a>';
  }
})();

/* size guide in / cm switch (inches by default, remembered) */
(function(){
  function apply(u){document.querySelectorAll(".mm-sg").forEach(function(g){g.classList.toggle("u-is-in",u==="in");g.classList.toggle("u-is-cm",u==="cm");g.querySelectorAll(".mm-unit button").forEach(function(b){b.setAttribute("aria-pressed",b.dataset.u===u?"true":"false")})})}
  var u="in";try{u=localStorage.getItem("mm-unit")||"in"}catch(e){}
  function init(){apply(u)}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
  document.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".mm-unit button");if(!b)return;u=b.dataset.u;try{localStorage.setItem("mm-unit",u)}catch(e){}apply(u)});
})();

/* ===== Collections in the Shop menu: only the ones turned on in the admin that have pieces (never automatic) ===== */
(function(){
  var store = document.body.getAttribute("data-store"); if (!store) return;
  var NAMES = {ramadan: "The Ramadan edit", eidfitr: "Eid al-Fitr collection", eidadha: "Eid al-Adha collection", weddings: "Weddings", henna: "Henna nights", everyday: "Everyday", spring: "Spring collection", fall: "Fall collection"};
  var on = ((window.MM_SETTINGS || {}).coll_on) || {};
  var has = function(k){ return typeof PRODUCTS !== "undefined" && (PRODUCTS[store] || []).some(function(p){ return !p.hidden && (p.occ || []).indexOf(k) > -1; }); };
  window.mmCollOn = function(k){ if (k === "henna" && store === "men") return false; return !!on[k] && has(k); };
  var col = Array.prototype.filter.call(document.querySelectorAll(".mega .mcol"), function(c){ var h = c.querySelector("strong"); return h && /collections/i.test(h.textContent); })[0];
  if (!col || col.querySelector(".mm-coll-link")) return;
  var after = col.querySelector('a[href$="-shop.html"]');
  Object.keys(NAMES).filter(window.mmCollOn).reverse().forEach(function(k){
    var a = document.createElement("a"); a.className = "mm-coll-link"; a.href = store + "-shop.html?occ=" + k; a.textContent = NAMES[k];
    if (after && after.nextSibling) col.insertBefore(a, after.nextSibling); else col.appendChild(a);
  });
})();

/* ===== Contact page: the message goes to the admin's Requests and to the shop's email ===== */
(function(){
  var box = document.querySelector(".mm-contact"); if (!box) return;
  var f = box.querySelector(".mm-ct-form"), done = box.querySelector(".mm-ct-done"), err = box.querySelector(".mm-err");
  var ord = box.querySelector(".mm-ct-order"), no = box.querySelector(".mm-ct-no");
  var q = new URLSearchParams(location.search).get("topic");
  if (q) f.querySelectorAll('input[name="topic"]').forEach(function(r){ if (r.value.toLowerCase().indexOf(q.toLowerCase()) === 0 || (q === "order" && r.value === "My order")) r.checked = true; });
  function topic(){ var r = f.querySelector('input[name="topic"]:checked'); return r ? r.value : "General question"; }
  function show(){ var t = topic(); ord.hidden = t !== "My order"; no.hidden = !(t === "My order" || t === "A problem"); }
  f.addEventListener("change", show); show();
  f.addEventListener("submit", function(e){
    e.preventDefault(); err.textContent = "";
    var fd = {}; new FormData(f).forEach(function(v, k){ if (typeof v === "string" && v.trim()) fd[k] = v.trim(); });
    var T = window.mmT || function(x){ return x; };
    if (!fd.name || !fd.email || !fd.message) { err.textContent = T("Please fill in your name, email and message."); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fd.email)) { err.textContent = T("Please check your email address."); return; }
    var btn = f.querySelector("button[type=submit]"); btn.disabled = true;
    (window.mmSend ? window.mmSend("contact", fd) : Promise.resolve({ok: true})).then(function(r){
      btn.disabled = false;
      if (r && r.ok) { f.hidden = true; done.hidden = false; done.scrollIntoView({block: "center", behavior: "smooth"}); }
      else err.textContent = (r && r.error) || T("We couldn't send that. Please try again.");
    });
  });
})();

/* ===== Moving top bar: short messages that slide to the right and loop. Wording comes from the admin (one message per line) ===== */
(function(){
  var DEF = "We're open\nOpening discounts for men and women\n{shipping}";
  function init(){
    var S = window.MM_SETTINGS || {}, st = document.body.getAttribute("data-store"), bar = document.querySelector(".announce"), box = document.querySelector(".announce .ann-row > span");
    if (!st || !box || S.strip_on === false) return;
    var esc = function(t){ return String(t).replace(/[&<>"]/g, function(c){ return {"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"}[c]; }); };
    var over = String(S.free_ship_over || "99").replace(/[^\d.]/g, "") || "99";
    var list = String(S.strip_text == null || !String(S.strip_text).trim() ? DEF : S.strip_text).split("\n").map(function(t){ return t.trim(); }).filter(Boolean)
      .map(function(t){ return t.replace("{shipping}", "Free US shipping over $" + over + ", or on qualifying orders."); });
    if (document.documentElement.classList.contains("th-sale") && S.sale_text) list.unshift(S.sale_text);   // the sale look keeps its own message, first in line
    if (!list.length) return;
    var one = list.map(function(t){ return '<span class="mm-ms"><bdi>' + esc(t) + '</bdi></span>'; }).join("");
    box.className = "mm-strip";
    box.innerHTML = '<a class="mm-mq" href="' + st + '-shop.html"><span class="mm-mh">' + one + '</span></a>';
    bar.classList.add("has-strip"); setTimeout(function(){ window.dispatchEvent(new Event("scroll")); }, 0);   // the clear header re-measures the bar
    var mq = box.firstChild, last = "";
    // two identical halves, each wider than the bar: when the first has slid across, the loop starts again without a jump
    function fit(){
      var h = mq.querySelector(".mm-mh"), w = box.clientWidth; if (!w) return;
      var set = 0; Array.prototype.slice.call(h.children, 0, list.length).forEach(function(x){ set += x.getBoundingClientRect().width; }); if (!set) return;
      var n = Math.max(1, Math.ceil(w / set)), half = Math.round(n * set), sig = n + "|" + half; if (sig === last) return; last = sig;
      while (h.children.length > n * list.length) h.removeChild(h.lastChild);
      while (h.children.length < n * list.length) { var c = h.children[h.children.length % list.length].cloneNode(true); c.setAttribute("aria-hidden", "true"); h.appendChild(c); }
      while (mq.children.length > 1) mq.removeChild(mq.lastChild);
      var d = h.cloneNode(true); d.setAttribute("aria-hidden", "true"); mq.appendChild(d);
      mq.style.setProperty("--mq", (half / 45).toFixed(1) + "s"); mq.classList.add("go");
    }
    fit(); var t; function later(){ clearTimeout(t); t = setTimeout(fit, 150); }
    window.addEventListener("resize", later);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(later);
    new MutationObserver(function(){ setTimeout(later, 400); }).observe(document.documentElement, {attributes: true, attributeFilter: ["lang", "dir"]});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
