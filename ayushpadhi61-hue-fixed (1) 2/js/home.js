/**
 * ═══════════════════════════════════════════════════════════
 *  HOME.JS — Hero Section
 * ═══════════════════════════════════════════════════════════
 */

const Home = (() => {
  let initialized = false;

  function init() {
    if (initialized) return;
    initialized = true;

    const heading = document.getElementById('hero-heading');
    const subtext = document.getElementById('hero-subtext');
    const cta = document.getElementById('hero-cta');
    const badge = document.getElementById('hero-badge');
    const scrollInd = document.getElementById('scroll-indicator');

    // Populate from config
    if (heading) heading.innerHTML = `<span class="text-gradient">${CONFIG.hero.heading}</span>`;
    if (subtext) subtext.textContent = CONFIG.hero.subtext;
    if (cta) cta.textContent = CONFIG.hero.cta;
    if (badge) badge.innerHTML = `💕 ${CONFIG.names.coupleTag}`;

    // Animate elements in
    if (window.gsap) {
      const tl = gsap.timeline({ delay: 0.3 });

      if (badge && badge.parentElement) {
        tl.fromTo(badge.parentElement, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' });
      }

      if (heading) {
        tl.fromTo(heading, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=0.3');
      }

      if (subtext) {
        tl.fromTo(subtext, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.4');
      }

      if (cta) {
        tl.fromTo(cta, { opacity: 0, y: 20, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.3');
      }

      if (scrollInd) {
        tl.fromTo(scrollInd, { opacity: 0 }, { opacity: 1, duration: 0.6 }, '-=0.2');
      }
    } else {
      if (badge && badge.parentElement) badge.parentElement.style.opacity = '1';
      if (heading) heading.style.opacity = '1';
      if (subtext) subtext.style.opacity = '1';
      if (cta) cta.style.opacity = '1';
      if (scrollInd) scrollInd.style.opacity = '1';
    }

    if (cta) {
      if (typeof Utils !== 'undefined' && Utils.magnetize) Utils.magnetize(cta, 0.2);
      cta.addEventListener('click', (e) => {
        if (typeof Utils !== 'undefined' && Utils.addRipple) Utils.addRipple(e);
        startJourney();
      });
    }

    if (scrollInd) {
      scrollInd.addEventListener('click', startJourney);
    }

    // Create floating particles around hero
    createHeroParticles();
  }

  function startJourney() {
    // Enable scrolling and reveal all sections
    document.body.classList.remove('no-scroll');

    // Show random memory button
    const fab = document.getElementById('random-memory-btn');
    if (fab) fab.classList.remove('hidden');

    // Reveal all content sections
    Transitions.revealAllSections();

    // Initialize AOS
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 800,
        easing: 'ease-out-cubic',
        once: true,
        offset: 100,
      });
    }

    // Initialize Lenis smooth scroll
    initLenis();

    // Initialize all content sections
    Timeline.init();
    Gallery.init();
    Memories.init();
    Letters.init();
    VoiceNotes.init();
    Video.init();
    Quiz.init();
    Countdown.init();
    Reasons.init();
    Compliments.init();
    Scrapbook.init();
    Constellation.init();
    Ending.init();

    // Lazy load images
    Utils.lazyLoad();

    // Refresh cursor hover targets
    Cursor.refreshHoverTargets();

    // Scroll to timeline smoothly
    setTimeout(() => {
      const timeline = document.getElementById('timeline');
      if (timeline) {
        timeline.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);

    // Hide scroll indicator
    const scrollInd = document.getElementById('scroll-indicator');
    if (scrollInd) {
      gsap.to(scrollInd, { opacity: 0, duration: 0.5 });
    }
  }

  function createHeroParticles() {
    const hero = document.getElementById('home');
    if (!hero) return;

    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 4 + 1}px;
        height: ${Math.random() * 4 + 1}px;
        background: rgba(225, 29, 72, ${Math.random() * 0.3 + 0.1});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: particle-float ${Math.random() * 6 + 4}s ease-in-out infinite;
        animation-delay: ${Math.random() * 4}s;
        pointer-events: none;
        z-index: 1;
      `;
      hero.appendChild(particle);
    }
  }

  function initLenis() {
    try {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        smooth: true,
      });

      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // Connect with GSAP ScrollTrigger
      if (typeof ScrollTrigger !== 'undefined') {
        lenis.on('scroll', ScrollTrigger.update);
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      }
    } catch (e) {
      // Lenis not available, fallback to native scroll
      console.log('Lenis not available, using native scroll');
    }
  }

  return { init };
})();
