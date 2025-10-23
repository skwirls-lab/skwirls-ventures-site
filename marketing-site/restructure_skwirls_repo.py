#!/usr/bin/env python3
"""
Restructure a single Next.js site into a Firebase-ready monorepo:

skwirls-ventures/
├─ marketing-site/   (your existing site)
├─ member-app/       (placeholder, future app)
├─ shared/brand/     (shared logos/icons)
├─ firebase.json     (multi-hosting config)
├─ .firebaserc       (project IDs placeholders)
├─ .gitignore
└─ README.md

USAGE (run from the PARENT directory of your current project):
    python restructure_skwirls_repo.py <existing_project_folder_name> [--move]

Example:
    python restructure_skwirls_repo.py skwirls-site-marketing --move
"""
import sys, os, shutil, json, glob, textwrap

def abort(msg):
    print(f"ERROR: {msg}")
    sys.exit(1)

def ensure_dir(p):
    os.makedirs(p, exist_ok=True)
    return p

def copy_or_move(src, dst, move=False):
    if move:
        shutil.move(src, dst)
    else:
        shutil.copytree(src, dst, dirs_exist_ok=True)

def is_project_root(path):
    return os.path.isfile(os.path.join(path, "package.json")) and os.path.isdir(os.path.join(path, "app"))

def main():
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)

    project_name = sys.argv[1].rstrip("/\\")
    move_flag = "--move" in sys.argv[2:]

    # You should run this from the parent folder of your project
    project_root = os.path.abspath(project_name)
    if not os.path.isdir(project_root):
        abort(f"Folder not found: {project_root}")

    if not is_project_root(project_root):
        abort(f"'{project_root}' does not look like a Next.js project root (expected package.json + app/).")

    parent = os.path.dirname(project_root)
    monorepo_root = os.path.join(parent, "skwirls-ventures")

    if os.path.exists(monorepo_root) and os.listdir(monorepo_root):
        print(f"NOTE: '{monorepo_root}' already exists; will reuse.")
    else:
        ensure_dir(monorepo_root)

    marketing_dir = ensure_dir(os.path.join(monorepo_root, "marketing-site"))
    member_dir    = ensure_dir(os.path.join(monorepo_root, "member-app"))
    shared_brand  = ensure_dir(os.path.join(monorepo_root, "shared", "brand"))

    # Copy or move the entire project into marketing-site
    target_site = os.path.join(monorepo_root, "marketing-site")
    # If target already has content, copy this project inside (safe); else copy/move into target directly
    if not os.listdir(target_site):
        print(f"{'Moving' if move_flag else 'Copying'} project → {target_site}")
        copy_or_move(project_root, target_site, move=move_flag)
    else:
        nested_target = os.path.join(target_site, os.path.basename(project_root))
        print(f"Target not empty, placing under {nested_target}")
        copy_or_move(project_root, nested_target, move=move_flag)

    # Brand assets → shared/brand
    public_dir = os.path.join(target_site, "public")
    brand_dir  = os.path.join(public_dir, "brand")
    copied = []
    patterns = []
    if os.path.isdir(public_dir):
        patterns += [os.path.join(public_dir, "icon.*"),
                     os.path.join(public_dir, "favicon.*"),
                     os.path.join(public_dir, "apple-touch-icon.*")]
    if os.path.isdir(brand_dir):
        patterns.append(os.path.join(brand_dir, "*"))

    for pat in patterns:
        for path in glob.glob(pat):
            if os.path.isfile(path):
                dest = os.path.join(shared_brand, os.path.basename(path))
                try:
                    shutil.copy2(path, dest)
                    copied.append(os.path.basename(path))
                except Exception:
                    pass

    # Root gitignore
    gitignore = """\
node_modules
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
package-lock.json
.pnp.*
out
.next
dist
*.tsbuildinfo
.env
.env.*
!.env.example
firebase-debug.log
.DS_Store
Thumbs.db
.vscode
.idea
"""
    with open(os.path.join(monorepo_root, ".gitignore"), "w", encoding="utf-8") as f:
        f.write(gitignore)

    # Firebase configs
    firebase_json = {
      "hosting": [
        {
          "target": "marketing",
          "public": "marketing-site/out",
          "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
          "frameworksBackend": {"region": "us-central1"}
        },
        {
          "target": "app",
          "public": "member-app/out",
          "ignore": ["firebase.json", "**/.*", "**/node_modules/**"],
          "frameworksBackend": {"region": "us-central1"}
        }
      ]
    }
    with open(os.path.join(monorepo_root, "firebase.json"), "w", encoding="utf-8") as f:
        json.dump(firebase_json, f, indent=2)

    firebaserc = {
      "projects": {
        "default": "YOUR_DEFAULT_PROJECT_ID",
        "marketing": "YOUR_MARKETING_SITE_PROJECT_ID",
        "app": "YOUR_MEMBER_APP_PROJECT_ID"
      }
    }
    with open(os.path.join(monorepo_root, ".firebaserc"), "w", encoding="utf-8") as f:
        json.dump(firebaserc, f, indent=2)

    readme = f"""\
# Skwirls Ventures — Monorepo (Firebase-ready)

**Structure**
skwirls-ventures/
├─ marketing-site/ # your existing Next.js marketing site (preserved)
├─ member-app/ # future authenticated app (placeholder)
├─ shared/brand/ # shared logos/icons
├─ firebase.json # multi-target hosting
├─ .firebaserc
├─ .gitignore
└─ README.md


## Local dev (marketing site)

cd marketing-site
npm install
npm run dev


## Firebase multi-site

1) Install & login
npm install -g firebase-tools
firebase login


2) Update `.firebaserc` with your project IDs:
- "marketing": your marketing hosting project
- "app": your member app hosting project
- "default": optional default

3) Select project locally
firebase use --add

4) Deploy Marketing (SSR or static)
cd marketing-site
npm run build
firebase deploy --only hosting:marketing

5) Deploy App (when ready)
cd member-app
npm run build
firebase deploy --only hosting:app


## Shared brand assets copied:
{os.linesep.join(['- ' + name for name in copied]) if copied else '- (none detected)'}
"""
    with open(os.path.join(monorepo_root, "README.md"), "w", encoding="utf-8") as f:
        f.write(readme)

    print("\n✅ Done!")
    print(f"Monorepo created at: {monorepo_root}")
    print(f"- Marketing site: {target_site}")
    print(f"- Member app:     {member_dir}")
    print(f"- Shared brand:   {shared_brand}")
    if copied:
        print(f"Copied brand assets: {', '.join(copied)}")
    if not move_flag:
        print("\n(Your original project was COPIED. Re-run with --move if you want it relocated.)")

if __name__ == "__main__":
    main()
