import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import LogoMark from './LogoMark.jsx';
import ThemeToggle from './ThemeToggle.jsx';
import SocialLinks from './SocialLinks.jsx';
import { navLinks, portfolio } from '../data/portfolio.js';
import { useActiveSection } from '../hooks/useActiveSection.js';
import { useLockBodyScroll } from '../hooks/useLockBodyScroll.js';
import { EASE_OUT } from '../utils/motion.js';

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'journey', 'achievements', 'contact'];
const NAV_HIGHLIGHT_MAP = { achievements: 'journey' };

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function MobileMenu({ open, onClose, activeId, panelRef }) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          className="mobile-menu lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.22 } }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
        >
          <div className="site-container mobile-menu__panel">
            <motion.p
              className="mobile-menu__label"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06, duration: 0.4, ease: EASE_OUT }}
            >
              Navigate
            </motion.p>
            <nav aria-label="Mobile primary">
              <ul className="mobile-menu__links">
                {navLinks.map((link, index) => {
                  const isActive = activeId === link.id;
                  return (
                    <motion.li
                      key={link.id}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.07 + index * 0.045, duration: 0.4, ease: EASE_OUT }}
                    >
                      <a
                        href={`#${link.id}`}
                        className={`mobile-menu__link ${isActive ? 'is-active' : ''}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={onClose}
                      >
                        <span className="mobile-menu__link-left">
                          <span className="mobile-menu__index">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          {link.label}
                        </span>
                        <ArrowUpRight className="mobile-menu__arrow" size={22} aria-hidden="true" />
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              className="mobile-menu__footer"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.36, duration: 0.45, ease: EASE_OUT }}
            >
              <span className="mobile-menu__badge">
                <span className="status-dot" aria-hidden="true" />
                {portfolio.availability}
              </span>
              <div className="flex items-center justify-between gap-4">
                <SocialLinks size="lg" />
                <a href="#contact" className="btn btn--primary btn--sm" onClick={onClose}>
                  Let&apos;s talk
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuPanelRef = useRef(null);
  const menuButtonRef = useRef(null);

  const activeSection = useActiveSection(SECTION_IDS);
  const activeNav = NAV_HIGHLIGHT_MAP[activeSection] || activeSection;

  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useLockBodyScroll(menuOpen);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  // Escape close, focus trap, initial focus, and auto-close when reaching desktop width.
  useEffect(() => {
    if (!menuOpen) return undefined;

    const panel = menuPanelRef.current;
    const focusTimer = window.setTimeout(() => {
      const firstLink = panel?.querySelector(FOCUSABLE);
      firstLink?.focus({ preventScroll: true });
    }, 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        menuButtonRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== 'Tab' || !panel) return;

      const nodes = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null,
      );
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia('(min-width: 1024px)');
    const handleBreakpoint = (event) => {
      if (event.matches) setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleBreakpoint);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, [menuOpen]);

  const handleMenuToggle = () => {
    setMenuOpen((previous) => {
      if (previous) menuButtonRef.current?.focus({ preventScroll: true });
      return !previous;
    });
  };

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progressScale }} aria-hidden="true" />

      <motion.header
        className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT }}
      >
        <div className="site-container">
          <nav className="nav-shell" aria-label="Primary navigation">
            <a href="#home" className="brand">
              <LogoMark className="brand__mark" />
              <span className="brand__name">
                Rajvir<em>.</em>
              </span>
              <span className="brand__tag hidden sm:inline-flex">Portfolio</span>
              <span className="sr-only">— back to top</span>
            </a>

            <ul className="nav-links hidden lg:flex">
              {navLinks.map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="nav-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32, mass: 0.7 }}
                        />
                      ) : null}
                      <span className="relative z-[1]">{link.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="nav-shell__actions">
              <ThemeToggle />
              <a href="#contact" className="nav-cta hidden md:inline-flex">
                Let&apos;s talk
                <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                className="nav-menu-btn lg:hidden"
                onClick={handleMenuToggle}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
              >
                {menuOpen ? (
                  <X size={19} strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Menu size={19} strokeWidth={2} aria-hidden="true" />
                )}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={closeMenu} activeId={activeNav} panelRef={menuPanelRef} />
    </>
  );
}
