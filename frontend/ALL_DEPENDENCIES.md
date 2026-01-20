# ALL_DEPENDENCIES

This repository's consolidated dependency list (merged from the root `package.json` and `backend/package.json`). Use this file to see exact package names and version ranges used by the project.

Purpose
- Provide a single reference of every dependency & devDependency used in the repo.
- Show commands to install the exact versions locally.

Files added
- `dependencies.json` — machine-readable merged list of dependencies and devDependencies.

How to install exact versions (recommended)
1. Create and commit lockfiles so others can reproduce exact installs:

   - Root app:

     cd /path/to/project/root
     npm install    # generates package-lock.json based on root package.json

   - Backend:

     cd /path/to/project/root/backend
     npm install    # generates backend/package-lock.json

   After these commands, commit `package-lock.json` and `backend/package-lock.json` to the repo. Then others can run `npm ci` to get the exact versions.

2. Install from lockfiles (fast, reproducible):

   - Root:

     npm ci

   - Backend:

     cd backend
     npm ci

Notes & caveats
- If you truly want to avoid running `npm install` at all, the only real way is to include the `node_modules` folders in version control or archive them and extract on the target machine — this is not recommended.
- `dependencies.json` contains version ranges (as taken from package.json). To lock exact versions, generate `package-lock.json` by running `npm install`.
- Some dependencies in root use `"*"` (for example `clsx` and `tailwind-merge`) — those will install the latest versions. To pin them, replace `"*"` with an explicit version in `package.json` before creating a lockfile.

Quick checklist for sharing with others
1. Run `npm install` in both root and `backend` to produce lockfiles.
2. Commit both `package-lock.json` files.
3. Others can then run `npm ci` to install exact versions quickly.

If you'd like, I can also:
- generate the `package-lock.json` files for you by running `npm install` in each folder (I can run those commands here), or
- create a small script `scripts/sync-deps.sh` that runs the install and copies lockfiles into a directory for distribution.
