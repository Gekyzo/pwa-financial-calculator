import { IDS } from '#calculators';
import { FORMATS } from '#i18n';
import { alignInputs, calculate, normalizeInputs, textsOf } from '#inputs';

export const scenarioFields = (record, format) => {
  const { type, fields } = record;
  const doc = { version: 1, format: record.format, inputs: { [type]: fields } };
  return textsOf(alignInputs(doc, format), type, format);
};

// Only accept complete records that can be displayed. Names are escaped by the view.
export const normalizeScenarios = (data) => {
  if (!Array.isArray(data)) return null;
  const seen = new Set();
  const records = [];
  for (const row of data) {
    if (!row || !Number.isSafeInteger(row.uid) || seen.has(row.uid)) return null;
    const { type, name, format, uid } = row;
    if (!IDS.includes(type) || !FORMATS.includes(format) || typeof name !== 'string' || !name.trim())
      return null;
    const doc = normalizeInputs({ version: 1, inputs: { [type]: row.fields }, format });
    const fields = doc.inputs[type];
    if (!fields || !calculate(type, fields, format).results) return null;
    records.push({ uid, name: name.slice(0, 64), type, format, fields });
    seen.add(uid);
  }
  return records;
};

export const saveScenario = (records, item) => [item, ...records.filter((r) => r.uid !== item.uid)];
export const removeScenarios = (records, ids) => records.filter((r) => !ids.includes(r.uid));

export const scenarioPage = (records, { filter, search, order, page, lang }) => {
  const query = search.trim().toLocaleLowerCase(lang);
  const matches = records.filter(
    (r) => (!filter || r.type === filter) && r.name.toLocaleLowerCase(lang).includes(query),
  );
  if (order !== 'recent') matches.sort((a, b) => a[order].localeCompare(b[order], lang));
  const pages = Math.ceil(matches.length / 6);
  const current = Math.max(1, Math.min(pages, page));
  return { rows: matches.slice(6 * (current - 1), 6 * current), current, pages, total: matches.length };
};
