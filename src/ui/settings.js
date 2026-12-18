import { alignInputs, normalizeInputs } from '#inputs';
import { exportJson, exportFilename, importJson, resetAll } from '#storage';
import { LANGUAGES, LANGUAGE_NAMES, FORMATS, FORMAT_NAMES } from '#i18n';
import { formatMoney } from '#number';
import { switchModule } from '#modules';
import {
  $,
  el,
  state,
  storage,
  t,
  lang,
  chosen,
  chosenFormat,
  format,
  hand,
  theme,
  off,
  textOf,
  showToast,
  apply,
  render,
  setLanguage,
  setFormat,
  setHand,
  setTheme,
  setModules,
  setNavMotion,
} from '#ui/context';
import { runUpdate } from '#ui/update';
import { renderOnboarding } from '#ui/onboarding';

// The value of a row of Preferences is the text of the option that the select has. A format
// shows its name only: the samples of its option do not fit beside the label on a phone.
const renderValues = () => {
  for (const id of ['language', 'hand', 'theme']) {
    const select = $(id);
    $(`${id}-value`).textContent = select.selectedOptions[0]?.textContent ?? '';
  }
  $('format-value').textContent = chosenFormat ? FORMAT_NAMES[chosenFormat] : t('settings.automatic');
};

// Writes the fixed text of the page, then the text that a render builds.
export const applyLanguage = () => {
  document.documentElement.lang = lang;
  if (window.CompoundAndroid) $('android-privacy').hidden = false;
  document.title = t('app.title');
  // The worker answers the manifest in this language (SW-13).
  const text = { type: 'manifest', lang, name: t('app.title'), description: t('app.description') };
  navigator.serviceWorker?.ready.then((registration) => registration.active?.postMessage(text)).catch(() => {});
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = t(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((node) => {
    node.dataset.i18nAttr.split(',').forEach((pair) => {
      const [name, key] = pair.split(':');
      node.setAttribute(name, t(key));
    });
  });
  const option = (value, text) => el('option', { value, textContent: text, selected: value === (chosen ?? '') });
  $('language').replaceChildren(
    option('', t('settings.automatic')),
    ...LANGUAGES.map((code) => option(code, LANGUAGE_NAMES[code])),
  );
  // Each format shows a sample of money and of a date in it.
  const sample = (code) => `${FORMAT_NAMES[code]} · ${formatMoney(12345.5, code)} · ${new Date(2026, 9, 15).toLocaleDateString(code)}`;
  const formatOption = (value, text) => el('option', { value, textContent: text, selected: value === (chosenFormat ?? '') });
  $('format').replaceChildren(formatOption('', t('settings.automatic')), ...FORMATS.map((code) => formatOption(code, sample(code))));
  const handOption = (value, key) => el('option', { value, textContent: t(key), selected: value === hand });
  $('hand').replaceChildren(handOption('right', 'settings.handRight'), handOption('left', 'settings.handLeft'));
  const themeOption = (value, key) => el('option', { value, textContent: t(key), selected: value === theme });
  $('theme').replaceChildren(
    themeOption('system', 'settings.automatic'),
    themeOption('light', 'settings.themeLight'),
    themeOption('dark', 'settings.themeDark'),
  );
  renderValues();
  render();
  renderOnboarding();
};

const download = (filename, text) => {
  if (window.CompoundAndroid) return window.CompoundAndroid.save(filename, text);
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  el('a', { href: url, download: filename }).click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
};

export const bind = () => {
  $('export').addEventListener('click', () => {
    download(exportFilename(new Date()), exportJson(state));
  });
  $('import').addEventListener('click', () => $('import-file').click());
  // SET-2: the app starts again as a new install, with the walkthrough. With no storage the data is
  // only in memory, so the reload alone clears it.
  $('reset').addEventListener('click', () => {
    if (!window.confirm(t('reset.confirm'))) return;
    if (storage && !resetAll(storage)) {
      showToast(t('error.resetFailed'));
      return;
    }
    location.reload();
  });
  $('language').addEventListener('change', (event) => {
    setLanguage(event.target.value || null);
    applyLanguage();
  });
  $('format').addEventListener('change', (event) => {
    setFormat(event.target.value || null);
    applyLanguage();
  });
  $('hand').addEventListener('change', (event) => setHand(event.target.value));
  $('theme').addEventListener('change', (event) => setTheme(event.target.value));
  for (const id of ['hand', 'theme']) $(id).addEventListener('change', renderValues);
  document.querySelectorAll('[data-module]').forEach((box) => {
    box.addEventListener('change', () => {
      setModules(switchModule(off, box.dataset.module, box.checked));
      setNavMotion(true);
      render();
      setNavMotion(false);
    });
  });
  $('update').addEventListener('click', () => runUpdate($('update')));
  $('import-file').addEventListener('change', async (event) => {
    const [file] = event.target.files;
    event.target.value = '';
    if (!file) return;
    const result = importJson(await file.text(), normalizeInputs);
    if (result.error) {
      showToast(textOf(result.error));
      return;
    }
    if (!window.confirm(t('import.confirm'))) return;
    apply({ state: alignInputs(result.state, format) }, { undoText: t('toast.imported') });
  });
};
