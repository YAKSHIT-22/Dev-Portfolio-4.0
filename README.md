# Yakshit Garg · Portfolio

[Visit the portfolio](https://yakshit.vercel.app) · [GitHub](https://github.com/YAKSHIT-22) · [LinkedIn](https://www.linkedin.com/in/yakshit-garg/)

![A hiker watching the sun set over layers of mountains](public/art/summit.webp)

A portfolio of creative development and AI test automation work, built with Next.js, React, GSAP and Three.js.

## Running locally

Use Node.js 26.x. With nvm, run these commands from the repository root.

```sh
nvm install
nvm use
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To test a production build, run `npm run build` followed by `npm start`.

## Project guide

| File | Purpose |
| --- | --- |
| [app/portfolio.js](app/portfolio.js) | Projects, experience and contact links |
| [app/page.js](app/page.js) | Homepage structure and copy |
| [app/globals.css](app/globals.css) | Layout, typography and responsive styling |
| [app/mount.js](app/mount.js) | GSAP transitions, navigation and motion controls |
| [app/scene.js](app/scene.js) | Three.js flock and rotating sculpture |
| [public/art](public/art) | Desktop and mobile landscapes and project illustrations |

## Rendering and accessibility

The page is pre-rendered. Three.js loads on demand and shares a renderer between two scenes. The renderer pauses when both are offscreen. Browsers without WebGL 2 display static vectors.

GSAP 3.13.0 loads from jsDelivr. Native browser animations cover offline use. Visitors can pause motion from the opening screen, and reduced-motion preferences are respected on first load.

[Artwork notes](docs/artwork.md) · [DM Sans license](public/fonts/OFL.txt)
