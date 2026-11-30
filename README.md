# The Other Byte

An Astro blog about Apple, repair, and everyday technology, hosted at [theotherbyte.github.io](https://theotherbyte.github.io).

## Local development

Use Node.js 24. Run `npm install` and `npm run dev`. Run `npm run build` for a production build or `npm run preview` to preview it.

## Write a post

Copy `src/content/posts/example.md`, name the copy for its URL slug, and update its frontmatter. Remove `draft: true` when the post is ready. Published posts appear on the homepage and in `/rss.xml`.

## Deploy

Push this source to `theotherbyte/theotherbyte.github.io` on `main`. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. The deploy workflow runs on pushes to `main` and can also be started from the Actions tab.
