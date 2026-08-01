/**
 * ═══════════════════════════════════════════════════════════
 *  GALLERY.JS — Polaroid Photo Gallery
 * ═══════════════════════════════════════════════════════════
 */

const Gallery = (() => {
  let currentIndex = 0;

  function init() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;

    // Build gallery items
    CONFIG.gallery.forEach((item, idx) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'gallery-item';
      wrapper.setAttribute('data-aos', 'fade-up');
      wrapper.setAttribute('data-aos-delay', String(idx * 80));

      const rotation = (Math.random() - 0.5) * 8; // -4 to 4 degrees

      const imgSrc = item.src || Utils.placeholderImage(250, 200, '📸');

      wrapper.innerHTML = `
        <div class="polaroid" style="transform: rotate(${rotation}deg)">
          <img data-src="${imgSrc}" alt="${item.caption}" class="lazy-img" src="${Utils.placeholderImage(250, 200, '📸')}">
          <p class="caption">${item.caption}</p>
          <p class="date-text">${item.date}</p>
        </div>
      `;

      // Click to open fullscreen
      wrapper.addEventListener('click', () => openModal(idx));

      // Make draggable on desktop
      if (!Utils.isTouchDevice()) {
        makeDraggable(wrapper);
      }

      grid.appendChild(wrapper);
    });

    // Modal controls
    const closeBtn = document.getElementById('gallery-modal-close');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const modal = document.getElementById('gallery-modal');

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (prevBtn) prevBtn.addEventListener('click', () => navigate(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => navigate(1));

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!modal || !modal.classList.contains('active')) return;
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    });
  }

  function openModal(index) {
    currentIndex = index;
    const modal = document.getElementById('gallery-modal');
    const img = document.getElementById('gallery-modal-img');
    const caption = document.getElementById('gallery-modal-caption');
    const date = document.getElementById('gallery-modal-date');

    if (!modal) return;

    const item = CONFIG.gallery[index];
    img.src = item.src || Utils.placeholderImage(800, 600, '📸');
    caption.textContent = item.caption;
    date.textContent = item.date;

    modal.classList.add('active');
    document.body.classList.add('no-scroll');
  }

  function closeModal() {
    const modal = document.getElementById('gallery-modal');
    if (modal) {
      modal.classList.remove('active');
      document.body.classList.remove('no-scroll');
    }
  }

  function navigate(dir) {
    currentIndex = (currentIndex + dir + CONFIG.gallery.length) % CONFIG.gallery.length;
    const img = document.getElementById('gallery-modal-img');
    const caption = document.getElementById('gallery-modal-caption');
    const date = document.getElementById('gallery-modal-date');

    const item = CONFIG.gallery[currentIndex];

    // Animate transition
    gsap.to(img, {
      opacity: 0,
      x: dir * -30,
      duration: 0.2,
      onComplete: () => {
        img.src = item.src || Utils.placeholderImage(800, 600, '📸');
        caption.textContent = item.caption;
        date.textContent = item.date;
        gsap.fromTo(img, { opacity: 0, x: dir * 30 }, { opacity: 1, x: 0, duration: 0.3 });
      },
    });
  }

  function makeDraggable(element) {
    let isDragging = false;
    let startX, startY, startLeft, startTop;

    const polaroid = element.querySelector('.polaroid');
    if (!polaroid) return;

    polaroid.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      const rect = element.getBoundingClientRect();
      startLeft = rect.left;
      startTop = rect.top;
      polaroid.style.cursor = 'grabbing';
      polaroid.style.zIndex = '20';
      e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      polaroid.style.transform = `translate(${dx}px, ${dy}px) rotate(0deg) scale(1.05)`;
    });

    document.addEventListener('mouseup', () => {
      if (!isDragging) return;
      isDragging = false;
      polaroid.style.cursor = 'grab';
      polaroid.style.zIndex = '';
      gsap.to(polaroid, {
        x: 0,
        y: 0,
        rotation: (Math.random() - 0.5) * 8,
        scale: 1,
        duration: 0.5,
        ease: 'elastic.out(1, 0.5)',
      });
    });
  }

  return { init };
})();
