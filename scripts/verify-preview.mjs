// Checks the static export the way the showcase does: every local src/href sits under the base path and exists,
// nothing points at localhost or loads from another origin, no file is over 25 MiB.
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const [dir = 'out', base = '/kavela'] = process.argv.slice(2);
const files = [];
(function walk(d) { for (const n of readdirSync(d)) { const p = join(d, n); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(dir);
const problems = [];
for (const f of files) {
  const size = statSync(f).size;
  if (size > 25 * 1024 * 1024) problems.push(`${f}: ${(size / 1048576).toFixed(1)} MiB, over the 25 MiB limit`);
  if (!['.html', '.css', '.js'].includes(extname(f))) continue;
  const text = readFileSync(f, 'utf8');
  if (/https?:\/\/(localhost|127\.0\.0\.1)/.test(text)) problems.push(`${f}: points at localhost`);
  if (extname(f) !== '.html') continue;
  for (const m of text.matchAll(/\s(?:src|href|poster)="([^"]+)"/g)) {
    const ref = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|#|data:)/.test(ref)) continue;
    if (!ref.startsWith('/')) { problems.push(`${f}: relative reference ${ref}`); continue; }
    if (!ref.startsWith(base + '/') && ref !== base) { problems.push(`${f}: ${ref} is outside ${base}`); continue; }
    let local = decodeURIComponent(ref.slice(base.length).split(/[?#]/)[0]);
    if (local.endsWith('/') || local === '') local += 'index.html';
    if (!existsSync(join(dir, local))) problems.push(`${f}: ${ref} does not exist in the export`);
  }
  for (const m of text.matchAll(/<(?:script|img|video|source|iframe)[^>]+src="(https?:\/\/[^"]+)"/g)) problems.push(`${f}: loads ${m[1]} from another origin`);
  for (const m of text.matchAll(/srcset="([^"]+)"/g)) for (const part of m[1].split(',')) {
    const u = part.trim().split(/\s+/)[0];
    if (u && !existsSync(join(dir, decodeURIComponent(u.slice(base.length))))) problems.push(`${f}: srcset ${u} missing`);
  }
}
if (problems.length) { console.error(`verify-preview: ${problems.length} problem(s)`); for (const p of [...new Set(problems)].slice(0, 40)) console.error('  ' + p); process.exit(1); }
console.log(`verify-preview: ${files.length} files under ${base}, all local references resolve`);
