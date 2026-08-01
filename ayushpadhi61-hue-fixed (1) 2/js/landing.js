/**
 * ═══════════════════════════════════════════════════════════
 *  LANDING.JS — Landing Page
 * ═══════════════════════════════════════════════════════════
 */

const Landing = (() => {

  function init() {
    const textEl = document.querySelector('#landing .landing-text');
    const btnEl = document.getElementById('begin-btn');

    if (!textEl || !btnEl) return;

    // Animate entrance
    if (window.gsap) {
      gsap.to(textEl, {
        opacity: 1,
        y: 0,
        duration: 1.5,
        delay: 0.5,
        ease: 'power3.out',
      });

      gsap.fromTo(btnEl, {
        opacity: 0,
        y: 20,
      }, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: 1.2,
        ease: 'power3.out',
      });
    } else {
      textEl.style.opacity = '1';
      btnEl.style.opacity = '1';
    }

    // Button click → go to password
    btnEl.addEventListener('click', (e) => {
      Utils.addRipple(e);

      // First interaction — start music
      Music.play();
      Music.show();

      Transitions.transition('landing', 'password-page', {
        onComplete: () => {
          Password.init();
        },
      });
    });

    // Magnetize button
    Utils.magnetize(btnEl, 0.2);
  }

  return { init };
})();
