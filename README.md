# Aryan Sharma Portfolio (Next.js + Tailwind)

Modern portfolio for a software / AI–ML engineer. Content is driven by `src/data/portfolio.json`.

## Features

- Editable JSON for profile, links, about, skills, projects, experience, contact
- Sticky nav, project search/filters, skill categories, experience accordion, copy-email

## Edit content

Open **`src/data/portfolio.json`** (valid JSON: double quotes, no trailing commas).

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required for the default site.

### Windows: `EPERM` on `.next/trace`

If you see `EPERM: operation not permitted, open '.next\trace'`:

1. Stop every `npm run dev` and other Node processes using this folder.
2. Run **`npm run clean`** (deletes the `.next` folder), then **`npm run dev`** again.

Each `npm run dev` also runs a small pre-step that tries to remove a stale `trace` file before Next starts.

If the error continues, add the project folder to **Windows Security → Virus & threat protection → Exclusions** (or move the repo out of OneDrive/Desktop sync folders).

### Scripts

| Command        | Purpose                          |
| -------------- | -------------------------------- |
| `npm run dev`  | Development server               |
| `npm run build`| Production build                 |
| `npm run start`| Serve production build locally   |
| `npm run lint` | ESLint                           |
| `npm run clean`| Remove `.next` (fresh dev/build) |

## Deploy on Vercel

1. **Push to GitHub**  
   Create a repository and push this project (without `node_modules` or `.next`; `.gitignore` already excludes them).

2. **Sign in to Vercel**  
   Go to [https://vercel.com](https://vercel.com) and sign in with GitHub.

3. **Import the project**  
   **Add New… → Project** → select your GitHub repo → **Import**.

4. **Framework**  
   Vercel should detect **Next.js**. Defaults are fine:
   - **Root Directory:** repo root ( `./` ) only if `package.json` is at the root. If the app lives in a subfolder (e.g. `portfolio_updated/`), set Root Directory to that folder.
   - **Build Command:** use **`npm run build`** or **`next build`** — one command only, not a combined hint string.
   - **Output Directory:** leave the default (**Next.js default**); do not set a custom `out` path unless you know you need it.
   - **Install Command:** leave default (**npm install** unless you use pnpm/yarn).

5. **Security (Vercel blocks old Next.js)**  
   Vercel rejects builds affected by [CVE-2025-66478](https://nextjs.org/blog/security-update-2025-12-11). This project uses a **patched** Next.js 15.3.x (**≥ 15.3.6**; current lockfile target is **15.3.9**). After upgrading, commit `package.json` and `package-lock.json` and redeploy.

6. **Environment variables**  
   You can leave this empty for the JSON-only portfolio. Add keys here only if you later use `.env` in code.

7. **Deploy**  
   Click **Deploy**. After the first deploy, every push to your main branch triggers a new deployment.

8. **Custom domain (optional)**  
   In the project on Vercel: **Settings → Domains** → add your domain and follow the DNS instructions.

Your live URL will look like `https://<project-name>.vercel.app`.
