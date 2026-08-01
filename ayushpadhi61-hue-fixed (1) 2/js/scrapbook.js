/**
 * ═══════════════════════════════════════════════════════════
 *  SCRAPBOOK.JS — Digital Scrapbook with Page Flip
 * ═══════════════════════════════════════════════════════════
 */

const Scrapbook = (() => {
  let currentPage = 0;

  function init() {
    const book = document.getElementById('scrapbook-book');
    const prevBtn = document.getElementById('scrapbook-prev');
    const nextBtn = document.getElementById('scrapbook-next');
    const indicator = document.getElementById('scrapbook-indicator');

    if (!book) return;

    // Build pages
    CONFIG.scrapbook.forEach((page, idx) => {
      const pageEl = document.createElement('div');
      pageEl.className = 'scrapbook-page';
      pageEl.style.zIndex = CONFIG.scrapbook.length - idx;
      pageEl.setAttribute('data-page', idx);

      if (idx !== 0) {
        pageEl.style.opacity = '0';
        pageEl.style.pointerEvents = 'none';
      }

      let content = '';

      switch (page.type) {
        case 'photo':
          content = `
            <div class="scrapbook-tape" style="transform: rotate(${(Math.random()-0.5)*10}deg)"></div>
            <img src="${page.src || Utils.placeholderImage(400, 300, '📸')}" alt="${page.caption}" class="scrapbook-photo" style="transform: rotate(${(Math.random()-0.5)*4}deg)">
            <p class="scrapbook-caption">${page.caption}</p>
          `;
          break;

        case 'ticket':
          content = `
            <div style="text-align:center; padding-top: 20%;">
              <div style="background: linear-gradient(135deg, #fbbf24, #f59e0b); color: #000; padding: 2rem; border-radius: 12px; display: inline-block; transform: rotate(${(Math.random()-0.5)*6}deg);">
                <h3 style="font-family: var(--font-display); font-size: 1.5rem; margin-bottom: 0.5rem; color: #000;">${page.title}</h3>
                <p style="font-size: 0.9rem; color: #44403c;">${page.subtitle}</p>
                <p style="font-size: 0.75rem; color: #78716c; margin-top: 0.5rem;">${page.date}</p>
                <div style="border-top: 2px dashed rgba(0,0,0,0.2); margin-top: 1rem; padding-top: 0.5rem; font-size: 0.7rem; color: #78716c;">ADMIT TWO ♥</div>
              </div>
            </div>
          `;
          break;

        case 'quote':
          content = `
            <div style="display:flex; align-items:center; justify-content:center; height:100%; text-align:center; padding: 2rem;">
              <div>
                <p style="font-family: var(--font-display); font-size: 1.4rem; font-style: italic; color: #44403c; line-height: 1.8; margin-bottom: 1rem;">"${page.text}"</p>
                <p style="font-size: 0.9rem; color: #78716c;">${page.author}</p>
              </div>
            </div>
          `;
          break;
      }

      pageEl.innerHTML = content + `<span class="scrapbook-page-num">${idx + 1}</span>`;
      book.appendChild(pageEl);
    });

    updateIndicator();

    // Controls
    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        Utils.addRipple(e);
        flipPage(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        Utils.addRipple(e);
        flipPage(1);
      });
    }

    function flipPage(dir) {
      const pages = book.querySelectorAll('.scrapbook-page');
      const newPage = currentPage + dir;

      if (newPage < 0 || newPage >= pages.length) return;

      const currentEl = pages[currentPage];
      const nextEl = pages[newPage];

      // Flip animation
      gsap.to(currentEl, {
        rotationY: dir > 0 ? -90 : 90,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.in',
        onComplete: () => {
          currentEl.style.pointerEvents = 'none';
        },
      });

      nextEl.style.opacity = '0';
      nextEl.style.pointerEvents = 'auto';
      gsap.fromTo(nextEl, {
        rotationY: dir > 0 ? 90 : -90,
        opacity: 0,
      }, {
        rotationY: 0,
        opacity: 1,
        duration: 0.5,
        delay: 0.3,
        ease: 'power2.out',
      });

      currentPage = newPage;
      updateIndicator();
    }

    function updateIndicator() {
      if (indicator) {
        indicator.textContent = `${currentPage + 1} / ${CONFIG.scrapbook.length}`;
      }
    }
  }

  return { init };
})();
