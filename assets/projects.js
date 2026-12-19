// Leave every figure readable in document order if the script is unavailable.
for (const group of document.querySelectorAll(".project-views")) {
  const list = group.querySelector(".view-options");
  const buttons = [...list.querySelectorAll("button")];
  const panels = buttons.map(button => document.getElementById(button.getAttribute("aria-controls")));
  const language = document.querySelector(".language-link");
  if (panels.some(panel => !panel)) continue;

  function select(index, fromUser = false) {
    panels.forEach((panel, i) => {
      const active = index === i;
      buttons[i].setAttribute("aria-selected", String(active));
      buttons[i].tabIndex = active ? 0 : -1;
      panel.hidden = !active;
      if (!active) panel.querySelector("video")?.pause();
    });
    if (fromUser) {
      const hash = "#" + panels[index].id;
      history.replaceState(history.state, "", hash);
      if (language) language.hash = hash;
    }
  }

  list.setAttribute("role", "tablist");
  buttons.forEach((button, index) => {
    const panel = panels[index];
    button.setAttribute("role", "tab");
    panel.setAttribute("role", "tabpanel");
    panel.setAttribute("aria-labelledby", button.id);
    panel.tabIndex = 0;
    button.addEventListener("click", () => select(index, true));
    button.addEventListener("keydown", event => {
      const next = {ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: buttons.length - 1}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      const target = (next + buttons.length) % buttons.length;
      select(target, true);
      buttons[target].focus();
    });
  });
  const reveal = () => {
    const target = document.getElementById(location.hash.slice(1));
    const index = panels.findIndex(panel => panel.contains(target));
    if (index >= 0) {
      select(index);
      group.scrollIntoView({block: "start"});
    }
  };
  select(0);
  list.hidden = false;
  reveal();
  window.addEventListener("hashchange", reveal);
}

// A direct link opens the player. Playback always needs a user gesture.
const prices = document.getElementById("prism-prices");
if (prices) {
  const showFilm = () => {
    if (location.hash !== "#prism-prices") return;
    prices.open = true;
    prices.scrollIntoView({block:"start"});
    const language = document.querySelector(".language-link");
    if (language) language.hash = location.hash;
  };
  prices.addEventListener("toggle", () => {
    if (!prices.open) prices.querySelector("video")?.pause();
  });
  showFilm();
  window.addEventListener("hashchange", showFilm);
}
