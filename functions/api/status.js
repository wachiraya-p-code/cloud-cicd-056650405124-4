export async function onRequest() {
  return Response.json({
    status: "ok",
    version: "1.0.0",
    platform: "Cloudflare Pages Functions"
  });
}
