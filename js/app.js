/* =========================================================
   Zenith landing — install hub behaviour
   - No innerHTML / eval / inline handlers. DOM built with
     createElement + textContent only.
   - No cart, order, or checkout logic exists in this file.
   ========================================================= */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var WEB_APP_URL = "https://zenith-app.primecodes.workers.dev";
  var SUPPORT_EMAIL = "zenithsupport.help@gmail.com";

  /* -------------------------------------------------------
     MEDIA MANIFEST
     Images live locally under assets/collections/ and
     assets/catalog/ (relative paths, static-host friendly).
     The search terms below still feed the on-page search index.
     ------------------------------------------------------- */
  var MEDIA_SEARCH_QUERIES = Object.freeze({
    ankara:     ["african ankara fashion editorial", "ankara print dress studio portrait", "wax print fabric menswear editorial"],
    hats:       ["wool fedora cap studio", "luxury fedora hat dark background", "minimal baseball cap product shot"],
    suits:      ["mens tailored burgundy suit studio", "bespoke suit jacket detail dark", "double breasted blazer editorial"],
    scents:     ["minimalist perfume bottle dark", "luxury fragrance bottle studio lighting", "perfume bottle burgundy backdrop"],
    timepieces: ["luxury wristwatch dark background", "mens watch macro leather strap", "minimal analog watch studio"],
    footwear:   ["leather chelsea boots minimal", "oxford dress shoes dark studio", "luxury loafers product shot"],
    bags:       ["structured leather tote bag", "leather handbag studio minimal", "luxury leather briefcase dark"]
  });

  // Local asset paths only. Anything else falls back to the CSS tone frame.
  var SAFE_MEDIA_PATH = /^assets\/(?:collections|catalog)\/[a-z0-9\-]+\.(?:jpe?g|png|webp|avif)$/;

  /* -------------------------------------------------------
     CONTENT (static, authored — not user input)
     img/alt/focus: local image, its alt text, and object-position
     ------------------------------------------------------- */
  var COLLECTIONS = [
    { id: "ankara",     name: "Ankara Specials",       layout: "hero", toneA: "#b0482a", toneB: "#3d0914",
      img: "assets/collections/ankara-specials.jpg", focus: "center 12%",
      alt: "Man in a bold Ankara print shirt and cap carrying a patterned tote",
      desc: "Bold wax-print pieces cut with modern tailoring. Statement looks for weddings, owambe and everyday edge." },
    { id: "suits",      name: "Suits",                 layout: "wide", toneA: "#8C1D35", toneB: "#1a0308",
      img: "assets/collections/suits.jpg", focus: "center 58%",
      alt: "Mannequin dressed in a dark tailored suit",
      desc: "Sharp tailoring in rich tones, from single-breasted classics to double-breasted evening cuts." },
    { id: "timepieces", name: "Timepieces / Watches",  layout: "",     toneA: "#6b5a3a", toneB: "#14100a",
      img: "assets/collections/timepieces-watches.jpg", focus: "center 60%",
      alt: "Dark-dial wristwatch with a red second hand",
      desc: "Considered watches that finish a look, from minimal dials to bolder statement pieces." },
    { id: "scents",     name: "Scents / Perfumes",     layout: "",     toneA: "#7a2a4a", toneB: "#1b0a12",
      img: "assets/collections/scents-perfumes.jpg", focus: "center 55%",
      alt: "Square perfume bottle under green light",
      desc: "Signature fragrances, from warm evening blends to fresh daytime notes." },
    { id: "footwear",   name: "Footwear / Shoes",      layout: "",     toneA: "#5a3322", toneB: "#120805",
      img: "assets/collections/footwear-shoes.jpg", focus: "center",
      alt: "Pair of embellished slingback heels on display",
      desc: "Chelsea boots, loafers and dress shoes built to carry the outfit." },
    { id: "hats",       name: "Hats & Caps",           layout: "",     toneA: "#4a3b33", toneB: "#100c0a",
      img: "assets/collections/hats-and-caps.jpg", focus: "center 65%",
      alt: "Row of embroidered baseball caps",
      desc: "Fedoras, caps and structured headwear to top off the silhouette." },
    { id: "bags",       name: "Bags",                  layout: "wide", toneA: "#6E1226", toneB: "#160408",
      img: "assets/collections/bags.jpg", focus: "center 68%",
      alt: "Colourful tote bags lined up on a boutique table",
      desc: "Structured leather totes, carry-alls and everyday bags with a clean finish." }
  ];

  var PREVIEW_ITEMS = [
    { id: "p-suit",   name: "Burgundy Tailored Suit",  cat: "suits",
      img: "assets/catalog/burgundy-tailored-suit.jpg", focus: "center 30%",
      alt: "Man adjusting the cuff of a burgundy tailored suit",
      desc: "A two-piece in deep burgundy with peak lapels. See sizes and details in the app." },
    { id: "p-ankara", name: "Ankara Statement Shirt",  cat: "ankara",
      img: "assets/catalog/ankara-statement-shirt.jpg", focus: "center 25%",
      alt: "Woman wearing a brown Ankara print statement top",
      desc: "Wax-print shirt with a relaxed, modern cut." },
    { id: "p-watch",  name: "Dark Dial Timepiece",     cat: "timepieces",
      img: "assets/catalog/dark-dial-timepiece.jpg", focus: "center 60%",
      alt: "Minimal dark-dial wristwatch",
      desc: "Minimal dial on a leather strap." },
    { id: "p-scent",  name: "Evening Eau de Parfum",   cat: "scents",
      img: "assets/catalog/evening-eau-de-parfum.jpg", focus: "center 45%",
      alt: "Clear glass perfume bottle resting on blue silk",
      desc: "A warm, long-wearing evening scent." },
    { id: "p-boots",  name: "Leather Chelsea Boots",   cat: "footwear",
      img: "assets/catalog/leather-chelsea-boots.jpg", focus: "center",
      alt: "Pair of tan suede Chelsea boots",
      desc: "Clean-lined Chelsea boots in polished leather." },
    { id: "p-tote",   name: "Structured Leather Tote", cat: "bags",
      img: "assets/catalog/structured-leather-tote.jpg", focus: "center",
      alt: "Structured dark leather tote with tan handles",
      desc: "Everyday tote with a firm, structured shape." }
  ];

  var SECTIONS = [
    { label: "Get the Zenith App",      target: "#install",  keywords: "install download apk android app get" },
    { label: "Android install guide",   target: "#install",  keywords: "android apk unknown sources guide steps", tab: "tab-android" },
    { label: "iOS install guide",       target: "#install",  keywords: "ios iphone safari home screen add guide", tab: "tab-ios" },
    { label: "10% Christmas Offer",     target: "#festive",  keywords: "festive offer discount promo code 10 notify christmas xmas" },
    { label: "Why Zenith (features)",   target: "#features", keywords: "paystack checkout receipts supabase auth sign in install features" },
    { label: "Catalog preview",         target: "#preview",  keywords: "preview catalog looks pieces" }
  ];

  var collectionById = {};
  COLLECTIONS.forEach(function (c) { collectionById[c.id] = c; });

  /* -------------------------------------------------------
     HELPERS
     ------------------------------------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = String(text);
    return node;
  }

  // Paint a media frame: CSS tones always; local <img> on top only if path is safe AND loads.
  // item = { img, alt, focus } (collection or preview piece); collection supplies tones.
  function paintMedia(frame, collection, item, eager) {
    item = item || collection;
    frame.style.setProperty("--tone-a", collection.toneA);
    frame.style.setProperty("--tone-b", collection.toneB);
    frame.setAttribute("data-media-key", collection.id);

    var glyph = el("span", "media-glyph", collection.name.charAt(0));
    glyph.setAttribute("aria-hidden", "true");
    frame.appendChild(glyph);

    var src = item.img;
    if (typeof src === "string" && SAFE_MEDIA_PATH.test(src) && src.indexOf("..") === -1) {
      var img = el("img", "media-img");
      img.alt = item.alt || "";
      img.decoding = "async";
      if (!eager) img.loading = "lazy";
      if (item.focus) img.style.setProperty("--focus", item.focus);
      img.addEventListener("load", function () { frame.classList.add("has-image"); });
      img.addEventListener("error", function () { if (img.parentNode) img.parentNode.removeChild(img); });
      img.src = src;
      if (img.complete && img.naturalWidth) frame.classList.add("has-image");
      frame.appendChild(img);
    }
  }

  /* -------------------------------------------------------
     LEGAL DOCS — placeholder summaries shown in the legal dialog.
     Replace with your final policies (or link to real pages).
     Each entry: title + list of [heading, paragraph] pairs.
     ------------------------------------------------------- */
  var LEGAL_DOCS = {
    privacy: { title: "Privacy Policy", sections: [
      ["What we collect", "When you create a Zenith account we store the details you give us, such as your name, email, delivery address and order history."],
      ["How we use it", "Your details are used to run your account, process and deliver orders, send receipts and, if you opt in, share offers. We do not sell your personal data."],
      ["Payments", "Card payments are handled by Paystack inside the app. Zenith does not see or store your full card details."],
      ["Your choices", "You can ask us to update or delete your account data at any time by contacting support."]
    ] },
    terms: { title: "Terms of Service", sections: [
      ["Using Zenith", "By using the Zenith app or web app you agree to use it lawfully and to keep your account details secure."],
      ["Orders and pricing", "Prices, availability and offers are shown in the app at checkout and may change. An order is confirmed once payment succeeds."],
      ["Accounts", "We may suspend accounts that are used for fraud or abuse."],
      ["Changes", "We may update these terms. The current version will always be available from this page and inside the app."]
    ] },
    returns: { title: "Returns & Delivery", sections: [
      ["Delivery", "Delivery options, fees and estimated timelines are shown at checkout before you pay."],
      ["Tracking", "Order updates and your digital receipt are available in your Zenith account."],
      ["Returns", "If an item arrives damaged, incorrect or not as described, contact support with your order number and photos so we can arrange a return or exchange."],
      ["Condition", "Returned items should be unworn, unwashed and in their original packaging with tags attached."]
    ] },
    refunds: { title: "Refund Policy", sections: [
      ["Eligibility", "Refunds are available for approved returns and for orders we are unable to fulfil."],
      ["How refunds are paid", "Approved refunds go back to the original payment method through Paystack."],
      ["Timing", "Once a refund is approved, processing times depend on your bank or card provider."],
      ["Need help?", "Reach out to support with your order number and we will guide you through it."]
    ] }
  };

  /* -------------------------------------------------------
     RENDER — collections bento + preview rail
     ------------------------------------------------------- */
  function renderCollections() {
    var host = $("[data-collections]");
    if (!host) return;
    COLLECTIONS.forEach(function (c) {
      var tile = el("button", "tile card reveal" + (c.layout ? " tile--" + c.layout : ""));
      tile.type = "button";
      tile.setAttribute("role", "listitem");
      tile.setAttribute("aria-label", "Preview " + c.name);
      tile.setAttribute("data-collection", c.id);

      var media = el("div", "media");
      paintMedia(media, c);

      var label = el("span", "tile-label");
      label.appendChild(el("span", "tile-name", c.name));
      var arrow = el("span", "tile-arrow", "↗");
      arrow.setAttribute("aria-hidden", "true");
      label.appendChild(arrow);

      tile.appendChild(media);
      tile.appendChild(label);
      tile.addEventListener("click", function () {
        openPreview({ kicker: "Collection", title: c.name, desc: c.desc, collection: c, item: c });
      });
      host.appendChild(tile);
    });
  }

  function renderPreview() {
    var host = $("[data-preview]");
    if (!host) return;
    PREVIEW_ITEMS.forEach(function (p) {
      var c = collectionById[p.cat];
      var card = el("button", "piece card reveal");
      card.type = "button";
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label", "Preview " + p.name);

      var media = el("div", "media");
      paintMedia(media, c, p);

      var body = el("span", "piece-body");
      body.appendChild(el("span", "piece-cat", c.name));
      body.appendChild(el("span", "piece-name", p.name));
      body.appendChild(el("span", "piece-hint", "Tap to preview"));

      card.appendChild(media);
      card.appendChild(body);
      card.addEventListener("click", function () {
        openPreview({ kicker: c.name, title: p.name, desc: p.desc, collection: c, item: p });
      });
      host.appendChild(card);
    });
  }

  /* -------------------------------------------------------
     DIALOGS — read-only preview + search
     ------------------------------------------------------- */
  var previewDialog = $("[data-preview-dialog]");
  var searchDialog = $("[data-search-dialog]");
  var legalDialog = $("[data-legal-dialog]");
  var ALL_DIALOGS = [previewDialog, searchDialog, legalDialog];

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  // Scroll lock while any modal is open
  function syncScrollLock() {
    var anyOpen = ALL_DIALOGS.some(function (d) { return d && d.open; });
    document.documentElement.classList.toggle("is-locked", anyOpen);
  }

  function openDialog(d) {
    if (!d) return;
    d.classList.remove("is-closing");
    if (typeof d.showModal === "function") { if (!d.open) d.showModal(); }
    else d.setAttribute("open", "");
    syncScrollLock();
  }

  // Animated close: play the exit animation, then actually close.
  // instant = skip the animation (e.g. before navigating to an anchor).
  function closeDialog(d, instant) {
    if (!d || !d.open) return;
    function finish() {
      d.classList.remove("is-closing");
      if (typeof d.close === "function") d.close();
      else d.removeAttribute("open");
      syncScrollLock();
    }
    if (instant || prefersReducedMotion()) { finish(); return; }
    if (d.classList.contains("is-closing")) return;
    d.classList.add("is-closing");
    var done = false;
    function once() { if (done) return; done = true; d.removeEventListener("animationend", onEnd); finish(); }
    function onEnd(e) { if (e.target === d) once(); }
    d.addEventListener("animationend", onEnd);
    setTimeout(once, 400); // safety net if animationend never fires
  }

  function openPreview(data) {
    if (!previewDialog) return;
    $("[data-pv-kicker]", previewDialog).textContent = data.kicker;
    $("[data-pv-title]", previewDialog).textContent = data.title;
    $("[data-pv-desc]", previewDialog).textContent = data.desc;

    var oldMedia = $("[data-pv-media]", previewDialog);
    var media = el("div", "pv-media media");
    media.setAttribute("data-pv-media", "");
    paintMedia(media, data.collection, data.item, true);
    oldMedia.parentNode.replaceChild(media, oldMedia);

    openDialog(previewDialog);
    var closeBtn = $(".pv-close", previewDialog);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  // Legal dialog: build content with textContent only (no innerHTML)
  function openLegal(key) {
    var doc = LEGAL_DOCS[key];
    if (!legalDialog || !doc) return;
    $("[data-legal-title]", legalDialog).textContent = doc.title;
    var host = $("[data-legal-content]", legalDialog);
    while (host.firstChild) host.removeChild(host.firstChild);
    doc.sections.forEach(function (s) {
      host.appendChild(el("h3", "", s[0]));
      host.appendChild(el("p", "", s[1]));
    });
    legalDialog.scrollTop = 0;
    openDialog(legalDialog);
    var closeBtn = $(".legal-close", legalDialog);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }

  function initDialogs() {
    $$("[data-close-dialog]").forEach(function (btn) {
      btn.addEventListener("click", function () { closeDialog(btn.closest("dialog")); });
    });
    $$("[data-legal]").forEach(function (btn) {
      btn.addEventListener("click", function () { openLegal(btn.getAttribute("data-legal")); });
    });
    ALL_DIALOGS.forEach(function (d) {
      if (!d) return;
      // Click on backdrop closes
      d.addEventListener("click", function (e) { if (e.target === d) closeDialog(d); });
      // Escape: route through the animated close
      d.addEventListener("cancel", function (e) { e.preventDefault(); closeDialog(d); });
      // Any other close path (form method=dialog, browser) still releases the lock
      d.addEventListener("close", function () { d.classList.remove("is-closing"); syncScrollLock(); });
    });
    var pvInstall = $("[data-pv-install]");
    if (pvInstall) pvInstall.addEventListener("click", function (e) {
      // Unlock scroll before jumping to #install
      e.preventDefault();
      closeDialog(previewDialog, true);
      var target = $("#install");
      if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    });
  }

  /* -------------------------------------------------------
     SEARCH — filters collections/info, never opens a cart
     ------------------------------------------------------- */
  function normalise(q) {
    return String(q || "")
      .slice(0, 60)
      .replace(/[^\p{L}\p{N}\s&%\-]/gu, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function buildIndex() {
    var items = [];
    COLLECTIONS.forEach(function (c) {
      items.push({ type: "Collection", label: c.name, hay: (c.name + " " + c.desc + " " + MEDIA_SEARCH_QUERIES[c.id].join(" ")).toLowerCase(),
        run: function () { openPreview({ kicker: "Collection", title: c.name, desc: c.desc, collection: c, item: c }); } });
    });
    PREVIEW_ITEMS.forEach(function (p) {
      var c = collectionById[p.cat];
      items.push({ type: "Preview", label: p.name, hay: (p.name + " " + c.name + " " + p.desc).toLowerCase(),
        run: function () { openPreview({ kicker: c.name, title: p.name, desc: p.desc, collection: c, item: p }); } });
    });
    SECTIONS.forEach(function (s) {
      items.push({ type: "Info", label: s.label, hay: (s.label + " " + s.keywords).toLowerCase(),
        run: function () {
          if (s.tab) selectTab(document.getElementById(s.tab));
          var target = $(s.target);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        } });
    });
    return items;
  }

  function initSearch() {
    var input = $("[data-search-input]");
    var list = $("[data-search-results]");
    if (!searchDialog || !input || !list) return;
    var index = buildIndex();

    function render(q) {
      while (list.firstChild) list.removeChild(list.firstChild);
      var terms = normalise(q).split(" ").filter(Boolean);
      var hits = index.filter(function (it) {
        return terms.every(function (t) { return it.hay.indexOf(t) !== -1; });
      });
      if (!hits.length) {
        var empty = el("li", "search-empty", "No match. Try “suits”, “install” or “festive”.");
        list.appendChild(empty);
        return;
      }
      hits.forEach(function (it) {
        var li = el("li");
        var b = el("button");
        b.type = "button";
        b.appendChild(el("span", "", it.label));
        b.appendChild(el("span", "res-type", it.type));
        b.addEventListener("click", function () {
          closeDialog(searchDialog, true);
          it.run();
        });
        li.appendChild(b);
        list.appendChild(li);
      });
    }

    function open() {
      input.value = "";
      render("");
      openDialog(searchDialog);
      input.focus();
    }

    $$("[data-open-search]").forEach(function (b) { b.addEventListener("click", open); });
    input.addEventListener("input", function () { render(input.value); });
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter") {
        var first = $("button", list);
        if (first) { e.preventDefault(); first.click(); }
      }
    });
    document.addEventListener("keydown", function (e) {
      var typing = /^(INPUT|TEXTAREA|SELECT)$/.test((e.target && e.target.tagName) || "");
      if ((e.key === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        open();
      }
    });
  }

  /* -------------------------------------------------------
     INSTALL TABS (mobile); both panels shown on desktop via CSS
     ------------------------------------------------------- */
  function selectTab(tab) {
    if (!tab) return;
    $$('[role="tab"]').forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
  }

  function initTabs() {
    var tabs = $$('[role="tab"]');
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { selectTab(t); });
      t.addEventListener("keydown", function (e) {
        var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!dir) return;
        var next = tabs[(i + dir + tabs.length) % tabs.length];
        selectTab(next);
        next.focus();
      });
    });
    // Default to iOS guide on Apple devices
    if (/iPhone|iPad|iPod/.test(navigator.userAgent)) selectTab(document.getElementById("tab-ios"));
  }

  /* -------------------------------------------------------
     FESTIVE FORM — validate, sanitise, hand off via mailto
     (no backend, nothing stored, no order flow)
     ------------------------------------------------------- */
  var EMAIL_RE = /^[A-Za-z0-9._%+\-]{1,64}@[A-Za-z0-9](?:[A-Za-z0-9\-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9\-]{0,61}[A-Za-z0-9])?)+$/;
  var CODE_RE = /^[A-Z0-9]{4,12}$/;

  function initFestiveForm() {
    var form = $("[data-festive-form]");
    if (!form) return;
    var email = form.elements.email;
    var code = form.elements.code;
    var msg = $("[data-form-msg]", form);

    function fail(field, text) {
      field.setAttribute("aria-invalid", "true");
      msg.textContent = text;
      msg.classList.add("is-error");
      field.focus();
    }

    [email, code].forEach(function (f) {
      f.addEventListener("input", function () { f.removeAttribute("aria-invalid"); });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "";
      msg.classList.remove("is-error");

      var emailVal = String(email.value || "").trim();
      var codeVal = String(code.value || "").trim().toUpperCase();

      if (emailVal.length > 254 || !EMAIL_RE.test(emailVal)) {
        return fail(email, "Please enter a valid email address.");
      }
      if (codeVal && !CODE_RE.test(codeVal)) {
        return fail(code, "Codes are 4 to 12 letters or numbers.");
      }

      var subject = "Zenith festive updates";
      var body = "Please notify me about the Zenith 10% Festive Offer.\n\nEmail: " + emailVal +
        (codeVal ? "\nFestive code: " + codeVal : "");
      var href = "mailto:" + SUPPORT_EMAIL +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      msg.textContent = "Opening your email app…";
      window.location.href = href;
      form.reset();
    });
  }

  /* -------------------------------------------------------
     REVEAL ON SCROLL
     ------------------------------------------------------- */
  /* -------------------------------------------------------
     REVEAL ON SCROLL — trigger once, staggered per sibling.
     The hidden state only exists under html.reveal-ready, which is
     added here, so content is visible without JS or if this fails.
     ------------------------------------------------------- */
  var REVEAL_MS = 800, STAGGER_MS = 75, STAGGER_MAX = 450;

  // After the entrance finishes, drop the reveal classes so hover/press
  // transitions run with their own timing and nothing can fade back out.
  function settle(n) {
    n.classList.remove("reveal", "is-in");
    n.style.removeProperty("--stagger");
  }

  function show(n, delay) {
    if (!n.classList.contains("reveal") || n.classList.contains("is-in")) return;
    n.style.setProperty("--stagger", (delay || 0) + "ms");
    n.classList.add("is-in");
    setTimeout(function () { settle(n); }, (delay || 0) + REVEAL_MS + 100);
  }

  function initReveal() {
    var root = document.documentElement;
    var items = $$(".reveal");
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      items.forEach(settle);
      return;
    }
    try {
      var io = new IntersectionObserver(function (entries) {
        // Stagger elements entering together, counted per parent (sibling cascade)
        var perParent = new Map();
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var n = e.target;
          io.unobserve(n); // once: true
          var i = perParent.get(n.parentNode) || 0;
          perParent.set(n.parentNode, i + 1);
          show(n, Math.min(i * STAGGER_MS, STAGGER_MAX));
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.06 });
      items.forEach(function (n) { io.observe(n); });
      root.classList.add("reveal-ready");
    } catch (err) {
      root.classList.remove("reveal-ready");
      items.forEach(settle);
      return;
    }
    // Safety net: anything already on screen (or scrolled past, e.g. after an
    // anchor jump) that is still hidden after 2.5s gets revealed.
    setTimeout(function () {
      $$(".reveal:not(.is-in)").forEach(function (n) {
        if (n.getBoundingClientRect().top < window.innerHeight) show(n, 0);
      });
    }, 2500);
  }

  /* -------------------------------------------------------
     SCROLL FX — progress bar + hero parallax, one rAF per frame
     ------------------------------------------------------- */
  function initScrollFx() {
    var bar = $("[data-scroll-progress]");
    var hero = $(".hero");
    var figure = $(".hero-figure");
    var glow = $(".hero-glow");
    var parallax = !prefersReducedMotion();
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      // Parallax only while the hero is on screen (uses `translate`, which
      // composes with the figure's centring transform and the glow's pulse)
      if (parallax && hero && y < hero.offsetHeight) {
        if (figure) figure.style.translate = "0 " + (y * -0.06).toFixed(1) + "px";
        if (glow) glow.style.translate = "0 " + (y * 0.14).toFixed(1) + "px";
      }
    }
    function onScroll() {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    update();
  }

  /* -------------------------------------------------------
     EXTERNAL LINK HYGIENE — enforce rel on any _blank link
     ------------------------------------------------------- */
  function hardenLinks() {
    $$('a[target="_blank"]').forEach(function (a) { a.setAttribute("rel", "noopener noreferrer"); });
  }

  /* -------------------------------------------------------
     HERO WORD SWAP — Zenith <-> Store, masked vertical slide
     ------------------------------------------------------- */
  function initWordSwap() {
    var box = $("[data-word-swap]");
    if (!box) return;
    var sizer = box.querySelector(".word-swap__sizer");
    var words = Array.prototype.slice.call(box.querySelectorAll(".word-swap__word"));
    if (words.length < 2) return;

    // Pin min-width to the widest word ("Zenith") so nothing around it shifts
    function pinWidth() {
      if (sizer) box.style.setProperty("--word-swap-min", sizer.getBoundingClientRect().width + "px");
    }
    pinWidth();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pinWidth);
    window.addEventListener("resize", pinWidth, { passive: true });

    if (prefersReducedMotion()) return; // CSS holds "Zenith" still

    var current = 0;
    var timer = null;

    function swap() {
      var out = words[current];
      current = (current + 1) % words.length;
      var next = words[current];
      // Park the incoming word below the mask with no transition, then slide it up
      if (next.classList.contains("is-leaving")) {
        next.style.transition = "none";
        next.classList.remove("is-leaving");
        void next.offsetWidth;
        next.style.transition = "";
      }
      out.classList.remove("is-active");
      out.classList.add("is-leaving");
      next.classList.add("is-active");
    }

    function start() { if (!timer) timer = window.setInterval(swap, 3200); }
    function stop() { if (timer) { window.clearInterval(timer); timer = null; } }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop(); else start();
    });
    start();
  }

  /* ------------------------------------------------------- */
  renderCollections();
  renderPreview();
  initDialogs();
  initSearch();
  initTabs();
  initFestiveForm();
  hardenLinks();
  initReveal();
  initScrollFx();
  initWordSwap();

  // Exposed read-only for asset sourcing in DevTools: ZENITH_MEDIA.queries
  window.ZENITH_MEDIA = Object.freeze({ queries: MEDIA_SEARCH_QUERIES, webApp: WEB_APP_URL });
})();
