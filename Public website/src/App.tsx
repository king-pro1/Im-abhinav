import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import VerifiedCertificates from './components/VerifiedCertificates';
import FAQ from './components/FAQ';
import Apps from './components/Apps';
import Projects from './components/Projects';
import Books from './components/Books';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Services from './components/Services';
import SvainAiDownloadPage from './components/SvainAiDownloadPage';
import SvainAiProjectDetailPage from './components/SvainAiProjectDetailPage';
import { NotFound } from './components/NotFound';
import {
  PageType,
  isValidPage,
  getCleanRoutePath,
  resolveCurrentRoute,
  syncCleanAddressBar,
  navigateToRoute,
} from './lib/routing';
import { ROUTE_META, buildRouteJsonLd } from './lib/seoConfig';

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('about');
  const [attemptedPath, setAttemptedPath] = useState<string>('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    const handleRouteChange = () => {
      const route = resolveCurrentRoute();
      const valid = isValidPage(route);
      const activeRoute: PageType = valid ? route : 'not-found';

      if (valid) {
        syncCleanAddressBar(activeRoute);
        setAttemptedPath('');
      } else {
        setAttemptedPath(window.location.pathname || `/${route}`);
      }

      setCurrentPage(activeRoute);
      window.scrollTo({ top: 0, behavior: 'instant' });

      const meta = ROUTE_META[activeRoute];
      const cleanPath = valid ? getCleanRoutePath(activeRoute) : window.location.pathname || '/404';
      const canonicalUrl =
        cleanPath === '/' ? 'https://im-abhinav.site/' : `https://im-abhinav.site${cleanPath}`;

      document.title = meta.title;
      upsertMeta('meta[name="description"]', 'name', 'description', meta.description);
      upsertMeta(
        'meta[name="robots"]',
        'name',
        'robots',
        valid ? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' : 'noindex, nofollow'
      );

      let canonicalLink = document.querySelector('link[rel="canonical"]');
      if (!canonicalLink) {
        canonicalLink = document.createElement('link');
        canonicalLink.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute('href', valid ? canonicalUrl : 'https://im-abhinav.site/');

      upsertMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
      upsertMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
      upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
      upsertMeta('meta[property="og:image"]', 'property', 'og:image', meta.ogImage);
      upsertMeta('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', meta.ogImage);
      upsertMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', meta.ogImageAlt);
      upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
      upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
      upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', meta.ogImage);
      upsertMeta('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', meta.ogImageAlt);

      const existingRouteSchema = document.getElementById('route-structured-data');
      const routeSchemaPayload = valid ? buildRouteJsonLd(activeRoute as Exclude<PageType, 'not-found'>) : null;
      if (routeSchemaPayload) {
        let schemaScript = existingRouteSchema as HTMLScriptElement | null;
        if (!schemaScript) {
          schemaScript = document.createElement('script');
          schemaScript.id = 'route-structured-data';
          schemaScript.type = 'application/ld+json';
          document.head.appendChild(schemaScript);
        }
        schemaScript.textContent = JSON.stringify(routeSchemaPayload);
      } else if (existingRouteSchema) {
        existingRouteSchema.remove();
      }
    };

    handleRouteChange();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToPage = (page: string) => {
    navigateToRoute(page);
  };

  const renderActivePage = () => {
    const motionProps = {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
    };

    switch (currentPage) {
      case 'about':
        return (
          <motion.div key="about-page" {...motionProps}>
            <Hero />
            <About />
            <VerifiedCertificates />
            <FAQ />
          </motion.div>
        );
      case 'services':
        return (
          <motion.div key="services-page" {...motionProps}>
            <Services />
          </motion.div>
        );
      case 'apps':
        return (
          <motion.div key="apps-page" {...motionProps}>
            <Apps />
          </motion.div>
        );
      case 'projects':
        return (
          <motion.div key="projects-page" {...motionProps}>
            <Projects />
          </motion.div>
        );
      case 'svain-ai':
        return (
          <motion.div key="svain-ai-page" {...motionProps}>
            <SvainAiDownloadPage />
          </motion.div>
        );
      case 'project-svain-ai':
        return (
          <motion.div key="project-svain-ai-page" {...motionProps}>
            <SvainAiProjectDetailPage />
          </motion.div>
        );
      case 'books':
        return (
          <motion.div key="books-page" {...motionProps}>
            <Books />
          </motion.div>
        );
      case 'experience':
        return (
          <motion.div key="experience-page" {...motionProps}>
            <TechStack />
            <Experience />
          </motion.div>
        );
      case 'achievements':
        return (
          <motion.div key="achievements-page" {...motionProps}>
            <Achievements />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div key="contact-page" {...motionProps}>
            <Contact />
          </motion.div>
        );
      case 'not-found':
      default:
        return (
          <motion.div key="not-found-page" {...motionProps}>
            <NotFound attemptedPath={attemptedPath} />
          </motion.div>
        );
    }
  };

  return (
    <div
      id="app-root-container"
      className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col justify-between overflow-x-clip"
    >
      <Navbar />

      <main className="flex-grow pt-14">
        <AnimatePresence mode="wait">
          {renderActivePage()}
        </AnimatePresence>
      </main>

      {/* Apple-Style Minimal Footer */}
      <footer
        id="app-footer"
        className="bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] py-14 px-5 sm:px-8 z-10"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-10 border-b border-[var(--border-subtle)]">
            {/* Brand Summary */}
            <div className="md:col-span-5 space-y-3">
              <a
                href="/"
                id="footer-logo"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('/');
                }}
                className="inline-flex items-center space-x-2.5 text-[var(--text-primary)] hover:opacity-80 transition-opacity font-semibold text-sm"
                aria-label="I am Abhinav Home"
              >
                <img
                  src="/favicon.png"
                  alt="Abhinav Kumar Singh Logo"
                  loading="lazy"
                  width="24"
                  height="24"
                  className="w-6 h-6 rounded-full object-cover border border-[var(--border-subtle)]"
                />
                <span>Abhinav Kumar Singh</span>
              </a>
              <p className="text-xs text-[var(--text-secondary)] max-w-sm leading-relaxed">
                Software architecture, AI interfaces, and native Android applications crafted with restraint and precision. Read long-form engineering essays and archives on{' '}
                <a
                  href="https://blog.im-abhinav.site/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
                >
                  blog.im-abhinav.site ↗
                </a>.
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[var(--text-secondary)] pt-1">
                <a
                  href="tel:+917488157384"
                  className="hover:text-[var(--text-primary)] transition-colors font-medium"
                >
                  +91 74881 57384
                </a>
                <span aria-hidden="true">&middot;</span>
                <a
                  href="mailto:abhinavsin963@gmail.com"
                  className="hover:text-[var(--text-primary)] transition-colors font-medium break-all"
                >
                  abhinavsin963@gmail.com
                </a>
              </div>
            </div>

            {/* Clean Internal & Ecosystem Links */}
            <div className="md:col-span-4 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-[var(--text-secondary)]">
              <a href="/" onClick={(e) => { e.preventDefault(); navigateToPage('/'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'about' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Overview</a>
              <a href="/svain-ai" onClick={(e) => { e.preventDefault(); navigateToPage('/svain-ai'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'svain-ai' ? 'text-[var(--text-primary)] font-medium' : ''}`}>SVAIN AI</a>
              <a href="/services" onClick={(e) => { e.preventDefault(); navigateToPage('/services'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'services' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Services</a>
              <a href="/apps" onClick={(e) => { e.preventDefault(); navigateToPage('/apps'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'apps' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Apps</a>
              <a href="/projects" onClick={(e) => { e.preventDefault(); navigateToPage('/projects'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'projects' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Projects</a>
              <a href="/projects/svain-ai" onClick={(e) => { e.preventDefault(); navigateToPage('/projects/svain-ai'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'project-svain-ai' ? 'text-[var(--text-primary)] font-medium' : ''}`}>SVAIN AI Case Study</a>
              <a href="/books" onClick={(e) => { e.preventDefault(); navigateToPage('/books'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'books' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Books</a>
              <a href="https://blog.im-abhinav.site/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] transition-colors font-medium text-[var(--accent)]">Blog ↗</a>
              <a href="/experience" onClick={(e) => { e.preventDefault(); navigateToPage('/experience'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'experience' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Experience</a>
              <a href="/achievements" onClick={(e) => { e.preventDefault(); navigateToPage('/achievements'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'achievements' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Credentials</a>
              <a href="/contact" onClick={(e) => { e.preventDefault(); navigateToPage('/contact'); }} className={`hover:text-[var(--text-primary)] transition-colors ${currentPage === 'contact' ? 'text-[var(--text-primary)] font-medium' : ''}`}>Contact</a>
            </div>

            {/* External Destinations */}
            <div className="md:col-span-3 flex items-center md:justify-end space-x-4 text-xs text-[var(--text-secondary)]">
              <a
                id="footer-blog-link"
                href="https://blog.im-abhinav.site/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text-primary)] transition-colors font-medium text-[var(--text-primary)] inline-flex items-center gap-1"
              >
                Journal &amp; Blog ↗
              </a>
              <span>&middot;</span>
              <a
                id="footer-github-link"
                href="https://github.com/abhinavsin963"
                target="_blank"
                rel="noreferrer"
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                GitHub ↗
              </a>
            </div>
          </div>

          {/* Ecosystem Links Row */}
          <div className="py-5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3 text-[11px] text-[var(--text-tertiary)]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <a href="https://blog.im-abhinav.site/" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text-primary)] transition-colors font-medium text-[var(--accent)]">
                Engineering Journal &amp; Blog ↗
              </a>
              <span>&middot;</span>
              <a href="https://books.kotobee.com/library/#/library/book/169244" target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                From Faith to Facts
              </a>
              <span>&middot;</span>
              <a href="https://books.kotobee.com/library/#/library/book/166710" target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                Not Marks, I Wrote Code
              </a>
              <span>&middot;</span>
              <a href="/Game%20Hub2.0.apk" download className="hover:text-[var(--text-primary)] transition-colors">
                GameHub 2.0 APK
              </a>
              <span>&middot;</span>
              <a href="https://ai-zoya.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                Zoya AI ↗
              </a>
              <span>&middot;</span>
              <a href="https://erabrowser.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                Era Browser ↗
              </a>
              <span>&middot;</span>
              <a href="https://vivelink.netlify.app/" target="_blank" rel="noreferrer" className="hover:text-[var(--text-primary)] transition-colors">
                Vive Link ↗
              </a>
            </div>
          </div>

          {/* Copyright Bar */}
          <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[var(--text-tertiary)]">
            <span>&copy; {Math.max(2026, new Date().getFullYear())} Abhinav Kumar Singh. All rights reserved.</span>
            <div className="flex items-center space-x-4">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage('/');
                }}
                className="hover:text-[var(--text-primary)] transition-colors"
              >
                im-abhinav.site
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Minimal Scroll Top Pill */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            id="scroll-to-top-btn"
            onClick={scrollToTop}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="fixed bottom-6 right-6 z-40 apple-glass border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] px-3.5 py-2 rounded-full text-xs font-medium shadow-lg cursor-pointer transition-colors"
            aria-label="Scroll to Top"
          >
            &uarr; Top
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
