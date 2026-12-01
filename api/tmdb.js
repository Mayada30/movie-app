// Vercel serverless function: /api/tmdb?path=/movie/popular&page=1
// The TMDB token stays on the server and is never sent to the browser.
export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).json({ status_message: "Method not allowed" });
  }

  const token = (process.env.TMDB_TOKEN || process.env.VITE_TMDB_TOKEN || "").trim();
  const base = (
    process.env.TMDB_API_URL ||
    process.env.VITE_API_URL ||
    "https://api.themoviedb.org/3"
  )
    .trim()
    .replace(/\/+$/, "");

  if (!token) {
    return res.status(500).json({
      status_message:
        "TMDB_TOKEN is not set. Add it in Vercel -> Project -> Settings -> Environment Variables, then redeploy.",
    });
  }

  const params = new URL(req.url, "http://localhost").searchParams;
  const path = params.get("path") || "";
  params.delete("path");

  // only allow plain TMDB paths like /movie/123 (blocks open-proxy tricks)
  if (!path.startsWith("/") || path.includes("..") || path.includes("//") || path.includes(":")) {
    return res.status(400).json({ status_message: "Invalid path" });
  }

  const query = params.toString();
  const url = `${base}${path}${query ? `?${query}` : ""}`;

  try {
    const upstream = await fetch(url, {
      headers: { Authorization: `Bearer ${token}`, accept: "application/json" },
    });
    const body = await upstream.text();
    res.setHeader("Content-Type", "application/json");
    if (upstream.ok) {
      res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    }
    return res.status(upstream.status).send(body);
  } catch {
    return res.status(502).json({ status_message: "Could not reach TMDB" });
  }
}
