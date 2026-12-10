const showcase = document.querySelector('#demos');
const player = showcase.querySelector('video');
const options = [...showcase.querySelectorAll('button')];
const title = showcase.querySelector('h3');
const source = showcase.querySelector('figcaption a');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let visible = false;
let pausedByViewer = false;

function startPreview() {
  if (!player.getAttribute('src')) player.src = player.dataset.clip;
  player.play().catch(() => {});
}

player.addEventListener('pause', () => {
  if (visible && !document.hidden && !player.seeking && player.readyState >= 2) pausedByViewer = true;
});
function updatePreview() {
  if (!visible || document.hidden) player.pause();
  else if (!reduceMotion.matches && !navigator.connection?.saveData && !pausedByViewer) startPreview();
}

for (const button of options) {
  button.addEventListener('click', () => {
    for (const item of options) item.setAttribute('aria-pressed', String(item === button));
    const {clip, poster, caption, link} = button.dataset;
    player.poster = poster;
    player.dataset.clip = clip;
    player.src = clip;
    title.textContent = caption;
    source.href = link;
    pausedByViewer = false;
    startPreview();
  });
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  updatePreview();
}, {threshold: 0.25}).observe(player);
document.addEventListener('visibilitychange', updatePreview);
