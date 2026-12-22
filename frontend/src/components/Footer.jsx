import { ArrowUp, Mail } from 'lucide-react';
import { useReducedMotion } from 'framer-motion';
import LogoMark from './LogoMark.jsx';
import SocialLinks from './SocialLinks.jsx';
import { navLinks, portfolio } from '../data/portfolio.js';
import { useToast } from '../context/ToastContext.jsx';
import { hasEmail, notifyNotConfigured, scrollToTop } from '../utils/links.js';

export default function Footer() {
  const year = new Date().getFullYear();
  const { addToast } = useToast();
  const reduceMotion = useReducedMotion();
  const { contactDetails } = portfolio;
  const emailConfigured = hasEmail(contactDetails.email);

  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="site-container">
        <div className="footer-card glass-panel">
          <span className="footer-watermark" aria-hidden="true">
            RK
          </span>
          <span className="footer-card__beam" aria-hidden="true" />

          <div className="footer-grid">
            <div className="footer-brand">
              <a href="#home" className="brand footer-brand__logo">
                <LogoMark className="brand__mark" />
                <span className="brand__name">
                  Rajvir<em>.</em>
                </span>
                <span className="brand__tag">Portfolio</span>
                <span className="sr-only">— back to top</span>
              </a>
              <h2 id="footer-title" className="footer-brand__tagline">
                Building thoughtful full-stack experiences with the MERN stack, Python, and
                data-driven ideas.
              </h2>
              <p className="footer-brand__role">{portfolio.role}</p>
              <div className="footer-socials">
                <span className="footer-col__title">Elsewhere</span>
                <SocialLinks />
              </div>
            </div>

            <nav className="footer-col footer-nav" aria-label="Footer navigation">
              <span className="footer-col__title">Explore</span>
              <ul className="footer-nav__list">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a href={`#${link.id}`} className="footer-nav__link">
                      <span className="footer-nav__dot" aria-hidden="true" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="footer-col footer-contact">
              <span className="footer-col__title">Get in touch</span>
              <p className="footer-contact__text">
                Have an internship, a project idea, or a role in mind? My inbox is always open.
              </p>

              {emailConfigured ? (
                <a
                  href={`mailto:${contactDetails.email.trim()}`}
                  className="footer-email"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>{contactDetails.email.trim()}</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="footer-email footer-email--pending"
                  onClick={() => notifyNotConfigured(addToast, 'Email address')}
                  title="Add your email in src/data/portfolio.js"
                >
                  <Mail size={15} aria-hidden="true" />
                  <span>Email address to be added</span>
                  <span className="sr-only"> — not configured yet. Activate for details.</span>
                </button>
              )}

              <a href="#contact" className="footer-contact__link">
                Go to contact form
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="footer-bottom__copy">
              © {year} {portfolio.name}. All rights reserved.
            </p>
            <p className="footer-bottom__built">
              Built with React, Node.js, Express &amp; MongoDB
            </p>
            <button
              type="button"
              className="footer-top-btn"
              onClick={() => scrollToTop(Boolean(reduceMotion))}
              aria-label="Back to top of page"
            >
              Back to top
              <ArrowUp size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

