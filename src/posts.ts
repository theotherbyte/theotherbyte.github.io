import { getCollection } from 'astro:content';

export const siteTitle = 'The Other Byte';
export const siteDescription = 'Writing about Apple, repair, and the technology we use every day.';

const postDateFormatter = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'long',
  timeZone: 'UTC',
});

export function formatPostDate(pubDate: Date) {
  return postDateFormatter.format(pubDate);
}

export async function getPublishedPosts() {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort((first, second) => second.data.pubDate.getTime() - first.data.pubDate.getTime());
}

export function postPath(id: string) {
  return '/posts/' + id + '/';
}
