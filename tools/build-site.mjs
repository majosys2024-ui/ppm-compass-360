// Copies the public website files into dist/ for Cloudflare.
// Only files tracked by git are copied, so _internal/ can never be published.
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');

// Repository files that are not part of the website.
const skip = [/^\./, /^tools\//, /^CNAME$/, /^README\.md$/, /^HOSTING\.md$/, /^wrangler\.jsonc$/, /^package(-lock)?\.json$/];

const files = execFileSync('git', ['ls-files', '-z'], { cwd: root, encoding: 'utf8' })
  .split('\0')
  .filter((f) => f && !skip.some((r) => r.test(f)));

// Cloudflare serves guide.html at /guide. Point links, canonical tags and the
// sitemap there directly, and redirect the old .html addresses permanently.
const cleanUrls = (text) =>
  text
    .replace(/((?:href|content)="(?:https:\/\/ppmcompass\.com\/|(?![a-z]+:|\/\/))[^"#?]*?)\.html(?=["#?])/g, '$1')
    .replace(/(<loc>https:\/\/ppmcompass\.com\/[^<]*?)\.html(?=<)/g, '$1')
    .replace(/("https:\/\/ppmcompass\.com\/[^"#?]*?)\.html(?=["#?])/g, '$1')
    .replace(/((?:href|content)="(?:[^"#?]*\/)?)index(?=["#?])/g, (_, p) => (p.endsWith('"') ? `${p}./` : p));

rmSync(out, { recursive: true, force: true });
const redirects = [];
for (const f of files) {
  const to = join(out, f);
  mkdirSync(dirname(to), { recursive: true });
  if (/^project-health-check\/.*\.(html|xml)$/.test(f)) writeFileSync(to, cleanUrls(readFileSync(join(root, f), 'utf8')));
  else cpSync(join(root, f), to);
  if (f.endsWith('.html') && !/(^|\/)index\.html$/.test(f) && f !== '404.html') {
    redirects.push(`/${f} /${f.slice(0, -5)} 301`);
  }
}
writeFileSync(join(out, '_redirects'), redirects.join('\n') + '\n');
writeFileSync(
  join(out, '_headers'),
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin

https://:project.:account.workers.dev/*
  X-Robots-Tag: noindex
`,
);
console.log(`dist/: ${files.length} files, ${redirects.length} redirects`);
