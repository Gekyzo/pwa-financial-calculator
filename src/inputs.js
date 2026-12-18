import { APP_SLUG } from '#config';
import { IDS, CALCULATORS, shownFields } from '#calculators';
import { parseNumber, formatInput } from '#number';
import { FORMATS } from '#i18n';

// The doc of the app: the text of each field as the user typed it, by calculator, and the format
// that the texts are in (CALC-11). A field with no text shows its initial value.
export const INPUTS_KEY = `${APP_SLUG}.inputs`;
export const MAX_TEXT = 40;

export const emptyInputs = () => ({ version: 1, inputs: {} });

const units = ['months', 'years'];
const termOf = (id) => CALCULATORS[id]?.fields.find((field) => units.includes(field.kind));
const fieldOf = (id, name) => name === 'termUnit' && termOf(id)
  ? { kind: 'choice', options: units, initial: termOf(id).kind }
  : CALCULATORS[id]?.fields.find((field) => field.name === name) ?? null;

// The text of each field of a calculator: the stored one, else its initial value in the format
// `locale`.
export const textsOf = (state, id, locale) =>
  ({
    ...(units.includes(state.inputs[id]?.termUnit) && termOf(id) ? { termUnit: state.inputs[id].termUnit } : {}),
    ...Object.fromEntries(CALCULATORS[id].fields.map((field) => {
      const stored = state.inputs[id]?.[field.name];
      if (stored !== undefined) return [field.name, stored];
      return [field.name, field.kind === 'choice' ? field.initial : formatInput(field.initial, locale)];
    })),
  });

export const setInput = (state, id, name, text) => {
  if (!fieldOf(id, name)) return { state, error: { key: 'error.fieldMissing' } };
  const clean = String(text ?? '').slice(0, MAX_TEXT);
  const own = { ...state.inputs[id], [name]: clean };
  return { state: { ...state, inputs: { ...state.inputs, [id]: own } } };
};

export const termOptions = (field, texts) => {
  if (!units.includes(field.kind)) return null;
  const unit = units.includes(texts.termUnit) ? texts.termUnit : field.kind;
  const scale = unit === field.kind ? 1 : unit === 'months' ? 12 : 1 / 12;
  return { unit, max: field.max * scale, min: field.whole ? 1 : field.min * scale };
};

export const switchTermUnit = (state, id, unit, locale) => {
  const field = termOf(id);
  if (!field || !units.includes(unit)) return state;
  const texts = textsOf(state, id, locale);
  if (termOptions(field, texts).unit === unit) return state;
  const next = setInput(state, id, 'termUnit', unit).state;
  const { value, error } = parseNumber(texts[field.name], locale);
  if (error) return next;
  const converted = unit === 'months' ? asMonths(value) : value / 12;
  return setInput(next, id, field.name, formatInput(converted, locale)).state;
};

// Back to the initial values of one calculator.
export const resetInputs = (state, id) => {
  if (!CALCULATORS[id]) return { state, error: { key: 'error.fieldMissing' } };
  const { [id]: _, ...rest } = state.inputs;
  return { state: { ...state, inputs: rest } };
};

const checkField = (field, text, locale) => {
  if (field.kind === 'choice') return { value: field.options.includes(text) ? text : field.initial };
  const { value, error } = parseNumber(text, locale);
  if (error) return { error };
  if (value < field.min || value > field.max) {
    return { error: { key: 'error.outOfRange', params: { min: field.min, max: field.max } } };
  }
  if (field.whole && !Number.isInteger(value)) return { error: { key: 'error.notWhole' } };
  return { value };
};

// formatInput rounds years to six places. Recover whole months after that round trip.
function asMonths(years) {
  const months = years * 12;
  const nearest = Math.round(months);
  return Math.round(nearest / 12 * 1e6) / 1e6 === years ? nearest : months;
}

function checkTerm(field, term, text, locale) {
  const years = term.unit === 'years';
  const bounds = { ...field, ...term, whole: field.whole && !years };
  if (field.whole && years) bounds.min = 0.083333;
  const { value, error } = checkField(bounds, text, locale);
  if (error || (!field.whole && years)) return error ? { error } : { value };
  const months = years ? asMonths(value) : value;
  if (field.whole && !Number.isInteger(months)) return { error: { key: 'error.wholeMonths' } };
  return { value: field.kind === 'months' ? months : months / 12 };
}

// The value of each choice field: the typed option, or the first one. They decide which fields
// are asked.
export const choicesOf = (id, texts) =>
  Object.fromEntries(
    CALCULATORS[id].fields.filter((field) => field.kind === 'choice').map((field) => [field.name, checkField(field, texts[field.name]).value]),
  );

// The values of the fields that the screen asks, read in the format `locale`, or an error message
// for each field that is not valid.
export const validate = (id, texts, locale) => {
  const choices = choicesOf(id, texts);
  const values = { ...choices };
  const errors = {};
  for (const field of shownFields(id, choices)) {
    if (field.kind === 'choice') continue;
    const term = termOptions(field, texts);
    const { value, error } = term
      ? checkTerm(field, term, texts[field.name], locale)
      // Scenarios saved before withdrawal estimates lack this field.
      : checkField(field, texts[field.name] ?? (field.name === 'gainTax' ? String(field.initial) : undefined), locale);
    if (error) errors[field.name] = error;
    else values[field.name] = value;
  }
  return Object.keys(errors).length ? { errors } : { values };
};

// The results of a calculator for its texts: `{ results, table? }`, `{ errors }` for fields
// that are not valid, or `{ error }` when the values have no result.
export const calculate = (id, texts, locale) => {
  const { values, errors } = validate(id, texts, locale);
  return errors ? { errors } : CALCULATORS[id].compute(values);
};

// The doc with its texts in the format `locale` (CALC-12). A valid number is written again in the
// new format; any other text stays as typed. A doc with no format is taken to be in `locale`.
export const alignInputs = (state, locale) => {
  const from = state.format ?? locale;
  if (state.format === locale) return state;
  if (from === locale) return { ...state, format: locale };
  const inputs = Object.fromEntries(
    Object.entries(state.inputs).map(([id, own]) => [
      id,
      Object.fromEntries(
        Object.entries(own).map(([name, text]) => {
          if (fieldOf(id, name).kind === 'choice') return [name, text];
          const { value, error } = parseNumber(text, from);
          return [name, error ? text : formatInput(value, locale)];
        }),
      ),
    ]),
  );
  return { ...state, format: locale, inputs };
};

// A clean version 1 doc, or null. It keeps the texts of known fields and drops the rest. Add a
// migration here when the version goes up.
export const normalizeInputs = (data) => {
  if (typeof data !== 'object' || data === null || data.version !== 1) return null;
  if (typeof data.inputs !== 'object' || data.inputs === null || Array.isArray(data.inputs)) return null;
  const inputs = {};
  for (const id of IDS) {
    const own = data.inputs[id];
    if (typeof own !== 'object' || own === null) continue;
    const kept = Object.entries(own).filter(([name, text]) => fieldOf(id, name) && typeof text === 'string');
    if (kept.length) inputs[id] = Object.fromEntries(kept.map(([name, text]) => [name, text.slice(0, MAX_TEXT)]));
  }
  return FORMATS.includes(data.format) ? { version: 1, format: data.format, inputs } : { version: 1, inputs };
};
