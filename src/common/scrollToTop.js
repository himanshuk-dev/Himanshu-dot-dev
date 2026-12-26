export function scrollToPageTop() {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  // Focus before scrolling so keyboard navigation resumes at the page's start.
  document.getElementById('page-top')?.focus({ preventScroll: true });
  window.scrollTo({ top: 0, left: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
}
