/* A direct link opens one thesis. Expanding the whole archive keeps that link. */
(() => {
  const details = [...document.querySelectorAll(".thesis-detail")];
  const languageLink = document.querySelector(".language-link");
  const toggleAll = document.querySelector("[data-expand]");
  const zh = document.documentElement.lang === "zh-CN";
  const allOpen = () => details.every(item => item.open);
  function updateButton() {
    toggleAll.textContent = allOpen() ? (zh ? "收起全部" : "Collapse all") : (zh ? "展开全部" : "Expand all");
  }
  function select(hash) {
    history.replaceState(history.state, "", location.pathname + location.search + hash);
    languageLink.hash = hash;
  }
  function openLinkedThesis() {
    const article = document.getElementById(location.hash.slice(1));
    const chosen = article?.querySelector(":scope > .thesis-detail");
    if (chosen) {
      chosen.open = true;
      article.scrollIntoView({ behavior: "instant" });
    }
  }
  for (const item of details) {
    item.addEventListener("toggle", updateButton);
    item.querySelector("summary").addEventListener("click", () => {
      const hash = "#" + item.parentElement.id;
      if (!item.open) select(hash);
      else if (location.hash === hash) select("");
    });
  }
  toggleAll.hidden = false;
  toggleAll.addEventListener("click", () => {
    const expand = !allOpen();
    for (const item of details) item.open = expand;
    if (!expand) select("");
    updateButton();
  });
  openLinkedThesis();
  window.addEventListener("hashchange", openLinkedThesis);
})();
