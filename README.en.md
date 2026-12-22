# lxppyter.github.io

[TR](README.md) | **EN**

The source code of my personal site: a one-page portfolio about who I am and the guides I write. On every push to `main`, GitHub Actions builds the site and publishes it to GitHub Pages.

**Site:** https://lxppyter.github.io/

![Home page](docs/screenshots/ana-sayfa.png)

![Learning](docs/screenshots/learning.png)

## Running it

```bash
npm ci          # install packages
npm run dev     # development server: http://localhost:5173
npm run build   # build into dist/
npm run lint    # check the code
```

The source lives in `src/`: sections in `src/components/sections/`, styles in `src/index.css`, motion in `src/motion.js`.
