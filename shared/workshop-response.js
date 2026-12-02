(() => {
  "use strict";

  const keyPrefix = "acelya-atolye-v1:";
  const storageKey = (slug, anchor) => keyPrefix + slug + ":" + anchor;
  const revisionPrefix = "acelya-yol-yorumu-v1:";
  const revisionKey = (routeId, slug) => revisionPrefix + routeId + ":" + slug;
  const transferPrefix = "acelya-yol-aktarim-v1:";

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
      if (event.key === null || [keyPrefix, revisionPrefix, transferPrefix].some(prefix => event.key.startsWith(prefix))) refresh();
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

  function readTransfer(routeId) {
    try {
      return parseSaved(localStorage.getItem(transferPrefix + routeId), ["yorum", "kanit"]);
    } catch {
      return null;
    }
  }

  function mountTransfer(section, route) {
    const task = route.transfer;
    const box = document.createElement("details");
    box.className = "route-transfer";
    box.id = "yol-sonu-ornegi";
    box.innerHTML = `<summary></summary><p class="transfer-prompt"></p>
      <form data-route-transfer>
        <label for="aktarim-yorum">Bu örnekten hangi sonucu çıkarıyorsun?</label>
        <textarea id="aktarim-yorum" name="yorum" rows="3" required></textarea>
        <label for="aktarim-kanit">Hangi ayrıntıya dayandın? Yorumunu sınamak için hangi ek kanıtı arardın?</label>
        <textarea id="aktarim-kanit" name="kanit" rows="3" required></textarea>
        <button type="submit" class="app-btn-primary">Yanıtımı kaydet ve karşılaştır</button>
        <p role="status" class="workshop-storage"></p>
      </form>
      <section class="transfer-feedback" hidden><h3 tabindex="-1">Kanıtla karşılaştır</h3><p></p></section>
      <p><a class="transfer-notebook">Yorumlarımı defterimde aç</a></p>`;
    const summary = box.querySelector("summary");
    summary.textContent = "Yeni örnek · " + task.title;
    box.querySelector(".transfer-prompt").textContent = task.prompt;
    box.querySelector(".transfer-notebook").href = "defterim.html#yol-" + route.id;
    const form = box.querySelector("form");
    if (task.images) {
      const figures = document.createElement("div");
      figures.className = "workshop-materials";
      for (const photo of task.images) {
        const figure = document.createElement("figure");
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.alt;
        img.width = 840;
        img.height = 560;
        img.loading = "lazy";
        const caption = document.createElement("figcaption");
        caption.textContent = photo.caption;
        figure.append(img, caption);
        figures.append(figure);
      }
      form.before(figures);
    }
    const fields = Array.from(form.querySelectorAll("textarea"));
    const status = form.querySelector('[role="status"]');
    const feedback = box.querySelector(".transfer-feedback");
    feedback.querySelector("p").textContent = task.feedback;
    let saved = readTransfer(route.id);
    function showRecord(record) {
      for (const field of fields) field.value = record?.[field.name] || "";
      feedback.hidden = !record;
      status.textContent = record ? "Örneğe yanıtın bu tarayıcıda kayıtlı." : "Yanıtın bu tarayıcıda saklanır.";
    }
    showRecord(saved);
    form.addEventListener("input", event => {
      event.target.setCustomValidity("");
      feedback.hidden = true;
      status.textContent = "Yanıtını kaydedince örnek çözümlemeyi okuyabilirsin.";
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const record = {};
      for (const field of fields) {
        record[field.name] = field.value.trim();
        if (!record[field.name]) {
          field.setCustomValidity("Bu alanı kendi sözlerinle doldur.");
          field.reportValidity();
          return;
        }
      }
      try {
        localStorage.setItem(transferPrefix + route.id, JSON.stringify(record));
        saved = record;
        showRecord(record);
      } catch {
        status.textContent = "Tarayıcı kayda izin vermedi. Yanıtını bu sayfada karşılaştırabilirsin.";
        feedback.hidden = false;
      }
      feedback.querySelector("h3").focus();
    });
    subscribe(() => {
      const latest = readTransfer(route.id);
      if (fields.every(field => latest?.[field.name] === saved?.[field.name])) return;
      if (fields.every(field => field.value === (saved?.[field.name] || ""))) showRecord(latest);
      else status.textContent = "Başka bir sekmede kayıt değişti. Buradaki yanıtını kaydedebilirsin.";
      saved = latest;
    });
    section.querySelector("[data-route-after]").after(box);
    function openFromLink() {
      if (location.hash !== "#" + box.id) return;
      box.open = true;
      summary.focus({ preventScroll: true });
      box.scrollIntoView({ block: "start" });
    }
    window.addEventListener("hashchange", openFromLink);
    openFromLink();
    return box;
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
      aside.hidden = !text && Boolean(previous.recall);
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
    // Dersin kendi sonuçları tablo, düğme satırı veya tek paragraf olabilir.
    const routeAfter = document.createElement("div");
    routeAfter.dataset.routeAfter = "";
    routeAfter.hidden = extra.hidden;
    routeAfter.append(form);
    extra.after(routeAfter);

    function sourceText() {
      if (previous) {
        const slug = previous.items[0];
        const revision = readRouteRevision(route.id, slug);
        if (revision || !previous.recall) return revision;
        const anchor = window.ACELYA_CATALOG[slug].workshop.anchor;
        return readSaved(slug, anchor, previous.answerFields)?.[previous.recall.field];
      }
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
    const notebook = document.createElement("a");
    notebook.href = "defterim.html#kayit-" + encodeURIComponent(document.body.dataset.page);
    notebook.textContent = "Defterimde aç";
    notebook.className = "workshop-notebook-link";
    comparison.append(title, columns, edit, notebook);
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
      const evidence = compare(answers);
      columns.replaceChildren(rows(own), rows(evidence));
      form.hidden = true;
      comparison.hidden = false;
      if (extra) extra.hidden = false;
      const routeAfter = section.querySelector("[data-route-after]");
      if (routeAfter) routeAfter.hidden = false;
      return { own, evidence };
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
      const result = show(answers);
      try {
        localStorage.setItem(key, JSON.stringify(answers));
        window.AcelyaNotebookRecords.remember(document.body.dataset.page, result.own, result.evidence);
        note.textContent = "Yanıtın bu tarayıcıya kaydedildi.";
      } catch {
        note.textContent = storageUnavailable;
      }
      title.focus();
    });
    edit.addEventListener("click", () => {
      comparison.hidden = true;
      if (extra) extra.hidden = true;
      const routeAfter = section.querySelector("[data-route-after]");
      if (routeAfter) routeAfter.hidden = true;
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
          const result = show(Object.fromEntries(fields.map(field => [field.name, field.value])));
          window.AcelyaNotebookRecords.remember(document.body.dataset.page, result.own, result.evidence, true);
        } else {
          form.reset();
        }
      }
    }
    form.dataset.ready = "";
  }

  window.AcelyaWorkshopResponse = Object.freeze({ mount, readSaved, subscribe, mountRouteRevision, readRouteRevision, mountTransfer, readTransfer });
})();
