/* ankit opvs portfolio — language, work gallery, lightbox, form. */
(function () {
  "use strict";

  var LANGS = ["en", "hi", "es", "fr", "de"];
  var TITLES = {
    en: "Ankit opvs | Graphic & Website Designer in Giridih",
    hi: "Ankit opvs | गिरिडीह में ग्राफ़िक और वेबसाइट डिज़ाइनर",
    es: "Ankit opvs | Diseñador gráfico y web en Giridih",
    fr: "Ankit opvs | Graphiste et webdesigner à Giridih",
    de: "Ankit opvs | Grafik- und Webdesigner in Giridih"
  };
  var currentLang = "en";
  var currentFilter = "all";
  var visibleProjects = [];
  var lbIndex = 0;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var lastFocus = null;

  function t(key) {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }
  function catKey(cat) {
    if (cat === "gaming") return "catGaming";
    if (cat === "finance") return "catFinance";
    return "catEnt";
  }

  /* ---------- work gallery (projects.js se banta hai) ---------- */
  var grid = document.getElementById("workGrid");
  function renderWork() {
    grid.innerHTML = "";
    visibleProjects = [];
    PROJECTS.forEach(function (p, i) {
      if (currentFilter !== "all" && p.category !== currentFilter) return;
      visibleProjects.push(i);
      var card = document.createElement("button");
      card.type = "button";
      card.className = "work-card";
      card.style.setProperty("--d", Math.min(visibleProjects.length - 1, 8) * 0.07 + "s");
      card.setAttribute("aria-label", p.title + " — " + t(catKey(p.category)));
      var thumb = document.createElement("span");
      thumb.className = "work-thumb";
      var img = document.createElement("img");
      img.src = p.img;
      img.alt = (currentLang === "hi" && p.altHi) ? p.altHi : (p.alt || p.title);
      img.loading = "lazy";
      img.width = p.w || 800; img.height = p.h || 450;
      thumb.appendChild(img);
      var meta = document.createElement("span");
      meta.className = "work-meta";
      var strong = document.createElement("strong");
      strong.textContent = p.title;
      var cat = document.createElement("span");
      cat.textContent = t(catKey(p.category));
      meta.appendChild(strong); meta.appendChild(cat);
      card.appendChild(thumb); card.appendChild(meta);
      if (p.shape) card.classList.add("is-" + p.shape);
      card.addEventListener("click", function () {
        openLightbox(visibleProjects.indexOf(i));
      });
      grid.appendChild(card);
    });
  }

  document.querySelectorAll(".filter").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      currentFilter = btn.getAttribute("data-filter");
      if (reduceMotion) { renderWork(); return; }
      grid.classList.add("is-switching");
      setTimeout(function () {
        renderWork();
        requestAnimationFrame(function () { grid.classList.remove("is-switching"); });
      }, 190);
    });
  });

  /* ---------- lightbox ---------- */
  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lbImg");
  function showLb() {
    var p = PROJECTS[visibleProjects[lbIndex]];
    if (!p) return;
    lbImg.src = p.full;
    lbImg.alt = (currentLang === "hi" && p.altHi) ? p.altHi : (p.alt || p.title);
    document.getElementById("lbTitle").textContent = p.title;
    document.getElementById("lbCat").textContent = t(catKey(p.category));
    document.getElementById("lbDesc").textContent = t(p.note);
  }
  function openLightbox(idx) {
    lbIndex = idx < 0 ? 0 : idx;
    lastFocus = document.activeElement;
    lb.classList.remove("is-closing");
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    showLb();
    document.getElementById("lbClose").focus();
  }
  function closeLightbox() {
    if (reduceMotion) {
      lb.hidden = true;
    } else {
      lb.classList.add("is-closing");
      setTimeout(function () { lb.hidden = true; lb.classList.remove("is-closing"); }, 175);
    }
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function stepLb(dir) {
    lbIndex = (lbIndex + dir + visibleProjects.length) % visibleProjects.length;
    showLb();
    if (!reduceMotion) {
      var fig = lb.querySelector(".lb-figure");
      fig.classList.remove("slide-next", "slide-prev");
      void fig.offsetWidth;
      fig.classList.add(dir > 0 ? "slide-next" : "slide-prev");
    }
  }
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () { stepLb(-1); });
  document.getElementById("lbNext").addEventListener("click", function () { stepLb(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLb(-1);
    if (e.key === "ArrowRight") stepLb(1);
  });

  /* ---------- language ---------- */
  var select = document.getElementById("langSelect");
  function applyLang(lang) {
    if (LANGS.indexOf(lang) === -1) lang = "en";
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
    });
    var sb = document.getElementById("searchBtn");
    if (sb) sb.setAttribute("aria-label", t("searchLabel"));
    if (window.__updateSoundLabel) window.__updateSoundLabel();
    select.value = lang;
    document.querySelectorAll(".theme-btn").forEach(function (b) { b.setAttribute("aria-label", t("themeLabel")); });
    document.querySelectorAll(".theme-menu,.theme-mobile-row").forEach(function (m) { m.setAttribute("aria-label", t("themeLabel")); });
    document.querySelectorAll(".wa-link").forEach(function (a) {
      a.href = "https://wa.me/919507032624?text=" + encodeURIComponent(t("waMsg"));
    });
    try { localStorage.setItem("ankit-opvs-lang", lang); } catch (e) {}
    renderWork();
    if (!lb.hidden) showLb();
    var st = document.getElementById("formStatus");
    if (st && st.getAttribute("data-status-key")) st.textContent = t(st.getAttribute("data-status-key"));
  }
  select.addEventListener("change", function () {
    if (reduceMotion) { applyLang(select.value); return; }
    document.body.classList.add("lang-switching");
    setTimeout(function () {
      applyLang(select.value);
      requestAnimationFrame(function () { document.body.classList.remove("lang-switching"); });
    }, 175);
  });

  var startLang = "en";
  try {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    var saved = localStorage.getItem("ankit-opvs-lang");
    if (fromUrl && LANGS.indexOf(fromUrl) !== -1) startLang = fromUrl;
    else if (saved && LANGS.indexOf(saved) !== -1) startLang = saved;
  } catch (e) {}
  applyLang(startLang);

  /* ---------- mobile menu ---------- */
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", function () {
    var open = navLinks.classList.toggle("is-open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navLinks.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      navLinks.classList.remove("is-open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- active section + reveal ---------- */
  var sections = ["work", "services", "process", "about", "pricing", "quote", "faq", "contact"];
  var navMap = {};
  navLinks.querySelectorAll("a").forEach(function (a) {
    navMap[a.getAttribute("href").slice(1)] = a;
  });
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(navMap).forEach(function (k) { navMap[k].classList.remove("is-active"); });
        if (navMap[en.target.id]) navMap[en.target.id].classList.add("is-active");
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          revealer.unobserve(en.target);
          setTimeout(function () { en.target.classList.add("is-done"); }, 1600);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(".reveal").forEach(function (el) {
      var siblings = el.parentElement ? el.parentElement.querySelectorAll(":scope > .reveal") : [];
      var pos = Array.prototype.indexOf.call(siblings, el);
      if (pos > 0) el.style.setProperty("--d", Math.min(pos, 6) * 0.11 + "s");
      revealer.observe(el);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- scroll motion: progress, nav shadow, parallax ---------- */
  var heroPhoto = document.querySelector(".hero-photo img");
  var aboutPhoto = document.querySelector(".about-photo img");
  var secNums = document.querySelectorAll(".sec-num");
  var progress = document.getElementById("scrollProgress");
  var nav = document.querySelector(".nav");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.transform = "scaleX(" + (max > 0 ? Math.min(y / max, 1) : 0) + ")";
    if (nav) nav.classList.toggle("is-scrolled", y > 24);
    if (!reduceMotion) {
      if (heroPhoto && y < 900) heroPhoto.style.transform = "translateY(" + (y * 0.045) + "px) scale(1.04)";
      secNums.forEach(function (n) {
        var r = n.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          n.style.transform = "translateY(" + ((r.top - window.innerHeight / 2) * -0.035) + "px)";
        }
      });
      if (aboutPhoto) {
        var ar = aboutPhoto.getBoundingClientRect();
        if (ar.bottom > 0 && ar.top < window.innerHeight) {
          aboutPhoto.style.transform = "translateY(" + ((ar.top + ar.height / 2 - window.innerHeight / 2) * -0.03) + "px) scale(1.05)";
        }
      }
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();

  /* ---------- desktop tilt on work cards + magnetic buttons ---------- */
  if (finePointer && !reduceMotion) {
    grid.addEventListener("pointermove", function (e) {
      var card = e.target.closest(".work-card");
      if (!card) return;
      var thumb = card.querySelector(".work-thumb");
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      thumb.style.transform = "perspective(900px) rotateY(" + (px * 5) + "deg) rotateX(" + (py * -5) + "deg) translateY(-5px)";
    });
    grid.addEventListener("pointerout", function (e) {
      var card = e.target.closest(".work-card");
      if (card && !card.contains(e.relatedTarget)) {
        card.querySelector(".work-thumb").style.transform = "";
      }
    });
    var hero = document.querySelector(".hero");
    if (hero) {
      hero.addEventListener("pointermove", function (e) {
        var r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100) + "%");
        hero.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100) + "%");
      });
    }
    grid.addEventListener("pointermove", function (e) {
      var card = e.target.closest(".work-card");
      if (!card) return;
      var r = card.getBoundingClientRect();
      card.style.setProperty("--cx", ((e.clientX - r.left) / r.width * 100) + "%");
      card.style.setProperty("--cy", ((e.clientY - r.top) / r.height * 100) + "%");
    });
    document.querySelectorAll(".btn").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        var r = btn.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        btn.style.transform = "translate(" + (px * 7) + "px," + (py * 5 - 2) + "px)";
      });
      btn.addEventListener("pointerleave", function () { btn.style.transform = ""; });
    });
  }

  /* ---------- FAQ smooth height ---------- */
  if (!reduceMotion) {
    document.querySelectorAll(".faq-list details").forEach(function (d) {
      var summary = d.querySelector("summary");
      summary.addEventListener("click", function (e) {
        e.preventDefault();
        var startH = d.offsetHeight;
        if (d.open) {
          var anim = d.animate(
            [{ height: startH + "px" }, { height: summary.offsetHeight + 12 + "px" }],
            { duration: 320, easing: "cubic-bezier(.22,.8,.3,1)" }
          );
          d.style.overflow = "hidden";
          anim.onfinish = function () { d.open = false; d.style.overflow = ""; };
        } else {
          d.open = true;
          var endH = d.offsetHeight;
          d.style.overflow = "hidden";
          var anim2 = d.animate(
            [{ height: startH + "px" }, { height: endH + "px" }],
            { duration: 380, easing: "cubic-bezier(.22,.8,.3,1)" }
          );
          anim2.onfinish = function () { d.style.overflow = ""; };
        }
      });
    });
  }

  /* ---------- pricing plan buttons: form me plan pehle se chun do ---------- */
  document.querySelectorAll("[data-plan]").forEach(function (a) {
    a.addEventListener("click", function () {
      var sel = document.querySelector('#briefForm select[name="type"]');
      if (sel) sel.value = a.getAttribute("data-plan");
    });
  });

  /* ---------- contact form: Telegram DM paste / WhatsApp prefilled ---------- */
  var form = document.getElementById("briefForm");
  var status = document.getElementById("formStatus");
  function buildBrief() {
    var data = new FormData(form);
    var name = (data.get("name") || "").toString().trim();
    var contact = (data.get("contact") || "").toString().trim();
    var type = (data.get("type") || "").toString().trim();
    var budget = (data.get("budget") || "").toString().trim();
    var message = (data.get("message") || "").toString().trim();
    form.querySelectorAll(".is-error").forEach(function (f) { f.classList.remove("is-error"); f.removeAttribute("aria-invalid"); });
    if (!name || !contact || !message) {
      status.setAttribute("data-status-key", "formErr");
      status.textContent = t("formErr");
      var firstBad = null;
      [["name", name], ["contact", contact], ["message", message]].forEach(function (pair) {
        if (!pair[1]) {
          var field = form.elements[pair[0]];
          if (field) { field.classList.add("is-error"); field.setAttribute("aria-invalid", "true"); if (!firstBad) firstBad = field; }
        }
      });
      if (firstBad) firstBad.focus();
      return null;
    }
    return [
      "Hi Ankit, main " + name + " hoon. Thumbnail ke liye message kar raha/rahi hoon.",
      "Project: " + type,
      budget ? "Budget: " + budget : null,
      "Mera contact: " + contact,
      "",
      message
    ].filter(function (l) { return l !== null; }).join("\n");
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var brief = buildBrief();
    if (!brief) return;
    function openTg() {
      status.setAttribute("data-status-key", "formOk");
      status.textContent = t("formOk");
      window.open("https://t.me/Ankit_opvs", "_blank", "noopener");
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(brief).then(openTg, openTg);
    } else {
      var ta = document.createElement("textarea");
      ta.value = brief;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch (err) {}
      document.body.removeChild(ta);
      openTg();
    }
  });
  var waFormBtn = document.getElementById("waFormBtn");
  if (waFormBtn) waFormBtn.addEventListener("click", function () {
    var brief = buildBrief();
    if (!brief) return;
    status.setAttribute("data-status-key", "formOkWa");
    status.textContent = t("formOkWa");
    window.open("https://wa.me/919507032624?text=" + encodeURIComponent(brief), "_blank", "noopener");
  });

  /* ---------- themes: white / black / ivory (default) / gold ---------- */
  var THEMES = ["white", "black", "ivory", "gold"];
  var THEME_COLORS = { white: "#ffffff", black: "#000000", ivory: "#f5f0e6", gold: "#100e0a" };
  function applyTheme(name, save) {
    if (THEMES.indexOf(name) === -1) name = "ivory";
    document.documentElement.setAttribute("data-theme", name);
    var meta = document.getElementById("themeColor");
    if (meta) meta.setAttribute("content", THEME_COLORS[name]);
    document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
      var on = btn.getAttribute("data-theme-set") === name;
      if (btn.hasAttribute("aria-checked")) btn.setAttribute("aria-checked", on ? "true" : "false");
      if (btn.hasAttribute("aria-pressed")) btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (save) { try { localStorage.setItem("ankit-opvs-theme", name); } catch (e) {} }
  }
  applyTheme(document.documentElement.getAttribute("data-theme") || "ivory", false);
  var picker = document.querySelector(".theme-picker");
  var themeBtn = document.querySelector(".theme-btn");
  function closePicker() {
    if (!picker) return;
    picker.classList.remove("is-open");
    if (themeBtn) themeBtn.setAttribute("aria-expanded", "false");
  }
  if (themeBtn && picker) {
    themeBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = picker.classList.toggle("is-open");
      themeBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) {
        var current = picker.querySelector('[aria-checked="true"]');
        if (current) current.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (!picker.contains(e.target)) closePicker();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && picker.classList.contains("is-open")) {
        closePicker();
        themeBtn.focus();
      }
    });
  }
  document.querySelectorAll("[data-theme-set]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      applyTheme(btn.getAttribute("data-theme-set"), true);
      closePicker();
    });
  });


  /* ---------- sound effects (WebAudio, koi audio file nahi) ---------- */
  var soundOn = true;
  try { soundOn = localStorage.getItem("ankit-opvs-sound") !== "off"; } catch (e) {}
  var audioCtx = null, audioUnlocked = false, lastHoverAt = 0;
  function unlockAudio() {
    if (audioUnlocked) { if (audioCtx && audioCtx.state === "suspended") audioCtx.resume(); return; }
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      audioUnlocked = true;
    } catch (e) {}
  }
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) {
    document.addEventListener(ev, unlockAudio, { passive: true });
  });
  function tone(freq, dur, gainVal, type, slideTo) {
    if (!soundOn || !audioUnlocked || !audioCtx) return;
    try {
      var t0 = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var g = audioCtx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gainVal, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(audioCtx.destination);
      osc.start(t0); osc.stop(t0 + dur + 0.02);
    } catch (e) {}
  }
  function sfxHover() {
    var now = Date.now();
    if (now - lastHoverAt < 90) return;
    lastHoverAt = now;
    tone(880, 0.07, 0.018, "sine", 1180);
  }
  function sfxClick() { tone(620, 0.09, 0.03, "triangle", 420); }
  function sfxOpen() { tone(520, 0.14, 0.028, "sine", 880); }
  function sfxClose() { tone(760, 0.12, 0.024, "sine", 440); }
  function sfxSwitch() { tone(700, 0.08, 0.022, "triangle", 980); setTimeout(function(){ tone(980, 0.08, 0.018, "triangle", 1240); }, 60); }
  var soundBtn = document.getElementById("soundBtn");
  function updateSoundLabel() {
    if (!soundBtn) return;
    soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
    soundBtn.setAttribute("aria-label", t(soundOn ? "soundOn" : "soundOff"));
    var onI = soundBtn.querySelector(".sound-on-icon");
    var offI = soundBtn.querySelector(".sound-off-icon");
    if (onI) onI.hidden = !soundOn;
    if (offI) offI.hidden = soundOn;
  }
  window.__updateSoundLabel = updateSoundLabel;
  updateSoundLabel();
  if (soundBtn) soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    try { localStorage.setItem("ankit-opvs-sound", soundOn ? "on" : "off"); } catch (e) {}
    updateSoundLabel();
    if (soundOn) { unlockAudio(); sfxSwitch(); }
  });
  if (finePointer) {
    document.addEventListener("pointerover", function (e) {
      if (e.target.closest(".socials a,.btn,.nav-links a,.work-card,.filter,.about-links a,.footer-links a,.icon-btn,.theme-btn,.lang-wrap select,.faq-list summary,.included li,.tools li")) sfxHover();
    }, { passive: true });
  }
  document.addEventListener("click", function (e) {
    if (e.target.closest("#soundBtn")) return;
    if (e.target.closest(".lb-close")) { sfxClose(); return; }
    if (e.target.closest(".work-card")) { sfxOpen(); return; }
    if (e.target.closest("[data-theme-set]") || e.target.closest("#langSelect")) { sfxSwitch(); return; }
    if (e.target.closest("a,button,summary")) sfxClick();
  });
  select.addEventListener("change", sfxSwitch);

  /* ---------- search: work + sections + FAQ ---------- */
  var searchOverlay = document.getElementById("searchOverlay");
  var searchInput = document.getElementById("searchInput");
  var searchResults = document.getElementById("searchResults");
  var searchEmpty = document.getElementById("searchEmpty");
  var searchItems = [], searchActive = -1, searchReturnFocus = null;
  function buildSearchIndex() {
    var items = [];
    PROJECTS.forEach(function (p, i) {
      items.push({ kind: "work", label: p.title, sub: t(catKey(p.category)), hay: (p.title + " " + p.category + " " + t(catKey(p.category)) + " thumbnail poster design").toLowerCase(), project: i });
    });
    [["work","workTitle"],["services","servTitle"],["process","procTitle"],["about","aboutTitle"],["pricing","priceTitle"],["quote","quoteTitle"],["faq","faqTitle"],["contact","contactTitle"]].forEach(function (pair) {
      items.push({ kind: "section", label: t(pair[1]), sub: t("searchSection"), hay: (t(pair[1]) + " " + pair[0] + " price quote cost hire contact telegram whatsapp giridih graphic designer best design jharkhand").toLowerCase(), target: pair[0] });
    });
    document.querySelectorAll(".faq-list details").forEach(function (d, i) {
      var q = d.querySelector("summary").textContent;
      items.push({ kind: "faq", label: q, sub: t("searchFaq"), hay: (q + " " + d.querySelector("p").textContent).toLowerCase(), faq: i });
    });
    [["serv1Title","serv1Body"],["serv2Title","serv2Body"],["serv3Title","serv3Body"],["serv4Title","serv4Body"]].forEach(function (pair) {
      items.push({ kind: "section", label: t(pair[0]), sub: t("searchSection"), hay: (t(pair[0]) + " " + t(pair[1]) + " website web design hotel banquet cafe café shop business site giridih graphic designer thumbnail").toLowerCase(), target: "services" });
    });
    items.push({ kind: "section", label: "Basic Plan — ₹12,999", sub: t("navPricing"), hay: "website price plan basic plan 12999 19000 cost rate charges website banane ka price maintenance", target: "pricing" });
    items.push({ kind: "section", label: "Premium Max — ₹19,999", sub: t("navPricing"), hay: "website price plan premium max 19999 44999 christmas new year offer best value cost rate charges website banane ka price maintenance 549", target: "pricing" });
    items.push({ kind: "section", label: "Ankit opvs — Ankit Kumar Verma", sub: t("searchSection"), target: "about", hay: "ankit opvs ankitopvs ankit kumar verma ankiit kumaar ankit graphics studio designoholic.in portfolio graphic designer giridih jharkhand thumbnail website" });
    return items;
  }
  function renderSearch(q) {
    q = (q || "").trim().toLowerCase()
      .replace(/\b(?:ankit[ ._-]*(?:opvs|ovps|opv|ops|opvz)|ankti opvs)\b/g, "ankit opvs")
      .replace(/\b(?:portfilio|portfoilo|protfolio|portfoliyo)\b/g, "portfolio")
      .replace(/\b(?:giridh|girdih|giridhi|giridi|giridihh)\b/g, "giridih")
      .replace(/\b(?:thumnail|tumbnail|thambnail|thumbnil|thumb nail|thumbnel)\b/g, "thumbnail")
      .replace(/\b(?:webiste|wesbite|websit|web site)\b/g, "website")
      .replace(/\b(?:desiner|desginer|desinger)\b/g, "designer")
      .replace(/\b(?:grapic|grafic|grafik)\b/g, "graphic");
    var all = buildSearchIndex();
    searchItems = q ? all.filter(function (it) {
      return q.split(/\s+/).every(function (w) { return it.hay.indexOf(w) !== -1 || it.label.toLowerCase().indexOf(w) !== -1; });
    }) : all.slice(0, 8);
    searchActive = searchItems.length ? 0 : -1;
    searchResults.innerHTML = "";
    searchItems.forEach(function (it, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "search-item" + (i === searchActive ? " is-active" : "");
      b.setAttribute("role", "option");
      var kind = it.kind === "work" ? t("searchWork") : it.sub;
      b.innerHTML = "";
      var strong = document.createElement("strong"); strong.textContent = it.label;
      var span = document.createElement("span"); span.textContent = kind;
      b.appendChild(strong); b.appendChild(span);
      b.addEventListener("click", function () { chooseSearch(i); });
      b.addEventListener("pointerenter", function () { setSearchActive(i); });
      searchResults.appendChild(b);
    });
    searchEmpty.hidden = searchItems.length > 0;
  }
  function setSearchActive(i) {
    searchActive = i;
    searchResults.querySelectorAll(".search-item").forEach(function (el, j) {
      el.classList.toggle("is-active", j === i);
      if (j === i) el.scrollIntoView({ block: "nearest" });
    });
  }
  function chooseSearch(i) {
    var it = searchItems[i];
    if (!it) return;
    closeSearch();
    if (it.kind === "work") {
      currentFilter = "all";
      document.querySelectorAll(".filter").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-filter") === "all"); });
      renderWork();
      document.getElementById("work").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      setTimeout(function () { openLightbox(visibleProjects.indexOf(it.project)); }, reduceMotion ? 0 : 350);
    } else if (it.kind === "faq") {
      var d = document.querySelectorAll(".faq-list details")[it.faq];
      if (d) { d.open = true; d.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }); }
    } else {
      var el = document.getElementById(it.target);
      if (el) el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  }
  function openSearch() {
    searchReturnFocus = document.activeElement;
    searchOverlay.hidden = false;
    document.body.style.overflow = "hidden";
    navLinks.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    renderSearch("");
    searchInput.value = "";
    setTimeout(function () { searchInput.focus(); }, 30);
    sfxOpen();
  }
  function closeSearch() {
    if (searchOverlay.hidden) return;
    searchOverlay.hidden = true;
    document.body.style.overflow = "";
    sfxClose();
    if (searchReturnFocus) searchReturnFocus.focus();
  }
  ["searchBtn", "searchBtnMobile"].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener("click", openSearch);
  });
  document.getElementById("searchClose").addEventListener("click", closeSearch);
  searchOverlay.addEventListener("click", function (e) { if (e.target === searchOverlay) closeSearch(); });
  searchInput.addEventListener("input", function () { renderSearch(searchInput.value); });
  document.addEventListener("keydown", function (e) {
    var typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement && document.activeElement.tagName || "");
    if ((e.key === "/" && !typing) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault(); openSearch(); return;
    }
    if (searchOverlay.hidden) return;
    if (e.key === "Escape") closeSearch();
    else if (e.key === "ArrowDown") { e.preventDefault(); if (searchItems.length) setSearchActive((searchActive + 1) % searchItems.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); if (searchItems.length) setSearchActive((searchActive - 1 + searchItems.length) % searchItems.length); }
    else if (e.key === "Enter" && document.activeElement === searchInput) { e.preventDefault(); chooseSearch(searchActive); }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
