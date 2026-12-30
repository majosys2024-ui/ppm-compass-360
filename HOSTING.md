# Hosting: move from GitHub Pages to Cloudflare

Why: GitHub Pages is "not intended for or allowed to be used as a free web-hosting service to run your online business" ([GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)). Keeping the code on GitHub is fine; only the hosting moves.

Target: Cloudflare Workers with static files, free plan. Cloudflare recommends this over Cloudflare Pages for new sites. Publishing stays the same: push to `main`.

## What is in the repository

- `wrangler.jsonc`: Cloudflare settings
- `tools/build-site.mjs`: copies the public files to `dist/` and creates redirects. Only files tracked by git are copied. Cloudflare runs it on every push.
- `404.html`: "Page not found" page

The Health Check guides lose `.html` in their addresses (`/guides/milestone-slip`). Old addresses redirect permanently; canonical tags, links and the sitemap are adjusted in `dist/`. Source files keep `.html`.

Local test: `npx wrangler@4 dev`

## Step 1: preview (no effect on the live site)

1. Create a Cloudflare account, with two-factor sign-in.
2. Merge the branch `cloudflare-hosting` into `main` and push.
3. Cloudflare: Workers & Pages > Create > import the repository `ppm-compass-360`.
   - Name: `ppmcompass-website` (must match `wrangler.jsonc`)
   - Production branch: `main`
   - Build command: leave empty
   - Deploy command: `npx wrangler@4 deploy`
4. Check the `workers.dev` address: home page, German pages, demo, a PDF, a Health Check guide, one test form.

## Step 2: move DNS to Cloudflare (site still on GitHub)

The domain stays registered at Porkbun; only the nameservers change.

1. Cloudflare: Onboard a domain > `ppmcompass.com` > Free plan.
2. Compare the records Cloudflare found with this table and with the full list at Porkbun. Set all to "DNS only". **Email stops working if a mail record is missing.**

| Type | Name | Value |
| --- | --- | --- |
| A | @ | 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (four records) |
| CNAME | www | majosys2024-ui.github.io |
| MX | @ | mx.zoho.eu (10), mx2.zoho.eu (20), mx3.zoho.eu (50) |
| TXT | @ | `v=spf1 include:zohomail.eu ~all` |
| TXT | @ | `zoho-verification=zb80547636.zmverify.zoho.eu` |
| TXT | @ | `MS=ms82925156` |
| TXT | zmail._domainkey | `v=DKIM1; k=rsa; p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCswL9yqUnaQA+GlyTdCKvKAmi1Ln6Af1Q9Q3QUMYZEyknU+CeYZoYDp5V33DkpdybkPDoIPKGG662Sw3dgGXr1BmE47g++eiQgkBzHqg8MveWy6KHxXoxvR+VZbpdCVmS53XBYvZmI9g3keeROWPF9jMDG/4RJM+vhPL+TmMGotQIDAQAB` |

   Do not copy the record `*` > `uixie.porkbun.com`. It is Porkbun's parking page.
3. Porkbun: replace the four nameservers with the two that Cloudflare shows. DNSSEC is off (checked 30.12.2026), so nothing to turn off.
4. Wait for "Active" (up to 24 hours). Then send and receive a test email.

Undo: put the Porkbun nameservers back (`curitiba`, `fortaleza`, `maceio`, `salvador` `.ns.porkbun.com`). Keep the Porkbun records until all is done.

## Step 3: switch the website

1. Cloudflare DNS: delete the four A records and the `www` CNAME.
2. Worker > Settings > Domains & Routes > Add > Custom domain: `ppmcompass.com`. The site may be unreachable for a few minutes until the certificate is ready.
3. `www`: add an AAAA record `www` > `100::`, **Proxied**. Then Rules > Redirect Rules > template "Redirect from WWW to root" (301).
4. SSL/TLS > Edge Certificates: turn on "Always Use HTTPS".
5. Check: `https://ppmcompass.com`, `http://`, `www`, a form, a PDF, and a guide with the old `.html` address.

Undo: remove the custom domain and put the A records and the `www` CNAME back.

## Step 4: clean up (after about a week)

1. GitHub: Settings > Pages > turn off. Delete the `CNAME` and `.nojekyll` files.
2. `wrangler.jsonc`: `workers_dev` to `false`.
3. The repository can now be private; GitHub's free plan needed it public only for Pages.
4. Privacy policy: the unpublished draft (branch `legal-pages-draft`, `privacy/website/`) says "hosted on GitHub Pages". Change it to Cloudflare.
5. Google Search Console: submit `project-health-check/sitemap.xml` again.

Limits on the free plan: 20,000 files, 25 MB per file (largest now: 3.8 MB). Keep videos on YouTube. Before ever taking card payments on the site itself, check Cloudflare's terms (section 2.2.1): they restrict card data on free plans.
