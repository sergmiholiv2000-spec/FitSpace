import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('src');
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(ts|tsx|css)$/.test(full)) files.push(full);
  }
}
walk(root);

const tsExtensions = ['', '.ts', '.tsx', '.css', '/index.ts', '/index.tsx'];
let problems = 0;

for (const file of files) {
  const source = fs.readFileSync(file, 'utf8');
  const pattern = /(?:from\s+|import\s*\(\s*)['"](\.[^'"]+)['"]/g;
  let match;
  while ((match = pattern.exec(source))) {
    const spec = match[1];
    const base = path.resolve(path.dirname(file), spec);
    const found = tsExtensions.some((ext) => fs.existsSync(base + ext));
    if (!found) {
      console.log('MISSING IMPORT', path.relative(root, file), '->', spec);
      problems += 1;
    }
  }
}

// CSS @import sanity
for (const file of files.filter((f) => f.endsWith('.css'))) {
  const source = fs.readFileSync(file, 'utf8');
  const pattern = /@import\s+['"](\.[^'"]+)['"]/g;
  let match;
  while ((match = pattern.exec(source))) {
    const target = path.resolve(path.dirname(file), match[1]);
    if (!fs.existsSync(target)) {
      console.log('MISSING CSS IMPORT', path.relative(root, file), '->', match[1]);
      problems += 1;
    }
  }
}

console.log(`checked ${files.length} files, problems: ${problems}`);
process.exit(problems === 0 ? 0 : 1);
