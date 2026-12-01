import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import Loading from "../components/shared/Loading";
import ErrorMessage from "../components/shared/ErrorMessage";
import { tmdb } from "../utils/tmdb";

const IMG = "https://image.tmdb.org/t/p";

const MovieDetails = () => {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchMovie() {
      setLoading(true);
      setError(null);
      try {
        const data = await tmdb(`/movie/${id}`, {
          append_to_response: "credits,videos",
        });
        if (!cancelled) setMovie(data);
      } catch (err) {
        if (!cancelled) setError(err.message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchMovie();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;
  if (!movie) return null;

  const trailer = movie.videos?.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer",
  );
  const cast = movie.credits?.cast?.slice(0, 8) ?? [];
  const hours = Math.floor(movie.runtime / 60);
  const minutes = movie.runtime % 60;

  return (
    <main>
      {/* backdrop */}
      <div className="relative h-72 sm:h-96 overflow-hidden">
        {movie.backdrop_path && (
          <img
            src={`${IMG}/w1280${movie.backdrop_path}`}
            alt=""
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-stone-100 dark:from-neutral-950 via-stone-100/60 dark:via-neutral-950/60 to-transparent" />
      </div>

      <div className="container mx-auto px-4 -mt-40 sm:-mt-52 relative">
        <Link
          to="/"
          className="inline-block mb-4 rounded-full bg-black/60 backdrop-blur px-4 py-1.5 text-sm text-white hover:bg-fuchsia-600 transition"
        >
          ← Back
        </Link>

        <div className="flex flex-col md:flex-row gap-8">
          {movie.poster_path ? (
            <img
              src={`${IMG}/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-56 sm:w-72 rounded-2xl shadow-2xl shadow-fuchsia-600/20 self-center md:self-start"
            />
          ) : (
            <div className="w-56 sm:w-72 aspect-2/3 grid place-items-center rounded-2xl bg-stone-200 dark:bg-neutral-900 text-6xl">
              🎬
            </div>
          )}

          <div className="flex-1 md:pt-24">
            <h1 className="font-display text-5xl sm:text-6xl tracking-wide">
              {movie.title}
            </h1>
            {movie.tagline && (
              <p className="italic text-fuchsia-600 dark:text-fuchsia-400">
                “{movie.tagline}”
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2 text-sm">
              <span className="rounded-full bg-amber-400 px-3 py-1 font-bold text-black">
                ★ {movie.vote_average?.toFixed(1)}
              </span>
              <span className="rounded-full bg-stone-200 dark:bg-neutral-800 px-3 py-1">
                {movie.release_date}
              </span>
              {movie.runtime > 0 && (
                <span className="rounded-full bg-stone-200 dark:bg-neutral-800 px-3 py-1">
                  {hours}h {minutes}m
                </span>
              )}
              {movie.genres?.map((g) => (
                <span
                  key={g.id}
                  className="rounded-full border border-fuchsia-600 px-3 py-1 text-fuchsia-600 dark:text-fuchsia-400"
                >
                  {g.name}
                </span>
              ))}
            </div>

            <h2 className="mt-6 mb-1 font-display text-2xl tracking-wide">
              Overview
            </h2>
            <p className="max-w-2xl leading-relaxed text-stone-600 dark:text-neutral-300">
              {movie.overview || "No overview available."}
            </p>

            {trailer && (
              <a
                href={`https://www.youtube.com/watch?v=${trailer.key}`}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-block rounded-full bg-fuchsia-600 px-6 py-2.5 font-medium text-white hover:bg-fuchsia-500 transition"
              >
                ▶ Watch trailer
              </a>
            )}
          </div>
        </div>

        {cast.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-4 font-display text-3xl tracking-wide">Top Cast</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
              {cast.map((person) => (
                <div key={person.id} className="text-center">
                  {person.profile_path ? (
                    <img
                      src={`${IMG}/w185${person.profile_path}`}
                      alt={person.name}
                      loading="lazy"
                      className="aspect-2/3 w-full rounded-xl object-cover"
                    />
                  ) : (
                    <div className="aspect-2/3 grid place-items-center rounded-xl bg-stone-200 dark:bg-neutral-900 text-3xl">
                      👤
                    </div>
                  )}
                  <p className="mt-2 text-sm font-semibold leading-tight">
                    {person.name}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-neutral-400">
                    {person.character}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
};

export default MovieDetails;
