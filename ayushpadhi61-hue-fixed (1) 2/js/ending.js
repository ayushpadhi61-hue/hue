/**
 * ═══════════════════════════════════════════════════════════
 *  ENDING.JS — Secret Ending with Gift Box
 * ═══════════════════════════════════════════════════════════
 */

const Ending = (() => {
  let opened = false;

  function init() {
    const giftBox = document.getElementById('gift-box');
    const giftWrap = document.getElementById('ending-gift-wrap');
    const letterEl = document.getElementById('ending-letter');
    const closingEl = document.getElementById('ending-closing');
    const fireworksCanvas = document.getElementById('fireworks-canvas');

    if (!giftBox) return;

    // Set closing message
    if (closingEl) {
      closingEl.innerHTML = `<span class="text-gradient">${CONFIG.ending.closingMessage}</span>`;
    }

    giftBox.addEventListener('click', () => {
      if (opened) return;
      opened = true;

      // Open box animation
      giftBox.classList.add('opened');

      // Confetti + Fireworks
      setTimeout(() => {
        Utils.confetti(150);
        if (fireworksCanvas) {
          Utils.fireworks(fireworksCanvas, 4000);
        }
      }, 400);

      // After fireworks, show letter
      setTimeout(() => {
        if (giftWrap) {
          gsap.to(giftWrap, {
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            onComplete: () => {
              giftWrap.classList.add('hidden');
              showLetter();
            },
          });
        }
      }, 3000);
    });
  }

  function showLetter() {
    const letterEl = document.getElementById('ending-letter');
    const closingEl = document.getElementById('ending-closing');

    if (!letterEl) return;

    letterEl.classList.remove('hidden');
    letterEl.innerHTML = '';

    gsap.to(letterEl, { opacity: 1, y: 0, duration: 0.8 });

    // Create and animate each line
    const lines = CONFIG.ending.letter;
    let delay = 0;

    lines.forEach((line, idx) => {
      const lineEl = document.createElement('p');
      lineEl.className = 'ending-letter-line';
      lineEl.textContent = line || '\u00A0'; // non-breaking space for empty lines
      letterEl.appendChild(lineEl);

      const lineDelay = line === '' ? 0.3 : line.length * 0.03 + 0.5;

      gsap.to(lineEl, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay: delay + 0.5,
        ease: 'power3.out',
      });

      delay += lineDelay;
    });

    // Show closing message
    if (closingEl) {
      gsap.to(closingEl, {
        opacity: 1,
        y: 0,
        duration: 1,
        delay: delay + 1,
        ease: 'power3.out',
        onStart: () => {
          closingEl.classList.remove('hidden');
        },
        onComplete: () => {
          // Final confetti
          Utils.confetti(60);
        },
      });
    }
  }

  return { init };
})();
