const viewer = document.querySelector('.demo-viewer');
const video = viewer.querySelector('video');
for (const cover of document.querySelectorAll('.demo-cover')) {
  cover.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return;
    event.preventDefault();
    const project = cover.closest('figure').querySelector('figcaption a');
    viewer.querySelector('strong').textContent = project.textContent;
    viewer.querySelector('form a').href = project.href;
    video.poster = cover.querySelector('img').src;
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
