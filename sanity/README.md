# Sanity CMS setup

The blog and guides are served from Sanity when a project is configured. Until then, the existing bundled articles remain the fallback.

1. Create a Sanity project and public dataset (or set up dataset read access for the website).
2. Copy `.env.example` to `.env.local` at the site root and set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET`. The website uses Sanity's public Content Lake query API; do not put a write token in a `NEXT_PUBLIC_` variable. The dataset must allow public reads for this integration.
3. Run the editorial Studio separately: `cd sanity && cp ../.env.example .env.local && npm install && npm run dev`. In `sanity/.env.local`, set `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` (the copied file includes both keys). Open the local Studio URL and publish `Article` documents.
4. Deploy the Studio with `npm run deploy` from `sanity/`, or configure the Studio host of your choice. Set the same project ID and dataset in the site hosting environment.

Articles have a `kind` of `blog` or `guide`, a title/slug, SEO description, tag, excerpt, publication date, reading time, author and ordered sections. Each section supports a heading, body paragraphs and an optional bulleted list. Published articles appear in the listing pages, dynamically resolve at their slug, and are included in the sitemap. Sanity responses are cached for 60 seconds; new slugs work without a redeploy. If Sanity is not configured or temporarily unavailable, the site falls back to `lib/articles.ts`.
