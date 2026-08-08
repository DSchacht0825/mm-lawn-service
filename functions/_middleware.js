export async function onRequest(context) {
  const url = new URL(context.request.url);

  if (url.hostname === "mmlawnservice.com") {
    url.hostname = "www.mmlawnservice.com";
    return Response.redirect(url.toString(), 301);
  }

  return context.next();
}
