// Theme toggle, code copy buttons and search. No dependencies.

const root = document.documentElement;

// Interface text from i18n/*.toml, written into the page by baseof.html.
// English fallbacks keep the script working if the block is missing.
const strings = (() => {
  try {
    return JSON.parse(document.getElementById("corvus-i18n").textContent);
  } catch (e) {
    return {};
  }
})();
const t = (key, fallback, q = "") => (strings[key] || fallback).replace("{q}", q);

// --- Theme toggle -----------------------------------------------------------
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
const currentTheme = () => root.dataset.theme || (prefersDark.matches ? "dark" : "light");

document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch (e) {}
  });
});

// --- Copy buttons on code blocks ---------------------------------------------
document.querySelectorAll(".prose .highlight").forEach((block) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "copy";
  btn.textContent = t("copyCode", "Copy");
  btn.addEventListener("click", async () => {
    // With line numbers in a table, copy only the code column.
    const code = block.querySelector("td:last-child code") || block.querySelector("code");
    try {
      await navigator.clipboard.writeText(code.innerText.replace(/\n$/, ""));
      btn.textContent = t("copied", "Copied");
    } catch (e) {
      btn.textContent = t("copyFailed", "Copy failed");
    }
    setTimeout(() => (btn.textContent = t("copyCode", "Copy")), 1500);
  });
  block.appendChild(btn);
});

// --- Contents sidebar: highlight the section being read ------------------------
const side = document.querySelector(".toc-side");
if (side) {
  const links = new Map(
    [...side.querySelectorAll('a[href^="#"]')].map((a) => [decodeURIComponent(a.hash.slice(1)), a])
  );
  const heads = [...links.keys()].map((id) => document.getElementById(id)).filter(Boolean);
  let ticking = false;
  const update = () => {
    ticking = false;
    let current = heads[0];
    for (const h of heads) {
      if (h.getBoundingClientRect().top < 120) current = h;
      else break;
    }
    links.forEach((a) => a.classList.remove("active"));
    if (current) links.get(current.id).classList.add("active");
  };
  addEventListener("scroll", () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

// --- Lightbox: click an image link in a post to view it full size ---------------
// Any link inside .prose that wraps an <img> and points at an image file opens here:
// images from the render hook (a.zoom) and the screenshots shortcode alike.
// Arrow keys step through the page's images, Esc or a click closes.
const zoomLinks = [...document.querySelectorAll(".prose a")].filter(
  (a) => a.querySelector("img") && /\.(png|jpe?g|webp|avif|gif)$/i.test(a.pathname)
);
if (zoomLinks.length) {
  const box = document.createElement("dialog");
  box.className = "lightbox";
  box.setAttribute("aria-label", t("imageViewer", "Image viewer"));
  // SVG icons rather than text glyphs (×, ‹, ›), which sit off-centre in the font's line box.
  const icon = (d) =>
    `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  box.innerHTML =
    `<button type="button" class="lb-close" aria-label="${t("closeImage", "Close")}">${icon("M6 6l12 12M18 6 6 18")}</button>` +
    `<button type="button" class="lb-prev" aria-label="${t("previousImage", "Previous image")}">${icon("M15 5l-7 7 7 7")}</button>` +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    `<button type="button" class="lb-next" aria-label="${t("nextImage", "Next image")}">${icon("M9 5l7 7-7 7")}</button>`;
  document.body.appendChild(box);
  const img = box.querySelector("img");
  const cap = box.querySelector("figcaption");
  const multi = zoomLinks.length > 1;
  box.querySelector(".lb-prev").hidden = box.querySelector(".lb-next").hidden = !multi;
  let at = 0;

  const show = (i) => {
    at = (i + zoomLinks.length) % zoomLinks.length;
    const link = zoomLinks[at];
    const thumb = link.querySelector("img");
    const caption = link.closest("figure")?.querySelector("figcaption")?.textContent || thumb.alt || "";
    img.src = link.href;
    img.alt = thumb.alt || "";
    cap.textContent = (multi ? `${at + 1} / ${zoomLinks.length}` + (caption ? " · " : "") : "") + caption;
    // Warm the cache for the next image.
    if (multi) new Image().src = zoomLinks[(at + 1) % zoomLinks.length].href;
  };

  zoomLinks.forEach((link, i) => {
    link.classList.add("zoomable");
    link.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // let new-tab clicks through
      e.preventDefault();
      show(i);
      box.showModal();
    });
  });
  box.querySelector(".lb-prev").addEventListener("click", () => show(at - 1));
  box.querySelector(".lb-next").addEventListener("click", () => show(at + 1));
  box.querySelector(".lb-close").addEventListener("click", () => box.close());
  // Clicking the image or the dark background closes; the arrow buttons don't.
  box.addEventListener("click", (e) => {
    if (e.target === box || e.target === img || e.target.tagName === "FIGURE") box.close();
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" && multi) show(at + 1);
    if (e.key === "ArrowLeft" && multi) show(at - 1);
  });
  box.addEventListener("close", () => img.removeAttribute("src"));
}

// --- Back to top: shown after scrolling 1.5 screens down a long page ------------
const toTop = document.querySelector("[data-to-top]");
if (toTop) {
  let pending = false;
  const toggle = () => {
    pending = false;
    toTop.classList.toggle("show", window.scrollY > window.innerHeight * 1.5);
  };
  addEventListener("scroll", () => {
    if (!pending) {
      pending = true;
      requestAnimationFrame(toggle);
    }
  }, { passive: true });
  toTop.addEventListener("click", () => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Move keyboard focus back to the top too, but only once scrolling has finished:
    // focusing during a smooth scroll cancels it in Chrome.
    const focusMain = () => {
      const main = document.getElementById("main");
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    };
    if (reduce || !("onscrollend" in window)) {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      setTimeout(focusMain, reduce ? 0 : 700);
    } else {
      addEventListener("scrollend", focusMain, { once: true });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
  toggle();
}

// --- Share ---------------------------------------------------------------------
document.querySelectorAll("[data-share-url]").forEach((box) => {
  const url = box.dataset.shareUrl;
  const title = box.dataset.shareTitle;
  const native = box.querySelector("[data-share-native]");
  if (native && navigator.share) {
    native.hidden = false;
    native.addEventListener("click", () => navigator.share({ title, url }).catch(() => {}));
  }
  const copy = box.querySelector("[data-share-copy]");
  if (copy) {
    copy.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(url);
        copy.textContent = t("copied", "Copied");
      } catch (e) {
        copy.textContent = t("copyFailed", "Copy failed");
      }
      setTimeout(() => (copy.textContent = t("copyLink", "Copy link")), 1500);
    });
  }
});

// --- Search ------------------------------------------------------------------
// Matches every word of the query against title, summary, tags and (when the index
// has it) the page text. Ranked: all words in the title, then in summary/tags, then
// body-only matches; newest first within each group. Arrow keys move through results.
const dialog = document.querySelector("[data-search]");
if (dialog) {
  const input = dialog.querySelector("input");
  const list = dialog.querySelector(".search-results");
  let index = null;
  let seq = 0;

  const load = async () => {
    if (index) return index;
    const res = await fetch(dialog.dataset.index);
    index = (await res.json()).map((p) => ({
      ...p,
      t: p.title.toLowerCase(),
      meta: [p.summary, (p.tags || []).join(" ")].join(" ").toLowerCase(),
      b: (p.body || "").toLowerCase(),
    }));
    return index;
  };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  };

  // A ~160-character excerpt around the first matching word, with matches wrapped in <mark>.
  // Built from text nodes, never innerHTML, so page text can't inject markup.
  const snippet = (text, terms) => {
    const lower = text.toLowerCase();
    const at = Math.min(...terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0));
    const from = Math.max(0, at - 60);
    let part = text.slice(from, from + 160);
    if (from > 0) part = "…" + part.replace(/^\S*\s/, "");
    if (from + 160 < text.length) part = part.replace(/\s\S*$/, "") + "…";
    const span = el("span", "search-summary");
    const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
    part.split(re).forEach((chunk, i) => span.appendChild(i % 2 ? el("mark", "", chunk) : document.createTextNode(chunk)));
    return span;
  };

  const render = (hits, query, terms) => {
    list.replaceChildren();
    if (!query) return;
    if (!hits.length) {
      list.appendChild(el("li", "search-empty", t("searchNoResults", "No results for “{q}”", query)));
      return;
    }
    for (const { p, rank, found } of hits.slice(0, 12)) {
      const li = el("li");
      const a = el("a");
      a.href = p.url;
      a.appendChild(el("span", "search-title", p.title));
      a.appendChild(el("span", "search-meta", `${p.section} · ${p.date}`));
      // Body-only matches show where the words appear; others show the summary.
      const words = terms || found;
      const inBody = rank === 1 || (found && !found.some((t) => (p.t + " " + p.meta).includes(t)));
      if (inBody && p.body) a.appendChild(snippet(p.body, words));
      else if (p.summary) a.appendChild(el("span", "search-summary", p.summary));
      li.appendChild(a);
      list.appendChild(li);
    }
  };

  const search = async () => {
    const mine = ++seq;
    const query = input.value.trim();
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    const pages = await load();
    if (mine !== seq) return; // a newer keystroke has already searched
    const all = (s) => terms.every((t) => s.includes(t));
    const hits = [];
    for (const p of pages) {
      const rank = all(p.t) ? 3 : all(p.t + " " + p.meta) ? 2 : all(p.t + " " + p.meta + " " + p.b) ? 1 : 0;
      if (rank) hits.push({ p, rank });
    }
    // Nothing matches every word (often a typo): fall back to pages matching any word,
    // most words matched first. Their excerpts use only the words that matched.
    let used = terms;
    if (!hits.length && terms.length > 1) {
      for (const p of pages) {
        const text = p.t + " " + p.meta + " " + p.b;
        const found = terms.filter((t) => text.includes(t));
        if (found.length) hits.push({ p, rank: found.length / 10 + (found.some((t) => p.t.includes(t)) ? 0.05 : 0), found });
      }
      used = null;
    }
    hits.sort((x, y) => y.rank - x.rank || y.p.date.localeCompare(x.p.date));
    render(hits, query, used);
  };

  const open = () => {
    dialog.showModal();
    input.focus();
    input.select();
    load();
  };

  const links = () => [...list.querySelectorAll("a")];

  document.querySelectorAll("[data-search-open]").forEach((b) => b.addEventListener("click", open));

  // 404 page: turn the missing URL into a suggested search, e.g. /posts/lvm-migrtion/ → "lvm migrtion".
  const suggest = document.querySelector("[data-404-search]");
  if (suggest) {
    const words = decodeURIComponent(location.pathname)
      .split("/")
      .filter(Boolean)
      .pop()
      ?.replace(/\.html?$/, "")
      .replace(/[-_+.]+/g, " ")
      .trim();
    if (words && !/^404$/.test(words)) {
      suggest.querySelector("span").textContent = t("searchFor", "Search for “{q}”", words);
      suggest.addEventListener("click", () => {
        input.value = words;
        search();
      });
    }
    suggest.hidden = false;
  }
  input.addEventListener("input", search);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  input.addEventListener("keydown", (e) => {
    const first = links()[0];
    if (!first) return;
    // Enter opens the first result instead of submitting the dialog form.
    if (e.key === "Enter") {
      e.preventDefault();
      window.location.href = first.href;
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      first.focus();
    }
  });

  list.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const all = links();
    const i = all.indexOf(document.activeElement);
    if (e.key === "ArrowDown") all[Math.min(i + 1, all.length - 1)].focus();
    else if (i <= 0) input.focus();
    else all[i - 1].focus();
  });

  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (e.key === "/" && !typing && !dialog.open) {
      e.preventDefault();
      open();
    }
  });
}
