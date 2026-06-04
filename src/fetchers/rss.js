import RssParser from 'rss-parser';

const parser = new RssParser({
  timeout: 15000,
  headers: { 'User-Agent': 'Horizon-AI-News-Radar/1.0' },
});

/**
 * Fetch and normalize articles from RSS feeds.
 */
export async function fetchRSS(feeds, maxPerSource = 15) {
  const allArticles = [];

  for (const feed of feeds) {
    try {
      const result = await parser.parseURL(feed.url);
      const items = (result.items || []).slice(0, maxPerSource);

      for (const item of items) {
        allArticles.push({
          title: item.title?.trim() || '(无标题)',
          link: item.link || '',
          source: feed.name,
          category: feed.category || '',
          author: item.creator || item.author || null,
          pubDate: item.pubDate || item.isoDate || null,
          contentSnippet: item.contentSnippet || item.summary || '',
          categories: item.categories || [],
        });
      }

      console.log(`  ✅ ${feed.name}: ${items.length} 篇`);
    } catch (err) {
      console.warn(`  ⚠️ ${feed.name}: ${err.message}`);
    }
  }

  return allArticles;
}
