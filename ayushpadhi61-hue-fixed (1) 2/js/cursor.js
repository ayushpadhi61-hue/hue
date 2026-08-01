/**
 * ═══════════════════════════════════════════════════════════
 *  CURSOR.JS — Custom Cursor Effects
 * ═══════════════════════════════════════════════════════════
 */

const Cursor = (() => {
  let dot, ring;
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let active = false;

  function init() {
    if (Utils.isTouchDevice()) return;

    dot = document.getElementById('cursor-dot');
    ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    active = true;
    document.body.style.cursor = 'none';

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mousedown', () => ring.classList.add('click'));
    document.addEventListener('mouseup', () => ring.classList.remove('click'));

    // Hover targets
    const hoverables = document.querySelectorAll('a, button, .btn, .polaroid, .memory-card, .letter-trigger, .reason-card, .constellation-star, .gift-box, [role="button"]');
    hoverables.forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
    });

    animate();
  }

  function refreshHoverTargets() {
    if (!active) return;
    const hoverables = document.querySelectorAll('a, button, .btn, .polaroid, .memory-card, .letter-trigger, .reason-card, .constellation-star, .gift-box, [role="button"]');
    hoverables.forEach((el) => {
      el.removeEventListener('mouseenter', addHover);
      el.removeEventListener('mouseleave', removeHover);
      el.addEventListener('mouseenter', addHover);
      el.addEventListener('mouseleave', removeHover);
    });
  }

  function addHover() { if (ring) ring.classList.add('hover'); }
  function removeHover() { if (ring) ring.classList.remove('hover'); }

  function onMove(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (dot) {
      dot.style.left = mouseX - 4 + 'px';
      dot.style.top = mouseY - 4 + 'px';
    }
  }

  function animate() {
    if (!active) return;
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    if (ring) {
      ring.style.left = ringX + 'px';
      ring.style.top = ringY + 'px';
    }
    requestAnimationFrame(animate);
  }

  return { init, refreshHoverTargets };
})();
