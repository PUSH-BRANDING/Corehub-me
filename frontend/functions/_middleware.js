const ALLOWED_HOSTS = new Set(['corehubme.com', 'www.corehubme.com', 'localhost', '127.0.0.1']);

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  if (ALLOWED_HOSTS.has(host)) {
    return context.next();
  }

  // Disallow serving the site directly on *.pages.dev (or any other host)
  if (context.request.method === 'GET' || context.request.method === 'HEAD') {
    const target = `https://corehubme.com${url.pathname}${url.search}`;
    return Response.redirect(target, 301);
  }

  return new Response('Forbidden', { status: 403 });
}
