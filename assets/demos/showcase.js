const viewer = document.querySelector('.demo-viewer');
const video = viewer.querySelector('video');
for (const cover of document.querySelectorAll('#demos [data-title]')) {
  cover.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    viewer.querySelector('strong').textContent = cover.dataset.title;
    const source = viewer.querySelector('form a');
    source.hidden = !cover.dataset.source;
    source.href = cover.dataset.source || '#demos';
    video.poster = cover.querySelector('video')?.poster || '';
    video.src = cover.href;
    viewer.showModal();
    syncPreviews();
    video.play().catch(() => {});
  });
}
viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
  syncPreviews();
});

const previews = [...document.querySelectorAll('video[data-loop]')];
const visible = new Set();
const toggle = document.querySelector('#motion-toggle');
let motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
function syncPreviews() {
  toggle.textContent = motion ? 'Pause previews' : 'Play previews';
  for (const clip of previews) {
    if (motion && visible.has(clip) && !viewer.open && !document.hidden) {
      if (!clip.hasAttribute('src')) clip.src = clip.dataset.loop;
      clip.muted = true;
      clip.play().catch(() => {});
    } else clip.pause();
  }
}
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.isIntersecting) visible.add(entry.target);
    else visible.delete(entry.target);
  }
  syncPreviews();
}, {threshold: 0.05});
for (const clip of previews) observer.observe(clip);
toggle.hidden = false;
toggle.addEventListener('click', () => { motion = !motion; syncPreviews(); });
document.addEventListener('visibilitychange', syncPreviews);
