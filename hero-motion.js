(() => {
  const video = document.querySelector('.hero-motion-video');
  if (!video) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const formats = [
    ['video/webm; codecs="av01.0.05M.08"', 'assets/holiday-hero.webm'],
    ['video/mp4', 'assets/holiday-hero.mp4'],
  ];
  let selected = -1;

  function useNextSource() {
    do { selected += 1; }
    while (selected < formats.length && !video.canPlayType(formats[selected][0]));
    if (selected >= formats.length) return false;
    video.src = formats[selected][1];
    return true;
  }

  function play() {
    if (reduce.matches) return;
    if (selected === -1 && !useNextSource()) return;
    if (selected >= formats.length) return;
    video.muted = true;
    video.play().catch(() => { /* Keep the poster when autoplay is unavailable. */ });
  }

  video.addEventListener('error', () => {
    if (!reduce.matches && useNextSource()) play();
  });
  reduce.addEventListener('change', () => {
    if (reduce.matches) video.pause();
    else play();
  });
  play();
})();