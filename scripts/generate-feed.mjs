#!/usr/bin/env node
// RSS 2.0 feed from content/blog/**/*.md, with the full post HTML in
// content:encoded. Runs in prebuild. Skips template.md and AGENTS.md.

import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const BLOG_DIR = join(ROOT, 'content/blog');
const OUT = join(ROOT, 'public/feed.xml');
const SITE = 'https://williamspurlock.com';

function isSkippedContentFile(name) {
  const base = String(name || '').toLowerCase();
  if (base.startsWith('_')) return true;
  return ['template.md', 'agents.md', 'readme.md', 'contributing.md', 'claude.md', 'license.md'].includes(base);
}

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    const s = statSync(full);
    if (s.isDirectory()) out.push(...walk(full));
    else if (name.endsWith('.md') && !isSkippedContentFile(name)) out.push(full);
  }
  return out;
}

function pickLine(text, ...keys) {
  for (const k of keys) {
    const re = new RegExp(`^${k}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm');
    const m = text.match(re);
    if (m) return m[1].trim();
  }
  return null;
}

function xmlSafeText(s) {
  // XML 1.0 forbids C0 controls other than tab, LF, and CR. Leave emoji alone:
  // those are surrogate pairs that encode to legal characters in the UTF-8 file.
  return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, '');
}

function xmlEscape(s) {
  return xmlSafeText(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function contentEncoded(html) {
  const safe = xmlSafeText(html).replace(/]]>/g, ']]]]><![CDATA[>');
  return `      <content:encoded><![CDATA[${safe}]]></content:encoded>`;
}

function toContentHtml(markdown) {
  const html = marked.parse(markdown || '', { async: false, gfm: true });
  if (typeof html !== 'string') {
    throw new Error('[feed] marked.parse did not return a string');
  }
  return html;
}

function parsePost(file) {
  const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const fmMatch = raw.match(/^---\s*\n([\s\S]*?)\n---/);
  const fm = fmMatch ? fmMatch[1] : raw.slice(0, 4000);
  const body = fmMatch ? raw.slice(fmMatch[0].length).trim() : raw.trim();
  const slug =
    pickLine(fm, 'slug') ||
    file.split(/[/\\]/).pop().replace(/\.md$/, '');
  const title = pickLine(fm, 'title') || slug;
  const date = pickLine(fm, 'date');
  const lastModified = pickLine(fm, 'lastModified', 'last_updated') || date;
  const excerpt = pickLine(fm, 'excerpt', 'seoDescription') || '';
  const draft = /^draft:\s*true\s*$/m.test(fm);
  const published = /^published:\s*false\s*$/m.test(fm);
  return { slug, title, date, lastModified, excerpt, body, draft: draft || published };
}

function rfc822(d) {
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return null;
  return dt.toUTCString();
}

function build() {
  for (const name of ['template.md', 'AGENTS.md']) {
    if (!isSkippedContentFile(name)) {
      throw new Error(`[feed] isSkippedContentFile must skip ${name}`);
    }
  }

  const posts = walk(BLOG_DIR)
    .map(parsePost)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  const items = posts.map((p) => {
    const loc = `${SITE}/blog/${p.slug}/`;
    const pub = rfc822(p.date) || rfc822(p.lastModified) || new Date().toUTCString();
    const htmlBody = toContentHtml(p.body);
    return [
      '    <item>',
      `      <title>${xmlEscape(p.title)}</title>`,
      `      <link>${loc}</link>`,
      `      <guid isPermaLink="true">${loc}</guid>`,
      `      <pubDate>${pub}</pubDate>`,
      p.excerpt ? `      <description>${xmlEscape(p.excerpt)}</description>` : '',
      contentEncoded(htmlBody),
      '    </item>',
    ]
      .filter(Boolean)
      .join('\n');
  });

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:content="http://purl.org/rss/1.0/modules/content/">',
    '  <channel>',
    '    <title>Will Spurlock</title>',
    `    <link>${SITE}/</link>`,
    '    <description>AI visibility, automation, and brand design writing from Will Spurlock.</description>',
    '    <language>en-us</language>',
    `    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>`,
    ...items,
    '  </channel>',
    '</rss>',
    '',
  ].join('\n');

  writeFileSync(OUT, xml, 'utf8');
  console.log(`[feed] wrote ${relative(ROOT, OUT)} with ${posts.length} items`);
}

build();
