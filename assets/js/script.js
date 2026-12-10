/**
 * TourGadi — A Joint Product of CabNow & ZetHub
 * Website Interaction Scripts (Vanilla JavaScript)
 */

(function () {
  'use strict';

  if (window.JointProductBranding && typeof window.JointProductBranding.mountAll === 'function') {
    window.JointProductBranding.mountAll();
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1. Floating Navbar Scroll State & Active Section Spy ---------- */
  const header = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.tg-nav-link[data-section]');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileToggleBtn = document.getElementById('mobileToggleBtn');

  function updateNavbarScroll() {
    if (!header) return;
    if (window.scrollY > 16) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }

  window.addEventListener('scroll', updateNavbarScroll, { passive: true });
  updateNavbarScroll();

  if (mobileToggleBtn && mobileDrawer) {
    mobileToggleBtn.addEventListener('click', function () {
      const isHidden = mobileDrawer.classList.contains('d-none');
      mobileDrawer.classList.toggle('d-none', !isHidden);
      mobileToggleBtn.setAttribute('aria-expanded', String(isHidden));
      const icon = mobileToggleBtn.querySelector('i');
      if (icon) {
        icon.className = isHidden ? 'bi bi-x-lg' : 'bi bi-list';
      }
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.classList.add('d-none');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
        const icon = mobileToggleBtn.querySelector('i');
        if (icon) icon.className = 'bi bi-list';
      });
    });

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileDrawer.classList.contains('d-none')) {
        mobileDrawer.classList.add('d-none');
        mobileToggleBtn.setAttribute('aria-expanded', 'false');
        const icon = mobileToggleBtn.querySelector('i');
        if (icon) icon.className = 'bi bi-list';
      }
    });
  }

  if (navLinks.length > 0 && 'IntersectionObserver' in window) {
    const sections = Array.from(document.querySelectorAll('section[id]'));
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach(function (link) {
              link.classList.toggle('active', link.getAttribute('data-section') === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach(function (sec) {
      sectionObserver.observe(sec);
    });
  }

  /* ---------- 2. Hero Rotating Headline Phrases (Smooth Height + Crossfade) ---------- */
  const phraseContainer = document.getElementById('heroPhrase');
  if (phraseContainer) {
    const phrases = [
      'built for reliability.',
      'connected everywhere.',
      'made simple.'
    ];
    let phraseIndex = 0;
    let rotationTimer = null;
    let cleanupTimer = null;
    let resizeRaf = null;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Hidden sizer measures exact wrapped height at the active column width
    const sizer = document.createElement('span');
    sizer.className = 'tg-phrase-sizer';
    sizer.setAttribute('aria-hidden', 'true');
    sizer.textContent = phrases[0];
    phraseContainer.appendChild(sizer);

    function measurePhraseHeight(text) {
      sizer.textContent = text;
      const rect = sizer.getBoundingClientRect();
      return Math.ceil(rect.height || sizer.scrollHeight || 0);
    }

    function syncCurrentHeight(immediate) {
      const h = measurePhraseHeight(phrases[phraseIndex]);
      if (h <= 0) return;
      if (immediate) {
        const prevTransition = phraseContainer.style.transition;
        phraseContainer.style.transition = 'none';
        phraseContainer.style.height = h + 'px';
        void phraseContainer.offsetHeight;
        phraseContainer.style.transition = prevTransition;
      } else {
        phraseContainer.style.height = h + 'px';
      }
    }

    function rotatePhrase() {
      const currentLayer = phraseContainer.querySelector('.tg-phrase-layer:not(.is-outgoing)');
      phraseIndex = (phraseIndex + 1) % phrases.length;
      const nextText = phrases[phraseIndex];
      const nextHeight = measurePhraseHeight(nextText);
      const reduced = motionQuery.matches;

      if (reduced) {
        if (currentLayer) {
          currentLayer.style.opacity = '0';
          setTimeout(function () {
            currentLayer.textContent = nextText;
            syncCurrentHeight(true);
            currentLayer.style.opacity = '1';
          }, 120);
        }
        return;
      }

      if (cleanupTimer) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
      phraseContainer.querySelectorAll('.tg-phrase-layer.is-outgoing').forEach(function (el) {
        el.remove();
      });

      const incoming = document.createElement('span');
      incoming.className = 'tg-phrase-layer is-incoming';
      incoming.textContent = nextText;

      if (currentLayer) {
        currentLayer.setAttribute('aria-hidden', 'true');
        currentLayer.classList.remove('is-incoming', 'is-active');
        currentLayer.classList.add('is-outgoing');
      }

      phraseContainer.appendChild(incoming);
      if (nextHeight > 0) {
        phraseContainer.style.height = nextHeight + 'px';
      }

      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          incoming.classList.add('is-active');
        });
      });

      cleanupTimer = setTimeout(function () {
        if (currentLayer && currentLayer.parentNode === phraseContainer) {
          currentLayer.remove();
        }
        cleanupTimer = null;
      }, 280);
    }

    function startRotation() {
      if (rotationTimer || document.hidden) return;
      rotationTimer = setInterval(rotatePhrase, 3200);
    }

    function stopRotation() {
      if (rotationTimer) {
        clearInterval(rotationTimer);
        rotationTimer = null;
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stopRotation();
      } else {
        syncCurrentHeight(true);
        startRotation();
      }
    }

    function handleResize() {
      if (resizeRaf) cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(function () {
        syncCurrentHeight(true);
        resizeRaf = null;
      });
    }

    // Initialize height immediately, then re-measure after fonts & resize
    syncCurrentHeight(true);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        syncCurrentHeight(true);
      });
    }

    if ('ResizeObserver' in window) {
      const phraseResizeObserver = new ResizeObserver(handleResize);
      phraseResizeObserver.observe(phraseContainer);
    }

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('pagehide', function () {
      stopRotation();
      if (cleanupTimer) {
        clearTimeout(cleanupTimer);
        cleanupTimer = null;
      }
    });

    startRotation();
  }

  /* ---------- 3. Hero Interactive Phone Preview Switcher (Informational Only) ---------- */
  const rideButtons = document.querySelectorAll('.tg-ride-option[data-ride]');
  const previewTitle = document.getElementById('previewTripTitle');
  const previewSub = document.getElementById('previewTripSub');
  const previewBadge = document.getElementById('previewPinLabel');
  const previewRouteLine = document.getElementById('previewRoutePath');

  const rideModes = {
    cab: {
      title: 'City Cab Mobility',
      sub: 'On-demand point-to-point urban rides',
      badge: 'Local Cab',
      path: 'M 42 150 L 128 150 L 128 96 L 210 96'
    },
    outstation: {
      title: 'Outstation Corridor',
      sub: 'Intercity round-trip & one-way travel',
      badge: 'Outstation',
      path: 'M 36 175 L 95 175 L 95 85 L 222 85'
    },
    full: {
      title: 'Full-Vehicle Charter',
      sub: 'Dedicated vehicles for family & group trips',
      badge: 'Full Vehicle',
      path: 'M 48 165 L 155 165 L 155 72 L 205 72'
    }
  };

  if (rideButtons.length > 0) {
    rideButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const modeKey = btn.getAttribute('data-ride');
        const mode = rideModes[modeKey];
        if (!mode) return;

        rideButtons.forEach(function (item) {
          item.classList.remove('is-active');
          item.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        if (previewTitle) previewTitle.textContent = mode.title;
        if (previewSub) previewSub.textContent = mode.sub;
        if (previewBadge) previewBadge.textContent = mode.badge;
        if (previewRouteLine) previewRouteLine.setAttribute('d', mode.path);
      });
    });
  }

  /* ---------- 4. TourGadi Ecosystem Interactive Stakeholder Tabs ---------- */
  const ecoTabs = document.querySelectorAll('.tg-eco-tab[data-eco]');
  const ecoTitle = document.getElementById('ecoPanelTitle');
  const ecoDesc = document.getElementById('ecoPanelDesc');
  const ecoPoints = document.getElementById('ecoPanelPoints');

  const ecoData = {
    customers: {
      title: 'For Customers & Travellers',
      desc: 'TourGadi provides travellers with clear trip discovery across city rides, outstation routes, and full-vehicle options through an intuitive digital interface.',
      points: [
        'Simple trip selection for local and intercity routes',
        'Transparent vehicle category visibility before confirming',
        'Structured trip coordination from pickup to destination'
      ]
    },
    drivers: {
      title: 'For Professional Drivers',
      desc: 'Connecting drivers directly with genuine customer travel requests, clear route details, and organized trip schedules.',
      points: [
        'Clear pickup, destination, and trip-type visibility',
        'Reduced idle waiting through digital trip matching',
        'Support for local, outstation, and multi-day itineraries'
      ]
    },
    owners: {
      title: 'For Vehicle Owners',
      desc: 'Enabling individual vehicle owners and fleet operators to keep their vehicles productively engaged across diverse travel needs.',
      points: [
        'Better fleet utilization across sedans, SUVs, and group vehicles',
        'Organized trip allocation across local and outstation demand',
        'Structured partner onboarding under TourGadi quality standards'
      ]
    },
    partners: {
      title: 'For Travel Partners',
      desc: 'Empowering regional travel agencies and mobility partners to collaborate on a unified digital travel network.',
      points: [
        'Seamless coordination between regional operators and demand',
        'Expanded reach across city corridors and outstation circuits',
        'Consistent service alignment across the TourGadi ecosystem'
      ]
    }
  };

  if (ecoTabs.length > 0) {
    ecoTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const key = tab.getAttribute('data-eco');
        const info = ecoData[key];
        if (!info) return;

        ecoTabs.forEach(function (t) {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        if (ecoTitle) ecoTitle.textContent = info.title;
        if (ecoDesc) ecoDesc.textContent = info.desc;
        if (ecoPoints) {
          ecoPoints.innerHTML = '';
          info.points.forEach(function (pt) {
            const li = document.createElement('li');
            li.className = 'd-flex align-items-start gap-2 mb-2';
            const icon = document.createElement('i');
            icon.className = 'bi bi-check-circle-fill text-warning mt-1';
            const span = document.createElement('span');
            span.textContent = pt;
            li.appendChild(icon);
            li.appendChild(span);
            ecoPoints.appendChild(li);
          });
        }
      });
    });
  }

  /* ---------- 5. Subtle Scroll Reveal Observer ---------- */
  const revealItems = document.querySelectorAll('.tg-reveal');
  if (revealItems.length > 0) {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
      );
      revealItems.forEach(function (el) {
        revealObserver.observe(el);
      });
    }
  }

  /* ---------- 6. Dynamic Copyright Year ---------- */
  const yearEls = document.querySelectorAll('[data-current-year]');
  const currentYear = String(new Date().getFullYear());
  yearEls.forEach(function (el) {
    el.textContent = currentYear;
  });
})();
