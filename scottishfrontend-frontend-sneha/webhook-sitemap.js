import http from "http";
import { generateSitemap } from "./generate-sitemap.js";

const PORT = process.env.SITEMAP_PORT || 5000;
const SECRET_TOKEN = process.env.SITEMAP_SECRET || "scottish-sitemap-secret-123";

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (
    (req.method === "POST" || req.method === "GET") &&
    url.pathname === "/api/reindex-sitemap"
  ) {
    const token = url.searchParams.get("secret") || req.headers["x-sitemap-secret"];
    if (SECRET_TOKEN && token !== SECRET_TOKEN) {
      res.writeHead(401, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ success: false, message: "Unauthorized secret token" }));
    }

    try {
      console.log(`[${new Date().toISOString()}] Re-generating sitemap on request...`);
      await generateSitemap();
      res.writeHead(200, { "Content-Type": "application/json" });
      return res.end(
        JSON.stringify({
          success: true,
          message: "Sitemap updated successfully with latest blogs and pages!",
          timestamp: new Date().toISOString(),
        })
      );
    } catch (err) {
      res.writeHead(500, { "Content-Type": "application/json" });
      return res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  res.writeHead(404, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ success: false, message: "Endpoint not found" }));
});

server.listen(PORT, () => {
  console.log(`🚀 Sitemap Webhook Listener running on port ${PORT}`);
  console.log(`📌 Trigger URL: http://localhost:${PORT}/api/reindex-sitemap?secret=${SECRET_TOKEN}`);
});
