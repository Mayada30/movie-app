import { Link } from "react-router";

const NotFound = () => {
  return (
    <main className="container mx-auto px-4 py-24 text-center">
      <h1 className="font-display text-8xl text-fuchsia-600">404</h1>
      <p className="mt-2 mb-6 text-stone-500 dark:text-neutral-400">
        The page you are looking for does not exist.
      </p>
      <Link
        to="/"
        className="inline-block rounded-full bg-fuchsia-600 px-6 py-2 font-medium text-white hover:bg-fuchsia-500 transition"
      >
        Back home
      </Link>
    </main>
  );
};

export default NotFound;
