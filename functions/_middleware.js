export const onRequest = async (c) => {
  const res = await c.next();
  try {
    const p = new URL(c.request.url).pathname;
    if (c.request.method !== "GET" || !p.startsWith("/p/")) return res;
    if (!(res.headers.get("content-type") || "").includes("text/html") || res.status !== 200) return res;
    const m = (await res.clone().text()).match(/"sku":\s*"([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})"/i);
    if (!m) return res;
    const pid = m[1];
    return new HTMLRewriter()
      .on("article.prod", { element(e) { e.onEndTag((t) => t.after(`<section id="rv" data-pid="${pid}"></section>`, { html: true })) } })
      .on("body", { element(e) { e.onEndTag((t) => t.before(`<script src="/reviews.js?v=1" defer></script>`, { html: true })) } })
      .transform(res);
  } catch (e) { return res; }
};
