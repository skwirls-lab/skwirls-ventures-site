# Firebase App Hosting setup: marketing site

The marketing site is a Next.js app in `marketing-site/`, deployed with **Firebase App Hosting** to its own Firebase project, separate from the older `skwirls-ventures` project.

App Hosting connects to GitHub and rebuilds the site on every push to the live branch, the same way Vercel does. Pages are served from Google's CDN. API routes such as `/api/consult` run on Cloud Run.

## How App Hosting differs from classic Firebase Hosting

| Classic Hosting | App Hosting |
|---|---|
| `firebase deploy` from your machine | Push to GitHub; Firebase builds and deploys automatically |
| Configured in `firebase.json` | Configured in `marketing-site/apphosting.yaml` (no `firebase.json` needed) |
| Static files (+ optional Cloud Functions) | Full Next.js server, including API routes |
| Site settings under **Hosting** | Under **Build → App Hosting**, as a "backend" |
| Env vars via functions config | `apphosting.yaml` `env:`; secrets in Cloud Secret Manager |

Things that are the same: Blaze billing, custom domains with DNS verification, and the Firebase console.

## One-time setup

1. **Create the project.** Create a new Firebase project in the Firebase console. Google Analytics is optional. Upgrade it to the **Blaze** plan, which App Hosting requires.
2. **Set a budget alert.** In Google Cloud console → Billing → Budgets & alerts, create a budget for the new project, e.g. $5/month with email alerts. App Hosting has no hard spending cap; `maxInstances: 2` in `apphosting.yaml` limits how far a traffic spike can scale.
3. **Create the backend.** Firebase console → Build → **App Hosting** → *Get started* / *Create backend*:
   - Region: pick one close to you, e.g. `us-central1`.
   - Connect GitHub and choose `skwirls-lab/skwirls-ventures-site`.
   - **App root directory:** `marketing-site` (important; the repo has two sites).
   - **Live branch:** `main`. Turn on automatic rollouts.
   - Backend name: e.g. `marketing`.

   Firebase starts a first build right away. It may fail or the contact form may be broken until the secret below exists; that's expected.
4. **Store the Resend API key** in Secret Manager. Requires the Firebase CLI (`npm i -g firebase-tools`, then `firebase login`). Run from anywhere, always passing the **new** project ID, because this repo's `.firebaserc` still defaults to the old project (for the Sylvanholt site):

   ```sh
   firebase apphosting:secrets:set resend-api-key --project <new-project-id>
   ```

   Paste the key when prompted. When it asks whether to grant the backend access, say yes and pick the `marketing` backend. When it offers to edit `apphosting.yaml`, say no; the file already references `resend-api-key`. If you created the secret before the backend, grant access separately:

   ```sh
   firebase apphosting:secrets:grantaccess resend-api-key --backend marketing --project <new-project-id>
   ```
5. **Roll out again.** In App Hosting → your backend → *Rollouts*, start a new rollout from `main`, or just push a commit. The site is now live at the backend's default `*.hosted.app` URL. Test it there first, including sending one contact-form message to yourself.
6. **Connect the domain.** Backend → *Settings* → *Domains* → add `www.skwirls.com` (and `skwirls.com` if you want the bare domain to redirect). Firebase shows DNS records to add at your registrar. Remove the old records pointing at the previous host. Certificates are issued automatically; it can take up to a few hours.
7. **Check Resend.** Make sure `skwirls.com` is still verified in Resend, since emails are sent from `john@skwirls.com`.

## Configuration

`apphosting.yaml` (in this folder) sets:

- `RESEND_API_KEY`: read from the `resend-api-key` secret at runtime. Required by `POST /api/consult`; without it the form responds with a 503 "temporarily unavailable" message.
- `NEXT_PUBLIC_SITE_URL`: `https://www.skwirls.com`. Used for image links in consultation emails and as an allowed origin for the contact form. Change it here if the domain changes.
- `runConfig`: scales to zero when idle (`minInstances: 0`), capped at 2 instances. The first contact-form submission after a quiet period may take a few extra seconds while an instance starts.

Node.js 22 is selected via `engines` in `package.json`.

## Publishing a blog post

Add a `.mdx` file under `content/blog/` with YAML frontmatter including `title`, `date` (`YYYY-MM-DD`) and `excerpt`. Optional fields: `author`, `tags`, `category` (`tech`, `creative` or `both`) and `readingTime`. See `content/blog/example-post.mdx.bkp` for the structure; the published file must end exactly in `.mdx`.

Commit and push to `main`. App Hosting rebuilds the site (a few minutes), and the post appears on `/blog`. Files ending in `.mdx.schedule` or `.mdx.bkp` are not published.

## Local development

```sh
cp .env.example .env.local   # then set RESEND_API_KEY in .env.local (never commit it)
npm ci
npm test
npm run dev                  # http://localhost:3001
```

Submitting the form locally with a real key sends real emails.

## Known limitations

- `GET /api/track/open` (email-open tracking pixel) writes to a local file, which doesn't persist on App Hosting. It still returns the image but records nothing. It's not used anywhere; it needs a database (e.g. Firestore in this project) if you want it later.
