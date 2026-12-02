/* ==========================================================
   NOUR DIGITAL AGENCY - Main script
   Site settings, shared header/footer/icons, WhatsApp,
   mobile menu and scroll animation.
   ========================================================== */

document.documentElement.classList.add("js");

const SITE_CONFIG = {
  // >>> PUT YOUR REAL WHATSAPP NUMBER HERE <<<
  // International format, digits only: no "+", spaces, dashes or leading zero.
  // Ethiopia example: 0912 345 678 becomes "251912345678"
  WHATSAPP_NUMBER: "YOUR_NUMBER_HERE",
  COMPANY_NAME: "Nour Digital Agency"
};

/* Main navigation (labels come from language.js) */
const NAV_ITEMS = [
  { href: "index.html", key: "nav.home", label: "Home" },
  { href: "about.html", key: "nav.about", label: "About" },
  { href: "services.html", key: "nav.services", label: "Services" },
  { href: "products.html", key: "nav.products", label: "Products" },
  { href: "portfolio.html", key: "nav.portfolio", label: "Portfolio" },
  { href: "pricing.html", key: "nav.pricing", label: "Pricing" },
  { href: "contact.html", key: "nav.contact", label: "Contact" }
];

/* Icon set: 24x24 stroke icons, used with <use href="#i-name"> */
const ICON_PATHS = {
  web: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
  network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="M12 7v5M12 12l-6 5M12 12l6 5"/>',
  spark: '<path d="M12 3l2.1 5.9L20 11l-5.9 2.1L12 19l-2.1-5.9L4 11l5.9-2.1z"/>',
  school: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  pos: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M3 4h2.5l2 11h11l2-8H6.5"/>',
  hotel: '<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 0 0-3-3h-7v5"/><circle cx="7" cy="11" r="1.5"/>',
  pharmacy: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  device: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/><path d="M9.5 8.5c0 3 2.5 5.5 5.5 5.5"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8 8"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M18 14.3c1.8.8 3 2.5 3 4.7"/>'
};

/* ---------- Shared components ---------- */

function buildSprite() {
  const symbols = Object.keys(ICON_PATHS).map(function (name) {
    return '<symbol id="i-' + name + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + ICON_PATHS[name] + '</symbol>';
  }).join("");
  return '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true">' + symbols + '</svg>';
}

function brandMarkup(extraClass) {
  return '<a class="brand ' + (extraClass || "") + '" href="index.html" aria-label="Nour Digital Agency">' +
    '<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true">' +
    '<rect width="64" height="64" rx="14" fill="#073B38"/>' +
    '<path d="M18 46V18h5l14 19V18h5v28h-5L23 27v19z" fill="#F5BD45"/>' +
    '<circle cx="48" cy="16" r="3.5" fill="#F5BD45"/></svg>' +
    '<span class="brand-text"><strong>NOUR</strong><small>DIGITAL AGENCY</small></span></a>';
}

function renderHeader() {
  const links = NAV_ITEMS.map(function (item) {
    return '<a href="' + item.href + '" data-i18n="' + item.key + '">' + item.label + '</a>';
  }).join("");

  return '<header class="site-header"><div class="container header-inner">' +
    brandMarkup() +
    '<nav id="site-nav" class="nav" aria-label="Main">' + links +
    '<a class="nav-cta" href="index.html#contact" data-i18n="btn.quote">Get a Quote</a></nav>' +
    '<div class="header-actions">' +
    '<div class="lang-switch" role="group" data-i18n-aria="a11y.lang" aria-label="Language">' +
    '<button type="button" class="lang-btn" data-lang="en">EN</button>' +
    '<button type="button" class="lang-btn" data-lang="so">SO</button></div>' +
    '<button type="button" class="menu-toggle" aria-expanded="false" aria-controls="site-nav" data-i18n-aria="a11y.menu" aria-label="Open or close menu">' +
    '<svg class="icon icon-open" aria-hidden="true"><use href="#i-menu"/></svg>' +
    '<svg class="icon icon-close" aria-hidden="true"><use href="#i-close"/></svg></button>' +
    '</div></div></header>';
}

function renderFooter() {
  const quick = NAV_ITEMS.map(function (item) {
    return '<li><a href="' + item.href + '" data-i18n="' + item.key + '">' + item.label + '</a></li>';
  }).join("");

  return '<footer class="site-footer"><div class="container footer-grid">' +
    '<div>' + brandMarkup("brand-light") +
    '<p class="footer-about" data-i18n="footer.about">Websites, software, IT services and digital solutions for schools, businesses and organizations.</p></div>' +
    '<div><h3 data-i18n="footer.links">Quick links</h3><ul>' + quick + '</ul></div>' +
    '<div><h3 data-i18n="footer.services">Services</h3><ul>' +
    '<li><a href="services.html#web" data-i18n="svc.web.title">Web Design &amp; Development</a></li>' +
    '<li><a href="services.html#software" data-i18n="svc.sw.title">Software Development</a></li>' +
    '<li><a href="services.html#it" data-i18n="svc.it.title">IT Services &amp; Networking</a></li>' +
    '<li><a href="services.html#digital" data-i18n="svc.dg.title">Digital Solutions</a></li></ul></div>' +
    '<div><h3 data-i18n="footer.contact">Contact</h3><ul>' +
    '<li data-i18n="footer.location">Jigjiga, Somali Region, Ethiopia</li>' +
    '<li data-i18n="footer.address">Address: [to be added]</li>' +
    '<li data-i18n="footer.phone">Phone: [to be added]</li>' +
    '<li data-i18n="footer.email">Email: [to be added]</li>' +
    '<li><a href="#" data-wa="general" data-i18n="btn.whatsapp">Chat on WhatsApp</a></li></ul></div>' +
    '</div><div class="footer-bottom container"><p>&copy; <span id="year"></span> Nour Digital Agency. ' +
    '<span data-i18n="footer.rights">All rights reserved.</span></p></div></footer>';
}

function mountComponents() {
  document.body.insertAdjacentHTML("afterbegin", buildSprite());

  const header = document.getElementById("site-header");
  if (header) header.innerHTML = renderHeader();

  const footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = renderFooter();

  document.body.insertAdjacentHTML("beforeend",
    '<a class="wa-float" href="#" data-wa="general" data-i18n-aria="btn.whatsapp" aria-label="Chat on WhatsApp">' +
    '<svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg></a>');

  // Mark the current page in the navigation
  const page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("#site-nav a:not(.nav-cta)").forEach(function (a) {
    if (a.getAttribute("href") === page) a.setAttribute("aria-current", "page");
  });
}

/* ---------- WhatsApp ---------- */

function buildWhatsAppLink(message) {
  return "https://wa.me/" + SITE_CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message || "");
}

function isWhatsAppConfigured() {
  return /^[0-9]{8,15}$/.test(SITE_CONFIG.WHATSAPP_NUMBER);
}

/* Sets the link and message on every [data-wa] element. Safe to call again after a language change. */
function initWhatsAppButtons() {
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    const type = el.getAttribute("data-wa");
    const message = window.getWhatsAppMessage
      ? window.getWhatsAppMessage(type)
      : "Hello " + SITE_CONFIG.COMPANY_NAME;
    el.setAttribute("href", buildWhatsAppLink(message));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

/* One click handler for all WhatsApp buttons */
document.addEventListener("click", function (e) {
  const el = e.target.closest("[data-wa]");
  if (!el) return;
  if (!isWhatsAppConfigured()) {
    e.preventDefault();
    const msg = window.getWhatsAppNotSetMessage
      ? window.getWhatsAppNotSetMessage()
      : "WhatsApp number not set yet. Open js/main.js and replace YOUR_NUMBER_HERE.";
    alert(msg);
  }
});

/* ---------- Mobile menu ---------- */

function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;

  function setOpen(open) {
    nav.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  toggle.addEventListener("click", function () {
    setOpen(!nav.classList.contains("open"));
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setOpen(false); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
}

/* ---------- Scroll reveal ---------- */

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("visible"); });
    return;
  }
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(function (el) { observer.observe(el); });
}

/* ---------- Start ---------- */

document.addEventListener("DOMContentLoaded", function () {
  mountComponents();
  if (typeof initLanguage === "function") initLanguage();
  initWhatsAppButtons();
  initMenu();
  initReveal();
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
