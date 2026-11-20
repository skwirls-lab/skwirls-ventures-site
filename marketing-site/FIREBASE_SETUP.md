# Firebase setup: marketing site

The marketing site deploys to the Firebase project **`skwirls-ventures-llc-website`**:

- **Firebase Hosting** serves the site as static pages. Next.js builds them into `out/` (`output: "export"`).
- **Cloud Functions** handle server-side work. Today that's one function, `consult`, which sends the contact-form emails through Resend. Hosting forwards `/api/consult` to it (see `rewrites` in `firebase.json`), so the browser only ever talks to your own domain.
- **GitHub Actions** deploy on every merge to `main` and post a preview link on every pull request.

All Firebase commands for this site run **from the `marketing-site/` folder**. Its `firebase.json` and `.firebaserc` point at the new project. The `firebase.json` / `.firebaserc` at the repo root belong to the Sylvanholt site and the old `skwirls-ventures` project. Leave them alone.

## Layout

```
marketing-site/
  app/, components/, lib/, content/, public/   Next.js site (static)
  functions/                                   Cloud Functions (TypeScript)
    src/index.ts         function definitions (region, secrets, scaling)
    src/consult.ts       contact-form handler
    src/emails.ts        email templates
    src/validation.ts    form validation
  firebase.json          Hosting + Functions config for the new project
  .firebaserc            default project: skwirls-ventures-llc-website
.github/workflows/
  deploy-marketing-site.yml    push to main → deploy Hosting + Functions
  preview-marketing-site.yml   pull request → preview channel URL
```

## One-time setup

1. **Upgrade to Blaze.** In the Firebase console, open the project and upgrade it to the Blaze plan. Cloud Functions requires it.
2. **Set a budget alert.** In Google Cloud console → Billing → Budgets & alerts, set e.g. $5/month with email alerts. Functions are capped at 2 instances in `functions/src/index.ts`.
3. **Install the Firebase CLI** on your computer and sign in: `npm i -g firebase-tools`, then `firebase login`.
4. **Store the Resend key** (from `marketing-site/`):
   ```sh
   firebase functions:secrets:set RESEND_API_KEY
   ```
   Paste the key when prompted.
5. **Deploy once by hand.** The first deploy enables the Google Cloud APIs the project needs, which the CI service account may not be allowed to do:
   ```sh
   cd marketing-site
   npm ci && npm --prefix functions ci
   firebase deploy --only hosting,functions
   ```
   The site is then live at `https://skwirls-ventures-llc-website.web.app`. Test it there, including one contact-form message to yourself.
6. **Create the CI service account.** In Google Cloud console → IAM & Admin → Service accounts, create e.g. `github-deployer` with these roles:
   - Firebase Admin
   - Cloud Functions Admin
   - Service Account User
   - Secret Manager Admin (the deploy checks the Resend secret and grants the function access to it)
   - API Keys Viewer
   - Artifact Registry Administrator

   Then create a JSON key for it (*Keys → Add key → JSON*). If a deploy later fails with a permission error, the Actions log names the missing permission; add the matching role.
7. **Add the GitHub secret.** In GitHub, open repo → Settings → Secrets and variables → Actions → *New repository secret*. Name it `FIREBASE_SERVICE_ACCOUNT_SKWIRLS_VENTURES_LLC_WEBSITE` and paste the whole JSON key file as the value. Delete the downloaded key file afterwards.
8. **Connect the domain.** Firebase console → Hosting → *Add custom domain* → `www.skwirls.com`, plus `skwirls.com` set to redirect to it. Add the DNS records Firebase shows at your registrar and remove the old records pointing at the previous host. Certificates can take a few hours.
9. **Check Resend.** Confirm `skwirls.com` is still verified in Resend, since emails are sent from `john@skwirls.com`.

## Day to day

- **Publish a blog post:** add `content/blog/<slug>.mdx` with frontmatter `title`, `date` (`YYYY-MM-DD`) and `excerpt`. Optional fields: `author`, `tags`, `category` (`tech` / `creative` / `both`) and `readingTime`. Merge to `main`. The deploy workflow rebuilds and publishes it in a few minutes. Files ending `.mdx.schedule` or `.mdx.bkp` aren't published.
- **Previews:** every pull request that touches `marketing-site/` gets a temporary `skwirls-ventures-llc-website--pr…web.app` link, posted as a PR comment, for 7 days. Previews use the live `consult` function, so test submissions send real email.
- **Logs:** `firebase functions:log`, or Google Cloud console → Logging.
- **Manual deploy:** `firebase deploy --only hosting,functions` from `marketing-site/`. The predeploy hooks build both parts.

## Local development

- `npm run dev` runs the site at http://localhost:3001. The contact form won't work there, because `/api/consult` only exists through Firebase.
- To run the whole thing locally, including the form, use the emulators:
  ```sh
  echo "RESEND_API_KEY=<key>" > functions/.secret.local   # git-ignored; sends real email
  npm run build
  firebase emulators:start --only hosting,functions       # http://127.0.0.1:5000
  ```
- Tests: `npm test` (blog) and `npm --prefix functions test` (contact form).

## Notes

- **Images** aren't resized on request; Next.js image optimization doesn't exist in a static site. Keep new images in `public/` reasonably small: WebP, about 1400 px wide is plenty.
- **Empty blog placeholder:** while there are no published posts, the build emits a placeholder `blog/_no-posts` page (a Next.js 14 static-export quirk). `firebase.json` keeps it out of the deploy.
- **Adding server features** (Stripe Checkout and webhooks, an AI chat endpoint): add a function in `functions/src/index.ts`, store its keys with `firebase functions:secrets:set`, and add a Hosting rewrite such as `/api/chat` → that function in `firebase.json`.
