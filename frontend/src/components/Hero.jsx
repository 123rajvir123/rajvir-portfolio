import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import HeroVisual from './HeroVisual.jsx';
import SocialLinks from './SocialLinks.jsx';
import { portfolio } from '../data/portfolio.js';
import { useToast } from '../context/ToastContext.jsx';
import { EASE_OUT } from '../utils/motion.js';

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const { addToast } = useToast();
  const roles = portfolio.heroRoles;
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || roles.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setRoleIndex((index) => (index + 1) % roles.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion, roles.length]);

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.09, delayChildren: reduceMotion ? 0 : 0.35 },
    },
  };
  const item = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0.2 : 0.75, ease: EASE_OUT },
    },
  };

  const resumeHref = portfolio.resume.url?.trim();
  const resumeDownloadName = portfolio.resume.isPlaceholder
    ? 'Rajvir-Kaur-Resume-Placeholder.pdf'
    : 'Rajvir-Kaur-Resume.pdf';

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__bg-orb" />
      </div>

      <div className="site-container">
        <div className="hero__inner">
          <motion.div
            className="hero__content"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={item}>
              <span className="hero__badge">
                <span className="status-dot" aria-hidden="true" />
                {portfolio.availability}
              </span>
            </motion.div>

            <motion.h1 id="hero-title" className="hero__title" variants={item}>
              <span className="hero__title-line">Hi, I&apos;m</span>{' '}
              <span className="hero__title-line">
                <span className="hero__title-name">Rajvir Kaur.</span>
              </span>
            </motion.h1>

            <motion.div className="hero__role" variants={item}>
              <span className="hero__role-label">Building as</span>
              <span className="hero__role-window">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={roles[roleIndex]}
                    className="hero__role-text"
                    initial={{ y: reduceMotion ? 0 : 13 }}
                    animate={{ y: 0 }}
                    exit={{ y: reduceMotion ? 0 : -13 }}
                    transition={{ duration: reduceMotion ? 0.1 : 0.32, ease: EASE_OUT }}
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="hero__role-caret" aria-hidden="true" />
              </span>
            </motion.div>

            <motion.p className="hero__intro" variants={item}>
              {portfolio.intro}
            </motion.p>

            <motion.div className="hero__actions" variants={item}>
              <a href="#projects" className="btn btn--primary btn--lg group">
                Explore My Work
                <ArrowDown
                  size={17}
                  strokeWidth={2.2}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>

              {resumeHref ? (
                <a
                  href={resumeHref}
                  download={resumeDownloadName}
                  className="btn btn--secondary btn--lg"
                  title={
                    portfolio.resume.isPlaceholder
                      ? 'Placeholder resume — replace it with your final resume'
                      : 'Download resume (PDF)'
                  }
                >
                  <Download size={17} strokeWidth={2.1} aria-hidden="true" />
                  {portfolio.resume.label}
                </a>
              ) : (
                <button
                  type="button"
                  className="btn btn--secondary btn--lg"
                  onClick={() =>
                    addToast(
                      "Resume link isn't configured yet. Add your resume URL in src/data/portfolio.js.",
                      { type: 'info', duration: 5200 },
                    )
                  }
                >
                  <Download size={17} strokeWidth={2.1} aria-hidden="true" />
                  {portfolio.resume.label}
                </button>
              )}
            </motion.div>

            <motion.div className="hero__socials" variants={item}>
              <span className="hero__socials-label">Find me on</span>
              <span className="hero__socials-line" aria-hidden="true" />
              <SocialLinks />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0.2 : 1.05, delay: reduceMotion ? 0 : 0.35, ease: EASE_OUT }}
          >
            <HeroVisual />
          </motion.div>
        </div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to explore — go to the About section">
        <span className="hero__scroll-mouse" aria-hidden="true">
          <span className="hero__scroll-wheel" />
        </span>
        <span>Scroll to explore</span>
        <span className="hero__scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
}
