const Footer = () => {
  return (
    <footer className="border-t border-stone-200 dark:border-neutral-800 py-6 mt-10">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row gap-2 justify-between text-sm text-stone-500 dark:text-neutral-400">
        <p>&copy; {new Date().getFullYear()} Reelio. All rights reserved.</p>
        <p>Data from TMDB</p>
      </div>
    </footer>
  );
};

export default Footer;
