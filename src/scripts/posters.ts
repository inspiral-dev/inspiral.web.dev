const wide = window.matchMedia('(min-width:740px)');

export function attachPoster(video: HTMLVideoElement) {
  const url = wide.matches ? video.dataset.poster : video.dataset.small;
  if (url && video.getAttribute('poster') !== url) video.poster = url;
}

const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    attachPoster(entry.target as HTMLVideoElement);
    observer?.unobserve(entry.target);
  }
}, { rootMargin: '80px 0px' }) : null;

document.querySelectorAll<HTMLVideoElement>('video[data-small]').forEach((video, index) => {
  if (!index || !observer) attachPoster(video);
  else observer.observe(video);
  video.addEventListener('focus', () => attachPoster(video));
  wide.addEventListener('change', () => {
    if (video.poster) attachPoster(video);
  });
});
