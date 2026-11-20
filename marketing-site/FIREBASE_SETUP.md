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

No Firebase CLI needed: billing is set in the console, the Google Cloud side in **Cloud Shell** (the `>_` icon at the top of the Google Cloud console, already signed in), and the first deploy runs from GitHub Actions.

1. **Upgrade to Blaze.** In the Firebase console, open the project and upgrade it to the Blaze plan. Then set a budget alert under Google Cloud console → Billing → Budgets & alerts, e.g. $5/month.
2. **Enable APIs and allow builds.** In Cloud Shell:
   ```sh
   PROJECT=skwirls-ventures-llc-website
   gcloud config set project $PROJECT
   gcloud services enable cloudfunctions.googleapis.com run.googleapis.com \
     cloudbuild.googleapis.com artifactregistry.googleapis.com eventarc.googleapis.com \
     pubsub.googleapis.com secretmanager.googleapis.com firebasehosting.googleapis.com \
     firebase.googleapis.com cloudbilling.googleapis.com cloudresourcemanager.googleapis.com \
     iam.googleapis.com apikeys.googleapis.com firebaseextensions.googleapis.com \
     compute.googleapis.com
   PROJECT_NUMBER=$(gcloud projects describe $PROJECT --format='value(projectNumber)')
   gcloud projects add-iam-policy-binding $PROJECT \
     --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
     --role=roles/cloudbuild.builds.builder --condition=None --quiet > /dev/null
   ```
   The last command lets Cloud Build (which builds the functions) do its job; newer projects don't grant that automatically.

   Then allow public access in this project. The organization's default policy (`iam.allowedPolicyMemberDomains`) only permits granting access to accounts in the skwirls.com Workspace, which blocks making the `consult` function public (`allUsers`). This sets an exception for this project only:
   ```sh
   cat > ~/policy.yaml <<'POLICY'
   name: projects/skwirls-ventures-llc-website/policies/iam.allowedPolicyMemberDomains
   spec:
     rules:
     - allowAll: true
   POLICY
   gcloud org-policies set-policy ~/policy.yaml
   ```
   This needs the Organization Policy Administrator role at the organization level.
3. **Store the Resend key** in Secret Manager. Paste it at the hidden prompt so it doesn't land in shell history:
   ```sh
   read -rsp "Resend API key: " RESEND_KEY; echo
   printf '%s' "$RESEND_KEY" | gcloud secrets create RESEND_API_KEY --replication-policy=automatic --data-file=-
   unset RESEND_KEY
   ```
   To change it later: `gcloud secrets versions add RESEND_API_KEY --data-file=-` the same way, then redeploy.
4. **Create the GitHub deploy account:**
   ```sh
   gcloud iam service-accounts create github-deployer --display-name="GitHub Actions deployer"
   SA=github-deployer@$PROJECT.iam.gserviceaccount.com
   for ROLE in roles/firebase.admin roles/cloudfunctions.admin roles/run.admin \
       roles/iam.serviceAccountUser roles/secretmanager.admin roles/serviceusage.apiKeysViewer \
       roles/artifactregistry.admin roles/serviceusage.serviceUsageConsumer; do
     gcloud projects add-iam-policy-binding $PROJECT --member="serviceAccount:$SA" \
       --role=$ROLE --condition=None --quiet > /dev/null && echo "granted $ROLE"
   done
   ```
5. **Let GitHub sign in without a key** (Workload Identity Federation). GitHub Actions proves to Google which repository a run comes from, and only `skwirls-lab/skwirls-ventures-site` may act as `github-deployer`. There's no key file to store or leak:
   ```sh
   gcloud services enable iamcredentials.googleapis.com sts.googleapis.com
   gcloud iam workload-identity-pools create github --location=global --display-name="GitHub Actions"
   gcloud iam workload-identity-pools providers create-oidc github-repo \
     --location=global --workload-identity-pool=github --display-name="skwirls-ventures-site" \
     --issuer-uri="https://token.actions.githubusercontent.com" \
     --attribute-mapping="google.subject=assertion.sub,attribute.repository=assertion.repository" \
     --attribute-condition="assertion.repository=='skwirls-lab/skwirls-ventures-site'"
   gcloud iam service-accounts add-iam-policy-binding $SA --role=roles/iam.workloadIdentityUser \
     --member="principalSet://iam.googleapis.com/projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/github/attribute.repository/skwirls-lab/skwirls-ventures-site" \
     --condition=None --quiet > /dev/null
   echo "projects/${PROJECT_NUMBER}/locations/global/workloadIdentityPools/github/providers/github-repo"
   ```
   Then in GitHub open repo → Settings → Secrets and variables → Actions → **Variables** tab (not Secrets) → *New repository variable*. Name it `GCP_WORKLOAD_IDENTITY_PROVIDER` and use the `projects/…/providers/github-repo` line printed above as the value. It identifies the sign-in setup and isn't secret.
6. **First deploy.** Merge the branch into `main`; the *Deploy marketing site* workflow runs automatically (watch it under the repo's Actions tab). Later you can re-run it any time from Actions → *Deploy marketing site* → *Run workflow*. The site is then live at `https://skwirls-ventures-llc-website.web.app`. Test it there, including one contact-form message to yourself. If the workflow fails on a permission, its log names the missing permission; grant the matching role to `github-deployer` and re-run.
7. **Connect the domain.** Firebase console → Hosting → *Add custom domain* → `www.skwirls.com`, plus `skwirls.com` set to redirect to it. Add the DNS records Firebase shows at your registrar and remove the old ones. Certificates can take a few hours.
8. **Check Resend.** Confirm `skwirls.com` is still verified in Resend, since emails are sent from `john@skwirls.com`.

## Day to day

- **Publish a blog post:** add `content/blog/<slug>.mdx` with frontmatter `title`, `date` (`YYYY-MM-DD`) and `excerpt`. Optional fields: `author`, `tags`, `category` (`tech` / `creative` / `both`) and `readingTime`. Merge to `main`. The deploy workflow rebuilds and publishes it in a few minutes. Files ending `.mdx.schedule` or `.mdx.bkp` aren't published.
- **Previews:** every pull request that touches `marketing-site/` gets a temporary `skwirls-ventures-llc-website--pr…web.app` link, posted as a PR comment, for 7 days. Previews use the live `consult` function, so test submissions send real email.
- **Logs:** `firebase functions:log`, or Google Cloud console → Logging.
- **Manual deploy:** Actions → *Deploy marketing site* → *Run workflow*. With the Firebase CLI installed, `firebase deploy --only hosting,functions` from `marketing-site/` also works; the predeploy hooks build both parts.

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
