/**
 * ═══════════════════════════════════════════════════════════
 *  COMPLIMENTS.JS — Compliment Generator
 * ═══════════════════════════════════════════════════════════
 */

const Compliments = (() => {
  let getCompliment;

  function init() {
    const btn = document.getElementById('compliment-btn');
    const textEl = document.getElementById('compliment-text');

    if (!btn || !textEl) return;

    getCompliment = Utils.randomNoRepeat(CONFIG.compliments);

    btn.addEventListener('click', (e) => {
      Utils.addRipple(e);
      showCompliment();
    });

    // Show first compliment automatically
    showCompliment();
  }

  function showCompliment() {
    const textEl = document.getElementById('compliment-text');
    if (!textEl) return;

    const compliment = getCompliment();

    // Animate out
    textEl.classList.remove('show');

    setTimeout(() => {
      textEl.textContent = compliment;
      textEl.classList.add('show');

      // Sparkle particles around text
      createSparkles(textEl);
    }, 400);
  }

  function createSparkles(element) {
    const rect = element.getBoundingClientRect();
    const parent = element.parentElement;

    for (let i = 0; i < 8; i++) {
      const sparkle = document.createElement('span');
      sparkle.textContent = '✨';
      sparkle.style.cssText = `
        position: absolute;
        font-size: ${Math.random() * 12 + 8}px;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        opacity: 0;
        z-index: 5;
      `;
      parent.style.position = 'relative';
      parent.appendChild(sparkle);

      gsap.fromTo(sparkle, {
        opacity: 0,
        scale: 0,
      }, {
        opacity: 1,
        scale: 1,
        duration: 0.3,
        delay: i * 0.05,
        ease: 'back.out(2)',
        onComplete: () => {
          gsap.to(sparkle, {
            opacity: 0,
            y: -20,
            scale: 0,
            duration: 0.5,
            delay: 0.3,
            onComplete: () => sparkle.remove(),
          });
        },
      });
    }
  }

  return { init };
})();
