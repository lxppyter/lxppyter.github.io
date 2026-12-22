// Writes the rendered page into dist/index.html, so the content is readable
// before (and without) JavaScript, and preloads the fonts the first screen needs.
import { copyFile, readFile, readdir, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const page = new URL('dist/index.html', root);
const marker = '<div id="root"></div>';
const fonts = [
  /^playfair-display-latin-wght-normal.*\.woff2$/,
  /^inter-latin-wght-normal.*\.woff2$/,
];

const { render } = await import(new URL('dist-ssr/entry-server.js', root));
const html = await readFile(page, 'utf8');
const assets = await readdir(new URL('dist/assets/', root));

// The images come from the server build, because the client never imports them.
const serverAssets = new URL('dist-ssr/assets/', root);
const images = (await readdir(serverAssets)).filter((name) =>
  /\.(webp|svg)$/.test(name),
);
if (!images.length) throw new Error('No images in dist-ssr/assets');
await Promise.all(
  images.map((name) =>
    copyFile(new URL(name, serverAssets), new URL(`dist/assets/${name}`, root)),
  ),
);

// Visitors who will need the motion start downloading it straight away.
const motion = assets.find((name) => /^motion-.*\.js$/.test(name));
if (!motion) throw new Error('Motion file not found in dist/assets');
const preloadMotion = `<script>
      if (document.documentElement.classList.contains('will-move'))
        document.head.append(
          Object.assign(document.createElement('link'), {
            rel: 'modulepreload',
            href: '/assets/${motion}',
          }),
        );
    </script>`;

if (!html.includes(marker)) throw new Error('Root element not found');

const preloads = fonts.map((pattern) => {
  const font = assets.find((name) => pattern.test(name));
  if (!font) throw new Error(`No font in dist/assets matches ${pattern}`);
  return `\n    <link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`;
});

await writeFile(
  page,
  html
    .replace('</title>', `</title>${preloads.join('')}`)
    .replace('</head>', () => `  ${preloadMotion}\n  </head>`)
    .replace(marker, () => `<div id="root">${render()}</div>`),
);
await rm(new URL('dist-ssr/', root), { recursive: true });
