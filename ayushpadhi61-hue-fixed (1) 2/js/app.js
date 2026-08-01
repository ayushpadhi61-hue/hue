/**
 * ═══════════════════════════════════════════════════════════
 *  APP.JS — Main Orchestrator
 *  Initializes all modules and manages the overall flow
 * ═══════════════════════════════════════════════════════════
 */

(function () {
  'use strict';

  // Wait for DOM
  document.addEventListener('DOMContentLoaded', () => {

    // ─── Initialize Core Systems Safely ─────────────────
    try {
      if (typeof Background !== 'undefined') Background.init();
    } catch (err) {
      console.warn('Background initialization skipped/failed:', err);
    }

    try {
      if (typeof Cursor !== 'undefined') Cursor.init();
    } catch (err) {
      console.warn('Cursor initialization skipped/failed:', err);
    }

    try {
      if (typeof Music !== 'undefined') Music.init();
    } catch (err) {
      console.warn('Music initialization skipped/failed:', err);
    }

    // ─── Start with Landing Page ────────────────────────
    try {
      if (typeof Landing !== 'undefined') Landing.init();
    } catch (err) {
      console.error('Landing initialization failed:', err);
      // Fallback display if JS fails
      const textEl = document.querySelector('#landing .landing-text');
      const btnEl = document.getElementById('begin-btn');
      if (textEl) textEl.style.opacity = '1';
      if (btnEl) btnEl.style.opacity = '1';
    }

    // ─── Add ripple to all buttons ──────────────────────
    document.querySelectorAll('.btn').forEach((btn) => {
      if (typeof Utils !== 'undefined' && Utils.addRipple) {
        btn.addEventListener('click', Utils.addRipple);
      }
    });

    // ─── Handle page visibility ─────────────────────────
    document.addEventListener('visibilitychange', () => {
      if (typeof Music !== 'undefined' && Music.getState) {
        const { isPlaying, audio } = Music.getState();
      }
    });

    // ─── Console Easter Egg ─────────────────────────────
    console.log(
      '%c❤️ Made with love for someone special ❤️',
      'color: #E11D48; font-size: 16px; font-weight: bold; padding: 10px;'
    );
    console.log(
      '%cIf you\'re reading this, you\'re probably a developer. Respect! 🙌',
      'color: #94a3b8; font-size: 12px;'
    );

  });
})();
