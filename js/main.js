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

  /* ---------- Header ---------- */
  document.title = `${P.name || "Portfolio"} — ${P.role || "Flutter Apps"}`;
  $("name").textContent = P.name || "";
  $("role").textContent = P.role || "";
  $("bio").textContent = P.bio || "";
  const L = P.links || {};
  if (L.github) $("links").append(linkBtn("GitHub", L.github, "btn ghost"));
  if (L.linkedin) $("links").append(linkBtn("LinkedIn", L.linkedin, "btn ghost"));
  if (L.email) $("links").append(el("a", { class: "btn ghost", href: `mailto:${L.email}`, text: "Email" }));
  if (L.cv) $("links").append(linkBtn("Download CV", L.cv, "btn primary"));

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

  const renderGrid = () => {
    $("grid").replaceChildren(...APPS.map(card));
    $("count").textContent = `(${APPS.length})`;
    updateArrows();
  };

  /* ---------- Horizontal card list ---------- */
  const grid = $("grid");
  // Each arrow click moves by however many whole cards fit on screen.
  const step = () => {
    const w = (grid.querySelector(".card")?.offsetWidth || 300) + 22;
    return Math.max(1, Math.floor(grid.clientWidth / w)) * w;
  };
  function updateArrows() {
    const max = grid.scrollWidth - grid.clientWidth - 2;
    $("prev").disabled = grid.scrollLeft <= 2;
    $("next").disabled = grid.scrollLeft >= max;
  }
  $("prev").addEventListener("click", () => grid.scrollBy({ left: -step(), behavior: "smooth" }));
  $("next").addEventListener("click", () => grid.scrollBy({ left: step(), behavior: "smooth" }));
  grid.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);

  /* ---------- Demo modal ---------- */
  const modal = $("modal"), frame = $("frame"), loader = $("loader");
  const DEVICE_W = 414, DEVICE_H = 868; // phone frame incl. bezel

  const fitDevice = () => {
    const s = Math.min(1, (window.innerHeight - 48) / DEVICE_H, (window.innerWidth - 380) / DEVICE_W);
    $("deviceWrap").style.setProperty("--s", Math.max(0.4, s).toFixed(3));
  };

  function openDemo(app) {
    const d = demoOf(app);
    if (isSmallScreen()) { window.open(d.open, "_blank", "noopener"); return; }

    $("modal-title").textContent = app.name;
    $("modal-desc").textContent = app.description || app.tagline || "";
    $("modal-tags").replaceChildren(...(app.tags || []).map((t) => el("span", { class: "tag", text: t })));
    $("modal-hint").textContent = app.demo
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
    waitForApp(!!app.demo);
    // Figma pads the prototype inside its embed; zooming the iframe crops that padding away.
    frame.style.transform = app.demo || app.prototype ? "" : `scale(${app.figmaZoom || 1.33})`;
    frame.parentElement.classList.toggle("live", !!app.demo);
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

  renderGrid();
})();
