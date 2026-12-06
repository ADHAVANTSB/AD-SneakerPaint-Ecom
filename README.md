# ADHAVAN Sneaker Painter

An independent 3D sneaker customisation studio by **Adhavan T S B**.

Live site: **https://adhavantsb.github.io/AD-SneakerPaint-Ecom/**

Paint 14 individual parts of a low-cut sneaker, preview every change in real time on a rotating 3D model, and save your favourite colourways. The interface follows the original [Sneaker Painter](https://github.com/jsprdev/Sneaker_Painter) experience while using an independently written React implementation and a separate, permissively licensed 3D model.

## Preview

![Desktop customiser](docs/desktop.png)

![Mobile customiser](docs/mobile.png)

## Features

- Real-time 3D low-cut sneaker with orbit, zoom and auto-rotate
- 14 paint zones across five collapsible groups
- Five quick swatches plus a custom colour picker and hex input
- Saved custom colours stored in `localStorage`
- Named colour presets with load and delete
- Theatre mode that hides the interface for a full-screen view
- Responsive layout with mobile-first panels
- Model selector ready for future shoes
- Static feedback flow through GitHub Issues

## Tech stack

- React 18 + Vite 5
- React Three Fiber + drei + Three.js
- Tailwind CSS 3
- Lucide icons

No backend, database, payment service or private API is required. Presets and saved colours live in the visitor's browser.

## Run locally

```bash
npm install
npm run dev
```

Build the production bundle:

```bash
npm run build
npm run preview
```

## Deployment

The site is deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

Repository Pages settings must use **Source: GitHub Actions**. The Vite base path is `/AD-SneakerPaint-Ecom/` to match the repository name.

## Credits and licences

- Original concept and interface inspiration: [Sneaker Painter](https://github.com/jsprdev/Sneaker_Painter) by Jasper Ang, MIT licensed.
- 3D model: “Running Sneaker” by [Innerscene](https://www.innerscene.com/tools/library/3d-parts/running-sneaker-c7a5a7eb), released under CC0 1.0.
- Environment map: “Potsdamer Platz” from [Poly Haven](https://polyhaven.com/a/potsdamer_platz), CC0, distributed through the drei assets repository.
- Icons: [Lucide](https://lucide.dev), ISC licensed.

See [ATTRIBUTION.md](ATTRIBUTION.md) for full details. The project code is released under the [MIT License](LICENSE).
