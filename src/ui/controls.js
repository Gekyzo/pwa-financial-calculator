import { formatMoney, formatNumber, formatPercent } from '#number';
import { el, t, format as locale } from '#ui/context';

const SVG_NS = 'http://www.w3.org/2000/svg';

// A line icon of icons.svg.
export const icon = (name, variant = '') => {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('class', variant ? `icon ${variant}` : 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS(SVG_NS, 'use');
  use.setAttribute('href', `icons.svg#${name}`);
  svg.append(use);
  return svg;
};

let sprite = null;

// The shapes of a symbol, for a copy of an icon that must stand alone, such as a data: image.
export const symbolNodes = async (name) => {
  sprite ??= fetch('icons.svg')
    .then((response) => response.text())
    .then((text) => new DOMParser().parseFromString(text, 'image/svg+xml'));
  const symbol = (await sprite).getElementById(name);
  return symbol ? [...symbol.childNodes].map((node) => node.cloneNode(true)) : [];
};

// A button of a side menu: an icon, with the name of the action for a screen reader.
export const iconButton = (name, label, onClick, { variant = '' } = {}) => {
  const button = el(
    'button',
    { type: 'button', className: ['swipe-action', variant].join(' '), title: label, onclick: onClick },
    [icon(name)],
  );
  button.setAttribute('aria-label', label);
  return button;
};

export const glyph = (key) => icon(key).outerHTML;
export const html = (x) =>
  String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');

export const btn = (act, label, cls = '', attrs = '') =>
  `<button data-act="${act}" class="button ${cls}" ${attrs}>${label}</button>`;
export const select = (name, label, options, value) =>
  `<label class="picker"><span>${label}</span><select data-select="${name}" aria-label="${label}">${Object.entries(
    options,
  )
    .map(([v, s]) => `<option value="${v}" ${v === value ? 'selected' : ''}>${s}</option>`)
    .join('')}</select></label>`;
export const moneyText = (n) => formatMoney(n, locale);
export const display = ({ kind, value }) =>
  kind === 'money'
    ? moneyText(value)
    : kind === 'percent'
      ? formatPercent(value, locale)
      : formatNumber(value, locale);
export const nameOf = (key) => t('nav.' + key);
export const titleOf = (key) =>
  ({
    loan: t('workspace.loanCalculator'),
    savings: t('workspace.savingsCalculator'),
    salary: t('workspace.netSalaryCalculator'),
    deposit: t('workspace.termDepositCalculator'),
    interest: t('workspace.simpleInterestCalculator'),
  })[key] || nameOf(key);
