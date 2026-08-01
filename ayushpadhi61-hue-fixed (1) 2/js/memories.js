/**
 * ═══════════════════════════════════════════════════════════
 *  MEMORIES.JS — Memory Cards & Random Memory Button
 * ═══════════════════════════════════════════════════════════
 */

const Memories = (() => {
  let getRandomMemory;

  function init() {
    buildMemoryCards();
    initRandomMemory();
  }

  function buildMemoryCards() {
    const grid = document.getElementById('memories-grid');
    if (!grid) return;

    CONFIG.memoryCards.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'memory-card card-tilt';
      card.setAttribute('data-aos', 'fade-up');
      card.setAttribute('data-aos-delay', String(idx * 100));

      const imgSrc = item.photo || Utils.placeholderImage(250, 300, item.icon);

      card.innerHTML = `
        <img data-src="${imgSrc}" alt="${item.title}" class="lazy-img" src="${Utils.placeholderImage(250, 300, item.icon)}">
        <div class="memory-card-overlay">
          <span class="icon">${item.icon}</span>
          <span class="title">${item.title}</span>
        </div>
      `;

      // 3D tilt effect
      Utils.addTilt(card, 10);

      grid.appendChild(card);
    });
  }

  function initRandomMemory() {
    const btn = document.getElementById('random-memory-btn');
    const card = document.getElementById('random-memory-card');
    const overlay = document.getElementById('random-memory-overlay');
    const closeBtn = document.getElementById('random-memory-close');
    const imgEl = document.getElementById('random-memory-img');
    const quoteEl = document.getElementById('random-memory-quote');
    const textEl = document.getElementById('random-memory-text');

    if (!btn || !card) return;

    getRandomMemory = Utils.randomNoRepeat(CONFIG.randomMemories);

    btn.addEventListener('click', () => {
      const memory = getRandomMemory();

      imgEl.src = memory.photo || Utils.placeholderImage(400, 250, '📷');
      quoteEl.textContent = memory.quote;
      textEl.textContent = memory.memory;

      card.classList.add('active');
      overlay.classList.add('active');
    });

    const close = () => {
      card.classList.remove('active');
      overlay.classList.remove('active');
    };

    if (closeBtn) closeBtn.addEventListener('click', close);
    if (overlay) overlay.addEventListener('click', close);
  }

  return { init };
})();
