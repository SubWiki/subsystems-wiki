export async function onRequest(context) {
  const url = new URL(context.request.url);
  url.pathname = "/404.html";
  const response = await context.env.ASSETS.fetch(url);
  return new Response(response.body, {
    status: 404,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
