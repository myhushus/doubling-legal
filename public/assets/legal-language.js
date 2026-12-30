(() => {
  const code = (tag) => (tag || "").toLowerCase().split("-")[0];
  const requested = code(new URLSearchParams(window.location.search).get("lang"));
  const language = ["en", "ko", "tr", "vi", "ms"].includes(requested)
    ? requested
    : code(navigator.language);
  const fallback = document.querySelector('[data-legal-language="en"]');
  const selected = ["en", "ko", "tr", "vi", "ms"].includes(language)
    ? document.querySelector('[data-legal-language="' + language + '"]')
    : null;
  const destination = (selected || fallback)?.getAttribute("href");
  if (destination && !(destination.startsWith("#") && window.location.hash)) {
    window.location.replace(destination);
  }
})();
