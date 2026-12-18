import { fillClockTokens } from "./site/clock.mjs";

/* Built pages are ~30 KB; anything far larger is passed through untouched. */
const MAX_HTML_BYTES = 1024 * 1024;

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "[::1]"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    /*
      One address per page: send http:// to https:// with a permanent
      redirect, so Google stops listing http://oxiofreeinternet.com/ as a
      duplicate ("Alternative page with proper canonical tag").
    */
    if (url.protocol === "http:" && !LOCAL_HOSTS.has(url.hostname)) {
      url.protocol = "https:";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/site-action" && request.method === "POST") {
      return handleSiteAction(request, env);
    }

    return serveAsset(request, env, url);
  }
};

/*
|--------------------------------------------------------------------------
| Pages: fill in the live year and month
|--------------------------------------------------------------------------
|
| The HTML in public/ contains {{YEAR}} and {{MONTH_YEAR}} placeholders
| (see src/site/clock.mjs). They are replaced here on every request, so the
| promo year rolls over by itself on January 1 (Toronto time).
|
*/

async function serveAsset(request, env, url) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return env.ASSETS.fetch(request);
  }

  /*
    Drop conditional headers so a browser never revalidates last month's
    page against an unchanged file and keeps showing an old date.
  */
  const headers = new Headers(request.headers);
  headers.delete("if-none-match");
  headers.delete("if-modified-since");

  const response = await env.ASSETS.fetch(new Request(request, { headers }));

  /*
    The assets layer sends /faq and /faq/index.html to /faq/ with a
    temporary 307. Make it permanent so search engines merge the addresses.
  */
  if (response.status === 307) {
    const location = response.headers.get("location");

    if (location) {
      return Response.redirect(new URL(location, url).toString(), 301);
    }
  }

  const type = response.headers.get("content-type") || "";
  const length = Number(response.headers.get("content-length") || 0);

  if (!type.includes("text/html") || length > MAX_HTML_BYTES) {
    return response;
  }

  const html = fillClockTokens(await response.text(), {
    lang: url.pathname.startsWith("/fr/") ? "fr" : "en",
    now: new Date()
  });

  const output = new Response(request.method === "HEAD" ? null : html, response);

  output.headers.delete("etag");
  output.headers.delete("content-length");
  output.headers.set("cache-control", "public, max-age=0, must-revalidate");

  return output;
}

/*
|--------------------------------------------------------------------------
| Referral analytics
|--------------------------------------------------------------------------
*/

async function handleSiteAction(request, env) {
  try {
    const event = await request.json();

    if (
      event.event !== "copy_referral_code" &&
      event.event !== "referral_click"
    ) {
      return new Response("Invalid event", {
        status: 400
      });
    }

    const country =
      request.cf?.country || "unknown";

    const region =
      request.cf?.region || "unknown";

    /*
      blob1 = event type
      blob2 = page path
      blob3 = button label
      blob4 = country
      blob5 = region
      blob6 = session ID

      double1 = count
      double2 = viewport width
      double3 = time on page
    */

    env.ANALYTICS.writeDataPoint({
      blobs: [
        String(event.event || "unknown"),
        String(event.path || "unknown"),
        String(event.label || "unknown"),
        String(country),
        String(region),
        String(event.sessionId || "unknown")
      ],

      doubles: [
        1,
        Number(event.viewportWidth) || 0,
        Number(event.timeOnPage) || 0
      ],

      indexes: [
        "oxio-referral-site"
      ]
    });

    console.log({
      event: event.event,
      page: event.path,
      button: event.label,
      country,
      region,
      sessionId: event.sessionId,
      viewportWidth: event.viewportWidth,
      timeOnPage: event.timeOnPage
    });

    return new Response(null, {
      status: 204
    });
  } catch (error) {
    console.error("Analytics error", error);

    return new Response("Invalid request", {
      status: 400
    });
  }
}
