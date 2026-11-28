(() => {
  "use strict";

  const keyPrefix = "acelya-atolye-v1:";
  const storageKey = (slug, anchor) => keyPrefix + slug + ":" + anchor;

  function parseSaved(raw, names) {
    const answers = JSON.parse(raw);
    if (!answers || typeof answers !== "object" || Array.isArray(answers)) return null;
    return names.every(name => typeof answers[name] === "string" && answers[name].trim()) ? answers : null;
  }

  function readSaved(slug, anchor, names) {
    try {
      return parseSaved(localStorage.getItem(storageKey(slug, anchor)), names);
    } catch {
      return null;
    }
  }

  function subscribe(refresh) {
    window.addEventListener("storage", event => {
      if (event.key === null || event.key.startsWith(keyPrefix)) refresh();
    });
    window.addEventListener("pageshow", event => {
      if (event.persisted) refresh();
    });
  }

  function mount(section, { compare }) {
    const form = section.querySelector("form");
    const fields = Array.from(form.querySelectorAll("[data-answer-label]"));
    const extra = section.querySelector("[data-after-comparison]");
    const key = storageKey(document.body.dataset.page, section.id);

    const note = document.createElement("p");
    note.className = "workshop-storage";
    note.setAttribute("role", "status");
    note.textContent = "Kaydettiğin yanıt bu tarayıcıda saklanır.";
    const comparison = document.createElement("div");
    comparison.className = "workshop-comparison";
    comparison.hidden = true;
    const title = document.createElement("h3");
    title.textContent = "Yanıtın ve karşılaştırma";
    title.tabIndex = -1;
    const columns = document.createElement("div");
    columns.className = "workshop-columns";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "app-btn-ghost";
    edit.textContent = "Yanıtımı düzenle";
    comparison.append(title, columns, edit);
    form.after(comparison);
    section.append(note);

    function rows(items) {
      const list = document.createElement("dl");
      for (const { label, text } of items) {
        const term = document.createElement("dt");
        term.textContent = label;
        const value = document.createElement("dd");
        value.textContent = text;
        list.append(term, value);
      }
      return list;
    }

    function show(answers) {
      const own = fields.map(field => ({
        label: field.dataset.answerLabel,
        text: field.tagName === "SELECT" ? field.selectedOptions[0].text : answers[field.name],
      }));
      columns.replaceChildren(rows(own), rows(compare(answers)));
      form.hidden = true;
      comparison.hidden = false;
      if (extra) extra.hidden = false;
    }

    const storageUnavailable = "Tarayıcın kalıcı kayda izin vermiyor. Yanıtını bu sayfa açıkken karşılaştırabilirsin.";
    let saved;
    try {
      saved = localStorage.getItem(key);
    } catch {
      note.textContent = storageUnavailable;
    }
    for (const field of fields) {
      field.addEventListener("input", () => field.setCustomValidity(""));
    }
    form.addEventListener("submit", event => {
      event.preventDefault();
      const answers = {};
      for (const field of fields) {
        const value = field.value.trim();
        if (field.required && !value) {
          field.setCustomValidity("Yanıtını yazıp yeniden dene.");
          field.reportValidity();
          return;
        }
        answers[field.name] = value;
      }
      show(answers);
      try {
        localStorage.setItem(key, JSON.stringify(answers));
        note.textContent = "Yanıtın bu tarayıcıya kaydedildi.";
      } catch {
        note.textContent = storageUnavailable;
      }
      title.focus();
    });
    edit.addEventListener("click", () => {
      comparison.hidden = true;
      if (extra) extra.hidden = true;
      form.hidden = false;
      fields[0].focus();
    });

    if (saved) {
      let answers;
      try { answers = parseSaved(saved, fields.filter(field => field.required).map(field => field.name)); } catch { /* Hasarlı bir kayıtta yeni bir yanıt girilebilir. */ }
      if (answers && fields.every(field => typeof answers[field.name] === "string")) {
        for (const field of fields) field.value = answers[field.name].trim();
        const valid = fields.every(field => field.validity.valid &&
          !(field.maxLength >= 0 && field.value.length > field.maxLength));
        if (valid) {
          show(Object.fromEntries(fields.map(field => [field.name, field.value])));
        } else {
          form.reset();
        }
      }
    }
    form.dataset.ready = "";
  }

  window.AcelyaWorkshopResponse = Object.freeze({ mount, readSaved, subscribe });
})();
