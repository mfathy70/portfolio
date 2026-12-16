(function () {
  const P = window.PROFILE || {};
  const APPS = window.APPS || [];
  const $ = (id) => document.getElementById(id);

  const el = (tag, attrs = {}, children = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    [].concat(children).forEach((c) => c && n.append(c));
    return n;
  };

  const linkBtn = (label, href, cls = "btn") =>
    el("a", { class: cls, href, target: "_blank", rel: "noopener", text: label });

  const initials = (name) =>
    name.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  // Phones and narrow screens: open the demo full-screen instead of in a frame.
  const isSmallScreen = () => window.matchMedia("(max-width: 760px)").matches;

  // Turns a normal Figma share link into an embeddable, clickable prototype.
  const figmaEmbed = (link) => {
    try {
      const u = new URL(link);
      u.pathname = u.pathname.replace(/^\/(design|file)\//, "/proto/");
      u.searchParams.set("hide-ui", "1");
      u.searchParams.set("scaling", "contain");
      return "https://www.figma.com/embed?embed_host=share&url=" + encodeURIComponent(u.toString());
    } catch { return link; }
  };

  // What "Try" opens: the real Flutter web build, or the Figma prototype.
  const demoOf = (app) => {
    if (app.demo) return { frame: app.demo, open: app.demo, label: "▶ Try live", badge: "● Live demo" };
    if (app.prototype) return { frame: app.prototype, open: app.prototype, label: "▶ Try prototype", badge: "◆ Interactive prototype" };
    if (app.figma) return { frame: figmaEmbed(app.figma), open: app.figma, label: "▶ Try prototype", badge: "◆ Interactive prototype" };
    return null;
  };

  /* ---------- Icons (inline SVG, stroke style) ---------- */
  const ICONS = {
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    phoneCall: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
    phone: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
    plug: '<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z"/>',
    bolt: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
    card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/><path d="M6 15h4"/>',
    brush: '<path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/>',
    code: '<path d="m16 18 6-6-6-6"/><path d="m8 6-6 6 6 6"/>'
  };
  const icon = (name, size = 22) => {
    const span = el("span", { class: "ico", "aria-hidden": "true" });
    span.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.code}</svg>`;
    return span;
  };

  /* ---------- Header, hero, about, footer ---------- */
  const L = P.links || {};
  document.title = `${P.name || "Portfolio"} — ${P.role || "Developer"}`;


  $("name").textContent = P.name || "";
  $("role").textContent = P.role || "";

  const socials = () => [
    L.github && el("a", { class: "social", href: L.github, target: "_blank", rel: "noopener", "aria-label": "GitHub" }, icon("github", 16)),
    L.linkedin && el("a", { class: "social", href: L.linkedin, target: "_blank", rel: "noopener", "aria-label": "LinkedIn" }, icon("linkedin", 16)),
    L.email && el("a", { class: "social", href: `mailto:${L.email}`, "aria-label": "Email" }, icon("mail", 16))
  ].filter(Boolean);
  $("socials").replaceChildren(...socials());
  $("footerSocials").replaceChildren(...socials());

  const cvBtn = () => el("a", { class: "btn primary", href: L.cv, target: "_blank", rel: "noopener" }, [icon("download", 16), "Download CV"]);
  if (L.cv) {
    $("heroActions").append(el("a", { class: "btn outline", href: L.cv, target: "_blank", rel: "noopener", text: "Download CV" }));
    $("aboutActions").append(cvBtn());
  } else {
    $("heroActions").append(el("a", { class: "btn outline", href: "#portfolio", text: "See my work" }));
    $("aboutActions").append(el("a", { class: "btn primary", href: "#contact" }, [icon("mail", 16), "Get in touch"]));
  }

  // Stats come from the projects themselves, so they never go stale.
  const WEBSITES = window.WEBSITES || [];
  const total = APPS.length + WEBSITES.length;
  const stats = (P.stats || [{ value: "auto", label: "Live projects" }]).map((x) => [x.value === "auto" ? total : x.value, x.label]);
  $("stats").replaceChildren(...stats.map(([n, label]) =>
    el("div", { class: "stat" }, [el("strong", { text: `${n}` }), el("span", { text: label })])));

  // Portrait is optional: without one the hero and About run full width.
  const isCutout = (src) => /\.png$/i.test(src || "");
  const photo = (src) => isCutout(src)
    ? el("div", { class: "cutout-clip" }, el("img", { src, alt: P.name || "" }))
    : el("img", { src, alt: P.name || "" });
  const aboutSrc = P.aboutPhoto || P.photo;
  document.querySelector(".hero").classList.toggle("no-photo", !P.photo);
  document.querySelector(".about").classList.toggle("no-photo", !aboutSrc);
  if (P.photo) {
    $("photo").replaceChildren(photo(P.photo));
    $("photo").classList.toggle("cutout", isCutout(P.photo));
  }
  if (aboutSrc) {
    $("aboutPhoto").replaceChildren(photo(aboutSrc));
    $("aboutPhoto").classList.toggle("cutout", isCutout(aboutSrc));
  }

  $("servicesSub").textContent = P.servicesSub || "";
  $("servicesList").replaceChildren(...(P.services || []).map((x) =>
    el("article", { class: "service" }, [icon(x.icon, 34), el("h3", { text: x.title }), el("p", { text: x.text })])));
  $("serviceSelect").addEventListener("change", (e) => e.target.classList.toggle("filled", !!e.target.value));
  $("serviceSelect").append(...(P.services || []).map((x) => el("option", { text: x.title })));

  $("aboutSub").textContent = P.aboutSub || "";
  // "**word**" → bold; built with DOM nodes, never innerHTML.
  const rich = (t) => t.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? el("strong", { text: part }) : part));
  $("bio").replaceChildren(...(P.about || P.bio || "").split("\n\n").map((t) => el("span", { class: "para" }, rich(t))));
  $("timeline").replaceChildren(...(P.experience || []).map((x) =>
    el("li", { class: "tl-item" + (x.edu ? " edu" : "") }, [
      el("span", { class: "tl-when", text: x.when }),
      el("h3", { text: x.title }),
      el("p", { class: "tl-where", text: x.where }),
      x.text ? el("p", { class: "tl-text", text: x.text }) : null
    ])));
  $("timeline").hidden = !(P.experience || []).length;
  // Skills drift slowly to the left forever: the list is drawn twice and the
  // track slides by exactly one copy, so the loop has no visible seam.
  const skill = (x) => {
    const { name, icon: slug } = typeof x === "string" ? { name: x } : x;
    const mark = slug
      ? el("img", { src: `https://cdn.simpleicons.org/${slug}/e8e8e8`, alt: "", loading: "lazy" })
      : el("span", { text: name.slice(0, 2) });
    return el("div", { class: "skill" }, [el("div", { class: "ring" }, mark), el("p", { text: name })]);
  };
  const skillList = P.skills || [];
  const copy = (hidden) => el("div", { class: "skills-copy", ...(hidden ? { "aria-hidden": "true" } : {}) }, skillList.map(skill));
  const track = el("div", { class: "skills-track" }, [copy(false), copy(true)]);
  track.style.setProperty("--dur", `${Math.max(20, skillList.length * 4)}s`);
  $("skills").replaceChildren(track);

  const fc = [];
  if (L.email) fc.push(el("a", { href: `mailto:${L.email}` }, [icon("mail", 18), L.email]));
  if (L.phone) fc.push(el("a", { href: `tel:${L.phone.replace(/\s/g, "")}` }, [icon("phoneCall", 18), L.phone]));
  $("footerContact").replaceChildren(...fc);
  $("copyright").textContent = `© ${new Date().getFullYear()} ${P.name || ""}`;

  // No server on GitHub Pages: the form opens the visitor's email app with everything filled in.
  $("contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    const lines = [`Name: ${f.name}`, `Email: ${f.email}`];
    if (f.phone) lines.push(`Phone: ${f.phone}`);
    if (f.service) lines.push(`Service: ${f.service}`);
    if (f.timeline) lines.push(`Timeline: ${f.timeline}`);
    const body = [...lines, "", f.details].join("\n");
    const subject = `Project inquiry${f.service ? ` — ${f.service}` : ""}`;
    window.location.href = `mailto:${L.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  /* ---------- Cards ---------- */
  const card = (app) => {
    const cover = el("div", { class: "cover", style: `--c:${app.color || "#5B8CFF"}` });
    if (app.coverBg) cover.style.background = app.coverBg;
    if (app.cover) cover.append(el("img", { src: app.cover, alt: `${app.name} screenshot`, loading: "lazy" }));
    else if (app.logo) cover.append(el("img", { class: "logo", src: app.logo, alt: `${app.name} logo` }));
    else cover.append(el("span", { class: "mono", text: initials(app.name) }));
    const d = demoOf(app);
    if (d) cover.append(el("span", { class: "live-badge", text: d.badge }));

    const actions = el("div", { class: "actions" });
    if (d) actions.append(el("button", { class: "btn primary", text: d.label, onclick: () => openDemo(app) }));
    if (app.apk) actions.append(linkBtn("⬇ APK", app.apk));
    if (app.video) actions.append(linkBtn("Video", app.video));
    if (app.repo) actions.append(linkBtn("Code", app.repo));

    return el("article", { class: "card" }, [
      cover,
      el("div", { class: "card-body" }, [
        el("h3", { text: app.name }),
        el("p", { class: "tagline", text: app.tagline || "" }),
        el("div", { class: "tags" }, (app.tags || []).map((t) => el("span", { class: "tag", text: t }))),
        actions
      ])
    ]);
  };

  /* ---------- Sections: each one is a horizontal card list ---------- */
  const SECTIONS = [
    { title: "Mobile Apps", items: APPS, kind: "phone" },
    { title: "Websites", items: WEBSITES, kind: "browser" }
  ];

  const section = ({ title, items, kind }) => {
    const grid = el("div", { class: "grid" }, items.map((app) => card({ ...app, kind })));
    const prev = el("button", { class: "arrow", "aria-label": `Previous ${title}`, text: "‹" });
    const next = el("button", { class: "arrow", "aria-label": `Next ${title}`, text: "›" });
    // Each arrow click moves by however many whole cards fit on screen.
    const step = () => {
      const w = (grid.querySelector(".card")?.offsetWidth || 300) + 22;
      return Math.max(1, Math.floor(grid.clientWidth / w)) * w;
    };
    const update = () => {
      prev.disabled = grid.scrollLeft <= 2;
      next.disabled = grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 2;
      // Nothing to scroll (e.g. a single card): hide the arrows altogether.
      prev.parentElement.hidden = prev.disabled && next.disabled;
    };
    prev.addEventListener("click", () => grid.scrollBy({ left: -step(), behavior: "smooth" }));
    next.addEventListener("click", () => grid.scrollBy({ left: step(), behavior: "smooth" }));
    grid.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const node = el("section", { class: "apps-section" }, [
      el("div", { class: "section-head" }, [
        el("h2", {}, [title + " ", el("span", { class: "count", text: `(${items.length})` })]),
        el("div", { class: "scroll-btns" }, [prev, next])
      ]),
      grid
    ]);
    requestAnimationFrame(update);
    return node;
  };

  const renderSections = () => {
    $("sections").replaceChildren(...SECTIONS.filter((x) => x.items.length).map(section));
  };

  /* ---------- Demo modal ---------- */
  const modal = $("modal"), frame = $("frame"), loader = $("loader");
  // Frame sizes incl. bezel: a phone for apps, a desktop browser window for websites.
  const FRAMES = { phone: [414, 868], browser: [1280, 820] };
  let frameKind = "phone";

  const fitDevice = () => {
    const [w, h] = FRAMES[frameKind];
    const s = Math.min(1, (window.innerHeight - 48) / h, (window.innerWidth - 380) / w);
    const wrap = $("deviceWrap");
    wrap.style.setProperty("--s", Math.max(frameKind === "phone" ? 0.4 : 0.3, s).toFixed(3));
    wrap.style.setProperty("--w", w + "px");
    wrap.style.setProperty("--h", h + "px");
  };

  function openDemo(app) {
    const d = demoOf(app);
    if (isSmallScreen()) { window.open(d.open, "_blank", "noopener"); return; }

    $("modal-title").textContent = app.name;
    $("modal-desc").textContent = app.description || app.tagline || "";
    $("modal-tags").replaceChildren(...(app.tags || []).map((t) => el("span", { class: "tag", text: t })));
    frameKind = app.kind === "browser" ? "browser" : "phone";
    $("device").classList.toggle("browser", frameKind === "browser");
    $("browserUrl").textContent = app.url || "";
    $("modal-hint").textContent = frameKind === "browser"
      ? "Tip: this is the real site running on sample data — use the demo buttons on its home page to sign in as each role."
      : app.demo
      ? "Tip: this is the real app compiled to web. Some native-only features may be simulated."
      : app.prototype
        ? "Tip: use it like the real app — tap the buttons and drag to scroll."
        : "Tip: this is a clickable Figma prototype of the app's design — tap around to explore the flows.";
    const acts = [];
    if (app.apk) acts.push(linkBtn("⬇ Download APK", app.apk));
    if (app.video) acts.push(linkBtn("Watch video", app.video));
    if (app.repo) acts.push(linkBtn("Source code", app.repo));
    $("modal-actions").replaceChildren(...acts);

    $("loaderText").textContent = `Loading ${app.name}…`;
    const logo = $("loaderLogo");
    logo.replaceChildren();
    logo.style.background = app.coverBg || app.color || "";
    if (app.logo) logo.append(el("img", { src: app.logo, alt: "" }));
    logo.hidden = !app.logo;
    loader.hidden = false;
    waitForApp(!!app.demo && frameKind === "phone");
    // Figma pads the prototype inside its embed; zooming the iframe crops that padding away.
    frame.style.transform = app.demo || app.prototype ? "" : `scale(${app.figmaZoom || 1.33})`;
    frame.parentElement.classList.toggle("live", !!app.demo && frameKind === "phone");
    frame.src = d.frame;
    fitDevice();
    modal.hidden = false;
    document.body.classList.add("lock");
    modal.querySelector(".close").focus();
  }

  function closeDemo() {
    modal.hidden = true;
    clearInterval(waitTimer);
    frame.src = "about:blank"; // stops the app so it doesn't keep running
    document.body.classList.remove("lock");
  }

  // A Flutter app's page loads long before the app draws, so the loader stays
  // until the app shows its first frame, not just until the page loads.
  let waitTimer = null;
  function waitForApp(isFlutter) {
    clearInterval(waitTimer);
    const started = Date.now();
    let loaded = false;
    frame.onload = () => {
      if (frame.src === "about:blank") return;
      loaded = true;
      if (!isFlutter) { loader.hidden = true; return; }
      try { frame.contentWindow.addEventListener("flutter-first-frame", done); } catch { done(); }
    };
    function done() { clearInterval(waitTimer); setTimeout(() => (loader.hidden = true), 150); }
    if (!isFlutter) return;
    waitTimer = setInterval(() => {
      if (Date.now() - started > 45000) return done();
      try {
        const doc = frame.contentDocument;
        const view = doc && doc.querySelector("flutter-view, flt-glass-pane");
        const root = view && (view.shadowRoot || view);
        if (loaded && root && root.querySelector("canvas, flt-scene")) done();
      } catch { if (loaded) done(); }
    }, 250);
  }
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeDemo(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeDemo(); });
  window.addEventListener("resize", fitDevice);

  renderSections();
})();
