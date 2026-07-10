# Profile-Builder

My GitHub introduction project — a fully static, zero-dependency portfolio site
(plain HTML/CSS/JS) for **Abhimanyu Singh Bamal — AI & Systems Software Developer**,
built to show how I express my skillset with vibe coding.

- Tabbed sections: About, Experience, Skills, Projects, Resume (print-to-PDF ready)
- Orange / dark-green / neon-yellow / red gradient theme with scroll and hover animations
- Ambient background music generated in-browser with the Web Audio API (off by default)
- SEO: Open Graph, Twitter cards, JSON-LD Person schema, `robots.txt`, `sitemap.xml`
- No build step, no external requests — works offline and on GitHub Pages

## Preview locally

Open `index.html` directly in a browser, or serve the folder:

```sh
python -m http.server 8000
# then visit http://localhost:8000
```

## Publish on GitHub Pages (one-time setup)

1. Push this repository to GitHub (e.g. `abhimanyubamal/Profile-Builder`).
2. On GitHub: **Settings → Pages → Build and deployment → Source → GitHub Actions**.
3. Push to `main` (or run the *Deploy to GitHub Pages* workflow manually).
   The included [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)
   publishes the site automatically.
4. The site appears at `https://<username>.github.io/<repo>/`.

If your final URL differs from `https://abhimanyubamal.github.io/Profile-Builder/`,
update the canonical/OG URLs in `index.html`, plus `robots.txt` and `sitemap.xml`.

## Files

| File | Purpose |
|---|---|
| `index.html` | All content and SEO markup |
| `styles.css` | Theme, gradients, animations, responsive + print styles |
| `script.js` | Tabs, scroll reveal, ambient music, print button |
| `profile_photo.jpeg` | Profile photo (circular-framed in the hero) |
| `robots.txt` / `sitemap.xml` | Search-engine crawling |
| `.nojekyll` | Disables Jekyll processing on Pages |
