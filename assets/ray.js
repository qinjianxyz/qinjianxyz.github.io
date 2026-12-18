/* Progressive enhancement only: all content and navigation work without JS. */
(() => {
  // Old root-language links may carry a Chinese translation anchor. The
  // English default keeps that paragraph reachable at its original-text ID.
  if (document.documentElement.lang === 'en' && /^#t\d+$/.test(location.hash)) {
    const id = location.hash.slice(1).replace(/^t/, 'p');
    const paragraph = document.getElementById(id);
    if (paragraph) {
      history.replaceState(null, '', location.pathname + location.search + '#' + id);
      paragraph.scrollIntoView();
    }
  }
  // Keep the reading position when changing language; paragraph IDs distinguish
  // original English (p) from the Chinese reading translation (t).
  const languageLink = document.querySelector('.language-link');
  const updateLanguageLink = () => {
    if (!languageLink) return;
    const target = new URL(languageLink.href);
    const hash = location.hash;
    target.hash = /^#[pt]\d+$/.test(hash) && location.pathname.includes('/writing/')
      ? hash.replace(/^#[pt]/, document.documentElement.lang === 'zh-CN' ? '#p' : '#t')
      : hash;
    languageLink.href = target.href;
  };
  updateLanguageLink();
  window.addEventListener('hashchange', updateLanguageLink);
  const revealLinkedOriginal = () => {
    if (!/^#p\d+$/.test(location.hash)) return;
    const target = document.getElementById(location.hash.slice(1));
    const disclosure = target?.closest('details');
    if (disclosure && !disclosure.open) {
      disclosure.open = true;
      target.scrollIntoView();
    }
  };
  revealLinkedOriginal();
  window.addEventListener('hashchange', revealLinkedOriginal);
  const zh = document.documentElement.lang === "zh-CN";
  const unavailable = zh ? "图片未能载入" : "Image unavailable";
  // Keep the reading path and the description usable if an image server fails.
  function recover(img) {
    if (img.dataset.fallback && img.dataset.fallback !== img.getAttribute("src")) {
      const url = img.dataset.fallback;
      delete img.dataset.fallback;
      img.closest("picture")?.querySelectorAll("source").forEach(source => source.remove());
      img.src = url;
      return;
    }
    if (img.classList.contains("landscape")) img.parentElement.classList.add("no-landscape");
    const memory = img.closest(".memory");
    const dialog = img.closest("dialog");
    if (dialog) {
      dialog.querySelector("p").textContent = unavailable + " · " + img.alt;
    } else if (memory) {
      memory.hidden = true;
      const group = memory.closest(".memory-board");
      if (!group.querySelector(".memory:not([hidden])")) group.hidden = true;
    } else if (img.alt && !img.closest(".lens-pair")) {
      const fallback = document.createElement("span");
      fallback.className = "image-error";
      fallback.textContent = unavailable + " · " + img.alt;
      img.after(fallback);
    }
    img.hidden = true;
    const pair = img.closest(".lens-pair");
    if (pair) {
      pair.classList.remove("interactive");
      pair.querySelector("input").hidden = true;
      pair.nextElementSibling.hidden = true;
      pair.classList.add("unavailable");
      pair.setAttribute("aria-label", unavailable);
      pair.setAttribute("role", "img");
      pair.textContent = unavailable;
    }
  }
  document.addEventListener("error", event => {
    if (event.target instanceof HTMLImageElement) recover(event.target);
  }, true);
  for (const img of [...document.images]) {
    if (img.getAttribute("src") && img.complete && !img.naturalWidth) recover(img);
  }
  const slider = document.querySelector(".lens-pair input");
  if (slider) {
    const pair = slider.parentElement;
    function compare() {
      pair.style.setProperty("--split", slider.value + "%");
      slider.setAttribute("aria-valuetext", zh ? `原片占 ${slider.value}%` : `${slider.value}% original`);
    }
    pair.classList.add("interactive");
    slider.hidden = pair.nextElementSibling.hidden = false;
    slider.addEventListener("input", compare);
    compare();
  }
  // Native links and disclosures work without JS, including archive deep links.
  const reveal = () => {
    const section = document.getElementById(location.hash.slice(1));
    const details = section?.closest("details.earlier-interests, details.case-notes");
    if (details && !details.open) {
      details.open = true;
      section.scrollIntoView();
    }
  };
  reveal();
  window.addEventListener("hashchange", reveal);
  const toc = document.querySelector(".essay-aside");
  if (toc) {
    const query = matchMedia("(max-width:760px)");
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    summary.className = "eyebrow";
    summary.textContent = toc.querySelector(".eyebrow").textContent;
    toc.querySelector(".eyebrow").replaceWith(details);
    details.append(summary, toc.querySelector("ol"));
    const fit = () => { details.open = !query.matches; };
    fit();
    query.addEventListener("change", fit);
    details.addEventListener("click", event => {
      if (query.matches && event.target.closest("a")) details.open = false;
    });
  }
  const dialog = document.querySelector(".image-dialog");

  let trigger;
  if (dialog && typeof dialog.showModal === "function") {
    const image = dialog.querySelector("img");
    const caption = dialog.querySelector("p");
    const items = [...document.querySelectorAll("[data-image]")];
    let gallery = [];
    const openGallery = (button, candidates) => {
      trigger = button;
      gallery = candidates.filter(item => !item.hidden);
      if (!gallery.length) return;
      dialog.querySelector(".dialog-navigation").hidden = gallery.length < 2;
      show(Math.max(0, gallery.indexOf(button)));
      dialog.showModal();
    };
    let position = 0;
    const count = dialog.querySelector(".image-count");
    const show = index => {
      position = (index + gallery.length) % gallery.length;
      const item = gallery[position];
      image.hidden = false;
      const thumb = item.querySelector("img");
      image.dataset.fallback = thumb?.dataset.fallback || thumb?.getAttribute("src") || "";
      image.src = item.dataset.image;
      image.alt = item.querySelector("img")?.alt || "";
      caption.textContent = item.dataset.caption || "";
      count.textContent = `${position + 1} / ${gallery.length}`;
    };
    items.forEach(button => {
      button.addEventListener("click", event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const group = button.dataset.gallery;
        const candidates = group ? items.filter(item => item.dataset.gallery === group)
          : button.closest(".memory-board") ? items.filter(item => item.matches(".memory")) : [button];
        openGallery(button, candidates);
      });
    });
    const album = document.querySelector(".album-open");
    album?.addEventListener("click", event => {
      event.preventDefault();
      openGallery(album, items.filter(item => item.matches(".memory")));
    });
    dialog.querySelector(".image-previous").addEventListener("click", () => show(position - 1));
    dialog.querySelector(".image-next").addEventListener("click", () => show(position + 1));
    let touchStart;
    image.addEventListener("touchstart", event => {
      touchStart = event.touches.length === 1 ? event.touches[0] : undefined;
    }, { passive: true });
    image.addEventListener("touchcancel", () => { touchStart = undefined; });
    image.addEventListener("touchend", event => {
      if (!touchStart || gallery.length < 2) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.clientX;
      const dy = touch.clientY - touchStart.clientY;
      touchStart = undefined;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
        show(position + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
    dialog.addEventListener("keydown", event => {
      if (event.key === "ArrowLeft") { event.preventDefault(); show(position - 1); }
      if (event.key === "ArrowRight") { event.preventDefault(); show(position + 1); }
    });
    dialog
      .querySelector(".dialog-close")
      .addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      )
        dialog.close();
    });
    dialog.addEventListener("close", () => trigger?.focus());
  }
  const menu = document.querySelector(".mobile-menu");
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu?.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  });
  menu?.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      menu.open = false;
    }),
  );
  document.addEventListener("click", (event) => {
    if (menu?.open && !menu.contains(event.target)) menu.open = false;
  });
  for (const copy of document.querySelectorAll("[data-copy-link]")) {
    copy.hidden = false;
    copy.addEventListener("click", async () => {
      const status = copy.parentElement.querySelector(".copy-status");
      const canonical = document.querySelector('link[rel="canonical"]').href;
      const url = canonical + copy.dataset.copyLink;
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = zh ? "链接已复制。" : "Link copied.";
      } catch {
        status.textContent =
          (zh ? "可以复制这个链接：" : "Copy this link: ") + url;
      }
    });
  }
  const progress = document.querySelector(".reading-progress");
  const body = document.querySelector(".essay-body");
  if (progress && body) {
    let queued = false;
    const update = () => {
      const rect = body.getBoundingClientRect();
      const distance = Math.max(1, rect.height - window.innerHeight * 0.5);
      const value = Math.min(100, Math.max(0, (-rect.top / distance) * 100));
      progress.style.setProperty("--progress", `${value}%`);
      const paragraphs = [...document.querySelectorAll('.essay-aside a[href^="#"]')]
        .map(a => document.getElementById(a.hash.slice(1)))
        .filter(p => p && p.getClientRects().length);
      let current = paragraphs[0]?.id;
      paragraphs.forEach((p) => {
        if (p.getBoundingClientRect().top < window.innerHeight * 0.35)
          current = p.id;
      });
      document.querySelectorAll('.essay-aside a[href^="#"]').forEach((a) => {
        if (a.hash === `#${current}`)
          a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
      queued = false;
    };
    const schedule = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    update();
  }
})();
