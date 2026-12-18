/*
|--------------------------------------------------------------------------
| Site settings: the single source of truth for every page
|--------------------------------------------------------------------------
|
| After changing anything in src/site/, rebuild the pages:
|
|   node scripts/build.mjs
|
| The year and month shown on the site are NOT set here. They follow the
| real clock (Toronto time): the Worker fills them in on every request, so
| "2026" becomes "2027" by itself on January 1. See src/site/clock.mjs.
|
*/

export default {
  referralCode: "RGYJA2F",
  referralUrl: "https://order.oxio.ca/?referral=RGYJA2F",

  origin: "https://oxiofreeinternet.com",
  siteName: "Internet Deals & Promo Codes Canada",

  /* When you last checked the facts against oxio's own pages. */
  factsCheckedIso: "2026-12-17"
};
