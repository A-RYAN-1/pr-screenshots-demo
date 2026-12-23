import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { cases } from './tests/cases.js';

const attach = [];
const picture = (name, size) => {
  const file = `shots/${name}-${size}.png`;
  attach.push('--attach', file);
  return `![${name}, ${size}](${file})`;
};

const rows = cases.map(({ name }) => `| ${name} ` +
  `| ${picture(name, 'desktop')} | ${picture(name, 'phone')} |`);

writeFileSync('pr.md', ['| Case | Desktop | Phone |',
  '|---|---|---|', ...rows].join('\n'));

execFileSync('gh', ['pr', 'create', '--title', process.argv[2],
  '--body-file', 'pr.md', ...attach], { stdio: 'inherit' });
