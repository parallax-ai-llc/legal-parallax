// Corrects the site address in responses.
//
// The pages deployed on 2026-11-24 were built with historical.parallax.kr as the site URL, so
// sitemap.xml, robots.txt, og:url and og:image all named the wrong site. Their source (articles
// with images) is no longer in this repo, so the deployed files are kept and corrected here.
// Pages built from the current source already carry the right address and pass unchanged.

const WRONG = "https://historical.parallax.kr";
const RIGHT = "https://legal.parallax.kr";
/** Naver Search Advisor site ownership. */
const NAVER_TAG = '<meta name="naver-site-verification" content="cd347088c2821f4e65b700988be837d512d8d915"/>';
/** Marks ETags of corrected responses, so copies cached before the fix are not revalidated as fresh. */
const ETAG_MARK = "-legal1";

/** Request for the asset with only the ETags this module issued, in their original form. */
export function assetRequest(request) {
  const tags = request.headers.get("If-None-Match");
  if (!tags) return request;
  const headers = new Headers(request.headers);
  const own = tags.split(",").map((t) => t.trim()).filter((t) => t.endsWith(`${ETAG_MARK}"`));
  if (own.length) headers.set("If-None-Match", own.map((t) => t.replace(`${ETAG_MARK}"`, '"')).join(", "));
  else headers.delete("If-None-Match");
  return new Request(request, { headers });
}

function fixMeta(element) {
  const content = element.getAttribute("content");
  if (content?.startsWith(WRONG)) element.setAttribute("content", RIGHT + content.slice(WRONG.length));
}

/** Rewrites the page's metadata (not its links: the footer links to Historical on purpose). */
export async function correctSiteHost(response, pathname) {
  const type = response.headers.get("Content-Type") ?? "";
  const html = type.includes("text/html");
  const text = pathname === "/robots.txt" || pathname === "/sitemap.xml";
  if (!html && !text && response.status !== 304) return response;

  const headers = new Headers(response.headers);
  const etag = headers.get("ETag");
  if (etag) headers.set("ETag", etag.replace(/"$/, `${ETAG_MARK}"`));
  if (!response.body || response.status === 304) return new Response(null, { status: response.status, headers });
  if (text) {
    headers.delete("Content-Length");
    return new Response((await response.text()).replaceAll(WRONG, RIGHT), { status: response.status, headers });
  }
  let hasTag = false;
  return new HTMLRewriter()
    .on('meta[name="naver-site-verification"]', { element: () => void (hasTag = true) })
    .on('meta[property^="og:"], meta[name^="twitter:"]', { element: fixMeta })
    .on("head", { element: (head) => head.onEndTag((end) => void (hasTag || end.before(NAVER_TAG, { html: true }))) })
    .transform(new Response(response.body, { status: response.status, headers }));
}
