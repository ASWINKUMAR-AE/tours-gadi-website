/**
 * JointProductBranding — Reusable Co-Branding Component for TourGadi
 * TourGadi — A Joint Product of CabNow & ZetHub
 * Variants: "hero" | "compact" | "footer" | "inline"
 */

(function (global) {
  'use strict';

  const BRAND_ASSETS = {
    tourgadi: {
      name: 'TourGadi',
      src: 'assets/images/tourgadi-logo-sm.jpg',
      alt: 'TourGadi official application logo',
      fallback: 'TG'
    },
    cabnow: {
      name: 'CabNow',
      src: 'assets/brands/cabnow-logo-sm.jpg',
      alt: 'CabNow official company logo',
      fallback: 'CabNow'
    },
    zethub: {
      name: 'ZetHub',
      src: 'assets/brands/zethub-mark-sm.png',
      alt: 'ZetHub official company logo',
      fallback: 'ZetHub'
    }
  };

  function createLogoFrame(brandKey, tone, extraClass, pxSize) {
    const brand = BRAND_ASSETS[brandKey];
    const size = pxSize || 30;
    const frame = document.createElement('span');
    frame.className = (extraClass || 'jpb-logo-frame') + ' jpb-logo-frame--' + tone;

    const img = document.createElement('img');
    img.src = brand.src;
    img.alt = brand.alt;
    img.width = size;
    img.height = size;
    img.className = 'jpb-partner-img';
    img.loading = 'lazy';
    img.decoding = 'async';

    const fallback = document.createElement('span');
    fallback.className = 'jpb-partner-fallback';
    fallback.textContent = brand.fallback;

    img.addEventListener('error', function () {
      img.style.display = 'none';
      frame.classList.add('is-fallback');
    });

    frame.appendChild(img);
    frame.appendChild(fallback);
    return frame;
  }

  function createPartnerChip(brandKey, tone, animClass) {
    const brand = BRAND_ASSETS[brandKey];
    const chip = document.createElement('div');
    chip.className = 'jpb-partner-chip' + (animClass ? ' jpb-el ' + animClass : '');

    chip.appendChild(createLogoFrame(brandKey, tone));

    const label = document.createElement('span');
    label.className = 'jpb-partner-name';
    label.textContent = brand.name;
    chip.appendChild(label);

    return chip;
  }

  function createSeparator(animClass) {
    const sep = document.createElement('span');
    sep.className = 'jpb-separator' + (animClass ? ' jpb-el ' + animClass : '');
    sep.setAttribute('aria-hidden', 'true');
    sep.textContent = '×';
    return sep;
  }

  function buildHero(container) {
    container.className = 'jpb-root jpb-hero';
    container.setAttribute('data-jpb-anim', 'true');
    container.setAttribute('aria-label', 'TourGadi — A Joint Product of CabNow and ZetHub');

    const glow = document.createElement('span');
    glow.className = 'jpb-ambient-glow';
    glow.setAttribute('aria-hidden', 'true');
    container.appendChild(glow);

    const lockup = document.createElement('div');
    lockup.className = 'jpb-product-lockup jpb-el jpb-el--logo';

    const tgImg = document.createElement('img');
    tgImg.src = BRAND_ASSETS.tourgadi.src;
    tgImg.alt = BRAND_ASSETS.tourgadi.alt;
    tgImg.className = 'jpb-tourgadi-logo';
    tgImg.width = 38;
    tgImg.height = 38;
    tgImg.decoding = 'async';
    tgImg.addEventListener('error', function () {
      tgImg.style.display = 'none';
    });

    const tgTitle = document.createElement('span');
    tgTitle.className = 'jpb-product-name';
    tgTitle.textContent = BRAND_ASSETS.tourgadi.name;

    lockup.appendChild(tgImg);
    lockup.appendChild(tgTitle);
    container.appendChild(lockup);

    const tagline = document.createElement('div');
    tagline.className = 'jpb-tagline jpb-el jpb-el--tagline';
    tagline.textContent = 'Travel made seamless.';
    container.appendChild(tagline);

    const divider = document.createElement('div');
    divider.className = 'jpb-divider jpb-el jpb-el--divider';
    divider.setAttribute('aria-hidden', 'true');
    container.appendChild(divider);

    const jointLabel = document.createElement('div');
    jointLabel.className = 'jpb-joint-label jpb-el jpb-el--label';
    jointLabel.textContent = 'A Joint Product Of';
    container.appendChild(jointLabel);

    const row = document.createElement('div');
    row.className = 'jpb-partners-row';
    row.appendChild(createPartnerChip('cabnow', 'light', 'jpb-el--left'));
    row.appendChild(createSeparator('jpb-el--sep'));
    row.appendChild(createPartnerChip('zethub', 'dark', 'jpb-el--right'));
    container.appendChild(row);

    const closing = document.createElement('div');
    closing.className = 'jpb-closing jpb-el jpb-el--closing';
    closing.textContent = 'Two brands. One travel experience.';
    container.appendChild(closing);
  }

  function buildCompact(container) {
    container.className = 'jpb-root jpb-compact';
    container.title = 'TourGadi — A Joint Product of CabNow & ZetHub';
    container.setAttribute('aria-label', 'A Joint Product of CabNow and ZetHub');

    const pair = document.createElement('span');
    pair.className = 'jpb-compact-pair';
    pair.appendChild(createLogoFrame('cabnow', 'light', 'jpb-compact-frame'));

    const cabName = document.createElement('span');
    cabName.textContent = 'CabNow';
    pair.appendChild(cabName);

    const x = document.createElement('span');
    x.className = 'jpb-compact-x';
    x.setAttribute('aria-hidden', 'true');
    x.textContent = '×';
    pair.appendChild(x);

    pair.appendChild(createLogoFrame('zethub', 'dark', 'jpb-compact-frame'));

    const zetName = document.createElement('span');
    zetName.textContent = 'ZetHub';
    pair.appendChild(zetName);

    container.appendChild(pair);
  }

  function buildInline(container) {
    const tone = container.getAttribute('data-jpb-tone') === 'panel' ? ' jpb-inline--panel' : '';
    container.className = 'jpb-root jpb-inline' + tone;
    container.setAttribute('data-jpb-anim', 'true');
    container.setAttribute('aria-label', 'TourGadi — A Joint Product of CabNow and ZetHub');

    const header = document.createElement('div');
    header.className = 'jpb-inline-header';

    const title = document.createElement('span');
    title.className = 'jpb-inline-title jpb-el jpb-el--logo d-inline-flex align-items-center gap-2';

    const tgImg = document.createElement('img');
    tgImg.src = BRAND_ASSETS.tourgadi.src;
    tgImg.alt = BRAND_ASSETS.tourgadi.alt;
    tgImg.width = 24;
    tgImg.height = 24;
    tgImg.className = 'rounded-2 object-fit-cover';
    tgImg.addEventListener('error', function () {
      tgImg.style.display = 'none';
    });

    const tgText = document.createElement('span');
    tgText.textContent = 'TourGadi — Travel made seamless.';
    title.appendChild(tgImg);
    title.appendChild(tgText);

    const sub = document.createElement('span');
    sub.className = 'jpb-inline-sub jpb-el jpb-el--label';
    sub.textContent = 'A Joint Product of CabNow & ZetHub';

    header.appendChild(title);
    header.appendChild(sub);
    container.appendChild(header);

    const row = document.createElement('div');
    row.className = 'jpb-partners-row justify-content-start';
    row.appendChild(createPartnerChip('cabnow', 'light', 'jpb-el--left'));
    row.appendChild(createSeparator('jpb-el--sep'));
    row.appendChild(createPartnerChip('zethub', 'dark', 'jpb-el--right'));
    container.appendChild(row);
  }

  function buildFooter(container) {
    container.className = 'jpb-root jpb-footer';
    container.setAttribute('data-jpb-anim', 'true');
    container.setAttribute('aria-label', 'TourGadi — A Joint Product of CabNow and ZetHub');

    const label = document.createElement('div');
    label.className = 'jpb-footer-label jpb-el jpb-el--label';
    label.textContent = 'A Joint Product of';
    container.appendChild(label);

    const row = document.createElement('div');
    row.className = 'jpb-partners-row justify-content-start';
    row.appendChild(createPartnerChip('cabnow', 'light', 'jpb-el--left'));
    row.appendChild(createSeparator('jpb-el--sep'));
    row.appendChild(createPartnerChip('zethub', 'dark', 'jpb-el--right'));
    container.appendChild(row);
  }

  function observeAnimations(targets) {
    const prefersReducedMotion = global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !('IntersectionObserver' in global)) {
      targets.forEach(function (el) {
        el.classList.add('is-animated');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-animated');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: '0px 0px -20px 0px' }
    );

    targets.forEach(function (el) {
      observer.observe(el);
    });
  }

  function mountAll() {
    const hosts = document.querySelectorAll('[data-joint-branding]');
    const animatedHosts = [];

    hosts.forEach(function (host) {
      if (host.dataset.jpbMounted === 'true') return;
      const variant = host.getAttribute('data-joint-branding') || 'inline';
      host.innerHTML = '';

      if (variant === 'hero') {
        buildHero(host);
      } else if (variant === 'compact') {
        buildCompact(host);
      } else if (variant === 'footer') {
        buildFooter(host);
      } else {
        buildInline(host);
      }

      host.dataset.jpbMounted = 'true';
      if (host.getAttribute('data-jpb-anim') === 'true') {
        animatedHosts.push(host);
      }
    });

    if (animatedHosts.length > 0) {
      observeAnimations(animatedHosts);
    }
  }

  global.JointProductBranding = {
    mountAll: mountAll,
    BRAND_ASSETS: BRAND_ASSETS
  };
})(window);
