/* =========================================================
   app.js  –  Valfibets MVP1  ·  Main Application Logic
   ========================================================= */

const VF_APP = (() => {
  'use strict';

  const { qs, qsa, debounce, formatTimeAgo, safeText, validateEmail, getLSJSON, setLSJSON, track } = VF_UTILS;
  const { promos, odds, faq, deportes } = VF_DATA;

  /* ========== STATE ========== */
  let currentFilter = 'Todos';
  let scrollTracked50 = false;
  let scrollTracked90 = false;

  /* ========== INIT ========== */
  function init() {
    applyTheme();
    renderPromos();
    renderFilterChips();
    renderOdds(currentFilter);
    renderFAQ();
    bindNavigation();
    bindThemeToggle();
    bindHamburger();
    bindScrollSpy();
    bindScrollTracking();
    bindHeaderShadow();
    bindModalTriggers();
    bindForms();
  }

  /* ========== THEME ========== */
  function applyTheme() {
    const saved = localStorage.getItem('valfibets_theme');
    if (saved) {
      document.documentElement.setAttribute('data-theme', saved);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('valfibets_theme', next);
    track('THEME_TOGGLE', { theme: next });
  }

  function bindThemeToggle() {
    const btn = qs('#theme-toggle');
    if (btn) btn.addEventListener('click', toggleTheme);
  }

  /* ========== HAMBURGER ========== */
  function bindHamburger() {
    const btn = qs('#menu-toggle');
    const nav = qs('#main-nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });

    // Close on nav link click (mobile)
    qsa('.nav-link', nav).forEach(link => {
      link.addEventListener('click', () => {
        btn.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      });
    });
  }

  /* ========== NAVIGATION ========== */
  function bindNavigation() {
    qsa('.nav-link').forEach(link => {
      link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          const target = qs(href);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
          // Update active
          qsa('.nav-link').forEach(l => l.classList.remove('active'));
          link.classList.add('active');
          track('CTA_CLICK', { target: href });
        }
      });
    });
  }

  /* ========== SCROLL SPY (IntersectionObserver) ========== */
  function bindScrollSpy() {
    const sections = qsa('section[id]');
    const navLinks = qsa('.nav-link');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            const match = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', match);
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(s => observer.observe(s));
  }

  /* ========== HEADER SHADOW ========== */
  function bindHeaderShadow() {
    const header = qs('#site-header');
    if (!header) return;
    window.addEventListener('scroll', debounce(() => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }, 50), { passive: true });
  }

  /* ========== SCROLL TRACKING ========== */
  function bindScrollTracking() {
    window.addEventListener('scroll', debounce(() => {
      const scrollPct = (window.scrollY + window.innerHeight) / document.body.scrollHeight;
      if (!scrollTracked50 && scrollPct >= 0.5) {
        scrollTracked50 = true;
        track('SCROLL_50', { pct: 50 });
      }
      if (!scrollTracked90 && scrollPct >= 0.9) {
        scrollTracked90 = true;
        track('SCROLL_90', { pct: 90 });
      }
    }, 200), { passive: true });
  }

  /* ========== RENDER PROMOS ========== */
  function renderPromos() {
    const grid = qs('#promos-grid');
    if (!grid) return;

    grid.innerHTML = '';
    promos.forEach(promo => {
      const card = document.createElement('article');
      card.className = 'promo-card';
      card.innerHTML = `
        <h3 class="promo-card__title">${safeText(promo.titulo)}</h3>
        <p class="promo-card__desc">${safeText(promo.descripcion)}</p>
        <p class="promo-card__cond">${safeText(promo.condiciones)}</p>
        <span class="promo-card__vigencia">Válido hasta: ${safeText(promo.vigencia)}</span>
      `;
      grid.appendChild(card);
    });
  }

  /* ========== RENDER FILTER CHIPS ========== */
  function renderFilterChips() {
    const container = qs('#filter-chips');
    if (!container) return;

    container.innerHTML = '';
    deportes.forEach(deporte => {
      const btn = document.createElement('button');
      btn.className = 'chip' + (deporte === currentFilter ? ' active' : '');
      btn.type = 'button';
      btn.textContent = deporte;
      btn.addEventListener('click', () => {
        currentFilter = deporte;
        // Update buttons
        qsa('.chip', container).forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        renderOdds(deporte);
        track('FILTER_CHANGE', { deporte });
      });
      container.appendChild(btn);
    });
  }

  /* ========== RENDER ODDS ========== */
  function renderOdds(filter) {
    const grid = qs('#odds-grid');
    if (!grid) return;

    const filtered = filter === 'Todos' ? odds : odds.filter(o => o.deporte === filter);
    grid.innerHTML = '';

    filtered.forEach(odd => {
      const card = document.createElement('article');
      card.className = 'odd-card';

      // Build buttons for cuota entries
      let buttonsHTML = '';
      const cuotaEntries = Object.entries(odd.cuota);
      const labelMap = { local: 'Local', empate: 'Empate', visitante: 'Visit.' };

      cuotaEntries.forEach(([key, value]) => {
        const label = labelMap[key] || key;
        buttonsHTML += `
          <button class="odd-btn" type="button" data-odd-id="${safeText(odd.id)}" data-key="${safeText(key)}">
            <span class="odd-btn__label">${safeText(label)}</span>
            <span class="odd-btn__value">${value.toFixed(2)}</span>
          </button>`;
      });

      card.innerHTML = `
        <div class="odd-card__header">
          <span class="odd-card__sport">${safeText(odd.deporte)}</span>
          <span class="odd-card__time">${formatTimeAgo(odd.updatedAt)}</span>
        </div>
        <h3 class="odd-card__event">${safeText(odd.evento)}</h3>
        <p class="odd-card__market">Mercado: ${safeText(odd.mercado)}</p>
        <div class="odd-card__buttons">${buttonsHTML}</div>
      `;

      // Bind odd buttons
      qsa('.odd-btn', card).forEach(btn => {
        btn.addEventListener('click', () => {
          track('ODDS_CTA_CLICK', { oddId: odd.id, key: btn.dataset.key });
          showToast('Demo: función de apuesta no disponible.', 'warning');
        });
      });

      grid.appendChild(card);
    });
  }

  /* ========== RENDER FAQ ========== */
  function renderFAQ() {
    const list = qs('#faq-list');
    if (!list) return;

    list.innerHTML = '';
    faq.forEach(item => {
      const div = document.createElement('div');
      div.className = 'faq-item';
      div.setAttribute('data-open', 'false');

      const btnId = 'faq-btn-' + item.id;
      const panelId = 'faq-panel-' + item.id;

      div.innerHTML = `
        <button class="faq-question" id="${btnId}" aria-expanded="false" aria-controls="${panelId}" type="button">
          <span>${safeText(item.pregunta)}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer" id="${panelId}" role="region" aria-labelledby="${btnId}">
          <p>${safeText(item.respuesta)}</p>
        </div>
      `;

      const btn = qs('.faq-question', div);
      btn.addEventListener('click', () => {
        const isOpen = div.getAttribute('data-open') === 'true';
        div.setAttribute('data-open', String(!isOpen));
        btn.setAttribute('aria-expanded', String(!isOpen));
        track('FAQ_TOGGLE', { id: item.id, open: !isOpen });
      });

      list.appendChild(div);
    });
  }

  /* ========== MODAL ========== */
  let previousFocus = null;

  function openModal() {
    const overlay = qs('#modal-overlay');
    if (!overlay) return;
    previousFocus = document.activeElement;
    overlay.removeAttribute('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    // Focus first input
    const firstInput = qs('.input', overlay);
    if (firstInput) setTimeout(() => firstInput.focus(), 100);
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    // Bind close events
    bindModalClose();
  }

  function closeModal() {
    const overlay = qs('#modal-overlay');
    if (!overlay) return;
    overlay.setAttribute('hidden', '');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    // Restore focus
    if (previousFocus) previousFocus.focus();
    // Clear form
    const form = qs('#modal-email-form');
    if (form) {
      form.reset();
      clearError('modal-email-error');
    }
  }

  function bindModalClose() {
    const overlay = qs('#modal-overlay');
    const closeBtn = qs('#modal-close');

    // Close button
    if (closeBtn) closeBtn.onclick = closeModal;

    // Click overlay
    if (overlay) {
      overlay.onclick = (e) => {
        if (e.target === overlay) closeModal();
      };
    }

    // Escape key
    document.addEventListener('keydown', handleModalEscape);

    // Focus trap
    if (overlay) trapFocus(overlay);
  }

  function handleModalEscape(e) {
    if (e.key === 'Escape') {
      const overlay = qs('#modal-overlay');
      if (overlay && !overlay.hasAttribute('hidden')) {
        closeModal();
        document.removeEventListener('keydown', handleModalEscape);
      }
    }
  }

  function trapFocus(container) {
    const focusable = qsa('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])', container);
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    container.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function bindModalTriggers() {
    // Hero CTA & header CTA
    const triggers = ['#cta-hero', '#cta-crear-cuenta'];
    triggers.forEach(sel => {
      const el = qs(sel);
      if (el) {
        el.addEventListener('click', () => {
          track('CTA_CLICK', { source: sel });
          openModal();
        });
      }
    });
  }

  /* ========== TOAST ========== */
  function showToast(message, type) {
    type = type || 'info';
    const container = qs('#toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.textContent = message;
    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
      toast.classList.add('toast-out');
      toast.addEventListener('animationend', () => toast.remove());
    }, 3500);
  }

  /* ========== FORMS ========== */
  function showFieldError(errorId, message) {
    const el = qs('#' + errorId);
    if (!el) return;
    el.textContent = message;
    // Mark input
    const input = el.previousElementSibling || qs('[aria-describedby="' + errorId + '"]');
    if (input && input.classList) input.classList.add('input-error');
  }

  function clearError(errorId) {
    const el = qs('#' + errorId);
    if (!el) return;
    el.textContent = '';
    const input = el.previousElementSibling || qs('[aria-describedby="' + errorId + '"]');
    if (input && input.classList) input.classList.remove('input-error');
  }

  function saveLead(email, source) {
    const leads = getLSJSON('valfibets_leads', []);
    leads.push({ email, date: new Date().toISOString(), source });
    setLSJSON('valfibets_leads', leads);
  }

  function handleFormSubmit(e, emailInputId, errorId, source) {
    e.preventDefault();
    const input = qs('#' + emailInputId);
    if (!input) return;

    const email = input.value.trim();
    clearError(errorId);

    if (!email) {
      showFieldError(errorId, 'El email es obligatorio.');
      input.focus();
      return;
    }
    if (!validateEmail(email)) {
      showFieldError(errorId, 'Introduce un email válido (ej: usuario@dominio.com).');
      input.focus();
      return;
    }

    // Success
    saveLead(email, source);
    track('FORM_SUBMIT', { email, source });

    if (source === 'modal') {
      closeModal();
    }
    input.value = '';
    showToast('¡Solicitud enviada! Te avisaremos pronto.', 'success');
  }

  function bindForms() {
    // Footer form
    const footerForm = qs('#footer-email-form');
    if (footerForm) {
      footerForm.addEventListener('submit', (e) => {
        handleFormSubmit(e, 'footer-email', 'footer-email-error', 'footer');
      });
    }

    // Modal form
    const modalForm = qs('#modal-email-form');
    if (modalForm) {
      modalForm.addEventListener('submit', (e) => {
        handleFormSubmit(e, 'modal-email', 'modal-email-error', 'modal');
      });
    }

    // Live clear errors on input
    qsa('.input[required]').forEach(input => {
      input.addEventListener('input', () => {
        const errorId = input.getAttribute('aria-describedby');
        if (errorId) clearError(errorId);
      });
    });
  }

  /* ========== BOOT ========== */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Public API (for debugging)
  return { showToast, openModal, closeModal };
})();
