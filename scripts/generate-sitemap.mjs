#!/usr/bin/env node
// Generate two sitemaps:
//   public/sitemap.xml       — core routes + /websites/:slug showcase pages
//   public/sitemap-blog.xml  — posts, category hubs, and tag hubs (>= 3 posts)
// /projects/:slug and /automations/:slug are noindex Coming Soon pages and
// stay out. /projects/ stays in the core sitemap.
// Runs as part of `npm run build`. Mirrors both files into dist/ when dist/ exists.

import { copyFileSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const BLOG_DIR = join(ROOT, 'content/blog');
const SITE = 'https://williamspurlock.com';

const STATIC_ROUTES = [
  { loc: '/', changefreq: 'weekly', priority: '1.0' },
  { loc: '/about', changefreq: 'monthly', priority: '0.8' },
  { loc: '/projects', changefreq: 'monthly', priority: '0.8' },
  // Hub only — /blog?page=N stays out of the sitemap (noindex,follow in BlogPage).
  { loc: '/blog', changefreq: 'daily', priority: '0.9' },
  { loc: '/websites', changefreq: 'monthly', priority: '0.8' },
  { loc: '/privacy', changefreq: 'yearly', priority: '0.3' },
];

const SHOWCASE_SITES = join(ROOT, 'src/data/showcaseData/showcase-sites.ts');
const CATEGORIES_FILE = join(ROOT, 'src/data/blogData/categories.ts');

// Must match src/pages/BlogPage.tsx categoryToSlug
function categoryToSlug(name) {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and');
}

function tagToSlug(name) {
  return name.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and');
}

function parseShowcaseSlugs() {
  const raw = readFileSync(SHOWCASE_SITES, 'utf8').replace(/\r\n/g, '\n');
  const slugs = [];
  const re = /^\s+slug:\s*'([^']+)'/gm;
  let m;
  while ((m = re.exec(raw)) !== null) slugs.push(m[1]);
  return [...new Set(slugs)];
}

function parseInitialCategories() {
  const raw = readFileSync(CATEGORIES_FILE, 'utf8').replace(/\r\n/g, '\n');
  const block = raw.match(/export const INITIAL_CATEGORIES = \[([\s\S]*?)\];/);
  if (!block) return [];
  return [...block[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
}

function parseListField(fm, key) {
  const items = [];
  const block = fm.match(new RegExp(`^${key}:\\s*\\n((?:[ \\t]+-[ \\t]+.+\\n?)*)`, 'm'));
  if (block) {
    for (const line of block[1].split('\n')) {
      const item = line.match(/^[ \t]+-[ \t]+"?(.+?)"?\s*$/);
      if (item) items.push(item[1].replace(/^["']|["']$/g, '').trim());
    }
    return items.filter(Boolean);
  }
  const inline = fm.match(new RegExp(`^${key}:\\s*\\[(.*)\\]\\s*$`, 'm'));
  if (inline) {
    return inline[1]
      .split(',')
      .map((item) => item.trim().replace(/^["']|["']$/g, ''))
      .filter(Boolean);
  }
  return items;
}

function parseTagList(fm) {
  return parseListField(fm, 'tags');
}

function parseCategoryList(fm) {
  return parseListField(fm, 'categories');
}

function parseMigrationMap() {
  const raw = readFileSync(CATEGORIES_FILE, 'utf8').replace(/\r\n/g, '\n');
  const block = raw.match(/export const CATEGORY_MIGRATION_MAP[\s\S]*?=\s*\{([\s\S]*?)\n\};/);
  if (!block) return {};
  const map = {};
  for (const m of block[1].matchAll(/'([^']+)':\s+'([^']+)'/g)) {
    map[m[1]] = m[2];
  }
  return map;
}

function migrateCategoryName(name, map, initials) {
  if (map[name]) return map[name];
  const lower = name.toLowerCase();
  const mappedKey = Object.keys(map).find((key) => key.toLowerCase() === lower);
  if (mappedKey) return map[mappedKey];
  const canonical = initials.find((item) => item.toLowerCase() === lower);
  return canonical || name;
}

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

function parsePost(file) {
  const raw = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  const fmMatch = raw.match(/^---\s*\n([\s\S]*?)\n---/);
  const fm = fmMatch ? fmMatch[1] : raw.slice(0, 4000);
  const slug =
    pickLine(fm, 'slug') ||
    file
      .split(/[/\\]/)
      .pop()
      .replace(/\.md$/, '');
  const date = pickLine(fm, 'date');
  const lastModified = pickLine(fm, 'lastModified', 'last_updated') || date;
  const draft = /^draft:\s*true\s*$/m.test(fm);
  const published = /^published:\s*false\s*$/m.test(fm);
  const tags = parseTagList(fm);
  const categories = parseCategoryList(fm);
  return { slug, lastmod: lastModified, draft: draft || published, tags, categories };
}

function fmtDate(d) {
  if (!d) return null;
  const dt = new Date(d);
  if (isNaN(dt.getTime())) return null;
  return dt.toISOString().slice(0, 10);
}

function build() {
  const posts = walk(BLOG_DIR)
    .map(parsePost)
    .filter((p) => !p.draft)
    .sort((a, b) => (a.lastmod < b.lastmod ? 1 : -1));

  function fileLastmod(...files) {
    let max = 0;
    for (const f of files) {
      try {
        const s = statSync(f);
        max = Math.max(max, s.mtimeMs);
      } catch {
        /* missing */
      }
    }
    return new Date(max || Date.now()).toISOString().slice(0, 10);
  }

  const fallbackDay = fileLastmod(join(ROOT, 'src/App.tsx'));
  const newestPost = posts[0] ? fmtDate(posts[0].lastmod) : fallbackDay;
  const showcaseLastmod = fileLastmod(SHOWCASE_SITES);
  const STATIC_LASTMOD = {
    '/': '2026-12-17',
    '/about': fileLastmod(join(ROOT, 'src/pages/AboutPage.tsx')),
    '/blog': newestPost || fallbackDay,
    '/projects': '2026-12-17',
    '/websites': showcaseLastmod,
    '/privacy': fileLastmod(join(ROOT, 'src/pages/PrivacyPage.tsx')),
  };
  const showcaseSlugs = parseShowcaseSlugs();
  const categories = parseInitialCategories();
  const migrationMap = parseMigrationMap();
  const categoryLastmod = new Map();
  const tagMap = new Map();
  for (const p of posts) {
    const lastmod = fmtDate(p.lastmod) || fallbackDay;
    for (const tag of p.tags) {
      const slug = tagToSlug(tag);
      if (!slug) continue;
      const prev = tagMap.get(slug);
      tagMap.set(slug, {
        slug,
        lastmod: !prev || lastmod > prev.lastmod ? lastmod : prev.lastmod,
        count: (prev?.count || 0) + 1,
      });
    }
    for (const cat of p.categories || []) {
      const migrated = migrateCategoryName(cat, migrationMap, categories);
      const slug = categoryToSlug(migrated);
      if (!slug) continue;
      const prev = categoryLastmod.get(slug);
      if (!prev || lastmod > prev) {
        categoryLastmod.set(slug, lastmod);
      }
    }
  }
  const tags = [...tagMap.values()]
    .filter((t) => t.count >= 3)
    .sort((a, b) => a.slug.localeCompare(b.slug));

  function withSlash(loc) {
    if (!loc || loc === '/') return '/';
    return loc.endsWith('/') ? loc : `${loc}/`;
  }

  function createUrlset() {
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ];
    let count = 0;

    function pushUrl(loc, lastmod, changefreq, priority) {
      if (/[?&]page=/.test(loc)) {
        throw new Error(`[sitemap] paginated URLs must not be listed: ${loc}`);
      }
      lines.push('  <url>');
      lines.push(`    <loc>${SITE}${withSlash(loc)}</loc>`);
      lines.push(`    <lastmod>${lastmod}</lastmod>`);
      lines.push(`    <changefreq>${changefreq}</changefreq>`);
      lines.push(`    <priority>${priority}</priority>`);
      lines.push('  </url>');
      count += 1;
    }

    function toXml() {
      return [...lines, '</urlset>', ''].join('\n');
    }

    return {
      pushUrl,
      toXml,
      get count() {
        return count;
      },
    };
  }

  const core = createUrlset();
  for (const r of STATIC_ROUTES) {
    core.pushUrl(r.loc, STATIC_LASTMOD[r.loc] || fallbackDay, r.changefreq, r.priority);
  }
  for (const slug of showcaseSlugs) {
    core.pushUrl(`/websites/${slug}`, showcaseLastmod, 'monthly', '0.7');
  }

  const blog = createUrlset();
  for (const name of categories) {
    const slug = categoryToSlug(name);
    blog.pushUrl(
      `/blog/category/${slug}`,
      categoryLastmod.get(slug) || newestPost || fallbackDay,
      'weekly',
      '0.6'
    );
  }
  for (const t of tags) {
    blog.pushUrl(`/blog/tag/${t.slug}`, t.lastmod, 'weekly', '0.5');
  }
  for (const p of posts) {
    const lastmod = fmtDate(p.lastmod) || fallbackDay;
    blog.pushUrl(`/blog/${p.slug}`, lastmod, 'monthly', '0.7');
  }

  const coreXml = core.toXml();
  const blogXml = blog.toXml();
  assertCoreLocs(sitemapPaths(coreXml));
  assertBlogLocs(sitemapPaths(blogXml));

  const coreFile = writeSitemap('sitemap.xml', coreXml);
  const blogFile = writeSitemap('sitemap-blog.xml', blogXml);
  const mirrorNote = coreFile.mirrored ? ' (mirrored to dist/)' : '';
  console.log(
    `[sitemap] wrote ${relative(ROOT, coreFile.publicPath)} with ${core.count} URLs ` +
      `(${STATIC_ROUTES.length} static, ${showcaseSlugs.length} websites)${mirrorNote}`
  );
  console.log(
    `[sitemap] wrote ${relative(ROOT, blogFile.publicPath)} with ${blog.count} URLs ` +
      `(${posts.length} posts, ${categories.length} categories, ${tags.length} tags)${mirrorNote}`
  );
}

function sitemapPaths(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
}

function assertCoreLocs(paths) {
  for (const path of paths) {
    if (path.startsWith('/automations/')) {
      throw new Error(`[sitemap] sitemap.xml lists ${path}`);
    }
    if (path.startsWith('/projects/') && path !== '/projects/') {
      throw new Error(`[sitemap] sitemap.xml lists ${path}`);
    }
    if (path.startsWith('/blog/') && path !== '/blog/') {
      throw new Error(`[sitemap] sitemap.xml lists ${path}`);
    }
  }
}

function assertBlogLocs(paths) {
  for (const path of paths) {
    if (!path.startsWith('/blog/') || path === '/blog/') {
      throw new Error(`[sitemap] sitemap-blog.xml lists non-blog route ${path}`);
    }
  }
}

function writeSitemap(filename, xml) {
  const publicPath = join(ROOT, 'public', filename);
  writeFileSync(publicPath, xml, 'utf8');
  const distDir = join(ROOT, 'dist');
  let mirrored = false;
  if (existsSync(distDir) && statSync(distDir).isDirectory()) {
    copyFileSync(publicPath, join(distDir, filename));
    mirrored = true;
  }
  return { publicPath, mirrored };
}

build();
