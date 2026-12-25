import { BlogPost } from '../../types';

/**
 * Blog Loader — Markdown-first blog system
 *
 * Uses Vite's import.meta.glob to discover all .md files under content/blog/,
 * parses frontmatter manually (no gray-matter / no Node.js Buffer dependency),
 * and transforms them into BlogPost objects.
 *
 * New workflow: drop a .md file in content/blog/YYYY/MM/, restart dev server or
 * rebuild, and it appears on the site automatically.
 */

// --- Vite glob import: eagerly loads all markdown files as raw strings ---
const markdownModules = import.meta.glob('/content/blog/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

// --- Helpers ---

/** Parse YAML-like frontmatter without gray-matter (browser-safe) */
function parseFrontmatter(raw: string): { data: Record<string, any>; content: string } {
  const frontmatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/;
  const match = raw.match(frontmatterRegex);

  if (!match) {
    return { data: {}, content: raw };
  }

  const yamlBlock = match[1];
  const content = match[2];
  const data: Record<string, any> = {};

  let currentKey = '';
  let currentArray: string[] | null = null;

  for (const line of yamlBlock.split('\n')) {
    // Skip empty lines
    if (line.trim() === '') continue;

    // Array item: "  - value"
    const arrayItemMatch = line.match(/^\s+-\s+"?(.+?)"?\s*$/);
    if (arrayItemMatch && currentArray) {
      currentArray.push(arrayItemMatch[1].replace(/^["']|["']$/g, ''));
      continue;
    }

    // If we were building an array and hit a non-array line, finalize it
    if (currentArray && currentKey) {
      data[currentKey] = currentArray;
      currentArray = null;
      currentKey = '';
    }

    // Key-value: "key: value" or "key: \"value\""
    const kvMatch = line.match(/^(\w[\w\s]*?):\s*(.*)$/);
    if (kvMatch) {
      const key = kvMatch[1].trim();
      let value: string | boolean | number = kvMatch[2].trim();

      // If value is empty, this could be the start of an array
      if (value === '') {
        currentKey = key;
        currentArray = [];
        continue;
      }

      // Check for inline JSON array syntax first: ["item1", "item2"]
      const inlineArrayMatch = kvMatch[2].trim().match(/^\[(.*)\]$/);
      if (inlineArrayMatch) {
        data[key] = inlineArrayMatch[1]
          .split(',')
          .map(item => item.trim().replace(/^["']|["']$/g, ''))
          .filter(item => item.length > 0);
        continue;
      }

      // Remove surrounding quotes
      value = value.replace(/^["']|["']$/g, '');

      // Parse booleans
      if (value === 'true') {
        data[key] = true;
      } else if (value === 'false') {
        data[key] = false;
      }
      // Parse numbers
      else if (/^\d+$/.test(value)) {
        data[key] = parseInt(value, 10);
      }
      // String
      else {
        data[key] = value;
      }
    }
  }

  // Finalize any trailing array
  if (currentArray && currentKey) {
    data[currentKey] = currentArray;
  }

  return { data, content };
}

/** Deterministic ID from file path so IDs are stable across rebuilds */
function generateId(filePath: string): string {
  let hash = 0;
  for (let i = 0; i < filePath.length; i++) {
    const char = filePath.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0; // Convert to 32-bit integer
  }
  return Math.abs(hash).toString(36);
}

/** Derive slug from filename: "/content/blog/2024/02/my-post.md" → "my-post" */
function slugFromPath(filePath: string): string {
  const filename = filePath.split('/').pop() || '';
  return filename.replace(/\.md$/, '');
}

/** Agent docs, templates, and drafts live alongside posts but must never become published posts */
function isNonPostFile(filePath: string): boolean {
  const base = (filePath.split('/').pop() || '').toLowerCase();
  if (base.startsWith('_')) return true;
  return ['template.md', 'agents.md', 'readme.md', 'contributing.md', 'claude.md', 'license.md'].includes(base);
}

/** Calculate reading time from word count */
function calculateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

/** Default author object */
const DEFAULT_AUTHOR = {
  id: '1',
  name: 'Will Spurlock',
  avatar: '/images/profile.jpg',
  bio: 'William Spurlock is the veteran operator (600+ automations built / 500+ live in production, 20,000+ hours architecting agentic systems, 35,000+ client hours saved) who runs Spurlock Studios LLC (spurlockstudios.com).',
  title: 'Founder, AI Systems Architect & Fractional AI CTO',
  social: {
    twitter: 'https://x.com/creativewill02',
    linkedin: 'https://www.linkedin.com/in/william-spurlock/',
  },
};

/** Default cover image for posts that don't specify one */
const DEFAULT_COVER_IMAGE = '/images/Automated-Hiring-Pipeline.jpg';

// --- Core parser ---

function parseMarkdownFile(filePath: string, raw: string): BlogPost | null {
  try {
    const { data, content } = parseFrontmatter(raw);

    // Skip templates, agent docs, and drafts
    if (isNonPostFile(filePath)) return null;

    // --- Schema tolerance: accept camelCase, snake_case, or alt-schema fields ---
    // Some early posts used `cover_image`, `seo_title`, `description`, `keywords`,
    // `last_updated`, `reading_time`, or `published: true|false` instead of the
    // canonical camelCase names. Normalize all of them here so the loader is the
    // single source of truth and authors can fix the underlying files at leisure.
    const pick = <T = any>(...keys: string[]): T | undefined => {
      for (const k of keys) {
        if (data[k] !== undefined && data[k] !== null && data[k] !== '') return data[k] as T;
      }
      return undefined;
    };

    const slug = pick<string>('slug') || slugFromPath(filePath);
    const title = pick<string>('title') || 'Untitled Post';
    const excerpt =
      pick<string>('excerpt') ||
      content.substring(0, 160).replace(/[#*_\n]/g, '').trim();
    const coverImage =
      pick<string>('coverImage', 'cover_image') || DEFAULT_COVER_IMAGE;
    const coverImageAlt =
      typeof data.coverImageAlt === 'string' && data.coverImageAlt.trim()
        ? data.coverImageAlt.trim()
        : title;
    const publishedAt = data.date
      ? new Date(data.date).toISOString()
      : new Date().toISOString();
    const lastModified = pick<string>('lastModified', 'last_updated');
    const updatedAt = lastModified ? new Date(lastModified).toISOString() : undefined;
    const rawReadingTime = pick<string | number>('readingTime', 'reading_time');
    const parsedReadingTime =
      typeof rawReadingTime === 'number'
        ? rawReadingTime
        : typeof rawReadingTime === 'string'
        ? parseInt(rawReadingTime, 10)
        : NaN;
    const readingTime = Number.isFinite(parsedReadingTime) && parsedReadingTime > 0
      ? parsedReadingTime
      : calculateReadingTime(content);

    const toArray = (val: any): string[] => {
      if (Array.isArray(val)) return val;
      if (typeof val === 'string' && val.length > 0) return [val];
      return [];
    };

    const categories = toArray(data.categories);
    const tags = toArray(data.tags);
    const featured = data.featured ?? false;
    // `draft: true` OR inverse `published: false` both mark the post as a draft.
    const draft =
      data.draft === true ? true : data.published === false ? true : false;
    const id = generateId(filePath);

    const seoTitle = pick<string>('seoTitle', 'seo_title');
    const seoDescription = pick<string>('seoDescription', 'seo_description', 'description');
    const seoKeywordsRaw = pick<any>('seoKeywords', 'seo_keywords', 'keywords');
    const seoKeywords = toArray(seoKeywordsRaw);

    // Build SEO metadata
    const seo = {
      title: (seoTitle || title)
        .replace(/\s*\|\s*William Spurlock\s*$/i, '')
        .replace(/\s*\|\s*Will Spurlock\s*$/i, '')
        .trim() || title,
      description: seoDescription || excerpt,
      keywords: seoKeywords.length > 0 ? seoKeywords : [...categories, ...tags],
      ogImage: coverImage,
      publishedTime: publishedAt,
      modifiedTime: updatedAt || publishedAt,
      section: categories[0] || 'Blog',
      authors: ['Will Spurlock'],
      canonicalUrl:
        pick<string>('canonicalUrl', 'canonical_url') ||
        `https://williamspurlock.com/blog/${slug}/`,
    };

    // AIO/AEO metadata: surface authoring-time fields so renderers (JSON-LD,
    // structured data, future visible widgets) can use them. Accepts both the
    // canonical `aioTargetQueries` and the legacy flat `aio:` list.
    const aio = {
      targetQueries: toArray(pick('aioTargetQueries', 'aio')),
      entityMentions: toArray(pick('entityMentions', 'aioEntityMentions')),
      contentCluster: pick<string>('contentCluster', 'cluster') || undefined,
      pillarPost: data.pillarPost === true,
      parentPillar: pick<string>('parentPillar') || undefined,
      serviceTrack: pick<string>('serviceTrack', 'service_track', 'track') || undefined,
    };

    // Build table of contents from headings
    const tableOfContents = content
      .split('\n')
      .filter((line: string) => /^#{2,4}\s/.test(line))
      .map((line: string) => {
        const match = line.match(/^(#{2,4})\s+(.+)$/);
        if (!match) return null;
        const level = match[1].length;
        const headingTitle = match[2];
        const headingSlug = headingTitle
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '');
        return { level, title: headingTitle, slug: headingSlug };
      })
      .filter((item: any): item is { level: number; title: string; slug: string } => item !== null);

    return {
      id,
      slug,
      title,
      excerpt,
      content,
      coverImage,
      coverImageAlt,
      publishedAt,
      updatedAt,
      readingTime,
      featured,
      draft,
      categories,
      tags,
      author: DEFAULT_AUTHOR,
      seo,
      aio,
      tableOfContents,
      relatedPosts: [],
      metadata: {
        views: 0,
        likes: 0,
        shares: 0,
        comments: 0,
      },
    };
  } catch (error) {
    console.error(`Error parsing blog post at ${filePath}:`, error);
    return null;
  }
}

// --- Build the post collection ---

function loadAllPosts(): BlogPost[] {
  const posts: BlogPost[] = [];

  for (const [filePath, raw] of Object.entries(markdownModules)) {
    const post = parseMarkdownFile(filePath, raw);
    if (post && !post.draft) {
      posts.push(post);
    }
  }

  // Sort newest first
  posts.sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  return posts;
}

/** All published blog posts, sorted by date descending */
export const blogData: BlogPost[] = loadAllPosts();
