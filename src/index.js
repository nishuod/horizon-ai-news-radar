import config from './config.js';
import { fetchRSS } from './fetchers/rss.js';
import { summarizeWithDeepSeek } from './ai/deepseek.js';
import { writeToObsidian } from './writers/obsidian.js';
import { buildReport } from './utils/formatter.js';

async function main() {
  console.log('🌅 Horizon AI 新闻雷达 启动');
  console.log('═'.repeat(50));

  // 1. Fetch news from RSS feeds
  console.log('\n📡 正在抓取新闻源...');
  const articles = await fetchRSS(config.rssFeeds, config.maxPerSource);

  if (articles.length === 0) {
    console.error('❌ 没有获取到任何文章，请检查网络或 RSS 源。');
    process.exit(1);
  }

  console.log(`\n📥 共获取 ${articles.length} 篇文章`);

  // 2. Sort by date, limit
  articles.sort((a, b) => (b.pubDate || 0) > (a.pubDate || 0) ? 1 : -1);
  const selected = articles.slice(0, config.maxArticles);
  console.log(`📋 选取最新 ${selected.length} 篇送入 AI 分析`);

  // 3. AI summarization via DeepSeek
  console.log('\n🤖 正在调用 DeepSeek 生成摘要...');
  const { summary, tags } = await summarizeWithDeepSeek(
    selected,
    config.deepseekApiKey,
    config.deepseekModel,
  );

  console.log(`\n🏷️  关键词：${tags.join('、')}`);

  // 4. Build & write report
  const markdown = buildReport({ articles: selected, summary, tags });
  const outputPath = await writeToObsidian(markdown, config.obsidianVaultPath);

  console.log('\n═'.repeat(50));
  console.log('✅ 完成！');
  console.log(`📂 输出文件：${outputPath}`);
}

main().catch(err => {
  console.error('\n💥 运行失败：', err.message);
  process.exit(1);
});
