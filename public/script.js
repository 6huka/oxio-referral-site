(() => {
  "use strict";

  const root = document.documentElement;
  const LANG = (root.lang || "en").toLowerCase().startsWith("fr") ? "fr" : "en";

  const STRINGS = {
    en: {
      toast: "Code copied",
      copied: "Copied!",
      copyFailed: "Couldn’t copy. Select the code and copy it manually.",
      linkCopied: "Code copied too, in case you need it at checkout"
    },
    fr: {
      toast: "Code copié",
      copied: "Copié!",
      copyFailed: "Copie impossible. Sélectionnez le code et copiez-le.",
      linkCopied: "Code copié aussi, au cas où il faudrait l’entrer au paiement"
    }
  };

  const T = STRINGS[LANG];

  /*
  |--------------------------------------------------------------------------
  | Session ID
  |--------------------------------------------------------------------------
  */

  function getSessionId() {
    try {
      let sessionId = sessionStorage.getItem("site-session-id");

      if (!sessionId) {
        sessionId =
          window.crypto && typeof crypto.randomUUID === "function"
            ? crypto.randomUUID()
            : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;

        sessionStorage.setItem("site-session-id", sessionId);
      }

      return sessionId;
    } catch {
      return "unknown";
    }
  }

  /*
  |--------------------------------------------------------------------------
  | Analytics
  |--------------------------------------------------------------------------
  |
  | copy_referral_code and referral_click are sent to the Worker at
  | /site-action (Cloudflare Analytics Engine). Everything is also pushed to
  | dataLayer / gtag / a "site-analytics-event" DOM event when present.
  |
  */

  function trackEvent(name, params = {}) {
    const payload = {
      event: name,
      path: window.location.pathname,
      sessionId: getSessionId(),
      viewportWidth: window.innerWidth,
      timeOnPage: Math.round(performance.now()),
      ...params
    };

    if (name === "copy_referral_code" || name === "referral_click") {
      fetch("/site-action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true
      }).catch(() => {});
    }

    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);

    if (typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }

    window.dispatchEvent(
      new CustomEvent("site-analytics-event", { detail: payload })
    );
  }

  /*
  |--------------------------------------------------------------------------
  | Toast
  |--------------------------------------------------------------------------
  */

  let toast;
  let toastTimer;

  function createToast() {
    toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  function showToast(message) {
    if (!toast) {
      createToast();
    }

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
  }

  /*
  |--------------------------------------------------------------------------
  | Copy referral code
  |--------------------------------------------------------------------------
  */

  async function writeClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const temp = document.createElement("textarea");

      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";

      document.body.appendChild(temp);
      temp.select();

      let copied = false;

      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }

      temp.remove();
      return copied;
    }
  }

  function flashCopied(button) {
    const text = button.querySelector("[data-copy-text]");

    if (text && !text.dataset.original) {
      text.dataset.original = text.textContent;
    }

    button.classList.add("is-copied");

    if (text) {
      text.textContent = T.copied;
    }

    clearTimeout(button.copyTimer);

    button.copyTimer = setTimeout(() => {
      button.classList.remove("is-copied");

      if (text) {
        text.textContent = text.dataset.original;
      }
    }, 2000);
  }

  function initCopyButtons() {
    document.querySelectorAll("[data-copy-referral]").forEach((button) => {
      button.addEventListener("click", async () => {
        const code = button.dataset.copyReferral;
        const copied = await writeClipboard(code);

        if (copied) {
          flashCopied(button);
          showToast(T.toast);
        } else {
          showToast(T.copyFailed);
        }

        trackEvent("copy_referral_code", {
          label:
            button.dataset.trackLabel ||
            button.getAttribute("aria-label") ||
            "unknown-copy-button"
        });
      });
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Referral link tracking
  |--------------------------------------------------------------------------
  */

  function initReferralTracking() {
    const codeSource = document.querySelector("[data-copy-referral]");
    const code = codeSource ? codeSource.dataset.copyReferral : "";

    document.querySelectorAll('a[href*="order.oxio.ca"]').forEach((link) => {
      link.addEventListener("click", () => {
        /*
          The link already carries the code; copying it too means it can be
          pasted at checkout if oxio's page ever drops the referral.
        */
        if (code && navigator.clipboard) {
          navigator.clipboard
            .writeText(code)
            .then(() => showToast(T.linkCopied))
            .catch(() => {});
        }

        trackEvent("referral_click", {
          label:
            link.dataset.trackLabel ||
            link.textContent.trim() ||
            "unknown-referral-link"
        });
      });
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Theme (light by default; the inline script in <head> applies a saved
  | dark preference before first paint)
  |--------------------------------------------------------------------------
  */

  const THEME_COLORS = { light: "#f7f6f2", dark: "#0a0d0c" };

  function applyTheme(theme) {
    root.dataset.theme = theme;

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.setAttribute("aria-pressed", String(theme === "dark"));
    });

    const meta = document.querySelector('meta[name="theme-color"]');

    if (meta) {
      meta.setAttribute("content", THEME_COLORS[theme]);
    }
  }

  function initTheme() {
    applyTheme(root.dataset.theme === "dark" ? "dark" : "light");

    document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        const next = root.dataset.theme === "dark" ? "light" : "dark";

        try {
          localStorage.setItem("site-theme", next);
        } catch {
          /* Private mode: the choice lasts for this page only. */
        }

        applyTheme(next);
        trackEvent("theme_change", { theme: next });
      });
    });
  }

  /*
  |--------------------------------------------------------------------------
  | FAQ (native <details>; this only records which questions are opened)
  |--------------------------------------------------------------------------
  */

  function initFaqTracking() {
    document.querySelectorAll("details.faq-item").forEach((item) => {
      item.addEventListener("toggle", () => {
        const question = item.querySelector("summary");

        trackEvent("faq_toggle", {
          question: question ? question.textContent.trim() : "unknown",
          expanded: item.open
        });
      });
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Language switch tracking
  |--------------------------------------------------------------------------
  */

  function initLanguageTracking() {
    document.querySelectorAll("a[hreflang]").forEach((link) => {
      link.addEventListener("click", () => {
        trackEvent("language_switch", {
          from: LANG,
          to: link.getAttribute("hreflang")
        });
      });
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Sticky mobile call to action: shown once every coupon / option card has
  | scrolled out of view, hidden again when one comes back.
  |--------------------------------------------------------------------------
  */

  function initStickyCta() {
    const bar = document.querySelector("[data-sticky-cta]");
    const zones = document.querySelectorAll("[data-cta-zone]");

    if (!bar || !zones.length || !("IntersectionObserver" in window)) {
      return;
    }

    const visibleZones = new Set();
    let frame = 0;

    const update = () => {
      frame = 0;

      const show = visibleZones.size === 0 && window.scrollY > 240;

      bar.classList.toggle("is-visible", show);
      bar.inert = !show;
    };

    const scheduleUpdate = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          visibleZones.add(entry.target);
        } else {
          visibleZones.delete(entry.target);
        }
      });

      scheduleUpdate();
    });

    zones.forEach((zone) => observer.observe(zone));
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
  }

  /*
  |--------------------------------------------------------------------------
  | Header border once the page scrolls
  |--------------------------------------------------------------------------
  */

  function initHeader() {
    const header = document.querySelector("[data-header]");

    if (!header) {
      return;
    }

    let frame = 0;

    const update = () => {
      frame = 0;
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!frame) {
          frame = requestAnimationFrame(update);
        }
      },
      { passive: true }
    );

    update();
  }

  /*
  |--------------------------------------------------------------------------
  | Card tilt (mouse and trackpad only, never with reduced motion)
  |--------------------------------------------------------------------------
  */

  function initTilt() {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!canHover || reduced) {
      return;
    }

    const MAX = 7;

    document.querySelectorAll("[data-tilt]").forEach((card) => {
      let frame = 0;
      let point = null;

      const render = () => {
        frame = 0;

        if (!point) {
          return;
        }

        const rect = card.getBoundingClientRect();
        const x = (point.x - rect.left) / rect.width - 0.5;
        const y = (point.y - rect.top) / rect.height - 0.5;

        card.style.setProperty("--ry", `${(x * MAX).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-y * MAX).toFixed(2)}deg`);
      };

      card.addEventListener("pointerenter", () => card.classList.add("is-tilting"));

      card.addEventListener("pointermove", (event) => {
        point = { x: event.clientX, y: event.clientY };

        if (!frame) {
          frame = requestAnimationFrame(render);
        }
      });

      card.addEventListener("pointerleave", () => {
        point = null;
        card.classList.remove("is-tilting");
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  /*
  |--------------------------------------------------------------------------
  | Initialise
  |--------------------------------------------------------------------------
  */

  function init() {
    createToast();
    initCopyButtons();
    initReferralTracking();
    initTheme();
    initFaqTracking();
    initLanguageTracking();
    initStickyCta();
    initHeader();
    initTilt();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
