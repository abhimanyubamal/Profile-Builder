# Abhimanyu Singh Bamal — Portfolio / Profile Site — Specification

## Objective
A single-page, responsive portfolio website for **Abhimanyu Singh Bamal** (AI & Systems Software Developer, Hisar, Haryana, India) aimed at **prospective freelance clients**. It must present his photo, skills, background, experience, projects, and a beautified resume in a visually striking but soothing design that conveys **courage, bravery, and trustworthiness**. Success = a client landing on the page immediately understands who he is, what he can build, and how to contact him — and the site looks polished enough to win work.

## Scope
**In scope:**
- One static site (no server/backend) deployable to GitHub Pages.
- Hero section with circular-framed profile photo (`profile_photo.jpeg`), name, title, tagline, CTA buttons.
- Tabbed content sections: **About/Background, Experience, Skills, Projects, Resume**.
- Beautified resume content (Aegis project removed) rendered in the Resume tab, print-friendly for PDF download via browser print.
- Theme: orange, slightly dark green, neon yellow, red — used via **linear and horizontal gradients** that read as soothing, not garish.
- Animations: entrance/scroll reveal animations, animated gradients, hover effects on navbar links and buttons.
- Background music: self-contained ambient audio (Web Audio API generated pad — no external files/CDN), **OFF by default**, toggled by a visible control.
- SEO: semantic HTML, meta description, Open Graph + Twitter cards, JSON-LD Person schema, `robots.txt`, `sitemap.xml`, single `<h1>`, alt text.
- Responsive: works from 360px phones to wide desktops.
- GitHub Pages deployment readiness: GitHub Actions workflow file + `.nojekyll` + README instructions.

**Out of scope:**
- Backend, contact form with server, analytics, CMS.
- Literal analysis of 100 external websites (design informed by established portfolio best practices instead).
- Actually pushing to / publishing on the user's GitHub account (requires the user's push; everything must be ready so a single `git push` publishes it).
- Regenerating a real PDF file of the resume (print-friendly styling suffices).

## Requirements
1. Site is fully static: `index.html` + CSS + JS + `profile_photo.jpeg` only; no build step; no external network requests (no CDN fonts/scripts/audio) so it works on GitHub Pages and offline.
2. Hero shows the profile photo cropped in a **circular frame** with a gradient ring, name "Abhimanyu Singh Bamal", title "AI & Systems Software Developer", and a short client-facing tagline.
3. Sticky navbar with links for the five tabs; each link has a distinct animated hover effect (e.g., gradient underline sweep) and an active state for the currently open tab.
4. Tabs (About, Experience, Skills, Projects, Resume) switch content without page reload; switching is keyboard-accessible (real `button`/`tab` semantics with `aria-selected`) and updates the URL hash so tabs are deep-linkable (e.g., `#projects`).
5. Color system uses CSS custom properties for: orange (~#FF7A1A range), slightly dark green (~#1E4D3B range), neon yellow (~#EFFF3C range), red (~#E23A3A range), applied through at least: one large multi-stop linear gradient background, one horizontal (90deg) gradient element (e.g., section divider or button), and gradient text on headings.
6. Animations: (a) hero content animates in on load; (b) sections/cards reveal on scroll via IntersectionObserver; (c) at least one continuously animated gradient (slow, subtle); (d) all animations respect `prefers-reduced-motion: reduce` by disabling/softening.
7. Hover effects on all buttons (lift/glow/gradient shift) and navbar links; interactive elements have visible focus styles.
8. Background music: a soothing ambient pad generated with the Web Audio API (oscillators + gain envelopes, low volume), started only after a user click on a music toggle button (autoplay-policy safe), with a clear on/off visual state.
9. Content — About: professional summary, freelance value proposition ("win-win" positioning), long-term aim of building his own AI, education timeline (GJUST B.Sc. CS 2022–2025; University of Guelph B.Tech. coursework 2018–2022; O.P. Jindal Modern School).
10. Content — Experience: AI & Systems Engineer / SIP Programmer at Connect Compusys Pvt. Ltd. (Jan 2026–Present) with enriched bullet points drawn from PROJECT_OVERVIEW.md.
11. Content — Skills: grouped skill cards (AI & ML; Systems & Backend; Telecom & Networking; Languages & Tools) with the skills from the resume, presented visually (badges/cards), not a flat list.
12. Content — Projects: (a) Networked Public-Address Control & Integration Platform (flagship, detailed from PROJECT_OVERVIEW.md with key features and tech stack), (b) Smart PDF Navigator, (c) SIP Control & Monitoring Dashboard. **The Aegis project must NOT appear anywhere.**
13. Content — Resume tab: a beautified résumé layout (header with contact info: abamalwork@gmail.com, +91-70560-35753, github.com/abhimanyubamal, linkedin.com/in/abhimanyu-singh-bamal-40b776186; summary; skills; experience; projects; education), improved wording vs. the original PDF, plus a "Download / Print PDF" button that triggers `window.print()` with a print stylesheet that renders the resume cleanly on A4 (nav, music, other tabs hidden).
14. SEO: `<title>`, meta description, canonical link, Open Graph (title/description/image=profile photo/type=profile), Twitter card, JSON-LD `Person` (name, jobTitle, email, sameAs GitHub/LinkedIn), `lang="en"`, exactly one `<h1>`, meaningful alt text, `robots.txt` allowing all, `sitemap.xml` with the site URL.
15. Responsive: no horizontal page scroll at 360px; navbar collapses gracefully on small screens; photo, grids, and resume layout adapt; readable font sizes throughout.
16. Contact/CTA: prominent "Hire me / Get in touch" button (mailto:) in hero and footer; GitHub and LinkedIn links present.
17. Repo contains `.nojekyll`, `.github/workflows/deploy-pages.yml` (official GitHub Pages actions deploying the static root), and `README.md` with one-time Pages setup instructions.
18. Zero console errors on load and during tab switching/music toggling in a modern browser.

## Users & Flows
- **Prospective client:** lands on hero → reads tagline → hovers/clicks through tabs → views flagship project → opens Resume tab → clicks "Hire me" (mailto) or LinkedIn/GitHub.
- **Abhimanyu (owner):** pushes repo to GitHub → enables Pages (workflow) → shares URL; prints resume to PDF from the Resume tab.
- **Recruiter on phone:** opens link on mobile → scrolls hero → taps tabs → taps email link.

## Data & State
- All content hard-coded in `index.html` (static). Assets: `profile_photo.jpeg` (existing, root).
- Client-side state: active tab (reflected in URL hash), music on/off (in-memory; persisting to `localStorage` optional), scroll-reveal state.
- No cookies, no external data.

## Constraints
- Plain HTML/CSS/JS, no framework, no build step, no package.json needed for the site itself.
- No external requests of any kind (fonts via system font stack, audio via Web Audio API, icons via inline SVG).
- Must work when served from a GitHub Pages project subpath (use relative URLs for all assets).
- Platform: modern evergreen browsers; Windows dev environment.

## Edge Cases
- **Autoplay policy:** music must never attempt to start without a user gesture; the toggle creates the AudioContext on first click.
- **Reduced motion:** all keyframe/scroll animations disabled or reduced under `prefers-reduced-motion`.
- **No-JS:** all tab content exists in the DOM; if JS is disabled, content sections are still readable (tabs degrade to stacked sections).
- **Deep link to a tab hash** (`#skills`): correct tab opens on load; unknown hash falls back to About.
- **Small screens (360px):** no overflow, nav usable, circular photo scales down.
- **Print:** printing from Resume tab yields only the resume, styled for A4, no dark background ink-flood.
- **Missing photo file:** `alt` text and a gradient placeholder background on the img element prevent a broken-looking hero.

## Definition of Done
- [ ] `index.html`, `styles.css`, `script.js`, `robots.txt`, `sitemap.xml`, `.nojekyll`, `.github/workflows/deploy-pages.yml`, `README.md` exist; site opens from `file://` and a static server with zero console errors.
- [ ] All five tabs present, switchable by mouse and keyboard, deep-linkable via hash, content matching Requirements 9–13.
- [ ] "Aegis" appears nowhere in the site output.
- [ ] Circular gradient-ring photo in hero; theme colors and required gradient types (linear multi-stop + horizontal) present; gradient heading text present.
- [ ] Load animation, scroll reveal, continuous gradient animation, and hover effects on navbar + buttons all work; `prefers-reduced-motion` honored.
- [ ] Music toggle produces audible ambient sound only after click, toggles off cleanly, shows state.
- [ ] All SEO items from Requirement 14 verifiable in the HTML source.
- [ ] At 360px-wide viewport there is no horizontal scroll and nav/tabs remain usable.
- [ ] Print preview from Resume tab shows a clean one/two-page A4 resume without site chrome.
- [ ] No external network requests in the network panel.

## Open Questions
- Final GitHub Pages URL (owner will set repo name; sitemap/canonical use a placeholder to update: `https://abhimanyubamal.github.io/Profile-Builder/`).
- Tech stack confirmed as no-framework static by default (user did not object to recommendation).
