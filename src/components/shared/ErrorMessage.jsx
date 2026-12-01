const ErrorMessage = ({ message }) => (
  <div className="container mx-auto px-4 py-16 text-center">
    <p className="text-5xl mb-3">🎬</p>
    <h2 className="font-display text-3xl tracking-wide mb-2">Something went wrong</h2>
    <p className="text-stone-500 dark:text-neutral-400">{message}</p>
  </div>
);

export default ErrorMessage;
