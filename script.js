(() => {
  const navigationDuration = 220;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let navigationStarted = false;

  document.addEventListener('click', (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      reduceMotion.matches
    ) {
      return;
    }

    const clickedElement = event.target;
    if (!(clickedElement instanceof Element)) return;

    const link = clickedElement.closest('a[href]');
    if (
      !link ||
      link.hasAttribute('download') ||
      (link.target && link.target !== '_self')
    ) {
      return;
    }

    const destination = new URL(link.href, window.location.href);
    const currentPage = new URL(window.location.href);
    if (
      destination.origin !== currentPage.origin ||
      (destination.pathname === currentPage.pathname && destination.search === currentPage.search) ||
      navigationStarted
    ) {
      return;
    }

    event.preventDefault();
    navigationStarted = true;
    document.body.classList.add('page-leaving');
    window.setTimeout(() => {
      window.location.assign(destination.href);
    }, navigationDuration);
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      document.body.classList.remove('page-leaving');
      navigationStarted = false;
    }
  });

  const menuToggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav');

  if (menuToggle && navigation) {
    const closeMenu = () => {
      navigation.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    };

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navigation.addEventListener('click', (event) => {
      if (event.target instanceof HTMLAnchorElement) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox && lightbox.querySelector('img');
  const lightboxCaption = lightbox && lightbox.querySelector('p');
  const lightboxClose = lightbox && lightbox.querySelector('.lightbox-close');
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  let lastOpenedCard = null;

  function closeLightbox() {
    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImage.removeAttribute('src');
    lightboxImage.style.filter = '';
    if (lightboxCaption) lightboxCaption.textContent = '';
    if (lastOpenedCard) lastOpenedCard.focus();
  }

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImage) return;

      const sourceImage = card.querySelector('img');
      const imageSource = card.dataset.image || (sourceImage && sourceImage.getAttribute('src'));
      if (!imageSource) return;

      lastOpenedCard = card;
      lightboxImage.src = imageSource;
      lightboxImage.alt = sourceImage ? sourceImage.alt : '';
      lightboxImage.style.filter = sourceImage ? getComputedStyle(sourceImage).filter : '';
      if (lightboxCaption) {
        lightboxCaption.textContent = card.dataset.caption || card.textContent.trim();
      }

      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      if (lightboxClose) lightboxClose.focus();
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  const galleryTarget = document.querySelector('.gallery-target');
  if (galleryTarget) {
    galleryTarget.addEventListener('click', (event) => {
      const bounds = galleryTarget.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;

      const x = event.detail === 0 ? bounds.width / 2 : event.clientX - bounds.left;
      const y = event.detail === 0 ? bounds.height / 2 : event.clientY - bounds.top;
      const hole = document.createElement('span');
      hole.className = 'gallery-bullet-hole';
      hole.setAttribute('aria-hidden', 'true');
      hole.style.left = `${(x / bounds.width) * 100}%`;
      hole.style.top = `${(y / bounds.height) * 100}%`;
      galleryTarget.appendChild(hole);
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
})();
