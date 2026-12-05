# Deployment runbook

From a local repository to a live custom domain. **Every step in sections 1–7 has external effects**
and runs only after the owner approves it.

**Current state (2026-12-02):** steps 1 and 2 are done (D53).
- Repository: https://github.com/userik96/digital-commerce-web (private)
- Vercel project: `digital-commerce-web` (team `iljazkasi-4534`)
- **Preview link:** https://digital-commerce-web-git-preview-iljazkasi-4534.vercel.app (public since 2026-12-05, D54; still `noindex`)
- To update the preview: `git push origin main:preview`.
- Production builds from `main` are skipped by the Ignored Build Step until `INQUIRY_DELIVERY=resend` is set for Production. At that point they build normally.
- Next: steps 3–7.

Order: GitHub → Vercel preview → services (Upstash, Resend) → launch gates → Vercel Pro → domain → indexing.

## 0. Owner inputs needed

| Input | Needed for | Status |
|---|---|---|
| Approval to create a **private** GitHub repo under `userik96` and push | step 1 | pending |
| Approval to create the Vercel project and add the repo to the Vercel GitHub App allowlist | step 2 | pending |
| Verified domain (proposal `digitalcommerce.one` is UNVERIFIED) | steps 4, 6 | pending |
| Inquiry destination mailbox (`INQUIRY_TO`) and sender (`INQUIRY_FROM`) | step 4 | pending |
| Legal entity name and a reviewed privacy notice | launch gate | pending |
| Hero video rights confirmation, and confirmation that the C2PA-tagged logo is the approved mark | launch gate | pending |

## 1. GitHub

```sh
gh repo create userik96/digital-commerce-web --private --source . --remote origin
git push -u origin main
```
- Protect `main` (pull request required, the `ci` check must pass).
- `.github/workflows/ci.yml` runs on the first push. Check that it is green before connecting Vercel.

## 2. Vercel project (Hobby is fine for previews)

1. In GitHub → Settings → Applications → **Vercel** → *Repository access*, add `digital-commerce-web`. The app has restricted access, so the import cannot see the repo otherwise.
2. In Vercel → Add New → Project, import the repo. Framework: Next.js. Node.js: 24.x. Keep the default build command.
3. Set the **Preview** environment variables (below), then deploy and open the preview URL.

### Environment variables

| Key | Preview | Production | Notes |
|---|---|---|---|
| `SITE_URL` | *(empty)* | `https://<verified-domain>` | Empty means every page is `noindex`, with no canonical or OG URLs. Set only once the domain resolves to this project. |
| `PREVIEW_MODE` | `true` | *(empty)* | Shows `/styleguide` and the preview label. |
| `INQUIRY_DELIVERY` | `mock` or `resend` | `resend` | **A production build fails** unless this is `resend` (release guard, `next.config.ts`). |
| `INQUIRY_FROM` | — | `Digital Commerce <inquiries@<verified-domain>>` | The sender domain must be verified in Resend. |
| `INQUIRY_TO` | — | confirmed mailbox | Fixed server-side; never taken from the form. |
| `DELIVERY_API_KEY` | — | Resend API key (sending-only scope) | Mark it **Sensitive** in Vercel. |
| `RATE_LIMIT_STORE_URL` / `RATE_LIMIT_STORE_TOKEN` | recommended | **required** | Upstash Redis REST URL and token. Without them every serverless instance keeps its own memory, so limits and idempotency are not shared. |
| `RATE_LIMIT_SALT` | any random string | a long random string | `openssl rand -hex 32`. Changing it resets all rate-limit windows. |

Never put real values in `.env.example`. Locally, use `.env.local`, which is git-ignored.

## 3. Upstash Redis (rate limit + idempotency store)

The free tier is enough. Create a Redis database in the region closest to the Vercel functions (default `iad1`, or `fra1` if you pin the functions to Frankfurt in project settings). Copy the **REST** URL and token into the two variables above. Optionally, use the Vercel Marketplace Upstash integration, which injects the variables itself. In that case, map its names to ours or rename them.

## 4. Resend (inquiry email)

1. Create an account and add the sending domain. Add the SPF, DKIM (and optional DMARC) DNS records it lists at the domain's DNS host, and wait for "Verified".
2. Create an API key with **sending access only** and put it in `DELIVERY_API_KEY`.
3. On a preview with `INQUIRY_DELIVERY=resend`, submit one real test inquiry and confirm:
   - it arrives at `INQUIRY_TO` (plain text, single-line subject, reply-to = the visitor);
   - submitting again with the same key creates no second email (idempotency);
   - with a wrong key the form shows the "could not send" state and keeps the values (503).
   This closes **QA T10**.

## 5. Launch gates (all required before the custom domain)

- [ ] QA T10 done (step 4).
- [ ] QA T16: test the preview URL in current Chrome, Edge, Firefox and Safari, plus a real iPhone (Safari) and a real Android phone (Chrome). Record the results in `docs/qa-report.md`.
- [ ] QA T11 remainder: a screen-reader pass (NVDA + Firefox, VoiceOver + Safari) and 400 % zoom on Home, one solution page and Contact.
- [ ] Owner business review of all copy (`docs/content-verification.md`: no UNVERIFIED item may render).
- [ ] Privacy notice reviewed and the legal entity added. Then remove the `noindex` from `/privacy` and the draft label.
- [ ] Video and logo rights confirmed (`docs/asset-register.md`).
- [ ] `npm run verify` and CI green on the commit being promoted.

## 6. Vercel Pro and the custom domain

1. **Upgrade the Vercel team to Pro before attaching the domain.** Hobby is for non-commercial use, and this is a company website.
2. In Project → Settings → Domains, add the apex and `www`, and choose one as primary (the other redirects). Set the DNS records Vercel shows: an A record or the Vercel nameservers for the apex, and a CNAME for `www`. TLS is issued automatically.
3. Set the Production `SITE_URL` to the primary origin and redeploy. Check:
   - `curl -sI https://<domain>/` shows the security headers, and the page source has `<meta name="robots" content="index, follow">` (not `noindex`);
   - `/robots.txt` allows crawling and `/sitemap.xml` lists absolute URLs;
   - the page source contains a canonical link and the Organization JSON-LD.
   This closes **QA T13 / T17**.
4. Submit the sitemap in Google Search Console and Bing Webmaster Tools (verify via a DNS TXT record).

## 7. Security hardening at go-live

- **HSTS:** add `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` to `securityHeaders` in `next.config.ts` only after HTTPS works on every subdomain. Submit to hstspreload.org only when you are sure; it is hard to undo.
- **CSP:** it ships as `Content-Security-Policy-Report-Only` (D44). To enforce it:
  1. watch the browser console on the preview for violations (there are none at handover);
  2. switch to nonces with a `proxy.ts` that sets `script-src 'self' 'nonce-…' 'strict-dynamic'`. This makes pages dynamic, so measure performance before and after;
  3. or keep `'unsafe-inline'` and rename the header to `Content-Security-Policy`. That is weaker, but still blocks third-party origins.
- Enable Vercel **Deployment Protection** for previews if they must not be public.
- Optionally, add a Vercel WAF rate-limit rule on `POST /api/inquiries` as a second line of defence.

## 8. Releasing and rolling back

- **Release:** merge a pull request into `main`. Vercel builds it, and if the build passes the production alias moves to it. Every pull request gets a preview URL first.
- **Roll back:** Vercel → Deployments → choose the last good production deployment → **Instant Rollback** (or `vercel rollback <url>`). It takes seconds, with no rebuild. Hero media folders are versioned, so old deployments still find their own frames.
- **Rehearse it once** before announcing the site: promote a harmless change, roll back, and confirm the site and the form still work. This closes the rest of **QA T17**.
- **Hot-fix:** branch from `main`, fix, open a pull request, merge.

## 9. After launch

- Watch Vercel → Logs for `POST /api/inquiries` 5xx responses in the first week.
- Watch Speed Insights or Web Vitals (a first-party option needs no cookie banner). Adding any analytics requires updating `/cookies` and the privacy notice first.
- Move the working copy out of OneDrive (architecture §5, F10).
