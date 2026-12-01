import 'lenis/dist/lenis.css'; // Here, so motion.js needs no file of its own
import './fonts.css';
import './index.css';
import { start } from './start';

// The published page is finished HTML (scripts/prerender.js) with nothing for
// React to do, so React is left out of the build. Only development renders.
if (import.meta.env.DEV) {
  import('./dev.js').then(({ mount }) =>
    mount(document.getElementById('root')),
  );
} else {
  start();
}
