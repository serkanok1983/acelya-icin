(() => {
  "use strict";
  const catalog = window.ACELYA_CATALOG;
  const routes = window.ACELYA_YOLLAR;
  const response = window.AcelyaWorkshopResponse;
  const entries = document.getElementById("notebook-entries");
  const status = document.getElementById("notebook-summary");
  const noteKey = slug => "acelya-defter-yorum-v1:" + slug;
  const drafts = new Map();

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
  function render() {
    const active = document.activeElement;
    const focusedId = active?.id;
    const focusedCard = active?.closest("details")?.id;
    const selection = active instanceof HTMLTextAreaElement ? [active.selectionStart, active.selectionEnd] : null;
    const open = new Set([...entries.querySelectorAll("details[open]")].map(d => d.id));
    const sections = document.createDocumentFragment();
    const workshops = [];
    for (const [slug, info] of Object.entries(catalog)) {
      if (!info.workshop) continue;
      const saved = readWorkshop(slug, info.workshop);
      if (saved) workshops.push(workshopEntry(slug, info, saved));
    }
    const paths = routes.yollar.filter(route => route.question).map(routeEntry).filter(Boolean);
    if (paths.length) sections.append(node("h2", "Yollardaki yorumlarım"), ...paths);
    if (workshops.length) sections.append(node("h2", "Atölye kayıtlarım"), ...workshops);
    status.textContent = paths.length + workshops.length ? workshops.length + " atölye kaydı · " + paths.length + " soru yolu" :
      "Defterin henüz boş. Bir atölyede tahminini veya yorumunu kaydettiğinde burada görebilirsin.";
    try { void localStorage.length; } catch { status.textContent = "Bu tarayıcıda yerel kayıtlara erişilemiyor."; }
    entries.replaceChildren(sections);
    for (const id of open) { const el = document.getElementById(id); if (el) el.open = true; }
    const focus = document.getElementById(focusedId) || (active?.tagName === "SUMMARY" && document.getElementById(focusedCard)?.querySelector("summary"));
    if (focus) { focus.focus({ preventScroll: true }); if (selection) focus.setSelectionRange(...selection); }
  }
  function openLinkedRecord() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target?.matches(".notebook-entry")) return;
    target.open = true;
    target.querySelector("summary").focus({ preventScroll: true });
    target.scrollIntoView({ block: "start" });
  }
  render();
  openLinkedRecord();
  window.addEventListener("hashchange", openLinkedRecord);
  window.addEventListener("storage", e => { if (!e.key || e.key.startsWith("acelya-")) render(); });
  window.addEventListener("pageshow", e => { if (e.persisted) render(); });
})();
