/**
 * ═══════════════════════════════════════════════════════════
 *  LETTERS.JS — Hidden Love Letters
 * ═══════════════════════════════════════════════════════════
 */

const Letters = (() => {

  function init() {
    const grid = document.getElementById('letters-grid');
    const modal = document.getElementById('letter-modal');
    const closeBtn = document.getElementById('letter-modal-close');
    const titleEl = document.getElementById('letter-title');
    const bodyEl = document.getElementById('letter-body');

    if (!grid) return;

    // Build letter triggers
    CONFIG.letters.forEach((letter, idx) => {
      const trigger = document.createElement('div');
      trigger.className = 'letter-trigger';
      trigger.setAttribute('data-aos', 'zoom-in');
      trigger.setAttribute('data-aos-delay', String(idx * 150));
      trigger.textContent = letter.icon;
      trigger.setAttribute('role', 'button');
      trigger.setAttribute('aria-label', `Open letter: ${letter.title}`);

      trigger.addEventListener('click', () => openLetter(letter));
      grid.appendChild(trigger);
    });

    // Close
    if (closeBtn) closeBtn.addEventListener('click', closeLetter);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeLetter();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeLetter();
      }
    });

    function openLetter(letter) {
      if (!modal || !titleEl || !bodyEl) return;

      titleEl.textContent = letter.title;
      bodyEl.textContent = '';
      modal.classList.add('active');
      document.body.classList.add('no-scroll');

      // Paper unfold animation
      const paper = modal.querySelector('.paper');
      if (paper) {
        gsap.fromTo(paper, {
          scaleY: 0,
          opacity: 0,
          transformOrigin: 'top center',
        }, {
          scaleY: 1,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          onComplete: () => {
            // Typewriter the content
            Utils.typewriter(bodyEl, letter.content, 30);
          },
        });
      }
    }

    function closeLetter() {
      const paper = modal.querySelector('.paper');
      if (paper) {
        gsap.to(paper, {
          scaleY: 0,
          opacity: 0,
          duration: 0.4,
          ease: 'power3.in',
          onComplete: () => {
            modal.classList.remove('active');
            document.body.classList.remove('no-scroll');
          },
        });
      } else {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      }
    }
  }

  return { init };
})();
