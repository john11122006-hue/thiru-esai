function setupMusic() {
  const audio = document.getElementById('bgMusic');
  const toggle = document.getElementById('musicToggle');

  if (!audio) {
    return;
  }

  audio.volume = 0.35;

  const saved = localStorage.getItem('birthdayMusic') !== 'off';

  if (saved) {
    audio.play()
      .then(() => updateMusicButton())
      .catch(() => updateMusicButton());
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      if (audio.paused) {
        audio.play();
        localStorage.setItem('birthdayMusic', 'on');
      } else {
        audio.pause();
        localStorage.setItem('birthdayMusic', 'off');
      }

      updateMusicButton();
    });

    audio.addEventListener('play', updateMusicButton);
    audio.addEventListener('pause', updateMusicButton);

    updateMusicButton();
  }

  document.addEventListener(
    'click',
    () => {
      if (
        localStorage.getItem('birthdayMusic') !== 'off' &&
        audio.paused
      ) {
        audio.play().catch(() => {});
      }
    },
    {
      once: true
    }
  );

  function updateMusicButton() {
    if (toggle) {
      toggle.textContent = audio.paused
        ? '🎵 Play Music'
        : '🔊 Music On';
    }
  }
}

document.addEventListener('DOMContentLoaded', setupMusic);
