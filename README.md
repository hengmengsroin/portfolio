# mengsroin.com

Personal portfolio of Mengsroin Heng. Built with TanStack Start, React, and TypeScript, rendered by Cloudflare Workers. The portfolio has no database, analytics scripts, secrets, or signup form.

## Run locally

Use Node 24 (see `.nvmrc`).

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run typecheck
npx wrangler deploy --dry-run
```

Build before running the type check in a fresh checkout so TanStack has generated the route tree. Update page copy and project links in `src/routes/index.tsx`. SEO files in `public/` and the canonical URL in the route assume `https://mengsroin.com`.

## Deploy with Cloudflare Workers Builds

In Cloudflare, create or connect a Worker to this GitHub repository. Preview the refresh branch first if the old site is still serving traffic.

| Setting | Value |
| --- | --- |
| Root directory | Repository root |
| Production branch | `main` after merging this refresh |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Build environment | `NODE_VERSION=24` |
| Worker name | `mensroin-portfolio` |

Once the Worker deployment is healthy, attach `mengsroin.com` as a **Custom Domain** under Settings → Domains & Routes. Verify that the domain is in the intended Cloudflare zone; do not remove an existing live DNS record until the cutover is ready. If deploying to an existing Worker with a different name, make sure the dashboard and `wrangler.jsonc` agree.

See [Cloudflare’s TanStack Start setup guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/). Direct Wrangler deployment is sufficient here; no dependency on Void or additional Cloudflare services is needed.

The homepage and profile metadata use the supplied portrait at `/portrait.webp`. The social preview uses a separate crop in `/portfolio-social.jpg`. Both images are generated from the portrait without EXIF metadata and are served by the Worker.

## Search and social previews

The homepage has ProfilePage and Person structured data. Each project has its own server-rendered URL, title, description, and canonical link. Keep `public/sitemap.xml` and the projects in `src/portfolio.ts` in sync when adding a page.

After deployment, check the public homepage, project pages, `robots.txt`, and sitemap. Submit the sitemap in [Google Search Console](https://support.google.com/webmasters/answer/7451001). If Cloudflare bot protection is enabled, verify that search crawlers are not challenged before relying on the robots.txt rules; see the [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots). Crawl permission and metadata do not guarantee indexing or AI citations.
