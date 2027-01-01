// Fails if index.html references an element id that no element declares.
// A typo'd id is silent in the browser - the control just never responds -
// so it is worth catching in CI instead of on someone's phone.
const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8');
const declared = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

const referenced = new Set();
for (const m of html.matchAll(/getElementById\(\s*['"]([^'"]+)['"]/g)) referenced.add(m[1]);
for (const m of html.matchAll(/querySelector\(\s*['"]#([A-Za-z0-9_-]+)['"]/g)) referenced.add(m[1]);

const missing = [...referenced].filter((id) => !declared.has(id)).sort();
if (missing.length) {
  console.error(`index.html references ids that are not declared: ${missing.join(', ')}`);
  process.exit(1);
}
console.log(`Element ids consistent (${declared.size} declared, ${referenced.size} referenced)`);
