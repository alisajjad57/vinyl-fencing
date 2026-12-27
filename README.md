# Vinyl-Fencing.ca

A React and Vite website for Vinyl-Fencing.ca. The site is configured for GitHub Pages at:

<https://alisajjad57.github.io/Vinyl-Fencing/>

## Requirements

- Node.js (LTS recommended)
- npm

## Run locally

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Build and preview

```sh
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

1. Commit and push the project to the `main` branch of `alisajjad57/Vinyl-Fencing`:

   ```sh
   git add .
   git commit -m "Prepare site for GitHub Pages"
   git push -u origin main
   ```

2. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**, then choose the `gh-pages` branch and `/ (root)` folder.
3. From the project directory, run:

   ```sh
   npm run deploy
   ```

This builds the site and publishes `dist/` to the `gh-pages` branch. GitHub Pages serves it at <https://alisajjad57.github.io/Vinyl-Fencing/>.
