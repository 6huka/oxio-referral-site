/*
|--------------------------------------------------------------------------
| Live dates
|--------------------------------------------------------------------------
|
| The built pages contain placeholder tokens instead of a fixed year. The
| Worker (src/worker.js) swaps them for the real date on every request,
| using Toronto time, so "Oxio Promo Code 2026" becomes "... 2027" by
| itself at midnight on January 1. Nothing to edit or rebuild.
|
*/

export const TOKENS = {
  year: "{{YEAR}}",
  monthYear: "{{MONTH_YEAR}}"
};

const TIME_ZONE = "America/Toronto";

const MONTHS = {
  en: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ],
  fr: [
    "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre"
  ]
};

/* Year and month (1-12) in Toronto; falls back to UTC if Intl is unavailable. */
function torontoDate(now) {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: TIME_ZONE,
      year: "numeric",
      month: "numeric"
    }).formatToParts(now);

    return {
      year: Number(parts.find((part) => part.type === "year").value),
      month: Number(parts.find((part) => part.type === "month").value)
    };
  } catch {
    return { year: now.getUTCFullYear(), month: now.getUTCMonth() + 1 };
  }
}

export function fillClockTokens(html, { lang = "en", now = new Date() } = {}) {
  const { year, month } = torontoDate(now);
  const monthName = (MONTHS[lang] || MONTHS.en)[month - 1];

  return html
    .replaceAll(TOKENS.year, String(year))
    .replaceAll(TOKENS.monthYear, `${monthName} ${year}`);
}
