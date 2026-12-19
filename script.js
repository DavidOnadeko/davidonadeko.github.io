// Small Y2K touches: hide thumbnails whose image is missing,
// and add a subtle flicker to the page title.
document.addEventListener('DOMContentLoaded', () => {
  // Fade-in on load
  document.querySelector('.page').animate(
    [{ opacity: 0 }, { opacity: 1 }],
    { duration: 300, easing: 'ease-out' }
  );

  // Occasional CRT-style flicker on the big title
  const title = document.querySelector('.title');
  if (title && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    setInterval(() => {
      title.animate(
        [{ opacity: 1 }, { opacity: 0.6 }, { opacity: 1 }, { opacity: 0.8 }, { opacity: 1 }],
        { duration: 220 }
      );
    }, 5000);
  }

  // Keep the sidebar nav highlighted for the current page
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === here) a.classList.add('active');
  });
});

// ---- Home: project carousel (3 visible, arrow buttons) ----
(() => {
  const track = document.getElementById('track');
  if (!track) return;
  const tiles = track.children.length;
  const visible = 3;
  const max = Math.max(0, tiles - visible);
  let i = 0;
  const go = n => {
    i = n > max ? 0 : n < 0 ? max : n; // wrap around
    track.style.transform = `translateX(${-i * (100 / visible)}%)`;
  };
  document.getElementById('next').addEventListener('click', () => go(i + 1));
  document.getElementById('prev').addEventListener('click', () => go(i - 1));
})();

// ---- Home: endlessly rolling skills (duplicate set for a seamless loop) ----
(() => {
  const t = document.getElementById('skills-track');
  if (!t) return;
  [...t.children].forEach(c => t.appendChild(c.cloneNode(true)));
})();
