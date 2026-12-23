import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { cases } from './tests/cases.js';

const shot = (name, size) => `shots/${name}-${size}.png`;

const rows = cases.map(({ name }) =>
  `| ${name} | ![${name}, desktop](${shot(name, 'desktop')}) ` +
  `| ![${name}, phone](${shot(name, 'phone')}) |`);

writeFileSync('pr.md', [
  'Every coupon case, on desktop and phone.', '',
  '| Case | Desktop | Phone |', '|---|---|---|', ...rows,
].join('\n'));

const files = cases.flatMap(({ name }) =>
  ['desktop', 'phone'].flatMap((s) => ['--attach', shot(name, s)]));

execFileSync('gh', ['pr', 'create', '--title', process.argv[2] ?? 'Coupon box',
  '--body-file', 'pr.md', ...files], { stdio: 'inherit' });
