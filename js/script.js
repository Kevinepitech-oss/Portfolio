document.addEventListener("DOMContentLoaded", () => {
  const $ = id => document.getElementById(id);
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} }
  };
  const SOLID = ["fa-database", "fa-terminal", "fa-network-wired", "fa-bug", "fa-lock"];
  const FORM_URL = "https://formspree.io/f/mgvnrlge";
  const MSG = {
    fr: { sending: "Envoi en cours...", ok: "✅ Message envoyé avec succès !", err: "⚠️ Une erreur est survenue.", net: "❌ Erreur réseau.", avail: "Alternance", theme: "Changer de thème", lang: "Passer en anglais", open: "Ouvrir le menu", close: "Fermer le menu" },
    en: { sending: "Sending...", ok: "✅ Message sent successfully!", err: "⚠️ Something went wrong.", net: "❌ Network error.", avail: "Work-study", theme: "Toggle theme", lang: "Switch to French", open: "Open menu", close: "Close menu" }
  };
  let lang = store.get("lang") === "en" ? "en" : "fr";

  const set = (id, v) => { const e = $(id); if (e) e.textContent = v; };
  const setHTML = (id, v) => { const e = $(id); if (e) e.innerHTML = v; };
  const faIcon = s => `<i class="${SOLID.includes(s.icon) ? "fa-solid" : "fa-brands"} ${s.icon}" aria-hidden="true"></i>`;
  const timeline = items => items.map((it, i) => `
    <div class="timeline-item reveal active" style="transition-delay:0.${i + 1}s">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <span class="timeline-date">${it.date}</span><h3>${it.title}</h3><h4>${it.subtitle}</h4><p>${it.description}</p>
      </div>
    </div>`).join("");

  // ---------- Thème (sombre par défaut) ----------
  const themeBtn = $("theme-toggle");
  const light = store.get("theme") === "light";
  document.body.classList.toggle("light-mode", light);
  if (themeBtn) {
    themeBtn.setAttribute("aria-pressed", light);
    themeBtn.addEventListener("click", () => {
      const l = document.body.classList.toggle("light-mode");
      store.set("theme", l ? "light" : "dark");
      themeBtn.setAttribute("aria-pressed", l);
    });
  }

  // ---------- Menu mobile ----------
  const burger = $("hamburger"), nav = $("nav-links");
  const setMenu = open => {
    if (!burger || !nav) return;
    nav.classList.toggle("active", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", MSG[lang][open ? "close" : "open"]);
    const i = burger.querySelector("i");
    if (i) { i.classList.toggle("fa-bars", !open); i.classList.toggle("fa-xmark", open); }
  };
  burger?.addEventListener("click", () => setMenu(!nav.classList.contains("active")));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  // ---------- Contenu ----------
  function render() {
    if (typeof portfolioData === "undefined") return;
    const d = portfolioData[lang], c = portfolioData.config, m = MSG[lang];
    document.documentElement.lang = lang;
    const lt = $("lang-toggle-text");
    if (lt) { const t = lang === "fr" ? "EN" : "FR"; lt.textContent = t; lt.dataset.text = t; }
    $("lang-btn")?.setAttribute("aria-label", m.lang);
    themeBtn?.setAttribute("aria-label", m.theme);
    setMenu(false);

    const page = (location.pathname.split("/").pop() || "index.html");
    document.querySelectorAll(".nav-links > a").forEach(a => {
      const h = a.getAttribute("href");
      const key = { "index.html": "home", "profil.html": "profile", "skills.html": "skills", "projects.html": "projects", "contact.html": "contact" }[h];
      if (key) a.textContent = d.nav[key];
      if (h === page) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      a.classList.toggle("active-link", h === page);
    });
    const foot = document.querySelector(".footer p"); if (foot) foot.textContent = d.footer;

    // Accueil
    if ($("hero-title")) {
      set("hero-title", d.hero.title);
      setHTML("hero-subtitle", d.hero.subtitle);
      let meta = $("hero-meta");
      if (!meta) { meta = document.createElement("div"); meta.id = "hero-meta"; meta.className = "hero-meta"; $("hero-subtitle").after(meta); }
      meta.innerHTML = `<span><i class="fa-solid fa-calendar-check" aria-hidden="true"></i> ${m.avail} ${c.availability}</span><span><i class="fa-solid fa-location-dot" aria-hidden="true"></i> ${c.location}</span>`;
      setHTML("hero-btn-profile", `${d.hero.btnProfile} <i class="fa-solid fa-arrow-right" aria-hidden="true" style="margin-left:8px"></i>`);
      const cv = $("hero-btn-cv");
      cv.innerHTML = `<i class="fa-solid fa-file-pdf" aria-hidden="true" style="margin-right:8px"></i> ${d.hero.btnCv}`;
      cv.href = c.cvUrl;
      set("features-title", d.features.title); set("features-subtitle", d.features.subtitle);
      setHTML("dynamic-features", d.features.items.map((it, i) =>
        `<div class="expertise-card reveal active" style="transition-delay:0.${i + 1}s"><i class="fa-solid ${it.icon}" aria-hidden="true"></i><h3>${it.title}</h3><p>${it.text}</p></div>`).join(""));
    }

    // Profil
    if ($("profile-header-title")) {
      set("profile-header-title", d.profilePage.headerTitle); set("profile-header-subtitle", d.profilePage.headerSubtitle);
      set("timeline-exp-title", d.experience.title); set("timeline-exp-subtitle", d.experience.subtitle);
      setHTML("dynamic-timeline-exp", timeline(d.experience.items));
      set("timeline-edu-title", d.education.title); set("timeline-edu-subtitle", d.education.subtitle);
      setHTML("dynamic-timeline-edu", timeline(d.education.items));
      set("passions-title", d.passions.title); set("passions-subtitle", d.passions.subtitle);
      setHTML("dynamic-passions", d.passions.items.map((it, i) => `
        <div class="passion-card reveal active" role="button" tabindex="0" aria-expanded="false" style="transition-delay:0.${i + 1}s">
          <img src="${it.imageSrc}" alt="" class="passion-img" loading="lazy"><div class="passion-overlay"></div>
          <div class="passion-info">
            <div class="passion-header"><h3><i class="fa-solid ${it.icon}" aria-hidden="true"></i> ${it.title}</h3><i class="fa-solid fa-chevron-down passion-toggle-icon" aria-hidden="true"></i></div>
            <div class="passion-desc"><p>${it.description}</p></div>
          </div>
        </div>`).join(""));
    }

    // Compétences
    if ($("skills-header-title")) {
      const s = d.skillsPage, cat = s.categories;
      set("skills-header-title", s.headerTitle); set("skills-header-subtitle", s.headerSubtitle); set("skills-section-subtitle", s.sectionSubtitle);
      setHTML("skills-btn-projects", `${s.btnProjects} <i class="fa-solid fa-arrow-right" aria-hidden="true" style="margin-left:8px"></i>`);
      const card = (title, ic, delay, list, special) => `
        <div class="skill-card ${special ? "skill-card-special" : ""} reveal active" style="transition-delay:${delay}s">
          <div class="skill-card-header"><i class="fa-solid ${ic}" aria-hidden="true" style="color:var(--accent-primary)"></i> ${title}</div>
          ${special ? `<p style="font-size:.85rem;margin-bottom:15px">${cat.cyberSubtitle}</p>` : ""}
          <div class="stack-icons">${list.map(k => `<span style="--hover-color:${k.color}">${faIcon(k)} ${k.name}</span>`).join("")}</div>
        </div>`;
      setHTML("dynamic-skills",
        card(cat.frontend, "fa-desktop", 0.1, d.skills.frontend) + card(cat.backend, "fa-server", 0.2, d.skills.backend) +
        card(cat.devops, "fa-gears", 0.3, d.skills.devops) + card(cat.cyber, "fa-crosshairs", 0.4, d.skills.cybersecurity, true));
    }

    // Projets
    if ($("projects-header-title")) {
      const p = d.projectsPage;
      set("projects-header-title", p.headerTitle); set("projects-header-subtitle", p.headerSubtitle);
      set("major-title", p.majorTitle); set("major-subtitle", p.majorSubtitle);
      set("minor-title", p.minorTitle); set("minor-subtitle", p.minorSubtitle);
      const media = (pr, alt) => pr.image ? `<img src="${pr.image}" alt="${alt}" loading="lazy">` : `<i class="fa-solid ${pr.icon}" aria-hidden="true"></i>`;
      setHTML("dynamic-major-projects", d.projects.major.map(pr => `
        <article class="case-study ${pr.reverse ? "reverse" : ""} reveal active">
          <div class="case-text"><span class="badge">${pr.badge}</span><h3>${pr.title}</h3><p>${pr.description}</p>
            <a href="${pr.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary"><i class="fa-brands fa-github" aria-hidden="true" style="margin-right:8px"></i> ${p.btnCode}<span class="sr-only"> — ${pr.title}</span></a></div>
          <div class="case-image"><div class="placeholder-img" style="${pr.image ? "border:none;background:transparent;" : ""}">${media(pr, pr.title)}</div></div>
        </article>`).join(""));
      setHTML("dynamic-minor-projects", d.projects.minor.map((pr, i) => `
        <article class="work-card reveal active" style="transition-delay:${(i + 1) * 0.1}s">
          <div class="card-img">${media(pr, "")}</div>
          <div class="card-content"><h4>${pr.title}</h4><p>${pr.description}</p>
            <small style="display:block;margin-bottom:10px">${p.techLabel} ${pr.tech}</small>
            <a href="${pr.githubUrl}" target="_blank" rel="noopener noreferrer" class="text-link card-link"><i class="fa-brands fa-github" aria-hidden="true"></i> ${p.btnRepo}<span class="sr-only"> — ${pr.title}</span></a></div>
        </article>`).join(""));
    }

    // Contact
    if ($("contact-header-title")) {
      const k = d.contactPage;
      set("contact-header-title", k.headerTitle); set("contact-header-subtitle", k.headerSubtitle);
      set("form-title", k.formTitle); set("label-email", k.formEmailLabel); set("label-message", k.formMessageLabel);
      $("input-email").placeholder = k.formEmailPlaceholder; $("input-message").placeholder = k.formMessagePlaceholder;
      set("btn-submit", k.formBtn); set("info-intro", k.introText);
      setHTML("dynamic-contact-info", k.cards.map((cd, i) => {
        const ext = /^https?:/.test(cd.link);
        return `<a href="${cd.link}" class="contact-card-link reveal active" style="transition-delay:0.${i + 1}s" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ""}>
          <i class="${cd.type === "brand" ? "fa-brands" : "fa-solid"} ${cd.icon} contact-card-icon" aria-hidden="true"></i>
          <div class="contact-card-info"><span class="contact-card-label">${cd.label}</span><span class="contact-card-value">${cd.value}</span></div>
          <i class="fa-solid fa-arrow-up-right-from-square contact-card-arrow" aria-hidden="true"></i></a>`;
      }).join(""));
    }
  }

  $("lang-btn")?.addEventListener("click", e => {
    e.preventDefault();
    lang = lang === "fr" ? "en" : "fr";
    store.set("lang", lang);
    render();
  });
  render();

  // ---------- Cartes « passions » (clavier + souris, un seul écouteur) ----------
  const toggleCard = el => el.setAttribute("aria-expanded", el.classList.toggle("is-open"));
  document.addEventListener("click", e => { const c = e.target.closest(".passion-card"); if (c) toggleCard(c); });
  document.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.matches(".passion-card")) { e.preventDefault(); toggleCard(e.target); }
  });

  // ---------- Apparition au scroll ----------
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("active"); o.unobserve(en.target); } }), { threshold: 0, rootMargin: "0px 0px -8% 0px" })
    : null;
  document.querySelectorAll(".reveal:not(.active)").forEach(el => io ? io.observe(el) : el.classList.add("active"));

  const si = $("scroll-indicator");
  if (si) window.addEventListener("scroll", () => {
    const hide = window.scrollY > 100;
    si.style.opacity = hide ? "0" : "1"; si.style.visibility = hide ? "hidden" : "visible";
  }, { passive: true });

  // ---------- Formulaire ----------
  const form = $("contact-form"), status = $("form-status");
  form?.addEventListener("submit", async e => {
    e.preventDefault();
    const m = MSG[lang], btn = $("btn-submit");
    status.textContent = m.sending; btn.disabled = true;
    try {
      const r = await fetch(FORM_URL, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (r.ok) { status.textContent = m.ok; form.reset(); } else status.textContent = m.err;
    } catch { status.textContent = m.net; }
    finally { btn.disabled = false; }
  });

  // ---------- Logo : le point saute (le logo reste un lien vers l'accueil) ----------
  document.querySelectorAll(".logo-dot").forEach(dot => dot.addEventListener("click", e => {
    e.preventDefault(); e.stopPropagation();
    dot.classList.remove("dot-jump"); void dot.offsetWidth; dot.classList.add("dot-jump");
  }));

  // ---------- Halo souris (souris uniquement, pas de mouvement réduit) ----------
  if (matchMedia("(hover:hover) and (pointer:fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glow = document.createElement("div"); glow.className = "mouse-glow"; glow.setAttribute("aria-hidden", "true");
    document.body.appendChild(glow);
    let x = 0, y = 0, queued = false;
    document.addEventListener("mousemove", e => {
      x = e.clientX; y = e.clientY; glow.style.opacity = "1";
      if (!queued) { queued = true; requestAnimationFrame(() => { glow.style.transform = `translate(${x - 125}px,${y - 125}px)`; queued = false; }); }
    }, { passive: true });
    document.addEventListener("mouseleave", () => { glow.style.opacity = "0"; });
  }
});