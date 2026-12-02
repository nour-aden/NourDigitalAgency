/* ==========================================================
   NOUR DIGITAL AGENCY - Main script
   Site settings, WhatsApp helper, shared behavior.
   ========================================================== */

const SITE_CONFIG = {
  // >>> PUT YOUR REAL WHATSAPP NUMBER HERE <<<
  // International format, digits only: no "+", spaces, dashes or leading zero.
  // Ethiopia example: 0912 345 678 becomes "251912345678"
  WHATSAPP_NUMBER: "YOUR_NUMBER_HERE",
  COMPANY_NAME: "Nour Digital Agency"
};

/**
 * Build a WhatsApp click-to-chat link.
 * @param {string} message - Plain text message to pre-fill.
 */
function buildWhatsAppLink(message) {
  const number = SITE_CONFIG.WHATSAPP_NUMBER;
  const text = encodeURIComponent(message || "");
  return "https://wa.me/" + number + "?text=" + text;
}

/** True once a real number has been entered. */
function isWhatsAppConfigured() {
  return /^[0-9]{8,15}$/.test(SITE_CONFIG.WHATSAPP_NUMBER);
}

/** Wire up every element that has a data-wa attribute. */
function initWhatsAppButtons() {
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    const message = (window.getWhatsAppMessage
      ? window.getWhatsAppMessage(el.getAttribute("data-wa"))
      : "Hello " + SITE_CONFIG.COMPANY_NAME);

    el.setAttribute("href", buildWhatsAppLink(message));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");

    el.addEventListener("click", function (e) {
      if (!isWhatsAppConfigured()) {
        e.preventDefault();
        alert("WhatsApp number not set yet. Open js/main.js and replace YOUR_NUMBER_HERE.");
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  initWhatsAppButtons();
});
