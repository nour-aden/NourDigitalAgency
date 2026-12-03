/* NOUR DIGITAL AGENCY – site behaviour (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var WA_NUMBER = '251915214144';
  var EMAIL = 'nuraden0904@gmail.com';
  var LS_KEY = 'nour-lang';
  var doc = document;
  var root = doc.documentElement;
  root.classList.add('js');

  /* ---------- safe storage ---------- */
  function getStored() { try { return localStorage.getItem(LS_KEY); } catch (e) { return null; } }
  function setStored(v) { try { localStorage.setItem(LS_KEY, v); } catch (e) { /* storage blocked: ignore */ } }

  /* ---------- language ---------- */
  var I18N = window.NOUR_I18N || {};
  var lang = 'en';

  function t(key) {
    var d = I18N[lang] || {};
    if (d[key] !== undefined) return d[key];
    var en = I18N.en || {};
    return en[key] !== undefined ? en[key] : key;
  }

  function initialLang() {
    var q = '';
    try { q = new URLSearchParams(location.search).get('lang') || ''; } catch (e) { /* old browser */ }
    if (q === 'en' || q === 'so') { setStored(q); return q; }
    var s = getStored();
    return s === 'so' ? 'so' : 'en';
  }

  function applyLang(l, persist) {
    if (l !== 'en' && l !== 'so') l = 'en';
    lang = l;
    if (persist) setStored(l);
    root.setAttribute('lang', l);

    doc.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      var v = t(k);
      if (v !== k) el.textContent = v;
    });
    doc.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
    // WhatsApp links with language-specific messages
    doc.querySelectorAll('[data-wa]').forEach(function (a) {
      var msg = t(a.getAttribute('data-wa'));
      var nk = a.getAttribute('data-wa-name');
      if (nk) msg = msg.replace('{name}', t(nk));
      a.setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg));
    });
    // title + meta
    var b = doc.body;
    var tk = b.getAttribute('data-title-key');
    var dk = b.getAttribute('data-desc-key');
    if (tk) {
      doc.title = t(tk);
      setMeta('meta[property="og:title"]', t(tk));
      setMeta('meta[name="twitter:title"]', t(tk));
    }
    if (dk) {
      setMeta('meta[name="description"]', t(dk));
      setMeta('meta[property="og:description"]', t(dk));
      setMeta('meta[name="twitter:description"]', t(dk));
    }
    setMeta('meta[property="og:locale"]', l === 'so' ? 'so_SO' : 'en_US');
    // language buttons
    doc.querySelectorAll('.lang button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === l ? 'true' : 'false');
    });
    // refresh any form result already shown
    doc.querySelectorAll('[data-quote-form]').forEach(function (f) {
      if (f._refresh) f._refresh();
    });
  }
  function setMeta(sel, v) { var m = doc.querySelector(sel); if (m) m.setAttribute('content', v); }

  /* ---------- toast + copy ---------- */
  var toastTimer;
  function toast(msg) {
    var el = doc.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2600);
  }
  function copyText(text) {
    function fallback() {
      var ta = doc.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      doc.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = doc.execCommand('copy'); } catch (e) { ok = false; }
      doc.body.removeChild(ta);
      return ok;
    }
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
    }
    return Promise.resolve(fallback());
  }
  function copyAndToast(text) {
    copyText(text).then(function (ok) { toast(ok ? t('contact.copied') : t('contact.copy_fail')); });
  }
  doc.addEventListener('click', function (e) {
    var c = e.target.closest('[data-copy]');
    if (c) { e.preventDefault(); copyAndToast(c.getAttribute('data-copy')); }
  });

  /* ---------- mobile menu + header ---------- */
  var burger = doc.getElementById('burger');
  var nav = doc.getElementById('site-nav');
  function setMenu(open) {
    if (!burger || !nav) return;
    nav.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', t(open ? 'nav.close' : 'nav.menu'));
    doc.body.classList.toggle('nav-lock', open);
  }
  if (burger && nav) {
    burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setMenu(false); burger.focus(); } });
    window.addEventListener('resize', function () { if (window.innerWidth >= 1080) setMenu(false); });
  }
  var header = doc.querySelector('.site-header');
  function onScroll() { if (header) header.classList.toggle('scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* language buttons */
  doc.querySelectorAll('.lang button').forEach(function (btn) {
    btn.addEventListener('click', function () { applyLang(btn.getAttribute('data-lang'), true); });
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    revealEls.forEach(function (el) { io.observe(el); });
    setTimeout(function () { revealEls.forEach(function (el) { el.classList.add('in'); }); }, 2500);
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- quote form (prepares a message; nothing is stored or sent by this site) ---------- */
  function clean(s, max) {
    return String(s || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').replace(/[<>]/g, '').trim().slice(0, max);
  }
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var PHONE_RE = /^[0-9+()\-\s]{7,25}$/;

  function initForm(form) {
    var id = form.id;
    var $ = function (s) { return doc.getElementById(id + '-' + s); };
    var fields = ['name', 'email', 'country', 'phone', 'service', 'desc'];
    var result = $('result');
    var lastData = null;

    // pre-select service from ?service=
    try {
      var sv = new URLSearchParams(location.search).get('service');
      var sel = $('service');
      if (sv && sel && sel.querySelector('option[value="' + sv.replace(/[^a-z]/g, '') + '"]')) sel.value = sv.replace(/[^a-z]/g, '');
    } catch (e) { /* ignore */ }

    function setErr(name, key) {
      var input = $(name), err = $(name + '-err');
      if (!input || !err) return;
      var field = input.closest('.field');
      if (key) {
        err.textContent = t(key); field.classList.add('invalid'); input.setAttribute('aria-invalid', 'true');
        err.setAttribute('data-i18n', key);
      } else {
        err.textContent = ''; field.classList.remove('invalid'); input.removeAttribute('aria-invalid'); err.removeAttribute('data-i18n');
      }
    }
    function read() {
      return {
        name: clean($('name').value, 80), email: clean($('email').value, 120), country: clean($('country').value, 60),
        phone: clean($('phone').value, 25), service: $('service').value, budget: clean($('budget').value, 60),
        desc: clean($('desc').value, 1500)
      };
    }
    function validate(d) {
      var bad = [];
      var rules = {
        name: d.name.length < 2 ? (d.name ? 'form.err.name' : 'form.err.required') : null,
        email: !d.email ? 'form.err.required' : (!EMAIL_RE.test(d.email) ? 'form.err.email' : null),
        country: !d.country ? 'form.err.country' : null,
        phone: !d.phone ? 'form.err.required' : (!PHONE_RE.test(d.phone) || d.phone.replace(/\D/g, '').length < 7 ? 'form.err.phone' : null),
        service: !d.service ? 'form.err.service' : null,
        desc: d.desc.length < 10 ? (d.desc ? 'form.err.desc' : 'form.err.required') : null
      };
      fields.forEach(function (f) { setErr(f, rules[f]); if (rules[f]) bad.push(f); });
      return bad;
    }
    function build(d) {
      var L = [t('msg.intro'), ''];
      L.push(t('msg.name') + ': ' + d.name);
      L.push(t('msg.email') + ': ' + d.email);
      L.push(t('msg.country') + ': ' + d.country);
      L.push(t('msg.phone') + ': ' + d.phone);
      L.push(t('msg.service') + ': ' + t('opt.' + d.service));
      if (d.budget) L.push(t('msg.budget') + ': ' + d.budget);
      L.push('', t('msg.desc') + ':', d.desc);
      return L.join('\n');
    }
    function show(d) {
      var msg = build(d);
      $('preview').textContent = msg;
      $('wa').setAttribute('href', 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg));
      $('mail').setAttribute('href', 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(t('msg.subject')) + '&body=' + encodeURIComponent(msg));
      result.hidden = false;
    }
    form._refresh = function () {
      if (lastData && !result.hidden) show(lastData);
      var bad = false;
      fields.forEach(function (f) { var e = $(f + '-err'); if (e && e.textContent) bad = true; });
      var sum = $('summary');
      if (sum && sum.textContent) sum.textContent = t('form.err.summary');
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = read();
      var bad = validate(d);
      var sum = $('summary');
      if (bad.length) {
        sum.textContent = t('form.err.summary');
        result.hidden = true; lastData = null;
        $(bad[0]).focus();
        return;
      }
      sum.textContent = '';
      lastData = d;
      show(d);
      result.focus();
      result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    fields.forEach(function (f) {
      var el = $(f);
      el.addEventListener('input', function () { if (el.closest('.field').classList.contains('invalid')) setErr(f, null); });
      el.addEventListener('change', function () { if (el.closest('.field').classList.contains('invalid')) setErr(f, null); });
    });
    $('copy').addEventListener('click', function () { copyAndToast($('preview').textContent); });
    $('edit').addEventListener('click', function () { result.hidden = true; $('name').focus(); });
  }
  doc.querySelectorAll('[data-quote-form]').forEach(initForm);

  /* ---------- start ---------- */
  applyLang(initialLang(), false);
})();
