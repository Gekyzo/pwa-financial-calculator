import { IDS } from '#calculators';
import { textsOf, emptyInputs, calculate } from '#inputs';
import { keyOf, loadDoc, saveDoc } from '#storage';
import { normalizeScenarios, saveScenario, removeScenarios, scenarioFields, scenarioPage } from '#scenarios';
import {
  ui,
  state,
  storage,
  t,
  lang,
  format as locale,
  off,
  setModules,
  commit,
  showToast,
  render,
} from '#ui/context';
import { glyph as icon, btn, select, html, display, nameOf } from '#ui/controls';

const $ = (selector) => document.querySelector(selector);
const dialog = $('#scenario-dialog');
const key = keyOf('scenarios');
let records = storage ? loadDoc(storage, { key, normalize: normalizeScenarios, empty: () => [] }) : [];
let editing = null;
let page = 1;
let filter = '';
let search = '';
let order = 'recent';
const visit = (route) => {
  location.hash = route;
};
const persist = () => {
  if (storage && saveDoc(storage, key, records)) return true;
  showToast(t('error.notSaved'));
  return false;
};

export const isEditing = () => editing?.type === ui.view;

export function renderSaved() {
  const section = $('#saved');
  section.hidden = ui.view !== 'saved';
  if (!isEditing()) editing = null;
  if (section.hidden) section.replaceChildren();
  else {
    section.innerHTML = library();
    list();
  }
}

function modal(title, body) {
  dialog.innerHTML = `<div class="row"><h2 id="dialogTitle">${title}</h2>${btn('close', icon('close'), 'quiet', 'aria-label="' + t('whatsNew.close') + '"')}</div>${body}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  (dialog.querySelector('[autofocus]') || dialog.querySelector('button')).focus();
}
function dismiss() {
  if (!dialog.open) return;
  dialog.close();
  dialog.replaceChildren();
}
function library() {
  return `<div class="heading"><h1>${t('workspace.savedScenarios')}</h1>${btn('new', icon('plus') + t('workspace.newScenario'), 'primary')}</div>
    <section class="panel"><div class="filters"><label>${t('workspace.search')}<input type="search" id="search" value="${html(search)}"></label>
    ${select('filter', t('workspace.calculator'), { '': t('workspace.all'), ...Object.fromEntries(IDS.map((x) => [x, nameOf(x)])) }, filter)}
    ${select('order', t('workspace.sortBy'), { recent: t('workspace.recentlySaved'), name: t('workspace.name'), type: t('workspace.calculator') }, order)}</div>
    <div id="list"></div></section>`;
}

function list() {
  const { rows, current, pages, total } = scenarioPage(records, { filter, search, order, page, lang });
  page = current;
  $('#list').innerHTML = !rows.length
    ? '<p>' + t('workspace.noScenariosFoundChangeFilters') + '</p>'
    : `<div class="row bulk"><label><input type="checkbox" id="all"> ${t('workspace.selectPage')}</label>${btn('bulk', t('workspace.deleteSelected'), 'danger', 'disabled')}</div>` +
      rows
        .map((r) => {
          const out = calculate(r.type, r.fields, r.format);
          return `<div class="row record"><input type="checkbox" data-uid="${r.uid}" aria-label="${html(r.name)}">
        ${btn('open/' + r.uid, html(r.name) + '<small>' + nameOf(r.type) + ' · ' + t('result.' + out.results[0].key) + '</small>', 'quiet')}
        <strong>${display(out.results[0])}</strong>
        ${btn('menu/' + r.uid, icon('menu'), 'quiet', 'aria-label="' + t('workspace.actions') + ' · ' + html(r.name) + '"')}</div>`;
        })
        .join('') +
      `<div class="row pager">${btn('prev', '←', '', page === 1 ? 'disabled' : 'aria-label="' + t('workspace.previous') + '"')}<span>${page} / ${pages} · ${total}</span>${btn('next', '→', '', page === pages ? 'disabled' : 'aria-label="' + t('onboarding.next') + '"')}</div>`;
}
export function saveForm() {
  const record = editing;
  const id = ui.view;
  modal(
    t('workspace.saveScenario'),
    `<form><label>${t('workspace.scenarioName')}<input id="recordName" autofocus required maxlength="64" pattern=".*\\S.*" value="${html(record?.name ?? nameOf(id) + ' ' + (records.length + 1))}"></label>
    <button class="button primary">${t('workspace.save')}</button></form>`,
  );
  $('#recordName').select();
  dialog.querySelector('form').onsubmit = (e) => {
    e.preventDefault();
    const name = $('#recordName').value.trim();

    const item = {
      uid: editing?.uid ?? Date.now(),
      name,
      type: id,
      fields: textsOf(state, id, locale),
      format: locale,
    };
    records = saveScenario(records, item);
    dismiss();
    editing = null;
    render();
    search = filter = '';
    order = 'recent';
    page = 1;
    if (persist())
      showToast(t('workspace.scenarioSaved'), {
        action: { label: nameOf('saved'), run: () => visit('saved') },
      });
  };
}
function openRecord(r, edit) {
  if (off.includes(r.type)) {
    if (!confirm(t('workspace.enableThisCalculator'))) return;
    setModules(off.filter((x) => x !== r.type));
  }
  editing = edit ? r : null;
  if (!commit({ ...state, inputs: { ...state.inputs, [r.type]: scenarioFields(r, locale) } }, false))
    showToast(t('error.notSaved'));
  dismiss();
  visit(r.type);
}

export function bind() {
  dialog.oncancel = (e) => {
    e.preventDefault();
    dismiss();
  };
  dialog.addEventListener('click', (e) => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dismiss();
  });

  document.addEventListener('input', ({ target: el }) => {
    if (el.id === 'search') {
      search = el.value;
      page = 1;
      list();
    }
  });
  document.addEventListener('change', ({ target: el }) => {
    const { select: pref } = el.dataset;
    if (el.id === 'all' || el.dataset.uid) {
      const boxes = [...document.querySelectorAll('[data-uid]')];
      if (el.id === 'all') boxes.forEach((b) => (b.checked = el.checked));
      $('#all').checked = boxes.every((b) => b.checked);
      $('[data-act=bulk]').disabled = !boxes.some((b) => b.checked);
    } else if (pref === 'filter' || pref === 'order') {
      if (pref === 'filter') filter = el.value;
      else order = el.value;
      page = 1;
      list();
    }
  });
  document.addEventListener('click', (e) => {
    const button = e.target.closest('[data-act]');
    if (!button) return;
    const [action, a] = button.dataset.act.split('/');
    const r = a && records.find((x) => x.uid === Number(a));
    switch (action) {
      case 'close':
        dismiss();
        break;
      case 'new':
        modal(
          t('workspace.chooseACalculator'),
          '<div class="stack">' + IDS.map((x) => btn('create/' + x, icon(x) + nameOf(x))).join('') + '</div>',
        );
        break;
      case 'create':
        openRecord({ type: a, fields: textsOf(emptyInputs(), a, locale), format: locale }, false);
        break;

      case 'open':
      case 'edit':
        openRecord(r, action === 'edit');
        break;
      case 'menu':
        modal(
          html(r.name),
          '<div class="stack">' +
            btn('edit/' + a, t('workspace.editScenario')) +
            btn('copy/' + a, t('workspace.duplicate')) +
            btn('delete/' + a, t('workspace.delete'), 'danger') +
            '</div>',
        );
        break;
      case 'copy':
        records = saveScenario(records, {
          ...r,
          name: r.name.slice(0, 55) + t('workspace.copy'),
          uid: Date.now(),
        });
        dismiss();
        persist();
        search = filter = '';
        order = 'recent';
        page = 1;
        render();
        break;
      case 'delete':
      case 'bulk': {
        const ids = r
          ? [r.uid]
          : [...document.querySelectorAll('[data-uid]:checked')].map((x) => Number(x.dataset.uid));
        if (!confirm(t('workspace.deleteSavedScenarios') + ' (' + ids.length + ')')) return;
        records = removeScenarios(records, ids);
        dismiss();
        persist();
        list();
        break;
      }
      case 'prev':
      case 'next':
        page += action === 'next' ? 1 : -1;
        list();
        break;
    }
  });
  window.addEventListener('hashchange', dismiss);
}
