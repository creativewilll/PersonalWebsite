import React, { useState, useEffect, useRef } from 'react';
import { Menu, Snowflake, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { headerSocialLinks } from '../data/links';
import {
  SNOW_STORAGE_KEY,
  SNOW_TOGGLE_EVENT,
  isSnowfallActive,
  isWinterSeasonNow,
  toggleSnowfall,
} from './ui/SnowfallOverlay';

interface HeaderProps {
  className?: string;
}

/** Christmas copy: all of December, plus January 1–7. */
function isHolidayGreetingWindow(date = new Date()): boolean {
  const month = date.getMonth();
  if (month === 11) return true;
  return month === 0 && date.getDate() <= 7;
}

/** OS-level motion preference. Snow is suppressed when this is on. */
function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function SnowToggle({ tone }: { tone: 'light' | 'dark' }) {
  const [snowOn, setSnowOn] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setSnowOn(isSnowfallActive());
    setReducedMotion(prefersReducedMotion());

    const sync = () => setSnowOn(isSnowfallActive());
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== SNOW_STORAGE_KEY) return;
      sync();
    };
    const motionQuery =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;
    const onMotionChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches);

    window.addEventListener(SNOW_TOGGLE_EVENT, sync);
    window.addEventListener('storage', onStorage);
    motionQuery?.addEventListener('change', onMotionChange);
    return () => {
      window.removeEventListener(SNOW_TOGGLE_EVENT, sync);
      window.removeEventListener('storage', onStorage);
      motionQuery?.removeEventListener('change', onMotionChange);
    };
  }, []);

  const toggleSnow = () => {
    if (reducedMotion) return;
    setSnowOn(toggleSnowfall());
  };

  const activeClass =
    tone === 'dark'
      ? 'border-amber-300/80 bg-emerald-950/55 text-amber-100 shadow-[0_0_0_1px_rgba(167,243,208,0.4),0_0_14px_rgba(212,175,55,0.45)]'
      : 'border-emerald-800/45 bg-amber-50/90 text-emerald-950 shadow-[0_0_0_1px_rgba(254,243,199,0.95),0_0_14px_rgba(212,175,55,0.45)]';
  const idleClass =
    tone === 'dark'
      ? 'border-white/25 bg-white/5 text-white/75 hover:border-white/45 hover:text-white'
      : 'border-slate-300 bg-white/60 text-slate-600 hover:border-slate-400 hover:text-slate-900';

  // When the OS suppresses motion, the flakes never render — so the control must
  // not claim "Winter snowfall on". Render it disabled and off instead.
  if (reducedMotion) {
    return (
      <button
        type="button"
        disabled
        aria-label="Winter snowfall off (reduced motion is enabled in your system settings)"
        aria-pressed={false}
        title="Winter snowfall off — reduced motion is enabled in your system settings"
        className={`inline-flex cursor-not-allowed items-center justify-center rounded-full border p-2 opacity-60 ${idleClass}`}
      >
        <Snowflake className="h-5 w-5" aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleSnow}
      aria-label="Toggle winter snowfall"
      aria-pressed={snowOn}
      title={snowOn ? 'Winter snowfall on' : 'Winter snowfall off'}
      className={`inline-flex items-center justify-center rounded-full border p-2 transition-colors duration-300 ${snowOn ? activeClass : idleClass}`}
    >
      <Snowflake
        className={`h-5 w-5 ${snowOn ? (tone === 'dark' ? 'text-amber-200' : 'text-amber-700') : ''}`}
        aria-hidden="true"
      />
    </button>
  );
}

function buildAnnouncements(date = new Date()): React.ReactNode[] {
  const items: React.ReactNode[] = [
    <span key="audit">
      ✨ $500 AI Visibility Audit — William Spurlock, founder of Spurlock Studios LLC. 600+ automations built / 500+ live.{' '}
      <a
        href="https://spurlockstudios.com/visibility"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:underline font-semibold"
      >
        Book the audit
      </a>
    </span>,
    '600+ automations built / 500+ live. If Google killed blue links tomorrow, AI Visibility is how your brand still gets cited — built by the operator of Spurlock Studios LLC.',
  ];

  if (isHolidayGreetingWindow(date)) {
    items.unshift(
      '🎄 Merry Christmas & Happy Holidays — Booking Q1 2027 AI Visibility & Agentic OS Builds at Spurlock Studios'
    );
  }

  return items;
}

export function Header({ className = '' }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentAnnouncementIndex, setCurrentAnnouncementIndex] = useState(0);
  const location = useLocation();
  const isHome = location.pathname === '/';
  const showSnowToggle = isWinterSeasonNow();
  const showHolidayAnnouncement = isHolidayGreetingWindow();

  // Built during render so the greeting window follows the visitor's clock,
  // not whatever date the module happened to load on.
  const announcements = buildAnnouncements();

  // ── Upgrade 13: Auto-hide navbar on scroll direction ──
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine scrolled state (for background opacity)
      setIsScrolled(currentScrollY > 50);
      
      // Auto-hide: show when scrolling up, hide when scrolling down (past 100px)
      if (currentScrollY < 100) {
        setIsVisible(true);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true); // scrolling up
      } else if (currentScrollY > lastScrollY.current + 5) {
        setIsVisible(false); // scrolling down (with 5px dead zone)
      }
      
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Upgrade 9: Pause announcement cycling on hover ──
  const isPaused = useRef(false);
  const announcementCountRef = useRef(announcements.length);
  announcementCountRef.current = announcements.length;
  
  useEffect(() => {
    const intervalId = setInterval(() => {
      if (!isPaused.current) {
        setCurrentAnnouncementIndex((prevIndex) =>
          (prevIndex + 1) % announcementCountRef.current
        );
      }
    }, 5000);

    return () => clearInterval(intervalId);
  }, []);

  const menuItems = [
    { to: '/', label: 'Home' },
    { to: '/about/', label: 'About' },
    { to: '/websites/', label: 'Websites' },
    { to: '/projects/', label: 'All Projects' },
    { to: '/blog/', label: 'Blog' },
    { to: isHome ? '#contact' : '/#contact', label: 'Contact' },
  ];

  const textColorClass = isScrolled ? 'text-white/90 hover:text-white' : 'text-slate-800 hover:text-slate-900';

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (to.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(to);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setIsMenuOpen(false);
      }
    } else {
      setIsMenuOpen(false);
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${className}`}
    >
      {/* Upgrade 9: Announcement bar with pause on hover */}
      <div 
        className={`bg-gradient-to-r from-purple-600 via-pink-500 to-yellow-400 text-white font-medium min-h-8 sm:min-h-10 py-1 flex items-center justify-center overflow-hidden cursor-default ${
          showHolidayAnnouncement ? 'shadow-[inset_0_0_0_1px_rgba(253,230,138,0.5)]' : ''
        }`}
        onMouseEnter={() => { isPaused.current = true; }}
        onMouseLeave={() => { isPaused.current = false; }}
      >
        <AnimatePresence mode="wait">
          <motion.span
            key={currentAnnouncementIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="text-center px-3 sm:px-4 text-[11px] sm:text-sm leading-snug"
          >
            {announcements[currentAnnouncementIndex % announcements.length]}
          </motion.span>
        </AnimatePresence>
      </div>
      <nav className="max-w-7xl mx-auto px-3 sm:px-4 py-2 sm:py-6">
        <div className="flex items-center justify-between">
          <motion.div whileHover={{ scale: 1.05 }} className="pl-1 sm:pl-0">
            <Link
              to="/"
              aria-label="Will Spurlock home"
              className="text-xl sm:text-2xl font-bold relative group inline-block"
            >
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-300 to-orange-300 
                           group-hover:from-rose-200 group-hover:to-orange-200 transition-all duration-300">
                WS
              </span>
              <span className="sr-only">Will Spurlock home</span>
            </Link>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {menuItems.map((item) => (
              <motion.div key={item.to}>
                {item.to.startsWith('#') || item.to.includes('/#') ? (
                  <motion.a
                    href={item.to}
                    onClick={(e) => handleNavClick(e, item.to)}
                    className={`relative ${textColorClass} transition-all duration-500 group`}
                    whileHover={{ y: -2 }}
                  >
                    {item.label}
                    <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent ${
                      isScrolled ? 'via-white/50' : 'via-slate-500/50'
                    } to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
                  </motion.a>
                ) : (
                  <Link to={item.to}>
                    <motion.span
                      className={`relative ${textColorClass} transition-all duration-500 group cursor-pointer`}
                      whileHover={{ y: -2 }}
                    >
                      {item.label}
                      <span className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent ${
                        isScrolled ? 'via-white/50' : 'via-slate-500/50'
                      } to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300`} />
                    </motion.span>
                  </Link>
                )}
              </motion.div>
            ))}
          </div>

          {/* Social Links - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            {showSnowToggle && <SnowToggle tone={isScrolled ? 'dark' : 'light'} />}
            {headerSocialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                whileHover={{ y: -2 }}
                className={`p-2 rounded-full transition-colors duration-300 ${isScrolled ? 'text-white/70 hover:text-white hover:bg-white/10' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'}`}
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className={`p-1 -mr-1 md:hidden ${textColorClass} transition-all duration-500`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden mt-3"
            >
              <div className="relative overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 to-slate-900/90 backdrop-blur-xl" />
                <div className="relative p-3 sm:p-4">
                  <div className="flex flex-col space-y-3">
                    {menuItems.map((item) => (
                      <motion.div key={item.to}>
                        {item.to.startsWith('#') || item.to.includes('/#') ? (
                          <motion.a
                            href={item.to}
                            onClick={(e) => handleNavClick(e, item.to)}
                            className="text-white/90 hover:text-white transition-all duration-300 py-1.5"
                            whileHover={{ x: 4 }}
                          >
                            {item.label}
                          </motion.a>
                        ) : (
                          <Link to={item.to}>
                            <motion.span
                              className="text-white/90 hover:text-white transition-all duration-300 py-1.5 block"
                              whileHover={{ x: 4 }}
                            >
                              {item.label}
                            </motion.span>
                          </Link>
                        )}
                      </motion.div>
                    ))}
                    {showSnowToggle && (
                      <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                        <span className="text-sm text-amber-100/90" aria-hidden="true">
                          Winter snowfall
                        </span>
                        <SnowToggle tone="dark" />
                      </div>
                    )}
                    <div className={`${showSnowToggle ? 'mt-4' : 'mt-8'} flex justify-center space-x-6`}>
                      {headerSocialLinks.map((link, index) => (
                        <a
                          key={index}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label}
                          className="text-gray-300 hover:text-white"
                        >
                          <link.icon className="w-6 h-6" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
