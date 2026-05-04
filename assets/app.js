(() => {
  const TOTAL = 89;
  const pad = (n) => String(n).padStart(2, '0');
  const slideUrl = (n) => `slides/slide-${pad(n)}.png`;

  const $slide = document.getElementById('slide');
  const $counter = document.getElementById('counter');
  const $prev = document.getElementById('prev');
  const $next = document.getElementById('next');
  const $fs = document.getElementById('fsBtn');
  const $vid = document.getElementById('videoBtn');
  const $videos = document.getElementById('videos');
  const $videosClose = document.getElementById('videosClose');

  const fromHash = () => {
    const m = location.hash.match(/^#(\d+)$/);
    if (!m) return 1;
    const n = parseInt(m[1], 10);
    return Math.min(Math.max(1, n), TOTAL);
  };

  let current = fromHash();

  const preload = (n) => {
    if (n < 1 || n > TOTAL) return;
    const img = new Image();
    img.src = slideUrl(n);
  };

  const render = () => {
    $slide.src = slideUrl(current);
    $slide.alt = `Slide ${current} of ${TOTAL}`;
    $counter.textContent = `${current} / ${TOTAL}`;
    if (location.hash !== `#${current}`) {
      history.replaceState(null, '', `#${current}`);
    }
    preload(current + 1);
    preload(current - 1);
  };

  const go = (n) => {
    const next = Math.min(Math.max(1, n), TOTAL);
    if (next === current) return;
    current = next;
    render();
  };

  $prev.addEventListener('click', () => go(current - 1));
  $next.addEventListener('click', () => go(current + 1));

  $fs.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  });

  $vid.addEventListener('click', () => $videos.showModal());
  $videosClose.addEventListener('click', () => {
    $videos.querySelectorAll('video').forEach(v => v.pause());
    $videos.close();
  });
  $videos.addEventListener('click', (e) => {
    if (e.target === $videos) {
      $videos.querySelectorAll('video').forEach(v => v.pause());
      $videos.close();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ($videos.open) {
      if (e.key === 'Escape') {
        $videos.querySelectorAll('video').forEach(v => v.pause());
      }
      return;
    }
    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault();
        go(current + 1);
        break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault();
        go(current - 1);
        break;
      case 'Home':
        e.preventDefault();
        go(1);
        break;
      case 'End':
        e.preventDefault();
        go(TOTAL);
        break;
      case 'f':
      case 'F':
        $fs.click();
        break;
      case 'v':
      case 'V':
        $vid.click();
        break;
    }
  });

  let touchX = null;
  document.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) touchX = e.touches[0].clientX;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (touchX === null) return;
    const dx = (e.changedTouches[0].clientX - touchX);
    if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
    touchX = null;
  }, { passive: true });

  let chromeTimer = null;
  const showChrome = () => {
    document.body.classList.add('show-chrome');
    clearTimeout(chromeTimer);
    chromeTimer = setTimeout(() => document.body.classList.remove('show-chrome'), 2200);
  };
  document.addEventListener('mousemove', showChrome);
  document.addEventListener('keydown', showChrome);
  document.addEventListener('touchstart', showChrome, { passive: true });
  showChrome();

  window.addEventListener('hashchange', () => {
    const n = fromHash();
    if (n !== current) { current = n; render(); }
  });

  render();
})();
