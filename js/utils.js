/* =========================================================
   utils.js  –  Utilidades Valfibets MVP1
   ========================================================= */

const VF_UTILS = (() => {
  'use strict';

  /* ---------- DOM helpers ---------- */
  const qs  = (sel, ctx) => (ctx || document).querySelector(sel);
  const qsa = (sel, ctx) => [...(ctx || document).querySelectorAll(sel)];

  /* ---------- Debounce ---------- */
  function debounce(fn, ms = 250) {
    let timer;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), ms);
    };
  }

  /* ---------- Throttle ---------- */
  function throttle(fn, ms = 250) {
    let last = 0;
    return function (...args) {
      const now = Date.now();
      if (now - last >= ms) {
        last = now;
        fn.apply(this, args);
      }
    };
  }

  /* ---------- Time ago ---------- */
  function formatTimeAgo(timestamp) {
    const diff = Math.floor((Date.now() - timestamp) / 1000);
    if (diff < 60) return 'Hace unos segundos';
    const mins = Math.floor(diff / 60);
    if (mins < 60) return 'Hace ' + mins + ' min';
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return 'Hace ' + hrs + ' h';
    const days = Math.floor(hrs / 24);
    return 'Hace ' + days + ' d';
  }

  /* ---------- Safe text (anti-XSS helper) ---------- */
  function safeText(str) {
    if (typeof str !== 'string') return '';
    const el = document.createElement('span');
    el.textContent = str;
    return el.innerHTML;
  }

  /* ---------- Create element helper ---------- */
  function createElement(tag, attrs, children) {
    const el = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([k, v]) => {
        if (k === 'className') el.className = v;
        else if (k === 'textContent') el.textContent = v;
        else if (k === 'innerHTML') el.innerHTML = v;
        else if (k.startsWith('data-')) el.setAttribute(k, v);
        else if (k.startsWith('aria-') || k === 'role') el.setAttribute(k, v);
        else el.setAttribute(k, v);
      });
    }
    if (children) {
      if (typeof children === 'string') el.textContent = children;
      else if (Array.isArray(children))
        children.forEach(c => { if (c) el.appendChild(c); });
      else el.appendChild(children);
    }
    return el;
  }

  /* ---------- Email validation ---------- */
  function validateEmail(email) {
    if (!email || typeof email !== 'string') return false;
    // RFC-compliant-ish regex (pragmatic)
    const re = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    return re.test(email.trim());
  }

  /* ---------- LocalStorage helpers ---------- */
  function getLSJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function setLSJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* quota */ }
  }

  /* ---------- Tracking ---------- */
  window.__vf_events = window.__vf_events || [];

  function track(eventName, payload) {
    const entry = {
      event: eventName,
      payload: payload || {},
      ts: new Date().toISOString()
    };
    window.__vf_events.push(entry);
    console.log('[VF Track]', eventName, payload || '');
  }

  return {
    qs, qsa, debounce, throttle,
    formatTimeAgo, safeText, createElement,
    validateEmail, getLSJSON, setLSJSON, track
  };
})();
