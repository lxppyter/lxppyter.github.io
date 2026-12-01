import { StrictMode, createElement } from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { start } from './start';

/** Development only: renders the page, then starts the motion on it. */
export function mount(root) {
  flushSync(() =>
    createRoot(root).render(
      createElement(StrictMode, null, createElement(App)),
    ),
  );
  start();
}
