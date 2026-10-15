# Vercel setup — Marketing site

This app is a separate Next.js project inside this repository.

## Create the project

- Import `skwirls-lab/skwirls-ventures-site` from GitHub.
- Set **Root Directory** to `marketing-site`.
- Keep the detected Next.js framework and default build command (`npm run build`).
- Vercel should install dependencies from `marketing-site/package-lock.json` and build this app.
- Attach the desired marketing domain after deployment and configure its DNS in Vercel.

## Environment variables

Set these in Vercel's project settings, for the Production environment (and Preview if you want working preview forms):

- `RESEND_API_KEY` — the Resend secret key. Set it as a secret in Vercel; never commit it or add it to browser-visible `NEXT_PUBLIC_*` variables.
- `NEXT_PUBLIC_SITE_URL` — canonical public URL used for images in emails, e.g. `https://www.skwirls.com`.

The contact endpoint returns a controlled `503` response if `RESEND_API_KEY` is not configured.

## Blog publishing

Add a new `.mdx` file under `content/blog/` with YAML frontmatter including `title`, `date` (`YYYY-MM-DD`), and `excerpt`. Optional fields: `author`, `tags`, `category` (`tech`, `creative`, or `both`), and `readingTime`. Example content structure is in `content/blog/example-post.mdx.bkp` (copy the structure into a filename ending exactly `.mdx`).

Commit and push the post to the connected branch; Vercel rebuilds the app, the post appears in the index, and Next generates its article page. `.mdx.schedule` and `.mdx.bkp` suffixes are intentionally not treated as published articles.

## Local test

From this folder:

```sh
cp .env.example .env.local
# Set RESEND_API_KEY in .env.local (do not commit .env.local)
npm ci
npm test
npm run build
```

Do not send a real form submission in a test environment unless you intend to send emails via Resend.

## Current operational scope

The marketing app currently contains:

- `POST /api/consult` — Resend-backed contact form; uses env credentials.
- `GET /api/blog/posts` — statically generated post metadata list; post content is repository MDX.
- `GET /api/track/open` — existing, unused/undecided tracking pixel; not part of this migration work and still relies on local file writes.

The tracking pixel is not made durable by this setup. Leave it out of active email templates until a deliberate storage decision is made.

## Plan caveat

Vercel's published Hobby terms restrict its use to non-commercial personal projects. Decide whether to proceed on Hobby with that caveat in mind; low traffic by itself does not change the written terms.
