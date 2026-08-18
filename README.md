# 🌿 Natours — SCSS Frontend

A responsive landing page for **Natours**, a fictional outdoor/nature adventure tour company. Built as a front-end styling exercise focused on writing scalable, maintainable Sass using the **7-1 architecture pattern**.

> Note: `index.html` currently has a placeholder `<title>test</title>` — update this before deploying.

## Features

- Fully responsive landing page (hero, features, tours, stories, booking form, footer)
- Background video hero section
- CSS animations and transitions
- Card and composition layouts with CSS Grid
- Popup/modal component
- Written in modular Sass, compiled to plain CSS

## Tech Stack

- **HTML5**
- **Sass/SCSS** — compiled with [`node-sass`](https://www.npmjs.com/package/node-sass)
- **Vanilla JavaScript**
- Stock images and video from [Pexels](https://www.pexels.com/)

## Project Structure

The stylesheets follow the **7-1 pattern** (7 folders, 1 main file):

```
assets/
├── scss/
│   ├── abstracts/       # Variables, mixins, functions — no CSS output
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   └── _functions.scss
│   ├── base/            # Resets, base element styles, typography, utilities
│   │   ├── _base.scss
│   │   ├── _typography.scss
│   │   ├── _animation.scss
│   │   └── _utilitese.scss
│   ├── components/      # Reusable, self-contained UI pieces
│   │   ├── _btn.scss
│   │   ├── _card.scss
│   │   ├── _composition.scss
│   │   ├── _feature-box.scss
│   │   ├── _form.scss
│   │   ├── _popup.scss
│   │   ├── _story.scss
│   │   └── _bg-video.scss
│   ├── layout/           # Larger structural pieces of the page
│   │   ├── _header.scss
│   │   ├── _nav.scss
│   │   ├── _grid.scss
│   │   └── _footer.scss
│   ├── pages/            # Page-specific styles
│   │   └── _home.scss
│   └── main.scss         # Imports every partial above
├── css/                  # Compiled CSS output (generated, not hand-edited)
├── js/                   # Vanilla JS (main.js, main2.js)
└── img/                  # Images and background video
index.html
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm installed

### Installation

```bash
git clone https://github.com/arminsafie/nature-scss-frontend.git
cd nature-scss-frontend
npm install
```

### Development

Watch and compile Sass to CSS as you edit, with expanded (readable) output and source maps:

```bash
npm run sass-dev
```

Then open `index.html` in your browser (a tool like the VS Code **Live Server** extension is recommended for auto-reload).

### Production build

Compile a minified, compressed stylesheet with no source map:

```bash
npm run sass-prod
```

Compiled output is written to `assets/css/`.

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run sass-dev` | Watches `assets/scss` and compiles to `assets/css`, expanded style, with source maps |
| `npm run sass-prod` | One-off compile to `assets/css`, compressed style, no source map |

## Credits

- Design/layout exercise based on the **Natours** project popularized in Jonas Schmedtmann's Advanced CSS & Sass course
- Images and video sourced from [Pexels](https://www.pexels.com/)

## License

ISC (see `package.json`). Add a `LICENSE` file to make this explicit if you plan to share or reuse this code publicly.