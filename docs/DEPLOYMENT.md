# Deployment (Vercel)

Status on 30 Nov 2026: **not yet deployed.** The Vercel CLI is not installed and no Vercel or GitHub account is
connected to this machine, so the owner of the account must complete the steps below. The production build has been
verified locally.

## Option A: GitHub + Vercel dashboard (recommended)

1. Create an empty **private** repository on GitHub (e.g. `posh-beauty`).
2. In this folder:
   ```bash
   git checkout master && git merge feature/website-v1   # the site was built on this branch
   git remote add origin https://github.com/<you>/posh-beauty.git
   git push -u origin master
   ```
3. Go to https://vercel.com/new, sign in with GitHub, and import the repository. The framework (Next.js) is detected
   automatically; leave the build settings at their defaults.
4. (Optional now, required once you have a domain) Under **Settings → Environment Variables**, add
   `NEXT_PUBLIC_SITE_URL` = `https://your-domain.co.uk` for **Production**.
5. Click **Deploy**. You get a URL such as `https://posh-beauty.vercel.app`. Every push to `master` redeploys.

## Option B: Vercel CLI

```bash
npm i -g vercel
vercel login          # opens the browser — never paste tokens into chat or code
vercel                # preview deployment
vercel --prod         # production deployment
```

## After deploying: verify

```bash
BASE_URL=https://<your-deployment>.vercel.app npm run test:e2e
```

Also check https://pagespeed.web.dev for real mobile performance, and that `/robots.txt`, `/sitemap.xml` and
`/opengraph-image` load.

## Custom domain

1. Vercel → Project → **Settings → Domains** → add `yourdomain.co.uk` and `www.yourdomain.co.uk`.
2. At your domain registrar, add the records Vercel shows. They are usually:
   - `A` record for `@` → `76.76.21.21`
   - `CNAME` record for `www` → `cname.vercel-dns.com`

   Always use the exact values Vercel displays for your project.

3. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy, so canonical URLs and the sitemap use it.
4. HTTPS certificates are issued automatically once DNS propagates (minutes to 48 hours).

## Costs

| Service                   | Cost                                                                         |
| ------------------------- | ---------------------------------------------------------------------------- |
| Vercel Hobby              | Free, but for **non-commercial** use only under Vercel's terms               |
| Vercel Pro                | ~US$20 / month per member: required for a commercial business site on Vercel |
| Domain (.co.uk / .com)    | ~£5–£15 / year at most registrars                                            |
| Database / other services | None used                                                                    |

A business website counts as commercial use, so plan for Vercel Pro, or use a host with a free commercial tier
(e.g. Netlify or Cloudflare Pages, which also support Next.js). Check current pricing before signing up.
