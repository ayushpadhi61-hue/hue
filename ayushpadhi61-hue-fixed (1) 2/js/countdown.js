/**
 * ═══════════════════════════════════════════════════════════
 *  COUNTDOWN.JS — Live Countdown Timer
 * ═══════════════════════════════════════════════════════════
 */

const Countdown = (() => {
  let interval;

  function init() {
    const labelEl = document.getElementById('countdown-label');
    if (labelEl) labelEl.textContent = CONFIG.countdown.label;

    update();
    interval = setInterval(update, 1000);
  }

  function update() {
    const targetDate = new Date(CONFIG.countdown.targetDate);
    const now = new Date();
    const diff = now - targetDate; // counting UP from the date

    if (diff < 0) {
      // If future date, count down
      updateDisplay(Math.abs(diff));
    } else {
      // Count up from past date
      updateDisplay(diff);
    }
  }

  function updateDisplay(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    animateValue('countdown-days', String(days).padStart(3, '0'));
    animateValue('countdown-hours', String(hours).padStart(2, '0'));
    animateValue('countdown-minutes', String(minutes).padStart(2, '0'));
    animateValue('countdown-seconds', String(seconds).padStart(2, '0'));
  }

  function animateValue(id, newValue) {
    const el = document.getElementById(id);
    if (!el) return;

    if (el.textContent !== newValue) {
      // Quick flip animation
      gsap.to(el, {
        y: -5,
        opacity: 0.5,
        duration: 0.15,
        onComplete: () => {
          el.textContent = newValue;
          gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 0.15,
            ease: 'power2.out',
          });
        },
      });
    }
  }

  function destroy() {
    clearInterval(interval);
  }

  return { init, destroy };
})();
