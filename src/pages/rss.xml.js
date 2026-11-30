import rss from '@astrojs/rss';
import { getPublishedPosts, postPath, siteDescription, siteTitle } from '../posts';

export async function GET({ site }) {
  const posts = await getPublishedPosts();
  return rss({
    title: siteTitle,
    description: siteDescription,
    site,
    items: posts.map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.pubDate,
      link: postPath(id),
    })),
  });
}
