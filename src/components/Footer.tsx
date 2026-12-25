import { Link } from 'react-router-dom';
import { footerSocialLinks } from '../data/links';
import { BlogManager } from '../data/blogData/BlogManager';
import { openMeasurementSettings } from '../lib/consent';

const blogManager = new BlogManager();

/** Christmas copy: all of December, plus January 1–7. */
function isHolidayGreetingWindow(date = new Date()): boolean {
  const month = date.getMonth();
  if (month === 11) return true;
  return month === 0 && date.getDate() <= 7;
}

export function Footer() {
  // Get top categories for the footer
  const topCategories = blogManager.getAllCategories().slice(0, 5);
  const showHolidaySignoff = isHolidayGreetingWindow();

  return (
    <footer className="bg-gray-900 text-white py-12 sm:py-16 lg:py-20 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 sm:gap-10 lg:gap-12">
          <div className="space-y-4 md:col-span-1">
            <h3 className="text-xl sm:text-2xl font-bold">WS</h3>
            <p className="text-sm sm:text-base text-gray-400 max-w-xs">
              Engineering AI Visibility and premium brand experiences for the generative search era.
            </p>
            {showHolidaySignoff && (
              <p className="max-w-xs rounded-2xl border border-amber-300/40 bg-emerald-950/55 px-3 py-2 text-xs sm:text-sm leading-relaxed text-amber-50 shadow-[0_0_16px_rgba(212,175,55,0.16)]">
                <span aria-hidden="true">🎄 </span>
                Wishing you a Merry Christmas & a high-leverage 2027 — William Spurlock, Founder of Spurlock Studios LLC
              </p>
            )}
          </div>

          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-white transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/about/" className="text-gray-400 hover:text-white transition-colors">About</Link>
              </li>
              <li>
                <Link to="/websites/" className="text-gray-400 hover:text-white transition-colors">Websites</Link>
              </li>
              <li>
                <Link to="/projects/" className="text-gray-400 hover:text-white transition-colors">Projects</Link>
              </li>
              <li>
                <Link to="/blog/" className="text-gray-400 hover:text-white transition-colors">Blog</Link>
              </li>
              <li>
                <a href="/#contact" className="text-gray-400 hover:text-white transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-base sm:text-lg font-semibold">Blog Categories</h4>
            <ul className="space-y-2">
              {topCategories.map(category => (
                <li key={category.name}>
                  <Link 
                    to={`/blog/category/${category.name.toLowerCase().replace(/\s+/g, '-').replace(/&/g, 'and')}/`}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:justify-self-end">
            <h4 className="text-base sm:text-lg font-semibold">Connect</h4>
            <div className="flex flex-wrap gap-3">
              {footerSocialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="inline-block p-2 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 sm:mt-10 lg:mt-12 pt-6 sm:pt-8 border-t border-white/10 text-center text-sm sm:text-base text-gray-400">
          <p>© {new Date().getFullYear()} Will Spurlock · Spurlock Studios LLC. All rights reserved.</p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <Link to="/privacy/" className="text-gray-400 hover:text-white transition-colors">
              Privacy
            </Link>
            <a
              href="https://spurlockstudios.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              Spurlock Studios LLC
            </a>
            <a href="/feed.xml" className="text-gray-400 hover:text-white transition-colors">
              RSS
            </a>
            <button
              type="button"
              onClick={openMeasurementSettings}
              className="text-gray-400 hover:text-white transition-colors"
            >
              Cookie settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
