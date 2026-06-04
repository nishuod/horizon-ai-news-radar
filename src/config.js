import 'dotenv/config';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default {
  // DeepSeek
  deepseekApiKey: process.env.DEEPSEEK_API_KEY,
  deepseekModel: process.env.DEEPSEEK_MODEL || 'deepseek-chat',
  deepseekEndpoint: 'https://api.deepseek.com/v1/chat/completions',

  // Obsidian output
  obsidianVaultPath: process.env.OBSIDIAN_VAULT_PATH || path.join(__dirname, '..', 'output'),

  // Limits
  maxArticles: parseInt(process.env.MAX_ARTICLES || '50', 10),
  maxPerSource: parseInt(process.env.MAX_PER_SOURCE || '15', 10),

  // Optional: NewsAPI
  newsapiKey: process.env.NEWSAPI_KEY || null,

  // RSS feeds (free, no API key needed)
  rssFeeds: [
    { name: 'Hacker News', url: 'https://hnrss.org/frontpage', category: 'tech' },
    { name: '36氪', url: 'https://36kr.com/feed', category: 'tech-cn' },
    { name: '少数派', url: 'https://sspai.com/feed', category: 'tech-cn' },
    { name: 'InfoQ 中文', url: 'https://www.infoq.cn/feed', category: 'dev' },
    { name: '机器之心', url: 'https://www.jiqizhixin.com/rss', category: 'ai' },
    { name: '开源中国', url: 'https://www.oschina.net/blog/rss', category: 'dev-cn' },
  ],
};
