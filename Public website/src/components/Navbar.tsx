import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { resolveCurrentRoute, navigateToRoute } from '../lib/routing';
import { getInitialTheme, applyTheme, subscribeToDeviceTheme } from '../lib/theme';

const NAV_ITEMS = [
  { id: 'about', label: 'Overview', href: '/' },
  { id: 'svain-ai', label: 'SVAIN AI', href: '/svain-ai' },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'apps', label: 'Apps', href: '/apps' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  { id: 'books', label: 'Books', href: '/books' },
  { id: 'blog', label: 'Blog ↗', href: 'https://blog.im-abhinav.site/', isExternal: true },
  { id: 'experience', label: 'Experience', href: '/experience' },
  { id: 'achievements', label: 'Credentials', href: '/achievements' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    applyTheme(getInitialTheme());
    const unsubscribeTheme = subscribeToDeviceTheme((mode) => {
      applyTheme(mode);
    });

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    const handleRoute = () => {
      setActiveSection(resolveCurrentRoute());
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };

    handleScroll();
    handleRoute();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleRoute);
    window.addEventListener('popstate', handleRoute);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      unsubscribeTheme();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleRoute);
      window.removeEventListener('popstate', handleRoute);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navigateToPage = (target: string) => {
    setMobileMenuOpen(false);
    navigateToRoute(target);
  };

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 w-full z-50 h-14 transition-all duration-300 apple-glass border-b ${
          isScrolled
            ? 'border-[var(--border-subtle)]'
            : 'border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between">
          {/* Brand Signature */}
          <a
            id="nav-logo"
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigateToPage('/');
            }}
            className="flex items-center space-x-2.5 text-[var(--text-primary)] font-semibold text-sm tracking-tight"
          >
            <img
              src="/favicon.png"
              alt="Abhinav Kumar Singh Mark"
              loading="eager"
              width="24"
              height="24"
              className="w-6 h-6 rounded-full object-cover border border-[var(--border-subtle)]"
            />
            <span>Abhinav</span>
          </a>

          {/* Desktop Airy Navigation */}
          <nav id="desktop-nav" aria-label="Main Navigation" className="hidden lg:flex items-center space-x-5 xl:space-x-6">
            {NAV_ITEMS.map((item) => {
              if (item.isExternal) {
                return (
                  <a
                    key={item.id}
                    id={`nav-link-${item.id}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium transition-colors duration-200 text-[var(--text-secondary)] hover:text-[var(--text-primary)] inline-flex items-center gap-0.5"
                  >
                    {item.label}
                  </a>
                );
              }
              const isActive =
                activeSection === item.id ||
                (item.id === 'projects' && activeSection === 'project-svain-ai');
              return (
                <a
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToPage(item.href);
                  }}
                  className={`text-xs font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[var(--text-primary)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Blog + GitHub + Contact Pill */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              id="header-blog-btn"
              href="https://blog.im-abhinav.site/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors inline-flex items-center gap-0.5"
            >
              Blog ↗
            </a>

            <a
              id="header-github-btn"
              href="https://github.com/abhinavsin963"
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
            >
              GitHub ↗
            </a>

            <a
              id="header-cta-btn"
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigateToPage('/contact');
              }}
              className="apple-btn-primary px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer"
            >
              Get in Touch
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center space-x-3">
            <button
              id="nav-toggle"
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-[var(--text-primary)] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" strokeWidth={1.5} /> : <Menu className="w-5 h-5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Width Frosted Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            role="navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-14 left-0 w-full max-h-[calc(100vh-3.5rem)] overflow-y-auto z-40 apple-glass border-b border-[var(--border-subtle)] py-6 px-6 flex flex-col space-y-1 shadow-2xl lg:hidden"
          >
            {NAV_ITEMS.map((item) => {
              if (item.isExternal) {
                return (
                  <a
                    key={item.id}
                    id={`mobile-nav-link-${item.id}`}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2.5 text-base font-medium tracking-tight transition-colors text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <span className="text-xs font-mono text-[var(--accent)]">blog.im-abhinav.site</span>
                  </a>
                );
              }
              const isActive =
                activeSection === item.id ||
                (item.id === 'projects' && activeSection === 'project-svain-ai');
              return (
                <a
                  key={item.id}
                  id={`mobile-nav-link-${item.id}`}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateToPage(item.href);
                  }}
                  className={`py-2.5 text-base font-medium tracking-tight transition-colors ${
                    isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-4 mt-2 border-t border-[var(--border-subtle)] flex flex-col gap-2.5 text-xs text-[var(--text-secondary)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href="tel:+917488157384"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  +91 74881 57384
                </a>
                <a
                  href="mailto:abhinavsin963@gmail.com"
                  className="hover:text-[var(--text-primary)] transition-colors"
                >
                  abhinavsin963@gmail.com
                </a>
              </div>
              <a
                href="/contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('/contact');
                }}
                className="apple-btn-primary px-4 py-2.5 rounded-full text-xs font-medium text-center cursor-pointer"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
