/**
 * ═══════════════════════════════════════════════════════════
 *  TIMELINE.JS — Interactive Timeline
 * ═══════════════════════════════════════════════════════════
 */

const Timeline = (() => {

  function init() {
    const container = document.getElementById('timeline-container');
    const fillLine = document.getElementById('timeline-fill');
    if (!container) return;

    // Build timeline items from config
    CONFIG.timeline.forEach((item, idx) => {
      const el = document.createElement('div');
      el.className = 'timeline-item';
      el.setAttribute('data-aos', idx % 2 === 0 ? 'fade-right' : 'fade-left');
      el.setAttribute('data-aos-delay', String(idx * 100));

      const imgSrc = item.photo || Utils.placeholderImage(400, 200, '📸');

      el.innerHTML = `
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <img data-src="${imgSrc}" alt="${item.title}" class="lazy-img" src="${Utils.placeholderImage(400, 200, '📸')}">
          <div class="timeline-card-content">
            <span class="timeline-date">${item.date}</span>
            <h4 class="timeline-title">${item.title}</h4>
            <p class="timeline-desc">${item.description}</p>
          </div>
        </div>
      `;

      container.appendChild(el);
    });

    // Scroll-driven timeline line fill
    if (fillLine && typeof ScrollTrigger !== 'undefined') {
      ScrollTrigger.create({
        trigger: container,
        start: 'top 80%',
        end: 'bottom 20%',
        onUpdate: (self) => {
          fillLine.style.height = (self.progress * 100) + '%';

          // Activate dots based on progress
          const dots = container.querySelectorAll('.timeline-dot');
          dots.forEach((dot, i) => {
            const dotProgress = (i + 1) / dots.length;
            if (self.progress >= dotProgress - 0.1) {
              dot.classList.add('active');
            }
          });
        },
      });
    }
  }

  return { init };
})();
