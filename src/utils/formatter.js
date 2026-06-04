/**
 * Markdown formatting helpers.
 */

export function dateSlug(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function todayZH() {
  const now = new Date();
  return `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日`;
}

export function truncate(text, maxLen = 200) {
  if (!text) return '';
  return text.length <= maxLen ? text : text.slice(0, maxLen).replace(/\s+\S*$/, '') + '…';
}

export function buildReport({ date, articles, summary, tags }) {
  const lines = [];
  lines.push(`# 🌅 Horizon AI 新闻雷达 — ${todayZH()}`);
  lines.push('');
  lines.push(`> 生成时间：${new Date().toISOString().replace('T', ' ').slice(0, 19)} | 共收录 ${articles.length} 篇文章`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## 🤖 AI 摘要');
  lines.push('');
  lines.push(summary);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## 🏷️ 今日关键词');
  lines.push('');
  tags.forEach(t => { lines.push(`- #${t}`); });
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## 📰 新闻列表');
  lines.push('');

  articles.forEach((a, i) => {
    lines.push(`### ${i + 1}. ${a.title}`);
    lines.push('');
    if (a.aiSummary) {
      lines.push(`> 💡 ${a.aiSummary}`);
      lines.push('');
    }
    lines.push(`- **来源**：${a.source}`);
    if (a.author) lines.push(`- **作者**：${a.author}`);
    if (a.pubDate) lines.push(`- **时间**：${new Date(a.pubDate).toLocaleString('zh-CN')}`);
    lines.push(`- **链接**：[${a.link || '#'}](${a.link})`);
    if (a.categories?.length) lines.push(`- **分类**：${a.categories.join('、')}`);
    lines.push('');
  });

  return lines.join('\n');
}
