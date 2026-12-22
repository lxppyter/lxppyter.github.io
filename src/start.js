/**
 * Loads the motion for visitors who want it: index.html marks them with
 * `will-move`. Everyone else gets a complete, still page and never downloads
 * it. Returns a function that undoes everything.
 */
export function start() {
  const root = document.documentElement;
  if (!root.classList.contains('will-move')) return () => {};

  let cancelled = false;
  let stop;

  Promise.all([import('./motion'), document.fonts.ready])
    .then(([{ startMotion }]) => {
      if (!cancelled) stop = startMotion();
    })
    .catch((error) => {
      // Never leave anyone stuck behind the loading screen.
      console.error(error);
      root.classList.remove('will-move', 'motion');
    });

  const end = () => {
    cancelled = true;
    stop?.();
    stop = undefined;
  };

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const onReduce = () => {
    if (!reduce.matches) return;
    end();
    root.classList.remove('will-move');
  };
  reduce.addEventListener('change', onReduce);

  return () => {
    reduce.removeEventListener('change', onReduce);
    end();
  };
}
