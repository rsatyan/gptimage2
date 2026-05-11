import { readFileSync, statSync } from 'node:fs';

const html = readFileSync('index.html', 'utf8');
const css = readFileSync('src/styles.css', 'utf8');

const required = ['left-sidebar', 'top-header', 'right-panel', 'mission-stack', 'orbital-field', 'dashboard-grid'];
for (const token of required) {
  if (!html.includes(token) && !css.includes(token)) {
    throw new Error(`Missing required UI token: ${token}`);
  }
}

for (const file of ['index.html', 'src/styles.css']) {
  const size = statSync(file).size;
  if (size < 1000) throw new Error(`${file} is unexpectedly small`);
}

console.log('Static planetary dashboard assets validated.');
