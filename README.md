# BOSHADEV: Bosha portfolio

Website for **Bosha**, a digital agency founded by Brendon Bosha: websites and web apps, installable mobile apps, AI automation, database and backend systems, **social media marketing** and **brand marketing**.

It is a static site with no build step: `index.html`, plus images and a small icon script in `assets/`.

## Run it locally

```bash
python3 -m http.server 8080   # then open http://localhost:8080
```

## Deploy

The site deploys on Vercel from the `main` branch. Every push to `main` publishes a new version.

## Editing

- **Services:** the `build` and `grow` arrays in the script at the bottom of `index.html`.
- **Featured case studies:** the `<article class="cs">` blocks in the `#work` section.
- **More projects:** the `P` array in the script.
- **Screenshots:** `assets/work/`. They show demo data from Dzidzo School ERP, CapitalHub and the driving school platform.
- **Contact details:** the WhatsApp number `263778666380` and the email address appear in `index.html`.

Icons are from [Lucide](https://lucide.dev) (ISC licence).
