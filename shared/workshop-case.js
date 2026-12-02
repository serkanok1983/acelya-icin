// Form, kanıt metinleri ve ilgili ders bölümü aynı HTML sayfasında tutulur.
(() => {
  const section = document.querySelector("[data-case-workshop]");
  const evidence = section.querySelector("template[data-case-evidence]").content;
  window.AcelyaWorkshopResponse.mount(section, {
    compare() {
      return Array.from(evidence.querySelectorAll("[data-label]"), paragraph => ({
        label: paragraph.dataset.label,
        text: paragraph.textContent.trim(),
      }));
    },
  });

  const link = section.querySelector("[data-case-source]");
  const target = document.getElementById(link.hash.slice(1));
  if (target?.matches('[role="tab"]')) {
    link.addEventListener("click", event => {
      if (!event.defaultPrevented && event.button === 0 &&
          !event.ctrlKey && !event.metaKey && !event.altKey && !event.shiftKey) target.click();
    });
  }
})();
