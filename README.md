# My Moments

A photography portfolio page built with React, Vite and Tailwind CSS.

## Structure

```
index.html              Vite entry
src/
  main.jsx              React bootstrap
  App.jsx               Page layout
  index.css             Tailwind CSS v4 theme + base styles
  components/           Header, Intro, Gallery, Footer
  data/photos.js        Gallery photo list (add new photos here)
originals/              Full-size source photos (not deployed)
public/images/          Optimised webp copies (generated, committed)
scripts/                optimize-images.mjs
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the build
```

## Adding a photo

Put the original in `originals/`, run `npm run images`, then add a line in `src/data/photos.js`.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
One-time setup: GitHub repo → Settings → Pages → Source: **GitHub Actions**.
The site will be at `https://<username>.github.io/<repo-name>/`.
