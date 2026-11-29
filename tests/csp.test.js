// style-src has no 'unsafe-inline', so style attributes and <style> blocks
// would be ignored in production. Use classes, or set element.style from code.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const PUBLIC = path.resolve(__dirname, '..', 'public');

test('the CSP allows no inline styles and the app writes none', () => {
  assert.match(fs.readFileSync(path.join(PUBLIC, '_headers'), 'utf8'), /style-src 'self';/);
  const files = fs.readdirSync(PUBLIC, { recursive: true }).filter((f) => /\.(html|js)$/.test(f));
  assert.ok(files.length > 10, 'found the pages and scripts');
  for (const file of files) {
    const text = fs.readFileSync(path.join(PUBLIC, file), 'utf8');
    assert.doesNotMatch(text, /<style[\s>]|\sstyle=["'`$]|setAttribute\(\s*['"]style/, `${file}: move inline styles to a stylesheet`);
  }
});
