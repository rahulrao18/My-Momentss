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
public/images/          Photos (served at /images/...)
```

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # preview the build
```

## Adding a photo

Drop the file in `public/images/` and add an entry to a group in `src/data/photos.js`.
