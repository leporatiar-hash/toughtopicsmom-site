# Moving kimberlykingauthor.com (Wix) → toughtopicsmom.com

Prepared 2026-12-02 for the switch on 2026-12-03 at 2pm.

## Already done (branch `wix-migration`)

- **Blog migrated.** All 17 Wix posts now live at `/blog/<same-slug>`. Text,
  headings, links, and images are copied into the repo, so nothing depends on
  Wix once the plan is cancelled. Source: `src/data/blog-posts.ts`, images in
  `public/images/blog/`.
- **Redirects.** `redirects.mjs` maps all 60 old URLs (from Wix's sitemap)
  to their closest new page, each in a single 308 hop. They fire only for
  requests on the old hostname, so the main site is unaffected.
- **SEO basics.** `/sitemap.xml`, `/robots.txt`, canonical tags now use
  `https://www.toughtopicsmom.com` (the bare domain 308s to www).
- **Checker.** `node scripts/check-wix-redirects.mjs` tests every old URL.
  Run locally before deploy, it passed 120/120 (60 paths × www + bare).

### Redirect map (review with Mom)

| Old (kimberlykingauthor.com) | New |
|---|---|
| `/` and anything unlisted | `/` |
| `/post/<slug>` (17 posts) | `/blog/<slug>` |
| `/blog`, `/blog/categories/*`, `/blog/hashtags/*` | `/blog` |
| `/about-the-author`, `/media` | `/about` |
| `/shop`, `/product-page/*`, `/sexual-abuse-prevention-books-for-kids`, `/childrens-book-coping-with-divorce`, `/webinar-registration` | `/books` |
| `/best-books-for-kids` ("Resources") | `/blog/top-10-best-sexual-abuse-prevention-books-for-kids` |
| `/schools`, `/camps`, `/service-page/school-camp-trainings`, `/event-details/*` | `/speaking` |
| `/booking`, `/service-page/*` (consults) | `/contact` |
| `/parents`, `/challenges`, `/pricing-plans/*`, `/paywall` | `/online-classes` |
| `/contact` | `/contact` |

## Before 2pm: Mom, about 10 minutes

1. **Re-verify the old site in Search Console with DNS.** If the old property
   was verified through Wix (a meta tag or the Wix integration), that
   verification breaks once the site moves, and Change of Address needs it.
   In Search Console, add a **Domain** property for `kimberlykingauthor.com`.
   Google gives you a TXT record; add it in Wix → Domains → Manage DNS
   Records → TXT. Click Verify. (This TXT record stays put during the move.)
2. **Make sure toughtopicsmom.com is verified** in the same Google account
   (a Domain property is best).
3. **Take a screenshot of the DNS records page in Wix**, so we have a record of
   the MX and TXT records that must not change.
4. *(Optional)* Search Console → old property → Performance → Pages, sorted by
   clicks. Screenshot the top 10 so we can double-check the redirect map.

## At 2pm

### 1. Deploy (Alex)
- Merge `wix-migration` → `main`, then run `vercel --prod` from the repo.
  (This project deploys from the CLI. It isn't connected to GitHub, so
  pushing alone doesn't deploy.) Confirm
  `https://www.toughtopicsmom.com/blog` and `/sitemap.xml` load.

### 2. Vercel domains (Alex: `vercel login` first, or use the dashboard)
- Project → Settings → Domains → add `kimberlykingauthor.com` and
  `www.kimberlykingauthor.com`.
- Connect both to **Production** as normal domains. Do **not** use
  "Redirect to another domain" (that would skip the per-page map).
- Copy the exact DNS values Vercel shows (an A record IP for `@`, a CNAME
  for `www`). Use Vercel's values, not ones from memory, because they can be
  project-specific.

**Done 2026-12-03.** Both domains are attached to `toughtopicsmom-site`. Vercel's
values for this project:

| Type | Host | Value |
|---|---|---|
| A | `@` | `216.198.79.1` |
| A | `@` | `64.29.17.1` |
| CNAME | `www` | `a50efdd09b1f9055.vercel-dns-017.com` |

Wix values being replaced: A `@` → `185.230.63.186`, `185.230.63.107`,
`185.230.63.171`; CNAME `www` → `cdn3.wixdns.net`. When checked, the
domain had no MX or TXT records.

### 3. Wix DNS (Mom)
- Wix → Domains → kimberlykingauthor.com → Manage DNS Records.
- **A record (@)**: change to Vercel's IP. Delete any *other* A records on `@`.
- **CNAME (www)**: change to Vercel's value.
- **Do not touch MX or TXT** (email + verification).
- If Wix won't let you edit them, first disconnect the domain from the Wix
  site (Domains → ⋯ → Assign to a different site / Disconnect), then edit.
  Keep the domain registration active.

### 4. Wait for green checks
- Vercel's Domains page goes green and issues SSL, usually within minutes but
  sometimes up to an hour or so. `dig +short kimberlykingauthor.com` should
  show Vercel's IP.

### 5. Test (Alex)
```sh
node scripts/check-wix-redirects.mjs        # expects "All redirects OK"
curl -sI https://kimberlykingauthor.com/post/teach-your-kids-about-consent
```
Spot-check a couple of redirected blog posts in a browser.

### 6. Search Console (Mom)
- Old property → Settings → **Change of Address** → toughtopicsmom.com.
- New property → Sitemaps → submit `https://www.toughtopicsmom.com/sitemap.xml`.
- New property → URL Inspection → request indexing for `/blog`.

## Afterwards
- Cancel the Wix **site plan** only after step 5 passes. **Keep the domain
  registration** and these redirects permanently (at least one year).
- Check Search Console weekly for a month: Pages → "Not found (404)" on
  the new property; Change of Address status on the old one.
- If anything breaks, switching the Wix A/CNAME records back restores the old
  site, as long as the Wix plan is still active.
