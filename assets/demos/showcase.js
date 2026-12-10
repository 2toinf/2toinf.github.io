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
    video.poster = cover.querySelector('img')?.src || '';
    video.src = cover.href;
    viewer.showModal();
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
});
