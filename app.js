(function () {
  "use strict";

  const P = window.PROGRAM;
  const ORDER_PER_PAGE = 10;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), P);
  const chunk = (arr, n) => Array.from({ length: Math.ceil(arr.length / n) }, (_, i) => arr.slice(i * n, i * n + n));

  document.querySelectorAll("[data-field]").forEach((el) => {
    el.textContent = get(el.dataset.field) ?? "";
  });

  document.getElementById("heroMeta").textContent = [P.date, P.time, P.venue].filter(Boolean).join(" · ");

  const [brandName, ...brandPlace] = P.church.split(",");
  document.getElementById("brandName").textContent = brandName.trim();
  document.getElementById("brandPlace").textContent = brandPlace.join(",").trim();

  // Must match the mobile media query in styles.css. Phones get a still portrait image, so the
  // landscape video is only fetched on wider screens.
  const mobileView = window.matchMedia("(max-width: 768px) and (orientation: portrait)");
  const video = document.getElementById("heroVideo");
  const syncHeroMedia = () => {
    if (mobileView.matches) {
      video.pause();
      return;
    }
    if (!video.getAttribute("src")) {
      video.poster = video.dataset.poster;
      video.src = video.dataset.src;
    }
    video.play().catch(() => {});
  };
  mobileView.addEventListener("change", syncHeroMedia);
  syncHeroMedia();

  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const ornament = '<div class="ornament" aria-hidden="true"><span></span>&#10022;<span></span></div>';

  const stanzasHtml = (text) =>
    text
      .trim()
      .split(/\n\s*\n/)
      .map((st) => `<p>${st.trim().split("\n").map(esc).join("<br>")}</p>`)
      .join("");

  // ---- Build page list -------------------------------------------------------

  const pages = [];
  const sections = []; // contents-page entries
  const refPage = {}; // ref -> first page index

  const addPage = (html, opts = {}) => {
    pages.push({ html, cls: opts.cls || "", hard: !!opts.hard, numbered: opts.numbered !== false });
    return pages.length - 1;
  };
  const addSection = (title, index, sub) => sections.push({ title, index, sub });

  const pageHead = (title, sub) =>
    `<header class="pg-head"><h2>${esc(title)}</h2>${sub ? `<p class="pg-sub">${esc(sub)}</p>` : ""}${ornament}</header>`;

  addPage(
    `<div class="cover-inner">
      <p class="cover-church">${esc(P.church)}</p>
      <h1 class="cover-title">${esc(P.title)}</h1>
      <p class="cover-year">${esc(P.year)}</p>
      <p class="cover-theme-label">Theme</p>
      <p class="cover-script">${esc(P.theme)}</p>
      <div class="cover-foot">
        <p>${esc(P.date)}</p>
        <p>${esc(P.time)}</p>
        ${P.venue ? `<p>${esc(P.venue)}</p>` : ""}
      </div>
    </div>`,
    { cls: "pg-cover", hard: true, numbered: false }
  );

  const contentsIndex = addPage("", { cls: "pg-contents" });

  const lyricKeys = Object.keys(P.lyrics || {});
  const hasContent = (ref) => {
    if (ref === "kauma") return !!(P.kauma && P.kauma.pages.length);
    if (ref === "streetPlay") return !!(P.streetPlay && P.streetPlay.pages.length);
    return lyricKeys.includes(ref) && P.lyrics[ref].lyrics.trim() !== "";
  };

  // The first page carries the large heading, so it holds one item fewer.
  const orderChunks = [P.order.slice(0, ORDER_PER_PAGE - 1), ...chunk(P.order.slice(ORDER_PER_PAGE - 1), ORDER_PER_PAGE)];
  const orderPageIdx = orderChunks.map((_, i) => addPage("", { cls: "pg-order" }));
  addSection("Order of Service", orderPageIdx[0]);

  P.order.forEach((o) => {
    if (!o.ref || !hasContent(o.ref) || refPage[o.ref] !== undefined) return;

    if (o.ref === "kauma") {
      const k = P.kauma;
      k.pages.forEach((lines, i) => {
        const body = lines
          .map(([who, text]) => `<p class="lit lit-${who.toLowerCase()}"><b>${esc(who)}</b><span>${esc(text)}</span></p>`)
          .join("");
        const idx = addPage(
          `${
            i === 0
              ? `${pageHead(k.title, k.subtitle)}<p class="lit-key"><b>P</b>Priest <b class="c">C</b>Congregation</p>`
              : `<p class="pg-running">${esc(k.title)} (contd.)</p>`
          }
           <div class="liturgy">${body}</div>
           ${i === k.pages.length - 1 ? "" : '<p class="pg-turn">turn over &rsaquo;</p>'}`,
          { cls: "pg-kauma" }
        );
        if (i === 0) refPage.kauma = idx;
      });
      addSection(`${k.title} – ${k.subtitle}`, refPage.kauma);
      return;
    }

    if (o.ref === "streetPlay") {
      const sp = P.streetPlay;
      sp.pages.forEach((songs, i) => {
        const body = songs
          .map(
            (s) => `<section class="song">
              <p class="cue">Cue: ${esc(s.cue)}</p>
              <h3>Song ${esc(s.song)}</h3>
              <div class="lyrics">${stanzasHtml(s.lyrics)}</div>
            </section>`
          )
          .join("");
        const idx = addPage(
          `${i === 0 ? pageHead(sp.title, sp.by) : `<p class="pg-running">${esc(sp.title)} (contd.)</p>`}${body}`,
          { cls: "pg-street" }
        );
        if (i === 0) refPage.streetPlay = idx;
      });
      addSection(sp.title, refPage.streetPlay, sp.by);
      return;
    }

    const l = P.lyrics[o.ref];
    const title = l.title || o.item;
    const sub = l.title && l.title !== o.item ? `${o.item} · ${o.by}` : o.by;
    l.lyrics
      .trim()
      .split(/^\s*---\s*$/m)
      .forEach((part, i) => {
        const idx = addPage(
          `${i === 0 ? pageHead(title, sub) : `<p class="pg-running">${esc(title)} (contd.)</p>`}
           <div class="lyrics">${stanzasHtml(part)}</div>`,
          { cls: "pg-lyrics" }
        );
        if (i === 0) refPage[o.ref] = idx;
      });
    addSection(title, refPage[o.ref], l.title && l.title !== o.item ? o.item : "");
  });

  if (P.choir) {
    const c = P.choir;
    const nameList = (names) => names.map((n) => `<span>${esc(n)}</span>`).join(" ");
    const voicesIdx = addPage(
      `${pageHead(c.title)}
       <div class="credits">${c.voices
         .map((v) => `<section><h3>${esc(v.part)}</h3><p class="names">${nameList(v.names)}</p></section>`)
         .join("")}</div>`,
      { cls: "pg-credits" }
    );
    addPage(
      `${pageHead(c.rolesTitle)}
       <div class="credits roles">${c.roles
         .map((r) => `<section><h3>${esc(r.role)}</h3><p class="names">${nameList(r.names)}</p></section>`)
         .join("")}</div>`,
      { cls: "pg-credits" }
    );
    addSection("Choir Credits", voicesIdx);
  }

  // Back cover must land on a left-hand page in two-page view.
  if ((pages.length + 1) % 2 !== 0) {
    addPage(
      `<div class="blank-inner">
        <p class="blank-verse">“${esc(P.verse.text)}”</p>
        <p class="blank-ref">${esc(P.verse.ref)}</p>
      </div>`,
      { cls: "pg-blank" }
    );
  }

  const last = P.order[P.order.length - 1];
  addPage(
    `<div class="cover-inner back">
      <p class="cover-script big">Feliz Navidad</p>
      <p class="back-wish">Wishing you and your family a blessed Christmas and a joyful New Year</p>
      ${ornament}
      <p class="back-invite">Please join us for the<br><strong>${esc(last.item)}</strong></p>
      <p class="cover-church">${esc(P.church)}</p>
    </div>`,
    { cls: "pg-cover pg-back", hard: true, numbered: false }
  );

  // ---- Fill pages that depend on page numbers --------------------------------

  const KINDS = [
    ["music", "Music", /carol|hymn|silent night|feliz/i],
    ["word", "Word", /reading|message|address/i],
    ["prayer", "Prayer", /prayer|benediction|kauma|procession|offertory/i],
    ["show", "Programme", /programme|play|santa/i],
  ];
  const kindOf = (o) => (KINDS.find(([, , re]) => re.test(o.item)) || ["other"])[0];
  const legend = `<p class="legend">${KINDS.map(([k, label]) => `<span class="k-${k}">${label}</span>`).join("")}</p>`;

  let n = 0;
  orderChunks.forEach((items, ci) => {
    const rows = items
      .map((o) => {
        n += 1;
        const jump =
          o.ref && refPage[o.ref] !== undefined
            ? `<button class="jump" data-page="${refPage[o.ref]}" aria-label="Go to page ${refPage[o.ref]}">p.${refPage[o.ref]}</button>`
            : "";
        return `<li class="k-${kindOf(o)}"><span class="no">${n}</span><span class="it">${esc(o.item)}<small>${esc(
          o.by
        )}</small></span>${jump}</li>`;
      })
      .join("");
    const head = ci === 0 ? pageHead("Order of Service") + legend : '<p class="pg-running">Order of Service (contd.)</p>';
    pages[orderPageIdx[ci]].html = `${head}<ol class="order">${rows}</ol>`;
  });

  pages[contentsIndex].html = `${pageHead("Contents")}
    <ul class="toc">${sections
      .map(
        (s) => `<li><button data-page="${s.index}"><span class="toc-t">${esc(s.title)}${
          s.sub ? `<small>${esc(s.sub)}</small>` : ""
        }</span><span class="toc-dots"></span><span class="toc-n">${s.index}</span></button></li>`
      )
      .join("")}</ul>
    <div class="toc-foot">
      ${ornament}
      <p class="toc-theme-label">Theme</p>
      <p class="toc-theme">${esc(P.theme)}</p>
      <p class="toc-when">${esc([P.date, P.time].join(" · "))}</p>
    </div>`;

  // ---- Render & init flip book ----------------------------------------------

  const bookEl = document.getElementById("flipbook");
  bookEl.innerHTML = pages
    .map(
      (p, i) => `<div class="page ${p.cls}" ${p.hard ? 'data-density="hard"' : ""}>
        <div class="page-inner">${p.html}</div>
        ${p.numbered ? `<span class="page-num">${i}</span>` : ""}
      </div>`
    )
    .join("");

  const flip = new St.PageFlip(bookEl, {
    width: 500,
    height: 710,
    size: "stretch",
    minWidth: 280,
    maxWidth: 900,
    minHeight: 400,
    maxHeight: 1280,
    showCover: true,
    usePortrait: true,
    mobileScrollSupport: true,
    clickEventForward: true,
    maxShadowOpacity: 0.45,
    flippingTime: 800,
  });
  flip.loadFromHTML(bookEl.querySelectorAll(".page"));

  const scaleText = () => {
    const w = flip.getRender().getRect().pageWidth;
    bookEl.style.setProperty("--fs", `${(w / 24).toFixed(2)}px`);
  };

  flip.on("changeOrientation", () => requestAnimationFrame(scaleText));
  window.addEventListener("resize", () => requestAnimationFrame(scaleText));
  scaleText();

  bookEl.addEventListener("click", (e) => {
    const t = e.target.closest("[data-page]");
    if (t) flip.flip(Number(t.dataset.page));
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea")) return;
    const k = e.key;
    if (k === "ArrowRight" || k === "PageDown") flip.flipNext();
    else if (k === "ArrowLeft" || k === "PageUp") flip.flipPrev();
    else if (k === "Home") flip.flip(0);
    else if (k === "End") flip.flip(flip.getPageCount() - 1);
    else return;
    e.preventDefault();
  });

  // Reader mode: the book covers the whole screen. The Fullscreen API is used where available
  // (Android, desktop); iPhone Safari has no element fullscreen, so the CSS overlay alone covers that case.
  const root = document.documentElement;
  const relayout = () =>
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      scaleText();
    });

  const setReading = (on) => {
    document.body.classList.toggle("reading", on);
    relayout();
  };

  const openReader = () => {
    if (document.body.classList.contains("reading")) return;
    history.pushState({ reader: true }, "");
    setReading(true);
    if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
  };

  const closeReader = () => {
    if (!document.body.classList.contains("reading")) return;
    setReading(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    if (history.state && history.state.reader) history.back();
  };

  document.getElementById("closeReader").addEventListener("click", closeReader);
  document.querySelectorAll("[data-open-reader]").forEach((el) =>
    el.addEventListener("click", (e) => {
      e.preventDefault();
      openReader();
    })
  );
  window.addEventListener("popstate", () => {
    if (document.body.classList.contains("reading")) {
      setReading(false);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    }
  });
  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) closeReader();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeReader();
  });
})();
