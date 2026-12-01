import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  const year = movie.release_date?.slice(0, 4);

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group relative block overflow-hidden rounded-2xl bg-stone-200 dark:bg-neutral-900 shadow-md hover:shadow-2xl hover:shadow-fuchsia-600/20 transition duration-300 hover:-translate-y-1"
    >
      <div className="aspect-2/3">
        {movie.poster_path ? (
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="h-full grid place-items-center text-5xl">🎬</div>
        )}
      </div>

      {/* rating badge */}
      <span className="absolute top-3 left-3 rounded-full bg-black/70 backdrop-blur px-2.5 py-1 text-xs font-semibold text-amber-400">
        ★ {movie.vote_average?.toFixed(1)}
      </span>

      {/* hover overlay with overview */}
      <div className="absolute inset-0 flex flex-col justify-end bg-linear-to-t from-black via-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition duration-300">
        <p className="text-sm text-neutral-200 line-clamp-4">{movie.overview}</p>
        <span className="mt-3 text-sm font-semibold text-fuchsia-400">
          View details →
        </span>
      </div>

      {/* always visible title strip */}
      <div className="p-3 group-hover:opacity-0 transition">
        <h2 className="font-semibold leading-tight line-clamp-1">{movie.title}</h2>
        <p className="text-sm text-stone-500 dark:text-neutral-400">{year}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
