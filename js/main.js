/* =========================================================
   Main: renders content from data/site.js + data/projects.js
   and wires up theme, filters, modal, lightbox, timeline.
   ========================================================= */
(function () {
  "use strict";
  var S = window.SITE || {};
  var P = window.PROJECTS || [];
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // keep keyboard focus inside an open dialog (case study, certificate viewer)
  function focusables(rootEl) {
    return $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', rootEl).filter(function (x) { return x.offsetParent !== null; });
  }
  function trap(e, rootEl) {
    if (e.key !== "Tab") return;
    var f = focusables(rootEl);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
    else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
  }

  /* ---------- icons ---------- */
  var ICON = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 10.5V16M8 7.5v.01M12 16v-3.2a2.3 2.3 0 0 1 4.6 0V16M12 10.5V16"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V9H7v3.5h2V21h3.5v-8.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/></svg>',
    cv: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M12 18v-6M9 15l3 3 3-3"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
    award: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-2.5 5 2.5-1.5-7"/></svg>',
    left: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    ext: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
    kanban: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 7v7M12 7v4M16 7v9"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>',
    chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
    db: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></svg>',
    pen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 19 7-7 3 3-7 7zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/></svg>'
  };

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var toggle = $("[data-theme-toggle]");
  function setTheme(t) {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("aina-theme", t); } catch (e) {}
    toggle.setAttribute("aria-label", t === "dark" ? "Switch to light mode" : "Switch to dark mode");
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t === "dark" ? "#0b1020" : "#f7f9ff");
  }
  setTheme(root.getAttribute("data-theme") || "light");
  toggle.addEventListener("click", function () {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  /* ---------- section menu (phones / tablets) ---------- */
  var navBar = $(".nav"), menuBtn = $("[data-menu-toggle]"), menuLinks = $$("#nav-links a");
  function setMenu(open, refocus) {
    navBar.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open && menuLinks[0]) menuLinks[0].focus();
    else if (!open && refocus) menuBtn.focus();
  }
  menuBtn.addEventListener("click", function () { setMenu(!navBar.classList.contains("is-open")); });
  menuLinks.forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navBar.classList.contains("is-open")) setMenu(false, true);
  });
  document.addEventListener("click", function (e) {
    if (navBar.classList.contains("is-open") && !navBar.contains(e.target)) setMenu(false);
  });
  // close it if the screen grows past the breakpoint (e.g. tablet rotated)
  var wide = window.matchMedia("(min-width: 901px)");
  (wide.addEventListener ? wide.addEventListener.bind(wide, "change") : wide.addListener.bind(wide))(function () {
    if (wide.matches) setMenu(false);
  });

  /* ---------- hero + badge text ---------- */
  if ($("[data-intro]")) { // home page
    $("[data-intro-headline]").textContent = S.headline || "";
    $("[data-intro]").textContent = S.intro || "";
    if (S.badge) {
      $("[data-badge-role]").textContent = S.badge.role;
      $("[data-badge-id]").textContent = S.badge.id;
      $("[data-badge-rows]").innerHTML = S.badge.rows.map(function (r) {
        return '<div><dt>' + esc(r.label) + '</dt><dd class="' + (r.live ? "is-live" : "") + '">' + esc(r.value) + "</dd></div>";
      }).join("");
    }
  }

  /* ---------- socials (empty links are skipped) ---------- */
  var C = S.contact || {};
  var socialDefs = [
    { key: "email", label: "Email Aina", icon: "mail", href: C.email ? "mailto:" + C.email : "" },
    { key: "phone", label: "Call Aina", icon: "phone", href: C.phone ? "tel:" + C.phone.replace(/[^\d+]/g, "") : "" },
    { key: "linkedin", label: "LinkedIn", icon: "linkedin", href: C.linkedin },
    { key: "github", label: "GitHub", icon: "github", href: C.github },
    { key: "facebook", label: "Facebook", icon: "facebook", href: C.facebook },
    { key: "instagram", label: "Instagram", icon: "instagram", href: C.instagram },
    { key: "cv", label: "Download CV", icon: "cv", href: C.cv }
  ];
  $$("[data-socials]").forEach(function (ul) {
    // the contact card already has a big email button, so skip email there
    var skipEmail = ul.classList.contains("socials--center");
    ul.innerHTML = socialDefs.filter(function (d) { return d.href && !(skipEmail && d.key === "email"); }).map(function (d) {
      var ext = /^https?:/.test(d.href);
      return '<li><a href="' + esc(d.href) + '" aria-label="' + esc(d.label) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + (d.key === "cv" ? " download" : "") + ">" + ICON[d.icon] + "</a></li>";
    }).join("");
  });

  if ($("[data-email-link]")) { // contact page
    $("[data-email-link]").href = "mailto:" + (C.email || "");
    // allow a line break right after "@" so a narrow screen wraps as "name@ / domain", not mid-domain
    var emailText = $("[data-email-text]"), email = C.email || "", at = email.indexOf("@");
    emailText.textContent = at > 0 ? email.slice(0, at + 1) : email;
    if (at > 0) { emailText.appendChild(document.createElement("wbr")); emailText.appendChild(document.createTextNode(email.slice(at + 1))); }
  }

  /* ---------- marquee ---------- */
  var markColors = { PHP: "#777BB3", Python: "#3776AB", Java: "#E76F00", JavaScript: "#C9A800", HTML5: "#E34F26", CSS3: "#1572B6", Bootstrap: "#7952B3", "React.js": "#0EA5C6", MySQL: "#00758F", Figma: "#A259FF", Canva: "#00A3B4", "Microsoft Office": "#D83B01", "Google Workspace": "#1A73E8" };
  function abbr(n) {
    var m = { "JavaScript": "JS", "HTML5": "H5", "CSS3": "C3", "React.js": "Re", "Microsoft Office": "MS", "Google Workspace": "G", "MySQL": "SQL", "Python": "Py", "Bootstrap": "B", "Figma": "F", "Canva": "C", "Java": "J", "PHP": "php" };
    return m[n] || n.slice(0, 2);
  }
  if ($("[data-marquee]")) { // home page
    var chips = (S.marquee || []).map(function (n) {
      return '<span class="chip"><span class="chip__mark" style="background:' + (markColors[n] || "#2563eb") + '" aria-hidden="true">' + esc(abbr(n)) + "</span>" + esc(n) + "</span>";
    }).join("");
    var track = $("[data-marquee]");
    track.innerHTML = '<div style="display:flex;gap:14px">' + chips + '</div><div style="display:flex;gap:14px" aria-hidden="true">' + chips + "</div>";
  }

  /* ---------- about (about page: all paragraphs; home: the first one) ---------- */
  if ($("[data-about]")) {
    $("[data-about]").innerHTML = (S.about || []).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  if ($("[data-about-teaser]")) $("[data-about-teaser]").textContent = (S.about || [])[0] || "";
  if ($("[data-facts]")) {
    $("[data-facts]").innerHTML = (S.facts || []).map(function (f) {
      return "<li><span>" + esc(f.label) + "</span><strong>" + esc(f.value) + "</strong></li>";
    }).join("");
  }

  /* ---------- skills (skills page: everything; home: top 3 skills per area) ---------- */
  function skillCard(s, heading, limit) {
    var items = limit ? s.items.slice(0, limit) : s.items;
    var more = limit && s.items.length > limit ? '<li class="tag tag--more">+' + (s.items.length - limit) + " more</li>" : "";
    return '<article class="skill reveal' + (s.big ? " skill--big" : "") + '">' +
      '<span class="skill__icon">' + (ICON[s.icon] || "") + "</span>" +
      "<" + heading + ">" + esc(s.title) + "</" + heading + ">" +
      (s.blurb ? '<p class="skill__blurb">' + esc(s.blurb) + "</p>" : "") +
      '<ul class="tags">' + items.map(function (i) { return '<li class="tag">' + esc(i) + "</li>"; }).join("") + more + "</ul>" +
      "</article>";
  }
  if ($("[data-skills]")) $("[data-skills]").innerHTML = (S.skills || []).map(function (s) { return skillCard(s, "h2"); }).join("");
  if ($("[data-skills-teaser]")) $("[data-skills-teaser]").innerHTML = (S.skills || []).map(function (s) { return skillCard(s, "h3", 3); }).join("");

  /* ---------- projects ---------- */
  function isTall(img) { return img.h > img.w * 1.15; }

  function frame(img, opts) {
    opts = opts || {};
    var lazy = opts.eager ? "" : ' loading="lazy" decoding="async"';
    var alt = esc(opts.alt || "");
    if (isTall(img)) {
      return '<div class="phone"><img src="' + esc(img.src) + '" width="' + img.w + '" height="' + img.h + '" alt="' + alt + '"' + lazy + "></div>";
    }
    var native = img.w < 900 ? " browser--native" : "";
    return '<div class="browser' + native + '"><div class="browser__bar" aria-hidden="true"><i></i><i></i><i></i></div><img src="' + esc(img.src) + '" width="' + img.w + '" height="' + img.h + '" alt="' + alt + '"' + lazy + "></div>";
  }

  function cardMedia(p) {
    var cover = p.images[0];
    var tall = p.images.filter(isTall);
    if (isTall(cover) && tall.length) {
      // phone-first project: show up to three phones on a soft gradient
      return '<div class="card__media card__media--phones">' + tall.slice(0, 3).map(function (im) {
        return '<div class="phone"><img src="' + esc(im.src) + '" width="' + im.w + '" height="' + im.h + '" alt="" loading="lazy" decoding="async"></div>';
      }).join("") + "</div>";
    }
    return '<div class="card__media"><img src="' + esc(cover.src) + '" width="' + cover.w + '" height="' + cover.h + '" alt="" loading="lazy" decoding="async"></div>';
  }

  // one project card; on the projects page it's a button that opens the case study,
  // on the home page it's a link to that case study on the projects page
  function projectCard(p, i, asLink) {
    var inner = cardMedia(p) +
      (p.ribbon ? '<span class="ribbon">' + ICON.award + esc(p.ribbon) + "</span>" : "") +
      (p.stat ? '<span class="stat"><strong>' + esc(p.stat.value) + "</strong><span>" + esc(p.stat.label) + "</span></span>" : "") +
      '<span class="card__body"><span class="card__text">' +
      '<span class="card__meta"><span class="card__role">' + esc(p.role) + "</span>" + p.cats.map(function (c) { return '<span class="card__cat">' + esc(c) + "</span>"; }).join("") + "</span>" +
      '<span class="card__title">' + esc(p.title) + "</span>" +
      '<span class="card__short">' + esc(p.short) + "</span>" +
      '</span><span class="card__arrow" aria-hidden="true">' + ICON.arrow + "</span></span>";
    var cls = "card reveal" + (p.featured ? " card--featured" : "");
    return asLink
      ? '<a class="' + cls + '" href="projects.html#' + esc(p.slug) + '" aria-label="Case study: ' + esc(p.title) + '">' + inner + "</a>"
      : '<button type="button" class="' + cls + '" data-index="' + i + '" data-cats="' + esc(p.cats.join(",")) + '" aria-haspopup="dialog" aria-label="Open case study: ' + esc(p.title) + '">' + inner + "</button>";
  }

  // home: the featured project plus the award-winning ones (max three)
  if ($("[data-featured]")) {
    $("[data-featured]").innerHTML = P.filter(function (p) { return p.featured || p.ribbon; }).slice(0, 3)
      .map(function (p) { return projectCard(p, P.indexOf(p), true); }).join("");
  }

  var projWrap = $("[data-projects]");
  if (projWrap) { // projects page
    projWrap.innerHTML = P.map(function (p, i) { return projectCard(p, i, false); }).join("");

    /* filters */
    var cats = ["All"];
    P.forEach(function (p) { p.cats.forEach(function (c) { if (cats.indexOf(c) < 0) cats.push(c); }); });
    var order = ["All", "Web", "Mobile", "IoT", "AI"];
    cats.sort(function (a, b) { return (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99; });
    var filterWrap = $("[data-filters]");
    filterWrap.innerHTML = cats.map(function (c) {
      var n = c === "All" ? P.length : P.filter(function (p) { return p.cats.indexOf(c) > -1; }).length;
      return '<button type="button" class="filter" data-filter="' + esc(c) + '" aria-pressed="' + (c === "All") + '">' + esc(c) + '<span class="count">' + n + "</span></button>";
    }).join("");
    // if an odd card is left alone on the last row, let it span the full width
    function balance() {
      var vis = $$(".card", projWrap).filter(function (c) { return !c.classList.contains("is-hidden"); });
      vis.forEach(function (c) { c.classList.toggle("is-wide", false); });
      var normal = vis.filter(function (c) { return !c.classList.contains("card--featured"); });
      if (normal.length % 2 === 1) normal[normal.length - 1].classList.add("is-wide");
    }
    balance();
    filterWrap.addEventListener("click", function (e) {
      var b = e.target.closest("[data-filter]");
      if (!b) return;
      var f = b.getAttribute("data-filter");
      $$(".filter", filterWrap).forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      $$(".card", projWrap).forEach(function (card) {
        var show = f === "All" || card.getAttribute("data-cats").split(",").indexOf(f) > -1;
        card.classList.toggle("is-hidden", !show);
        // featured card only spans full width in the "All" view
        if (card.classList.contains("card--featured") || card.dataset.wasFeatured) {
          card.dataset.wasFeatured = "1";
          card.classList.toggle("card--featured", f === "All");
        }
      });
      balance();
    });

    /* ---------- modal (case study) ---------- */
    var modal = $("[data-modal]");
    var dialog = $(".modal__dialog", modal);
    var content = $("[data-modal-content]");
    var lastFocus = null;
    var gIndex = 0, gProject = null;

    function renderGallery() {
      var p = gProject, im = p.images[gIndex];
      $(".gallery__stage [data-frame]", content).innerHTML = frame(im, { eager: true, alt: p.title + " – " + im.caption + " screen" });
      $(".gallery__cap", content).textContent = im.caption + " · " + (gIndex + 1) + " / " + p.images.length;
      $$(".thumb", content).forEach(function (t, i) { t.setAttribute("aria-current", String(i === gIndex)); });
    }
    function go(d) {
      if (!gProject) return;
      gIndex = (gIndex + d + gProject.images.length) % gProject.images.length;
      renderGallery();
    }

    function openProject(i) {
      var p = P[i];
      gProject = p; gIndex = 0;
      lastFocus = document.activeElement;
      var links = [];
      if (p.links && p.links.live) links.push('<a class="btn btn--solid" href="' + esc(p.links.live) + '" target="_blank" rel="noopener">Live site ' + ICON.ext + "</a>");
      if (p.links && p.links.repo) links.push('<a class="btn btn--ghost" href="' + esc(p.links.repo) + '" target="_blank" rel="noopener">Source ' + ICON.ext + "</a>");

      content.innerHTML =
        '<div class="cs__eyebrow"><span class="tag">' + esc(p.role) + "</span>" + p.cats.map(function (c) { return '<span class="tag">' + esc(c) + "</span>"; }).join("") + "</div>" +
        '<h2 class="cs__title grad-text" id="modal-title">' + esc(p.title) + "</h2>" +
        '<p class="cs__sub">' + esc(p.sub) + "</p>" +
        '<div class="gallery">' +
          '<div class="gallery__stage">' +
            (p.images.length > 1 ? '<button type="button" class="gallery__nav gallery__nav--prev" aria-label="Previous screenshot" data-g="-1">' + ICON.left + "</button>" : "") +
            '<div data-frame style="display:contents"></div>' +
            (p.images.length > 1 ? '<button type="button" class="gallery__nav gallery__nav--next" aria-label="Next screenshot" data-g="1">' + ICON.right + "</button>" : "") +
          "</div>" +
          '<p class="gallery__cap" aria-live="polite"></p>' +
          (p.images.length > 1 ? '<div class="thumbs">' + p.images.map(function (im, k) {
            return '<button type="button" class="thumb" data-thumb="' + k + '" aria-label="Show ' + esc(im.caption) + '"><img src="' + esc(im.src) + '" alt="" loading="lazy"></button>';
          }).join("") + "</div>" : "") +
        "</div>" +
        '<div class="cs__grid">' +
          '<div><h3>About the project</h3><div class="cs__desc">' + p.desc.map(function (d) { return "<p>" + esc(d) + "</p>"; }).join("") + "</div>" +
            (links.length ? '<div class="cs__links" style="margin-top:22px">' + links.join("") + "</div>" : "") +
          "</div>" +
          '<div class="cs__side">' +
            '<div class="cs__box"><h3>My role</h3><p class="cs__role">' + esc(p.role) + "</p></div>" +
            '<div class="cs__box"><h3>Tech &amp; tools</h3><ul class="tags" style="margin-top:0">' + p.tech.map(function (t) { return '<li class="tag">' + esc(t) + "</li>"; }).join("") + "</ul></div>" +
            (p.awards && p.awards.length ? '<div class="cs__box"><h3>Recognition</h3><ul class="awards-list">' + p.awards.map(function (a) { return "<li>" + ICON.award + "<span>" + esc(a) + "</span></li>"; }).join("") + "</ul></div>" : "") +
          "</div>" +
        "</div>";

      renderGallery();
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      dialog.scrollTop = 0;
      $(".modal__close", modal).focus();
      // give the open case study its own address (projects#slug) so it can be shared
      if (history.replaceState) history.replaceState(null, "", "#" + p.slug);
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
      gProject = null;
      if (history.replaceState) history.replaceState(null, "", location.pathname + location.search);
      if (lastFocus) lastFocus.focus();
    }

    projWrap.addEventListener("click", function (e) {
      var c = e.target.closest(".card");
      if (c) openProject(+c.getAttribute("data-index"));
    });
    modal.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) return closeModal();
      var g = e.target.closest("[data-g]");
      if (g) return go(+g.getAttribute("data-g"));
      var t = e.target.closest("[data-thumb]");
      if (t) { gIndex = +t.getAttribute("data-thumb"); renderGallery(); }
    });
    modal.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      trap(e, dialog);
    });
    // swipe in gallery
    (function () {
      var sx = null;
      modal.addEventListener("touchstart", function (e) { if (e.target.closest(".gallery__stage")) sx = e.touches[0].clientX; }, { passive: true });
      modal.addEventListener("touchend", function (e) {
        if (sx == null) return;
        var dx = e.changedTouches[0].clientX - sx; sx = null;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
      });
    })();

    // arriving from a link like projects#soilio (e.g. the home page cards): open that case study,
    // with focus parked on its card so closing it lands there
    var fromHash = decodeURIComponent(location.hash.slice(1));
    for (var k = 0; k < P.length; k++) {
      if (P[k].slug === fromHash) {
        var hashCard = $('.card[data-index="' + k + '"]', projWrap);
        if (hashCard) hashCard.focus({ preventScroll: true });
        openProject(k);
        break;
      }
    }
  }

  /* ---------- journey (journey page: full timeline; home: latest three milestones) ---------- */
  function milestoneCard(j, heading) {
    return '<article class="tl__card reveal">' +
      '<div class="tl__top"><span class="tl__when">' + esc(j.when) + '</span><span class="tl__tag">' + esc(j.tag) + "</span></div>" +
      "<" + heading + ' class="tl__title">' + esc(j.title) + "</" + heading + ">" +
      '<p class="tl__org">' + esc(j.org) + "</p>" +
      '<p class="tl__text">' + esc(j.text) + "</p></article>";
  }
  if ($("[data-milestones]")) $("[data-milestones]").innerHTML = (S.journey || []).slice(0, 3).map(function (j) { return milestoneCard(j, "h3"); }).join("");

  var updateTimeline = function () {};
  if ($("[data-journey]")) { // journey page
    $("[data-journey]").innerHTML = (S.journey || []).map(function (j) {
      return '<li class="tl"><span class="tl__dot" aria-hidden="true"></span>' + milestoneCard(j, "h2") + "</li>";
    }).join("");

    var timeline = $("[data-timeline]");
    var fill = $(".timeline__fill", timeline);
    var tls = $$(".tl", timeline);
    updateTimeline = function () {
      var r = timeline.getBoundingClientRect();
      var vh = window.innerHeight;
      var mark = vh * 0.6;
      var pct = Math.max(0, Math.min(1, (mark - r.top) / r.height));
      fill.style.setProperty("--fill", (pct * 100).toFixed(1) + "%");
      fill.style.height = (pct * 100).toFixed(1) + "%";
      tls.forEach(function (li) {
        var d = $(".tl__dot", li).getBoundingClientRect();
        li.classList.toggle("is-lit", d.top < mark);
      });
    };
  }

  /* ---------- certificates ---------- */
  if ($("[data-certs]")) { // awards page
    var allCerts = [];
    $("[data-certs]").innerHTML = (S.certGroups || []).map(function (g) {
      return '<div class="cert-group reveal"><div class="cert-group__head"><h2>' + esc(g.title) + "</h2><p>" + esc(g.note) + '</p></div><div class="cert-row" tabindex="0" aria-label="' + esc(g.title) + ' certificates, scroll sideways">' +
        g.items.map(function (c) {
          var idx = allCerts.push(c) - 1;
          return '<button type="button" class="cert" data-cert="' + idx + '" aria-label="View certificate: ' + esc(c.title) + '"><span class="cert__img"><img src="' + esc(c.src) + '" width="' + c.w + '" height="' + c.h + '" alt="" loading="lazy" decoding="async"></span><span class="cert__cap">' + ICON.award + esc(c.title) + "</span></button>";
        }).join("") + "</div></div>";
    }).join("");
    $("[data-seminars]").innerHTML = (S.seminars || []).map(function (s) {
      return "<li><div><strong>" + esc(s.title) + "</strong><span>" + esc(s.by) + "</span></div></li>";
    }).join("");

    var lb = $("[data-lightbox]"), lbImg = $("[data-lb-img]"), lbCap = $("[data-lb-cap]"), lbFig = $(".lightbox__figure");
    var lbIndex = 0, lbLast = null;
    function lbShow(i) {
      lbIndex = (i + allCerts.length) % allCerts.length;
      var c = allCerts[lbIndex];
      lbImg.src = c.src; lbImg.width = c.w; lbImg.height = c.h; lbImg.alt = "Certificate: " + c.title;
      lbCap.textContent = c.title + " · " + (lbIndex + 1) + " / " + allCerts.length;
    }
    function lbOpen(i) { lbLast = document.activeElement; lbShow(i); lb.hidden = false; document.body.style.overflow = "hidden"; $(".modal__close", lb).focus(); }
    function lbClose() { lb.hidden = true; document.body.style.overflow = ""; if (lbLast) lbLast.focus(); }
    $("[data-certs]").addEventListener("click", function (e) {
      var b = e.target.closest("[data-cert]");
      if (b) lbOpen(+b.getAttribute("data-cert"));
    });
    lb.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]")) lbClose();
      else if (e.target.closest("[data-lb-prev]")) lbShow(lbIndex - 1);
      else if (e.target.closest("[data-lb-next]")) lbShow(lbIndex + 1);
    });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "Escape") lbClose();
      else if (e.key === "ArrowLeft") lbShow(lbIndex - 1);
      else if (e.key === "ArrowRight") lbShow(lbIndex + 1);
      trap(e, lbFig);
    });
  }

  /* ---------- copy email ---------- */
  if ($("[data-copy-email]")) { // contact page
    var toast = $("[data-toast]"), toastT;
    function showToast(msg) {
      toast.textContent = msg; toast.classList.add("is-on");
      clearTimeout(toastT); toastT = setTimeout(function () { toast.classList.remove("is-on"); }, 2200);
    }
    $("[data-copy-email]").addEventListener("click", function () {
      var email = C.email || "";
      function ok() { showToast("Copied! " + email); }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(ok, fallback);
      } else fallback();
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = email; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); ok(); } catch (e) { showToast(email); }
        document.body.removeChild(ta);
      }
    });
  }

  /* ---------- visit counter + like (footer, every page) ---------- */
  // the counts live in the site's Vercel storage behind /api/stats; the row stays hidden if that can't be reached
  var statsEl = $("[data-stats]");
  if (statsEl && /^https?:$/.test(location.protocol)) {
    var visitsEl = $("[data-visits]", statsEl), likesEl = $("[data-likes]", statsEl);
    var likeBtn = $("[data-like]", statsEl), likeText = $("[data-like-text]", statsEl);
    var recall = function (store, key) { try { return window[store].getItem(key); } catch (e) { return null; } };
    var remember = function (store, key, value) {
      try { if (value == null) window[store].removeItem(key); else window[store].setItem(key, value); } catch (e) {}
    };
    var liked = recall("localStorage", "aina-liked") === "1";
    var showLiked = function () {
      likeBtn.setAttribute("aria-pressed", String(liked));
      likeText.textContent = liked ? "Liked" : "Like";
    };
    var showStats = function (d) {
      visitsEl.textContent = Number(d.visits || 0).toLocaleString();
      likesEl.textContent = Number(d.likes || 0).toLocaleString();
      showLiked();
      statsEl.hidden = false;
    };
    var callStats = function (action) {
      return fetch("/api/stats" + (action ? "?action=" + action : ""), { method: action ? "POST" : "GET" })
        .then(function (r) { if (!r.ok) throw new Error("stats " + r.status); return r.json(); });
    };

    // one visit per browser session; moving between pages only reads the numbers
    var newVisit = !recall("sessionStorage", "aina-visit-counted");
    callStats(newVisit ? "visit" : "").then(function (d) {
      if (newVisit) remember("sessionStorage", "aina-visit-counted", "1");
      showStats(d);
    }).catch(function () { /* storage not connected yet: keep the row hidden */ });

    // one like per browser (remembered locally); pressing again takes it back.
    // The button updates instantly, then settles on the server's numbers (or reverts if the call fails).
    var likeBusy = false;
    likeBtn.addEventListener("click", function () {
      if (likeBusy) return;
      likeBusy = true; likeBtn.setAttribute("aria-busy", "true");
      var next = !liked, before = likesEl.textContent;
      liked = next; showLiked();
      likesEl.textContent = Math.max(0, (parseInt(before.replace(/\D/g, ""), 10) || 0) + (next ? 1 : -1)).toLocaleString();
      if (next) { likeBtn.classList.remove("is-pop"); void likeBtn.offsetWidth; likeBtn.classList.add("is-pop"); }
      callStats(next ? "like" : "unlike").then(function (d) {
        remember("localStorage", "aina-liked", next ? "1" : null);
        showStats(d);
      }).catch(function () {
        liked = !next; showLiked(); likesEl.textContent = before;
      }).then(function () { likeBusy = false; likeBtn.removeAttribute("aria-busy"); });
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el, i) {
      // small stagger for siblings in grids
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.transitionDelay = Math.min(sib, 5) * 70 + "ms";
      io.observe(el);
    });
  }

  /* ---------- nav state ---------- */
  // each page marks its own menu link with aria-current="page" in the HTML
  var nav = $(".nav");
  var ticking = false;
  function onScroll() {
    ticking = false;
    nav.classList.toggle("is-scrolled", window.scrollY > 8);
    updateTimeline();
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  $("[data-year]").textContent = new Date().getFullYear();
})();
