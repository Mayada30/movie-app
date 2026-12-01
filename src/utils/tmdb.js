// One place for every TMDB request.
// The browser calls our own /api/tmdb endpoint (Vercel function in production,
// Vite dev proxy locally), so no secret is ever bundled into the frontend.
export async function tmdb(path, params = {}) {
  const query = new URLSearchParams({ path, ...params }).toString();

  let res;
  try {
    res = await fetch(`/api/tmdb?${query}`, {
      headers: { accept: "application/json" },
    });
  } catch {
    throw new Error("Network error. Check your internet connection.");
  }

  const text = await res.text();

  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    /* body was not JSON */
  }

  if (!res.ok) {
    throw new Error(
      `HTTP Error: ${res.status}${data?.status_message ? ` – ${data.status_message}` : ""}`,
    );
  }

  if (!data) {
    throw new Error(
      "The server did not return JSON. Run the app with `npm run dev` (or `vercel dev`) so /api/tmdb is available.",
    );
  }

  return data;
}
