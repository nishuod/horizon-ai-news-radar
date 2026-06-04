import { truncate } from '../utils/formatter.js';

const DEEPSEEK_API = 'https://api.deepseek.com/v1/chat/completions';

/**
 * Call DeepSeek API to summarize a batch of news articles.
 */
export async function summarizeWithDeepSeek(articles, apiKey, model = 'deepseek-chat') {
  if (!apiKey || apiKey === 'sk-your-key-here') {
    throw new Error('请先在 .env 文件中设置 DEEPSEEK_API_KEY');
  }

  const articleTexts = articles.map((a, i) =>
    `[${i + 1}] ${a.title}\n   来源：${a.source} | 链接：${a.link}\n   摘要：${truncate(a.contentSnippet, 300)}`
  );

  const prompt = `你是一个专业的科技新闻编辑。下面是一批今天采集的科技新闻，请完成以下任务：

1. 用 2-3 段中文撰写一个总览摘要，概括今日最重要的趋势和动向。
2. 为每篇新闻写一句 30 字以内的中文要点（标注编号）。
3. 提取 5-8 个今日关键词，中英文皆可。

新闻列表：
${articleTexts.join('\n\n')}

请按以下 JSON 格式回复（只返回 JSON，不要其他文字）：
{
  "overview": "总览摘要...",
  "highlights": [{"id": 1, "summary": "要点..."}, ...],
  "tags": ["关键词1", "关键词2", ...]
}`;

  const response = await fetch(DEEPSEEK_API, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: '你是专业的科技新闻编辑，回复简洁准确。' },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 4096,
    }),
  });

  if (!response.ok) {
    const err = await response.text();
    throw new Error(`DeepSeek API 错误 (${response.status}): ${err}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content || '';

  // Parse JSON from response (handle possible markdown wrapping)
  const jsonMatch = content.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('DeepSeek 返回格式异常');
  }

  const parsed = JSON.parse(jsonMatch[0]);

  // Map highlights back to articles
  for (const h of parsed.highlights || []) {
    const idx = h.id - 1;
    if (articles[idx]) {
      articles[idx].aiSummary = h.summary;
    }
  }

  return {
    summary: parsed.overview || '（摘要生成失败）',
    tags: parsed.tags || [],
  };
}
