import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BlogPost as BlogPostType } from '../../types';
import { ArrowLeft, Calendar, Clock, Info, Link2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Marked } from 'marked';
import DOMPurify from 'dompurify';
import mermaid from 'mermaid';
import { migrateCategories } from '../../data/blogData/categories';
import { GraphNodes } from '../seo/SiteGraph';
import { ORG_ID, PERSON_ID } from '../seo/siteGraph';

function AuthorBio({ bio }: { bio: string }) {
  const label = 'Spurlock Studios LLC';
  const index = bio.indexOf(label);
  if (index === -1) return <>{bio}</>;
  return (
    <>
      {bio.slice(0, index)}
      <a
        href="https://spurlockstudios.com"
        target="_blank"
        rel="noopener noreferrer"
        className="font-medium text-[#9333EA] underline underline-offset-2 hover:text-[#FFB800]"
      >
        {label}
      </a>
      {bio.slice(index + label.length)}
    </>
  );
}

mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'loose' });

interface BlogPostProps {
  post: BlogPostType;
  showFullContent?: boolean;
  relatedPosts?: BlogPostType[];
}

interface TOCItem {
  level: number;
  title: string;
  slug: string;
}

export function BlogPost({ post, showFullContent = true, relatedPosts = [] }: BlogPostProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const copyResetRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!contentRef.current) return;
    const mermaidDivs = contentRef.current.querySelectorAll<HTMLElement>('.mermaid');
    if (mermaidDivs.length === 0) return;

    mermaidDivs.forEach((el) => {
      el.removeAttribute('data-processed');
    });
    mermaid.run({ nodes: mermaidDivs });
  }, [post.content]);

  useEffect(() => {
    return () => {
      if (copyResetRef.current) clearTimeout(copyResetRef.current);
    };
  }, []);

  const copyLink = async () => {
    const url = window.location.href;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        throw new Error('clipboard unavailable');
      }
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = url;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (!ok) return;
    }
    setCopied(true);
    if (copyResetRef.current) clearTimeout(copyResetRef.current);
    copyResetRef.current = setTimeout(() => setCopied(false), 2000);
  };

  // Function to generate a slug from text
  const generateSlug = (text: string): string => {
    return text.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  // Function to convert markdown to HTML with sanitization
  const renderMarkdown = (markdown: string): string => {
    const markedInstance = new Marked({
      gfm: true,
      breaks: true,
    });

    const mermaidBlocks: string[] = [];
    const MERMAID_PLACEHOLDER = '___MERMAID_BLOCK_';

    markedInstance.use({
      renderer: {
        code({ text, lang }) {
          if (lang === 'mermaid') {
            const index = mermaidBlocks.length;
            mermaidBlocks.push(text);
            return `<div class="mermaid" data-mermaid-idx="${index}">${MERMAID_PLACEHOLDER}${index}</div>`;
          }
          const escaped = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          return `<pre><code class="language-${lang || ''}">${escaped}</code></pre>`;
        },
        heading({ tokens, depth }) {
          const text = this.parser.parseInline(tokens);
          if (depth === 1) return '';
          // Strip HTML tags for slug generation
          const plainText = text.replace(/<[^>]*>/g, '');
          const slug = generateSlug(plainText);
          return `<h${depth} id="${slug}" class="group flex items-center scroll-mt-32">
            <span>${text}</span>
            <a href="#${slug}" class="ml-2 opacity-0 group-hover:opacity-100 text-[#9333EA]/50 hover:text-[#FFB800] transition-all" aria-label="Link to this section">#</a>
          </h${depth}>`;
        },
      },
    });

    const html = markedInstance.parse(markdown) as string;
    let sanitized = DOMPurify.sanitize(html, {
      ADD_ATTR: ['target', 'id', 'class', 'data-mermaid-idx', 'loading', 'srcset', 'sizes', 'aria-label', 'rel'],
      ADD_TAGS: ['div'],
    });

    mermaidBlocks.forEach((block, i) => {
      sanitized = sanitized.replace(
        `${MERMAID_PLACEHOLDER}${i}`,
        block
      );
    });

    return sanitized;
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC'
    }).format(date);
  };

  // Generate table of contents from markdown content
  const generateTableOfContents = (content: string): TOCItem[] => {
    return content.split('\n')
      .filter(line => /^#{2,4}\s/.test(line))
      .map(line => {
        const match = line.match(/^(#{2,4})\s+(.+)$/);
        if (!match) return null;
        const level = match[1].length;
        const title = match[2];
        const slug = generateSlug(title);
        return { level, title, slug };
      })
      .filter((item): item is TOCItem => item !== null);
  };

  const tableOfContents = showFullContent ? generateTableOfContents(post.content) : [];

  // --- AIO/AEO: absolute URLs + JSON-LD structured data ---
  const SITE_URL = 'https://williamspurlock.com';
  const toAbsolute = (url: string) =>
    url && url.startsWith('http') ? url : `${SITE_URL}${url || ''}`;
  const postUrl = `${SITE_URL}/blog/${post.slug}/`;
  const absoluteOgImage = toAbsolute(post.coverImage);
  const xShareHref = `https://x.com/intent/tweet?url=${encodeURIComponent(postUrl)}&text=${encodeURIComponent(post.title)}`;
  const linkedInShareHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(postUrl)}`;
  const targetQueries = (post.aio?.targetQueries || []).map((query) => query.trim()).filter(Boolean);
  const keywordList = Array.from(new Set([
    ...(post.seo.keywords || []),
    ...targetQueries,
  ].map((keyword) => keyword.trim()).filter(Boolean)));

  // Build BlogPosting JSON-LD for every post — primary AIO/AEO signal so
  // crawlers and AI systems can extract canonical metadata reliably.
  const blogPostingLd = {
    '@type': 'BlogPosting',
    '@id': `${postUrl}#article`,
    headline: post.title,
    description: post.seo.description || post.excerpt,
    image: [absoluteOgImage],
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: { '@id': PERSON_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    articleSection: migrateCategories(post.categories)[0] || 'Blog',
    keywords: keywordList,
    wordCount: post.content.trim().split(/\s+/).length,
    inLanguage: 'en-US',
    url: postUrl,
  };

  // Mentions: surface AIO entity mentions as schema.org `mentions` so AI
  // crawlers can connect this post to canonical entities.
  if (post.aio?.entityMentions?.length) {
    const mentionSameAs: Record<string, string> = {
      n8n: 'https://n8n.io/',
      MCP: 'https://modelcontextprotocol.io/',
      'Model Context Protocol': 'https://modelcontextprotocol.io/',
      Claude: 'https://www.anthropic.com/',
      Anthropic: 'https://www.anthropic.com/',
      OpenAI: 'https://openai.com/',
      ChatGPT: 'https://chatgpt.com/',
      Perplexity: 'https://www.perplexity.ai/',
      Cursor: 'https://cursor.com/',
    };
    (blogPostingLd as any).mentions = post.aio.entityMentions.map((name) => ({
      '@type': 'Thing',
      name,
      ...(mentionSameAs[name] ? { sameAs: mentionSameAs[name] } : {}),
    }));
  }

  // Optional FAQPage JSON-LD: extract any FAQ-shaped entries from the
  // markdown body (### Q? followed by paragraph) so AI Overviews and Answer
  // Engines can pull structured Q&A directly from the post.
  const faqEntries: Array<{ q: string; a: string }> = [];
  const faqRegex = /^###\s+(.+\?)\s*\n+([\s\S]+?)(?=\n###\s|\n##\s|$)/gm;
  let faqMatch: RegExpExecArray | null;
  while ((faqMatch = faqRegex.exec(post.content)) !== null) {
    const q = faqMatch[1].trim().replace(/^\*+|\*+$/g, '');
    const aRaw = faqMatch[2].trim();
    // Strip markdown noise (bold, links) from the answer for clean JSON-LD
    const a = aRaw
      .replace(/\*\*([^*]+)\*\*/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\n{2,}/g, ' ')
      .trim();
    if (q && a && a.length > 20) {
      faqEntries.push({ q, a });
    }
  }

  const faqLd = faqEntries.length >= 2
    ? {
        '@type': 'FAQPage',
        mainEntity: faqEntries.map(({ q, a }) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: a,
          },
        })),
      }
    : null;

  // Function to get the appropriate heading class based on level
  const getHeadingClass = (level: number): string => {
    switch (level) {
      case 2:
        return 'text-base font-medium';
      case 3:
        return 'text-sm ml-4';
      case 4:
        return 'text-xs ml-8';
      default:
        return 'text-base';
    }
  };

  return (
    <article className="w-full bg-white/30 backdrop-blur-md shadow-xl rounded-xl overflow-hidden">
      <GraphNodes
        id={`blog-post-${post.slug}`}
        nodes={[
          blogPostingLd,
          ...(faqLd ? [faqLd] : []),
        ]}
      />

      {/* Cover Image */}
      <div className="relative aspect-[21/9] overflow-hidden">
        <img 
          src={post.coverImage} 
          alt={post.coverImageAlt || post.title}
          width={1600}
          height={686}
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* Back button (when showing full post) */}
        {showFullContent && (
          <Link to="/blog/">
            <motion.button
              className="flex items-center gap-2 text-sm text-[#9333EA] hover:text-[#FFB800] mb-4 transition-colors"
              whileHover={{ x: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to all posts
            </motion.button>
          </Link>
        )}

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-[#9333EA] to-[#FFB800] mb-6">
          {showFullContent ? (
            post.title
          ) : (
            <Link 
              to={`/blog/${post.slug}/`} 
              className="hover:from-[#FFB800] hover:to-[#9333EA] transition-all duration-300"
            >
              {post.title}
            </Link>
          )}
        </h1>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-[#9333EA]/70">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            {post.updatedAt && (
              <span className="text-[#9333EA]/50 ml-2">
                (Updated: <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>)
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            <span>{post.readingTime} min read</span>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          {migrateCategories(post.categories).length > 0 ? (
            migrateCategories(post.categories).map(category => (
              <Link 
                key={category} 
                to={`/blog/category/${category.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}/`}
                className="text-sm px-4 py-1 bg-[#9333EA]/10 text-[#9333EA] rounded-full hover:bg-[#9333EA]/20 transition-colors"
              >
                {category}
              </Link>
            ))
          ) : (
            <div className="flex items-center gap-2 text-sm text-[#9333EA]/70">
              <Info className="w-4 h-4" />
              <span>Categories will be automatically assigned based on content</span>
            </div>
          )}
        </div>

        {/* Author info */}
        <div className="flex items-start gap-4 mb-8 p-4 bg-[#9333EA]/5 rounded-xl">
          {post.author.avatar && (
            <img 
              src={post.author.avatar} 
              alt={post.author.name}
              width={48}
              height={48}
              loading="lazy"
              className="w-12 h-12 rounded-full object-cover border-2 border-[#9333EA]/20" 
            />
          )}
          <div>
            <div className="font-medium text-[#9333EA]">
              {post.author.name}
            </div>
            <div className="text-sm text-[#9333EA]/70">
              {post.author.title ?? 'Author'}
            </div>
            {post.author.bio && (
              <p className="text-sm text-[#9333EA]/80 mt-2">
                <AuthorBio bio={post.author.bio} />
              </p>
            )}
          </div>
        </div>

        {showFullContent && targetQueries.length > 0 && (
          <section className="mb-8 p-6 bg-white/50 rounded-xl shadow-md" aria-label="Key questions answered in this guide">
            <h2 className="text-xl font-semibold text-[#9333EA] mb-4">Key Questions Answered in This Guide</h2>
            <ul className="list-disc pl-5 space-y-2 text-[#9333EA]/80">
              {targetQueries.map((query, index) => (
                <li key={`${index}-${query}`}>{query}</li>
              ))}
            </ul>
          </section>
        )}

        {/* Table of Contents */}
        {showFullContent && tableOfContents.length > 0 && (
          <div className="mb-8 p-6 bg-white/50 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold text-[#9333EA] mb-4">Table of Contents</h2>
            <nav className="space-y-2">
              {tableOfContents.map((item, index) => (
                <a
                  key={index}
                  href={`#${item.slug}`}
                  className={`block text-[#9333EA]/70 hover:text-[#FFB800] transition-colors ${getHeadingClass(item.level)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const element = document.getElementById(item.slug);
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth' });
                      // Update URL without triggering a scroll
                      window.history.pushState({}, '', `#${item.slug}`);
                    }
                  }}
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </div>
        )}

        {/* Content */}
        {showFullContent ? (
          <div 
            ref={contentRef}
            className="prose prose-lg prose-purple max-w-none prose-headings:scroll-mt-32"
            dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} 
          />
        ) : (
          <>
            <p className="text-[#9333EA]/80 mb-6">{post.excerpt}</p>
            <Link 
              to={`/blog/${post.slug}/`}
              className="inline-block px-6 py-2 bg-[#9333EA] text-white rounded-lg hover:bg-[#FFB800] transition-colors"
            >
              Read More
            </Link>
          </>
        )}

        {/* Social Sharing */}
        {showFullContent && (
          <div className="mt-12 pt-6 border-t border-[#9333EA]/10">
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={copyLink}
                className="flex items-center gap-2 text-[#9333EA]/70 hover:text-[#FFB800] transition-colors"
                aria-label={copied ? 'Copied!' : 'Copy link'}
              >
                <Link2 className="w-5 h-5" />
                <span>{copied ? 'Copied!' : 'Copy Link'}</span>
              </button>
              <a
                href={xShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9333EA]/70 hover:text-[#FFB800] transition-colors"
              >
                X
              </a>
              <a
                href={linkedInShareHref}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#9333EA]/70 hover:text-[#FFB800] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        )}

        {/* Related Posts */}
        {showFullContent && relatedPosts.length > 0 && (
          <div className="mt-12 pt-6 border-t border-[#9333EA]/10">
            <h2 className="text-2xl font-bold text-[#9333EA] mb-6">
              Related Posts
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedPosts.map(relatedPost => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.slug}/`}
                  className="group block"
                >
                  <div className="bg-white/50 rounded-xl shadow-md hover:shadow-lg transition-all p-4">
                    <div className="aspect-[16/9] rounded-lg overflow-hidden mb-4">
                      <img 
                        src={relatedPost.coverImage}
                        alt={relatedPost.title}
                        width={640}
                        height={360}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="text-lg font-semibold text-[#9333EA] group-hover:text-[#FFB800] transition-colors line-clamp-2 mb-2">
                      {relatedPost.title}
                    </h4>
                    <p className="text-sm text-[#9333EA]/70 line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
} 