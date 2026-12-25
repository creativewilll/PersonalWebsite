import { BlogPost } from '../../types';
import { blogData } from './blogLoader';
import { migrateCategory, migrateCategories } from './categories';

export class BlogManager {
  private blogPosts: BlogPost[];

  constructor() {
    // Initialize blog posts from the markdown loader (already sorted by date)
    this.blogPosts = [...blogData];
  }

  // Get all blog posts
  getAllBlogPosts(): BlogPost[] {
    return this.blogPosts;
  }

  // Get a specific blog post by slug
  getBlogPostBySlug(slug: string): BlogPost | undefined {
    return this.blogPosts.find((post) => post.slug === slug);
  }

  // Get featured blog posts
  getFeaturedBlogPosts(): BlogPost[] {
    return this.blogPosts.filter((post) => post.featured);
  }

  // Get recent blog posts
  getRecentBlogPosts(limit: number = 5): BlogPost[] {
    return this.blogPosts.slice(0, limit);
  }

  // Get blog posts by category (applies migration map)
  getBlogPostsByCategory(category: string): BlogPost[] {
    const normalizedCategory = migrateCategory(category).toLowerCase();
    return this.blogPosts.filter((post) =>
      migrateCategories(post.categories).some(c => c.toLowerCase() === normalizedCategory)
    );
  }

  // Related posts: same pillar, then cluster, then shared categories and tags.
  getRelatedBlogPosts(currentPost: BlogPost, limit: number = 3): BlogPost[] {
    const otherPosts = this.blogPosts.filter(p => p.id !== currentPost.id);
    const postCategories = migrateCategories(currentPost.categories);
    const currentTags = currentPost.tags || [];
    const currentCluster = currentPost.aio?.contentCluster?.trim() || '';
    const currentParent = currentPost.aio?.parentPillar?.trim() || '';

    const scoredPosts = otherPosts.map(other => {
      let score = 0;
      const otherParent = other.aio?.parentPillar?.trim() || '';
      const otherCluster = other.aio?.contentCluster?.trim() || '';

      if (
        (currentParent && otherParent && currentParent === otherParent) ||
        (currentParent && other.slug === currentParent) ||
        (otherParent && currentPost.slug === otherParent)
      ) {
        score += 8;
      }

      if (currentCluster && otherCluster && currentCluster === otherCluster) {
        score += 5;
      }

      const otherCategories = migrateCategories(other.categories);
      postCategories.forEach(category => {
        if (otherCategories.includes(category)) {
          score += 2;
        }
      });

      const otherTags = other.tags || [];
      currentTags.forEach(tag => {
        if (tag && otherTags.includes(tag)) {
          score += 1;
        }
      });

      return { post: other, score };
    });

    scoredPosts.sort((a, b) => b.score - a.score);
    return scoredPosts.slice(0, limit).map(item => item.post);
  }

  // Get all categories with post counts (uses migrated values)
  getAllCategories(): { name: string; count: number }[] {
    const categoryCounts: Record<string, number> = {};

    this.blogPosts.forEach(post => {
      if (post.categories && Array.isArray(post.categories)) {
        migrateCategories(post.categories).forEach(category => {
          categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        });
      }
    });

    return Object.entries(categoryCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }

  // Distinct tags across published posts. Slug rule matches BlogPage
  // category slugs: lowercase, spaces → hyphens, & → and.
  getAllTags(): { name: string; slug: string; count: number }[] {
    const tagCounts: Record<string, number> = {};

    this.blogPosts.forEach(post => {
      if (post.tags && Array.isArray(post.tags)) {
        post.tags.forEach(tag => {
          const name = tag.trim();
          if (!name) return;
          tagCounts[name] = (tagCounts[name] || 0) + 1;
        });
      }
    });

    return Object.entries(tagCounts)
      .map(([name, count]) => ({
        name,
        slug: name.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and'),
        count,
      }))
      .sort((a, b) => a.slug.localeCompare(b.slug));
  }

  getBlogPostsByTag(tagOrSlug: string): BlogPost[] {
    const needle = tagOrSlug.toLowerCase().trim();
    const needleSlug = needle.replace(/\s+/g, '-').replace(/&/g, 'and');
    return this.blogPosts.filter((post) =>
      (post.tags || []).some((t) => {
        const name = t.toLowerCase().trim();
        const slug = name.replace(/\s+/g, '-').replace(/&/g, 'and');
        return name === needle || slug === needle || slug === needleSlug;
      })
    );
  }
}