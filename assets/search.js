(() => {
  const form = document.getElementById("index-search");
  const input = form.elements.q;
  const reset = form.querySelector("[type=reset]");
  const status = document.getElementById("index-status");
  const language = document.querySelector(".language-link");
  const zh = document.documentElement.lang === "zh-CN";
  const normalize = value => value.normalize("NFKC").toLowerCase();
  const wordsIn = value => value.match(/[a-z0-9]+|\p{Script=Han}+|[\p{L}\p{N}]+/gu) || [];
  const groups = Array.from(document.querySelectorAll(".index-group"), section => {
    const category = section.querySelector("h2").textContent;
    const entries = Array.from(section.querySelectorAll("li"), item => {
      const text = normalize([category, item.querySelector("a").textContent,
        item.querySelector("p").textContent, item.dataset.terms].join(" "));
      return { item, text, words: wordsIn(text) };
    });
    return { section, entries };
  });

  function filter() {
    const query = input.value.trim();
    const words = wordsIn(normalize(query));
    let total = 0;
    for (const { section, entries } of groups) {
      let matches = 0;
      for (const entry of entries) {
        const { item } = entry;
        item.hidden = (query.length > 0 && words.length === 0) || !words.every(word => {
          if (!/^[a-z0-9]+$/.test(word)) return entry.text.includes(word);
          return word.length < 3 ? entry.words.includes(word) : entry.words.some(value => value.startsWith(word));
        });
        if (!item.hidden) matches++;
      }
      section.hidden = matches === 0;
      total += matches;
    }
    reset.hidden = !input.value;
    status.textContent = !query ? "" : total ? (zh ? `找到 ${total} 项` : `${total} ${total === 1 ? "result" : "results"}`)
      : (zh ? "没有匹配的内容。可以缩短关键词，或清除搜索浏览全部内容。" : "No results. Try a shorter phrase or clear the search to browse everything.");
    const url = new URL(location.href);
    if (query) url.searchParams.set("q", query);
    else url.searchParams.delete("q");
    if (url.href !== location.href) history.replaceState(history.state, "", url);
    const translated = new URL(language.href);
    translated.search = url.searchParams.has("q") ? new URLSearchParams({ q: query }).toString() : "";
    language.href = translated.href;
  }

  function restore() {
    input.value = new URL(location.href).searchParams.get("q") || "";
    filter();
  }
  form.hidden = false;
  form.addEventListener("input", filter);
  form.addEventListener("submit", event => { event.preventDefault(); filter(); });
  form.addEventListener("reset", event => {
    event.preventDefault();
    input.value = "";
    filter();
    input.focus();
  });
  window.addEventListener("pageshow", restore);
  window.addEventListener("popstate", restore);
  restore();
})();
