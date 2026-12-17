/* ankit opvs portfolio — language, work gallery, lightbox, form. */
(function () {
  "use strict";

  var LANGS = ["en", "hi", "es", "fr", "de"];
  var TITLES = {
    en: "ankit opvs — Thumbnail Designer & Graphic Designer, Jharkhand, India",
    hi: "ankit opvs — थंबनेल डिज़ाइनर और ग्राफ़िक डिज़ाइनर, झारखंड, भारत",
    es: "ankit opvs — Diseñador de miniaturas y diseñador gráfico, Jharkhand, India",
    fr: "ankit opvs — Designer de miniatures et graphiste, Jharkhand, Inde",
    de: "ankit opvs — Thumbnail-Designer & Grafikdesigner, Jharkhand, Indien"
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
      img.alt = p.title + " — thumbnail design by ankit opvs";
      img.loading = "lazy";
      img.width = 800; img.height = 450;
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
    lbImg.alt = p.title + " — thumbnail design by ankit opvs";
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
    select.value = lang;
    document.querySelectorAll(".theme-btn").forEach(function (b) { b.setAttribute("aria-label", t("themeLabel")); });
    document.querySelectorAll(".theme-menu,.theme-mobile-row").forEach(function (m) { m.setAttribute("aria-label", t("themeLabel")); });
    document.querySelectorAll(".wa-link").forEach(function (a) {
      a.href = "https://wa.me/919507032624?text=" + encodeURIComponent(t("waMsg"));
    });
    try { localStorage.setItem("ankit-opvs-lang", lang); } catch (e) {}
    renderWork();
    if (!lb.hidden) showLb();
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
  var sections = ["work", "services", "process", "about", "quote", "faq", "contact"];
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

  /* ---------- contact form: brief copy karke Telegram kholo ---------- */
  var form = document.getElementById("briefForm");
  var status = document.getElementById("formStatus");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var name = (data.get("name") || "").toString().trim();
    var contact = (data.get("contact") || "").toString().trim();
    var type = (data.get("type") || "").toString().trim();
    var budget = (data.get("budget") || "").toString().trim();
    var message = (data.get("message") || "").toString().trim();
    if (!name || !contact || !message) {
      status.textContent = t("formErr");
      return;
    }
    var lines = [
      "Hi Ankit, main " + name + " hoon. Thumbnail ke liye message kar raha/rahi hoon.",
      "Project: " + type,
      budget ? "Budget: " + budget : null,
      "Mera contact: " + contact,
      "",
      message
    ].filter(function (l) { return l !== null; });
    var brief = lines.join("\n");
    function openTg() {
      status.textContent = t("formOk");
      window.open("https://t.me/ankit_graphic_studio", "_blank", "noopener");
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

  document.getElementById("year").textContent = new Date().getFullYear();
})();
