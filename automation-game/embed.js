(() => {
  'use strict';
  if (window.parent === window) return;
  const page = document.querySelector('.page');
  let previous = 0;
  function report() {
    const height = Math.ceil(page.getBoundingClientRect().height) + 2;
    if (height === previous) return;
    previous = height;
    window.parent.postMessage({ type:'mustship:game-height', height },location.origin);
  }
  new ResizeObserver(report).observe(page);
  window.addEventListener('load',report);
  document.fonts.ready.then(report);
  report();
})();
