// Offline arithmetic for the public practice project. No model or persistence.
(() => {
  const sheet = document.querySelector("[data-sales]");
  if (!sheet) return;
  const fields = [...sheet.querySelectorAll("input")];
  const total = sheet.querySelector("output");
  const save = sheet.querySelector("[data-save]");
  const delta = sheet.querySelector("[data-delta]");
  const initial = fields.map(field => Number(field.defaultValue));
  const base = initial.reduce((sum, n) => sum + n, 0);
  const zh = document.documentElement.lang.startsWith("zh");
  const signed = value => value > 0 ? "+" + value : String(value);
  const update = () => {
    const numbers = fields.map(field => {
      const valid = /^[0-9]{1,6}$/.test(field.value);
      field.setAttribute("aria-invalid", String(!valid));
      return valid ? Number(field.value) : null;
    });
    const ceiling = Math.max(1, ...numbers);
    fields.forEach((field, i) => {
      field.closest("label").querySelector(".sheet-track span").style.width =
        (100 * numbers[i] / ceiling) + "%";
    });
    const invalid = numbers.includes(null);
    save.disabled = invalid;
    sheet.querySelector("#sales-help").hidden = !invalid;
    const count = invalid ? null : numbers.reduce((a, n) => a + n, 0);
    total.textContent = invalid ? "—" : String(count);
    const changes = [];
    if (!invalid) fields.forEach((field, i) => {
      if (numbers[i] === initial[i]) return;
      const label = field.closest("label").querySelector(".sheet-key").textContent;
      changes.push(label + " " + signed(numbers[i] - initial[i]));
    });
    delta.hidden = !changes.length;
    delta.textContent = changes.length
      ? (zh ? "比第一周 " : "From week one ") + signed(count - base) + " · " + changes.join(" · ")
      : "";
    if (delta.hidden) total.removeAttribute("aria-describedby");
    else total.setAttribute("aria-describedby", delta.id);
  };
  fields.forEach(field => {
    field.readOnly = false;
    field.addEventListener("input", update);
  });
  const fill = next => {
    for (const field of fields) field.value = next ? field.dataset.next : field.defaultValue;
    update();
  };
  sheet.querySelector("[data-next-table]").addEventListener("click", () => fill(true));
  sheet.querySelector("[data-reset]").addEventListener("click", () => fill(false));
  save.addEventListener("click", () => {
    update();
    if (save.disabled) return;
    const rows = fields.map(f => f.dataset.key + "," + Number(f.value));
    const file = new Blob(["category,units\n", rows.join("\n"), "\n"], {type:"text/csv;charset=utf-8"});
    const link = document.createElement("a");
    link.download = "sales.csv";
    link.href = URL.createObjectURL(file);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  });
  sheet.querySelector(".sheet-actions").hidden = false;
  update();
})();
