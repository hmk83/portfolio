(() => {
  const button = document.querySelector('.portfolio-to-top');
  function updateVisibility() {
    const visible = window.scrollY >= window.innerHeight;
    button.inert = !visible;
    button.classList.toggle('is-visible', visible);
  }
  window.addEventListener('scroll', updateVisibility, { passive: true });
  window.addEventListener('resize', updateVisibility);
  window.addEventListener('pageshow', updateVisibility);
  updateVisibility();
})();
