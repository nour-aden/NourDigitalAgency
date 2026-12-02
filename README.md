# Nour Digital Agency Website

**Tagline:** We Build Your Digital Future.

Bilingual (English / Somali) static website for Nour Digital Agency.
Built with HTML5, CSS3 and vanilla JavaScript. Hosted on GitHub Pages.

## Project structure

nour-digital-agency/
- index.html, about.html, services.html, products.html, portfolio.html, pricing.html, contact.html
- css/style.css
- js/main.js (site settings, WhatsApp helper, shared behavior)
- js/language.js (all English and Somali translations)
- assets/images/, assets/icons/, assets/logo/

## Set your WhatsApp number

Open `js/main.js` and edit this line:

    WHATSAPP_NUMBER: "YOUR_NUMBER_HERE",

Use the full international number, digits only: no "+", no spaces, no dashes, no leading zero.
Ethiopia example: 0912 345 678 becomes "251912345678".

## Hosting note

GitHub Pages is static hosting. It has no backend or database,
so the contact form prepares a WhatsApp message; nothing is stored on a server.

## Brand colors

- Dark Emerald: #073B38
- Gold: #F5BD45
- White: #FFFFFF
- Light Gray: #F1F4F3

## Build status

- [x] Stage 1: Architecture and brand
- [ ] Stages 2 to 8
