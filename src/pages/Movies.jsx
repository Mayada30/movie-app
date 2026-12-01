import { useEffect, useState } from "react";
import Loading from "../components/shared/Loading";
import ErrorMessage from "../components/shared/ErrorMessage";
import MovieCard from "../components/sections/MovieCard";
import { tmdb } from "../utils/tmdb";

const SORTS = [
  { value: "popularity.desc", label: "Most popular" },
  { value: "vote_average.desc", label: "Top rated" },
  { value: "primary_release_date.desc", label: "Newest" },
  { value: "primary_release_date.asc", label: "Oldest" },
];

const MAX_PAGES = 500; // TMDB only serves the first 500 pages

const fieldClass =
  "rounded-full border border-stone-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2 text-sm outline-none focus:border-fuchsia-600 disabled:opacity-50";

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // filters
  const [query, setQuery] = useState(""); // what the user types
  const [search, setSearch] = useState(""); // debounced value sent to the API
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("popularity.desc");

  // genre list (once)
  useEffect(() => {
    tmdb("/genre/movie/list")
      .then((data) => setGenres(data.genres))
      .catch(() => {});
  }, []);

  // wait 500ms after typing stops before searching
  useEffect(() => {
    const timer = setTimeout(() => {
      setSearch(query.trim());
      setPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  // load movies whenever a filter or the page changes
  useEffect(() => {
    let cancelled = false;

    async function fetchMovies() {
      setLoading(true);
      setError(null);
      try {
        const data = search
          ? await tmdb("/search/movie", { query: search, page })
          : await tmdb("/discover/movie", {
              page,
              sort_by: sort,
              ...(genre && { with_genres: genre }),
              ...(sort === "vote_average.desc" && { "vote_count.gte": 300 }),
              ...(sort === "primary_release_date.desc" && {
                "primary_release_date.lte": new Date()
                  .toISOString()
                  .slice(0, 10),
                "vote_count.gte": 10,
              }),
            });

        if (cancelled) return;

        setMovies((prev) => {
          if (page === 1) return data.results;
          // TMDB can repeat a movie across pages, so drop duplicates
          const seen = new Set(prev.map((m) => m.id));
          return [...prev, ...data.results.filter((m) => !seen.has(m.id))];
        });
        setTotalPages(Math.min(data.total_pages, MAX_PAGES));
        setTotalResults(data.total_results);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchMovies();
    return () => {
      cancelled = true;
    };
  }, [search, genre, sort, page]);

  const handleGenre = (e) => {
    setGenre(e.target.value);
    setPage(1);
  };

  const handleSort = (e) => {
    setSort(e.target.value);
    setPage(1);
  };

  const firstLoad = loading && page === 1;

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="font-display text-5xl sm:text-6xl tracking-wide">
        All <span className="text-fuchsia-600">Movies</span>
      </h1>
      <p className="mt-1 mb-6 text-stone-500 dark:text-neutral-400">
        {totalResults.toLocaleString()} movies found
      </p>

      {/* filters */}
      <div className="mb-8 flex flex-col sm:flex-row gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Search movies..."
          className={`${fieldClass} sm:flex-1`}
        />
        <select
          value={genre}
          onChange={handleGenre}
          disabled={!!search}
          className={fieldClass}
        >
          <option value="">All genres</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
        <select
          value={sort}
          onChange={handleSort}
          disabled={!!search}
          className={fieldClass}
        >
          {SORTS.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {error && <ErrorMessage message={error} />}

      {firstLoad && !error && <Loading />}

      {!firstLoad && !error && movies.length === 0 && (
        <p className="py-16 text-center text-stone-500 dark:text-neutral-400">
          No movies found. Try another search.
        </p>
      )}

      {!firstLoad && movies.length > 0 && (
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </section>
      )}

      {/* load more */}
      {!firstLoad && !error && page < totalPages && (
        <div className="mt-10 text-center">
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={loading}
            className="rounded-full bg-fuchsia-600 px-8 py-3 font-medium text-white hover:bg-fuchsia-500 transition disabled:opacity-60"
          >
            {loading ? "Loading..." : "Load more"}
          </button>
        </div>
      )}
    </main>
  );
};

export default Movies;