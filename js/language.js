/* ==========================================================
   NOUR DIGITAL AGENCY - Centralized translations
   All English and Somali text lives here.
   Stage 1 contains starter keys only; Stage 5 completes them.
   Elements use data-i18n="key" and the choice is saved in
   localStorage so every page stays in the same language.
   ========================================================== */

const TRANSLATIONS = {
  en: {
    "brand.tagline": "We Build Your Digital Future.",
    "btn.quote": "Get a Quote",
    "btn.whatsapp": "Chat on WhatsApp",
    "test.eyebrow": "Stage 1 test page",
    "test.intro": "If you can see the logo, the brand colors and the language buttons work, Stage 1 is set up correctly.",
    "test.palette": "Brand colors",
    "wa.general": "Hello Nour Digital Agency, I would like to ask about your services."
  },
  so: {
    "brand.tagline": "Waxaan Dhisnaa Mustaqbalkaaga Dijitaalka ah.",
    "btn.quote": "Codso Qiimeyn",
    "btn.whatsapp": "Kala Hadal WhatsApp",
    "test.eyebrow": "Bogga tijaabada Marxaladda 1",
    "test.intro": "Haddii aad aragto astaanta, midabada summadda iyo badhamada luqadda oo shaqeeya, Marxaladda 1 waa u habaysan tahay si sax ah.",
    "test.palette": "Midabada summadda",
    "wa.general": "Salaan Nour Digital Agency, waxaan jeclaan lahaa inaan wax ka weydiiyo adeegyadiinna."
  }
};

const LANG_STORAGE_KEY = "nour_lang";
const DEFAULT_LANG = "en";

function getSavedLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return TRANSLATIONS[saved] ? saved : DEFAULT_LANG;
  } catch (e) {
    return DEFAULT_LANG;
  }
}

function translate(key, lang) {
  const l = lang || getSavedLanguage();
  return (TRANSLATIONS[l] && TRANSLATIONS[l][key]) || TRANSLATIONS[DEFAULT_LANG][key] || key;
}

function applyLanguage(lang) {
  document.documentElement.setAttribute("lang", lang);

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    el.textContent = translate(el.getAttribute("data-i18n"), lang);
  });

  document.querySelectorAll("[data-lang]").forEach(function (btn) {
    const active = btn.getAttribute("data-lang") === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function setLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = DEFAULT_LANG;
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}
  applyLanguage(lang);
  // Refresh WhatsApp links so messages use the new language
  if (typeof initWhatsAppButtons === "function") initWhatsAppButtons();
}

/** Used by main.js to get a message in the current language. */
window.getWhatsAppMessage = function (type) {
  return translate("wa." + (type || "general"));
};

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("button[data-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.getAttribute("data-lang"));
    });
  });
  applyLanguage(getSavedLanguage());
});
