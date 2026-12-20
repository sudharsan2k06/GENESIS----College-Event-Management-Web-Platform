/* ==========================================================
   GENESIS 2.0 — shared site interactions
   Plain JavaScript only. No framework or external package.
   ========================================================== */

(() => {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  // --------------------------------------------------------
  // 1. Original golden-cloud opening (homepage only)
  // --------------------------------------------------------
  const openingIntro = document.getElementById('intro');

  if (openingIntro) {
    const removeOpeningIntro = () => {
      if (openingIntro.isConnected) {
        openingIntro.remove();
      }
    };

    openingIntro.addEventListener('animationend', (event) => {
      if (
        event.target === openingIntro &&
        event.animationName === 'introFadeOut'
      ) {
        removeOpeningIntro();
      }
    });

    // Fallback in case the browser does not fire animationend.
    window.setTimeout(removeOpeningIntro, 4500);
  }

  // --------------------------------------------------------
  // 2. Mobile navigation menu
  // --------------------------------------------------------
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');

  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('is-open');

      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
      );
    });

    navigation.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navigation.classList.remove('is-open');
        menuButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --------------------------------------------------------
  // 3. Sponsor profiles: hover on desktop, tap on mobile
  // --------------------------------------------------------
  const sponsorCards = document.querySelectorAll('.sponsor-card');

  sponsorCards.forEach((card) => {
    const closeCard = () => {
      card.classList.remove('is-expanded');
      card.setAttribute('aria-expanded', 'false');
    };

    const toggleCard = () => {
      const isOpen = card.classList.toggle('is-expanded');
      card.setAttribute('aria-expanded', String(isOpen));
    };

    card.addEventListener('pointerenter', () => {
      if (!window.matchMedia('(hover: hover)').matches) return;

      const bounds = card.getBoundingClientRect();
      const popupX = Math.min(
        window.innerWidth - 160,
        Math.max(160, bounds.left + bounds.width / 2)
      );
      const popupY = Math.max(18, bounds.top - 145);

      card.style.setProperty('--popup-x', `${popupX}px`);
      card.style.setProperty('--popup-y', `${popupY}px`);
    });

    card.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleCard();
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        toggleCard();
      }

      if (event.key === 'Escape') {
        closeCard();
      }
    });
  });

  document.addEventListener('click', () => {
    document.querySelectorAll('.sponsor-card.is-expanded').forEach((card) => {
      card.classList.remove('is-expanded');
      card.setAttribute('aria-expanded', 'false');
    });
  });

  // --------------------------------------------------------
  // 4. Google Form links
  // --------------------------------------------------------
  document.querySelectorAll('[data-google-form-link]').forEach((link) => {
    if (link.getAttribute('aria-disabled') !== 'true') return;

    link.addEventListener('click', (event) => {
      event.preventDefault();
      window.alert(
        'The official Google registration form will be linked here once the organisers share it.'
      );
    });
  });

  // --------------------------------------------------------
  // 5. Scroll reveal animation
  // --------------------------------------------------------
  const revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // --------------------------------------------------------
  // 6. Countdown to 28 January 2027, 09:00 AM IST
  // Change this date only if the organisers confirm a new time.
  // --------------------------------------------------------
  const eventDate = new Date('2027-01-28T09:00:00+05:30').getTime();

  const updateCountdown = () => {
    const timeRemaining = eventDate - Date.now();

    document.querySelectorAll('[data-countdown]').forEach((countdown) => {
      if (timeRemaining <= 0) {
        countdown.innerHTML =
          '<p class="countdown-started">GENESIS 2.0 IS HERE</p>';
        return;
      }

      const values = {
        days: Math.floor(timeRemaining / 86400000),
        hours: Math.floor((timeRemaining % 86400000) / 3600000),
        minutes: Math.floor((timeRemaining % 3600000) / 60000),
        seconds: Math.floor((timeRemaining % 60000) / 1000)
      };

      Object.entries(values).forEach(([unit, value]) => {
        const display = countdown.querySelector(`[data-${unit}]`);
        if (!display) return;

        display.textContent =
          unit === 'days' ? String(value) : String(value).padStart(2, '0');
      });
    });
  };

  if (document.querySelector('[data-countdown]')) {
    updateCountdown();
    window.setInterval(updateCountdown, 1000);
  }

  // --------------------------------------------------------
  // 7. Sakura petals on every page and selected sections
  // --------------------------------------------------------
  const petalFields = document.querySelectorAll(
    '.petal-field, .events-petal-field, .garden-petal-layer, .section-petals'
  );

  if (petalFields.length && !prefersReducedMotion) {
    petalFields.forEach((field, fieldIndex) => {
      const petalCount = fieldIndex === 0 ? 22 : 8;

      for (let index = 0; index < petalCount; index += 1) {
        const petal = document.createElement('i');
        petal.className = 'petal';
        petal.style.left = `${Math.random() * 100}%`;
        petal.style.animationDuration = `${12 + Math.random() * 17}s`;
        petal.style.animationDelay = `${-Math.random() * 25}s`;
        petal.style.opacity = `${0.25 + Math.random() * 0.55}`;
        petal.style.transform = `scale(${0.55 + Math.random() * 0.8})`;
        field.appendChild(petal);
      }
    });
  }

  // --------------------------------------------------------
  // 8. Gentle homepage parallax for the landscape and dragon
  // --------------------------------------------------------
  if (!prefersReducedMotion) {
    window.addEventListener(
      'scroll',
      () => {
        const hero = document.querySelector('.hero');
        if (!hero || window.scrollY >= hero.offsetHeight) return;

        const offset = window.scrollY * 0.16;
        const landscape = hero.querySelector('.hero__landscape');
        const dragon = hero.querySelector('.hero__dragon');

        if (landscape) {
          landscape.style.backgroundPosition =
            `center calc(58% + ${offset}px)`;
        }

        if (dragon) {
          dragon.style.translate = `0 ${offset * 0.35}px`;
        }
      },
      { passive: true }
    );
  }
})();
