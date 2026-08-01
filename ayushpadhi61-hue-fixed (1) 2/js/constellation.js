/**
 * ═══════════════════════════════════════════════════════════
 *  CONSTELLATION.JS — Interactive Star Constellation Map
 * ═══════════════════════════════════════════════════════════
 */

const Constellation = (() => {

  function init() {
    const canvas = document.getElementById('constellation-canvas');
    const modal = document.getElementById('constellation-modal');
    const closeBtn = document.getElementById('constellation-modal-close');
    const labelEl = document.getElementById('constellation-label');
    const memoryEl = document.getElementById('constellation-memory');
    const dateEl = document.getElementById('constellation-date');

    if (!canvas) return;

    const memories = CONFIG.constellation;

    // Create connecting lines between stars
    for (let i = 0; i < memories.length - 1; i++) {
      const from = memories[i];
      const to = memories[i + 1];

      const line = document.createElement('div');
      line.className = 'constellation-line';

      const x1 = from.x / 100 * canvas.offsetWidth;
      const y1 = from.y / 100 * canvas.offsetHeight;
      const x2 = to.x / 100 * canvas.offsetWidth;
      const y2 = to.y / 100 * canvas.offsetHeight;

      const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
      const angle = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;

      line.style.width = length + 'px';
      line.style.left = x1 + 'px';
      line.style.top = y1 + 'px';
      line.style.transform = `rotate(${angle}deg)`;

      canvas.appendChild(line);
    }

    // Create stars
    memories.forEach((mem) => {
      const star = document.createElement('div');
      star.className = 'constellation-star';
      star.style.left = mem.x + '%';
      star.style.top = mem.y + '%';
      star.setAttribute('data-label', mem.label);

      // Twinkle animation
      star.style.animation = `pulse ${2 + Math.random() * 2}s ease-in-out infinite`;
      star.style.animationDelay = `${Math.random() * 2}s`;

      star.addEventListener('click', () => {
        if (!modal) return;

        labelEl.textContent = mem.label;
        memoryEl.textContent = mem.memory;
        dateEl.textContent = mem.date;

        modal.classList.add('active');
        document.body.classList.add('no-scroll');
      });

      canvas.appendChild(star);
    });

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

    function closeModal() {
      if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      }
    }

    // Add background twinkle stars
    for (let i = 0; i < 50; i++) {
      const bgStar = document.createElement('div');
      bgStar.style.cssText = `
        position: absolute;
        width: ${Math.random() * 2 + 1}px;
        height: ${Math.random() * 2 + 1}px;
        background: white;
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        opacity: ${Math.random() * 0.5 + 0.1};
        animation: pulse ${2 + Math.random() * 3}s ease-in-out infinite;
        animation-delay: ${Math.random() * 3}s;
        pointer-events: none;
      `;
      canvas.appendChild(bgStar);
    }
  }

  return { init };
})();
