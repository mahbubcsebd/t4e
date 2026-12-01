# think4ever.com: analytics and search ranking handover (1 December 2026)

Send each message below to the named team.

## 1. Server team

> Subject: think4ever.com upload and redirect fixes
>
> 1. Upload the new `out/` build to the website root, including the hidden `.htaccess` file. Do not delete or overwrite the `/docs/` folder: it is a separate app and is not part of `out/`.
> 2. Clear the cache: Sucuri dashboard > Firewall > Clear cache.
> 3. In Sucuri, force HTTPS and redirect www to non-www with a 301. These three addresses currently return 200: `http://think4ever.com/`, `http://www.think4ever.com/`, `https://www.think4ever.com/`.
> 4. Check each address below. All must return 301:
>    - the three addresses above
>    - `https://think4ever.com/index.html`
>    - `https://think4ever.com/en/` and `/en/price/`
>    - `https://think4ever.com/docs/onboarding.html` and `/docs/production_hardening.html`
>
>    Command: `curl -sI <address>`
> 5. If the two `/docs/*.html` addresses still return 200, the docs folder has its own rewrite rules. Please add the same two redirects there.
> 6. `https://think4ever.com/marketplace/` serves a page that is not part of the website build, with its own canonical, alongside `/marketplaces/`. Please tell us where it comes from. If it is a leftover, redirect it (and `/es/marketplace/`) to `/marketplaces/` with a 301.

## 2. PostHog admin (project 347860, US Cloud)

> Subject: PostHog access for think4ever.com page statistics
>
> 1. Please invite the people who need to see site statistics (Settings > Members).
> 2. Optional, only for the command line report: whoever runs it creates their own personal API key (account settings > Personal API keys), limited to project 347860 with only "Query: Read". Do not send keys by email or chat.
> 3. Create a dashboard named "Website traffic" with: views by section, top pages, traffic sources, countries, and pages viewed per signed-up person. Filter every tile to host `think4ever.com` or `www.think4ever.com`, because the preview site and the portal send events to the same project.
> 4. Add a weekly email subscription for that dashboard.
> 5. Check that internal and test users are filtered out. Team members can exclude their own browser by opening `https://think4ever.com/?t4e_qa=1` once.
> 6. After the website upload, open `https://think4ever.com/?utm_source=qa&utm_medium=test` and confirm `marketing_page_viewed` appears under Activity.

## 3. Docs team (the app served at /docs/)

> Subject: think4ever.com/docs analytics and search fixes
>
> Audit of 1 December 2026, 81 pages:
>
> 1. No analytics script was found, so docs page views are not being counted. In the root layout add:
>    `<Script src="/t4e-analytics.js?v=2" strategy="lazyOnload" />` (import `Script` from `next/script`). Please deploy this after the main website upload.
> 2. The 81 pages share only 4 titles. Give each page its own title, for example "Gap Analysis | Think4Ever Docs".
> 3. The pages share only 2 meta descriptions. Write one per page (about 150 characters).
> 4. No page has a canonical tag. Add one pointing to the trailing-slash address, for example `https://think4ever.com/docs/gap_analysis/`.
> 5. Remove the old `.html` copies (`onboarding.html`, `production_hardening.html`).
> 6. Tell the website team when pages are added or removed, so the sitemap stays complete.

## 4. Client or owner (decisions)

> Subject: Website analytics and search: decisions needed
>
> 1. Analytics records which pages a signed-up person viewed, linked to their email address, including pages viewed in the same browser before sign-up. Please confirm the privacy policy says this, names PostHog as the provider and mentions cookies, and decide whether a cookie consent banner is needed for EU visitors.
> 2. Visitors who never sign up cannot be identified by name. We see their country, city, traffic source and pages only.
> 3. Please give us access to Google Search Console (or send its exports monthly), and set up Bing Webmaster Tools.
> 4. Please tell us who administers PostHog project 347860, and who should have access to the statistics.

## Search ranking plan

Done in the website code, live after upload:

- Docs pages added to the sitemap (76 to 157 addresses).
- Broken documentation links fixed; menu links now go straight to the final address.
- Redirect rules for duplicate addresses.
- Weekly automatic site check (starts once merged into `main`).

Next, in order of expected effect (a judgement, not measured):

1. Upload the build and fix the redirects (server team).
2. Unique titles, descriptions and canonicals on the docs (docs team).
3. In Search Console, resubmit `sitemap.xml` and request indexing for the main pages.
4. Publish two articles a month on topics the product already covers: spec-driven development, turning existing code into diagrams, MCP setup for Claude Code, Cursor and Codex, and hardening AI-generated apps. Check search demand in Search Console before choosing titles.
5. Get links from elsewhere: Product Hunt, G2, Capterra, MCP server directories, a public GitHub page, and customers named in the case studies.
6. Have a native speaker review the Spanish pages.

Rankings depend on search engines and competitors, so no position can be promised. Review Search Console clicks and impressions monthly.

## Routine

| When | What |
|---|---|
| Weekly | GitHub "Site health" run; a failed run lists what broke |
| Monthly | `npm run stats`, review Search Console, pick the next articles |
| After each upload | `npm run seo:check` |
