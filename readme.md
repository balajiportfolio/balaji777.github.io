# R. Balaji — Portfolio

A personal portfolio for R. Balaji — school student, team leader, and problem solver, still exploring which field to specialize in. Same dark/light, bento-grid design system as the rest of this template family. Pure HTML5, Tailwind CSS (CDN), and vanilla JavaScript — no build step, no folders.

## Files

```
index.html          — home page: hero, stats, skills marquee, testimonials
about.html           — bio, approach, background (bento grid)
expertise.html       — core strengths: Leadership, Logical Thinking, Problem Solving
certificates.html    — achievements / recognition cards
contact.html         — contact form + direct phone, email, and Instagram
404.html             — custom "page not found" page
style.css            — shared design tokens + all component styles
script.js            — shared JS: theme toggle, nav, reveal animations, form validation
readme.md            — this file
```

## Deploy to GitHub Pages

1. Create a repo (e.g. `r-balaji-portfolio` or `<github-username>.github.io` if you want it as your default user site).
2. Push every file above to the `main` branch at the repo root:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. In the repo, go to **Settings → Pages**, set the source to `main` / `/root`, and save.
4. Your site goes live at `https://<your-username>.github.io/<repo-name>/` (or `https://<your-username>.github.io/` if the repo is named `<username>.github.io`).

## Contact details already filled in

- **Phone**: +91 63792 28692
- **Email**: r.ballajixghost777@gmail.com
- **Instagram**: @x._.ghost_

## What to customize next

- **Photo**: the hero portrait is a placeholder SVG inside `.hero-portrait` in `index.html`. Swap it for a real `<img src="your-photo.jpg">` (add the image file to the repo root).
- **Achievements**: `certificates.html` currently has placeholder cards (leadership award, olympiad, chess club, etc.) — replace with real ones, or remove any that don't apply.
- **Testimonials**: edit the `.testimonial-card` blocks in `index.html` with real quotes from teachers, teammates, or friends (with their permission).
- **Colors**: all colors are CSS custom properties at the top of `style.css`, under `:root` (dark) and `[data-theme="light"]`. Change `--accent` and `--accent-2` to restyle every page at once.
- **Contact form**: front-end only right now — validates input and shows a success message, but doesn't send anywhere yet. Wire it up to [Formspree](https://formspree.io) or [Netlify Forms](https://docs.netlify.com/forms/setup/) if you want real submissions.
