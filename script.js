document.addEventListener('DOMContentLoaded', () => {

  /* ===== HEADER SCROLL STATE ===== */
  const header = document.getElementById('siteHeader');
  const toTop = document.getElementById('toTop');

  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);
    toTop.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ===== MOBILE NAV TOGGLE ===== */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  const navOverlay = document.getElementById('navOverlay');

  const closeNav = () => {
    navToggle.classList.remove('open');
    mainNav.classList.remove('open');
    navOverlay.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  };

  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.classList.toggle('open');
    navOverlay.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navOverlay.addEventListener('click', closeNav);

  mainNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeNav);
  });

  /* ===== SCROLL REVEAL ===== */
  const revealEls = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
    revealObserver.observe(el);
  });

  /* ===== ACTIVE NAV LINK ON SCROLL ===== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => navObserver.observe(section));

  /* ===== FOOTER YEAR ===== */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ===== MODAL REDES SOCIALES ===== */
  const joinBtn = document.getElementById('joinBtn');
  const socialModalOverlay = document.getElementById('socialModalOverlay');
  const socialModalClose = document.getElementById('socialModalClose');

  const openSocialModal = () => {
    socialModalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeSocialModal = () => {
    socialModalOverlay.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (joinBtn) joinBtn.addEventListener('click', openSocialModal);
  if (socialModalClose) socialModalClose.addEventListener('click', closeSocialModal);

  socialModalOverlay.addEventListener('click', (e) => {
    if (e.target === socialModalOverlay) closeSocialModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && socialModalOverlay.classList.contains('open')) {
      closeSocialModal();
    }
  });

});