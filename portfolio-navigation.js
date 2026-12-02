(() => {
  const intro = document.getElementById('portfolio-home');
  const pages = new Map([
    ['resume', document.getElementById('resume-section')],
    ['projects', document.getElementById('portfolio-section')],
  ]);
  const skip = document.querySelector('.site-skip');
  let active;

  function navigate() {
    if (location.hash === "#career") history.replaceState(null, "", "#experience");
    if (location.hash === "#about") history.replaceState(null, "", "#resume");
    const fragment = location.hash.slice(1);
    if (fragment === "projects") filterProjects("all");
    if (fragment === "selected-work" || fragment.startsWith("case-")) filterProjects("Design");
    const target = fragment && document.getElementById(fragment);
    const owner = target && [...pages].find(([, page]) => page.contains(target))?.[0];
    const next = pages.has(fragment) ? fragment : (owner || 'resume');
    const changed = active !== next;
    active = next;
    intro.hidden = active !== 'resume';
    for (const [name, section] of pages) {
      section.hidden = name !== active;
      section.classList.toggle('site-current', name === active);
    }
    skip.href = '#' + pages.get(active).id;
    document.querySelectorAll('.site-nav [data-page]').forEach(link => {
      if (link.dataset.page === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    if (target && (owner || target === intro)) {
      target.scrollIntoView();
      target.focus({preventScroll: true});
    } else if (changed) {
      window.scrollTo(0, 0);
      const title = (active === 'resume' ? intro : pages.get(active)).querySelector('h1,h2');
      title?.setAttribute('tabindex', '-1');
      if (fragment) title?.focus({preventScroll: true});
    }
  }

  addEventListener('hashchange', navigate);
  navigate();
})();
