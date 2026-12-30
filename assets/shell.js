/* Bashō Shared Site Shell — Theme, Bilingual i18n, Mobile Drawer, Toast, API Key & Stripe Checkout */
(function () {
  "use strict";

  const API_BASE = "https://api.basho.ca";
  const KEY_STORAGE = "basho-api-key";
  const LANG_STORAGE = "basho-lang";
  const THEME_STORAGE = "basho-theme";

  const SHELL_I18N = {
    en: {
      "nav.xray": "Vendor X-Ray",
      "nav.biddesk": "Bid-Desk",
      "nav.api": "API & MCP",
      "footer.terms": "Terms",
      "footer.privacy": "Privacy (Law 25)",
    },
    fr: {
      "nav.xray": "Rayon-X Fournisseur",
      "nav.biddesk": "Bid-Desk",
      "nav.api": "API et MCP",
      "footer.terms": "Conditions",
      "footer.privacy": "Confidentialité (Loi 25)",
    },
  };

  let currentLang = "en";
  try {
    const saved = localStorage.getItem(LANG_STORAGE);
    if (saved === "fr" || saved === "en") {
      currentLang = saved;
    } else if ((navigator.language || "").toLowerCase().startsWith("fr")) {
      currentLang = "fr";
    }
  } catch (e) {}

  let pageDict = { en: {}, fr: {} };
  let langChangeListeners = [];
  let revealedKey = null;

  function escHtml(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function fmtCad(n) {
    const num = Number(n || 0);
    if (!Number.isFinite(num) || num <= 0) return "$0 CAD";
    if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B CAD`;
    if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M CAD`;
    if (num >= 1e3) return `$${Math.round(num / 1e3).toLocaleString("en-US")}K CAD`;
    return `$${Math.round(num).toLocaleString("en-US")} CAD`;
  }

  function getApiKey() {
    try {
      return (localStorage.getItem(KEY_STORAGE) || "").trim();
    } catch (e) {
      return "";
    }
  }

  function setApiKey(val) {
    const clean = String(val || "").trim();
    try {
      if (clean) localStorage.setItem(KEY_STORAGE, clean);
      else localStorage.removeItem(KEY_STORAGE);
    } catch (e) {}
    return clean;
  }

  function clearApiKey() {
    try {
      localStorage.removeItem(KEY_STORAGE);
    } catch (e) {}
  }

  function planDisplayName(plan, lang) {
    const isFr = lang === "fr";
    const map = {
      starter_25: "Starter",
      monitor_59: "Pro",
      biddesk_149: isFr ? "Affaires" : "Business",
      batch_79: isFr ? "Forfait Lot (hérité)" : "Batch Pack (Legacy)",
      team_199: isFr ? "Équipe (hérité)" : "Team (Legacy)",
      pack_49: isFr ? "Crédits prépayés" : "Credit Pack",
      pro_199: "Pro",
      biz_599: isFr ? "Affaires API" : "Business API",
    };
    return map[String(plan || "")] || (isFr ? "Crédits API" : "API Credits");
  }

  function formatAccountBreakdown(acc, lang) {
    if (!acc || typeof acc !== "object") return "";
    const hasPre = acc.prepaid_balance_usd !== undefined && acc.prepaid_balance_usd !== null;
    const hasSub = acc.monthly_credits_remaining_usd !== undefined && acc.monthly_credits_remaining_usd !== null;
    if (!hasPre && !hasSub) return "";
    const parts = [];
    const isFr = lang === "fr";
    if (hasSub) {
      parts.push(`${isFr ? "Mensuels" : "Monthly"}: $${Number(acc.monthly_credits_remaining_usd || 0).toFixed(2)}`);
    }
    if (hasPre) {
      parts.push(`${isFr ? "Prépayés" : "Prepaid"}: $${Number(acc.prepaid_balance_usd || 0).toFixed(2)}`);
    }
    return parts.join(" · ");
  }

  function showToast(msg) {
    let el = document.getElementById("basho-toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "basho-toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      el.className = "basho-toast fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-ink text-white dark:bg-[#F2F0EB] dark:text-[#0D0E10] text-xs font-mono shadow-xl opacity-0 pointer-events-none";
      document.body.appendChild(el);
    }
    el.textContent = String(msg || "");
    el.classList.remove("opacity-0", "pointer-events-none");
    el.classList.add("is-shown");
    clearTimeout(el._t);
    el._t = setTimeout(() => {
      el.classList.remove("is-shown");
      el.classList.add("opacity-0", "pointer-events-none");
    }, 2800);
  }

  function copyText(text) {
    const str = String(text || "");
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(str).catch(() => {});
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = str;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(ta);
  }

  function toggleTheme() {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_STORAGE, isDark ? "dark" : "light");
    } catch (e) {}
  }

  function syncLangButtons() {
    const enBtn = document.getElementById("btn-lang-en");
    const frBtn = document.getElementById("btn-lang-fr");
    const activeCls = "lang-btn is-active px-2.5 py-1 rounded-md font-semibold bg-[#2E8B57] text-white transition-all";
    const idleCls = "lang-btn px-2.5 py-1 rounded-md font-medium text-secondary hover:text-ink dark:hover:text-white transition-all";
    if (enBtn) {
      enBtn.className = currentLang === "en" ? activeCls : idleCls;
      enBtn.setAttribute("aria-pressed", String(currentLang === "en"));
    }
    if (frBtn) {
      frBtn.className = currentLang === "fr" ? activeCls : idleCls;
      frBtn.setAttribute("aria-pressed", String(currentLang === "fr"));
    }
    if (window.BashoMotion && typeof window.BashoMotion.syncGliders === "function") {
      window.BashoMotion.syncGliders(false);
    }
  }

  function applyI18n() {
    document.documentElement.lang = currentLang;
    const merged = Object.assign({}, SHELL_I18N[currentLang] || {}, pageDict[currentLang] || {});
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (k && Object.prototype.hasOwnProperty.call(merged, k)) {
        el.textContent = merged[k];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (k && Object.prototype.hasOwnProperty.call(merged, k)) {
        el.setAttribute("placeholder", merged[k]);
      }
    });
    syncLangButtons();
    langChangeListeners.forEach((fn) => {
      try { fn(currentLang); } catch (e) {}
    });
  }

  function setLang(l) {
    currentLang = l === "fr" ? "fr" : "en";
    try {
      localStorage.setItem(LANG_STORAGE, currentLang);
    } catch (e) {}
    applyI18n();
  }

  function registerI18n(dict, onChange) {
    if (dict && dict.en && dict.fr) {
      pageDict = dict;
    }
    if (typeof onChange === "function") {
      langChangeListeners.push(onChange);
    }
    applyI18n();
  }

  function toggleMobileMenu(forceState) {
    const drawer = document.getElementById("mobile-drawer");
    const btn = document.getElementById("mobile-menu-btn");
    if (!drawer) return;
    const willOpen = typeof forceState === "boolean" ? forceState : drawer.classList.contains("hidden");
    drawer.classList.toggle("hidden", !willOpen);
    if (btn) btn.setAttribute("aria-expanded", String(willOpen));
  }

  async function startCheckout(plan, opts) {
    const o = opts || {};
    const btnEl = o.btn || null;
    const statusBox = o.statusEl || document.getElementById("checkout-status");
    const emailInput = o.emailInput || document.getElementById("checkout-email");
    const email = (emailInput && emailInput.value ? emailInput.value : "").trim();
    const returnPath = o.returnPath || window.location.pathname || "/xray.html";
    const origText = btnEl ? btnEl.textContent : "";

    if (statusBox) statusBox.classList.add("hidden");
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.textContent = currentLang === "fr" ? "Connexion à Stripe..." : "Connecting to Stripe...";
    }
    try {
      const res = await fetch(`${API_BASE}/v1/billing/checkout`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          plan,
          return_path: returnPath,
          ...(email ? { email } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.checkout_url) {
        window.location.href = data.checkout_url;
        return;
      }
      if (statusBox) {
        statusBox.innerHTML = currentLang === "fr"
          ? `<strong>${escHtml(data.error || `Erreur de paiement (HTTP ${res.status})`)}</strong> — Écrivez à <a href="mailto:support@basho.ca?subject=Basho%20API%20(${encodeURIComponent(plan)})" class="underline accent-text font-mono">support@basho.ca</a> pour une assistance rapide.`
          : `<strong>${escHtml(data.error || `Checkout error (HTTP ${res.status})`)}</strong> — Contact <a href="mailto:support@basho.ca?subject=Basho%20API%20(${encodeURIComponent(plan)})" class="underline accent-text font-mono">support@basho.ca</a> for immediate assistance.`;
        statusBox.classList.remove("hidden");
      }
    } catch (e) {
      if (statusBox) {
        statusBox.textContent = currentLang === "fr"
          ? "Erreur réseau lors de la création de la session Stripe."
          : "Network error starting Stripe checkout session.";
        statusBox.classList.remove("hidden");
      }
    } finally {
      if (btnEl) {
        btnEl.disabled = false;
        btnEl.textContent = origText;
      }
    }
  }

  function ensureKeyRevealModal() {
    let modal = document.getElementById("basho-key-modal");
    if (modal) return modal;
    modal = document.createElement("div");
    modal.id = "basho-key-modal";
    modal.className = "modal-backdrop hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm items-center justify-center p-4";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="modal-panel surface-card rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="font-mono text-[11px] uppercase accent-text font-semibold">Bashō · API Key</div>
            <h3 id="bkm-title" class="text-lg font-bold mt-0.5">Your API key is ready</h3>
            <div id="bkm-meta" class="font-mono text-[11px] text-secondary mt-0.5"></div>
          </div>
          <button type="button" id="bkm-close" class="px-2 py-1 rounded-lg bg-subtle border border-hairline text-xs text-secondary hover:text-ink dark:hover:text-white" aria-label="Close">&times;</button>
        </div>
        <div id="bkm-body" class="space-y-2.5 text-xs"></div>
        <div class="flex flex-wrap items-center gap-2 pt-1">
          <button type="button" id="bkm-copy" class="hidden px-4 py-2 rounded-xl text-xs font-semibold surface-card hover:border-[#2E8B57]">Copy Key</button>
          <button type="button" id="bkm-use" class="hidden flex-1 px-4 py-2 rounded-xl text-xs font-semibold bg-[#2E8B57] hover:bg-[#257347] text-white">Save Key &amp; Continue</button>
        </div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector("#bkm-close").addEventListener("click", () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    });
    modal.querySelector("#bkm-copy").addEventListener("click", () => {
      if (!revealedKey) return;
      copyText(revealedKey);
      showToast(currentLang === "fr" ? "Clé API copiée." : "API key copied.");
    });
    return modal;
  }

  async function checkPostCheckoutReturn(onKeyApplied) {
    const params = new URLSearchParams(window.location.search);
    const status = params.get("checkout");
    const sessionId = (params.get("session_id") || "").trim();
    if (status === "cancel") {
      showToast(currentLang === "fr" ? "Paiement annulé." : "Checkout cancelled.");
      try { window.history.replaceState({}, "", window.location.pathname + window.location.hash); } catch (e) {}
      return;
    }
    if (status !== "success" || !sessionId) return;

    const modal = ensureKeyRevealModal();
    const titleEl = modal.querySelector("#bkm-title");
    const metaEl = modal.querySelector("#bkm-meta");
    const bodyEl = modal.querySelector("#bkm-body");
    const copyBtn = modal.querySelector("#bkm-copy");
    const useBtn = modal.querySelector("#bkm-use");

    if (titleEl) titleEl.textContent = currentLang === "fr" ? "Votre clé API est prête" : "Your API key is ready";
    if (copyBtn) copyBtn.textContent = currentLang === "fr" ? "Copier la clé" : "Copy Key";
    if (useBtn) useBtn.textContent = currentLang === "fr" ? "Enregistrer et continuer" : "Save Key & Continue";
    if (bodyEl) bodyEl.innerHTML = `<div class="font-mono text-xs text-secondary">${currentLang === "fr" ? "Finalisation de votre clé API..." : "Finalizing your live API key..."}</div>`;
    modal.classList.remove("hidden");
    modal.classList.add("flex");

    let data = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      try {
        const res = await fetch(`${API_BASE}/v1/billing/session?session_id=${encodeURIComponent(sessionId)}`);
        if (res.ok) { data = await res.json(); break; }
        if (res.status !== 404) { data = await res.json().catch(() => ({ error: `HTTP ${res.status}` })); break; }
      } catch (e) {}
      await new Promise((r) => setTimeout(r, 1500));
    }

    try { window.history.replaceState({}, "", window.location.pathname); } catch (e) {}

    if (!data || data.error) {
      if (bodyEl) {
        bodyEl.innerHTML = `<div class="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs">${escHtml(data?.error || (currentLang === "fr" ? "Paiement reçu — vérifiez votre courriel ou écrivez à support@basho.ca." : "Payment received — check your welcome email or contact support@basho.ca."))}</div>`;
      }
      return;
    }

    if (metaEl) {
      metaEl.textContent = `${data.email || ""} · ${planDisplayName(data.plan, currentLang)} · $${Number(data.credit_balance_usd || 0).toFixed(2)} USD`;
    }

    if (data.api_key) {
      revealedKey = data.api_key;
      setApiKey(data.api_key);
      if (copyBtn) copyBtn.classList.remove("hidden");
      if (useBtn) {
        useBtn.classList.remove("hidden");
        useBtn.onclick = () => {
          setApiKey(revealedKey);
          modal.classList.add("hidden");
          modal.classList.remove("flex");
          if (typeof onKeyApplied === "function") onKeyApplied(revealedKey);
          showToast(currentLang === "fr" ? "Clé enregistrée dans ce navigateur." : "API key saved in browser.");
        };
      }
      if (bodyEl) {
        bodyEl.innerHTML = `
          <div class="p-3.5 rounded-xl bg-subtle border border-hairline font-mono text-xs break-all select-all">${escHtml(data.api_key)}</div>
          <p class="text-xs text-amber-700 dark:text-amber-300 font-medium">${currentLang === "fr" ? "Pour votre sécurité, cette clé n'est affichée qu'une seule fois. Copiez-la ou conservez le courriel de bienvenue." : "For security, this API key is revealed only once. Copy it now or retain your welcome email."}</p>`;
      }
      if (typeof onKeyApplied === "function") onKeyApplied(revealedKey);
    } else if (bodyEl) {
      bodyEl.innerHTML = `<div class="p-3.5 rounded-xl bg-subtle border border-hairline text-xs text-secondary">${currentLang === "fr" ? "Cette clé a déjà été affichée ou a expiré. Utilisez votre clé enregistrée ou vérifiez votre courriel de bienvenue." : "This session key was already revealed or expired. Use your saved key or check your welcome email."}</div>`;
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleMobileMenu(false);
  });

  window.BashoShell = {
    API_BASE,
    KEY_STORAGE,
    getLang: () => currentLang,
    setLang,
    toggleTheme,
    toggleMobileMenu,
    registerI18n,
    applyI18n,
    escHtml,
    fmtCad,
    getApiKey,
    setApiKey,
    clearApiKey,
    planDisplayName,
    formatAccountBreakdown,
    showToast,
    copyText,
    startCheckout,
    checkPostCheckoutReturn,
  };

  window.setLang = setLang;
  window.toggleTheme = toggleTheme;
  window.toggleMobileMenu = toggleMobileMenu;
  window.showToast = showToast;
  window.copyText = copyText;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyI18n);
  } else {
    applyI18n();
  }
})();
