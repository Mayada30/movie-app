const Loading = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4">
      <div className="size-12 rounded-full border-4 border-fuchsia-600 border-t-transparent animate-spin" />
      <p className="text-sm tracking-widest uppercase text-stone-500 dark:text-neutral-400">
        Loading
      </p>
    </div>
  );
};

export default Loading;
