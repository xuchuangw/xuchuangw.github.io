(() => {
  // Copy the same citation shown in the expandable BibTeX panel.
  document.querySelectorAll(".copy-bib").forEach((button) => {
    const toggle = button.parentElement.querySelector("button.bibtex");
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));
    const code = panel.querySelector("code");
    let timer;
    button.hidden = false;
    button.setAttribute("aria-live", "polite");
    button.addEventListener("click", async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        button.textContent = "Copied!";
      } catch (error) {
        // The browser can deny clipboard access or require a secure context.
        if (toggle.getAttribute("aria-expanded") !== "true") toggle.click();
        window.getSelection().selectAllChildren(code);
        button.textContent = "Citation selected — copy manually";
      }
      timer = setTimeout(() => (button.textContent = "Copy BibTeX"), 3000);
    });
  });

  const filters = document.getElementById("paper-filters");
  if (!filters) return;

  const input = filters.querySelector("input");
  const narrow = window.matchMedia("(max-width: 540px)");
  function updateHint() {
    input.placeholder = narrow.matches ? "Search papers" : input.getAttribute("aria-label");
  }
  updateHint();
  narrow.addEventListener("change", updateHint);
  const count = document.getElementById("paper-count");
  const reset = document.getElementById("paper-reset");
  const empty = document.getElementById("no-papers");
  const buttons = Array.from(filters.querySelectorAll("[data-topic]"));
  const normalize = (text) =>
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\s.,:;*()&/-]+/g, " ")
      .trim();
  const papers = Array.from(document.querySelectorAll(".publications [data-topics]"), (row) => {
    const topics = row.dataset.topics.split(",").map((value) => value.trim());
    const fields = row.querySelectorAll(".title, .author, .periodical, .abbr, .award");
    const text = normalize(
      Array.from(fields, (field) => field.textContent)
        .concat(topics)
        .join(" ")
    );
    return { item: row.closest("li"), topics, text };
  });
  const years = document.querySelectorAll(".publications h2.bibliography");
  let topic = "";

  function filter() {
    const terms = normalize(input.value).split(" ");
    let visible = 0;
    for (const paper of papers) {
      const matches = (!topic || paper.topics.includes(topic)) && terms.every((term) => paper.text.includes(term));
      paper.item.hidden = !matches;
      if (matches) visible++;
    }
    years.forEach((heading) => {
      const list = heading.nextElementSibling;
      heading.hidden = list.hidden = !list.querySelector("li:not([hidden])");
    });
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.topic === topic)));
    count.textContent = visible + (visible === 1 ? " paper" : " papers");
    empty.hidden = visible > 0;
    reset.hidden = !topic && !input.value;
  }

  function update() {
    filter();
    const url = new URL(location.href);
    url.hash = "";
    for (const [name, value] of [
      ["q", input.value.trim()],
      ["topic", topic],
    ]) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }
    history.replaceState(history.state, "", url);
  }

  function restore() {
    const params = new URLSearchParams(location.search);
    input.value = params.get("q") || "";
    const requested = params.get("topic");
    topic = buttons.some((button) => button.dataset.topic === requested) ? requested : "";
    filter();
  }

  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      topic = button.dataset.topic;
      update();
    })
  );
  input.addEventListener("input", update);
  reset.addEventListener("click", () => {
    input.value = topic = "";
    update();
    input.focus();
  });
  window.addEventListener("popstate", restore);
  filters.hidden = false;
  restore();
})();
