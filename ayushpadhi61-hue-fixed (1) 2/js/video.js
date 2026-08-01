/**
 * ═══════════════════════════════════════════════════════════
 *  VIDEO.JS — Video Section (Netflix-style)
 * ═══════════════════════════════════════════════════════════
 */

const Video = (() => {

  function init() {
    const container = document.getElementById('video-container');
    const titleEl = document.getElementById('video-title');
    const modal = document.getElementById('video-modal');
    const closeBtn = document.getElementById('video-modal-close');
    const player = document.getElementById('video-player');

    if (!container) return;

    const videoData = CONFIG.videos[0];
    if (!videoData) return;

    // Set title
    if (titleEl) titleEl.textContent = videoData.title;

    // Set thumbnail
    const thumb = document.getElementById('video-thumb');
    if (thumb && videoData.thumbnail) {
      thumb.style.backgroundImage = `url(${videoData.thumbnail})`;
      thumb.style.backgroundSize = 'cover';
      thumb.style.backgroundPosition = 'center';
      thumb.textContent = '';
    }

    // Click to open
    container.addEventListener('click', () => {
      if (!modal || !player) return;

      const source = player.querySelector('source');
      if (source) source.src = videoData.src;
      player.load();

      modal.classList.add('active');
      document.body.classList.add('no-scroll');
      player.play().catch(() => {});
    });

    // Close
    if (closeBtn) {
      closeBtn.addEventListener('click', closeModal);
    }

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
      if (player) player.pause();
      if (modal) {
        modal.classList.remove('active');
        document.body.classList.remove('no-scroll');
      }
    }
  }

  return { init };
})();
