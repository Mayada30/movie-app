import { Link, NavLink } from "react-router";
import ThemeToggle from "../shared/ThemeToggle";

const linkClass = ({ isActive }) =>
  `px-3 py-1 rounded-full text-sm font-medium transition ${
    isActive
      ? "bg-fuchsia-600 text-white"
      : "text-stone-600 hover:text-fuchsia-600 dark:text-neutral-300 dark:hover:text-fuchsia-400"
  }`;

const Header = () => {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-stone-100/80 dark:bg-neutral-950/80 border-b border-stone-200 dark:border-neutral-800">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="font-display text-3xl tracking-wider text-stone-900 dark:text-white"
        >
          REEL<span className="text-fuchsia-600">IO</span>
        </Link>

        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/movies" end className={linkClass}>
            Movies
          </NavLink>
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
};

export default Header;
