import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BlogPost } from '../../types';
import { BlogManager } from '../../data/blogData/BlogManager';
import { migrateCategories } from '../../data/blogData/categories';
import { Calendar, Clock, ChevronLeft, ChevronRight } from 'lucide-react';

const blogManager = new BlogManager();

interface BlogGridProps {
  showFeatured?: boolean;
  limit?: number;
  category?: string;
  categorySlug?: string;
  tag?: string;
  showPagination?: boolean;
  postsPerPage?: number;
  type?: 'all' | 'category' | 'tag';
}

function CoverImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const stem = src.replace(/\.(png|jpe?g|webp|avif)$/i, '');
  return (
    <picture>
      <source type="image/webp" srcSet={`${stem}.webp`} />
      <source type="image/avif" srcSet={`${stem}.avif`} />
      <img
        src={src}
        alt={alt}
        width={800}
        height={450}
        loading="lazy"
        decoding="async"
        className={className}
      />
    </picture>
  );
}

// Animation variants for blog cards
const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  hover: { 
    y: -8,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
};

export function BlogGrid({ 
  showFeatured = false, 
  limit, 
  category,
  categorySlug,
  tag,
  type = 'all',
  showPagination = false,
  postsPerPage = 9
}: BlogGridProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  
  // Get the current page and search query from URL params
  const urlParams = new URLSearchParams(location.search);
  const pageParam = urlParams.get('page');
  const currentPage = pageParam ? parseInt(pageParam, 10) : 1;
  const searchQuery = (urlParams.get('q') || '').trim();
  const displayedPosts = useMemo(() => {
    if (!showPagination) return allPosts;
    const startIndex = (currentPage - 1) * postsPerPage;
    return allPosts.slice(startIndex, startIndex + postsPerPage);
  }, [allPosts, currentPage, postsPerPage, showPagination]);

  // Get all relevant posts on component mount
  useEffect(() => {
    setIsLoading(true);
    
    try {
      let posts: BlogPost[] = [];
      
      // Get posts based on the provided props
      if (showFeatured) {
        posts = blogManager.getFeaturedBlogPosts();
      } else if (tag) {
        posts = blogManager.getBlogPostsByTag(tag);
      } else if (category) {
        posts = blogManager.getBlogPostsByCategory(category);
      } else if (type === 'category' && categorySlug) {
        // If using type and categorySlug together (for URL-based filtering)
        const categoryName = categorySlug.split('-')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        posts = blogManager.getBlogPostsByCategory(categoryName);
      } else {
        posts = blogManager.getAllBlogPosts();
      }
      
      if (searchQuery) {
        const needle = searchQuery.toLowerCase();
        posts = posts.filter((post) => {
          const hay = [
            post.title,
            post.excerpt,
            ...(post.categories || []),
            ...(post.tags || []),
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(needle);
        });
      }

      // Apply limit if specified and pagination is not enabled
      if (limit && limit > 0 && !showPagination) {
        posts = posts.slice(0, limit);
      }

      setAllPosts(posts);
      
      // Calculate total pages if pagination is enabled
      if (showPagination) {
        const pages = Math.max(1, Math.ceil(posts.length / postsPerPage));
        setTotalPages(pages);
      }
      
      setIsLoading(false);
    } catch (error) {
      console.error("Error loading blog posts in BlogGrid:", error);
      setAllPosts([]);
      setIsLoading(false);
    }
  }, [showFeatured, limit, category, tag, type, categorySlug, showPagination, postsPerPage, searchQuery]);

  // If currentPage is invalid, navigate to page 1
  useEffect(() => {
    if (!showPagination) return;
    if (currentPage < 1 || (currentPage > totalPages && totalPages > 0)) {
      navigate(`${location.pathname}`, { replace: true });
    }
  }, [currentPage, showPagination, totalPages, navigate, location.pathname]);

  // Loading state first so an empty list does not flash "Coming Soon"
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="bg-white/20 backdrop-blur-sm rounded-xl shadow-lg overflow-hidden animate-pulse">
            <div className="relative h-48 bg-gradient-to-r from-[#9333EA]/20 to-[#FFB800]/20" />
            <div className="p-4">
              <div className="h-4 bg-gradient-to-r from-[#9333EA]/20 to-[#FFB800]/20 rounded w-3/4 mb-2" />
              <div className="flex gap-2 mb-3">
                <div className="h-3 bg-gradient-to-r from-[#9333EA]/20 to-[#FFB800]/20 rounded w-16" />
                <div className="h-3 bg-gradient-to-r from-[#9333EA]/20 to-[#FFB800]/20 rounded w-16" />
              </div>
              <div className="h-3 bg-gradient-to-r from-[#9333EA]/20 to-[#FFB800]/20 rounded w-full mb-2" />
              <div className="h-3 bg-gradient-to-r from-[#9333EA]/20 to-[#FFB800]/20 rounded w-5/6" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (displayedPosts.length === 0) {
    if (searchQuery) {
      return (
        <div className="text-center py-12 px-4 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg">
          <div className="max-w-md mx-auto">
            <h3 className="text-xl font-medium text-[#9333EA] mb-3">No articles matched your search</h3>
            <p className="text-[#9333EA]/80">
              No posts match “{searchQuery}”.
            </p>
          </div>
        </div>
      );
    }

    return (
      <div className="text-center py-12 px-4 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg">
        <div className="max-w-md mx-auto">
          <div className="mb-6">
            <CoverImage
              src="/images/Automated-Hiring-Pipeline.jpg"
              alt="No posts found"
              className="w-48 h-48 mx-auto rounded-lg object-cover shadow-lg"
            />
          </div>
          <h3 className="text-xl font-medium text-[#9333EA] mb-3">No blog posts found</h3>
          <p className="text-[#9333EA]/80 mb-5">
            {category
              ? `No posts found in the '${category}' category.`
              : categorySlug
                ? `No posts found in the ${categorySlug.replace(/-/g, ' ')} category.`
                : 'No blog posts have been published yet.'}
          </p>

          <div className="mt-6 p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-md">
            <h4 className="text-lg font-semibold text-[#9333EA]">Coming Soon</h4>
            <p className="text-[#9333EA]/80 mt-2">
              We're working on adding new and insightful blog posts.
              Check back soon for updates!
            </p>
          </div>
        </div>
      </div>
    );
  }

  const pageHref = (page: number) => {
    const params = new URLSearchParams(location.search);
    if (page <= 1) params.delete('page');
    else params.set('page', String(page));
    const qs = params.toString();
    return qs ? `${location.pathname}?${qs}` : location.pathname;
  };

  const pageLinkClass =
    'w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-medium bg-white/80 backdrop-blur-sm text-[#9333EA] border border-[#9333EA]/20 shadow-sm hover:bg-[#9333EA]/10 transition-all';
  const pageLinkActiveClass =
    'w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-medium bg-gradient-to-r from-[#9333EA] to-[#FFB800] text-white shadow-lg';
  const pageArrowClass =
    'flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/80 backdrop-blur-sm text-[#9333EA] border border-[#9333EA]/20 shadow-sm hover:bg-[#9333EA]/10 transition-all';

  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {displayedPosts.map((post, index) => (
          <motion.div role="article"
            key={post.id}
            variants={cardVariants}
            initial="initial"
            animate="animate"
            whileHover="hover"
            custom={index}
            transition={{
              animate: {
                delay: index * 0.1,
                duration: 0.5,
                ease: "easeOut"
              }
            }}
            className="group relative bg-white/20 backdrop-blur-[12px] border border-white/40 rounded-2xl shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] transition-all duration-300 overflow-hidden flex flex-col"
          >
            <Link to={`/blog/${post.slug}/`} className="flex flex-col h-full">
              {/* Image Container */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <CoverImage
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>
              
              {/* Content Container */}
              <div className="flex flex-col flex-grow p-5 sm:p-6">
                {/* Categories */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {migrateCategories(post.categories).slice(0, 2).map(category => (
                    <span
                      key={category}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-[#9333EA]/10 text-[#9333EA] tracking-widest uppercase"
                    >
                      {category}
                    </span>
                  ))}
                  {migrateCategories(post.categories).length > 2 && (
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-[#9333EA]/5 text-[#9333EA]">
                      +{migrateCategories(post.categories).length - 2}
                    </span>
                  )}
                </div>
                
                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold mb-3">
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#9333EA] to-[#FFB800] group-hover:from-[#9333EA] group-hover:to-[#FFB800] transition-colors duration-300">
                    {post.title}
                  </span>
                </h3>
                
                {/* Excerpt */}
                <p className="text-[#9333EA]/80 text-sm sm:text-base mb-4 line-clamp-2 flex-grow">
                  {post.excerpt}
                </p>
                
                {/* Meta Info */}
                <div className="flex items-center justify-between text-sm text-[#9333EA]/70 pt-4 border-t border-[#9333EA]/10">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.publishedAt).toLocaleDateString('en-US', { timeZone: 'UTC' })}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{post.readingTime} min read</span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Pagination */}
      {showPagination && totalPages > 1 && (
        <div className="flex items-center justify-center mt-12 space-x-1 sm:space-x-2">
          {currentPage === 1 ? (
            <span
              className={`${pageArrowClass} opacity-50 cursor-not-allowed`}
              aria-disabled="true"
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          ) : (
            <Link
              to={pageHref(currentPage - 1)}
              className={pageArrowClass}
              aria-label="Previous page"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          )}
          
          <div className="flex items-center space-x-1 sm:space-x-2">
            {/* First page */}
            {currentPage > 3 && (
              <>
                <Link
                  to={pageHref(1)}
                  className={pageLinkClass}
                  aria-label="Page 1"
                >
                  1
                </Link>
                {currentPage > 4 && (
                  <span className="px-1 sm:px-2 text-[#9333EA]">...</span>
                )}
              </>
            )}
            
            {/* Current page and surrounding pages */}
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = Math.max(1, Math.min(currentPage - 2, totalPages - 4)) + i;
              return (
                <Link
                  key={page}
                  to={pageHref(page)}
                  className={page === currentPage ? pageLinkActiveClass : pageLinkClass}
                  aria-label={`Page ${page}`}
                  aria-current={page === currentPage ? 'page' : undefined}
                >
                  {page}
                </Link>
              );
            })}
            
            {/* Last page */}
            {currentPage < totalPages - 2 && (
              <>
                {currentPage < totalPages - 3 && (
                  <span className="px-1 sm:px-2 text-[#9333EA]">...</span>
                )}
                <Link
                  to={pageHref(totalPages)}
                  className={pageLinkClass}
                  aria-label={`Page ${totalPages}`}
                >
                  {totalPages}
                </Link>
              </>
            )}
          </div>
          
          {currentPage === totalPages ? (
            <span
              className={`${pageArrowClass} opacity-50 cursor-not-allowed`}
              aria-disabled="true"
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
          ) : (
            <Link
              to={pageHref(currentPage + 1)}
              className={pageArrowClass}
              aria-label="Next page"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
          )}
        </div>
      )}
    </div>
  );
} 