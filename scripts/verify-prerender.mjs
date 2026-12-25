#!/usr/bin/env node
/**
 * TD-220: check prerendered HTML under dist/.
 *
 * Required pages: /, /about/, /websites/, /projects/, /blog/, /privacy/.
 * Also checks a sample of website detail pages and blog post, category,
 * and tag pages when those files are already in dist/.
 *
 * Each file must have a non-empty <title>, a trailing-slash canonical on
 * https://williamspurlock.com/, og:title, og:image, an <h1>, and at least
 * one valid JSON-LD block.
 */
import { existsSync, readFileSync, readdirSync, realpathSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');

const CORE_FILES = [
  'index.html',
  'about/index.html',
  'websites/index.html',
  'projects/index.html',
  'blog/index.html',
  'privacy/index.html',
];

const SAMPLE_LIMITS = {
  websites: 3,
  blogPosts: 5,
  blogCategories: 2,
  blogTags: 2,
};

function attr(tag, name) {
  const re = new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const match = tag.match(re);
  if (!match) return null;
  return match[1] ?? match[2] ?? null;
}

export function inspectHtml(html) {
  const problems = [];
  const titleMatch = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  const titleText = titleMatch ? titleMatch[1].replace(/<[^>]+>/g, '').trim() : '';
  if (!titleText) problems.push('missing or empty <title>');

  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  let canonicalHref = null;
  for (const tag of linkTags) {
    const rel = attr(tag, 'rel');
    if (!rel) continue;
    if (rel.toLowerCase().split(/\s+/).includes('canonical')) {
      canonicalHref = attr(tag, 'href');
      break;
    }
  }
  if (!canonicalHref) {
    problems.push('missing <link rel="canonical">');
  } else if (
    !canonicalHref.startsWith('https://williamspurlock.com/') ||
    !canonicalHref.endsWith('/')
  ) {
    problems.push(
      `canonical must be https://williamspurlock.com/.../ (got ${canonicalHref})`
    );
  }

  for (const property of ['og:title', 'og:image']) {
    const content = metaProperty(html, property);
    if (!content || !content.trim()) {
      problems.push(`missing or empty <meta property="${property}">`);
    }
  }

  const h1Blocks = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  const hasH1Text = h1Blocks.some((block) => block.replace(/<[^>]+>/g, '').trim().length > 0);
  if (!hasH1Text) problems.push('missing non-empty <h1>');

  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
  const jsonLd = scripts.filter((match) =>
    /\btype\s*=\s*["']application\/ld\+json["']/i.test(match[1])
  );
  if (jsonLd.length === 0) {
    problems.push('missing <script type="application/ld+json">');
  } else {
    const valid = jsonLd.some((match) => {
      try {
        return JSON.parse(match[2].trim()) != null;
      } catch {
        return false;
      }
    });
    if (!valid) problems.push('JSON-LD block is not valid JSON');
  }

  return problems;
}

function metaProperty(html, property) {
  const tags = html.match(/<meta\b[^>]*>/gi) || [];
  for (const tag of tags) {
    if (attr(tag, 'property') === property) return attr(tag, 'content');
  }
  return null;
}

function childIndexFiles(dir) {
  if (!existsSync(dir)) return [];
  const files = [];
  for (const name of readdirSync(dir)) {
    const indexPath = join(dir, name, 'index.html');
    if (existsSync(indexPath)) files.push(indexPath);
  }
  files.sort((a, b) => a.localeCompare(b));
  return files;
}

function takeSample(files, limit) {
  if (files.length <= limit) return files;
  if (limit <= 1) return files.slice(0, limit);
  const picked = [];
  for (let i = 0; i < limit; i++) {
    const idx = Math.round((i * (files.length - 1)) / (limit - 1));
    picked.push(files[idx]);
  }
  return [...new Set(picked)];
}

function collectTargets(distDir) {
  const core = CORE_FILES.map((rel) => ({
    rel,
    abs: join(distDir, rel),
    bucket: 'core',
  }));

  const websites = takeSample(
    childIndexFiles(join(distDir, 'websites')),
    SAMPLE_LIMITS.websites
  ).map((abs) => ({
    rel: relative(distDir, abs),
    abs,
    bucket: 'websites',
  }));

  const blogRoot = join(distDir, 'blog');
  const postFiles = childIndexFiles(blogRoot).filter((abs) => {
    const name = relative(blogRoot, abs).split(/[/\\]/)[0];
    return name !== 'category' && name !== 'tag';
  });
  const posts = takeSample(postFiles, SAMPLE_LIMITS.blogPosts).map((abs) => ({
    rel: relative(distDir, abs),
    abs,
    bucket: 'blogPosts',
  }));
  const categories = takeSample(
    childIndexFiles(join(blogRoot, 'category')),
    SAMPLE_LIMITS.blogCategories
  ).map((abs) => ({
    rel: relative(distDir, abs),
    abs,
    bucket: 'blogCategories',
  }));
  const tags = takeSample(
    childIndexFiles(join(blogRoot, 'tag')),
    SAMPLE_LIMITS.blogTags
  ).map((abs) => ({
    rel: relative(distDir, abs),
    abs,
    bucket: 'blogTags',
  }));

  return { core, websites, posts, categories, tags };
}

function checkFile(abs, rel) {
  if (!existsSync(abs)) return [`${rel}: missing`];
  let html;
  try {
    html = readFileSync(abs, 'utf8');
  } catch (err) {
    return [`${rel}: unreadable (${err.message})`];
  }
  return inspectHtml(html).map((problem) => `${rel}: ${problem}`);
}

export function verifyPrerender(distDir = DIST) {
  if (!existsSync(distDir)) {
    throw new Error(`[verify-prerender] dist/ not found at ${distDir}`);
  }

  const groups = collectTargets(distDir);
  const files = [
    ...groups.core,
    ...groups.websites,
    ...groups.posts,
    ...groups.categories,
    ...groups.tags,
  ];
  const errors = [];
  for (const file of files) {
    errors.push(...checkFile(file.abs, file.rel));
  }

  const summary =
    `${groups.core.length} core, ${groups.websites.length} websites, ` +
    `${groups.posts.length} blog posts, ${groups.categories.length} categories, ` +
    `${groups.tags.length} tags`;

  if (groups.websites.length === 0) {
    console.log('[verify-prerender] no website detail HTML under dist/websites/ to sample');
  }
  if (groups.posts.length === 0 && groups.categories.length === 0 && groups.tags.length === 0) {
    console.log('[verify-prerender] no blog route HTML under dist/blog/ to sample');
  }

  if (errors.length) {
    for (const error of errors) console.error(`[verify-prerender] ${error}`);
    throw new Error(
      `[verify-prerender] ${errors.length} problem(s) across ${files.length} file(s) (${summary})`
    );
  }

  console.log(`[verify-prerender] OK — ${summary}`);
  return { ok: true, checked: files.length, summary };
}

function isDirectRun() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return realpathSync(entry) === realpathSync(fileURLToPath(import.meta.url));
  } catch {
    try {
      return import.meta.url === pathToFileURL(entry).href;
    } catch {
      return false;
    }
  }
}

if (isDirectRun()) {
  try {
    verifyPrerender();
  } catch (err) {
    console.error(err instanceof Error ? err.message : err);
    process.exit(1);
  }
}
