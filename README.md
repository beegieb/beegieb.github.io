# Miroslaw Horbal — Personal Site (`beegieb.github.io`)

Personal website, blog, research writeups, and curated open-source repository directory built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Features

- **Blog (`/blog`)** — Markdown & MDX posts with KaTeX math (`$...$` / `$$...$$`), Shiki syntax highlighting (light & dark themes), tag filtering, reading time, table of contents, and RSS (`/rss.xml`).
- **Research (`/research`)** — Dedicated project pages linking directly to companion open-source GitHub repositories, papers/preprints, and demos.
- **Open Source (`/open-source`)** — Curated directory seeded with public repositories from [github.com/beegieb](https://github.com/beegieb).
- **Draft workflow** — Entries with `draft: true` appear with a `DRAFT` badge during local `npm run dev` and are automatically excluded from production builds (`npm run build`).
- **Editorial theme** — Warm light mode and slate dark mode with automatic system-preference detection and toggle.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Authoring Content

### Add a blog post

```bash
npm run new:post -- "Understanding Distributional RL"
```

This creates a dated Markdown file in `src/content/blog/` with `draft: true`. Edit the file and set `draft: false` when ready to publish.

### Add a research project

```bash
npm run new:research -- "Bandit Exploration Under Delayed Feedback"
```

This creates a Markdown file in `src/content/research/` with frontmatter fields for `repoUrl`, `paperUrl`, `demoUrl`, `status`, and `tags`. Set `draft: false` to publish it on `/research` and the home page.

### Edit curated open-source links or bio

- **Open-source repositories:** edit `src/data/repos.ts`
- **Site metadata, tagline, social links, nav:** edit `src/data/site.ts`
- **About page:** edit `src/pages/about.astro`

## Deploying to GitHub Pages

1. Create a public repository named `beegieb.github.io` on GitHub (or use an existing one).
2. Push this project to the `main` branch:
   ```bash
   git add .
   git commit -m "Initial personal site setup"
   git remote add origin git@github.com:beegieb/beegieb.github.io.git
   git push -u origin main
   ```
3. In the repository on GitHub, go to **Settings → Pages → Build and deployment** and set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/deploy.yml` will build and publish your site to `https://beegieb.github.io` on every push to `main`.

> **Using a custom domain?** Update `site` in `astro.config.mjs` and `url` in `src/data/site.ts`, then configure the custom domain in GitHub Pages settings (or add a `public/CNAME` file).
