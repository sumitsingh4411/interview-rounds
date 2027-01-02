/**
 * Rewrites only the Practice cell of every question row in content/interviews/*.md from practiceLinks(), so the
 * markdown people read on GitHub links the same places as the site (UIRound, LeetCode, GeeksforGeeks). Everything
 * else in the files is left as it is. Run it after changing src/lib/uiround-questions.ts or src/lib/leetcode.ts:
 * `npx tsx scripts/refresh-practice-links.ts`. UIRound links are tagged utm_medium=github, so its analytics can tell
 * visits from the markdown apart from visits from the site.
 */
import fs from 'node:fs';
import path from 'node:path';
import type { Round } from '../src/lib/constants';
import { practiceLinks } from '../src/lib/practice';

const dir = path.join(process.cwd(), 'content/interviews');
let files = 0;
let rows = 0;
for (const name of fs.readdirSync(dir).filter((f) => f.endsWith('.md'))) {
  const file = path.join(dir, name);
  const before = fs.readFileSync(file, 'utf8');
  let round = '' as Round;
  const after = before
    .split('\n')
    .map((line) => {
      const marker = line.match(/<!-- round: (\w+) -->/);
      if (marker) round = marker[1] as Round;
      // Question rows of a four-column table: | title | difficulty | tags | practice |
      if (!line.startsWith('| ') || line.startsWith('| Question') || line.startsWith('| ---')) return line;
      const cells = line.slice(2, -2).split(' | ');
      if (cells.length !== 4) return line;
      const practice = practiceLinks(cells[0], round)
        .map((l) => `[${l.short}](${l.platform === 'uiround' ? l.href.replace('utm_medium=site', 'utm_medium=github') : l.href})`)
        .join(' · ');
      const next = `| ${cells[0]} | ${cells[1]} | ${cells[2]} | ${practice} |`;
      if (next !== line) rows++;
      return next;
    })
    .join('\n');
  if (after !== before) {
    fs.writeFileSync(file, after);
    files++;
  }
}
console.log(`practice links refreshed: ${rows} rows in ${files} files`);
