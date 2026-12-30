/* Bashō 2027 Institutional Terminal — Lightweight Vanilla Motion & Interaction Engine */
(function () {
  "use strict";

  const reducedMotionMq = window.matchMedia
    ? window.matchMedia("(prefers-reduced-motion: reduce)")
    : { matches: false };
  const finePointerMq = window.matchMedia
    ? window.matchMedia("(hover: hover) and (pointer: fine)")
    : { matches: false };

  const prefersReducedMotion = () => Boolean(reducedMotionMq && reducedMotionMq.matches);
  const supportsFinePointer = () => Boolean(finePointerMq && finePointerMq.matches);

  /* 1. Scroll-reactive frosted glass header */
  function initHeaderScroll() {
    const header = document.querySelector("header.site-header");
    if (!header) return;
    let ticking = false;
    const sync = () => {
      ticking = false;
      header.classList.toggle("is-scrolled", window.scrollY > 10);
    };
    sync();
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(sync);
        }
      },
      { passive: true }
    );
  }

  /* 2. Pointer-reactive radial spotlight (desktop fine pointer only, rAF-throttled) */
  function initSpotlights() {
    if (!supportsFinePointer() || prefersReducedMotion()) return;

    const bindSurface = (el, varX, varY) => {
      if (!el || el.dataset.spotBound) return;
      el.dataset.spotBound = "1";
      let rafId = 0;
      let nextX = 0;
      let nextY = 0;
      let cachedRect = null;

      const commit = () => {
        rafId = 0;
        el.style.setProperty(varX, `${nextX.toFixed(1)}px`);
        el.style.setProperty(varY, `${nextY.toFixed(1)}px`);
      };

      el.addEventListener(
        "pointerenter",
        () => {
          cachedRect = el.getBoundingClientRect();
          el.classList.add("spot-active");
        },
        { passive: true }
      );

      el.addEventListener(
        "pointermove",
        (ev) => {
          if (!cachedRect) cachedRect = el.getBoundingClientRect();
          nextX = ev.clientX - cachedRect.left;
          nextY = ev.clientY - cachedRect.top;
          if (!rafId) rafId = window.requestAnimationFrame(commit);
        },
        { passive: true }
      );

      el.addEventListener(
        "pointerleave",
        () => {
          cachedRect = null;
          el.classList.remove("spot-active");
        },
        { passive: true }
      );
    };

    document.querySelectorAll(".hero-atmosphere").forEach((el) => bindSurface(el, "--mx", "--my"));
    document.querySelectorAll(".bento-card").forEach((el) => bindSurface(el, "--cx", "--cy"));
  }

  /* 3. Sliding indicator pills for EN/FR language switcher & workspace tab rails */
  const trackedRails = new Set();

  function findActiveRailItem(rail) {
    const items = Array.from(rail.querySelectorAll("button, a")).filter(
      (el) => !el.classList.contains("seg-glider") && !el.classList.contains("tab-glider")
    );
    if (!items.length) return null;
    return (
      items.find((el) => el.getAttribute("aria-selected") === "true") ||
      items.find((el) => el.getAttribute("aria-pressed") === "true") ||
      items.find((el) => el.classList.contains("is-active")) ||
      items.find((el) => el.classList.contains("bg-[#2E8B57]")) ||
      items[0]
    );
  }

  function positionRailGlider(rail, instant) {
    if (!rail) return;
    const isLang = rail.classList.contains("lang-switch");
    const gliderCls = isLang ? "seg-glider" : "tab-glider";
    let glider = rail.querySelector(`:scope > .${gliderCls}`);
    if (!glider) {
      glider = document.createElement("span");
      glider.className = gliderCls;
      glider.setAttribute("aria-hidden", "true");
      rail.insertBefore(glider, rail.firstChild);
    }

    const active = findActiveRailItem(rail);
    if (!active || !active.offsetWidth || !active.offsetHeight) return;

    if (instant || prefersReducedMotion()) {
      glider.classList.add("no-transition");
    }
    rail.style.setProperty("--gx", `${active.offsetLeft}px`);
    rail.style.setProperty("--gy", `${active.offsetTop}px`);
    rail.style.setProperty("--gw", `${active.offsetWidth}px`);
    rail.style.setProperty("--gh", `${active.offsetHeight}px`);
    rail.classList.add("has-glider");

    if (instant && !prefersReducedMotion()) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          glider.classList.remove("no-transition");
        });
      });
    }
  }

  function syncGliders(instant) {
    trackedRails.forEach((rail) => positionRailGlider(rail, Boolean(instant)));
  }

  function initGliders() {
    const rails = document.querySelectorAll(".lang-switch, .tab-rail");
    if (!rails.length) return;

    const ro = typeof ResizeObserver === "function"
      ? new ResizeObserver((entries) => {
          entries.forEach((entry) => positionRailGlider(entry.target, true));
        })
      : null;

    rails.forEach((rail) => {
      if (trackedRails.has(rail)) return;
      trackedRails.add(rail);
      positionRailGlider(rail, true);
      if (ro) ro.observe(rail);

      if (typeof MutationObserver === "function") {
        const mo = new MutationObserver(() => {
          window.requestAnimationFrame(() => positionRailGlider(rail, false));
        });
        mo.observe(rail, {
          subtree: true,
          attributes: true,
          attributeFilter: ["class", "aria-selected", "aria-pressed"],
          characterData: true,
          childList: true,
        });
      }
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => syncGliders(true)).catch(() => {});
    }
    window.addEventListener("resize", () => syncGliders(true), { passive: true });
  }

  /* 4. Staggered below-the-fold scroll reveal (never hides above-the-fold or print) */
  let revealObserver = null;

  function refreshReveals() {
    const nodes = Array.from(document.querySelectorAll("[data-reveal]:not(.is-visible)"));
    if (!nodes.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver !== "function") {
      nodes.forEach((el) => {
        el.classList.remove("reveal-pending");
        el.classList.add("is-visible");
      });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target;
              el.classList.remove("reveal-pending");
              el.classList.add("is-visible");
              revealObserver.unobserve(el);
            }
          });
        },
        { rootMargin: "0px 0px -36px 0px", threshold: 0.05 }
      );
    }

    const foldLimit = window.innerHeight * 0.94;
    nodes.forEach((el) => {
      const delay = el.getAttribute("data-reveal-delay");
      if (delay) el.style.setProperty("--reveal-delay", `${Number(delay) || 0}ms`);
      const rect = el.getBoundingClientRect();
      if (rect.top <= foldLimit) {
        el.classList.remove("reveal-pending");
        el.classList.add("is-visible");
      } else {
        el.classList.add("reveal-pending");
        revealObserver.observe(el);
      }
    });
  }

  /* 5. Smooth tabular numeric transition for live preview-counts */
  function animateCount(el, targetValue, formatFn, isStillCurrent) {
    if (!el || typeof formatFn !== "function") return;
    const end = Number(targetValue);
    if (!Number.isFinite(end)) return;

    const prevRaw = el.dataset.lastCount;
    const start = prevRaw !== undefined && prevRaw !== "" && Number.isFinite(Number(prevRaw))
      ? Number(prevRaw)
      : null;
    el.dataset.lastCount = String(end);

    if (
      prefersReducedMotion() ||
      typeof window.requestAnimationFrame !== "function" ||
      start === null ||
      start === end
    ) {
      el.textContent = formatFn(end);
      return;
    }

    const duration = 220;
    const t0 = performance.now();
    const tick = (now) => {
      if (typeof isStillCurrent === "function" && !isStillCurrent()) return;
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = Math.round(start + (end - start) * eased);
      el.textContent = formatFn(p >= 1 ? end : cur);
      if (p < 1) {
        window.requestAnimationFrame(tick);
      }
    };
    window.requestAnimationFrame(tick);
  }

  /* 6. Tactile copy-button micro-feedback */
  function flashCopyButton(btn, lang) {
    if (!btn) return;
    if (!btn.dataset.origLabel) {
      btn.dataset.origLabel = btn.textContent || "Copy";
    }
    btn.classList.add("is-copied");
    btn.textContent = lang === "fr" ? "✓ Copié" : "✓ Copied";
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.classList.remove("is-copied");
      const orig = btn.dataset.origLabel;
      if (orig) btn.textContent = orig;
      delete btn.dataset.origLabel;
      if (window.BashoShell && typeof window.BashoShell.applyI18n === "function" && btn.hasAttribute("data-i18n")) {
        window.BashoShell.applyI18n();
      }
    }, 1500);
  }

  function boot() {
    initHeaderScroll();
    initSpotlights();
    initGliders();
    refreshReveals();
  }

  window.BashoMotion = {
    syncGliders,
    animateCount,
    flashCopyButton,
    refreshReveals,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
