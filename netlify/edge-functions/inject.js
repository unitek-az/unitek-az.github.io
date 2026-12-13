// index.html "UNITEK Manager" proqramından gəlir və hər yeniləmədə üstündən yazılır.
// Ona görə düymələrin skriptini faylın içinə yox, burada, göndərilmə anında əlavə edirik.
const TAG = '\n<link rel="stylesheet" href="/extra/extra.css"><script src="/extra/extra.js" defer></script>\n';

export default async (request, context) => {
  const res = await context.next();
  if (!(res.headers.get("content-type") || "").includes("text/html")) return res;
  let html = await res.text();
  const i = html.lastIndexOf("</body>");
  html = i === -1 ? html + TAG : html.slice(0, i) + TAG + html.slice(i);
  const headers = new Headers(res.headers);
  headers.delete("content-length");
  headers.delete("content-encoding");
  return new Response(html, { status: res.status, headers });
};

export const config = { path: ["/", "/index.html"] };
