/**
 * ═══════════════════════════════════════════════════════════
 *  INTRO.JS — Cinematic Intro Sequence
 * ═══════════════════════════════════════════════════════════
 */

const Intro = (() => {

  function play() {
    const container = document.getElementById('intro-text-container');
    const namesEl = document.getElementById('intro-names');
    const section = document.getElementById('cinematic-intro');

    if (!container || !namesEl || !section) return;

    if (!window.gsap) {
      Transitions.transition('cinematic-intro', 'home', {
        onComplete: () => {
          if (typeof Home !== 'undefined' && Home.init) Home.init();
        },
      });
      return;
    }

    const lines = CONFIG.intro.lines;
    const tl = gsap.timeline();

    // Create intro particle field (CSS particles)
    createIntroParticles();

    // Sequence through each line
    let currentDelay = 0.5;

    lines.forEach((line, idx) => {
      const lineEl = document.createElement('p');
      lineEl.className = 'intro-line';
      lineEl.style.opacity = '0';
      lineEl.style.borderRight = 'none';
      container.appendChild(lineEl);

      tl.add(() => {
        // Hide previous lines
        container.querySelectorAll('.intro-line').forEach((el, i) => {
          if (i < idx) {
            gsap.to(el, { opacity: 0, duration: 0.5 });
          }
        });
      }, currentDelay);

      tl.add(async () => {
        lineEl.style.opacity = '1';
        lineEl.style.borderRight = '2px solid var(--accent-primary)';
        gsap.fromTo(lineEl, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5 });
        await Utils.typewriter(lineEl, line, 60);
        lineEl.style.borderRight = 'none';
      }, currentDelay);

      currentDelay += line.length * 0.06 + 2; // typing time + pause
    });

    // After lines — show names
    tl.add(() => {
      // Fade out all text lines
      gsap.to(container, { opacity: 0, duration: 0.8 });
    }, currentDelay);

    tl.add(() => {
      const name1 = CONFIG.names.person1;
      const name2 = CONFIG.names.person2;
      namesEl.innerHTML = `
        <span class="text-gradient">${name1}</span>
        <span class="ampersand">&</span>
        <span class="text-gradient">${name2}</span>
      `;

      gsap.fromTo(namesEl, {
        opacity: 0,
        scale: 0.5,
        y: 30,
      }, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
      });

      // Slow zoom on background
      gsap.to(section, {
        scale: 1.05,
        duration: 4,
        ease: 'none',
      });
    }, currentDelay + 1);

    // Transition to home
    tl.add(() => {
      Transitions.transition('cinematic-intro', 'home', {
        onComplete: () => {
          if (typeof Home !== 'undefined' && Home.init) Home.init();
          section.style.transform = '';
        },
      });
    }, currentDelay + 4);

    // Failsafe timer to guarantee navigation to home section
    setTimeout(() => {
      const introSec = document.getElementById('cinematic-intro');
      const homeSec = document.getElementById('home');
      if (homeSec && homeSec.classList.contains('hidden')) {
        if (introSec) introSec.classList.add('hidden');
        homeSec.classList.remove('hidden');
        if (typeof Home !== 'undefined' && Home.init) Home.init();
      }
    }, Math.max(4000, (currentDelay + 5) * 1000));
  }

  function createIntroParticles() {
    const field = document.getElementById('intro-particles');
    if (!field) return;

    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.style.cssText = `
        position: absolute;
        width: ${Math.random() * 3 + 1}px;
        height: ${Math.random() * 3 + 1}px;
        background: rgba(225, 29, 72, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation: particle-float ${Math.random() * 5 + 4}s ease-in-out infinite;
        animation-delay: ${Math.random() * 3}s;
      `;
      field.appendChild(particle);
    }
  }

  return { play };
})();
