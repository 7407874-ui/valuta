import { NAME_DAYS } from "./namedays.js";

const API = "https://api.frankfurter.dev/v2";
const GEO_URL = "https://api.country.is/";
const STORAGE_KEY = "valuta-pair";
const LANG_KEY = "valuta-lang";
const LANG_MANUAL_KEY = "valuta-lang-manual";
const DEFAULT_FROM = "SEK";
const DEFAULT_TO = "EUR";
const LEADING_CURRENCIES = ["SEK", "NOK", "DKK", "EUR", "USD"];
const RANGES = [
  { id: "1D" },
  { id: "1W", days: 7 },
  { id: "1M", months: 1 },
  { id: "3M", months: 3 },
  { id: "1Y", months: 12 },
  { id: "5Y", months: 60 },
  { id: "custom" },
];

const STRINGS = {
  en: {
    pageTitle: "Valuta — convert amounts",
    pageDescription: "Convert amounts between currencies using the European Central Bank's daily reference rates.",
    lede: "Convert amounts using the European Central Bank's daily reference rates.",
    convertTitle: "Convert an amount",
    amount: "Amount",
    from: "From",
    to: "To",
    swap: "Swap currencies",
    language: "Language",
    loadingRates: "Fetching rates…",
    loadingLive: "Fetching rates.",
    historyTitle: "Historical development",
    period: "Time range",
    "range.1D": "1 day",
    "range.1W": "1 week",
    "range.1M": "1 mo",
    "range.3M": "3 mo",
    "range.1Y": "1 yr",
    "range.5Y": "5 yr",
    "range.custom": "Custom range",
    "ariaRange.1D": "1 day",
    "ariaRange.1W": "1 week",
    "ariaRange.1M": "1 month",
    "ariaRange.3M": "3 months",
    "ariaRange.1Y": "1 year",
    "ariaRange.5Y": "5 years",
    "ariaRange.custom": "custom range",
    startDate: "Start date",
    endDate: "End date",
    retry: "Try again",
    low: "Low",
    high: "High",
    change: "Change",
    footerLead: "Rates from the ",
    ecbName: "European Central Bank",
    footerVia: " via ",
    footerTail: ". Reference rates, not a bank or card rate.",
    ratesFailed: "Rates could not be loaded.",
    ratesError: "Could not load exchange rates. Check your connection and try again.",
    enterAmount: "Enter an amount.",
    invalidAmount: "Enter a valid amount.",
    missingRate: "No rate is available for this currency pair.",
    equals: "equals",
    rateLabel: "Rate",
    updated: "Last updated",
    pairTo: "to",
    sameCurrency: "Same currency — the rate is always 1.",
    dayNote: "The ECB publishes one rate per business day. This compares the latest business day with the previous one, not an intraday curve.",
    chooseDates: "Choose a start and end date.",
    invalidDates: "Enter valid dates.",
    outOfRange: "Enter dates between {start} and {end}.",
    reversed: "The start date is after the end date.",
    loadingHistory: "Loading history…",
    noHistory: "No history for this period.",
    noHistoryBusiness: "No history for this period. The ECB publishes rates on business days.",
    noTwoDays: "There are not two business days to compare.",
    historyError: "Could not load the history. Check your connection and try again.",
    directionUp: "increase",
    directionDown: "decrease",
    directionFlat: "unchanged",
    chartSummary: "Development for {from} to {to}, {range}. From {first} to {last}. Low {min}, high {max}, {direction} {change}.",
  },
  sv: {
    pageTitle: "Valuta — växla belopp",
    pageDescription: "Räkna om belopp mellan valutor med Europeiska centralbankens dagliga referenskurser.",
    lede: "Räkna om belopp med Europeiska centralbankens dagliga referenskurser.",
    convertTitle: "Omvandla belopp",
    amount: "Belopp",
    from: "Från",
    to: "Till",
    swap: "Byt valutor",
    language: "Språk",
    loadingRates: "Hämtar kurser…",
    loadingLive: "Hämtar kurser.",
    historyTitle: "Historisk utveckling",
    period: "Tidsperiod",
    "range.1D": "1 dag",
    "range.1W": "1 vecka",
    "range.1M": "1 mån",
    "range.3M": "3 mån",
    "range.1Y": "1 år",
    "range.5Y": "5 år",
    "range.custom": "Eget intervall",
    "ariaRange.1D": "1 dag",
    "ariaRange.1W": "1 vecka",
    "ariaRange.1M": "1 månad",
    "ariaRange.3M": "3 månader",
    "ariaRange.1Y": "1 år",
    "ariaRange.5Y": "5 år",
    "ariaRange.custom": "eget intervall",
    startDate: "Startdatum",
    endDate: "Slutdatum",
    retry: "Försök igen",
    low: "Lägsta",
    high: "Högsta",
    change: "Förändring",
    footerLead: "Kurser från ",
    ecbName: "Europeiska centralbanken",
    footerVia: " via ",
    footerTail: ". Referenskurser, inte en bank- eller betalkurs.",
    ratesFailed: "Kurserna kunde inte hämtas.",
    ratesError: "Kunde inte hämta växelkurserna. Kontrollera anslutningen och försök igen.",
    enterAmount: "Ange ett belopp.",
    invalidAmount: "Ange ett giltigt belopp.",
    missingRate: "Kursen saknas för det här valutaparet.",
    equals: "motsvarar",
    rateLabel: "Kurs",
    updated: "Senast uppdaterad",
    pairTo: "till",
    sameCurrency: "Samma valuta — kursen är alltid 1.",
    dayNote: "ECB publicerar en kurs per bankdag. Här visas senaste bankdagen mot föregående, inte en kurva under dagen.",
    chooseDates: "Välj start- och slutdatum.",
    invalidDates: "Ange giltiga datum.",
    outOfRange: "Ange datum mellan {start} och {end}.",
    reversed: "Startdatumet är efter slutdatumet.",
    loadingHistory: "Hämtar historik…",
    noHistory: "Ingen historik för den här perioden.",
    noHistoryBusiness: "Ingen historik för den här perioden. ECB publicerar kurser på bankdagar.",
    noTwoDays: "Det finns inte två bankdagar att jämföra.",
    historyError: "Kunde inte hämta historiken. Kontrollera anslutningen och försök igen.",
    directionUp: "uppgång",
    directionDown: "nedgång",
    directionFlat: "oförändrad kurs",
    chartSummary: "Utveckling för {from} till {to}, {range}. Från {first} till {last}. Lägsta {min}, högsta {max}, {direction} {change}.",
  },
  nb: {
    pageTitle: "Valuta — veksle beløp",
    pageDescription: "Regn om beløp mellom valutaer med Den europeiske sentralbankens daglige referansekurser.",
    lede: "Regn om beløp med Den europeiske sentralbankens daglige referansekurser.",
    convertTitle: "Regn om beløp",
    amount: "Beløp",
    from: "Fra",
    to: "Til",
    swap: "Bytt valutaer",
    language: "Språk",
    loadingRates: "Henter kurser…",
    loadingLive: "Henter kurser.",
    historyTitle: "Historisk utvikling",
    period: "Tidsperiode",
    "range.1D": "1 dag",
    "range.1W": "1 uke",
    "range.1M": "1 mnd",
    "range.3M": "3 mnd",
    "range.1Y": "1 år",
    "range.5Y": "5 år",
    "range.custom": "Eget intervall",
    "ariaRange.1D": "1 dag",
    "ariaRange.1W": "1 uke",
    "ariaRange.1M": "1 måned",
    "ariaRange.3M": "3 måneder",
    "ariaRange.1Y": "1 år",
    "ariaRange.5Y": "5 år",
    "ariaRange.custom": "eget intervall",
    startDate: "Startdato",
    endDate: "Sluttdato",
    retry: "Prøv igjen",
    low: "Laveste",
    high: "Høyeste",
    change: "Endring",
    footerLead: "Kurser fra ",
    ecbName: "Den europeiske sentralbank",
    footerVia: " via ",
    footerTail: ". Referansekurser, ikke en bank- eller betalingskurs.",
    ratesFailed: "Kursene kunne ikke hentes.",
    ratesError: "Kunne ikke hente valutakursene. Kontroller tilkoblingen og prøv igjen.",
    enterAmount: "Angi et beløp.",
    invalidAmount: "Angi et gyldig beløp.",
    missingRate: "Kursen mangler for dette valutaparet.",
    equals: "tilsvarer",
    rateLabel: "Kurs",
    updated: "Sist oppdatert",
    pairTo: "til",
    sameCurrency: "Samme valuta — kursen er alltid 1.",
    dayNote: "ECB publiserer én kurs per virkedag. Her vises siste virkedag mot den forrige, ikke en kurve gjennom dagen.",
    chooseDates: "Velg start- og sluttdato.",
    invalidDates: "Angi gyldige datoer.",
    outOfRange: "Angi datoer mellom {start} og {end}.",
    reversed: "Startdatoen er etter sluttdatoen.",
    loadingHistory: "Henter historikk…",
    noHistory: "Ingen historikk for denne perioden.",
    noHistoryBusiness: "Ingen historikk for denne perioden. ECB publiserer kurser på virkedager.",
    noTwoDays: "Det finnes ikke to virkedager å sammenligne.",
    historyError: "Kunne ikke hente historikken. Kontroller tilkoblingen og prøv igjen.",
    directionUp: "oppgang",
    directionDown: "nedgang",
    directionFlat: "uendret kurs",
    chartSummary: "Utvikling for {from} til {to}, {range}. Fra {first} til {last}. Laveste {min}, høyeste {max}, {direction} {change}.",
  },
};

const SVG_NS = "http://www.w3.org/2000/svg";
let language = "en";
let displayNames;
let longDate;
let shortDate;
let percentFormat;
let unsignedPercent;
const namedFormats = new Map();
const plainFormats = new Map();

const amountInput = document.querySelector("#amount");
const amountCode = document.querySelector("#amount-code");
const fromSelect = document.querySelector("#from");
const toSelect = document.querySelector("#to");
const swapButton = document.querySelector("#swap");
const form = document.querySelector("#form");
const banner = document.querySelector("#banner");
const resultKicker = document.querySelector("#result-kicker");
const resultAmount = document.querySelector("#result-amount");
const resultCode = document.querySelector("#result-code");
const resultRate = document.querySelector("#result-rate");
const resultDate = document.querySelector("#result-date");
const live = document.querySelector("#live");
const historySection = document.querySelector("#history");
const chartPair = document.querySelector("#chart-pair");
const chartNote = document.querySelector("#chart-note");
const chartFrame = document.querySelector("#chart-frame");
const chartCanvas = document.querySelector("#chart-canvas");
const chartMessage = document.querySelector("#chart-message");
const chartMessageText = document.querySelector("#chart-message-text");
const chartRetry = document.querySelector("#chart-retry");
const tip = document.querySelector("#tip");
const chartStart = document.querySelector("#chart-start");
const chartEnd = document.querySelector("#chart-end");
const statMin = document.querySelector("#stat-min");
const statMax = document.querySelector("#stat-max");
const statChange = document.querySelector("#stat-change");
const rangeGroup = document.querySelector(".ranges");
const rangeButtons = [...rangeGroup.querySelectorAll("[data-range]")];
const customRange = document.querySelector("#custom-range");
const rangeStart = document.querySelector("#range-start");
const rangeEnd = document.querySelector("#range-end");

let names = new Map();
let rates = new Map();
let rateDate = "";
let historyStart = "1999-01-04";
let activeRange = "1Y";
let series = [];
let plotted = [];
let plotSize = { width: 0, height: 0 };
let seriesToken = 0;
let seriesAbort = null;
let liveTimer = 0;
let loadingRates = false;
let ratesReady = false;
let fatalVisible = false;
let chartNoticeKey = null;
let noteSameCurrency = false;

function intlLocale() {
  if (language === "sv") return "sv-SE";
  if (language === "nb") return "nb-NO";
  return "en-US";
}

function htmlLanguage() {
  if (language === "sv") return "sv";
  if (language === "nb") return "nb";
  return "en-US";
}

function t(key) {
  return STRINGS[language][key] ?? STRINGS.en[key] ?? key;
}

function fill(template, values) {
  return template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");
}

function rebuildFormatters() {
  const locale = intlLocale();
  displayNames = new Intl.DisplayNames([locale], { type: "currency" });
  longDate = new Intl.DateTimeFormat(locale, { day: "numeric", month: "long", year: "numeric" });
  shortDate = new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric" });
  percentFormat = new Intl.NumberFormat(locale, {
    style: "percent",
    signDisplay: "exceptZero",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  unsignedPercent = new Intl.NumberFormat(locale, {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  namedFormats.clear();
  plainFormats.clear();
}

function pairPhrase(from, to) {
  return `${from} ${t("pairTo")} ${to}`;
}

function applyStaticText() {
  document.documentElement.lang = htmlLanguage();
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", t(element.dataset.i18nContent));
  });
  if (!fromSelect.value || !toSelect.value) chartPair.textContent = pairPhrase(DEFAULT_FROM, DEFAULT_TO);
}

function currencyName(code) {
  try {
    const localized = displayNames.of(code);
    if (localized && localized.toUpperCase() !== code) return localized;
  } catch {
    /* Unknown codes fall through to the API name. */
  }
  return names.get(code) || code;
}

function fractionDigits(currency) {
  try {
    return new Intl.NumberFormat(intlLocale(), { style: "currency", currency }).resolvedOptions().maximumFractionDigits;
  } catch {
    return 2;
  }
}

function formatPlain(value, currency) {
  let format = plainFormats.get(currency);
  if (!format) {
    const digits = fractionDigits(currency);
    format = new Intl.NumberFormat(intlLocale(), {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    plainFormats.set(currency, format);
  }
  return format.format(value);
}

function formatNamed(value, currency) {
  let format = namedFormats.get(currency);
  if (!format) {
    const digits = fractionDigits(currency);
    format = new Intl.NumberFormat(intlLocale(), {
      style: "currency",
      currency,
      currencyDisplay: "name",
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    namedFormats.set(currency, format);
  }
  return format.format(value);
}

function formatRate(value) {
  const abs = Math.abs(value);
  const maximumFractionDigits = abs >= 100 ? 2 : abs >= 1 ? 4 : 6;
  return new Intl.NumberFormat(intlLocale(), {
    minimumFractionDigits: 2,
    maximumFractionDigits,
  }).format(value);
}

function parseISODate(iso) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function isoDate(date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function shiftMonths(date, months) {
  const shifted = new Date(date.getFullYear(), date.getMonth() - months, 1);
  const lastDay = new Date(shifted.getFullYear(), shifted.getMonth() + 1, 0).getDate();
  shifted.setDate(Math.min(date.getDate(), lastDay));
  return shifted;
}

function shiftDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days);
}

function readAmount() {
  const trimmed = amountInput.value.trim().replace(/\s+/g, "");
  if (trimmed === "") return { state: "empty" };
  const normalized = trimmed.replace(",", ".");
  if (normalized === ".") return { state: "partial" };
  if (!/^\d+\.$/.test(normalized) && !/^\d*\.\d+$/.test(normalized) && !/^\d+$/.test(normalized)) {
    return { state: "invalid" };
  }
  const value = Number(normalized.endsWith(".") ? normalized.slice(0, -1) : normalized);
  if (!Number.isFinite(value)) return { state: "invalid" };
  return { state: normalized.endsWith(".") ? "partial" : "ok", value };
}

function pairRate(from, to) {
  if (from === to) return 1;
  const fromRate = rates.get(from);
  const toRate = rates.get(to);
  if (!fromRate || !toRate) return null;
  return toRate / fromRate;
}

async function fetchJson(url, signal) {
  let response;
  try {
    response = await fetch(url, {
      signal,
      headers: { Accept: "application/json" },
    });
  } catch (error) {
    if (error.name === "AbortError" || error.name === "TimeoutError") throw error;
    const failure = new Error("network");
    failure.cause = error;
    throw failure;
  }
  if (!response.ok) {
    const failure = new Error("http");
    failure.status = response.status;
    throw failure;
  }
  return response.json();
}

function readStoredPair() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!data || typeof data.from !== "string" || typeof data.to !== "string") return null;
    if (!rates.has(data.from) || !rates.has(data.to)) return null;
    return data;
  } catch {
    return null;
  }
}

function storePair(from, to) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ from, to }));
  } catch {
    /* Storage can be blocked. The converter still works for this visit. */
  }
}

function orderedCurrencyCodes() {
  const codes = [...rates.keys()].sort();
  const leading = LEADING_CURRENCIES.filter((code) => codes.includes(code));
  const rest = codes.filter((code) => !leading.includes(code));
  return [...leading, ...rest];
}

function fillSelect(select, selected) {
  const codes = orderedCurrencyCodes();
  select.replaceChildren();
  for (const code of codes) {
    const option = document.createElement("option");
    option.value = code;
    option.textContent = `${code} — ${currencyName(code)}`;
    select.append(option);
  }
  select.value = codes.includes(selected) ? selected : codes[0];
  select.disabled = false;
}

function showFatal() {
  fatalVisible = true;
  banner.replaceChildren();
  const text = document.createElement("p");
  text.textContent = t("ratesError");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "retry";
  button.textContent = t("retry");
  button.addEventListener("click", () => {
    init();
  });
  banner.append(text, button);
  banner.hidden = false;
  resultKicker.textContent = t("ratesFailed");
  resultAmount.textContent = "–";
  resultCode.textContent = "";
  resultRate.textContent = "";
  resultDate.textContent = "";
  scheduleLive(t("ratesError"));
}

function scheduleLive(text) {
  window.clearTimeout(liveTimer);
  liveTimer = window.setTimeout(() => {
    if (live.textContent !== text) live.textContent = text;
  }, 500);
  live.textContent = text;
}

function renderResult() {
  const from = fromSelect.value;
  const to = toSelect.value;
  amountCode.textContent = from || "SEK";
  if (!from || !to || !rateDate) return;

  const parsed = readAmount();
  const dateLabel = `${t("updated")} ${longDate.format(parseISODate(rateDate))} (ECB)`;
  resultDate.textContent = dateLabel;

  if (parsed.state === "empty" || parsed.state === "partial" && parsed.value === undefined) {
    amountInput.setAttribute("aria-invalid", "false");
    resultKicker.textContent = t("enterAmount");
    resultAmount.textContent = "–";
    resultCode.textContent = "";
    resultRate.textContent = "";
    scheduleLive(`${t("enterAmount")} ${dateLabel}`);
    return;
  }
  if (parsed.state === "invalid") {
    amountInput.setAttribute("aria-invalid", "true");
    resultKicker.textContent = t("invalidAmount");
    resultAmount.textContent = "–";
    resultCode.textContent = "";
    resultRate.textContent = "";
    scheduleLive(`${t("invalidAmount")} ${dateLabel}`);
    return;
  }

  amountInput.setAttribute("aria-invalid", "false");
  const rate = pairRate(from, to);
  if (rate === null) {
    resultKicker.textContent = t("missingRate");
    resultAmount.textContent = "–";
    resultCode.textContent = "";
    resultRate.textContent = "";
    scheduleLive(resultKicker.textContent);
    return;
  }

  const converted = parsed.value * rate;
  resultKicker.textContent = `${formatPlain(parsed.value, from)} ${from} ${t("equals")}`;
  resultAmount.textContent = formatPlain(converted, to);
  resultCode.textContent = to;
  resultRate.textContent = `${t("rateLabel")}: 1 ${from} = ${formatRate(rate)} ${to}`;
  let spoken;
  try {
    spoken = `${formatNamed(parsed.value, from)} ${t("equals")} ${formatNamed(converted, to)}. ${resultRate.textContent}. ${dateLabel}`;
  } catch {
    spoken = `${resultKicker.textContent} ${resultAmount.textContent} ${to}. ${resultRate.textContent}. ${dateLabel}`;
  }
  scheduleLive(spoken);
}

function clearStats() {
  statMin.textContent = "–";
  statMax.textContent = "–";
  statChange.textContent = "–";
  statChange.className = "";
  chartStart.textContent = "";
  chartEnd.textContent = "";
}

function hideTip() {
  tip.hidden = true;
}

function chartNoticeText(key) {
  if (key === "outOfRange") {
    return fill(t("outOfRange"), {
      start: longDate.format(parseISODate(historyStart)),
      end: longDate.format(parseISODate(rateDate)),
    });
  }
  return t(key);
}

function showChartMessage(key, retry) {
  chartNoticeKey = key;
  chartMessageText.textContent = chartNoticeText(key);
  chartRetry.hidden = !retry;
  chartMessage.hidden = false;
  chartCanvas.replaceChildren();
  hideTip();
  plotted = [];
}

function rangeLabel() {
  return t(`ariaRange.${activeRange}`);
}

function statNode(value, code) {
  const fragment = document.createDocumentFragment();
  fragment.append(document.createTextNode(formatRate(value)));
  fragment.append(document.createTextNode(" "));
  const unit = document.createElement("span");
  unit.className = "unit";
  unit.textContent = code;
  fragment.append(unit);
  return fragment;
}

function renderStats(points, to) {
  const stats = computeStats(points);
  statMin.replaceChildren(statNode(stats.min, to));
  statMax.replaceChildren(statNode(stats.max, to));
  statChange.textContent = percentFormat.format(stats.change);
  statChange.className = stats.change > 0 ? "is-up" : stats.change < 0 ? "is-down" : "";
  chartStart.textContent = shortDate.format(parseISODate(points[0].date));
  chartEnd.textContent = shortDate.format(parseISODate(points[points.length - 1].date));
  return stats;
}

function computeStats(points) {
  let min = points[0].rate;
  let max = points[0].rate;
  for (const point of points) {
    if (point.rate < min) min = point.rate;
    if (point.rate > max) max = point.rate;
  }
  const first = points[0].rate;
  const last = points[points.length - 1].rate;
  const change = first === 0 ? 0 : (last - first) / Math.abs(first);
  return { min, max, first, last, change };
}

function svgEl(name, attrs) {
  const node = document.createElementNS(SVG_NS, name);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
  return node;
}

function renderChart() {
  if (series.length === 0) return;
  const width = chartCanvas.clientWidth || chartFrame.clientWidth || 320;
  const height = chartCanvas.clientHeight || chartFrame.clientHeight || 210;
  const pad = { top: 18, right: 8, bottom: 12, left: 8 };
  const to = toSelect.value;
  const from = fromSelect.value;
  const stats = renderStats(series, to);
  const stroke = stats.change < 0 ? "var(--down)" : "var(--up)";

  let low = stats.min;
  let high = stats.max;
  if (high === low) {
    const cushion = Math.abs(low) * 0.02 || 1;
    low -= cushion;
    high += cushion;
  } else {
    const cushion = (high - low) * 0.14;
    low -= cushion;
    high += cushion;
  }

  const innerWidth = Math.max(1, width - pad.left - pad.right);
  const innerHeight = Math.max(1, height - pad.top - pad.bottom);
  const startTime = Date.parse(series[0].date);
  const endTime = Date.parse(series[series.length - 1].date);
  const span = endTime - startTime || 1;

  plotted = series.map((point) => {
    const x = series.length === 1
      ? pad.left + innerWidth / 2
      : pad.left + ((Date.parse(point.date) - startTime) / span) * innerWidth;
    const y = pad.top + (1 - (point.rate - low) / (high - low)) * innerHeight;
    return { x, y, date: point.date, rate: point.rate };
  });
  plotSize = { width, height };

  const line = plotted
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join("");
  const baseline = (height - pad.bottom).toFixed(2);
  const area = `${line} L${plotted[plotted.length - 1].x.toFixed(2)} ${baseline} L${plotted[0].x.toFixed(2)} ${baseline} Z`;
  const last = plotted[plotted.length - 1];

  const svg = svgEl("svg", {
    viewBox: `0 0 ${width} ${height}`,
    role: "img",
  });
  const direction = stats.change > 0 ? t("directionUp") : stats.change < 0 ? t("directionDown") : t("directionFlat");
  svg.setAttribute(
    "aria-label",
    fill(t("chartSummary"), {
      from,
      to,
      range: rangeLabel(),
      first: formatRate(stats.first),
      last: formatRate(stats.last),
      min: formatRate(stats.min),
      max: formatRate(stats.max),
      direction,
      change: unsignedPercent.format(Math.abs(stats.change)),
    }),
  );

  const grid = svgEl("g", { "aria-hidden": "true" });
  for (let step = 0; step <= 2; step += 1) {
    const y = pad.top + (innerHeight / 2) * step;
    grid.append(svgEl("line", { x1: pad.left, x2: width - pad.right, y1: y, y2: y, class: "chart-grid" }));
  }
  svg.append(grid);
  svg.append(svgEl("path", { d: area, class: "chart-area", style: `--fill:${stroke}` }));
  svg.append(svgEl("path", { d: line, class: "chart-line", style: `--stroke:${stroke}` }));
  svg.append(svgEl("circle", {
    cx: last.x,
    cy: last.y,
    r: 4,
    class: "end-dot",
    style: `--stroke:${stroke}`,
  }));
  const hoverLine = svgEl("line", {
    y1: pad.top,
    y2: height - pad.bottom,
    class: "hover-line",
    visibility: "hidden",
  });
  const hoverDot = svgEl("circle", {
    r: 4.5,
    class: "hover-dot",
    style: `--stroke:${stroke}`,
    visibility: "hidden",
  });
  svg.append(hoverLine, hoverDot);
  svg.dataset.hover = "1";
  svg.__hover = { line: hoverLine, dot: hoverDot };

  chartMessage.hidden = true;
  chartCanvas.replaceChildren(svg);
}

function nearestPoint(x) {
  let low = 0;
  let high = plotted.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (plotted[mid].x < x) low = mid + 1;
    else high = mid;
  }
  const next = plotted[low];
  const prev = plotted[Math.max(0, low - 1)];
  if (!prev) return next;
  return Math.abs(prev.x - x) <= Math.abs(next.x - x) ? prev : next;
}

function showTip(point) {
  const frame = chartFrame.getBoundingClientRect();
  tip.hidden = false;
  tip.textContent = `${shortDate.format(parseISODate(point.date))} · ${formatRate(point.rate)} ${toSelect.value}`;
  const ratio = point.x / (plotSize.width || 1);
  const shiftX = ratio < 0.15 ? "0" : ratio > 0.85 ? "-100%" : "-50%";
  const shiftY = point.y < 42 ? "14px" : "calc(-100% - 12px)";
  tip.style.left = `${(point.x / plotSize.width) * frame.width}px`;
  tip.style.top = `${(point.y / plotSize.height) * frame.height}px`;
  tip.style.transform = `translate(${shiftX}, ${shiftY})`;
}

function onChartPointer(event) {
  const svg = chartCanvas.querySelector("svg");
  if (!svg || plotted.length === 0 || !chartMessage.hidden) return;
  const rect = chartFrame.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width) * plotSize.width;
  const point = nearestPoint(x);
  const hover = svg.__hover;
  if (hover) {
    hover.line.setAttribute("x1", point.x);
    hover.line.setAttribute("x2", point.x);
    hover.line.setAttribute("visibility", "visible");
    hover.dot.setAttribute("cx", point.x);
    hover.dot.setAttribute("cy", point.y);
    hover.dot.setAttribute("visibility", "visible");
  }
  showTip(point);
}

chartFrame.addEventListener("pointermove", onChartPointer);
chartFrame.addEventListener("pointerdown", onChartPointer);
chartFrame.addEventListener("pointerleave", (event) => {
  if (event.pointerType === "touch") return;
  const svg = chartCanvas.querySelector("svg");
  if (svg?.__hover) {
    svg.__hover.line.setAttribute("visibility", "hidden");
    svg.__hover.dot.setAttribute("visibility", "hidden");
  }
  hideTip();
});

let resizeFrame = 0;
const resizeObserver = new ResizeObserver(() => {
  window.cancelAnimationFrame(resizeFrame);
  resizeFrame = window.requestAnimationFrame(() => {
    if (series.length > 0 && chartMessage.hidden) renderChart();
  });
});
resizeObserver.observe(chartCanvas);

matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (series.length > 0 && chartMessage.hidden) renderChart();
});

function applyDateLimits() {
  if (!rateDate) return;
  rangeStart.min = historyStart;
  rangeEnd.min = historyStart;
  rangeStart.max = rateDate;
  rangeEnd.max = rateDate;
}

function updateNote(sameCurrency) {
  noteSameCurrency = sameCurrency;
  const parts = [];
  if (sameCurrency) parts.push(t("sameCurrency"));
  if (activeRange === "1D") parts.push(t("dayNote"));
  chartNote.hidden = parts.length === 0;
  chartNote.textContent = parts.join(" ");
}

function readCustomInterval() {
  const startValue = rangeStart.value;
  const endValue = rangeEnd.value;
  const hasBoth = Boolean(startValue && endValue);
  const outOfRange = hasBoth && (startValue < historyStart || endValue < historyStart || startValue > rateDate || endValue > rateDate);
  const reversed = hasBoth && startValue > endValue;
  rangeStart.toggleAttribute("aria-invalid", reversed || outOfRange);
  rangeEnd.toggleAttribute("aria-invalid", reversed || outOfRange);
  if (!hasBoth) return { error: "chooseDates" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startValue) || !/^\d{4}-\d{2}-\d{2}$/.test(endValue)) {
    return { error: "invalidDates" };
  }
  if (outOfRange) return { error: "outOfRange" };
  if (reversed) return { error: "reversed" };
  return { start: parseISODate(startValue), end: parseISODate(endValue) };
}

function resolveInterval() {
  const end = parseISODate(rateDate);
  if (activeRange === "custom") return readCustomInterval();
  if (activeRange === "1D") return { start: shiftDays(end, 14), end, last: 2 };
  const range = RANGES.find((item) => item.id === activeRange);
  if (range.days) return { start: shiftDays(end, range.days), end };
  return { start: shiftMonths(end, range.months), end };
}

function selectRange(id) {
  if (!RANGES.some((range) => range.id === id)) return;
  activeRange = id;
  for (const button of rangeButtons) {
    const selected = button.dataset.range === id;
    button.setAttribute("aria-checked", selected ? "true" : "false");
    button.tabIndex = selected ? 0 : -1;
  }
  customRange.hidden = id !== "custom";
  loadSeries();
}

rangeGroup.addEventListener("click", (event) => {
  const button = event.target.closest("[data-range]");
  if (!button) return;
  selectRange(button.dataset.range);
});

rangeGroup.addEventListener("keydown", (event) => {
  if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  const index = RANGES.findIndex((range) => range.id === activeRange);
  let next = index;
  if (event.key === "Home") next = 0;
  else if (event.key === "End") next = RANGES.length - 1;
  else if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % RANGES.length;
  else next = (index - 1 + RANGES.length) % RANGES.length;
  selectRange(RANGES[next].id);
  rangeButtons[next].focus();
});

async function loadSeries() {
  const from = fromSelect.value;
  const to = toSelect.value;
  if (!from || !to || !rateDate) return;

  const token = ++seriesToken;
  seriesAbort?.abort("replaced");
  const controller = new AbortController();
  seriesAbort = controller;
  chartPair.textContent = pairPhrase(from, to);
  historySection.setAttribute("aria-busy", "true");
  hideTip();

  updateNote(false);
  const interval = resolveInterval();
  if (interval.error) {
    series = [];
    clearStats();
    showChartMessage(interval.error, false);
    historySection.setAttribute("aria-busy", "false");
    return;
  }

  showChartMessage("loadingHistory", false);
  clearStats();

  const startIso = isoDate(interval.start);
  const endIso = isoDate(interval.end);
  const url = `${API}/providers/ecb/rates?base=${encodeURIComponent(from)}&quotes=${encodeURIComponent(to)}&from=${startIso}&to=${endIso}`;
  const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(20000)]);

  try {
    const payload = await fetchJson(url, signal);
    if (token !== seriesToken) return;
    if (!Array.isArray(payload)) throw new Error("http");
    series = payload
      .filter((row) => row && row.quote === to && typeof row.rate === "number" && typeof row.date === "string")
      .filter((row) => row.date >= startIso && row.date <= endIso)
      .map((row) => ({ date: row.date, rate: row.rate }))
      .sort((a, b) => a.date.localeCompare(b.date));
    if (interval.last) series = series.slice(-interval.last);
    if (from === to) series = series.map((point) => ({ date: point.date, rate: 1 }));
    if (series.length === 0 || (activeRange === "1D" && series.length < 2)) {
      const empty = series.length === 0
        ? (activeRange === "1M" || activeRange === "3M" || activeRange === "1Y" || activeRange === "5Y"
          ? "noHistory"
          : "noHistoryBusiness")
        : "noTwoDays";
      series = [];
      showChartMessage(empty, false);
      clearStats();
      updateNote(false);
      return;
    }
    chartMessage.hidden = true;
    chartNoticeKey = null;
    updateNote(from === to);
    renderChart();
  } catch (error) {
    if (token !== seriesToken || error.name === "AbortError") return;
    series = [];
    clearStats();
    showChartMessage("historyError", true);
  } finally {
    if (token === seriesToken) historySection.setAttribute("aria-busy", "false");
  }
}

function onPairChange() {
  if (!fromSelect.value || !toSelect.value) return;
  storePair(fromSelect.value, toSelect.value);
  renderResult();
  loadSeries();
}

async function init() {
  if (loadingRates) return;
  loadingRates = true;
  ratesReady = false;
  fatalVisible = false;
  banner.hidden = true;
  resultKicker.textContent = t("loadingRates");
  resultAmount.textContent = "–";
  resultCode.textContent = "";
  resultRate.textContent = "";
  resultDate.textContent = "";
  scheduleLive(t("loadingLive"));

  try {
    const signal = AbortSignal.timeout(20000);
    const [currencyPayload, ratePayload, providerPayload] = await Promise.all([
      fetchJson(`${API}/currencies`, signal).catch(() => null),
      fetchJson(`${API}/providers/ecb/rates?base=EUR`, signal),
      fetchJson(`${API}/providers/ecb`, signal).catch(() => null),
    ]);
    if (!Array.isArray(ratePayload) || ratePayload.length === 0) throw new Error("http");

    names = new Map();
    if (Array.isArray(currencyPayload)) {
      for (const item of currencyPayload) {
        if (item && item.iso_code && item.name) names.set(item.iso_code, item.name);
      }
    }

    rates = new Map();
    rateDate = "";
    for (const row of ratePayload) {
      if (!row || typeof row.quote !== "string" || typeof row.rate !== "number") continue;
      rates.set(row.quote, row.rate);
      if (typeof row.date === "string" && row.date > rateDate) rateDate = row.date;
    }
    if (!rates.has("EUR")) rates.set("EUR", 1);
    if (!rateDate || rates.size < 2) throw new Error("http");
    if (providerPayload && typeof providerPayload.start_date === "string") historyStart = providerPayload.start_date;
    applyDateLimits();

    const stored = readStoredPair();
    fillSelect(fromSelect, stored?.from || DEFAULT_FROM);
    fillSelect(toSelect, stored?.to || DEFAULT_TO);
    swapButton.disabled = false;
    storePair(fromSelect.value, toSelect.value);
    ratesReady = true;
    renderResult();
    await loadSeries();
  } catch {
    fromSelect.disabled = true;
    toSelect.disabled = true;
    swapButton.disabled = true;
    showFatal();
  } finally {
    loadingRates = false;
  }
}

form.addEventListener("submit", (event) => event.preventDefault());
amountInput.addEventListener("input", renderResult);
fromSelect.addEventListener("change", onPairChange);
toSelect.addEventListener("change", onPairChange);
swapButton.addEventListener("click", () => {
  const nextFrom = toSelect.value;
  toSelect.value = fromSelect.value;
  fromSelect.value = nextFrom;
  onPairChange();
});
chartRetry.addEventListener("click", () => {
  loadSeries();
});
rangeStart.addEventListener("change", () => {
  if (activeRange === "custom") loadSeries();
});
rangeEnd.addEventListener("change", () => {
  if (activeRange === "custom") loadSeries();
});

function updateLanguageControl() {
  document.querySelectorAll("#lang-button .flag").forEach((flag) => {
    const visible = flag.dataset.flag === language;
    flag.classList.toggle("is-hidden", !visible);
    if (visible) flag.removeAttribute("hidden");
    else flag.setAttribute("hidden", "");
  });
  document.querySelectorAll("#lang-menu [data-lang]").forEach((option) => {
    option.setAttribute("aria-checked", option.dataset.lang === language ? "true" : "false");
  });
}

function readManualLanguage() {
  try {
    if (localStorage.getItem(LANG_MANUAL_KEY) !== "1") return null;
  } catch {
    return null;
  }
  return readCachedLanguage();
}

function storeManualLanguage(value) {
  storeLanguage(value);
  try {
    localStorage.setItem(LANG_MANUAL_KEY, "1");
  } catch {
    /* The choice still applies for this visit. */
  }
}

function readCachedLanguage() {
  try {
    const value = localStorage.getItem(LANG_KEY);
    if (value === "sv" || value === "nb" || value === "en") return value;
  } catch {
    /* Storage can be blocked. English is used until the next visit. */
  }
  return null;
}

function storeLanguage(value) {
  try {
    localStorage.setItem(LANG_KEY, value);
  } catch {
    /* The chosen language still applies for this visit. */
  }
}

function languageFromCountry(country) {
  if (country === "SE") return "sv";
  if (country === "NO") return "nb";
  return "en";
}

function showToday() {
  document.querySelector("#today").textContent = longDate.format(new Date());
}

function setLanguage(next) {
  language = next === "sv" || next === "nb" ? next : "en";
  rebuildFormatters();
  applyStaticText();
  showToday();
  if (fatalVisible) {
    showFatal();
    return;
  }
  if (ratesReady && fromSelect.value && toSelect.value) {
    const from = fromSelect.value;
    const to = toSelect.value;
    fillSelect(fromSelect, from);
    fillSelect(toSelect, to);
    renderResult();
    chartPair.textContent = pairPhrase(from, to);
  }
  if (chartNoticeKey && !chartMessage.hidden) showChartMessage(chartNoticeKey, !chartRetry.hidden);
  updateNote(noteSameCurrency);
  if (series.length && chartMessage.hidden) renderChart();
  hideTip();
  updateLanguageControl();
}

async function resolveLanguage() {
  const cached = readCachedLanguage();
  if (cached) return cached;
  try {
    const response = await fetch(GEO_URL, {
      signal: AbortSignal.timeout(2500),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("geo");
    const data = await response.json();
    const country = typeof data.country === "string" ? data.country.toUpperCase() : "";
    if (!/^[A-Z]{2}$/.test(country)) throw new Error("geo");
    const detected = languageFromCountry(country);
    storeLanguage(detected);
    return detected;
  } catch {
    return "en";
  }
}

const langButton = document.querySelector("#lang-button");
const langMenu = document.querySelector("#lang-menu");
const langOptions = [...langMenu.querySelectorAll("[data-lang]")];

function closeLangMenu(focusButton) {
  langMenu.hidden = true;
  langButton.setAttribute("aria-expanded", "false");
  if (focusButton) langButton.focus();
}

function openLangMenu() {
  langMenu.hidden = false;
  langButton.setAttribute("aria-expanded", "true");
  const current = langOptions.find((option) => option.dataset.lang === language) || langOptions[0];
  current.focus();
}

function chooseLanguage(next) {
  if (next !== "sv" && next !== "nb" && next !== "en") return;
  storeManualLanguage(next);
  setLanguage(next);
  closeLangMenu(true);
}

langButton.addEventListener("click", () => {
  if (langMenu.hidden) openLangMenu();
  else closeLangMenu();
});

langMenu.addEventListener("click", (event) => {
  const option = event.target.closest("[data-lang]");
  if (!option) return;
  chooseLanguage(option.dataset.lang);
});

langMenu.addEventListener("keydown", (event) => {
  const index = langOptions.indexOf(document.activeElement);
  if (event.key === "Escape") {
    event.preventDefault();
    closeLangMenu(true);
    return;
  }
  if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  let next = index < 0 ? 0 : index;
  if (event.key === "Home") next = 0;
  else if (event.key === "End") next = langOptions.length - 1;
  else if (event.key === "ArrowDown") next = (next + 1) % langOptions.length;
  else next = (next - 1 + langOptions.length) % langOptions.length;
  langOptions[next].focus();
});

document.addEventListener("pointerdown", (event) => {
  if (langMenu.hidden || event.target.closest(".lang")) return;
  closeLangMenu();
});

function showNameDay() {
  const today = new Date();
  const names = NAME_DAYS[today.getMonth()]?.[today.getDate() - 1] ?? [];
  const element = document.querySelector("#name-day");
  if (!names.length) {
    element.hidden = true;
    element.textContent = "";
    return;
  }
  element.hidden = false;
  element.textContent = names.join(", ");
}

showNameDay();
const manualLanguage = readManualLanguage();
setLanguage(manualLanguage || readCachedLanguage() || "en");
if (!manualLanguage) {
  resolveLanguage().then((detected) => {
    if (readManualLanguage()) return;
    if (detected !== language) setLanguage(detected);
  });
}
init();
