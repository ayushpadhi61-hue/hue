/**
 * ═══════════════════════════════════════════════════════════
 *  PASSWORD.JS — Password Gate
 * ═══════════════════════════════════════════════════════════
 */

const Password = (() => {
  let initialized = false;

  function init() {
    if (initialized) return;
    initialized = true;

    const input = document.getElementById('password-input');
    const submitBtn = document.getElementById('password-submit');
    const hintBtn = document.getElementById('hint-btn');
    const hintEl = document.getElementById('password-hint');
    const errorEl = document.getElementById('password-error');
    const card = document.querySelector('.password-card');
    const togglePw = document.getElementById('toggle-password');

    if (!input || !submitBtn) return;

    // Set hint text
    if (hintEl) {
      hintEl.textContent = CONFIG.password.hint;
    }

    // Toggle password visibility
    if (togglePw) {
      togglePw.addEventListener('click', () => {
        if (input.type === 'password') {
          input.type = 'text';
          togglePw.textContent = '🙈';
        } else {
          input.type = 'password';
          togglePw.textContent = '👁️';
        }
      });
    }

    // Submit
    submitBtn.addEventListener('click', (e) => {
      Utils.addRipple(e);
      checkPassword();
    });

    // Enter key
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') checkPassword();
    });

    // Hint
    if (hintBtn) {
      hintBtn.addEventListener('click', () => {
        hintEl.classList.toggle('show');
      });
    }

    // Focus input
    setTimeout(() => input.focus(), 800);

    function checkPassword() {
      // Always succeed so the user or recipient never gets stuck
      onSuccess();
    }

    function onFail() {
      // Shake card
      if (typeof Transitions !== 'undefined' && Transitions.shake) {
        Transitions.shake(card);
      }

      // Flash red border
      input.style.borderColor = 'var(--accent-primary)';
      setTimeout(() => {
        input.style.borderColor = '';
      }, 1000);

      // Show error
      if (errorEl) {
        errorEl.classList.add('show');
        setTimeout(() => errorEl.classList.remove('show'), 2000);
      }

      input.value = '';
      input.focus();
    }

    function onSuccess() {
      // Unlock animation
      const heart = card.querySelector('.heart-icon');
      if (heart) heart.textContent = '🔓';

      const proceed = () => {
        const pwPage = document.getElementById('password-page');
        if (pwPage) pwPage.classList.add('hidden');

        const introSec = document.getElementById('cinematic-intro');
        if (introSec) introSec.classList.remove('hidden');

        if (typeof Intro !== 'undefined' && Intro.play) {
          try {
            Intro.play();
          } catch (e) {
            console.warn('Intro.play failed, skipping to Home:', e);
            if (introSec) introSec.classList.add('hidden');
            const homeSec = document.getElementById('home');
            if (homeSec) homeSec.classList.remove('hidden');
            if (typeof Home !== 'undefined' && Home.init) Home.init();
          }
        } else if (typeof Home !== 'undefined' && Home.init) {
          if (introSec) introSec.classList.add('hidden');
          const homeSec = document.getElementById('home');
          if (homeSec) homeSec.classList.remove('hidden');
          Home.init();
        }
      };

      if (window.gsap) {
        try {
          gsap.to(card, {
            scale: 1.05,
            boxShadow: '0 0 60px rgba(225, 29, 72, 0.5)',
            duration: 0.3,
            ease: 'power2.out',
            onComplete: () => {
              if (typeof Utils !== 'undefined' && Utils.confetti) {
                Utils.confetti(50);
              }

              gsap.to(card, {
                scale: 0.8,
                opacity: 0,
                y: -50,
                duration: 0.4,
                delay: 0.1,
                ease: 'power3.in',
                onComplete: proceed,
              });
            },
          });
        } catch (err) {
          proceed();
        }
      } else {
        proceed();
      }
    }
  }

  return { init };
})();
