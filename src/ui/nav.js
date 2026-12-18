import { groupCalculators } from '#calculators';
import { direction, slideTo } from '#sections';
import { visibleSections } from '#modules';
import { $, el, t, ui, off, render, scroller, guardClick } from '#ui/context';
import { checkVersion } from '#ui/update';
import { showNavButton } from '#ui/dust';

// Lets the content of the new section come in from the side that it is on in the navigation.
const enter = (way) => {
  scroller.classList.remove('enter-next', 'enter-previous');
  if (!way) return;
  // The read of the width starts the animation again when a change follows another one.
  void scroller.offsetWidth;
  scroller.classList.add(way > 0 ? 'enter-next' : 'enter-previous');
};

export const setView = (view) => {
  if (view === ui.view) return;
  const way = direction(ui.view, view, visibleSections(off));
  if (view && location.hash !== '#' + view) history.pushState(null, '', '#' + view);
  ui.view = view;
  scroller.scrollTop = 0;
  render();
  enter(way);
  if (view === 'settings') checkVersion();
};

export const renderNav = () => {
  const sections = [...visibleSections(off), 'saved'];
  // A section of a module that went off sends the view to the first one that is on.
  if (!sections.includes(ui.view)) ui.view = sections[0];
  if (location.hash !== '#' + ui.view) history.replaceState(null, '', '#' + ui.view);
  document.querySelector('.brand').href = '#' + sections[0];
  const option = key => new Option(t('nav.' + key), key);
  const groups = groupCalculators(sections).map(({ category, ids }) =>
    el('optgroup', { label: t('category.' + category) }, ids.map(option)),
  );
  const picker = $('route');
  picker.replaceChildren(...groups, option('settings'), option('saved'));
  picker.value = ui.view;
  for (const box of document.querySelectorAll('[data-module]')) {
    box.checked = !off.includes(box.dataset.module);
  }
  $('saved-link').setAttribute('aria-current', ui.view === 'saved' ? 'page' : 'false');
  document.querySelectorAll('.nav-item').forEach((button) => {
    if (button.dataset.view === 'settings') button.setAttribute('aria-label', t('nav.settings'));
    showNavButton(button, sections.includes(button.dataset.view));
    if (button.dataset.view === ui.view) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
};

export const bind = () => {
  ui.view = location.hash.slice(1) || 'loan';
  $('route').addEventListener('change', event => setView(event.target.value));
  window.addEventListener('hashchange', () => setView(location.hash.slice(1)));
  // A child of the content that shows later must not come in from a side.
  scroller.addEventListener('animationend', (event) => {
    if (event.animationName === 'enter') scroller.classList.remove('enter-next', 'enter-previous');
  });
  document.querySelectorAll('.nav-item').forEach((button) => {
    button.addEventListener('click', () => setView(button.dataset.view));
  });
  // A horizontal slide changes the section (NAV-2). A field keeps its drag for the selection, and a
  // table keeps its drag for its own scroll.
  let sectionSlide = null;
  document.addEventListener('pointerdown', (event) => {
    sectionSlide = null;
    if (!event.isPrimary || event.button !== 0 || ui.onboarding !== null) return;
    if (!event.target.closest('.app-header, main') || event.target.closest('input, textarea, select, button, a, .scroll')) return;
    sectionSlide = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  });
  document.addEventListener('pointerup', (event) => {
    if (sectionSlide?.pointerId !== event.pointerId) return;
    const view = slideTo(ui.view, event.clientX - sectionSlide.x, event.clientY - sectionSlide.y, visibleSections(off));
    sectionSlide = null;
    if (!view) return;
    // The click that follows a slide must not press the button below the finger.
    guardClick();
    setView(view);
  });
  document.addEventListener('pointercancel', () => {
    sectionSlide = null;
  });
};
