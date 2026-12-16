(function () {
  "use strict";

  const P = window.PROGRAM;
  // Maximum number of Order of Service items shown on each index page.
  const ORDER_PER_PAGE = 9;

  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), P);

  document.querySelectorAll("[data-field]").forEach((el) => {
    el.textContent = get(el.dataset.field) ?? "";
  });

  document.getElementById("heroMeta").textContent = [P.date, P.time, P.venue].filter(Boolean).join(" | ");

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
  const refPage = {}; // ref -> first page index

  const addPage = (html, opts = {}) => {
    pages.push({ html, cls: opts.cls || "", hard: !!opts.hard, numbered: opts.numbered !== false });
    return pages.length - 1;
  };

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

  const lyricKeys = Object.keys(P.lyrics || {});
  const hasContent = (ref) => {
    if (ref === "kauma") return !!(P.kauma && P.kauma.pages.length);
    if (ref === "streetPlay") return !!(P.streetPlay && P.streetPlay.pages.length);
    return lyricKeys.includes(ref) && P.lyrics[ref].lyrics.trim() !== "";
  };

  const orderChunks = [];
  for (let i = 0; i < P.order.length; i += ORDER_PER_PAGE) {
    orderChunks.push(P.order.slice(i, i + ORDER_PER_PAGE));
  }
  // Avoid a single-item orphan on the last index page by folding it into the previous page.
  if (orderChunks.length > 1 && orderChunks[orderChunks.length - 1].length === 1) {
    orderChunks[orderChunks.length - 2].push(...orderChunks.pop());
  }
  const orderPageIdx = orderChunks.map(() => addPage("", { cls: "pg-order" }));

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
      return;
    }

    const l = P.lyrics[o.ref];
    // "Carol – Gloria in D major" becomes heading "Gloria in D major" with "Carol" beneath it.
    const dash = o.item.indexOf(" – ");
    const label = dash > 0 ? o.item.slice(0, dash) : "";
    const name = dash > 0 ? o.item.slice(dash + 3) : o.item;
    const title = l.title || name;
    const sub = [title === name ? label : o.item, o.by].filter(Boolean).join(" · ");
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
  });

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

  addPage(
    `<div class="cover-inner back">
      <p class="cover-script big">Feliz Navidad</p>
      <p class="back-wish">Wishing you and your family a blessed Christmas and a joyful New Year</p>
      ${ornament}
      ${P.backInvite ? `<p class="back-invite">Please join us for the<br><strong>${esc(P.backInvite)}</strong></p>` : ""}
      <p class="cover-church">${esc(P.church)}</p>
    </div>`,
    { cls: "pg-cover pg-back", hard: true, numbered: false }
  );

  // ---- Fill pages that depend on page numbers --------------------------------

  let n = 0;
  orderChunks.forEach((items, ci) => {
    const rows = items
      .map((o) => {
        n += 1;
        const target = o.ref && refPage[o.ref] !== undefined ? refPage[o.ref] : null;
        const by = o.by ? `<small>${esc(o.by)}</small>` : "";
        if (target !== null) {
          return `<li><a class="order-link" href="#page-${target}" data-page="${target}" aria-label="${esc(o.item)}, go to page ${target}"><span class="no">${n}</span><span class="it"><span>${esc(o.item)}</span>${by}</span></a></li>`;
        }
        return `<li><span class="no">${n}</span><span class="it"><span>${esc(o.item)}</span>${by}</span></li>`;
      })
      .join("");
    const head = ci === 0 ? pageHead("Order of Service") : '<p class="pg-running">Order of Service (contd.)</p>';
    const cls = items.length >= ORDER_PER_PAGE ? "order order-full" : "order";
    pages[orderPageIdx[ci]].html = `${head}<ol class="${cls}">${rows}</ol>`;
  });


  // ---- Render & init flip book ----------------------------------------------

  const bookEl = document.getElementById("flipbook");
  const indexPage = orderPageIdx[0] ?? 1;
  bookEl.innerHTML = pages
    .map(
      (p, i) => `<div class="page ${p.cls}" ${p.hard ? 'data-density="hard"' : ""}>
        <div class="page-inner">${p.html}</div>
        ${p.numbered ? `<span class="page-num">${i}</span>` : ""}
        ${p.numbered && p.cls !== "pg-order" ? `<button class="page-index" type="button" data-page="${indexPage}" aria-label="Go to Order of Service">Index</button>` : ""}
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
    showPageCorners: false,
    usePortrait: true,
    mobileScrollSupport: true,
    clickEventForward: true,
    maxShadowOpacity: 0.45,
    flippingTime: 800,
  });
  flip.loadFromHTML(bookEl.querySelectorAll(".page"));

  // The flip library rewrites each page's inline style, so per-page settings go on the inner box.
  const pageInners = [...bookEl.querySelectorAll(".page > .page-inner")];

  // Shrink text just enough that a page fits without scrolling, measured off-screen at the
  // current page size (line wrapping varies with width). The order of service shares one scale
  // across its pages; each lyrics page gets its own, down to 85%. Lyrics too long even at 85%
  // should be split with a "---" line in content.js.
  const fitPages = () => {
    const { pageWidth, height } = flip.getRender().getRect();
    if (!pageWidth || !height) return;
    const probe = document.createElement("div");
    probe.style.cssText = `position:absolute;left:-9999px;top:0;visibility:hidden;width:${pageWidth}px;height:${height}px`;
    probe.style.setProperty("--fs", bookEl.style.getPropertyValue("--fs"));
    document.body.append(probe);
    const fit = (i, prop, scale, min) => {
      probe.className = `page ${pages[i].cls}`;
      probe.innerHTML = `<div class="page-inner">${pages[i].html}</div>`;
      const inner = probe.firstChild;
      for (; scale > min; scale = Math.round((scale - 0.02) * 100) / 100) {
        inner.style.setProperty(prop, scale);
        if (inner.scrollHeight <= inner.clientHeight) break;
      }
      return scale;
    };
    let orderScale = 1;
    orderPageIdx.forEach((i) => (orderScale = fit(i, "--order-scale", orderScale, 0.7)));
    bookEl.style.setProperty("--order-scale", orderScale);
    pages.forEach((p, i) => {
      if (p.cls === "pg-lyrics") pageInners[i].style.setProperty("--lyric-scale", fit(i, "--lyric-scale", 1, 0.85));
    });
    probe.remove();
  };

  const scaleText = () => {
    const w = flip.getRender().getRect().pageWidth;
    bookEl.style.setProperty("--fs", `${(w / 24).toFixed(2)}px`);
    fitPages();
  };

  flip.on("changeOrientation", () => requestAnimationFrame(scaleText));
  const swipeHint = document.getElementById("swipeHint");
  const indexHint = document.getElementById("indexHint");
  const indexButtonHint = document.getElementById("indexButtonHint");
  let indexHintDismissed = false;
  let indexButtonHintDismissed = false;
  flip.on("flip", (e) => {
    const onOrder = orderPageIdx.includes(e.data);
    const hasIndexBtn = !!(pages[e.data] && pages[e.data].numbered && pages[e.data].cls !== "pg-order");
    if (swipeHint) swipeHint.classList.add("is-hidden");
    if (indexHint && !indexHintDismissed) indexHint.classList.toggle("is-hidden", !onOrder);
    if (indexButtonHint && !indexButtonHintDismissed) indexButtonHint.classList.toggle("is-hidden", !hasIndexBtn);
  });
  window.addEventListener("resize", () => requestAnimationFrame(scaleText));
  scaleText();

  if (document.fonts) document.fonts.ready.then(fitPages);

  // Keep St.PageFlip from starting a page turn when tapping a jump link or the Index button.
  ["mousedown", "touchstart", "pointerdown"].forEach((ev) => {
    bookEl.addEventListener(
      ev,
      (e) => {
        if (e.target.closest("[data-page]")) {
          e.stopPropagation();
          e.stopImmediatePropagation();
        }
      },
      { capture: true }
    );
  });

  bookEl.addEventListener("click", (e) => {
    if (!document.body.classList.contains("reading")) openReader();
    const t = e.target.closest("[data-page]");
    if (t) {
      e.preventDefault();
      e.stopPropagation();
      if (t.classList.contains("order-link") && indexHint) {
        indexHintDismissed = true;
        indexHint.classList.add("is-hidden");
      }
      if (t.classList.contains("page-index") && indexButtonHint) {
        indexButtonHintDismissed = true;
        indexButtonHint.classList.add("is-hidden");
      }
      flip.flip(Number(t.dataset.page));
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.target.closest("input, textarea") || !creditsView.hidden || !achensView.hidden) return;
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
    if (flip.getCurrentPageIndex() !== 0) flip.turnToPage(0);
    if (indexHint) indexHint.classList.add("is-hidden");
    if (indexButtonHint) indexButtonHint.classList.add("is-hidden");
    if (swipeHint) swipeHint.classList.remove("is-hidden");
    setReading(false);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else if (document.webkitFullscreenElement && document.webkitExitFullscreen) document.webkitExitFullscreen();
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
      history.pushState({ reader: true }, "");
    }
  });
  const onFullscreenChange = () => {
    // On mobile, an edge-swipe back gesture exits browser fullscreen; keep the reader overlay open
    // so swiping pages never closes the booklet. Desktop still closes on Esc via fullscreenchange.
    if (
      !document.fullscreenElement &&
      !document.webkitFullscreenElement &&
      window.matchMedia("(pointer: fine)").matches
    ) {
      closeReader();
    }
  };
  document.addEventListener("fullscreenchange", onFullscreenChange);
  document.addEventListener("webkitfullscreenchange", onFullscreenChange);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" || e.key === "Esc") closeReader();
  });

  // ---- Header overlay pages (Achens & Credits) -------------------------------

  const achensView = document.getElementById("achens");
  const A = P.achens || [];
  document.getElementById("achensBody").innerHTML = `<div class="achens-list">${A.map(
    (a) => `<article class="achen-item">
      <div class="achen-photo${a.photo ? "" : " empty"}">
        ${a.photo ? `<img src="${esc(a.photo)}" alt="${esc(a.name)}" loading="lazy">` : '<span aria-hidden="true">Photo</span>'}
      </div>
      <div class="achen-info">
        <h2 class="achen-name">${esc(a.name)}</h2>
        ${a.role ? `<p class="achen-role">${esc(a.role)}</p>` : ""}
        ${a.bio && a.bio.trim() ? `<div class="achen-bio">${stanzasHtml(a.bio)}</div>` : ""}
      </div>
    </article>`
  ).join("")}</div>`;

  const creditsView = document.getElementById("credits");
  const C = P.credits || { sections: [] };
  const names = (list) => `<p class="names">${list.map((x) => `<span>${esc(x)}</span>`).join(" ")}</p>`;
  document.getElementById("creditsBody").innerHTML =
    `<figure class="credits-photo${C.photo ? "" : " empty"}">
      ${C.photo ? `<img src="${esc(C.photo)}" alt="${esc(C.photoCaption || "Choir photo")}" loading="lazy">` : '<span aria-hidden="true">Choir photo</span>'}
      ${C.photoCaption ? `<figcaption>${esc(C.photoCaption)}</figcaption>` : ""}
    </figure>` +
    C.sections
      .map(
        (sec) => `<section class="credit-group">
          <h2>${esc(sec.title)}</h2>
          <dl class="credit-list">${sec.groups
            .map((g, i, all) => {
              // Long lists (e.g. voice parts) span the full width on wide screens, and so does
              // anything that follows one, so a short part like Alto doesn't sit alone in a column.
              g.wide = g.names.length > 3 || (i > 0 && all[i - 1].wide);
              return g;
            })
            .map((g) => `<div class="credit-role${g.wide ? " wide" : ""}">${g.role ? `<dt>${esc(g.role)}</dt>` : ""}<dd>${names(g.names)}</dd></div>`)
            .join("")}</dl>
        </section>`
      )
      .join("");

  const syncOverlayLock = () =>
    document.body.classList.toggle("credits-open", !creditsView.hidden || !achensView.hidden);

  const wireOverlay = (view, closeBtnId, openSelector, hash, stateKey) => {
    let opener = null;
    const setOpen = (on) => {
      view.hidden = !on;
      syncOverlayLock();
      if (on) {
        view.scrollTop = 0;
        document.getElementById(closeBtnId).focus();
      } else if (opener) opener.focus();
    };
    const open = (e) => {
      if (!view.hidden) return;
      opener = e && e.currentTarget;
      if (location.hash !== hash) history.pushState({ [stateKey]: true }, "", hash);
      setOpen(true);
    };
    const close = () => {
      if (view.hidden) return;
      if (history.state && history.state[stateKey]) history.back();
      else {
        history.replaceState(null, "", location.pathname + location.search);
        setOpen(false);
      }
    };
    document.querySelectorAll(openSelector).forEach((el) => el.addEventListener("click", open));
    document.getElementById(closeBtnId).addEventListener("click", close);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
    window.addEventListener("popstate", () => setOpen(location.hash === hash));
    if (location.hash === hash) setOpen(true);
  };

  wireOverlay(achensView, "closeAchens", "[data-open-achens]", "#achens", "achens");
  wireOverlay(creditsView, "closeCredits", "[data-open-credits]", "#credits", "credits");
})();
