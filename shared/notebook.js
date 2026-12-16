(() => {
  "use strict";
  const catalog = window.ACELYA_CATALOG;
  const routes = window.ACELYA_YOLLAR;
  const response = window.AcelyaWorkshopResponse;
  const entries = document.getElementById("notebook-entries");
  const status = document.getElementById("notebook-summary");
  const noteKey = slug => "acelya-defter-yorum-v1:" + slug;
  const drafts = new Map();
  const roundSelections = new Map();
  const roundPanels = new Map();
  const pairDrafts = new Map();
  const pendingPairs = new Set();
  const showingCurrent = new Set();
  const revisionSelections = new Map();
  const preparePair = new WeakMap();
  let lastSavedPair;

  function node(tag, text, className) {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  }
  function link(text, href) {
    const a = node("a", text);
    a.href = href;
    return a;
  }
  function record(id, title) {
    const el = node("details", undefined, "notebook-entry");
    el.id = id;
    el.append(node("summary", title));
    return el;
  }
  function panel(title, rows) {
    const box = node("section", undefined, "notebook-panel");
    box.append(node("h3", title));
    const list = node("dl");
    for (const row of rows || []) {
      if (typeof row?.text === "string") list.append(node("dt", row.label), node("dd", row.text));
    }
    box.append(list);
    return box;
  }
  function readPilot(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function readWorkshop(slug, workshop) {
    if (slug === "sarkac") {
      const trial = readPilot("acelya-sarkac-tahmin-v1");
      if (!Number.isFinite(trial?.guess) || trial.guess <= 0) return null;
      return window.AcelyaNotebookRecords.pendulumReading(trial);
    }
    if (slug === "film-cozumleme-atolyesi") {
      const note = readPilot("acelya-frankenstein-ayna-v1");
      const fields = [["ayna", "İlk ayna sahnesi"], ["son", "Son ayna sahnesi"], ["yorum", "Aynanın işlevi"]];
      if (!fields.every(([key]) => typeof note?.[key] === "string" && note[key].trim())) return null;
      return { own: fields.map(([key, label]) => ({ label, text: note[key] })) };
    }
    const fields = Object.entries(workshop.fields || {});
    const saved = response.readSaved(slug, workshop.anchor, fields.map(([key]) => key));
    if (!saved || !fields.length) return null;
    return { own: fields.map(([key, field]) => ({ label: field.label,
      text: field.options?.[saved[key]] || saved[key] })) };
  }
  function readNote(slug) {
    try { return localStorage.getItem(noteKey(slug)) || ""; } catch { return ""; }
  }
  function reflection(slug) {
    const form = node("form");
    const label = node("label", "Hangi kanıt fikrini değiştirdi ya da güçlendirdi?");
    const input = node("textarea");
    input.id = "yorum-" + slug;
    input.required = true;
    input.value = drafts.get(slug) ?? readNote(slug);
    label.htmlFor = input.id;
    const submit = node("button", "Son yorumumu kaydet", "app-btn-ghost");
    const message = node("p");
    message.setAttribute("role", "status");
    if (readNote(slug)) message.textContent = "Son yorumun kayıtlı.";
    input.addEventListener("input", () => {
      drafts.set(slug, input.value);
      input.setCustomValidity("");
      message.textContent = "Yorumunu kaydedebilirsin.";
    });
    form.append(label, input, submit, message);
    form.addEventListener("submit", event => {
      event.preventDefault();
      const value = input.value.trim();
      if (!value) {
        input.setCustomValidity("Yorumunu yaz.");
        input.reportValidity();
        return;
      }
      try {
        localStorage.setItem(noteKey(slug), value);
        input.value = value;
        drafts.delete(slug);
        message.textContent = "Son yorumun bu tarayıcıya kaydedildi.";
      } catch { message.textContent = "Tarayıcı kayda izin vermedi. Yazdığın yorum bu sayfada açık."; }
    });
    return form;
  }
  function workshopEntry(slug, info, saved) {
    const workshop = info.workshop;
    const snapshot = window.AcelyaNotebookRecords.read(slug);
    const first = snapshot?.first;
    const captured = snapshot?.current;
    const sameText = (a, b) => a?.length === b?.length && a.every((row, index) => row.text === b[index].text);
    // Eski sürüm açık başka bir sekme yalnızca atölyenin asıl kayıt anahtarını günceller.
    const fromOlderTab = captured && (!sameText(captured.own, saved.own) ||
      (slug === "sarkac" && !sameText(captured.evidence, saved.evidence)));
    const latest = fromOlderTab ? saved : captured;
    const box = record("kayit-" + slug, workshop.title);
    const columns = node("div", undefined, "notebook-columns");
    columns.append(panel(first && !snapshot.restored ? "İlk yanıtım" : "İlk saklanan yanıtım", first?.own || saved.own));
    const repeatedTrial = first && slug === "sarkac" && (snapshot.repeatedTrial || !sameText(first.own, latest.own) ||
      (fromOlderTab && saved.evidence.length < first.evidence.length));
    const edited = first && latest && (repeatedTrial || !sameText(first.own, latest.own));
    const evidence = first && (edited || !fromOlderTab) ? first.evidence : saved.evidence;
    const href = slug + ".html#" + workshop.anchor;
    if (evidence?.length) columns.append(panel("Karşılaştırdığım kanıt", evidence));
    else {
      const box = node("section", undefined, "notebook-panel");
      box.append(node("h3", "Karşılaştırdığım kanıt"));
      if (slug === "sarkac") box.append(node("p", "Bu denemede ölçüm kaydedilmedi."));
      else box.append(link("Atölyedeki karşılaştırmayı aç", href));
      columns.append(box);
    }
    box.append(columns);
    if (edited) {
      const comparison = node("div", undefined, "notebook-columns");
      comparison.append(panel(repeatedTrial ? "Son denemedeki tahminim" : "Düzenlediğim yanıt", latest.own));
      if (latest.evidence?.length && (repeatedTrial || JSON.stringify(evidence) !== JSON.stringify(latest.evidence))) {
        comparison.append(panel("Yeni yanıtın karşılaştırması", latest.evidence));
      } else if (fromOlderTab && !latest.evidence) {
        comparison.append(link("Düzenlediğim yanıtın karşılaştırmasını aç", href));
      }
      box.append(comparison);
    }
    box.append(reflection(slug), link(info.title + " atölyesine dön", href));
    return box;
  }
  function routeEntry(route) {
    const comments = route.stages.map(stage => response.readRouteRevision(route.id, stage.items[0]));
    const transfer = response.readTransfer(route.id);
    if (!transfer && !comments.some(Boolean)) return null;
    const card = record("yol-" + route.id, route.title);
    const stages = node("ol");
    route.stages.forEach((stage, i) => {
      const slug = stage.items[0];
      const li = node("li");
      li.append(link(stage.title, routes.lessonHref(slug, route)));
      if (comments[i]) li.append(node("blockquote", comments[i]));
      stages.append(li);
    });
    card.append(stages);
    if (transfer) {
      card.append(panel(route.transfer.title, [
        { label: "Yeni örnek", text: route.transfer.prompt },
        { label: "Yeni örnekteki yorumum", text: transfer.yorum }, { label: "Dayanağım", text: transfer.kanit },
        { label: "Karşılaştırma", text: route.transfer.feedback },
      ]));
      const final = route.stages.at(-1).items[0];
      card.append(link("Yeni örnekteki yanıtıma dön", routes.lessonHref(final, route).split("#")[0] + "#yol-sonu-ornegi"));
    }
    card.append(link("Yolun duraklarını aç", "ogrenme-yollari.html#" + route.id));
    return card;
  }
  function trialRows(trial, showEmpty = false) {
    const rows = [
      { label: "Tahminim", text: trial.answer },
      { label: "Animasyondaki sonuç", text: trial.observation },
    ];
    if (trial.reflection?.trim() || showEmpty) {
      rows.push({ label: "Kendi gözlemim", text: trial.reflection?.trim() ? trial.reflection : "Bu denemede kişisel gözlem kaydedilmedi." });
    }
    return rows;
  }
  function comparisonBody(card, current, lessonEntries) {
    const { slug, id, note } = current;
    const store = window.AcelyaComparisonNotes;
    const change = store.readChange?.(slug, id);
    const previous = change
      ? { slug, id: change.previous.id, note: change.previous }
      : store.previous?.(current, lessonEntries);
    const history = previous && window.AcelyaHistoryView?.create(slug, previous, current, change);
    if (history) card.append(history);
    if (!history || (change && (change.current.conclusion !== note.conclusion || change.current.evidence !== note.evidence))) {
      card.append(panel("Karşılaştırma yorumum", [
        { label: "Vardığım sonuç", text: note.conclusion },
        { label: "Dayandığım gözlem", text: note.evidence },
      ]));
    }
    const columns = node("div", undefined, "notebook-columns");
    for (const trial of note.trials) columns.append(panel(trial.condition, trialRows(trial)));
    card.append(columns, link("Dersin görsel anlatımına dön", slug + ".html#gorsel-anlatim"));
  }
  function comparisonEntry(current, lessonEntries, number, open) {
    const characters = Array.from(current.note.conclusion.trim().replace(/\s+/g, " "));
    const preview = characters.length > 80 ? characters.slice(0, 80).join("") + "…" : characters.join("");
    const card = record(current.slug + "-" + current.id, number + ". tur · " + preview);
    card.classList.add("notebook-comparison");
    // Açık kartın düzenleme alanı odağı geri yüklemeden önce hazır olmalı.
    if (open.has(card.id)) {
      comparisonBody(card, current, lessonEntries);
      card.open = true;
    } else {
      const fill = () => {
        if (!card.open) return;
        card.removeEventListener("toggle", fill);
        comparisonBody(card, current, lessonEntries);
      };
      card.addEventListener("toggle", fill);
    }
    return card;
  }
  function roundColumn(entry, number) {
    const column = node("section", undefined, "round-column");
    column.dataset.roundId = entry.id;
    const comment = node("dl");
    comment.append(node("dt", "Vardığım sonuç"), node("dd", entry.note.conclusion),
      node("dt", "Dayandığım gözlem"), node("dd", entry.note.evidence));
    column.append(node("h5", number + ". tur"), comment);
    for (const trial of entry.note.trials) {
      const section = node("section", undefined, "round-trial");
      section.dataset.condition = trial.condition;
      const list = node("dl");
      for (const row of trialRows(trial, true)) list.append(node("dt", row.label), node("dd", row.text));
      section.append(node("h6", trial.condition), list);
      column.append(section);
    }
    return column;
  }
  function pairTarget(slug, id) { return "tur-notu-" + slug + "-" + id; }
  function selectControl(title, name, id, output, options) {
    const label = node("label", title);
    const select = node("select");
    select.id = id;
    select.name = name;
    label.htmlFor = id;
    select.setAttribute("aria-controls", output.id);
    for (const [value, title] of options) {
      const option = node("option", title);
      option.value = value;
      select.append(option);
    }
    label.append(select);
    return { label, select };
  }
  function selectSide(pair, index, value) {
    const other = 1 - index;
    if (value === pair[other]) pair[other] = pair[index];
    pair[index] = value;
  }
  function pairForm(slug, rounds, saved, archive = false) {
    const store = window.AcelyaComparisonNotes;
    return readingForm({
      key: pairTarget(slug, store.pairId(rounds[0].id, rounds[1].id)),
      sources: rounds, saved, archive,
      onInput: () => { if (!archive) roundSelections.set(slug, rounds.map(round => round.id)); },
      save: (sources, text, evidence, expected) => store.savePair(slug, sources, text, evidence, expected),
    });
  }
  function explanationTarget(cardId, a, b) {
    return "surum-aciklamasi-" + cardId + "-" + Math.min(a, b) + "--" + Math.max(a, b);
  }
  function explanationForm(pair, versions, saved, archive = false) {
    const [a, b] = versions.map(v => v.savedAt);
    return readingForm({
      key: explanationTarget(pairTarget(pair.slug, pair.id), a, b),
      sources: versions, saved, archive, explanation: true,
      save: (_sources, text, evidence, expected) =>
        window.AcelyaComparisonNotes.saveRevisionExplanation(pair.slug, pair.id, a, b, text, evidence, expected),
    });
  }
  function readingForm({ key, sources, saved, archive, explanation = false, onInput, save }) {
    const draft = pairDrafts.get(key);
    const expected = draft ? draft.expected : saved;
    const form = node("form", undefined, explanation ? "explanation-form" : "pair-note-form");
    const prefix = (archive ? "arsiv-" : "secim-") + key;
    const fields = [
      ["change", explanation ? "Bu iki not sürümü arasında fikrin nasıl değişti?" : "Bu iki tur arasında fikrin nasıl değişti?", draft?.text ?? saved?.text],
      ["evidence", explanation ? "Hangi gözlem bu değişimde etkili oldu?" : "Bu yorumunu hangi gözleme dayandırıyorsun?", draft?.evidence ?? saved?.evidence],
    ];
    for (const [name, title, value] of fields) {
      const label = node("label", title);
      const input = node("textarea");
      input.name = name;
      input.id = prefix + "-" + name;
      input.required = true;
      input.rows = 3;
      input.value = value || "";
      label.htmlFor = input.id;
      form.append(label, input);
    }
    const object = explanation ? "Sürüm açıklamamı" : "Karşılaştırma notumu";
    const submit = node("button", object + (saved ? " güncelle" : " kaydet"), "app-btn-ghost");
    submit.type = "submit";
    submit.id = prefix + "-kaydet";
    const message = node("p", undefined, "pair-status");
    message.setAttribute("role", "status");
    form.append(submit, message);
    if (saved && !archive) {
      const go = link(explanation ? "Kayıtlı açıklamamı aç" : "Kayıtlı notumu aç", "#" + key);
      go.id = prefix + "-baglanti";
      go.addEventListener("click", () => { if (location.hash === go.hash) openLinkedRecord(); });
      form.append(go);
    }
    function conflict() {
      message.textContent = (explanation ? "Bu açıklama" : "Bu not") + " başka bir sekmede değişti. Yazdığın taslak burada duruyor.";
      if (form.querySelector(".pair-reload")) return;
      const reload = node("button", "Taslağı bırakıp güncel kaydı yükle", "app-btn-ghost pair-reload");
      reload.type = "button";
      reload.addEventListener("click", () => {
        pairDrafts.delete(key);
        render();
        document.getElementById(prefix + "-change")?.focus();
      });
      form.append(reload);
    }
    if (draft && (draft.problem === "conflict" || expected?.savedAt !== saved?.savedAt || expected?.text !== saved?.text || expected?.evidence !== saved?.evidence)) conflict();
    else if (draft?.problem === "storage") message.textContent = (explanation ? "Açıklaman" : "Notun") + " kaydedilemedi. Yazdığın metinler bu sayfada duruyor.";
    else if (lastSavedPair === key) message.textContent = explanation ? "Açıklaman bu iki sürümle birlikte kaydedildi." : "Notun bu iki turla birlikte kaydedildi.";
    submit.setAttribute("aria-disabled", String(pendingPairs.has(key)));
    const remember = () => {
      const data = { text: form.elements.change.value, evidence: form.elements.evidence.value,
        sources: draft?.sources || sources, expected };
      pairDrafts.set(key, data);
      return data;
    };
    form.addEventListener("input", event => {
      event.target.setCustomValidity("");
      lastSavedPair = null;
      if (!form.querySelector(".pair-reload")) message.textContent = "";
      remember();
      onInput?.();
    });
    form.addEventListener("submit", async event => {
      event.preventDefault();
      if (pendingPairs.has(key)) return;
      const data = remember();
      for (const input of [form.elements.change, form.elements.evidence]) {
        if (!input.value.trim()) {
          input.setCustomValidity("Bu alanı doldur.");
          input.reportValidity();
          return;
        }
      }
      let result;
      pendingPairs.add(key);
      submit.setAttribute("aria-disabled", "true");
      try {
        result = await save(data.sources, data.text.trim(), data.evidence.trim(), expected);
      } catch (error) {
        const retained = pairDrafts.get(key);
        if (retained) retained.problem = error.name === "PairConflictError" ? "conflict" : "storage";
        pendingPairs.delete(key);
        render();
        return;
      }
      pendingPairs.delete(key);
      const latest = pairDrafts.get(key);
      if (latest === data) pairDrafts.delete(key);
      else if (latest) latest.expected = result;
      lastSavedPair = key;
      render();
    });
    return form;
  }
  function revisionColumn(version) {
    const column = node("section", undefined, "revision-column");
    column.dataset.savedAt = String(version.savedAt);
    const note = node("dl");
    note.append(node("dt", "Fikrimdeki değişim"), node("dd", version.text),
      node("dt", "Dayandığım gözlem"), node("dd", version.evidence));
    column.append(node("h5", version.number + ". sürüm"), note);
    return column;
  }
  function revisionPicker(savedPair, open) {
    const { slug, id, revisions } = savedPair;
    const cardId = pairTarget(slug, id);
    const picker = node("details", undefined, "revision-picker");
    picker.id = "surumler-" + cardId;
    const summary = node("summary", "Not sürümlerini karşılaştır");
    summary.id = "ac-" + picker.id;
    picker.append(summary);
    const fill = () => {
      if (!picker.open || picker.childElementCount > 1) return;
      const byId = new Map(revisions.map((revision, i) => [String(revision.savedAt), { ...revision, number: i + 1 }]));
      const options = [...byId].map(([id, { number }]) => [id, number + ". sürüm"]);
      const last = revisionSelections.get(cardId);
      const pair = last?.every(id => byId.has(id)) ? last.slice() : options.slice(-2).map(([id]) => id);
      revisionSelections.set(cardId, pair);
      const controls = node("div", undefined, "round-controls revision-controls");
      const columns = node("div", undefined, "revision-columns");
      columns.id = "sutunlar-" + picker.id;
      const message = node("span", undefined, "visually-hidden");
      message.setAttribute("role", "status");
      const selects = [];
      const editor = node("div", undefined, "explanation-editor");
      const show = () => {
        const store = window.AcelyaComparisonNotes;
        const saved = store.readRevisionExplanation?.(slug, id, ...pair);
        const draft = pairDrafts.get(explanationTarget(cardId, ...pair));
        const versions = draft?.sources || saved?.versions || pair.map(key => byId.get(key));
        const shown = pair.map((key, i) => {
          selects[i].value = key;
          return versions.find(v => String(v.savedAt) === key);
        });
        columns.replaceChildren(...shown.map(revisionColumn));
        editor.replaceChildren();
        if (store.saveRevisionExplanation) editor.append(explanationForm(savedPair, shown, saved));
      };
      for (const [index, title] of ["Soldaki sürüm", "Sağdaki sürüm"].entries()) {
        const name = index ? "rightRevision" : "leftRevision";
        const { label, select } = selectControl(title, name, name + "-" + cardId, columns, options);
        select.addEventListener("change", () => {
          selectSide(pair, index, select.value);
          show();
          message.textContent = "Solda " + byId.get(pair[0]).number + ". sürüm, sağda " + byId.get(pair[1]).number + ". sürüm gösteriliyor.";
        });
        selects.push(select);
        controls.append(label);
      }
      show();
      picker.append(controls, message, columns, editor);
    };
    picker.open = open.has(picker.id);
    fill();
    picker.addEventListener("toggle", fill);
    return picker;
  }
  function explanationArchive(savedPair, records, open) {
    const cardId = pairTarget(savedPair.slug, savedPair.id);
    const archive = node("section", undefined, "revision-explanations");
    const heading = node("h5", "Sürüm açıklamalarım");
    heading.id = "aciklamalar-" + cardId;
    archive.setAttribute("aria-labelledby", heading.id);
    archive.append(heading);
    for (const saved of records) {
      const ids = saved.versions.map(v => String(v.savedAt));
      const title = saved.versions.map(v => v.number + ". sürüm").join(" ve ");
      const text = Array.from(saved.text.trim().replace(/\s+/g, " "));
      const card = record(explanationTarget(cardId, ...ids), title + " · " + text.slice(0, 72).join("") + (text.length > 72 ? "…" : ""));
      card.classList.add("explanation-record");
      card.dataset.explanationId = saved.id;
      const fill = () => {
        if (!card.open || card.childElementCount > 1) return;
        const reading = node("dl", undefined, "explanation-reading");
        reading.append(node("dt", "Fikrimdeki değişim"), node("dd", saved.text),
          node("dt", "Etkili olan gözlem"), node("dd", saved.evidence));
        const columns = node("div", undefined, "revision-columns");
        columns.append(...saved.versions.map(revisionColumn));
        card.append(reading, columns);
        if (ids.every(key => savedPair.revisions?.some(version => String(version.savedAt) === key))) {
          const edit = node("button", "Bu açıklamayı düzenle", "app-btn-ghost explanation-edit");
          edit.type = "button";
          edit.addEventListener("click", () => {
            revisionSelections.set(cardId, ids);
            card.closest(".pair-record").querySelector(".revision-picker").open = true;
            render();
            document.getElementById("secim-" + card.id + "-change")?.focus();
          });
          card.append(edit);
        } else {
          card.append(explanationForm(savedPair, saved.versions, saved, true));
        }
      };
      card.open = open.has(card.id);
      fill();
      card.addEventListener("toggle", fill);
      archive.append(card);
    }
    return archive;
  }
  function pairRecord(saved, rounds, open) {
    const { slug, id } = saved;
    const title = saved.rounds.map(round => round.number + ". tur").join(" ve ");
    const preview = Array.from(saved.text.trim().replace(/\s+/g, " "));
    const card = record(pairTarget(slug, id), title + " · " + preview.slice(0, 72).join("") + (preview.length > 72 ? "…" : ""));
    card.classList.add("pair-record");
    card.dataset.pairId = id;
    const fill = () => {
      if (card.childElementCount > 1) return;
      const reading = node("dl", undefined, "pair-reading");
      reading.append(node("dt", "Fikrimdeki değişim"), node("dd", saved.text), node("dt", "Dayandığım gözlem"), node("dd", saved.evidence));
      const columns = node("div", undefined, "round-columns");
      columns.append(...saved.rounds.map(round => roundColumn(round, round.number)));
      card.append(reading);
      if (saved.revisions?.length > 1) card.append(revisionPicker(saved, open));
      const explanations = window.AcelyaComparisonNotes.listRevisionExplanations?.(slug, id) || [];
      if (explanations.length) card.append(explanationArchive(saved, explanations, open));
      card.append(columns);
      if (saved.rounds.every(original => rounds.some(round => round.id === original.id))) {
        const edit = node("button", "Bu notu düzenle", "app-btn-ghost pair-edit");
        edit.type = "button";
        edit.addEventListener("click", () => {
          showingCurrent.delete(card.id);
          roundSelections.set(slug, saved.rounds.map(round => round.id));
          card.closest(".lesson-history").querySelector(".round-picker").open = true;
          render();
          document.getElementById("secim-" + card.id + "-change")?.focus();
        });
        card.append(edit);
      } else {
        card.append(pairForm(slug, saved.rounds, saved, true));
      }
    };
    preparePair.set(card, fill);
    card.open = open.has(card.id);
    if (card.open) fill();
    card.addEventListener("toggle", () => { if (card.open) fill(); });
    return card;
  }
  function roundPickerBody(slug, rounds) {
    const controls = node("div", undefined, "round-controls");
    const columns = node("div", undefined, "round-columns");
    const announcement = node("p", undefined, "visually-hidden");
    announcement.setAttribute("role", "status");
    columns.id = "tur-sutunlari-" + slug;
    const byId = new Map(rounds.map((entry, index) => [entry.id, { ...entry, number: index + 1 }]));
    const saved = roundSelections.get(slug);
    const latest = rounds.slice(-2).map(entry => entry.id);
    const pair = saved?.map(id => byId.has(id) ? id : null) || latest.slice();
    if (!pair[0]) pair[0] = latest.find(id => id !== pair[1]);
    if (!pair[1]) pair[1] = latest[1] === pair[0] ? latest[0] : latest[1];
    if (saved) roundSelections.set(slug, pair.slice());
    const selects = [];
    const editor = node("div", undefined, "pair-editor");
    const version = node("div", undefined, "round-version");
    const context = node("p");
    const switchVersion = node("button", undefined, "app-btn-ghost");
    switchVersion.type = "button";
    switchVersion.id = "tur-surumu-" + slug;
    switchVersion.setAttribute("aria-controls", columns.id);
    version.append(context, switchVersion);
    const refresh = () => {
      const store = window.AcelyaComparisonNotes;
      const current = pair.map(id => byId.get(id));
      const saved = store.readPair?.(slug, ...pair);
      const key = store.pairId && pairTarget(slug, store.pairId(...pair));
      const draft = pairDrafts.get(key);
      const sources = draft?.sources || saved?.rounds || current;
      const original = pair.map(id => sources.find(round => round.id === id));
      const differs = original.some((round, i) => {
        const latest = current[i];
        return round.number !== latest.number || round.note.conclusion !== latest.note.conclusion ||
          round.note.evidence !== latest.note.evidence || round.note.trials.some((trial, j) =>
            ["condition", "answer", "observation", "reflection"].some(field => trial[field] !== latest.note.trials[j][field]));
      });
      const live = differs && showingCurrent.has(key);
      const shown = live ? current : original;
      version.hidden = !differs;
      context.textContent = live ? "Turların güncel hâli gösteriliyor." : "Turlar sonradan düzenlendi. Aşağıda notuna dayanak olan hâlleri var.";
      switchVersion.textContent = live ? "Notumun dayandığı turlara dön" : "Turların güncel hâlini gör";
      switchVersion.onclick = () => {
        if (live) showingCurrent.delete(key); else showingCurrent.add(key);
        refresh();
      };
      columns.replaceChildren(...pair.map((id, index) => {
        selects[index].value = id;
        return roundColumn(shown[index], shown[index].number);
      }));
      editor.replaceChildren();
      if (!live && store.savePair) {
        if (saved && !differs) editor.append(node("p", "Bu notla birlikte sakladığın iki tur yukarıda gösteriliyor.", "round-hint"));
        editor.append(pairForm(slug, shown, saved));
      }
    };
    const options = [...byId].map(([id, { number }]) => [id, number + ". tur"]);
    for (const [index, title] of ["Soldaki tur", "Sağdaki tur"].entries()) {
      const name = index ? "right" : "left";
      const { label, select } = selectControl(title, name, "tur-" + name + "-" + slug, columns, options);
      select.addEventListener("change", () => {
        selectSide(pair, index, select.value);
        roundSelections.set(slug, pair.slice());
        refresh();
        announcement.textContent = "Solda " + byId.get(pair[0]).number + ". tur, sağda " + byId.get(pair[1]).number + ". tur gösteriliyor.";
      });
      selects.push(select);
      controls.append(label);
    }
    refresh();
    const body = document.createDocumentFragment();
    body.append(controls, announcement, version, columns, editor);
    return body;
  }
  function roundPicker(slug, rounds, expanded) {
    const picker = node("details", undefined, "round-picker");
    picker.dataset.lesson = slug;
    const summary = node("summary");
    summary.id = "turlari-karsilastir-" + slug;
    summary.append(node("h4", "İki turu karşılaştır"));
    picker.append(summary);
    const fill = () => {
      if (picker.open && picker.childElementCount === 1) picker.append(roundPickerBody(slug, rounds));
    };
    picker.open = expanded;
    fill();
    picker.addEventListener("toggle", fill);
    return picker;
  }
  function lessonHistory(slug, rounds, open, defaultLesson, savedPairs) {
    const store = window.AcelyaComparisonNotes;
    // Eski uygulama dosyasını tutan çevrimdışı sekmelerde de defter kullanılabilir.
    rounds.sort(store.compareRounds || ((a, b) =>
      (a.note.createdAt ?? a.note.savedAt) - (b.note.createdAt ?? b.note.savedAt) || a.id.localeCompare(b.id)));
    const section = node("section", undefined, "lesson-history");
    section.dataset.lesson = slug;
    const heading = node("h3", catalog[slug].title);
    heading.id = "tur-gecmisi-" + slug;
    section.setAttribute("aria-labelledby", heading.id);
    const list = node("ol", undefined, "round-list");
    list.setAttribute("aria-label", heading.textContent + " tur geçmişi");
    list.setAttribute("role", "list");
    rounds.forEach((entry, index) => {
      const item = node("li");
      item.append(comparisonEntry(entry, rounds, index + 1, open));
      list.append(item);
    });
    section.append(heading);
    if (rounds.length) section.append(list);
    if (savedPairs.length) {
      const archive = node("section", undefined, "pair-notes");
      const title = node("h4", "Kaydettiğim karşılaştırmalar");
      title.id = "kayitli-karsilastirmalar-" + slug;
      archive.setAttribute("aria-labelledby", title.id);
      archive.append(title);
      for (const saved of savedPairs) archive.append(pairRecord(saved, rounds, open));
      section.append(archive);
    }
    if (rounds.length > 1) section.append(roundPicker(slug, rounds, roundPanels.get(slug) ?? (slug === defaultLesson)));
    else if (rounds.length === 1) section.append(node("p", "İkinci turu kaydettiğinde iki yorumunu burada karşılaştırabilirsin.", "round-hint"));
    return section;
  }
  function render() {
    // Başka sekmedeki kayıt bildirimi, yorumun bağlantısından sonra ulaşabilir.
    const targetId = location.hash.slice(1);
    const waitingForTarget = targetId && !document.getElementById(targetId);
    const active = document.activeElement;
    const focusedId = active?.id;
    const focusedCard = active?.closest("details")?.id;
    const selection = active instanceof HTMLTextAreaElement ? [active.selectionStart, active.selectionEnd] : null;
    const activeTop = active?.closest(".comment-history, .round-picker, .pair-record") ? active.getBoundingClientRect().top : null;
    const textScroll = active?.scrollTop;
    const open = new Set([...entries.querySelectorAll(".notebook-entry[open], .revision-picker[open]")].map(d => d.id));
    for (const picker of entries.querySelectorAll(".round-picker")) roundPanels.set(picker.dataset.lesson, picker.open);
    const sections = document.createDocumentFragment();
    const workshops = [];
    for (const [slug, info] of Object.entries(catalog)) {
      if (!info.workshop) continue;
      const saved = readWorkshop(slug, info.workshop);
      if (saved) workshops.push(workshopEntry(slug, info, saved));
    }
    const paths = routes.yollar.filter(route => route.question).map(routeEntry).filter(Boolean);
    const predictions = window.AcelyaExperimentNotes.list().filter(item => Object.hasOwn(catalog, item.slug))
      .sort((a, b) => catalog[a.slug].title.localeCompare(catalog[b.slug].title, "tr") || a.note.title.localeCompare(b.note.title, "tr"));
    const experiments = predictions.filter(item => !item.id.startsWith("gorsel-"));
    const scenes = predictions.filter(item => item.id.startsWith("gorsel-"));
    const comparisons = (window.AcelyaComparisonNotes?.list() || []).filter(item => Object.hasOwn(catalog, item.slug))
      .sort((a, b) => b.note.savedAt - a.note.savedAt);
    const pairs = (window.AcelyaComparisonNotes?.listPairs?.() || []).filter(item => Object.hasOwn(catalog, item.slug))
      .sort((a, b) => b.savedAt - a.savedAt);
    if (comparisons.length || pairs.length) {
      sections.append(node("h2", "Karşılaştırma yorumlarım"));
      const lessons = new Map();
      for (const comparison of comparisons) {
        if (!lessons.has(comparison.slug)) lessons.set(comparison.slug, []);
        lessons.get(comparison.slug).push(comparison);
      }
      const savedByLesson = new Map();
      for (const saved of pairs) {
        if (!lessons.has(saved.slug)) lessons.set(saved.slug, []);
        if (!savedByLesson.has(saved.slug)) savedByLesson.set(saved.slug, []);
        savedByLesson.get(saved.slug).push(saved);
      }
      const comparable = [...lessons.keys()].filter(slug => lessons.get(slug).length > 1);
      let defaultLesson;
      if (!comparable.some(slug => roundPanels.has(slug))) {
        const hash = location.hash.slice(1);
        const matches = item => hash === item.slug + "-" + item.id;
        const linked = hash && (comparisons.find(matches) || predictions.find(matches) || pairs.find(p => hash === pairTarget(p.slug, p.id)))?.slug;
        defaultLesson = comparable.find(slug => slug === linked || hash === "kayit-" + slug) || comparable[0];
      }
      for (const [slug, rounds] of lessons) sections.append(lessonHistory(slug, rounds, open, defaultLesson, savedByLesson.get(slug) || []));
    }
    if (scenes.length) {
      sections.append(node("h2", "Görsel anlatım tahminlerim"));
      for (const { slug, id, note } of scenes) {
        const card = record(slug + "-" + id, catalog[slug].title + " · " + note.condition);
        const columns = node("div", undefined, "notebook-columns");
        const answers = [{ label: note.prompt, text: note.condition }, { label: "İlk tahminim", text: note.first }];
        if (note.answer !== note.first) answers.push({ label: "Düzenlediğim tahmin", text: note.answer });
        columns.append(panel("Tahminim", answers));
        if (note.observation) {
          const evidence = [{ label: note.condition, text: note.observation }];
          if (typeof note.reflection === "string" && note.reflection.trim()) {
            evidence.push({ label: "Kendi gözlemim", text: note.reflection });
          }
          columns.append(panel("Animasyondaki sonuç", evidence));
        } else columns.append(node("p", "Animasyonda son kareye ulaştığında sonucu burada görebilirsin."));
        card.append(columns);
        const previous = note.previousReflection;
        if (previous && [previous.answer, previous.observation, previous.reflection].every(text => typeof text === "string" && text.trim())) {
          card.append(panel("Önceki denemem", [
            { label: "Tahminim", text: previous.answer },
            { label: "Gördüğüm sonuç", text: previous.observation },
            { label: "Kendi gözlemim", text: previous.reflection }
          ]));
        }
        const href = slug + ".html?kosul=" + encodeURIComponent(note.condition) + "#gorsel-anlatim";
        card.append(link("Seçtiğim koşulla animasyonu aç", href));
        sections.append(card);
      }
    }
    if (experiments.length) {
      sections.append(node("h2", "Deney ve örnek yanıtlarım"));
      for (const { slug, id, note } of experiments) {
        const card = record(slug + "-" + id, catalog[slug].title + " · " + note.title);
        const columns = node("div", undefined, "notebook-columns");
        const example = id === "deney-yeni-ornek";
        const answers = [{ label: example ? "Soru" : "Deney sorusu", text: note.prompt },
          { label: example ? "İlk yanıtım" : "İlk tahminim", text: note.first }];
        if (note.answer !== note.first) answers.push({ label: example ? "Güncel yanıtım" : "Düzenlediğim tahmin", text: note.answer });
        const evidence = example ? [{ label: "Gerekçe", text: note.explanation }] : [
          { label: "Gözlem", text: note.observation }, { label: "Açıklama", text: note.explanation },
        ];
        columns.append(panel(example ? "Yanıtım" : "Tahminim", answers), panel("Dersin karşılaştırması", evidence));
        card.append(columns);
        if (Array.isArray(note.earlierQuestions)) {
          for (const old of note.earlierQuestions) {
            if (typeof old?.prompt !== "string" || typeof old.answer !== "string") continue;
            const rows = [{ label: "Soru", text: old.prompt }];
            if (old.first !== old.answer) rows.push({ label: "İlk yanıtım", text: old.first });
            rows.push({ label: "Yanıtım", text: old.answer });
            if (old.observation) rows.push({ label: "Gözlem", text: old.observation });
            rows.push({ label: "Gerekçe", text: old.explanation });
            card.append(panel("Önceki soru", rows));
          }
        }
        card.append(link(example ? "Örneğe dön" : "Deneye dön", slug + ".html#" + id));
        sections.append(card);
      }
    }
    if (paths.length) sections.append(node("h2", "Yollardaki yorumlarım"), ...paths);
    if (workshops.length) sections.append(node("h2", "Atölye kayıtlarım"), ...workshops);
    const counts = [[comparisons.length, "karşılaştırma yorumu"], [pairs.length, "karşılaştırma notu"], [scenes.length, "görsel anlatım tahmini"], [experiments.length, "deney ve örnek yanıtı"], [workshops.length, "atölye kaydı"], [paths.length, "soru yolu"]];
    status.textContent = counts.filter(([count]) => count).map(([count, unit]) => count + " " + unit).join(" · ") ||
      "Defterin henüz boş. Bir deneyde veya atölyede tahminini kaydettiğinde burada görebilirsin.";
    try { void localStorage.length; } catch { status.textContent = "Bu tarayıcıda yerel kayıtlara erişilemiyor."; }
    entries.replaceChildren(sections);
    for (const id of open) { const el = document.getElementById(id); if (el) el.open = true; }
    const focus = document.getElementById(focusedId) || (active?.tagName === "SUMMARY" && document.getElementById(focusedCard)?.querySelector("summary"));
    if (focus) {
      focus.focus({ preventScroll: true });
      if (selection) {
        focus.setSelectionRange(...selection);
        focus.scrollTop = textScroll;
      }
      if (activeTop !== null && activeTop >= 0 && activeTop < innerHeight) {
        window.scrollBy({ top: focus.getBoundingClientRect().top - activeTop, behavior: "instant" });
      }
    }
    if (waitingForTarget) openLinkedRecord();
  }
  function openLinkedRecord() {
    const id = location.hash.slice(1);
    let target = document.getElementById(id);
    if (!target && id.startsWith("surum-aciklamasi-")) {
      for (const parent of entries.querySelectorAll(".pair-record")) {
        if (!id.startsWith("surum-aciklamasi-" + parent.id + "-")) continue;
        preparePair.get(parent)?.();
        target = document.getElementById(id);
        if (target) break;
      }
    }
    if (!target?.matches(".notebook-entry")) return;
    const parent = target.parentElement.closest(".pair-record");
    if (parent) parent.open = true;
    target.open = true;
    target.querySelector("summary").focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }
  render();
  window.addEventListener("hashchange", openLinkedRecord);
  window.addEventListener("storage", e => { if (!e.key || e.key.startsWith("acelya-")) render(); });
  window.addEventListener("pageshow", e => {
    if (e.persisted) render();
    // İlk gezinmede tarayıcının kendi fragment işlemi odağı body'ye geri alabilir.
    requestAnimationFrame(() => {
      const card = document.getElementById(location.hash.slice(1));
      if (card?.matches(".notebook-entry[open]") && [document.body, card].includes(document.activeElement)) {
        card.querySelector("summary").focus({ preventScroll: true });
      }
    });
  });
})();
