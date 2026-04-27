const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Operator Stack Starter</title>
  <style>
    body{font-family:system-ui,-apple-system,sans-serif;background:#0b1020;color:#e8eefc;margin:0;padding:40px;line-height:1.5}
    .card{max-width:760px;margin:0 auto;background:#151d35;border:1px solid #2c3558;border-radius:20px;padding:28px}
    code{background:#0a0f1f;padding:2px 6px;border-radius:6px}
    a{color:#8bd3ff}
  </style>
</head>
<body>
  <div class="card">
    <h1>Operator Stack Starter</h1>
    <p>Cloudflare-first starter is live.</p>
    <ul>
      <li><code>/health</code> → worker health JSON</li>
      <li><code>/api/ping</code> → API smoke endpoint</li>
    </ul>
  </div>
</body>
</html>`;

export default {
  async fetch(request: Request, env: { APP_NAME?: string; ENVIRONMENT?: string }): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({ ok: true, app: env.APP_NAME ?? "starter", env: env.ENVIRONMENT ?? "unknown" });
    }

    if (url.pathname === "/api/ping") {
      return Response.json({ pong: true, now: new Date().toISOString() });
    }

    return new Response(html, {
      headers: {
        "content-type": "text/html; charset=utf-8"
      }
    });
  }
};
