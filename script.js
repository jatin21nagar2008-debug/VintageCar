/* ==========================================================
   RAJPUT LUXURY CARS — Subtle Interactions & Navigation
   ========================================================== */

(function () {
  'use strict';

  /* Official WhatsApp number (India country code + 10 digits) */
  const WHATSAPP_NUMBER = '918814948934';

  const header = document.getElementById('siteHeader');
  const navToggle = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');
  const sections = document.querySelectorAll('main section[id]');

  /* ---------- Sticky Navbar Transition ---------- */
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 48);
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ---------- Mobile Menu Toggle ---------- */
  function closeMobileMenu() {
    if (!navToggle || !mobileMenu) return;
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      const isOpen = navToggle.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      mobileMenu.classList.toggle('open', isOpen);
      mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileLinks.forEach(function (link) {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
        closeMobileMenu();
      }
    });

    document.addEventListener('click', function (event) {
      if (!mobileMenu.classList.contains('open')) return;
      if (!mobileMenu.contains(event.target) && !navToggle.contains(event.target)) {
        closeMobileMenu();
      }
    });
  }

  /* ---------- Active Nav Highlight on Scroll ---------- */
  if ('IntersectionObserver' in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach(function (link) {
            const matches = link.getAttribute('href') === '#' + id;
            link.classList.toggle('active', matches);
          });
        });
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ---------- Subtle Scroll Reveal ---------- */
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add('visible');
    });
  }

  /* ---------- Minimalist Gallery Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxSubtitle = document.getElementById('lightboxSubtitle');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryCards = document.querySelectorAll('.gallery-card[data-lightbox-src]');

  let lastFocusedElement = null;

  function openLightbox(card) {
    if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxSubtitle) return;
    lastFocusedElement = document.activeElement;

    const src = card.getAttribute('data-lightbox-src');
    const title = card.getAttribute('data-lightbox-title') || '';
    const subtitle = card.getAttribute('data-lightbox-subtitle') || '';
    const imgEl = card.querySelector('img');

    lightboxImg.src = src;
    lightboxImg.alt = imgEl ? imgEl.alt : title;
    lightboxTitle.textContent = title;
    lightboxSubtitle.textContent = subtitle;

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  galleryCards.forEach(function (card) {
    card.addEventListener('click', function () {
      openLightbox(card);
    });

    card.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openLightbox(card);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      closeLightbox();
    }
  });

  /* ---------- Hero Background Video Reveal (when MP4 source is enabled) ---------- */
  const heroVideo = document.querySelector('.hero-video');
  if (heroVideo && heroVideo.querySelector('source[src]')) {
    const revealVideo = function () {
      heroVideo.classList.add('ready');
    };
    if (heroVideo.readyState >= 2) {
      revealVideo();
    } else {
      heroVideo.addEventListener('canplay', revealVideo, { once: true });
    }
  }

  /* ---------- WhatsApp Quick Message Popup ---------- */
  const waWidget = document.getElementById('waWidget');
  const waPopup = document.getElementById('waPopup');
  const waFab = document.getElementById('waFab');
  const waClose = document.getElementById('waClose');
  const waForm = document.getElementById('waForm');
  const waName = document.getElementById('waName');
  const waMessage = document.getElementById('waMessage');
  const waChips = document.querySelectorAll('.wa-chip');

  function setWaPopupOpen(isOpen) {
    if (!waPopup || !waFab) return;
    waPopup.classList.toggle('open', isOpen);
    waPopup.setAttribute('aria-hidden', String(!isOpen));
    waFab.setAttribute('aria-expanded', String(isOpen));
    if (isOpen && waMessage) {
      setTimeout(function () {
        waMessage.focus();
      }, 150);
    }
  }

  if (waFab && waPopup) {
    waFab.addEventListener('click', function () {
      setWaPopupOpen(!waPopup.classList.contains('open'));
    });
  }

  if (waClose) {
    waClose.addEventListener('click', function () {
      setWaPopupOpen(false);
    });
  }

  document.addEventListener('click', function (event) {
    if (!waPopup || !waWidget || !waPopup.classList.contains('open')) return;
    if (!waWidget.contains(event.target)) {
      setWaPopupOpen(false);
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && waPopup && waPopup.classList.contains('open')) {
      setWaPopupOpen(false);
    }
  });

  waChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      const preset = chip.getAttribute('data-message');
      if (waMessage && preset) {
        waMessage.value = preset;
        waMessage.focus();
      }
      waChips.forEach(function (item) {
        item.classList.toggle('active', item === chip);
      });
    });
  });

  if (waForm) {
    waForm.addEventListener('submit', function (event) {
      event.preventDefault();
      const name = waName ? waName.value.trim() : '';
      const rawMessage = waMessage ? waMessage.value.trim() : '';
      const body = rawMessage || 'Hello Rajput Luxury Cars, I would like to inquire about vintage car restoration.';
      const finalText = name ? 'Name: ' + name + '\n' + body : body;
      const waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(finalText);
      const link = document.createElement('a');
      link.href = waUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setWaPopupOpen(false);
    });
  }
})();
