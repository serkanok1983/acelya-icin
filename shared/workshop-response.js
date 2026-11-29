(() => {
  "use strict";

  const keyPrefix = "acelya-atolye-v1:";
  const storageKey = (slug, anchor) => keyPrefix + slug + ":" + anchor;
  const revisionPrefix = "acelya-yol-yorumu-v1:";
  const revisionKey = (routeId, slug) => revisionPrefix + routeId + ":" + slug;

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
      if (event.key === null || event.key.startsWith(keyPrefix) || event.key.startsWith(revisionPrefix)) refresh();
    });
    window.addEventListener("pageshow", event => {
      if (event.persisted) refresh();
    });
  }

  function readRouteRevision(routeId, slug) {
    try {
      return localStorage.getItem(revisionKey(routeId, slug))?.trim() || null;
    } catch {
      return null;
    }
  }

  function showPreviousRevision(section, route, previous) {
    const slug = previous.items[0];
    const aside = document.createElement("aside");
    aside.dataset.routePrevious = "";
    aside.setAttribute("aria-label", "Önceki duraktaki yol yorumun");
    const label = document.createElement("strong");
    label.textContent = "Önceki duraktaki yol yorumun";
    const quote = document.createElement("blockquote");
    const missing = document.createElement("p");
    missing.textContent = "Önceki durakta henüz bir yol yorumu kaydetmedin.";
    const link = document.createElement("a");
    link.href = window.ACELYA_YOLLAR.lessonHref(slug, route);
    link.textContent = previous.title;
    aside.append(label, quote, missing, link);
    section.querySelector("form").before(aside);

    function refresh() {
      const text = readRouteRevision(route.id, slug);
      quote.textContent = text || "";
      quote.hidden = !text;
      missing.hidden = Boolean(text);
    }
    refresh();
    subscribe(refresh);
  }

  function mountRouteRevision(section, route, position) {
    const stage = route.stages[position];
    const slug = stage.items[0];
    const previous = route.stages[position - 1];
    const workshop = section.querySelector("form");
    if (previous) showPreviousRevision(section, route, previous);

    const form = document.createElement("form");
    form.dataset.routeRevision = "";
    const heading = document.createElement("h3");
    heading.textContent = "Yol yorumun";
    heading.id = section.id + "-yol-baslik";
    form.setAttribute("aria-labelledby", heading.id);
    const prompt = document.createElement("label");
    prompt.textContent = stage.revision;
    const input = document.createElement("textarea");
    input.id = section.id + "-yol-yorumu";
    input.rows = 3;
    input.required = true;
    prompt.htmlFor = input.id;
    const seed = document.createElement("button");
    seed.type = "button";
    seed.dataset.routeSeed = "";
    seed.className = "app-btn-ghost";
    seed.textContent = previous ? "Önceki yorumumla başla" : "Gerekçemle başla";
    const save = document.createElement("button");
    save.type = "submit";
    save.className = "app-btn-primary";
    save.textContent = "Yol yorumumu kaydet";
    const status = document.createElement("p");
    status.className = "workshop-storage";
    status.setAttribute("role", "status");
    let saved = readRouteRevision(route.id, slug);
    input.value = saved || "";
    form.append(heading, prompt, seed, input, save, status);
    const extra = section.querySelector("[data-after-comparison]");
    extra.insertBefore(form, extra.querySelector(":scope > .app-route"));

    function sourceText() {
      if (previous) return readRouteRevision(route.id, previous.items[0]);
      return workshop.elements.namedItem(stage.revisionSeed)?.value.trim();
    }
    function updateSeed() {
      seed.hidden = Boolean(input.value) || !sourceText();
    }
    function updateDraft() {
      input.setCustomValidity("");
      let message = saved ? "Yol yorumun bu tarayıcıda kayıtlı." : "Yol yorumun bu tarayıcıda saklanır.";
      if (input.value !== (saved || "")) message = "Bu değişikliği henüz kaydetmedin.";
      if (status.textContent !== message) status.textContent = message;
      updateSeed();
    }
    updateDraft();
    workshop.addEventListener("submit", updateSeed);
    input.addEventListener("input", updateDraft);
    seed.addEventListener("click", () => {
      const text = sourceText();
      if (text && !input.value) {
        input.value = text;
        updateDraft();
        input.focus();
      } else {
        updateSeed();
      }
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) {
        input.setCustomValidity("Yol yorumunu yazıp yeniden dene.");
        input.reportValidity();
        return;
      }
      try {
        localStorage.setItem(revisionKey(route.id, slug), text);
        saved = text;
        input.value = text;
        status.textContent = "Yol yorumun bu tarayıcıya kaydedildi.";
      } catch {
        status.textContent = "Tarayıcın kalıcı kayda izin vermiyor. Yol yorumunu bu sayfa açıkken kullanabilirsin.";
      }
    });
    subscribe(() => {
      const latest = readRouteRevision(route.id, slug);
      if (latest !== saved) {
        if (input.value === (saved || "")) {
          input.value = latest || "";
          input.setCustomValidity("");
          status.textContent = latest ? "Kayıtlı yol yorumun güncellendi." : "Bu duraktaki yol yorumu kaydın silindi.";
        } else {
          status.textContent = "Diğer sekmedeki kayıt değişti. Burada yazdığın yorumu kaydedebilirsin.";
        }
        saved = latest;
      }
      updateSeed();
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

  window.AcelyaWorkshopResponse = Object.freeze({ mount, readSaved, subscribe, mountRouteRevision, readRouteRevision });
})();
