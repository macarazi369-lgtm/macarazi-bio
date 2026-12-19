/**
 * macarazi.com — Brand Bio Configuration
 * Paste your social links inside the quotes below.
 * Any platform left empty ("") will stay hidden once your live links are added.
 */
window.MACARAZI_CONFIG = {
  brandName: "macarazi.com",
  monogram: "M",
  bio: "Tech Entrepreneur • Software • Business",
  socials: {
    x: "https://x.com/macarazi34732",
    tiktok: "https://www.tiktok.com/@macarazi47",
    youtube: "https://www.youtube.com/@macarazi",
    instagram: "", // Optional — hidden while empty
    facebook: "",  // Optional — hidden while empty
  },
  contact: {
    whatsapp: "2348137260008",
    email: "macarazi369@gmail.com",
  },
  iboxUrl: "https://www.iboxofficial.com",
};

(function initMacaraziBio() {
  const cfg = window.MACARAZI_CONFIG;
  if (!cfg) return;

  const toast = document.getElementById("bio-toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2600);
  }

  const socials = cfg.socials || {};
  const hasAnyLink = Object.values(socials).some((v) => v && v.trim());
  const previewDefaults = new Set(["x", "tiktok", "youtube"]);

  document.querySelectorAll("[data-social]").forEach((link) => {
    const key = link.getAttribute("data-social");
    const label = link.getAttribute("aria-label") || key;
    const url = (socials[key] || "").trim();

    if (url) {
      link.hidden = false;
      link.setAttribute("href", url);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    } else if (hasAnyLink || !previewDefaults.has(key)) {
      link.hidden = true;
    } else {
      link.hidden = false;
      link.setAttribute("href", "#");
      link.addEventListener("click", (event) => {
        event.preventDefault();
        showToast(`Add your ${label} link in config.js`);
      });
    }
  });
})();
