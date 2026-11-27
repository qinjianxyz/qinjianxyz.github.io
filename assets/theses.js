/* A shared thesis link opens the same passage in either language. */
(() => {
  const articles = document.querySelectorAll('.rqs-thesis');
  const languageLink = document.querySelector('.language-link');

  function openLinkedThesis() {
    const article = document.getElementById(location.hash.slice(1));
    const details = article?.querySelector(':scope > .thesis-detail');
    if (details && !details.open) {
      details.open = true;
      article.scrollIntoView({ behavior: 'instant' });
    }
  }

  for (const article of articles) {
    const details = article.querySelector('.thesis-detail');
    details.addEventListener('toggle', () => {
      const hash = '#' + article.id;
      if (details.open === (location.hash === hash)) return;
      const selected = details.open ? hash : '';
      history.replaceState(history.state, '', location.pathname + location.search + selected);
      if (languageLink) languageLink.hash = selected;
    });
  }
  openLinkedThesis();
  window.addEventListener('hashchange', openLinkedThesis);
})();
