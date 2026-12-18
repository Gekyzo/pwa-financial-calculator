// Local snapshot of Compound domain rules and catalogs for file:// use.
const en = (() => {
const salaryNote = 'Spain, 2026 · Common tax regime. Assumes a permanent contract for the full year, single, under 65, with no dependants or special deductions.';

return {
  'app.title': 'Financial calculator - Compound',
  'app.description': 'Calculator for loans, deposits, savings and interest',
  'nav.label': 'Sections',
  'nav.loan': 'Loan',
  'nav.deposit': 'Deposit',
  'nav.savings': 'Savings',
  'nav.interest': 'Interest',
  'nav.salary': 'Salary',
  'field.salaryMode': 'Salaries',
  'choice.salaryMode.single': 'One salary',
  'choice.salaryMode.compare': 'Compare two',
  'field.firstGross': 'Annual gross A (€)',
  'field.secondGross': 'Annual gross B (€)',
  'result.monthlyChange': 'Monthly net change (B − A)',
  'result.annualChange': 'Annual net change (B − A)',
  'result.extraChange': 'Change per extra payment (B − A)',
  'field.gross': 'Gross annual salary (€)',
  'field.payments': 'Payments per year',
  'result.monthlyNet': 'Estimated monthly take-home pay',
  'result.extraNet': 'Each extra payment after tax',
  'result.annualNet': 'Annual take-home pay',
  'result.social': 'Annual social security',
  'result.irpf': 'Annual income tax withheld',
  'result.irpfRate': 'Withholding rate',
  'choice.payments.12': '12',
  'choice.payments.14': '14',
  'about.payments.12': salaryNote,
  'about.payments.14': `All 14 gross payments are equal. Social security is deducted from the 12 regular payments. ${salaryNote}`,
  'field.amount': 'Amount (€)',
  'field.rate': 'Annual rate (%)',
  'field.years': 'Term (years)',
  'field.months': 'Term (months)',
  'field.tax': 'Withholding (%)',
  'field.initial': 'Initial amount (€)',
  'field.monthly': 'Monthly contribution (€)',
  'field.principal': 'Principal (€)',
  'field.interest': 'Interest (€)',
  'field.compounding': 'Interest paid',
  'field.solve': 'Solve for',
  'choice.compounding.maturity': 'At maturity',
  'choice.compounding.monthly': 'Monthly',
  'choice.compounding.annual': 'Yearly',
  'choice.solve.interest': 'Interest',
  'choice.solve.principal': 'Principal',
  'choice.solve.rate': 'Rate',
  'choice.solve.years': 'Term',
  'about.solve.interest': 'Finds the money that you earn or pay in interest. Enter the principal, the annual rate and the term. In simple interest the interest is not added to the principal, so each year gives the same amount.',
  'about.solve.principal': 'Finds the principal that you need to get an amount of interest in a term. Enter the interest that you want, the annual rate and the term. Use it to know how much to invest to reach an amount.',
  'about.solve.rate': 'Finds the annual rate, as a percent, that a principal needs to give an amount of interest in a term. Enter the principal, the interest and the term. Use it to know what an offer really pays.',
  'about.solve.years': 'Finds the years that a principal takes to give an amount of interest. Enter the principal, the annual rate and the interest. The result is in years, with decimals.',
  'result.payment': 'Monthly payment',
  'result.totalInterest': 'Total interest',
  'result.totalPaid': 'Total paid',
  'result.final': 'Final amount',
  'result.net': 'Net interest',
  'result.gross': 'Gross interest',
  'result.withheld': 'Withheld',
  'result.apy': 'APY',
  'result.contributed': 'Total contributed',
  'result.interest': 'Interest',
  'result.principal': 'Principal',
  'result.rate': 'Annual rate',
  'result.years': 'Term in years',
  'column.loan.year': 'Year',
  'column.loan.principal': 'Repaid',
  'column.loan.interest': 'Interest',
  'column.loan.balance': 'Owed',
  'column.savings.year': 'Year',
  'column.savings.contributed': 'Put in',
  'column.savings.interest': 'Interest',
  'column.savings.balance': 'Balance',
  'calc.schedule': 'Table by year',
  'calc.reset': 'Initial values',
  'nav.settings': 'Settings',
  'onboarding.label': 'Introduction',
  'onboarding.skip': 'Skip',
  'onboarding.next': 'Next',
  'onboarding.start': 'Start',
  'onboarding.page': 'Page {page} of {total}',
  'onboarding.welcome.title': 'Four calculators',
  'onboarding.welcome.text': 'Loan or mortgage, term deposit, savings and simple interest.\nThe result changes as you type, and the last values are kept.',
  'onboarding.offline.title': 'Works offline',
  'onboarding.offline.text': 'Install the app from `Settings`. It works with no network, and tells you when a new version is ready.',
  'settings.backup': 'Backup',
  'settings.preferences': 'Preferences',
  'settings.export': 'Export',
  'settings.import': 'Import',
  'settings.reset': 'Delete all data',
  'reset.confirm': 'Delete all data? This deletes the values of the calculators and the preferences. Export a backup first to keep them.',
  'settings.language': 'Language',
  'settings.format': 'Number and date format',
  'settings.automatic': 'Automatic',
  'settings.hand': 'Hand',
  'settings.handRight': 'Right',
  'settings.handLeft': 'Left',
  'settings.theme': 'Theme',
  'settings.themeLight': 'Light',
  'settings.themeDark': 'Dark',
  'settings.modules': 'Modules',
  'settings.app': 'App',
  'settings.install': 'Install the app',
  'settings.help': 'Help',
  'settings.onboarding': 'Show the introduction',
  'settings.whatsNew': "What's new",
  'whatsNew.title': "What's new",
  'whatsNew.version': 'Version {version} · {date}',
  'whatsNew.close': 'Close',
  'settings.update': 'Update',
  'version.running': 'Version {version} · {date}',
  'version.none': 'Unknown version',
  'version.checking': 'Checking…',
  'version.available': 'Version {version} available',
  'version.current': 'Up to date',
  'version.unknown': 'Offline',
  'toast.undo': 'Undo',
  'toast.update': 'A new version is ready.',
  'toast.imported': 'Backup imported.',
  'import.confirm': 'Replace the data with the data of the backup?',
  'error.notSaved': 'The change was not saved: storage is not available.',
  'error.noStorage': 'Storage is not available: changes are not saved.',
  'error.resetFailed': 'The data could not be deleted.',
  'error.updateFailed': 'The update failed.',
  'error.invalidJson': 'The file is not JSON.',
  'error.notBackup': 'The file is not a backup of this app.',
  'error.required': 'Enter a number.',
  'error.notNumber': 'That is not a number.',
  'error.badGrouping': 'Use “{decimal}” for decimals and “{group}” for thousands.',
  'error.zeroDivisor': 'No solution: a value is 0.',
  'error.outOfRange': 'Between {min} and {max}.',
  'error.notWhole': 'No decimals.',
  'error.fieldMissing': 'That field does not exist.',
};
})();
const notesen = "# Release notes\n\nWhat changes for you in each version of the app. The newest version is first.\n\n## Unreleased\n\n- Compare two gross salaries to see the net difference per month, per year and per extra payment.\n- Estimate your take-home pay in Spain from your gross annual salary, with 12 or 14 payments.\n\n## 0.1.13 - 2026-10-31\n\n- **Delete all data** in Settings removes the values of the calculators and the preferences from this device, and the app starts as new.\n- In **What's new**, the words in bold show in bold, and no longer with asterisks.\n\n## 0.1.12 - 2026-10-28\n\n- The app has a new icon: a stack of gold coins with a green sprout.\n\n## 0.1.11 - 2026-10-25\n\n- In Spanish, the annual rate is now called \"tipo anual\", and the rate option of Simple interest is \"Tipo\", so it is not confused with \"Intereses\".\n\n## 0.1.10 - 2026-10-25\n\n- In Simple interest, the highlight of the choice to calculate sits under the option you chose.\n- In Simple interest, a paragraph under the choice to calculate says what each option calculates and what to enter.\n\n## 0.1.9 - 2026-10-24\n\n- The title of the app is in the language of the app, for example in the window and the list of open apps.\n\n## 0.1.8 - 2026-10-24\n\n- `Settings` › `Help` › `What's new` lists what changes in each version. After an update, it opens by itself once.\n";
const es = (() => {
const salaryNote = 'España, 2026 · Régimen común. Se supone un contrato indefinido todo el año, una persona soltera menor de 65 años sin dependientes ni deducciones especiales.';

return {
  'app.title': 'Calculadora financiera - Compound',
  'app.description': 'Calculadora de préstamos, depósitos, ahorro e intereses',
  'nav.label': 'Secciones',
  'nav.loan': 'Préstamo',
  'nav.deposit': 'Depósito',
  'nav.savings': 'Ahorro',
  'nav.interest': 'Interés',
  'nav.salary': 'Sueldo',
  'field.salaryMode': 'Sueldos',
  'choice.salaryMode.single': 'Un sueldo',
  'choice.salaryMode.compare': 'Comparar dos',
  'field.firstGross': 'Bruto anual A (€)',
  'field.secondGross': 'Bruto anual B (€)',
  'result.monthlyChange': 'Cambio neto mensual (B − A)',
  'result.annualChange': 'Cambio neto anual (B − A)',
  'result.extraChange': 'Cambio por extra (B − A)',
  'field.gross': 'Salario bruto anual (€)',
  'field.payments': 'Pagas al año',
  'result.monthlyNet': 'Neto mensual estimado',
  'result.extraNet': 'Cada paga extra neta',
  'result.annualNet': 'Neto anual',
  'result.social': 'Seguridad Social anual',
  'result.irpf': 'IRPF retenido al año',
  'result.irpfRate': 'Tipo de retención',
  'choice.payments.12': '12',
  'choice.payments.14': '14',
  'about.payments.12': salaryNote,
  'about.payments.14': `Las 14 pagas tienen el mismo bruto. La Seguridad Social se descuenta en las 12 ordinarias. ${salaryNote}`,
  'field.amount': 'Importe (€)',
  'field.rate': 'Tipo anual (%)',
  'field.years': 'Plazo (años)',
  'field.months': 'Plazo (meses)',
  'field.tax': 'Retención (%)',
  'field.initial': 'Capital inicial (€)',
  'field.monthly': 'Aportación mensual (€)',
  'field.principal': 'Capital (€)',
  'field.interest': 'Intereses (€)',
  'field.compounding': 'Pago de intereses',
  'field.solve': 'Calcular',
  'choice.compounding.maturity': 'Al vencimiento',
  'choice.compounding.monthly': 'Mensual',
  'choice.compounding.annual': 'Anual',
  'choice.solve.interest': 'Intereses',
  'choice.solve.principal': 'Capital',
  'choice.solve.rate': 'Tipo',
  'choice.solve.years': 'Plazo',
  'about.solve.interest': 'Calcula el dinero que ganas o pagas en intereses. Escribe el capital, el tipo anual y el plazo. En el interés simple los intereses no se suman al capital, así que cada año dan lo mismo.',
  'about.solve.principal': 'Calcula el capital que necesitas para obtener unos intereses en un plazo. Escribe los intereses que quieres, el tipo anual y el plazo. Sirve para saber cuánto invertir para llegar a una cantidad.',
  'about.solve.rate': 'Calcula el tipo anual, en porcentaje, que necesita un capital para dar unos intereses en un plazo. Escribe el capital, los intereses y el plazo. Sirve para saber cuánto rinde de verdad una oferta.',
  'about.solve.years': 'Calcula los años que tarda un capital en dar unos intereses. Escribe el capital, el tipo anual y los intereses. El resultado está en años, con decimales.',
  'result.payment': 'Cuota mensual',
  'result.totalInterest': 'Intereses totales',
  'result.totalPaid': 'Total pagado',
  'result.final': 'Importe final',
  'result.net': 'Intereses netos',
  'result.gross': 'Intereses brutos',
  'result.withheld': 'Retención',
  'result.apy': 'TAE',
  'result.contributed': 'Total aportado',
  'result.interest': 'Intereses',
  'result.principal': 'Capital',
  'result.rate': 'Tipo anual',
  'result.years': 'Plazo en años',
  'column.loan.year': 'Año',
  'column.loan.principal': 'Amortizado',
  'column.loan.interest': 'Intereses',
  'column.loan.balance': 'Pendiente',
  'column.savings.year': 'Año',
  'column.savings.contributed': 'Aportado',
  'column.savings.interest': 'Intereses',
  'column.savings.balance': 'Saldo',
  'calc.schedule': 'Cuadro por años',
  'calc.reset': 'Valores iniciales',
  'nav.settings': 'Ajustes',
  'onboarding.label': 'Introducción',
  'onboarding.skip': 'Saltar',
  'onboarding.next': 'Siguiente',
  'onboarding.start': 'Empezar',
  'onboarding.page': 'Página {page} de {total}',
  'onboarding.welcome.title': 'Cuatro calculadoras',
  'onboarding.welcome.text': 'Préstamo o hipoteca, depósito a plazo, ahorro e interés simple.\nEl resultado cambia mientras escribes, y se guardan los últimos datos.',
  'onboarding.offline.title': 'Funciona sin conexión',
  'onboarding.offline.text': 'Instala la aplicación desde `Ajustes`. Funciona sin red, y te avisa cuando hay una versión nueva.',
  'settings.backup': 'Copia de seguridad',
  'settings.preferences': 'Preferencias',
  'settings.export': 'Exportar',
  'settings.import': 'Importar',
  'settings.reset': 'Borrar todos los datos',
  'reset.confirm': '¿Borrar todos los datos? Se borran los valores de las calculadoras y las preferencias. Exporta una copia antes si quieres conservarlos.',
  'settings.language': 'Idioma',
  'settings.format': 'Formato de números y fechas',
  'settings.automatic': 'Automático',
  'settings.hand': 'Mano',
  'settings.handRight': 'Derecha',
  'settings.handLeft': 'Izquierda',
  'settings.theme': 'Tema',
  'settings.themeLight': 'Claro',
  'settings.themeDark': 'Oscuro',
  'settings.modules': 'Módulos',
  'settings.app': 'Aplicación',
  'settings.install': 'Instalar la aplicación',
  'settings.help': 'Ayuda',
  'settings.onboarding': 'Ver la introducción',
  'settings.whatsNew': 'Novedades',
  'whatsNew.title': 'Novedades',
  'whatsNew.version': 'Versión {version} · {date}',
  'whatsNew.close': 'Cerrar',
  'settings.update': 'Actualizar',
  'version.running': 'Versión {version} · {date}',
  'version.none': 'Versión desconocida',
  'version.checking': 'Comprobando…',
  'version.available': 'Versión {version} disponible',
  'version.current': 'Al día',
  'version.unknown': 'Sin conexión',
  'toast.undo': 'Deshacer',
  'toast.update': 'Hay una versión nueva.',
  'toast.imported': 'Copia importada.',
  'import.confirm': '¿Sustituir los datos por los de la copia?',
  'error.notSaved': 'El cambio no se ha guardado: el almacenamiento no está disponible.',
  'error.noStorage': 'El almacenamiento no está disponible: los cambios no se guardan.',
  'error.resetFailed': 'No se pudieron borrar los datos.',
  'error.updateFailed': 'No se pudo actualizar.',
  'error.invalidJson': 'El archivo no es JSON.',
  'error.notBackup': 'El archivo no es una copia de esta aplicación.',
  'error.required': 'Escribe un número.',
  'error.notNumber': 'No es un número.',
  'error.badGrouping': 'Usa «{decimal}» para los decimales y «{group}» para los miles.',
  'error.zeroDivisor': 'No tiene solución: un valor es 0.',
  'error.outOfRange': 'Entre {min} y {max}.',
  'error.notWhole': 'Sin decimales.',
  'error.fieldMissing': 'Ese campo no existe.',
};
})();
const noteses = "# Notas de la versión\n\nLo que cambia para ti en cada versión de la app. La versión más nueva va primero.\n\n## Unreleased\n\n- Compara dos sueldos brutos para ver la diferencia neta al mes, al año y en cada paga extra.\n- Calcula tu sueldo neto en España a partir del bruto anual y consulta cuánto cobrarías en 12 o 14 pagas.\n\n## 0.1.13 - 2026-10-31\n\n- **Borrar todos los datos** en Ajustes borra los valores de las calculadoras y las preferencias de este dispositivo, y la app empieza como nueva.\n- En **Novedades**, las palabras en negrita se ven en negrita, y ya no con asteriscos.\n\n## 0.1.12 - 2026-10-28\n\n- La app tiene un icono nuevo: una pila de monedas de oro con un brote verde.\n\n## 0.1.11 - 2026-10-25\n\n- El interés anual se llama ahora tipo anual, y la opción Interés de Interés simple se llama Tipo, para no confundirla con Intereses.\n\n## 0.1.10 - 2026-10-25\n\n- En Interés simple, la marca de lo que quieres calcular queda bajo la opción que eliges.\n- En Interés simple, un párrafo bajo la elección de qué calcular dice qué calcula cada opción y qué datos escribir.\n\n## 0.1.9 - 2026-10-24\n\n- El título de la aplicación está en el idioma de la aplicación, por ejemplo en la ventana y en la lista de aplicaciones abiertas.\n\n## 0.1.8 - 2026-10-24\n\n- `Ajustes` › `Ayuda` › `Novedades` muestra lo que cambia en cada versión. Tras una actualización, se abre sola una vez.\n";

// i18n

const CATALOGS = { en, es };
const LANGUAGES = Object.keys(CATALOGS);
const FALLBACK = 'en';
// The name of each language, in that language.
const LANGUAGE_NAMES = {
  en: 'English',
  es: 'Español',
};

// The tag that `Intl` gets for a language whose bare code means another region there, such as
// `pt`, which is Brazilian Portuguese: `{ pt: 'pt-PT' }` for a European catalog.
const INTL_TAGS = {};
const intlTag = (lang) => INTL_TAGS[lang] ?? lang;

const base = (tag) => String(tag ?? '').toLowerCase().split('-')[0];

// The language to show: `stored` when it is supported, else the first supported base language of
// `preferred` (the value of `navigator.languages`), else the fallback.
const resolveLanguage = (preferred, stored) => {
  if (LANGUAGES.includes(stored)) return stored;
  return [preferred ?? []].flat().map(base).find((lang) => LANGUAGES.includes(lang)) ?? FALLBACK;
};

// The formats of numbers, money and dates, apart from the language of the texts (I18N-7).
const FORMATS = ['es-ES', 'en-GB', 'en-US'];
// The name of each format, in the language of its region.
const FORMAT_NAMES = {
  'es-ES': 'España',
  'en-GB': 'United Kingdom',
  'en-US': 'United States',
};
// The format of a language when the phone gives no region that is offered.
const LANGUAGE_FORMATS = { es: 'es-ES', en: 'en-GB' };

const regionOf = (tag) => String(tag ?? '').toUpperCase().split('-')[1] ?? '';

// The format to use (I18N-8): `stored` when it is offered, else the first tag of `preferred`
// (`navigator.languages`) whose region is the region of a format, so that `en-ES` gives `es-ES`,
// else the format of `lang`.
const resolveFormat = (preferred, stored, lang) => {
  if (FORMATS.includes(stored)) return stored;
  for (const tag of [preferred ?? []].flat()) {
    const region = regionOf(tag);
    const format = region && FORMATS.find((one) => regionOf(one) === region);
    if (format) return format;
  }
  return LANGUAGE_FORMATS[lang] ?? LANGUAGE_FORMATS[FALLBACK];
};

// One pass, with a function: a parameter that holds `{name}` or `$&` goes in as typed.
const fill = (text, params) =>
  text.replace(/\{(\w+)\}/g, (match, name) => (Object.hasOwn(params, name) ? String(params[name]) : match));

// `t(key, params)` for one language. An entry is a text, or `{ one, other }` selected by `params.count`.
const translator = (lang, catalogs = CATALOGS) => {
  const rules = new Intl.PluralRules(intlTag(lang));
  return (key, params = {}) => {
    const entry = catalogs[lang]?.[key] ?? catalogs[FALLBACK]?.[key];
    if (entry === undefined) return key;
    const text = typeof entry === 'string' ? entry : entry[rules.select(Number(params.count))] ?? entry.other;
    return fill(text, params);
  };
};

// number
// Groups of thousands always show, four digits too: `1.000,50 €` in `es-ES` (CALC-2).
// The numbers that the user types, and the text of a result in a format (`locale`, such as
// `es-ES`), which is apart from the language of the texts (I18N-7).

// Spaces of every kind, which a phone or a copy puts between groups of digits.
const SPACES = /[\s  ]/g;
const escape = (mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The marks of a format: `{ group, decimal }`, `{ group: '.', decimal: ',' }` for `es-ES`.
const separatorsOf = (locale) => {
  const parts = new Intl.NumberFormat(locale, { useGrouping: 'always' }).formatToParts(12345.6);
  const mark = (type) => parts.find((part) => part.type === type).value;
  return { group: mark('group'), decimal: mark('decimal') };
};

// The value of a typed number in the format `locale`, or an error message (CALC-1). Spaces are
// dropped. The thousands mark of the format must split the digits in groups of three, and the
// decimal mark comes at most one time: in `es-ES`, `200.000,5` is valid and `3.2` is not.
const parseNumber = (text, locale) => {
  const clean = String(text ?? '').replace(SPACES, '');
  if (!clean) return { error: { key: 'error.required' } };
  const { group, decimal } = separatorsOf(locale);
  const [g, d] = [escape(group), escape(decimal)];
  if (!new RegExp(`^-?[\\d${g}${d}]+$`).test(clean)) return { error: { key: 'error.notNumber' } };
  const valid = new RegExp(`^-?(\\d+|\\d{1,3}(${g}\\d{3})+)(${d}\\d+)?$`);
  if (!valid.test(clean)) return { error: { key: 'error.badGrouping', params: { group, decimal } } };
  return { value: Number(clean.replaceAll(group, '').replace(decimal, '.')) };
};

// Rounded to cents, with the half going away from zero.
const round2 = (n) => Math.sign(n) * Math.round((Math.abs(n) + Number.EPSILON) * 100) / 100;

const formatMoney = (n, locale) =>
  new Intl.NumberFormat(locale, { style: 'currency', currency: 'EUR', useGrouping: 'always' }).format(n);

// `n` is a percentage: 3.2 is 3.2 %.
const formatPercent = (n, locale) =>
  new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 3, useGrouping: 'always' }).format(n / 100);

// A number with no unit, with at most two decimals.
const formatNumber = (n, locale) => new Intl.NumberFormat(locale, { maximumFractionDigits: 2, useGrouping: 'always' }).format(n);

// A number for an input field, with the marks of the format, that parseNumber reads back.
const formatInput = (n, locale) =>
  new Intl.NumberFormat(locale, { useGrouping: 'always', maximumFractionDigits: 6 }).format(n);

// loan

// A loan or a mortgage with a fixed monthly payment (French amortisation). `rate` is the annual
// nominal rate in percent. The schedule is in cents: each month pays the interest of the balance
// and the rest of the payment goes to the principal; the last month pays what is left, so the
// balance closes at 0.
const loan = ({ amount, rate, years }) => {
  const months = Math.round(years * 12);
  const i = rate / 100 / 12;
  const payment = round2(i === 0 ? amount / months : (amount * i) / (1 - (1 + i) ** -months));
  const byYear = [];
  let balance = amount;
  let totalInterest = 0;
  for (let month = 1; month <= months; month += 1) {
    const interest = round2(balance * i);
    const principal = month === months ? balance : Math.min(round2(payment - interest), balance);
    balance = round2(balance - principal);
    totalInterest = round2(totalInterest + interest);
    const year = Math.ceil(month / 12);
    const row = byYear[year - 1] ?? (byYear[year - 1] = { year, principal: 0, interest: 0, balance });
    row.principal = round2(row.principal + principal);
    row.interest = round2(row.interest + interest);
    row.balance = balance;
  }
  return { payment, months, totalInterest, totalPaid: round2(amount + totalInterest), years: byYear };
};

// deposit
// The ways a term deposit pays its interest.
const COMPOUNDING = ['maturity', 'monthly', 'annual'];

// The growth factor of 1 € over `months` at the annual rate `r` (a fraction).
const GROWTH = {
  maturity: (r, months) => 1 + (r * months) / 12,
  monthly: (r, months) => (1 + r / 12) ** months,
  annual: (r, months) => (1 + r) ** (months / 12),
};

// A term deposit. `rate` is the annual nominal rate (TIN) and `tax` the withholding on the
// interest, both in percent. `apy` is the effective annual rate (TAE) in percent.
const deposit = ({ amount, rate, months, compounding, tax }) => {
  const growth = GROWTH[compounding] ?? GROWTH.maturity;
  const r = rate / 100;
  const gross = amount * (growth(r, months) - 1);
  const withheld = (gross * tax) / 100;
  const net = gross - withheld;
  const apy = ((growth(r, months) ** (12 / months)) - 1) * 100;
  return { gross, tax: withheld, net, final: amount + net, apy };
};

// savings
// Savings with an initial amount and a contribution at the end of each month, compounded
// monthly. `rate` is the annual nominal rate in percent. Each row of `years` holds what was put
// in up to the end of that year, the interest of that year and the balance at its end.
const savings = ({ initial, monthly, rate, years }) => {
  const months = Math.round(years * 12);
  const i = rate / 100 / 12;
  const byYear = [];
  let balance = initial;
  for (let month = 1; month <= months; month += 1) {
    const interest = balance * i;
    balance += interest + monthly;
    const year = Math.ceil(month / 12);
    const row = byYear[year - 1] ?? (byYear[year - 1] = { year, contributed: 0, interest: 0, balance });
    row.contributed = initial + monthly * month;
    row.interest += interest;
    row.balance = balance;
  }
  const contributed = initial + monthly * months;
  return { final: balance, contributed, interest: balance - contributed, years: byYear };
};

// interest
// The unknowns that the simple interest calculator can solve, in the order of its choice.
const SOLVE = ['interest', 'principal', 'rate', 'years'];

const ratio = (top, bottom) => (bottom === 0 ? { error: { key: 'error.zeroDivisor' } } : { value: top / bottom });

// Simple interest, `I = P·r·t`, with `rate` in percent a year and `years` the time. Gives the
// unknown named by `solve` from the other three, or an error when it has no single value.
const simpleInterest = ({ solve, principal, rate, years, interest }) => {
  const r = rate / 100;
  switch (solve) {
    case 'principal':
      return ratio(interest, r * years);
    case 'rate': {
      const result = ratio(interest, principal * years);
      return result.error ? result : { value: result.value * 100 };
    }
    case 'years':
      return ratio(interest, principal * r);
    default:
      return { value: principal * r * years };
  }
};

// salary
// Spain, 2026. General scheme, permanent contract, uniform monthly contribution base.
// Employee shares for common contingencies, unemployment, training and MEI, plus solidarity.
const cents = (value) => Math.round(value * 100) / 100;

const contributions = (gross) => {
  const cap = 5101.20 * 12;
  const excess = Math.max(0, gross - cap);
  return cents(Math.min(gross, cap) * (0.047 + 0.0155 + 0.001 + 0.0015)
    + Math.min(excess, cap * 0.1) * 0.0019
    + Math.min(Math.max(0, excess - cap * 0.1), cap * 0.4) * 0.0021
    + Math.max(0, excess - cap * 0.5) * 0.0024);
};

// AEAT withholding algorithm, situation 3, under 65, no dependants.
const workReduction = (income) => {
  if (income <= 14852) return 7302;
  if (income <= 17673.52) return cents(7302 - 1.75 * (income - 14852));
  if (income < 19747.50) return cents(2364.34 - 1.14 * (income - 17673.52));
  return 0;
};

const scale = (base) => {
  if (base > 300000) return 125901.50 + (base - 300000) * 0.47;
  if (base > 60000) return 17901.50 + (base - 60000) * 0.45;
  if (base > 35200) return 8725.50 + (base - 35200) * 0.37;
  if (base > 20200) return 4225.50 + (base - 20200) * 0.30;
  if (base > 12450) return 2365.50 + (base - 12450) * 0.24;
  return base * 0.19;
};

const salary = ({ gross, payments }) => {
  const social = contributions(gross);
  const income = gross - social;
  const base = Math.max(0, income - 2000 - workReduction(income));
  const quota = Math.max(0, scale(base) - scale(5550));
  const limit = gross <= 35200 ? Math.max(0, gross - 15876) * 0.43 : Infinity;
  const rate = gross ? Math.floor(Math.min(quota, limit) * 10000 / gross) / 100 : 0;
  const withheld = cents(gross * rate / 100);
  const afterTax = gross - withheld;
  // Contributions for extra payments are spread over the twelve ordinary payslips.
  const extra = payments === '14' ? afterTax / 14 : 0;
  const annual = cents(afterTax - social);
  return { monthly: cents((annual - 2 * extra) / 12), extra: cents(extra), annual, social, withheld, rate };
};

// calculators

// The calculators, in the order of the navigation. A field is a number of a `kind` (money,
// percent, years, months) between `min` and `max`, whole when `whole`, or a `choice` of
// `options`, with a paragraph about the chosen option when `explained`. `initial` is its value before the user types one. `compute` takes the values of the
// fields and gives the results as `{ key, kind, value }` and, for some, a table by year.
const IDS = ['loan', 'deposit', 'savings', 'interest', 'salary'];

const MAX_MONEY = 1e9;
const money = (name, initial, min = 0.01) => ({ name, kind: 'money', min, max: MAX_MONEY, initial });
const percent = (name, initial) => ({ name, kind: 'percent', min: 0, max: 100, initial });
const choice = (name, options, explained = false) => ({ name, kind: 'choice', options, initial: options[0], explained });

const result = (key, kind, value) => ({ key, kind, value });

const CALCULATORS = {
  loan: {
    fields: [money('amount', 200000), percent('rate', 3.2), { name: 'years', kind: 'years', min: 1, max: 50, whole: true, initial: 25 }],
    compute: (values) => {
      const out = loan(values);
      return {
        results: [
          result('payment', 'money', out.payment),
          result('totalInterest', 'money', out.totalInterest),
          result('totalPaid', 'money', out.totalPaid),
        ],
        table: {
          columns: [
            { key: 'year', kind: 'count' },
            { key: 'principal', kind: 'money' },
            { key: 'interest', kind: 'money' },
            { key: 'balance', kind: 'money' },
          ],
          rows: out.years,
        },
      };
    },
  },
  deposit: {
    fields: [
      money('amount', 10000),
      percent('rate', 3),
      { name: 'months', kind: 'months', min: 1, max: 120, whole: true, initial: 12 },
      choice('compounding', COMPOUNDING),
      percent('tax', 19),
    ],
    compute: (values) => {
      const out = deposit(values);
      return {
        results: [
          result('final', 'money', out.final),
          result('net', 'money', out.net),
          result('gross', 'money', out.gross),
          result('withheld', 'money', out.tax),
          result('apy', 'percent', out.apy),
        ],
      };
    },
  },
  savings: {
    fields: [
      money('initial', 1000, 0),
      money('monthly', 100, 0),
      percent('rate', 5),
      { name: 'years', kind: 'years', min: 1, max: 60, whole: true, initial: 10 },
    ],
    compute: (values) => {
      const out = savings(values);
      return {
        results: [
          result('final', 'money', out.final),
          result('contributed', 'money', out.contributed),
          result('interest', 'money', out.interest),
        ],
        table: {
          columns: [
            { key: 'year', kind: 'count' },
            { key: 'contributed', kind: 'money' },
            { key: 'interest', kind: 'money' },
            { key: 'balance', kind: 'money' },
          ],
          rows: out.years,
        },
      };
    },
  },
  interest: {
    fields: [
      choice('solve', SOLVE, true),
      money('principal', 5000),
      percent('rate', 4),
      { name: 'years', kind: 'years', min: 0.01, max: 100, initial: 3 },
      money('interest', 600, 0),
    ],
    // The field that the calculator solves is not asked.
    hidden: (values) => [values.solve],
    compute: (values) => {
      const out = simpleInterest(values);
      if (out.error) return out;
      const kind = { interest: 'money', principal: 'money', rate: 'percent', years: 'years' }[values.solve];
      return { results: [result(values.solve, kind, out.value)] };
    },
  },
  salary: {
    fields: [
      choice('salaryMode', ['single', 'compare']),
      money('gross', 30000, 0),
      money('secondGross', 35000, 0),
      choice('payments', ['12', '14'], true),
    ],
    hidden: (values) => values.salaryMode === 'compare' ? [] : ['secondGross'],
    compute: (values) => {
      const first = salary(values);
      const second = values.salaryMode === 'compare'
        ? salary({ gross: values.secondGross, payments: values.payments })
        : null;
      const results = [];
      const add = (key, name, kind = 'money') => {
        const item = result(key, kind, first[name]);
        if (second) item.second = second[name];
        results.push(item);
      };
      if (second) {
        const difference = (name) => Math.round((second[name] - first[name]) * 100) / 100;
        results.push(result('monthlyChange', 'money', difference('monthly')));
        results.push(result('annualChange', 'money', difference('annual')));
        if (values.payments === '14') results.push(result('extraChange', 'money', difference('extra')));
      }
      add('monthlyNet', 'monthly');
      if (values.payments === '14') add('extraNet', 'extra');
      add('annualNet', 'annual');
      add('social', 'social');
      add('irpf', 'withheld');
      add('irpfRate', 'rate', 'percent');
      return { results };
    },
  },
};

// The fields of a calculator that the screen asks, for the values of its choice fields.
const shownFields = (id, values) => {
  const { fields, hidden } = CALCULATORS[id];
  const skip = hidden ? hidden(values) : [];
  return fields.filter((field) => !skip.includes(field.name)).map((field) =>
    field.name === 'gross' && values.salaryMode === 'compare' ? { ...field, label: 'firstGross' } : field,
  );
};

// inputs

// The doc of the app: the text of each field as the user typed it, by calculator, and the format
// that the texts are in (CALC-11). A field with no text shows its initial value.
const INPUTS_KEY = `compound.demo.inputs`;
const MAX_TEXT = 40;

const emptyInputs = () => ({ version: 1, inputs: {} });

const fieldOf = (id, name) => CALCULATORS[id]?.fields.find((field) => field.name === name) ?? null;

// The text of each field of a calculator: the stored one, else its initial value in the format
// `locale`.
const textsOf = (state, id, locale) =>
  Object.fromEntries(
    CALCULATORS[id].fields.map((field) => {
      const stored = state.inputs[id]?.[field.name];
      if (stored !== undefined) return [field.name, stored];
      return [field.name, field.kind === 'choice' ? field.initial : formatInput(field.initial, locale)];
    }),
  );

const setInput = (state, id, name, text) => {
  if (!fieldOf(id, name)) return { state, error: { key: 'error.fieldMissing' } };
  const clean = String(text ?? '').slice(0, MAX_TEXT);
  const own = { ...state.inputs[id], [name]: clean };
  return { state: { ...state, inputs: { ...state.inputs, [id]: own } } };
};

// Back to the initial values of one calculator.
const resetInputs = (state, id) => {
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

// The value of each choice field: the typed option, or the first one. They decide which fields
// are asked.
const choicesOf = (id, texts) =>
  Object.fromEntries(
    CALCULATORS[id].fields.filter((field) => field.kind === 'choice').map((field) => [field.name, checkField(field, texts[field.name]).value]),
  );

// The values of the fields that the screen asks, read in the format `locale`, or an error message
// for each field that is not valid.
const validate = (id, texts, locale) => {
  const choices = choicesOf(id, texts);
  const values = { ...choices };
  const errors = {};
  for (const field of shownFields(id, choices)) {
    if (field.kind === 'choice') continue;
    const { value, error } = checkField(field, texts[field.name], locale);
    if (error) errors[field.name] = error;
    else values[field.name] = value;
  }
  return Object.keys(errors).length ? { errors } : { values };
};

// The results of a calculator for its texts: `{ results, table? }`, `{ errors }` for fields
// that are not valid, or `{ error }` when the values have no result.
const calculate = (id, texts, locale) => {
  const { values, errors } = validate(id, texts, locale);
  return errors ? { errors } : CALCULATORS[id].compute(values);
};

// The doc with its texts in the format `locale` (CALC-12). A valid number is written again in the
// new format; any other text stays as typed. A doc with no format is taken to be in `locale`.
const alignInputs = (state, locale) => {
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
const normalizeInputs = (data) => {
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

// version
// The version of a deploy: `{ version, date }`, read from `version.json`.
// `version` is a semantic version, `major.minor.patch`.

const SEMVER = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const LEVELS = ['major', 'minor', 'patch'];

const parts = (version) => version.split('.').map(Number);

// Returns the version in `data`, or null when the data is not a version.
const parseVersion = (data) => {
  if (!data || typeof data !== 'object') return null;
  const { version, date } = data;
  if (typeof version !== 'string' || !SEMVER.test(version)) return null;
  if (typeof date !== 'string' || Number.isNaN(Date.parse(date))) return null;
  return { version, date };
};

// Negative when `a` is older than `b`, positive when newer, 0 when equal.
const compareVersions = (a, b) => {
  const other = parts(b);
  return parts(a).reduce((order, part, index) => order || part - other[index], 0);
};

// Compares the running version with the deployed one: 'current', 'outdated' or 'unknown'.
const versionStatus = (running, latest) => {
  if (!running || !latest) return 'unknown';
  return compareVersions(latest.version, running.version) > 0 ? 'outdated' : 'current';
};

// The version of the next deploy. `level` is the part that goes up; the lower parts go to zero.
const nextVersion = (current, now, level = 'patch') => {
  const date = now.toISOString();
  if (!current) return { version: '1.0.0', date };
  const index = LEVELS.indexOf(level);
  const next = parts(current.version).map((part, at) => (at < index ? part : at === index ? part + 1 : 0));
  return { version: next.join('.'), date };
};

// The toast of a new deploy shows at most once per start, and only when the deploy is newer (VER-18).
const shouldOfferUpdate = (status, offered) => status === 'outdated' && !offered;

// whatsnew
// The release notes of `release-notes/<lang>.md`: what a user sees of each deploy.

const HEADING = /^## (\d+\.\d+\.\d+) - (\d{4}-\d{2}-\d{2})$/;

// The released versions of a file, in file order (newest first). `Unreleased`, a heading that
// is not `## X.Y.Z - YYYY-MM-DD` and a version with no `- ` note give no entry.
const parseNotes = (text) =>
  text
    .split(/^(?=## )/m)
    .map((block) => {
      const [heading, ...lines] = block.split('\n');
      const match = HEADING.exec(heading.trim());
      if (!match) return null;
      const notes = lines.filter((line) => line.startsWith('- ')).map((line) => line.slice(2).trim());
      return notes.length ? { version: match[1], date: match[2], notes } : null;
    })
    .filter(Boolean);

// The entries newer than `seen`. With no seen version there is nothing to show (first start).
const unseen = (entries, seen) =>
  seen ? entries.filter(({ version }) => compareVersions(version, seen) > 0) : [];

// The notes to show at a start and the seen version to store (null: store nothing). `store` goes
// in at once when `show` is empty, else when the sheet closes (VER-21).
// - A first start: the running version, so that the walkthrough stays the only text.
// - Notes that could not be read, or a screen covered by another layer: nothing, for a later start.
// - Otherwise the versions after `seen` up to the running one; `store` is the newest of them, so
//   a running version whose notes are not cached yet stays unseen, and `seen` never goes down.
const nextSeen = ({ entries, seen, running, loaded, blocked }) => {
  if (seen === null) return { show: [], store: running };
  if (!loaded || blocked) return { show: [], store: null };
  const show = unseen(entries, seen).filter(({ version }) => compareVersions(version, running) <= 0);
  return { show, store: show[0]?.version ?? null };
};

// onboarding
// The pages of the walkthrough of the first start, in their order.
const PAGES = ['welcome', 'offline'];

// The walkthrough shows at the start of a new install only: no seen flag and no stored state.
const shouldShow = ({ seen, hasState }) => !seen && !hasState;

// The index of the page after a move of `direction` (1, -1 or 0). It stays in the pages.
const step = (index, direction) => Math.min(Math.max(index + direction, 0), PAGES.length - 1);

const isLast = (index) => index === PAGES.length - 1;

// A key that starts with `#name` shows the icon `name` of the sprite, then the rest of its text.
const keyPart = (text) => {
  const match = text.match(/^#([a-z][\w-]*)(?: (.*))?$/s);
  return match ? { text: match[2] ?? '', key: true, icon: match[1] } : { text, key: true };
};

// The parts of a text outside the keys with the bold state of each: a pair of `**` opens and
// closes a bold text, also across keys. A last `**` with no pair stays in the text.
const BOLD = '**';
const boldParts = (parts) => {
  const marks = parts.reduce((count, part) => count + (part.key ? 0 : part.text.split(BOLD).length - 1), 0);
  let paired = marks - (marks % 2);
  let strong = false;
  return parts.flatMap((part) => {
    if (part.key) return [{ ...part, strong }];
    const [first, ...rest] = part.text.split(BOLD);
    const pieces = [{ text: first, key: false, strong }];
    rest.forEach((piece) => {
      if (paired > 0) {
        paired -= 1;
        strong = !strong;
        pieces.push({ text: piece, key: false, strong });
      } else pieces.at(-1).text += BOLD + piece;
    });
    return pieces;
  });
};

// The parts of a page text. A text between two backticks is a key, such as `↻` or `+`; a
// backtick with no pair stays in the text. A text between two `**` is bold: its parts have
// `strong: true`.
const textParts = (text) => {
  const pieces = text.split('`');
  // An even count of pieces means that the last backtick has no pair.
  const open = pieces.length % 2 === 0 ? pieces.splice(-2).join('`') : null;
  const parts = pieces.map((piece, index) => ({ text: piece, key: index % 2 === 1 }));
  if (open !== null) parts.push({ text: open, key: false });
  return boldParts(parts)
    .filter((part) => part.text)
    .reduce((joined, { strong, ...part }) => {
      const last = joined.at(-1);
      if (last && !last.key && !part.key && Boolean(last.strong) === strong) last.text += part.text;
      else joined.push({ ...(part.key ? keyPart(part.text) : part), ...(strong && { strong: true }) });
      return joined;
    }, []);
};
