/**
 * ═══════════════════════════════════════════════════════════
 *  TRANSITIONS.JS — GSAP Page Transitions & Section Reveals
 * ═══════════════════════════════════════════════════════════
 */

const Transitions = (() => {

  /**
   * Show a section with cinematic entrance
   */
  function showSection(sectionId, options = {}) {
    const { delay = 0, onComplete = null } = options;
    const section = document.getElementById(sectionId);
    if (!section) {
      if (onComplete) onComplete();
      return;
    }

    section.classList.remove('hidden');

    if (window.gsap) {
      gsap.fromTo(section, {
        opacity: 0,
        scale: 0.95,
        filter: 'blur(10px)',
      }, {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        duration: 1,
        delay,
        ease: 'power3.out',
        onComplete: () => {
          section.style.filter = '';
          if (onComplete) onComplete();
        },
      });
    } else {
      section.style.opacity = '1';
      section.style.filter = '';
      if (onComplete) onComplete();
    }
  }

  /**
   * Hide a section with cinematic exit
   */
  function hideSection(sectionId, options = {}) {
    const { delay = 0, onComplete = null } = options;
    const section = document.getElementById(sectionId);
    if (!section) {
      if (onComplete) onComplete();
      return;
    }

    if (window.gsap) {
      gsap.to(section, {
        opacity: 0,
        scale: 0.95,
        filter: 'blur(10px)',
        duration: 0.8,
        delay,
        ease: 'power3.in',
        onComplete: () => {
          section.classList.add('hidden');
          section.style.opacity = '';
          section.style.transform = '';
          section.style.filter = '';
          if (onComplete) onComplete();
        },
      });
    } else {
      section.classList.add('hidden');
      section.style.opacity = '';
      section.style.transform = '';
      section.style.filter = '';
      if (onComplete) onComplete();
    }
  }

  /**
   * Transition from one section to another
   */
  function transition(fromId, toId, options = {}) {
    const { delay = 0, onComplete = null } = options;

    hideSection(fromId, {
      delay,
      onComplete: () => {
        showSection(toId, {
          onComplete: () => {
            if (onComplete) onComplete();
          },
        });
      },
    });
  }

  /**
   * Fade in an element
   */
  function fadeIn(element, options = {}) {
    const { delay = 0, duration = 0.8, y = 30, onComplete = null } = options;
    if (!element) return;

    if (window.gsap) {
      gsap.fromTo(element, {
        opacity: 0,
        y,
      }, {
        opacity: 1,
        y: 0,
        duration,
        delay,
        ease: 'power3.out',
        onComplete,
      });
    } else {
      element.style.opacity = '1';
      if (onComplete) onComplete();
    }
  }

  /**
   * Stagger fade in children
   */
  function staggerIn(parent, childSelector, options = {}) {
    const { delay = 0, stagger = 0.1, y = 30 } = options;
    if (!parent) return;
    const children = parent.querySelectorAll(childSelector);

    if (window.gsap) {
      gsap.fromTo(children, {
        opacity: 0,
        y,
      }, {
        opacity: 1,
        y: 0,
        duration: 0.6,
        delay,
        stagger,
        ease: 'power3.out',
      });
    } else {
      children.forEach(child => child.style.opacity = '1');
    }
  }

  /**
   * Shake animation (for errors)
   */
  function shake(element) {
    gsap.to(element, {
      x: [-5, 5, -5, 5, -3, 3, 0],
      duration: 0.5,
      ease: 'power2.out',
    });
  }

  /**
   * Scale pop animation
   */
  function pop(element, options = {}) {
    const { scale = 1.2, duration = 0.4 } = options;
    gsap.fromTo(element, {
      scale: 0,
      opacity: 0,
    }, {
      scale: 1,
      opacity: 1,
      duration,
      ease: 'back.out(1.7)',
    });
  }

  /**
   * Show all scrollable content sections (after intro)
   */
  function revealAllSections() {
    const sections = [
      'timeline', 'gallery', 'memories', 'letters',
      'voicenotes', 'video-section', 'quiz', 'countdown',
      'reasons', 'compliments', 'scrapbook', 'constellation', 'ending'
    ];

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.classList.remove('hidden');
        el.style.opacity = '1';
      }
    });
  }

  return {
    showSection,
    hideSection,
    transition,
    fadeIn,
    staggerIn,
    shake,
    pop,
    revealAllSections,
  };
})();
