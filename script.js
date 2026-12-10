// Work categories keep every project available without reloading the page.
const filters = document.querySelector('.work-filters');
if (filters) {
  filters.hidden = false;
  const buttons = filters.querySelectorAll('button');
  const projects = document.querySelectorAll('.project');
  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      let count = 0;
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      projects.forEach(function (project) {
        const visible = button.dataset.filter === 'all' || project.dataset.category === button.dataset.filter;
        project.hidden = !visible;
        if (visible) count++;
      });
      document.querySelector('.work-count').textContent = count + (count === 1 ? ' project' : ' projects');
    });
  });
}
// Mark the current navigation page.
const pageName = location.pathname.split('/').pop();
document.querySelectorAll('.site-header nav a').forEach(function (link) {
  if ((pageName === 'work.html' && link.href.endsWith('work.html')) ||
      (pageName === 'info.html' && link.href.endsWith('info.html')) ||
      (pageName === 'experience.html' && link.href.endsWith('experience.html'))) {
    link.setAttribute('aria-current', 'page');
  }
});
// Native dialog: enlarge images, move with arrow keys, or close with Escape.
const viewer = document.querySelector('.image-viewer');
const imageLinks = Array.from(document.querySelectorAll('.zoom-link'));
let visibleImages = [];
let currentImage = 0;
let imageOpener;
if (viewer && typeof viewer.showModal === 'function' && imageLinks.length) {
  const stage = viewer.querySelector('.viewer-stage');
  const zoom = viewer.querySelector('.viewer-zoom');
  function showImage(index) {
    currentImage = index;
    const link = visibleImages[index];
    const picture = viewer.querySelector('.viewer-image');
    picture.src = link.href;
    picture.alt = link.querySelector('img').alt;
    viewer.querySelector('#viewer-caption').textContent = link.dataset.caption || picture.alt;
    viewer.querySelector('.viewer-count').textContent = (index + 1) + ' / ' + visibleImages.length;
    viewer.querySelector('.viewer-prev').disabled = index === 0;
    viewer.querySelector('.viewer-next').disabled = index === visibleImages.length - 1;
    stage.classList.remove('is-zoomed');
    stage.scrollTop = stage.scrollLeft = 0;
    zoom.textContent = 'Zoom in +';
    zoom.setAttribute('aria-pressed', 'false');
  }
  imageLinks.forEach(function (link) {
    link.addEventListener('click', function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      visibleImages = imageLinks.filter(function (item) {
        const group = item.closest('details');
        return (!group || group.open) && item.getClientRects().length > 0;
      });
      imageOpener = link;
      showImage(visibleImages.indexOf(link));
      viewer.showModal();
      document.body.classList.add('viewer-open');
    });
  });
  zoom.addEventListener('click', function () {
    const enlarged = stage.classList.toggle('is-zoomed');
    zoom.textContent = enlarged ? 'Fit image −' : 'Zoom in +';
    zoom.setAttribute('aria-pressed', String(enlarged));
  });
  viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
  viewer.querySelector('.viewer-prev').addEventListener('click', () => { if (currentImage > 0) showImage(currentImage - 1); });
  viewer.querySelector('.viewer-next').addEventListener('click', () => { if (currentImage < visibleImages.length - 1) showImage(currentImage + 1); });
  viewer.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft' && currentImage > 0) { event.preventDefault(); showImage(currentImage - 1); }
    if (event.key === 'ArrowRight' && currentImage < visibleImages.length - 1) { event.preventDefault(); showImage(currentImage + 1); }
  });
  viewer.addEventListener('close', function () {
    document.body.classList.remove('viewer-open');
    if (imageOpener) imageOpener.focus({preventScroll: true});
  });
}
