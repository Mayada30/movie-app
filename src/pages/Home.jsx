import { useEffect, useState } from "react";
import Loading from "../components/shared/Loading";
import ErrorMessage from "../components/shared/ErrorMessage";
import MovieCard from "../components/sections/MovieCard";
import { tmdb } from "../utils/tmdb";

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchMovies() {
      try {
        const data = await tmdb("/movie/popular");
        setMovies(data.results);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <main className="container mx-auto px-4 py-8">
      <section className="mb-10 rounded-3xl bg-linear-to-br from-fuchsia-600 via-purple-700 to-indigo-900 p-8 sm:p-12 text-white">
        <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-200">
          Now trending
        </p>
        <h1 className="font-display text-5xl sm:text-7xl tracking-wide">
          Popular Movies
        </h1>
        <p className="mt-2 max-w-xl text-fuchsia-100">
          Pick a poster to see the story, the cast and the rating.
        </p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
    </main>
  );
};

export default Home;
