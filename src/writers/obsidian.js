import fs from 'fs/promises';
import path from 'path';
import { dateSlug } from '../utils/formatter.js';

/**
 * Write the markdown report to the Obsidian vault.
 */
export async function writeToObsidian(markdown, vaultPath, date = new Date()) {
  const slug = dateSlug(date);
  const filename = `Horizon-新闻雷达-${slug}.md`;
  const filePath = path.join(vaultPath, filename);

  await fs.mkdir(vaultPath, { recursive: true });
  await fs.writeFile(filePath, markdown, 'utf-8');

  console.log(`\n📄 报告已写入 → ${filePath}`);
  return filePath;
}
