const launchVideo = document.querySelector('.launch-video');
const roleEntry = document.querySelector('.launch-link');

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  launchVideo.play().catch(() => {});
}

const launchTimeout = window.setTimeout(() => {
  location.replace(roleEntry.href);
}, 1600);

roleEntry.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  window.clearTimeout(launchTimeout);
  location.replace(roleEntry.href);
});
