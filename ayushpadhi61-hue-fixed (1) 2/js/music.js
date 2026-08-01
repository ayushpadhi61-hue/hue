/**
 * ═══════════════════════════════════════════════════════════
 *  MUSIC.JS — Background Music Controller
 * ═══════════════════════════════════════════════════════════
 */

const Music = (() => {
  let audio = null;
  let isPlaying = false;
  let musicBtn, volumeSlider, musicControl;
  let fadeInterval = null;

  function init() {
    musicBtn = document.getElementById('music-btn');
    volumeSlider = document.getElementById('volume-slider');
    musicControl = document.getElementById('music-control');

    if (!musicBtn) return;

    // Create audio element
    audio = new Audio(CONFIG.music.src);
    audio.loop = true;
    audio.volume = 0.5;
    audio.preload = 'auto';

    // Events
    musicBtn.addEventListener('click', toggle);

    if (volumeSlider) {
      volumeSlider.addEventListener('input', (e) => {
        const vol = parseInt(e.target.value) / 100;
        audio.volume = vol;
        if (vol === 0) {
          musicBtn.classList.remove('playing');
        } else if (isPlaying) {
          musicBtn.classList.add('playing');
        }
      });
    }
  }

  function show() {
    if (musicControl) musicControl.classList.remove('hidden');
  }

  function hide() {
    if (musicControl) musicControl.classList.add('hidden');
  }

  function play() {
    if (!audio) return;
    audio.play().then(() => {
      isPlaying = true;
      if (musicBtn) musicBtn.classList.add('playing');
      fadeIn();
    }).catch(() => {
      // Autoplay blocked — wait for interaction
    });
  }

  function pause() {
    if (!audio) return;
    fadeOut(() => {
      audio.pause();
      isPlaying = false;
      if (musicBtn) musicBtn.classList.remove('playing');
    });
  }

  function toggle() {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  }

  function fadeIn(duration = 1000) {
    if (!audio) return;
    clearInterval(fadeInterval);
    const targetVol = volumeSlider ? parseInt(volumeSlider.value) / 100 : 0.5;
    audio.volume = 0;
    const step = targetVol / (duration / 50);
    fadeInterval = setInterval(() => {
      if (audio.volume + step >= targetVol) {
        audio.volume = targetVol;
        clearInterval(fadeInterval);
      } else {
        audio.volume += step;
      }
    }, 50);
  }

  function fadeOut(callback, duration = 800) {
    if (!audio) return;
    clearInterval(fadeInterval);
    const startVol = audio.volume;
    const step = startVol / (duration / 50);
    fadeInterval = setInterval(() => {
      if (audio.volume - step <= 0) {
        audio.volume = 0;
        clearInterval(fadeInterval);
        if (callback) callback();
      } else {
        audio.volume -= step;
      }
    }, 50);
  }

  function getState() {
    return { isPlaying, audio };
  }

  return { init, show, hide, play, pause, toggle, fadeIn, fadeOut, getState };
})();
