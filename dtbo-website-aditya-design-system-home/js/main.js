/* ==========================================================================
   DTBO Pvt. Ltd. — Shared Vanilla JavaScript (ES6)
   Owner: Aditya Gupta
   Include at the bottom of every page after Bootstrap 5 JS Bundle.
   ========================================================================== */

(function () {
  'use strict';

  const MOBILE_BREAKPOINT = 992;
  const SCROLL_THRESHOLD = 12;

  /**
   * Populate the dynamic footer copyright year.
   */
  function updateCopyrightYear() {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  /**
   * Toggle .scrolled shadow class on the sticky navbar past scroll threshold.
   */
  function initNavbarScrollState() {
    const navbar = document.querySelector('.dtbo-navbar');
    if (!navbar) return;

    const syncScrollClass = () => {
      navbar.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD);
    };

    syncScrollClass();
    window.addEventListener('scroll', syncScrollClass, { passive: true });
  }

  /**
   * Auto-highlight active nav link based on the current page filename.
   * Highlights Services when viewing service-detail.html.
   */
  function initActiveNavLink() {
    const navLinks = document.querySelectorAll('.dtbo-navbar .nav-link[href]');
    if (!navLinks.length) return;

    const rawPath = window.location.pathname || '';
    let currentFile = rawPath.split('/').pop() || 'index.html';
    currentFile = currentFile.toLowerCase();

    if (currentFile === 'service-detail.html') {
      currentFile = 'services.html';
    }

    navLinks.forEach((link) => {
      const href = (link.getAttribute('href') || '').trim().toLowerCase();
      const targetFile = href.split('#')[0].split('?')[0].split('/').pop() || 'index.html';
      const isActive = targetFile === currentFile;

      link.classList.toggle('active', isActive);
      if (isActive) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  /**
   * Auto-close the Bootstrap mobile menu when a link inside it is clicked
   * below the desktop breakpoint (992px).
   */
  function initMobileMenuAutoClose() {
    const collapseEl = document.getElementById('dtboNavbarNav');
    if (!collapseEl) return;

    const clickableItems = collapseEl.querySelectorAll('a.nav-link, a.btn-dtbo-primary');
    clickableItems.forEach((item) => {
      item.addEventListener('click', () => {
        if (window.innerWidth >= MOBILE_BREAKPOINT) return;
        if (!collapseEl.classList.contains('show')) return;
        if (typeof window.bootstrap === 'undefined' || !window.bootstrap.Collapse) return;

        const instance = window.bootstrap.Collapse.getOrCreateInstance(collapseEl, {
          toggle: false,
        });
        instance.hide();
      });
    });
  }

  /**
   * Prevent scroll-jump on placeholder social links in the footer.
   */
  function initPlaceholderSocialLinks() {
    const placeholderLinks = document.querySelectorAll('a[href="#social-placeholder"]');
    placeholderLinks.forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
      });
    });
  }

  function init() {
    updateCopyrightYear();
    initNavbarScrollState();
    initActiveNavLink();
    initMobileMenuAutoClose();
    initPlaceholderSocialLinks();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();