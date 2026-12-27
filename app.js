/* Editorial interactions: 3D CaseStackScroll, pinned statement, hardware reel, rotary dial, live guide. */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const THEME_KEY = "ag_portfolio_theme_v2";
  const REDUCED = () =>
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function statusChip(label, tone) {
    const safeTone = ["active", "wip", "proto", "paused"].includes(tone) ? tone : "paused";
    return el("span", `status-chip tone-${safeTone}`, label);
  }

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function safeHref(url) {
    if (typeof url !== "string") return null;
    try {
      const p = new URL(url);
      return p.protocol === "https:" ? p.href : null;
    } catch {
      return null;
    }
  }

  function extLink(label, url, cls) {
    const href = safeHref(url);
    if (!href) return null;
    const a = el("a", cls, label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  }

  function toast(msg) {
    const node = document.getElementById("toast");
    if (!node) return;
    node.textContent = msg;
    node.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => { node.hidden = true; }, 2200);
  }

  /* ── 1. Dynamic Meta, Word-Split Bio, Stats & Statement Words ── */
  function initHero() {
    const ac = window.getAcademicStatus(new Date());
    const pinPill = document.getElementById("pin-academic-pill");
    const bio = document.getElementById("hero-bio");
    const yearEl = document.getElementById("copyright-year");

    if (pinPill) pinPill.textContent = `${ac.gradeLabel} · ${ac.stream} · Roadmap: NDA`;
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    if (bio) {
      const frag = document.createDocumentFragment();
      const words = DATA.bio.split(" ");
      words.forEach((w, idx) => {
        frag.appendChild(el("span", "bio-word", w));
        if (idx < words.length - 1) frag.appendChild(document.createTextNode(" "));
      });
      bio.replaceChildren(frag);
    }

    const stats = document.getElementById("hero-stats");
    if (stats) {
      const frag = document.createDocumentFragment();
      DATA.stats.forEach((s) => {
        const wrap = el("div", "stat-item");
        wrap.appendChild(el("dd", "", s.value));
        wrap.appendChild(el("dt", "", s.label));
        frag.appendChild(wrap);
      });
      stats.replaceChildren(frag);
    }

    const pin = document.getElementById("pin-statement");
    if (pin) {
      const frag = document.createDocumentFragment();
      DATA.statementWords.forEach((w, idx) => {
        const span = el("span", "word", w);
        span.dataset.idx = String(idx);
        frag.appendChild(span);
        if (idx < DATA.statementWords.length - 1) frag.appendChild(document.createTextNode(" "));
      });
      pin.replaceChildren(frag);
    }
  }

  /* ── 2. Jumping Persistent Bot (adamperlis.com Buddy) + Head-Only Mouse Tracking ── */
  const guide = { paused: false, currentKey: "", timer: null };

  function hopBot() {
    const orb = document.getElementById("guide-orb");
    if (!orb || REDUCED()) return;
    orb.classList.remove("is-hopping");
    void orb.offsetWidth;
    orb.classList.add("is-hopping");
  }

  function seatBot(key) {
    const bot = document.getElementById("buddy-float");
    if (!bot) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    if (vw <= 768) return;

    const prevSeat = bot.getAttribute("data-seat");
    bot.setAttribute("data-seat", key);
    const isTop = key === "top";
    bot.classList.toggle("bubble-compact", !isTop);

    const bw = isTop ? 310 : 270;
    let x = vw - bw - 28;
    let y = 20;
    let bubbleRight = false;

    if (key === "about-reveal" || key === "dial") {
      x = 24;
      y = vh - 84;
      bubbleRight = true;
    } else if (key === "statement") {
      x = Math.round((vw - bw) / 2);
      y = vh - 96;
    } else if (key === "case-stack" || key === "reel" || key === "explore") {
      x = vw - bw - 24;
      y = vh - 84;
    }

    bot.classList.toggle("bubble-right", bubbleRight);
    bot.style.transform = `translate3d(${Math.max(12, x)}px, ${Math.max(12, y)}px, 0)`;
    if (prevSeat && prevSeat !== key) hopBot();
  }

  function speakGuide(key) {
    seatBot(key);
    if (guide.paused || guide.currentKey === key) return;
    guide.currentKey = key;
    const text = DATA.guideLines[key];
    if (!text) return;

    const line = document.getElementById("guide-speech");
    if (!line) return;

    clearInterval(guide.timer);
    const words = text.split(" ");
    const spans = words.map((w) => el("span", "", `${w} `));
    line.replaceChildren(...spans);

    if (REDUCED()) {
      spans.forEach((s) => s.classList.add("said"));
      return;
    }
    let i = 0;
    guide.timer = setInterval(() => {
      if (i >= spans.length) {
        clearInterval(guide.timer);
        return;
      }
      spans[i].classList.add("said");
      i += 1;
    }, 55);
  }

  function initGuideAndTilt() {
    const muteBtn = document.getElementById("guide-toggle");
    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        guide.paused = !guide.paused;
        muteBtn.textContent = guide.paused ? "Resume guide" : "Pause guide";
        if (guide.paused) clearInterval(guide.timer);
        else { guide.currentKey = ""; speakGuide("top"); }
      });
    }

    const orbBtn = document.getElementById("guide-orb");
    if (orbBtn) {
      const keys = Object.keys(DATA.guideLines);
      orbBtn.addEventListener("click", () => {
        hopBot();
        const nextIdx = (keys.indexOf(guide.currentKey) + 1) % keys.length;
        guide.currentKey = "";
        speakGuide(keys[nextIdx]);
      });
    }

    speakGuide("top");
    window.addEventListener("resize", () => seatBot(guide.currentKey || "top"), { passive: true });

    if (REDUCED()) return;
    const eyes = document.getElementById("orb-eyes");
    window.addEventListener(
      "pointermove",
      (e) => {
        if (!eyes) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        eyes.setAttribute("transform", `translate(${(nx * 4.8).toFixed(1)}, ${(ny * 3.8).toFixed(1)})`);
      },
      { passive: true }
    );
  }

  /* ── 3. Case Stack Scroll (3D Folder Drawer) ── */
  const stackState = { active: 0, cards: [], lockedManual: false };

  function buildCardVisual(project) {
    const v = project.visual;
    const wrap = el("div", `case-visual${v.dark ? " dark-stage" : ""}`);

    if (v.type === "shots") {
      const tabs = el("div", "case-shot-tabs");
      const img = el("img", "real-shot");
      img.src = DATA.reelFrames[0].src;
      img.alt = DATA.reelFrames[0].alt;
      img.loading = "lazy";
      const labels = ["Editor", "Dashboard", "Build", "Live"];
      const btns = labels.map((lbl, idx) => {
        const b = el("button", "shot-tab", lbl);
        b.type = "button";
        b.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
        b.addEventListener("click", () => {
          img.src = DATA.reelFrames[idx].src;
          img.alt = DATA.reelFrames[idx].alt;
          btns.forEach((x, xi) => x.setAttribute("aria-pressed", xi === idx ? "true" : "false"));
        });
        return b;
      });
      tabs.append(...btns);
      wrap.append(tabs, img);
      return wrap;
    }

    if (v.type === "logo") {
      const stage = el("div", "logo-stage");
      const img = el("img");
      img.src = v.src;
      img.alt = v.alt;
      img.loading = "lazy";
      stage.appendChild(img);
      wrap.appendChild(stage);
      return wrap;
    }

    const sch = el("div", "visual-schematic");
    if (v.type === "mix") {
      const bar = el("div", "mix-bar");
      v.segments.forEach((seg) => {
        const s = el("span", "mix-seg");
        s.style.width = `${seg.pct}%`;
        s.style.background = seg.color;
        s.title = seg.label;
        bar.appendChild(s);
      });
      sch.appendChild(bar);
    } else if (v.type === "timeline") {
      const bars = el("div", "timeline-bars");
      [30, 52, 40, 88, 64, 42, 95, 58, 36, 74, 48, 28].forEach((h, i) => {
        const b = el("i", i === 3 || i === 6 || i === 9 ? "hit" : "");
        b.style.height = `${h}%`;
        bars.appendChild(b);
      });
      sch.appendChild(bars);
    }
    (v.rows || []).forEach(([k, val]) => {
      const row = el("div", "sch-row");
      row.appendChild(el("span", "muted", k));
      row.appendChild(el("span", "", val));
      sch.appendChild(row);
    });
    wrap.appendChild(sch);
    return wrap;
  }

  function applyStackTransforms(idx) {
    stackState.active = Math.max(0, Math.min(DATA.flagships.length - 1, idx));
    const counter = document.getElementById("stack-counter");
    if (counter) {
      counter.textContent = `${String(stackState.active + 1).padStart(2, "0")} / ${String(DATA.flagships.length).padStart(2, "0")}`;
    }

    stackState.cards.forEach((card, i) => {
      const offset = i - stackState.active;
      if (offset < 0) {
        // Filed ahead (pulled down & faded smoothly)
        card.style.transform = `translate3d(0, 72px, 120px) scale(1.03)`;
        card.style.opacity = "0";
        card.style.pointerEvents = "none";
        card.style.zIndex = String(30 + i);
      } else {
        // Visible folder tab peeks above in 3D depth (max 4 clean tabs)
        const depth = Math.min(offset, 4);
        const y = -depth * 21;
        const z = -depth * 55;
        const sc = 1 - depth * 0.028;
        card.style.transform = `translate3d(0, ${y}px, ${z}px) scale(${sc})`;
        card.style.opacity = offset > 4 ? "0" : String(1 - depth * 0.08);
        card.style.pointerEvents = offset <= 4 ? "auto" : "none";
        card.style.zIndex = String(20 - depth);
      }
      card.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
    });
  }

  function initCaseStack() {
    const drawer = document.getElementById("case-drawer");
    if (!drawer) return;

    const frag = document.createDocumentFragment();
    stackState.cards = DATA.flagships.map((project, i) => {
      const card = el("article", "case-card");
      card.id = `project-${project.id}`;

      const tab = el("button", "case-tab-strip");
      tab.type = "button";
      const left = el("span", "case-tab-left");
      left.appendChild(el("span", "case-tab-num", project.num));
      left.appendChild(document.createTextNode(project.name.toUpperCase()));
      tab.appendChild(left);
      tab.appendChild(statusChip(project.status, project.tone));
      tab.addEventListener("click", () => {
        stackState.lockedManual = true;
        applyStackTransforms(i);
      });
      card.appendChild(tab);

      const body = el("div", "case-body");
      const copy = el("div", "case-copy");
      copy.appendChild(el("span", "font-mono muted", project.categoryLabel));
      copy.appendChild(el("h3", "", project.name));
      copy.appendChild(el("p", "", project.summary));
      copy.appendChild(el("div", "case-highlight", project.highlight));

      const chips = el("div", "chip-row");
      project.stack.slice(0, 6).forEach((s) => chips.appendChild(el("span", "chip", s)));
      copy.appendChild(chips);

      const actions = el("div", "case-actions");
      const openBtn = el("button", "btn-ink", "Case study →");
      openBtn.type = "button";
      openBtn.addEventListener("click", () => openDialog(project));
      actions.appendChild(openBtn);
      if (project.primaryLink) {
        const ext = extLink(project.primaryLink.label, project.primaryLink.url, "ghost-cta");
        if (ext) actions.appendChild(ext);
      }
      copy.appendChild(actions);

      body.appendChild(copy);
      body.appendChild(buildCardVisual(project));
      card.appendChild(body);
      frag.appendChild(card);
      return card;
    });

    drawer.replaceChildren(frag);
    applyStackTransforms(0);

    document.getElementById("stack-prev")?.addEventListener("click", () => {
      stackState.lockedManual = true;
      applyStackTransforms(stackState.active - 1);
    });
    document.getElementById("stack-next")?.addEventListener("click", () => {
      stackState.lockedManual = true;
      applyStackTransforms(stackState.active + 1);
    });
  }

  /* ── 4. Case-Study Dialog ── */
  function openDialog(project) {
    const dialog = document.getElementById("case-dialog");
    if (!dialog || typeof dialog.showModal !== "function") return;

    document.getElementById("dialog-badges").replaceChildren(
      el("span", "chip", project.categoryLabel),
      statusChip(project.status, project.tone)
    );
    document.getElementById("dialog-title").textContent = project.name;
    document.getElementById("dialog-subtitle").textContent = project.summary;

    const bodyFrag = document.createDocumentFragment();
    [["Problem", project.details.problem], ["Architecture", project.details.architecture]].forEach(([h, t]) => {
      const s = el("div", "dialog-section");
      s.appendChild(el("h4", "", h));
      s.appendChild(el("p", "", t));
      bodyFrag.appendChild(s);
    });

    const hi = el("div", "dialog-section");
    hi.appendChild(el("h4", "", "Verified Highlights"));
    const ul = el("ul", "explore-list");
    project.details.highlights.forEach((h) => ul.appendChild(el("li", "", h)));
    hi.appendChild(ul);
    bodyFrag.appendChild(hi);

    if (Array.isArray(project.details.pricing)) {
      const ps = el("div", "dialog-section");
      ps.appendChild(el("h4", "", "InCoder Plans (verified from pricing.html)"));
      const tw = el("div", "dialog-table-wrap");
      const tbl = el("table", "dialog-table");
      const th = el("thead");
      const hr = el("tr");
      ["Tier", "Monthly", "Builds", "Compute", "Storage"].forEach((k) => hr.appendChild(el("th", "", k)));
      th.appendChild(hr);
      tbl.appendChild(th);
      const tb = el("tbody");
      project.details.pricing.forEach((r) => {
        const tr = el("tr");
        [r.tier, r.price, r.builds, r.compute, r.storage].forEach((val) => tr.appendChild(el("td", "", val)));
        tb.appendChild(tr);
      });
      tbl.appendChild(tb);
      tw.appendChild(tbl);
      ps.appendChild(tw);
      const pn = el("p", "muted", project.details.pricingNote);
      pn.style.marginTop = "8px";
      ps.appendChild(pn);
      bodyFrag.appendChild(ps);
    }

    const cs = el("div", "dialog-section");
    cs.appendChild(el("h4", "", "Status & Constraints"));
    cs.appendChild(el("p", "", project.details.constraints));
    bodyFrag.appendChild(cs);
    document.getElementById("dialog-body").replaceChildren(bodyFrag);

    const footFrag = document.createDocumentFragment();
    if (project.primaryLink) {
      const a = extLink(project.primaryLink.label, project.primaryLink.url, "btn-ink");
      if (a) footFrag.appendChild(a);
    }
    const copy = el("button", "pill-btn", "Copy link");
    copy.type = "button";
    copy.addEventListener("click", () => {
      const share = `${window.location.href.split("#")[0]}#project-${project.id}`;
      navigator.clipboard?.writeText(share).then(() => toast("Link copied")).catch(() => toast("Clipboard unavailable"));
    });
    footFrag.appendChild(copy);
    document.getElementById("dialog-footer").replaceChildren(footFrag);
    dialog.showModal();
  }

  /* ── 5. Hardware Showcase Reel ── */
  function initReel() {
    const screen = document.getElementById("reel-screen");
    if (!screen) return;
    let idx = 0;
    let playing = !REDUCED();
    let timer = null;

    const imgs = DATA.reelFrames.map((f, i) => {
      const img = el("img");
      img.src = f.src;
      img.alt = f.alt;
      img.loading = i === 0 ? "eager" : "lazy";
      if (i === 0) img.classList.add("active");
      return img;
    });
    screen.replaceChildren(...imgs);

    const title = document.getElementById("reel-title");
    const desc = document.getElementById("reel-desc");
    const counter = document.getElementById("reel-counter");
    const bar = document.getElementById("reel-bar");
    const playBtn = document.getElementById("reel-play");
    const eq = document.getElementById("reel-eq");

    function show(next) {
      idx = (next + DATA.reelFrames.length) % DATA.reelFrames.length;
      imgs.forEach((im, i) => im.classList.toggle("active", i === idx));
      title.textContent = DATA.reelFrames[idx].title;
      desc.textContent = DATA.reelFrames[idx].desc;
      counter.textContent = `${String(idx + 1).padStart(2, "0")} / ${String(DATA.reelFrames.length).padStart(2, "0")}`;
      bar.style.width = `${((idx + 1) / DATA.reelFrames.length) * 100}%`;
    }

    function syncPlay() {
      clearInterval(timer);
      playBtn.textContent = playing ? "Pause" : "Play";
      eq.classList.toggle("paused", !playing);
      if (playing) timer = setInterval(() => show(idx + 1), 3600);
    }

    document.getElementById("reel-prev")?.addEventListener("click", () => { show(idx - 1); });
    document.getElementById("reel-next")?.addEventListener("click", () => { show(idx + 1); });
    playBtn?.addEventListener("click", () => { playing = !playing; syncPlay(); });

    show(0);
    syncPlay();
  }

  /* ── 6. Scroll-Rotating Circular Wheel (1 scroll step = next card centered) ── */
  const dialState = { pos: 0, cards: [], ticks: [], total: 0, counter: null, wheelLockUntil: 0, scrollSnapUntil: 0 };

  function updateDialWheel(pos) {
    const { total, cards, ticks, counter } = dialState;
    if (!total) return;
    const activeIdx = Math.max(0, Math.min(total - 1, Math.round(pos)));
    dialState.pos = activeIdx;
    const stepDeg = window.innerWidth <= 768 ? 24 : 31;

    cards.forEach((card, i) => {
      const diff = i - activeIdx;
      const angle = diff * stepDeg;
      const absDiff = Math.abs(diff);
      const visible = absDiff <= 2;
      card.style.transform = `rotate(${angle.toFixed(2)}deg) scale(${(1 - Math.min(absDiff, 2) * 0.045).toFixed(3)})`;
      card.style.opacity = visible ? String(Math.max(0.24, 1 - absDiff * 0.36)) : "0";
      card.style.pointerEvents = visible ? "auto" : "none";
      card.style.zIndex = String(30 - absDiff * 10);
      card.classList.toggle("is-active", i === activeIdx);
      card.setAttribute("aria-hidden", absDiff > 1 ? "true" : "false");
    });

    ticks.forEach((t, ti) => {
      const dist = Math.abs(ti - activeIdx);
      t.setAttribute("stroke", dist === 0 ? "var(--ink)" : "var(--faint)");
      t.setAttribute("stroke-width", dist === 0 ? "6" : dist === 1 ? "3.5" : "2.5");
    });
    if (counter) {
      counter.textContent = `${String(activeIdx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
  }

  function scrollToDialIndex(targetIdx) {
    const sec = document.getElementById("dial");
    const clamped = Math.max(0, Math.min(dialState.total - 1, targetIdx));
    updateDialWheel(clamped);
    if (!sec || dialState.total <= 1) return;
    const span = Math.max(1, sec.offsetHeight - window.innerHeight);
    const top = sec.offsetTop + (clamped / (dialState.total - 1)) * span;
    dialState.scrollSnapUntil = Date.now() + 480;
    window.scrollTo({ top, behavior: REDUCED() ? "auto" : "smooth" });
  }

  function initDial() {
    const wheel = document.getElementById("dial-wheel");
    const svg = document.getElementById("dial-arc");
    const counter = document.getElementById("dial-counter");
    const gridToggle = document.getElementById("dial-grid-toggle");
    const allSection = document.getElementById("dial-all-section");
    const allGrid = document.getElementById("lab-all-grid");
    if (!wheel || !svg) return;

    const total = DATA.lab.length;
    dialState.total = total;
    dialState.counter = counter;

    const cFrag = document.createDocumentFragment();
    dialState.cards = DATA.lab.map((item, i) => {
      const card = el("article", "dial-wheel-card");
      const top = el("div");
      top.appendChild(statusChip(item.status, item.tone));
      top.appendChild(el("h3", "", item.name));
      top.appendChild(el("p", "", item.summary));
      if (item.detail) top.appendChild(el("div", "dial-detail", item.detail));
      const bot = el("div", "case-actions");
      bot.appendChild(el("span", "chip", item.tech));
      if (item.url) {
        const a = extLink("GitHub ↗", item.url, "btn-ink");
        if (a) bot.appendChild(a);
      }
      card.append(top, bot);
      card.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        if (Math.round(dialState.pos) !== i) scrollToDialIndex(i);
      });
      cFrag.appendChild(card);
      return card;
    });
    wheel.replaceChildren(cFrag);

    const ns = "http://www.w3.org/2000/svg";
    const cx = 450, cy = 400, rOuter = 360;
    dialState.ticks = [];
    for (let i = 0; i < total; i++) {
      const frac = total === 1 ? 0.5 : i / (total - 1);
      const deg = -54 + frac * 108;
      const rad = ((deg - 90) * Math.PI) / 180;
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", (cx + Math.cos(rad) * (rOuter - 26)).toFixed(1));
      line.setAttribute("y1", (cy + Math.sin(rad) * (rOuter - 26)).toFixed(1));
      line.setAttribute("x2", (cx + Math.cos(rad) * rOuter).toFixed(1));
      line.setAttribute("y2", (cy + Math.sin(rad) * rOuter).toFixed(1));
      line.setAttribute("class", "dial-tick");
      line.setAttribute("stroke-linecap", "round");
      line.setAttribute("role", "button");
      line.setAttribute("tabindex", "0");
      line.setAttribute("aria-label", `Rotate to ${DATA.lab[i].name}`);
      line.addEventListener("click", () => scrollToDialIndex(i));
      line.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); scrollToDialIndex(i); }
      });
      dialState.ticks.push(line);
      svg.appendChild(line);
    }

    document.getElementById("dial-prev")?.addEventListener("click", () => scrollToDialIndex(Math.round(dialState.pos) - 1));
    document.getElementById("dial-next")?.addEventListener("click", () => scrollToDialIndex(Math.round(dialState.pos) + 1));

    const gFrag = document.createDocumentFragment();
    DATA.lab.forEach((item) => {
      const card = el("article", "lab-mini");
      const top = el("div");
      top.appendChild(statusChip(item.status, item.tone));
      top.appendChild(el("h4", "", item.name));
      top.appendChild(el("p", "", item.summary));
      if (item.detail) top.appendChild(el("div", "dial-detail", item.detail));
      const bot = el("div", "case-actions");
      bot.appendChild(el("span", "chip", item.tech));
      if (item.url) {
        const a = extLink("GitHub ↗", item.url, "ghost-cta");
        if (a) bot.appendChild(a);
      }
      card.append(top, bot);
      gFrag.appendChild(card);
    });
    allGrid?.replaceChildren(gFrag);

    gridToggle?.addEventListener("click", () => {
      if (!allSection) return;
      const open = !allSection.hidden;
      allSection.hidden = open;
      gridToggle.setAttribute("aria-expanded", String(!open));
      gridToggle.textContent = open ? `View all (${total})` : "Hide list";
      if (!open) allSection.scrollIntoView({ behavior: REDUCED() ? "auto" : "smooth", block: "start" });
    });

    // Wheel step: each mouse scroll notch inside the pinned wheel brings the exact next card to center
    const dialSec = document.getElementById("dial");
    dialSec?.addEventListener(
      "wheel",
      (e) => {
        if (REDUCED() || Math.abs(e.deltaY) < 8) return;
        const r = dialSec.getBoundingClientRect();
        const pinned = r.top <= 4 && r.bottom >= window.innerHeight - 4;
        if (!pinned) return;
        const dir = e.deltaY > 0 ? 1 : -1;
        const nextIdx = dialState.pos + dir;
        if (nextIdx < 0 || nextIdx >= dialState.total) return; // release smoothly at ends
        e.preventDefault();
        const now = Date.now();
        if (now < dialState.wheelLockUntil) return;
        dialState.wheelLockUntil = now + 340;
        scrollToDialIndex(nextIdx);
      },
      { passive: false }
    );

    window.addEventListener("resize", () => updateDialWheel(dialState.pos), { passive: true });
    updateDialWheel(0);
  }

  /* ── 7. Explore 2-Card Grid (Core Stack + Learning & Standards, and Public Links) ── */
  function initExplore() {
    const grid = document.getElementById("explore-grid");
    if (!grid) return;

    const c1 = el("article", "explore-card");
    c1.append(
      el("h3", "", "Core Stack"),
      el("p", "explore-sub", "Tools actively used across repositories and prototypes.")
    );
    const chips = el("div", "chip-row");
    DATA.stackChips.forEach((s) => chips.appendChild(el("span", "chip", s)));

    const sub = el("div", "explore-divider");
    sub.append(el("h3", "", "Learning & Standards"));
    const ll = el("ul", "explore-list");
    DATA.learningList.forEach((l) => ll.appendChild(el("li", "", l)));
    sub.appendChild(ll);
    c1.append(chips, sub);

    const c2 = el("article", "explore-card");
    c2.append(
      el("h3", "", "Public Links"),
      el("p", "explore-sub", "Verified public URLs only — zero private contact exposure.")
    );
    const rows = el("div", "link-rows");
    DATA.links.forEach((lk) => {
      const node = lk.url ? extLink("", lk.url, "link-row") : el("div", "link-row link-row-static");
      if (!node) return;
      node.appendChild(el("span", "", lk.label));
      node.appendChild(el("span", "font-mono muted", lk.sub));
      rows.appendChild(node);
    });
    c2.appendChild(rows);

    grid.replaceChildren(c1, c2);
  }

  /* ── 8. Scroll Scrub: Bio+Zoom-Out Sketch + Case Stack + Pinned Statement + Sticky Guide ── */
  function initScrollChoreography() {
    const bioSec = document.getElementById("about-reveal");
    const bioWords = Array.from(document.querySelectorAll("#hero-bio .bio-word"));
    const bioBar = document.getElementById("bio-progress-bar");
    const bioPct = document.getElementById("bio-progress-pct");
    const bioStats = document.getElementById("hero-stats");
    const zoomEl = document.getElementById("portrait-zoom");
    const stackSec = document.getElementById("case-stack");
    const pinSec = document.getElementById("statement");
    const words = Array.from(document.querySelectorAll("#pin-statement .word"));

    let ticking = false;
    function update() {
      ticking = false;
      const vh = window.innerHeight;

      if (bioSec && bioWords.length) {
        const r = bioSec.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const prog = REDUCED() ? 1 : Math.max(0, Math.min(1, -r.top / span));
        const litBio = Math.max(REDUCED() ? bioWords.length : 5, Math.round(prog * bioWords.length));
        bioWords.forEach((w, i) => w.classList.toggle("lit", i < litBio));

        // Sketch only: starts zoomed in (scale 2.35, head-to-chest filling half screen) -> zooms out to 1.0 (full body fits screen) as bio completes
        const scale = 2.35 - prog * 1.35;
        if (zoomEl) zoomEl.style.transform = `scale(${scale.toFixed(4)})`;
        if (bioBar) bioBar.style.width = `${Math.round(prog * 100)}%`;
        if (bioPct) bioPct.textContent = `${Math.round(prog * 100)}%`;
        if (bioStats) bioStats.style.opacity = String(0.35 + prog * 0.65);
      }

      if (stackSec && !stackState.lockedManual) {
        const r = stackSec.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const prog = Math.max(0, Math.min(1, -r.top / span));
        const target = Math.min(DATA.flagships.length - 1, Math.floor(prog * DATA.flagships.length));
        if (target !== stackState.active) applyStackTransforms(target);
      }

      if (pinSec && words.length) {
        const r = pinSec.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const prog = Math.max(0, Math.min(1, -r.top / span));
        const litCount = REDUCED() ? words.length : Math.round(prog * words.length * 1.15);
        words.forEach((w, i) => w.classList.toggle("lit", i < litCount));
      }

      const dialSec = document.getElementById("dial");
      if (dialSec && dialState.total > 1 && Date.now() > dialState.scrollSnapUntil) {
        const r = dialSec.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const prog = Math.max(0, Math.min(1, -r.top / span));
        const snapped = Math.round(prog * (dialState.total - 1));
        if (snapped !== dialState.pos) updateDialWheel(snapped);
      }

      // Context-aware jumping guide bot
      const sectionIds = ["top", "about-reveal", "case-stack", "statement", "reel", "dial", "explore"];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const node = document.getElementById(sectionIds[i]);
        if (node && node.getBoundingClientRect().top <= vh * 0.45) {
          speakGuide(sectionIds[i]);
          break;
        }
      }
    }

    window.addEventListener("scroll", () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ── 9. Theme, Menu, Intro Replay, Dialog Close ── */
  function initControls() {
    const html = document.documentElement;
    const metaTheme = document.getElementById("meta-theme-color");
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch {}
    if (saved === "light" || saved === "dark") html.setAttribute("data-theme", saved);
    if (metaTheme) metaTheme.content = html.getAttribute("data-theme") === "dark" ? "#0b0b0c" : "#ffffff";

    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      if (metaTheme) metaTheme.content = next === "dark" ? "#0b0b0c" : "#ffffff";
      try { localStorage.setItem(THEME_KEY, next); } catch {}
    });

    const menu = document.getElementById("menu-overlay");
    const menuBtn = document.getElementById("menu-toggle");
    function setMenu(open) {
      if (!menu || !menuBtn) return;
      menu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", String(open));
    }
    menuBtn?.addEventListener("click", () => setMenu(menu.hidden));
    document.getElementById("menu-close")?.addEventListener("click", () => setMenu(false));
    menu?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

    const dialog = document.getElementById("case-dialog");
    document.getElementById("dialog-close")?.addEventListener("click", () => dialog?.close());
    dialog?.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

    const intro = document.getElementById("intro-overlay");
    const typed = document.getElementById("intro-typed");
    let introTimer = null;
    function stopIntro() { clearInterval(introTimer); if (intro) intro.hidden = true; }
    document.getElementById("intro-skip")?.addEventListener("click", stopIntro);
    document.getElementById("replay-intro")?.addEventListener("click", () => {
      if (!intro || !typed) return;
      intro.hidden = false;
      typed.textContent = "";
      const cmd = "npx start @ovalab224";
      let i = 0;
      clearInterval(introTimer);
      introTimer = setInterval(() => {
        typed.textContent += cmd[i];
        i += 1;
        if (i >= cmd.length) {
          clearInterval(introTimer);
          setTimeout(stopIntro, 700);
        }
      }, 45);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") { setMenu(false); stopIntro(); }
    });
  }

  function init() {
    initHero();
    initCaseStack();
    initReel();
    initDial();
    initExplore();
    initGuideAndTilt();
    initControls();
    initScrollChoreography();

    const h = window.location.hash;
    if (h && h.startsWith("#project-")) {
      const m = DATA.flagships.find((p) => p.id === h.slice("#project-".length));
      if (m) setTimeout(() => openDialog(m), 160);
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
