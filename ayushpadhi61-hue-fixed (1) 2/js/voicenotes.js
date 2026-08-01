/**
 * ═══════════════════════════════════════════════════════════
 *  VOICENOTES.JS — Custom Audio Player for Voice Notes
 * ═══════════════════════════════════════════════════════════
 */

const VoiceNotes = (() => {
  let currentAudio = null;
  let currentItem = null;

  function init() {
    const list = document.getElementById('voicenotes-list');
    if (!list) return;

    CONFIG.voiceNotes.forEach((note, idx) => {
      const item = document.createElement('div');
      item.className = 'voicenote-item';
      item.setAttribute('data-aos', 'fade-up');
      item.setAttribute('data-aos-delay', String(idx * 100));

      // Generate waveform bars
      let waveBars = '';
      for (let i = 0; i < 20; i++) {
        const h = Math.random() * 16 + 4;
        waveBars += `<span style="height:${h}px"></span>`;
      }

      item.innerHTML = `
        <div class="voicenote-play" role="button" aria-label="Play ${note.title}">
          <span class="play-icon">▶</span>
        </div>
        <div class="voicenote-info">
          <p class="voicenote-title">${note.title}</p>
          <div class="voicenote-wave">${waveBars}</div>
        </div>
        <span class="voicenote-duration">${note.duration}</span>
      `;

      const playBtn = item.querySelector('.voicenote-play');
      const playIcon = item.querySelector('.play-icon');

      playBtn.addEventListener('click', () => {
        if (currentAudio && currentItem === item) {
          // Pause current
          currentAudio.pause();
          playIcon.textContent = '▶';
          animateWave(item, false);
          currentAudio = null;
          currentItem = null;
        } else {
          // Stop previous
          if (currentAudio) {
            currentAudio.pause();
            if (currentItem) {
              currentItem.querySelector('.play-icon').textContent = '▶';
              animateWave(currentItem, false);
            }
          }

          // Play new
          const audio = new Audio(note.src);
          audio.play().catch(() => {});
          playIcon.textContent = '⏸';
          animateWave(item, true);

          audio.addEventListener('ended', () => {
            playIcon.textContent = '▶';
            animateWave(item, false);
            currentAudio = null;
            currentItem = null;
          });

          currentAudio = audio;
          currentItem = item;
        }
      });

      list.appendChild(item);
    });
  }

  function animateWave(item, active) {
    const bars = item.querySelectorAll('.voicenote-wave span');
    bars.forEach((bar) => {
      if (active) {
        bar.style.opacity = '1';
        const animate = () => {
          if (!currentItem || currentItem !== item) {
            bar.style.height = Math.random() * 16 + 4 + 'px';
            return;
          }
          bar.style.height = Math.random() * 20 + 4 + 'px';
          bar._animFrame = requestAnimationFrame(() => setTimeout(animate, 150));
        };
        animate();
      } else {
        bar.style.opacity = '0.4';
        if (bar._animFrame) cancelAnimationFrame(bar._animFrame);
      }
    });
  }

  return { init };
})();
