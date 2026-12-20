# Arnav Srivastava · Portfolio

Personal portfolio built with React, Vite, Tailwind CSS, GSAP and React Three Fiber.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Editing content

Almost all text lives in `src/constants/index.js`:

- `servicesData`: the Skills & Services cards
- `projects`: the Projects list (name, description, stack, link, images)
- `education`, `certifications`: shown under About
- `contactInfo`, `socials`: email, location and profile links

Project cover images are in `public/assets/projects/`. The current `.svg` files are
simple title cards; replace them with real screenshots (any image format) and update
the `image` path in `projects`.

## Deploy

It is a static site: `npm run build` and host `dist/` on Vercel, Netlify or GitHub Pages.
