const translations = {
  es: window.translations_es,
  eu: window.translations_eu
};

const IDIOMA_DEFAULT = 'es';
const IDIOMAS_DISPONIBLES = ['es', 'eu'];

function setLang(lang) {
  const idiomaElegido = IDIOMAS_DISPONIBLES.includes(lang) ? lang : IDIOMA_DEFAULT;
  localStorage.setItem('idioma-preferido', idiomaElegido);

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = translations[idiomaElegido][key] || key;
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const idiomaGuardado = localStorage.getItem('idioma-preferido') || IDIOMA_DEFAULT;
  setLang(idiomaGuardado);
});
