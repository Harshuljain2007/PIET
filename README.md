# Poornima Institute of Engineering & Technology (PIET), Jaipur

Modern redesigned institutional website for **Poornima Institute of Engineering & Technology (PIET), Jaipur** built with React, TypeScript, Tailwind CSS v4, Motion, and Lenis smooth scrolling.

## Local Development

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000`.

## Production Build

```bash
npm run build
npm run preview
```

Outputs a static, relative-path production bundle to `dist/` that works on both root domains and GitHub Pages project subpaths (`https://<username>.github.io/<repo-name>/`).

## Deploy to GitHub Pages (Automatic)

This repository includes a pre-configured GitHub Actions workflow at `.github/workflows/deploy.yml`:

1. Push this project to a GitHub repository on the `main` branch.
2. Open your repository **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (or manual run from the **Actions** tab) automatically builds and publishes `dist/` to GitHub Pages.

## Deploy to Vercel / Netlify

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Environment variables:** None required (100% static frontend).
