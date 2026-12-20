/**
 * Açelya — ortak kabuk: yıldızlar, ana sayfa, sesler ve keşif defterleri
 */

// İlk karşılaştırma, sonraki düzenlemelerden bağımsız olarak bu cihazda korunur.
window.AcelyaNotebookRecords = (() => {
  const key = slug => "acelya-defter-karsilastirma-v1:" + slug;
  function read(slug) {
    try {
      const data = JSON.parse(localStorage.getItem(key(slug)));
      const rows = value => Array.isArray(value) && value.every(row => typeof row?.label === "string" && typeof row.text === "string");
      return [data?.first, data?.current].every(entry => rows(entry?.own) && rows(entry.evidence)) ? data : null;
    } catch { return null; }
  }
  function remember(slug, own, evidence, restored = false, trialPhase) {
    const current = { own, evidence };
    try {
      const prior = read(slug);
      // Sarkaçta aynı denemenin iki periyodu, tahmin kaydedildikten sonra ölçülür.
      const olderTabRestarted = restored && trialPhase && prior?.current &&
        (JSON.stringify(prior.current.own) !== JSON.stringify(own) || evidence.length < prior.current.evidence.length);
      const repeatedTrial = prior?.repeatedTrial || (prior?.first && trialPhase === "start") || olderTabRestarted;
      const first = trialPhase && !repeatedTrial ? current : prior?.first || current;
      const record = { first, restored: prior?.restored ?? restored, current };
      if (repeatedTrial) record.repeatedTrial = true;
      const serialized = JSON.stringify(record);
      if (serialized !== JSON.stringify(prior)) localStorage.setItem(key(slug), serialized);
    } catch { /* Atölye karşılaştırması depolama doluyken de kullanılabilir. */ }
  }
  const prediction = new Intl.NumberFormat("tr-TR", { useGrouping: false, maximumSignificantDigits: 14 });
  const measured = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  function pendulumReading(trial) {
    const own = [{ label: "Periyot oranı tahminin", text: prediction.format(trial.guess) + " kat" }];
    const evidence = [];
    if (Number.isFinite(trial.short) && trial.short > 0) {
      evidence.push({ label: "0,50 m sarkacın periyodu", text: measured.format(trial.short) + " s" });
      if (Number.isFinite(trial.long) && trial.long > 0) {
        evidence.push({ label: "2,00 m sarkacın periyodu", text: measured.format(trial.long) + " s" });
        evidence.push({ label: "Ölçülen oran", text: measured.format(trial.long / trial.short) + " kat" });
      }
    }
    return { own, evidence };
  }
  return Object.freeze({ read, remember, pendulumReading });
})();

// Her deney ayrı saklanır. İkinci bir deneyin kaydı ilkini değiştirmez.
window.AcelyaExperimentNotes = (() => {
  const prefix = "acelya-deney-tahmini-v1:";
  const anchor = title => "deney-" + title.toLocaleLowerCase("tr").normalize("NFKD")
    .replace(/\p{M}+/gu, "").replace(/ı/g, "i").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const key = (slug, id) => prefix + slug + ":" + id;
  function read(slug, id, requireAccess = false) {
    let raw;
    try { raw = localStorage.getItem(key(slug, id)); }
    catch (error) { if (requireAccess) throw error; return null; }
    try {
      const note = JSON.parse(raw);
      if (!note || !["title", "prompt", "first", "answer", "observation", "explanation"].every(k => typeof note[k] === "string")) return null;
      if (id.startsWith("gorsel-") && (typeof note.condition !== "string" || !note.condition.trim() ||
          !Number.isFinite(note.savedAt) || typeof note.trial !== "string" || !note.answer.trim())) return null;
      if (typeof note.reflection !== "string") delete note.reflection;
      if (!["answer", "observation", "reflection"].every(k => typeof note.previousReflection?.[k] === "string" && note.previousReflection[k].trim())) {
        delete note.previousReflection;
      }
      return note;
    } catch { /* Depolama kapalıyken deney sayfada kullanılabilir. */ }
    return null;
  }
  function save(slug, id, note) {
    const previous = read(slug, id, true);
    const record = { ...note, first: previous?.first ?? note.first ?? note.answer };
    // Ders güncellendiğinde aynı bağlantıda farklı bir soru yer alabilir.
    // Önceki yanıtı kendi sorusu ve açıklamasıyla birlikte tek yazmada koru.
    if (previous && id.startsWith("deney-")) {
      const earlier = Array.isArray(previous.earlierQuestions) ? previous.earlierQuestions : [];
      if (previous.prompt && previous.prompt !== note.prompt) {
        const { title, prompt, first, answer, observation, explanation } = previous;
        record.earlierQuestions = [...earlier, { title, prompt, first, answer, observation, explanation }];
        record.first = note.answer;
      } else if (earlier.length) record.earlierQuestions = earlier;
    }
    localStorage.setItem(key(slug, id), JSON.stringify(record));
    return record;
  }
  function list() {
    const notes = [];
    try {
      for (const item of Object.keys(localStorage)) {
        if (!item?.startsWith(prefix)) continue;
        const [slug, id] = item.slice(prefix.length).split(":");
        const note = read(slug, id);
        if (note && /^(deney|gorsel)-[a-z0-9-]+$/.test(id)) notes.push({ slug, id, note });
      }
    } catch { /* Kişisel defter depolama durumunu ayrıca bildirir. */ }
    return notes;
  }
  return Object.freeze({ anchor, read, save, list });
})();

// Yorum, yazılırken karşılaştırılan iki denemeyi aynı kayıtta saklar.
window.AcelyaComparisonNotes = (() => {
  const prefix = "acelya-deneme-yorumu-v1:";
  const key = (slug, pairId) => prefix + slug + ":" + pairId;
  const changeKey = (slug, pairId) => "acelya-fikir-degisimi-v1:" + slug + ":" + pairId;
  const hasText = value => typeof value === "string" && Boolean(value.trim());
  const validSlug = slug => typeof slug === "string" && /^[a-z0-9+-]+$/.test(slug);
  function id(trials) {
    if (!Array.isArray(trials) || trials.length !== 2 ||
        ![trials[0], trials[1]].every(t => hasText(t?.trial) && hasText(t.condition)) ||
        trials[0].condition === trials[1].condition) return "";
    const encode = value => Array.from(value, char => char.codePointAt(0).toString(36)).join("-");
    const pair = trials.map(t => encode(t.condition) + "_" + encode(t.trial));
    return "karsilastirma-" + pair.sort().join("__");
  }
  function recordId(note) {
    const pairId = id(note?.trials);
    if (!pairId || ![note.title, note.conclusion, note.evidence].every(hasText) ||
        !Number.isFinite(note.savedAt) || !note.trials.every(t => hasText(t.answer) && hasText(t.observation) &&
          (t.reflection === undefined || typeof t.reflection === "string"))) return null;
    return pairId;
  }
  function read(slug, pairId) {
    try {
      const note = JSON.parse(localStorage.getItem(key(slug, pairId)));
      return pairId && recordId(note) === pairId ? note : null;
    } catch { return null; }
  }
  function save(slug, note) {
    const pairId = recordId(note);
    if (!pairId || !validSlug(slug)) throw new Error("Karşılaştırma kaydı eksik.");
    const stored = read(slug, pairId);
    const record = { ...note, createdAt: roundTime(stored || note) };
    localStorage.setItem(key(slug, pairId), JSON.stringify(record));
    return record;
  }
  function list(lesson) {
    const result = [];
    const startsWith = lesson ? key(lesson, "") : prefix;
    try {
      for (const item of Object.keys(localStorage)) {
        if (!item?.startsWith(startsWith)) continue;
        const [slug, pairId] = item.slice(prefix.length).split(":");
        if (!validSlug(slug) || !pairId || item !== key(slug, pairId)) continue;
        const note = read(slug, pairId);
        if (note) result.push({ slug, id: pairId, note });
      }
    } catch { /* Tarayıcı yerel kayıtları engelleyebilir. */ }
    return result;
  }

  function roundTime(note) {
    if (Number.isFinite(note.createdAt)) return note.createdAt;
    // Önceki sürümde savedAt düzenlemeyle değişiyordu. Deneme kimliği başlangıç zamanını taşır.
    const starts = note.trials.map(t => {
      const timestamp = /^([0-9a-z]{8,})-[0-9a-z]+$/.exec(t.trial);
      return timestamp ? parseInt(timestamp[1], 36) : NaN;
    });
    return starts.every(Number.isSafeInteger) ? Math.max(...starts) : note.savedAt;
  }
  function compareRounds(a, b) {
    return roundTime(a.note) - roundTime(b.note) || a.id.localeCompare(b.id);
  }
  function previous(current, entries) {
    const conditions = current.note.trials.map(t => t.condition);
    const sameLesson = entries.filter(entry => entry.slug === current.slug &&
      conditions.every(condition => entry.note.trials.some(t => t.condition === condition)));
    sameLesson.sort(compareRounds);
    let last = null;
    for (const entry of sameLesson) {
      // Bir koşulu yenileyip kaydedilen ara yorum tam turun yerini almaz.
      const repeated = last && entry.note.trials.every(t =>
        last.note.trials.some(prior => prior.condition === t.condition && prior.trial !== t.trial));
      if (entry.id === current.id) return repeated ? last : null;
      if (!last || repeated) last = entry;
    }
    return null;
  }
  function readChange(slug, pairId) {
    try {
      const change = JSON.parse(localStorage.getItem(changeKey(slug, pairId)));
      if (change?.current?.id !== pairId || change.previous?.id === pairId ||
          ![change.previous, change.current].every(s => hasText(s?.id) && hasText(s.conclusion) && hasText(s.evidence)) ||
          !hasText(change.text) || !Number.isFinite(change.savedAt)) return null;
      return change;
    } catch { return null; }
  }
  function saveChange(slug, prior, current, text) {
    if (!validSlug(slug) || !hasText(text)) throw new Error("Değişim notu eksik.");
    const existing = readChange(slug, current.id);
    const priorId = existing?.previous.id ?? previous(current, list(slug))?.id;
    if (!priorId || priorId !== prior.id) throw new Error("Karşılaştırılan turlar değişti.");
    const snapshot = entry => ({ id: entry.id, conclusion: entry.note.conclusion, evidence: entry.note.evidence });
    const change = { previous: existing?.previous || snapshot(prior), current: existing?.current || snapshot(current),
      text: text.trim(), savedAt: Date.now() };
    localStorage.setItem(changeKey(slug, current.id), JSON.stringify(change));
    return change;
  }
  const pairPrefix = "acelya-tur-notu-v1:";
  const revisionKey = (slug, pair) => "acelya-tur-notu-surumleri-v1:" + slug + ":" + pair;
  function pairId(left, right) {
    // Üretilen tur kimliklerinde ardışık iki tire bulunmaz.
    const valid = value => typeof value === "string" && /^karsilastirma-[a-z0-9_-]+$/.test(value) && !value.includes("--");
    if (left === right || !valid(left) || !valid(right)) return "";
    return [left, right].sort().join("--");
  }
  function validRounds(rounds) {
    return Array.isArray(rounds) && rounds.length === 2 && rounds.every(round =>
      Number.isSafeInteger(round?.number) && round.number > 0 && round.id === recordId(round.note) && hasText(round.id));
  }
  function parseRevisions(history) {
    const revisions = history === null ? [] : JSON.parse(history);
    if (!Array.isArray(revisions) || !revisions.every((r, i) => hasText(r?.text) && hasText(r.evidence) &&
        Number.isFinite(r.savedAt) && (!i || r.savedAt > revisions[i - 1].savedAt))) {
      throw new Error("Not sürümleri okunamadı.");
    }
    return revisions;
  }
  const sameContent = (a, b) => a?.text === b.text && a?.evidence === b.evidence;
  const withPairLock = (key, write) => navigator.locks ? navigator.locks.request(key, write) : write();
  async function rememberLegacy(slug, pair, observed) {
    const storageKey = pairPrefix + slug + ":" + pair;
    const historyKey = revisionKey(slug, pair);
    try {
      await withPairLock(storageKey, () => {
        if (!localStorage.getItem(storageKey)) return;
        const history = parseRevisions(localStorage.getItem(historyKey));
        let changed = false;
        for (const { text, evidence, savedAt } of observed) {
          const pos = history.findIndex(r => r.savedAt >= savedAt);
          const index = pos < 0 ? history.length : pos;
          if (history[index]?.savedAt === savedAt || sameContent(history[index - 1], { text, evidence })) continue;
          history.splice(index, 0, { text, evidence, savedAt });
          changed = true;
        }
        if (changed) localStorage.setItem(historyKey, JSON.stringify(history));
      });
    } catch { /* Eski sekmenin kendi kaydı okunabilir kalır. */ }
  }
  // Önceki uygulama her düzenlemede tek bir kaydın üzerine yazar.
  // Açık sekmede gözlenen iki hâli, yeni yazımlarla aynı kilidi kullanarak sakla.
  window.addEventListener("storage", event => {
    if (!event.key?.startsWith(pairPrefix) || !event.newValue) return;
    const [slug, pair] = event.key.slice(pairPrefix.length).split(":");
    if (!validSlug(slug) || !pair) return;
    try {
      const observed = [event.oldValue, event.newValue].map(value => JSON.parse(value)).filter(r =>
        r?.slug === slug && r.id === pair && hasText(r.text) && hasText(r.evidence) && Number.isFinite(r.savedAt));
      if (observed.length) void rememberLegacy(slug, pair, observed);
    } catch { /* Geçersiz bir kayıt diğer notların okunmasını engellemez. */ }
  });
  function readStoredPair(slug, pair) {
    if (!validSlug(slug) || !pair) return null;
    const raw = localStorage.getItem(pairPrefix + slug + ":" + pair);
    let record;
    try { record = JSON.parse(raw); } catch { return null; }
    if (record?.slug !== slug || record.id !== pair || !validRounds(record.rounds) ||
        pairId(record.rounds[0].id, record.rounds[1].id) !== pair || !hasText(record.text) ||
        !hasText(record.evidence) || !Number.isFinite(record.savedAt)) return null;
    const history = localStorage.getItem(revisionKey(slug, pair));
    const revisions = parseRevisions(history);
    // Eski bir sekmede yazılmış son notu da eldeki sürümlerin sonuna ekle.
    const last = revisions.at(-1);
    const { text, evidence, savedAt } = record;
    if (!last || (savedAt > last.savedAt && !sameContent(last, record))) {
      revisions.push({ text, evidence, savedAt });
      void rememberLegacy(slug, pair, [record]);
    }
    return { ...record, ...revisions.at(-1), revisions };
  }
  function readPair(slug, left, right) {
    try { return readStoredPair(slug, pairId(left, right)); } catch { return null; }
  }
  function listPairs() {
    const pairs = [];
    try {
      // Eski not okunurken sürüm anahtarı eklenebilir. Başlangıçtaki anahtarları bir kez dolaş.
      for (const item of Object.keys(localStorage)) {
        if (!item?.startsWith(pairPrefix)) continue;
        const [slug, pair] = item.slice(pairPrefix.length).split(":");
        if (item !== pairPrefix + slug + ":" + pair) continue;
        try {
          const record = readStoredPair(slug, pair);
          if (record) pairs.push(record);
        } catch { /* Okunamayan sürümler diğer tur notlarını etkilemez. */ }
      }
    } catch { /* Defter yerel depolamanın kullanılabilirliğini ayrıca gösterir. */ }
    return pairs;
  }
  function checkExpected(existing, expected) {
    if (expected === undefined) return;
    if (["slug", "pairId", "id", "savedAt", "text", "evidence"].some(k => existing?.[k] !== expected?.[k])) {
      const error = new Error("Bu kayıt başka bir sekmede değişti.");
      error.name = "PairConflictError";
      throw error;
    }
  }
  async function savePair(slug, rounds, text, evidence, expected) {
    if (!validSlug(slug) || !validRounds(rounds) || !hasText(text) || !hasText(evidence)) {
      throw new Error("İki tur, değişim notu ve dayandığın gözlem gerekli.");
    }
    const pair = pairId(rounds[0].id, rounds[1].id);
    if (!pair) throw new Error("İki farklı tur seç.");
    const storageKey = pairPrefix + slug + ":" + pair;
    function write() {
      const existing = readStoredPair(slug, pair);
      checkExpected(existing, expected);
      if (!existing && !rounds.every(round => read(slug, round.id))) throw new Error("Seçilen turlara erişilemiyor.");
      const content = { text: text.trim(), evidence: evidence.trim() };
      if (existing && sameContent(existing, content)) return existing;
      const revision = { ...content, savedAt: Math.max(Date.now(), (existing?.savedAt ?? 0) + 1) };
      const revisions = [...(existing?.revisions || []), revision];
      const record = { slug, id: pair, rounds: existing?.rounds || rounds.map(({ id, note, number }) => ({ id, note, number })),
        ...revision };
      // Geçmiş ayrı saklanır, böylece önceki uygulamada açık bir sekme sürümleri silemez.
      const historyKey = revisionKey(slug, pair);
      localStorage.setItem(historyKey, JSON.stringify(revisions));
      try {
        localStorage.setItem(storageKey, JSON.stringify(record));
      } catch (error) {
        // Var olan notta turlar zaten kayıtlıdır ve yeni metin sürüm geçmişinden okunur.
        if (!existing) {
          localStorage.removeItem(historyKey);
          throw error;
        }
      }
      return { ...record, revisions };
    }
    return withPairLock(storageKey, write);
  }
  function explanationPrefix(slug, pair) {
    if (!validSlug(slug) || typeof pair !== "string") return "";
    const [left, right] = pair.split("--");
    return pair && pair === pairId(left, right) ? "acelya-surum-aciklamasi-v1:" + slug + ":" + pair + ":" : "";
  }
  function versionTimes(left, right) {
    const times = [left, right].map(t => typeof t === "string" && t.trim() ? Number(t) : t);
    return times.every(Number.isFinite) && times[0] !== times[1] ? times.sort((a, b) => a - b) : null;
  }
  function storedExplanation(slug, pair, id, key) {
    const raw = localStorage.getItem(key);
    if (raw === null) return null;
    const record = JSON.parse(raw);
    const versions = record?.versions;
    if (record?.slug !== slug || record.pairId !== pair || record.id !== id ||
        !hasText(record.text) || !hasText(record.evidence) || !Number.isFinite(record.savedAt) ||
        !Array.isArray(versions) || versions.length !== 2 || !versions.every(v =>
          Number.isSafeInteger(v?.number) && v.number > 0 && Number.isFinite(v.savedAt) && hasText(v.text) && hasText(v.evidence)) ||
        versions[0].number >= versions[1].number || versions[0].savedAt >= versions[1].savedAt ||
        versions.map(v => v.savedAt).join("--") !== id) throw new Error("Sürüm açıklaması okunamadı.");
    return record;
  }
  function readRevisionExplanation(slug, pair, left, right) {
    const prefix = explanationPrefix(slug, pair);
    const id = versionTimes(left, right)?.join("--");
    try { return prefix && id ? storedExplanation(slug, pair, id, prefix + id) : null; } catch { return null; }
  }
  function listRevisionExplanations(slug, pair) {
    const prefix = explanationPrefix(slug, pair);
    const records = [];
    if (!prefix) return records;
    try {
      for (const key of Object.keys(localStorage)) {
        if (!key.startsWith(prefix)) continue;
        try {
          const record = storedExplanation(slug, pair, key.slice(prefix.length), key);
          if (record) records.push(record);
        } catch { /* Diğer sürüm çiftlerinin açıklamaları yine açılabilir. */ }
      }
    } catch { /* Tarayıcı bu deftere erişimi engelleyebilir. */ }
    return records.sort((a, b) => b.savedAt - a.savedAt || a.id.localeCompare(b.id));
  }
  async function saveRevisionExplanation(slug, pair, left, right, text, evidence, expected) {
    const prefix = explanationPrefix(slug, pair);
    const times = versionTimes(left, right);
    if (!prefix || !times || !hasText(text) || !hasText(evidence)) {
      throw new Error("İki farklı sürüm seçip açıklamanı ve etkili olan gözlemi yaz.");
    }
    const id = times.join("--");
    const key = prefix + id;
    // Aynı notun sürümleriyle açıklaması aynı kilidi paylaşır. Sıra numarası yalnızca ilk kayıtta belirlenir.
    return withPairLock(pairPrefix + slug + ":" + pair, () => {
      const existing = storedExplanation(slug, pair, id, key);
      checkExpected(existing, expected);
      const content = { text: text.trim(), evidence: evidence.trim() };
      if (existing && sameContent(existing, content)) return existing;
      let versions = existing?.versions;
      if (!versions) {
        const note = readStoredPair(slug, pair);
        versions = times.map(time => {
          const index = note?.revisions.findIndex(v => v.savedAt === time) ?? -1;
          if (index < 0) throw new Error("Seçilen not sürümüne erişilemiyor.");
          return { ...note.revisions[index], number: index + 1 };
        });
      }
      const record = { slug, pairId: pair, id, versions, ...content, savedAt: Math.max(Date.now(), (existing?.savedAt ?? 0) + 1) };
      localStorage.setItem(key, JSON.stringify(record));
      return record;
    });
  }
  return Object.freeze({ id, key, read, save, list, compareRounds, previous, changeKey, readChange, saveChange,
    pairId, readPair, listPairs, savePair, readRevisionExplanation, listRevisionExplanations, saveRevisionExplanation });
})();

// Öğrenme yolları ile Keşif Defteri aynı ders ilerlemesini kullanır.
(function initLessonProgress() {
  const KEY = "acelya-ders-ilerleme-v2";
  const LEGACY_KEYS = ["acelya-yol-ilerleme-v1", "acelya-atlas-progress-v1"];
  const CHANGE = "acelya-ders-ilerleme";
  let memory;

  function readStored(key) {
    try {
      const data = JSON.parse(localStorage.getItem(key));
      return data && typeof data === "object" && !Array.isArray(data) ? data : null;
    } catch (_) {
      return null;
    }
  }

  function read() {
    if (memory) return { ...memory };
    const stored = readStored(KEY);
    if (stored) return stored;
    const legacy = LEGACY_KEYS.flatMap((key) => Object.entries(readStored(key) || {}));
    return Object.fromEntries(legacy.filter(([, done]) => done).map(([slug]) => [slug, true]));
  }

  function set(slug, done) {
    const progress = read();
    if (done) progress[slug] = true;
    else delete progress[slug];
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
      memory = undefined;
    } catch (_) {
      memory = progress;
    }
    window.dispatchEvent(new Event(CHANGE));
  }

  function subscribe(sync) {
    let previous = JSON.stringify(read());
    function update() {
      const progress = read();
      const current = JSON.stringify(progress);
      if (current === previous) return;
      previous = current;
      sync(progress);
    }
    window.addEventListener(CHANGE, update);
    window.addEventListener("storage", (event) => {
      if (event.key === KEY || event.key === null) update();
    });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) update();
    });
  }

  window.AcelyaLessonProgress = { read, set, subscribe };
})();

/* Sesler — sayfa scriptlerinden önce kullanılabilir */
/* —— Dokunmatik ekranda sayfa kaydırma koruması ——
   Sürüklemeli bir tuval `touch-action: none` ise, telefonda parmak tuvale
   değdiği her yerde sayfa kaymaz; tuval ekranı kaplıyorsa sayfa kilitlenir.
   AcelyaTouch.guard(el, hit) tuvali dikey kaydırmaya açar (touch-action: pan-y)
   ve yalnız hit(clientX, clientY) doğru dönerse, yani parmak sürüklenebilir bir
   öğeye değdiyse, o dokunuşta kaydırmayı engeller; böylece sürükleme çalışır.
   hit verilmezse dikey kaydırma her zaman sayfaya gider, yatay hareketler
   tuvalde kalır. Fare ve kalemde davranış değişmez. */
window.AcelyaTouch = (function () {
  const coarse = () => window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  function guard(el, hit, opts) {
    if (!el) return;
    el.__acelyaHit = typeof hit === "function" ? hit : null;
    if (el.__acelyaGuarded) return;
    el.__acelyaGuarded = true;
    el.setAttribute("data-touch-guard", "");
    const axis = (opts && opts.axis) || "pan-y";
    const apply = () => {
      el.style.touchAction = coarse() ? axis : "";
    };
    apply();
    window.matchMedia && window.matchMedia("(pointer: coarse)").addEventListener?.("change", apply);
    el.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        const t = e.touches[0];
        let grab = false;
        try {
          grab = el.__acelyaHit ? Boolean(el.__acelyaHit(t.clientX, t.clientY, e)) : false;
        } catch (_) {
          grab = false;
        }
        if (grab && e.cancelable) e.preventDefault();
      },
      { passive: false }
    );
  }
  return { guard, isCoarse: coarse };
})();

(function () {
  "use strict";

  const SOUND_PREF_KEY = "acelya-sound-muted";
  const SOUND_FILES = {
    hit: "hit.m4a",
    explode: "explode.m4a",
    laser: "laser.m4a",
    thrust: "thrust.m4a",
  };
  const soundCache = {};
  let unlocked = false;
  let muted = false;
  try {
    muted = localStorage.getItem(SOUND_PREF_KEY) === "1";
  } catch (_) {
    // Depolama kapalıysa ses tercihi yalnız bu oturumda tutulur.
  }
  function getSound(name) {
    if (!SOUND_FILES[name]) return null;
    if (!soundCache[name]) {
      const a = new Audio(SOUND_FILES[name]);
      a.volume = name === "thrust" ? 0.35 : 0.55;
      soundCache[name] = a;
    }
    return soundCache[name];
  }
  window.AcelyaSounds = {
    play(name) {
      if (!unlocked || muted || (window.AcelyaPlay && !AcelyaPlay.active())) return;
      const s = getSound(name);
      if (!s) return;
      try {
        s.currentTime = 0;
      } catch (_) {}
      s.play().catch(() => {
        const c = new Audio(SOUND_FILES[name]);
        c.volume = s.volume;
        c.play().catch(() => {});
      });
    },
    hit() {
      window.AcelyaSounds.play("hit");
    },
    explode() {
      window.AcelyaSounds.play("explode");
    },
    laser() {
      window.AcelyaSounds.play("laser");
    },
    thrust() {
      window.AcelyaSounds.play("thrust");
    },
    isMuted() {
      return muted;
    },
    setMuted(value) {
      muted = Boolean(value);
      Object.values(soundCache).forEach((sound) => {
        sound.muted = muted;
        if (muted) sound.pause();
      });
      try {
        localStorage.setItem(SOUND_PREF_KEY, muted ? "1" : "0");
      } catch (_) {
        // Tercihin saklanamaması ses kontrolünü engellememeli.
      }
      window.dispatchEvent(
        new CustomEvent("acelya-sound-change", { detail: { muted } }),
      );
      return muted;
    },
    toggleMuted() {
      return window.AcelyaSounds.setMuted(!muted);
    },
  };

  function unlockAudio(event) {
    if (unlocked || muted || !GAME_IDS.has(pageId)) return;
    if (window.AcelyaPlay && !event.target.closest?.(".lesson-game[open], #appSoundBtn")) return;
    unlocked = true;
    // Bazı mobil tarayıcılar için ilk oyun etkileşiminde sesleri hazırla.
    Object.keys(SOUND_FILES).forEach((key) => {
      const s = getSound(key);
      if (!s) return;
      s.muted = true;
      s.play()
        .then(() => {
          s.pause();
          s.currentTime = 0;
          s.muted = muted;
          s.volume = key === "thrust" ? 0.35 : 0.55;
        })
        .catch(() => {
          s.muted = muted;
          s.volume = key === "thrust" ? 0.35 : 0.55;
        });
    });
    window.removeEventListener("pointerdown", unlockAudio);
    window.removeEventListener("keydown", unlockAudio);
    window.removeEventListener("touchstart", unlockAudio);
    window.removeEventListener("click", unlockAudio);
  }

  let pageId = "";
  const GAME_IDS = new Set([
    "pong",
    "asteroids",
    "snake",
    "breakout",
    "oyun-2048",
    "yasam-oyunu",
    "tetris",
    "gezegen-savunmasi",
    "formul-hafiza",
    "mayin-tarlasi",
    "hanoi-kuleleri",
    "uzay-kosucusu",
    "isik-sondurme",
  ]);
  const PauseState = { paused: false };

  (function installPauseAwareSchedulers() {
    if (window.AcelyaPause) return;
    const rawSetInterval = window.setInterval.bind(window);
    const rawSetTimeout = window.setTimeout.bind(window);
    const rawRaf = window.requestAnimationFrame.bind(window);

    window.setInterval = function wrappedSetInterval(fn, ms, ...args) {
      if (typeof fn !== "function") return rawSetInterval(fn, ms, ...args);
      return rawSetInterval(
        function intervalProxy(...inner) {
          if (PauseState.paused) return;
          fn(...inner);
        },
        ms,
        ...args,
      );
    };

    window.setTimeout = function wrappedSetTimeout(fn, ms, ...args) {
      if (typeof fn !== "function") return rawSetTimeout(fn, ms, ...args);
      return rawSetTimeout(
        function timeoutProxy(...inner) {
          if (PauseState.paused) {
            rawSetTimeout(timeoutProxy, 50, ...inner);
            return;
          }
          fn(...inner);
        },
        ms,
        ...args,
      );
    };

    window.requestAnimationFrame = function wrappedRaf(cb) {
      if (typeof cb !== "function") return rawRaf(cb);
      function rafProxy(ts) {
        if (PauseState.paused) {
          rawRaf(rafProxy);
          return;
        }
        cb(ts);
      }
      return rawRaf(rafProxy);
    };

    window.AcelyaPause = {
      isPaused() {
        return PauseState.paused;
      },
      setPaused(v) {
        PauseState.paused = !!v;
        if (PauseState.paused) {
          const keys = ["ArrowLeft", "ArrowUp", "ArrowRight", "ArrowDown", "Space"];
          keys.forEach((code) => {
            document.dispatchEvent(
              new KeyboardEvent("keyup", {
                code,
                key: code === "Space" ? " " : code,
                bubbles: true,
              }),
            );
          });
        }
        window.dispatchEvent(
          new CustomEvent("acelya-pause-change", {
            detail: { paused: PauseState.paused },
          }),
        );
      },
    };
  })();

  /* —— Sayfa rehberleri —— */
  function slugToTitle(slug) {
    return slug
      .replace(/\+/g, " & ")
      .replace(/-/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }

  /* —— Yıldız arka planı —— */
  function initStars() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.getElementById("starCanvas")) return;
    const canvas = document.createElement("canvas");
    canvas.id = "starCanvas";
    canvas.className = "app-stars";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    if (!document.querySelector(".app-aurora")) {
      const aurora = document.createElement("div");
      aurora.className = "app-aurora";
      aurora.setAttribute("aria-hidden", "true");
      document.body.prepend(aurora);
    }

    const ctx = canvas.getContext("2d");
    let stars = [];

    function sync() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

    function seed() {
      stars = [];
      const n = Math.min(100, Math.floor((canvas.width * canvas.height) / 15000));
      for (let i = 0; i < n; i++) {
        stars.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          r: Math.random() * 1.3 + 0.2,
          sp: Math.random() * 0.3 + 0.06,
          a: Math.random() * 0.45 + 0.2,
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.a})`;
        ctx.fill();
        s.y += s.sp;
        if (s.y > canvas.height) {
          s.y = 0;
          s.x = Math.random() * canvas.width;
        }
      });
      requestAnimationFrame(tick);
    }

    sync();
    seed();
    tick();
    window.addEventListener("resize", () => {
      sync();
      seed();
    });
  }

  /* —— Tema —— */
  const THEME_KEY = "acelya-theme";

  function getSavedTheme() {
    try { return localStorage.getItem(THEME_KEY) || "dark"; } catch (_) { return "dark"; }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
    updateThemeIcon(theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    applyTheme(current === "dark" ? "light" : "dark");
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById("appThemeBtn");
    if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
  }

  function initTheme() {
    // Ana sayfada olduğu gibi içerik ve deneyler harici font servisini beklemez.
    if (!document.querySelector('link[rel="stylesheet"][href^="https://fonts.googleapis.com/"]')) {
      const fonts = document.createElement("link");
      fonts.rel = "stylesheet";
      fonts.href = "https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&display=swap";
      fonts.media = "print";
      fonts.onload = () => { fonts.media = "all"; };
      document.head.append(fonts);
    }
    const saved = getSavedTheme();
    if (saved === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }

  /* —— PWA —— */
  function initPWA() {
    // Manifest linki
    if (!document.querySelector("link[rel='manifest']")) {
      const manifest = document.createElement("link");
      manifest.rel = "manifest";
      manifest.href = "manifest.json";
      document.head.appendChild(manifest);
    }
    // Tema rengi
    if (!document.querySelector("meta[name='theme-color']")) {
      const tc = document.createElement("meta");
      tc.name = "theme-color";
      tc.content = "#06080f";
      document.head.appendChild(tc);
    }
    // Apple web app
    if (!document.querySelector("meta[name='apple-mobile-web-app-capable']")) {
      const apple = document.createElement("meta");
      apple.name = "apple-mobile-web-app-capable";
      apple.content = "yes";
      document.head.appendChild(apple);
    }
    // Service Worker
    if ("serviceWorker" in navigator) {
      const firstVisit = !navigator.serviceWorker.controller;
      navigator.serviceWorker.register("sw.js").then(() => {
        if (!firstVisit) return;
        const remember = () => navigator.serviceWorker.ready.then(({ active }) => {
          const resources = performance.getEntriesByType("resource").map((entry) => entry.name);
          active?.postMessage({ type: "CACHE_VISIT", resources });
        });
        if (document.readyState === "complete") remember();
        else window.addEventListener("load", remember, { once: true });
      }).catch(() => {});
    }
  }

  /* —— Üst çubuk —— */
  function initTopbar() {
    if (document.querySelector(".app-topbar")) return;

    const currentTheme = getSavedTheme();
    const themeIcon = currentTheme === "dark" ? "☀️" : "🌙";
    const isGame = GAME_IDS.has(pageId);

    const title = document.title.split("|")[0].trim() || slugToTitle(pageId);
    const bar = document.createElement("header");
    bar.className = "app-topbar";
    bar.innerHTML = `
      <a class="app-home" href="index.html" aria-label="Ana sayfaya dön">← <span class="app-home-label">Ana sayfa</span></a>
      <span class="app-topbar-title">${title}</span>
      <div class="app-topbar-actions">
        ${isGame ? '<button type="button" class="app-btn-icon" id="appPauseBtn" title="Oyunu duraklat (P)" aria-label="Oyunu duraklat">⏯️</button>' : ""}
        ${isGame ? '<button type="button" class="app-btn-icon" id="appSoundBtn" title="Oyun sesini kapat" aria-label="Oyun sesini kapat">🔊</button>' : ""}
        <button type="button" class="app-btn-theme" id="appThemeBtn" title="Tema değiştir" aria-label="Temayı değiştir">${themeIcon}</button>
      </div>`;
    document.body.prepend(bar);

    const home = bar.querySelector(".app-home");
    if (document.referrer && history.length > 1) {
      const referrer = new URL(document.referrer);
      const catalogPath = new URL(".", home.href).pathname;
      if (referrer.origin === location.origin &&
          (referrer.pathname === catalogPath || referrer.pathname === new URL(home.href).pathname)) {
        // Bölüm bağlantıları da geçmişe girer. Her adımda kataloğa olan uzaklığı
        // sakla. Geri ve ileri gezinirken eski değeri yeniden kullan.
        let steps = 0;
        function rememberCatalogDistance() {
          const saved = history.state?.acelyaCatalogSteps;
          if (Number.isInteger(saved) && saved > 0) {
            steps = saved;
            return;
          }
          steps++;
          try {
            history.replaceState({ ...history.state, acelyaCatalogSteps: steps }, "");
          } catch (_) {
            // Geçmişe yazılamıyorsa normal bağlantıyı kullan.
            window.removeEventListener("hashchange", rememberCatalogDistance);
          }
        }
        window.addEventListener("hashchange", rememberCatalogDistance);
        rememberCatalogDistance();
        home.addEventListener("click", (event) => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          const distance = history.state?.acelyaCatalogSteps;
          if (!Number.isInteger(distance) || distance < 1 || distance >= history.length) return;
          event.preventDefault();
          history.go(-distance);
        });
      }
    }

    if (isGame) {
      document.getElementById("appPauseBtn").addEventListener("click", togglePause);
      document.getElementById("appSoundBtn").addEventListener("click", () => {
        const muted = window.AcelyaSounds?.toggleMuted?.();
        updateSoundUI(Boolean(muted));
      });
      updateSoundUI(Boolean(window.AcelyaSounds?.isMuted?.()));
    }
    document.getElementById("appThemeBtn").addEventListener("click", toggleTheme);
  }

  /* ── Pause ── */
  let pauseDialogDismiss = null;

  function togglePause() {
    const paused = !window.AcelyaPause?.isPaused();
    window.AcelyaPause?.setPaused(paused);
    updatePauseUI(paused);
  }

  function updatePauseUI(paused) {
    const btn = document.getElementById("appPauseBtn");
    if (btn) {
      btn.textContent = paused ? "▶️" : "⏯️";
      btn.title = paused ? "Oyuna devam et (P)" : "Oyunu duraklat (P)";
      btn.setAttribute("aria-label", paused ? "Oyuna devam et" : "Oyunu duraklat");
      btn.setAttribute("aria-pressed", paused ? "true" : "false");
    }
    let overlay = document.getElementById("appPauseOverlay");
    if (paused) {
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "appPauseOverlay";
        overlay.className = "app-pause-overlay";
        overlay.innerHTML =
          '<div class="app-pause-card" role="dialog" aria-modal="true" aria-labelledby="appPauseTitle"><span class="app-pause-kicker">OYUN BEKLEMEDE</span><div class="app-pause-text" id="appPauseTitle">⏸ Duraklatıldı</div><div class="app-pause-hint">Hazır olduğunda kaldığın yerden devam et.</div><button type="button" class="app-btn-primary" id="appPauseResume">Devam et</button></div>';
        document.body.appendChild(overlay);
        document.getElementById("appPauseResume").addEventListener("click", togglePause);
      }
      overlay.classList.remove("hidden");
      if (!pauseDialogDismiss) {
        pauseDialogDismiss = activateAccessibleDialog(
          overlay,
          document.getElementById("appPauseResume"),
          () => {
            if (window.AcelyaPause?.isPaused()) {
              window.AcelyaPause.setPaused(false);
              updatePauseUI(false);
            }
          },
        );
      }
    } else {
      if (overlay) overlay.classList.add("hidden");
      if (pauseDialogDismiss) {
        const dismiss = pauseDialogDismiss;
        pauseDialogDismiss = null;
        dismiss("programmatic");
      }
    }
  }

  function updateSoundUI(muted) {
    const btn = document.getElementById("appSoundBtn");
    if (!btn) return;
    btn.textContent = muted ? "🔇" : "🔊";
    btn.title = muted ? "Oyun sesini aç" : "Oyun sesini kapat";
    btn.setAttribute("aria-label", muted ? "Oyun sesini aç" : "Oyun sesini kapat");
    btn.setAttribute("aria-pressed", muted ? "true" : "false");
  }

  // Klavye: P tuşu ile pause toggle (sadece oyun sayfalarında)
  document.addEventListener("keydown", (e) => {
    if (e.key === "p" || e.key === "P") {
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA"
      )
        return;
      if (!GAME_IDS.has(pageId) || (window.AcelyaPlay && !AcelyaPlay.active())) return;
      const blockingDialog = Array.from(
        document.querySelectorAll('[role="dialog"]'),
      ).some(
        (dialog) =>
          dialog.getClientRects().length > 0 &&
          !dialog.closest("#appPauseOverlay"),
      );
      if (blockingDialog) return;
      e.preventDefault();
      togglePause();
    }
  });

  // Gerçek zamanlı oyunlar arka planda akıp kullanıcıyı cezalandırmasın.
  document.addEventListener("visibilitychange", () => {
    if (!GAME_IDS.has(pageId) || document.visibilityState !== "hidden") return;
    if (window.AcelyaPause?.isPaused() || (window.AcelyaPlay && !AcelyaPlay.active())) return;
    window.AcelyaPause?.setPaused(true);
    updatePauseUI(true);
  });

  function activateAccessibleDialog(overlay, initialFocus, onDismiss) {
    const dialog = overlay.querySelector('[role="dialog"]');
    if (!dialog) return () => {};

    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const changedSiblings = Array.from(document.body.children).filter(
      (element) => element !== overlay && !element.inert,
    );
    const previousOverflow = document.body.style.overflow;
    let closed = false;

    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("tabindex", "-1");
    changedSiblings.forEach((element) => {
      element.inert = true;
    });
    document.body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(
        dialog.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element instanceof HTMLElement);

    const dismiss = (reason = "action") => {
      if (closed) return;
      closed = true;
      overlay.removeEventListener("keydown", handleKeydown);
      changedSiblings.forEach((element) => {
        element.inert = false;
      });
      document.body.style.overflow = previousOverflow;
      onDismiss(reason);
      if (previousFocus?.isConnected) previousFocus.focus();
    };

    function handleKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        dismiss("escape");
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (!focusable.length) {
        event.preventDefault();
        dialog.focus();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (
        event.shiftKey &&
        (document.activeElement === first || !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    overlay.addEventListener("keydown", handleKeydown);
    queueMicrotask(() => {
      const target = initialFocus || getFocusable()[0] || dialog;
      target.focus();
    });
    return dismiss;
  }

  function ensureFavicon() {
    if (window.AcelyaIcons) {
      AcelyaIcons.ensureIcons();
      return;
    }
    const s = document.createElement("script");
    s.src = "shared/icons.js";
    s.onload = () => window.AcelyaIcons?.ensureIcons();
    document.head.appendChild(s);
  }

  function loadScriptOnce(src, onload, onerror) {
    if (document.querySelector(`script[src="${src}"]`)) {
      onload();
      return;
    }
    const s = document.createElement("script");
    s.src = src;
    s.onload = onload;
    if (onerror) s.onerror = onerror;
    document.head.appendChild(s);
  }

  function loadDigest() {
    loadScriptOnce("shared/digest.js", () => {
      window.AcelyaDigest?.init(pageId);
    });
  }

  function addPreviousResponse(context, stage, catalog) {
    const slug = stage.items[0];
    const recall = document.createElement("details");
    recall.className = "question-route-recall";
    const label = document.createElement("summary");
    label.textContent = stage.recall.label;
    const response = document.createElement("blockquote");
    recall.append(label, response);
    context.after(recall);
    const refresh = () => {
      const answers = window.AcelyaWorkshopResponse.readSaved(slug, catalog[slug].workshop.anchor, stage.answerFields);
      response.textContent = answers?.[stage.recall.field] || "";
      recall.hidden = !answers;
    };
    refresh();
    window.AcelyaWorkshopResponse.subscribe(refresh);
  }

  function loadRouteNavigation(holder, routeId, updateNext) {
    const useDigestSuggestion = () => updateNext(undefined);
    loadScriptOnce("shared/yollar.js", () => {
      const data = window.ACELYA_YOLLAR;
      const prerequisites = data?.onsart.find((item) => item.id === routeId);
      const route = prerequisites || data?.yollar.find((item) => item.id === routeId);
      if (!route) return useDigestSuggestion();
      const lessons = route.stages.flatMap((stage) => stage.items);
      const position = lessons.indexOf(pageId);
      if (position < 0) return useDigestSuggestion();
      loadScriptOnce("shared/catalog.js?v=fa71178458763070", () => {
        const catalog = window.ACELYA_CATALOG;
        const nav = document.createElement("nav");
        nav.className = "app-route";
        nav.setAttribute("aria-label", route.question ? "Soru yolu" : prerequisites ? "Önşart dizisi" : route.elective ? "Seçmeli yol" : "Öğrenme yolu");
        const encodedRoute = encodeURIComponent(routeId);

        const overview = document.createElement("p");
        const routeLink = document.createElement("a");
        routeLink.href = `${prerequisites ? "onsart" : "ogrenme-yollari"}.html#${encodedRoute}`;
        routeLink.textContent = route.title;
        overview.append(routeLink, ` · ${position + 1} / ${lessons.length} ${route.question ? "durak" : "ders"}`);

        const neighbors = [
          lessons.slice(0, position).reverse().find((slug) => catalog?.[slug]),
          lessons.slice(position + 1).find((slug) => catalog?.[slug]),
        ].map((slug) => slug ? {
          href: data.lessonHref(slug, route, catalog),
          title: route.question ? route.stages.find(stage => stage.items.includes(slug)).title : catalog[slug].title.split(":")[0].trim(),
          label: route.question ? "Sıradaki durak" : "Sıradaki ders",
        } : null);
        if (route.question) {
          const section = document.getElementById(catalog[pageId].workshop.anchor);
          const stage = route.stages[position];
          overview.className = "question-route-context";
          section.querySelector("h2").after(overview);
          const previousStage = route.stages[position - 1];
          if (stage.revision) window.AcelyaWorkshopResponse.mountRouteRevision(section, route, position);
          if (previousStage?.recall) addPreviousResponse(overview, previousStage, catalog);
          const bridge = document.createElement("p");
          bridge.className = "question-route-bridge";
          bridge.textContent = stage.bridge;
          nav.append(bridge);
          section.querySelector("[data-route-after]").append(nav);
        } else {
          nav.append(overview);
        }
        for (const [i, lesson] of neighbors.entries()) {
          if (!lesson) continue;
          const link = document.createElement("a");
          link.className = "app-btn-ghost";
          link.href = lesson.href;
          link.textContent = `${i === 0 ? "Önceki" : "Sıradaki"}${route.question ? " durak" : ""} · ${lesson.title}`;
          nav.append(link);
        }
        updateNext(neighbors[1]);
        if (route.question) {
          if (!neighbors[1]) {
            const section = document.getElementById(catalog[pageId].workshop.anchor);
            const box = window.AcelyaWorkshopResponse.mountTransfer(section, route);
            const tryCase = document.createElement("a");
            tryCase.className = "app-btn-ghost";
            tryCase.href = "#" + box.id;
            tryCase.textContent = "Yeni örnekte dene";
            tryCase.addEventListener("click", () => { box.open = true; });
            nav.append(tryCase);
            const finish = document.createElement("a");
            finish.href = routeLink.getAttribute("href");
            finish.className = "app-btn-ghost";
            finish.textContent = "Yolun duraklarına dön";
            nav.append(finish);
          }
          return;
        }
        const digest = holder === document.body && document.getElementById("kesif-defteri");
        if (digest) digest.before(nav);
        else holder.append(nav);
      }, useDigestSuggestion);
    }, useDigestSuggestion);
  }

  function initLessonNavigation() {
    const skip = ["bilgi", "404", "ogrenme-yollari", "onsart", "defterim"];
    if (skip.includes(pageId)) return;
    const holder = document.querySelector("main, .app-content") || document.body;
    const routeId = new URLSearchParams(location.search).get("yol");
    const nav = document.createElement("nav");
    nav.className = "app-lesson-nav";
    nav.setAttribute("aria-label", "Ders içi gezinme");

    function makeLink(label) {
      const link = document.createElement("a");
      link.textContent = label;
      nav.append(link);
      return link;
    }

    function onAnchor(link, focus) {
      link.addEventListener("click", (event) => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        focus();
      });
    }

    const scene = document.getElementById("gorsel-anlatim");
    if (scene) {
      scene.tabIndex = -1;
      makeLink("Animasyon").href = "#gorsel-anlatim";
    }
    const readerWorkshop = holder.querySelector("[data-lesson-workshop]");
    const game = holder.querySelector(".lesson-game");
    const workshop = game || readerWorkshop ||
      holder.querySelector("[role='tablist'], .lesson-lab, #atolye") ||
      holder.querySelector("form, .controls, .control-panel, .panel, canvas:not(#starCanvas)");
    if (workshop) {
      if (!workshop.id) workshop.id = "ders-atolye";
      workshop.classList.add("app-workshop-target");
      const jump = makeLink(game ? "Oyunu aç" : GAME_IDS.has(pageId) ? "Oyuna dön" : "Uygulama");
      jump.href = "#" + workshop.id;
      if (GAME_IDS.has(pageId)) nav.prepend(jump);
      function focusWorkshop() {
        if (game) {
          window.AcelyaPlay.open();
          return;
        }
        const target = workshop.querySelector("[role='tab'][aria-selected='true'], h2, h3") || workshop;
        if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        workshop.scrollIntoView({ block: "start" });
      }
      onAnchor(jump, focusWorkshop);
      if (readerWorkshop) {
        const followWorkshopHash = () => {
          if (location.hash === jump.hash) focusWorkshop();
        };
        window.addEventListener("hashchange", followWorkshopHash);
        if (location.hash === jump.hash) {
          // Tarayıcının ilk çapa kaydırmasından sonra odağı etkinliğin başlığına taşı.
          const onArrival = () => requestAnimationFrame(() => {
            if (document.activeElement === document.body || document.activeElement === workshop) followWorkshopHash();
          });
          if (document.readyState === "complete") onArrival();
          else window.addEventListener("load", onArrival, { once: true });
        }
      }
    }

    const digestLink = makeLink("Konu anlatımı");
    digestLink.id = "appDigestBtn";
    digestLink.href = "#kesif-defteri";
    digestLink.hidden = true;
    onAnchor(digestLink, () => window.AcelyaDigest?.focus?.());
    const nextLink = makeLink("Sıradaki ders");
    nextLink.hidden = true;
    let digestNext;
    let routeNext = routeId ? null : undefined;
    function refresh() {
      const next = routeNext === undefined ? digestNext : routeNext;
      nextLink.hidden = !next;
      if (next) {
        nextLink.href = next.href;
        nextLink.textContent = next.label || "Sıradaki ders";
        nextLink.setAttribute("aria-label", `${nextLink.textContent} · ${next.title}`);
        nextLink.title = next.title;
      }
    }

    const bar = document.querySelector(".app-topbar");
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "app-btn-ghost app-outline";
    trigger.textContent = "Ders akışı";
    nav.id = "ders-akisi";
    trigger.setAttribute("aria-controls", nav.id);
    const setOpen = open => {
      nav.hidden = !open;
      trigger.setAttribute("aria-expanded", String(open));
    };
    setOpen(false);
    trigger.addEventListener("click", () => setOpen(nav.hidden));
    bar.querySelector(".app-topbar-actions").prepend(trigger, nav);
    // Menü bağlantısındaki Enter, açık dersin klavye kısayoluna gitmesin.
    nav.addEventListener("keydown", e => {
      if (e.key === "Enter" && e.target.closest("a")) e.stopPropagation();
    });
    nav.addEventListener("click", e => {
      if (e.target.closest("a")) setOpen(false);
    });
    bar.addEventListener("keydown", e => {
      if (!nav.hidden && e.key === "Escape") {
        setOpen(false);
        trigger.focus();
      }
    });
    for (const type of ["focusin", "pointerdown"]) document.addEventListener(type, e => {
      if (!nav.hidden && !nav.contains(e.target) && !trigger.contains(e.target)) setOpen(false);
    });
    makeLink("Defterim").href = "defterim.html";

    window.addEventListener("acelya-digest-ready", (event) => {
      digestLink.hidden = false;
      if (document.getElementById("deney-yeni-ornek")) {
        const example = makeLink("Yeni örnek");
        example.href = "#deney-yeni-ornek";
        digestLink.before(example);
      }
      for (const [id, label] of [["defter-ornek", "Çözümlü örnek"], ["defter-sinav", "Kendini sına"], ["defter-sozluk", "Sözlük"]]) {
        if (!document.getElementById(id)) continue;
        const link = makeLink(label);
        link.href = "#" + id;
        nextLink.before(link);
      }
      if (document.body.classList.contains("reading-mode")) {
        // Menüde de öğrencinin okuyacağı sırayı izle.
        const solved = nav.querySelector('a[href="#defter-ornek"]');
        const trial = nav.querySelector('a[href="#deney-yeni-ornek"]');
        const activity = workshop && nav.querySelector('a[href="#' + CSS.escape(workshop.id) + '"]');
        for (const link of [digestLink, solved, activity, trial].filter(Boolean)) {
          nav.querySelector('a[href="#defter-sinav"]').before(link);
        }
      }
      digestNext = event.detail.next;
      refresh();
    }, { once: true });
    if (routeId) loadRouteNavigation(holder, routeId, (next) => {
      routeNext = next;
      refresh();
    });
  }

  function loadGameKit() {
    const s = document.createElement("script");
    s.src = "shared/game-kit.js";
    s.onload = () => {
      if (window.AcelyaGameKit) AcelyaGameKit.initGamePage(pageId);
    };
    document.head.appendChild(s);
  }

  function init() {
    const body = document.body;
    if (!body || body.dataset.page === "index") return;
    // Eski yerel oturum bilgileri artık bir kimlik veya erişim koşulu değildir.
    for (const storageName of ["localStorage", "sessionStorage"]) {
      try {
        for (const key of ["acelya-user", "loggedIn", "acelya-after-login"]) {
          window[storageName].removeItem(key);
        }
      } catch (_) {}
    }
    pageId =
      body.dataset.page ||
      location.pathname.replace(/.*\//, "").replace(/\.html$/, "");
    document.documentElement.classList.add("app-root");
    body.classList.add("app-page");
    initTheme();
    initPWA();
    ensureFavicon();
    initStars();
    initTopbar();
    initLessonNavigation();
    if (pageId !== "defterim") loadDigest();
    if (GAME_IDS.has(pageId)) {
      window.addEventListener("pointerdown", unlockAudio);
      window.addEventListener("keydown", unlockAudio);
      window.addEventListener("touchstart", unlockAudio, { passive: true });
      window.addEventListener("click", unlockAudio);
      loadGameKit();
    }
  }

  // defer ile yüklenen sayfalarda "interactive" durumunda sıradaki çizim
  // paketi henüz çalışmamış olabilir. Menü ve açılışı aynı anda kur.
  if (document.readyState === "loading" || (document.readyState === "interactive" && document.currentScript?.defer)) {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();

// Aynı iki yorum, dersin içinde ve defterde aynı gözlemlerle açılır.
window.AcelyaHistoryView = (() => {
  const drafts = new Map();
  function create(slug, previous, current, revision) {
    const draftKey = slug + ":" + (revision?.previous.id || previous.id) + ":" + current.id;
    const draft = drafts.get(draftKey);
    // Açık taslak, iki sekmede aynı yorum düzenlense de okurun gördüğü kanıta aittir.
    const priorEntry = !revision && draft ? draft.previous : previous;
    const currentEntry = !revision && draft ? draft.current : current;
    const section = document.createElement("section");
    section.className = "comment-history";
    section.setAttribute("aria-label", "İki turdaki yorumlarım");
    section.innerHTML = `<h3>İki turdaki yorumlarım</h3><div class="history-columns"></div>
      <form class="change-form"><label>Bu iki yorum arasında fikrin nasıl değişti?</label>
      <textarea name="change" rows="3" required></textarea>
      <button type="submit" class="app-btn-ghost"></button><p role="status"></p></form>`;
    const columns = section.querySelector(".history-columns");
    for (const [heading, comment] of [
      ["Önceki yorumum", revision?.previous || priorEntry.note],
      ["Yeni yorumum", revision?.current || currentEntry.note]
    ]) {
      const column = document.createElement("section");
      column.className = "history-column";
      column.innerHTML = `<h4></h4><dl><dt>Vardığım sonuç</dt><dd></dd>
        <dt>Dayandığım gözlem</dt><dd></dd></dl>`;
      column.querySelector("h4").textContent = heading;
      const [conclusion, evidence] = column.querySelectorAll("dd");
      conclusion.textContent = comment.conclusion;
      evidence.textContent = comment.evidence;
      columns.append(column);
    }

    const form = section.querySelector("form");
    const input = form.elements.change;
    const button = form.querySelector("button");
    const message = form.querySelector('[role="status"]');
    input.id = "degisim-" + slug + "-" + current.id;
    button.id = input.id + "-kaydet";
    form.querySelector("label").htmlFor = input.id;
    input.value = draft?.text ?? revision?.text ?? "";
    button.textContent = revision ? "Değişim notumu güncelle" : "Değişim notumu kaydet";
    input.addEventListener("input", () => {
      drafts.set(draftKey, { text: input.value, previous: priorEntry, current: currentEntry });
      input.setCustomValidity("");
      message.textContent = "";
    });
    form.addEventListener("submit", event => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) {
        input.setCustomValidity("Fikrinin nasıl değiştiğini ya da aynı kaldığını yaz.");
        input.reportValidity();
        return;
      }
      try {
        window.AcelyaComparisonNotes.saveChange(slug, priorEntry, currentEntry, text);
        drafts.delete(draftKey);
        input.value = text;
        button.textContent = "Değişim notumu güncelle";
        message.textContent = "Değişim notun bu iki yorumla birlikte defterine kaydedildi.";
        section.dispatchEvent(new CustomEvent("acelya-change-saved", { bubbles: true, composed: true }));
      } catch {
        message.textContent = "Notun kaydedilemedi. Yazdığın metin bu sayfada açık.";
      }
    });
    return section;
  }
  return Object.freeze({ create });
})();
