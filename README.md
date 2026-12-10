# jobs-portal

The tdc jobs site, **jobs.gettdc.pk**: jobs and internships for students in Pakistan, from the same server and the same student accounts as the tdc app.

Vite + React + React Router (a single-page app), deployed on Vercel.

## Pages

| Path | What |
|---|---|
| `/` | home: search, quick filters, latest jobs |
| `/about` | public guide to browsing, applying, and tracking applications |
| `/jobs` | the list, filters in the URL: `q`, `city`, `kind` (internship / job), `category`, `remote=1`, `paid=1`, `posted` (1 / 7 / 30) |
| `/jobs/:id` | a job; imported jobs: "Apply on company site"; JobPosting data for Google on open tdc jobs |
| `/jobs/:id/apply` | signed in: a tdc resume or a PDF, phone, city, a short note, then "what the company will see", then send |
| `/companies/:slug` | a company's open jobs |
| `/login`, `/forgot-password` | students only (email + password of the app); other accounts: "Please use the partner portal" |
| `/signup` | no web sign-up: "Sign up in the tdc app" (QR code made in the page on a computer; the phone's own store button on a phone) |
| `/applications` | my applications, the same list as the app |

## How it talks to the server

The browser only ever calls this site's own `/api/*`. `middleware.js` (Vercel Routing Middleware) forwards it to the tdc server, adding:

- `x-tdc-jobs-proxy`: **`JOBS_PROXY_SECRET`**, a Vercel environment variable with the same value as on Railway, never in the repo.
- `x-tdc-visitor-ip`: the visitor's address.

It passes on only the `tdc_jobs` cookie. The server sets that cookie (httpOnly, Secure, SameSite=Lax, 30 days), so it belongs to this site's address, and signing in works on iPhone / Safari and on Vercel previews.

`vercel.json` keeps a plain `/api` rewrite as a fallback, plus the single-page-app rewrite to `index.html`. Without the secret, public lists still work but signing in doesn't.

The server routes are `/api/jobs-web/*` (server repo: `routes/jobsWeb.routes.js`). They're behind the `jobsSiteV1` flag, which must be `on`.

## Vercel settings

- Framework: Vite. Build: `npm run build`. Output: `dist`.
- Environment: `JOBS_PROXY_SECRET` (required for signing in). Optional: `JOBS_API_ORIGIN`, to use a different server (e.g. staging).
- Domain: `jobs.gettdc.pk`. The DNS CNAME is added by the owner.
- Upload limit: check that a 10 MB PDF goes through the forwarder. If it doesn't, set `JOBS_WEB_MAX_UPLOAD_MB=4` on the server; the apply page shows whatever limit the server reports.

## Develop

```
npm ci
npm run dev        # http://localhost:5173, /api → JOBS_API_ORIGIN (see .env.example)
npm test           # vitest + Testing Library
npm run build
```

On Windows, run the tests from a path with the drive letter in capitals (`E:\...`, e.g. PowerShell). From a lowercase `e:\...` working directory, Vitest loads itself twice and every file fails with "failed to find the current suite".
