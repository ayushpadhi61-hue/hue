/**
 * ═══════════════════════════════════════════════════════════
 *  REASONS.JS — 100 Reasons Cards
 * ═══════════════════════════════════════════════════════════
 */

const Reasons = (() => {

  function init() {
    const grid = document.getElementById('reasons-grid');
    const modal = document.getElementById('reason-modal');
    const closeBtn = document.getElementById('reason-modal-close');
    const numberEl = document.getElementById('reason-number');
    const textEl = document.getElementById('reason-text');

    if (!grid) return;

    // Build reason cards (show all 100)
    const count = Math.min(CONFIG.reasons.length, 100);
    for (let i = 0; i < count; i++) {
      const card = document.createElement('div');
      card.className = 'reason-card';
      card.textContent = i + 1;
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Reason ${i + 1}`);

      card.addEventListener('click', () => openReason(i));

      grid.appendChild(card);
    }

    // Close modal
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeModal();
      }
    });

    function openReason(index) {
      if (!modal) return;

      numberEl.textContent = `#${index + 1}`;
      textEl.textContent = CONFIG.reasons[index];

      modal.classList.add('active');
      document.body.classList.add('no-scroll');

      // Animate content
      Transitions.pop(numberEl);
      gsap.fromTo(textEl, { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, duration: 0.5, delay: 0.2, ease: 'power3.out',
      });
    }

    function closeModal() {
      if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      }
    }
  }

  return { init };
})();
