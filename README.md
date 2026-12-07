# Is This Tech Safe For Kids

Reviewing tech (apps, gaming consoles, social media and more) against current regulation and a safety framework to see how it stacks up.

Live site: https://isthistechsafeforkids.com

Built with [Astro](https://astro.build) and TypeScript. Every page is generated as plain HTML at build time, so it loads fast and search engines can read all of it.

## How the site is organized

| Path | What it is |
| --- | --- |
| `src/data/listings.json` | One entry per platform version: verdict, ages, how age is checked (with source), what parents should know, the six check verdicts, review date |
| `src/data/platforms.ts` | Platform names, page addresses (slugs) and companies |
| `src/data/details.ts` | "Both sides" detail per listing: the platform's answer, what independent reviewers found, lawsuits |
| `src/lib/data.ts` | Loads and checks the data. A typo such as "Partialy meets" stops the build with a clear message |
| `src/lib/site.ts` | Site name, subtitle, author and independence statement |
| `src/pages/` | Home, a page per platform (`/platforms/<slug>/`), RGB LAMP, How we score |

Allowed values:

- `verdict`: `Safer choice`, `Use with caution`, `Not recommended`
- each check: one of the labels listed for it in `src/lib/labels.ts` (same words as the tracker's Criteria Key), or `Unknown`
- `reviewed`: a date like `2026-12-06`

## Monthly update

1. Update the tracker.
2. Copy the changes into `src/data/listings.json` (and `details.ts` for sources for and against), and set `reviewed` to the review date.
3. Commit to `main`. Railway rebuilds and deploys automatically.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # type-checks, then builds to dist/
npm start        # serves dist/ (what Railway runs)
```

## Deploying on Railway

1. In Railway, create a project from this GitHub repository.
2. Railway detects Node. Build command: `npm run build`. Start command: `npm start` (serves the built `dist/` folder on Railway's `PORT`).
3. Under Settings, Networking, add the custom domains `isthistechsafeforkids.com` and `www.isthistechsafeforkids.com`.
4. In Cloudflare DNS, add the CNAME (and any TXT) records Railway shows, and set SSL/TLS to **Full** (not Flexible, not Full (Strict)).
