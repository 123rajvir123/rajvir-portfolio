import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import AmbientBackground from './components/AmbientBackground.jsx';
import CursorGlow from './components/CursorGlow.jsx';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import Loader from './components/Loader.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import ToastViewport from './components/ToastViewport.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { useLockBodyScroll } from './hooks/useLockBodyScroll.js';

function Portfolio() {
  const [booting, setBooting] = useState(true);

  useLockBodyScroll(booting);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = window.setTimeout(() => setBooting(false), reduceMotion ? 220 : 680);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{booting ? <Loader key="loader" /> : null}</AnimatePresence>

      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>

      <AmbientBackground />
      <CursorGlow />
      <div className="noise-layer" aria-hidden="true" />

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
      <ToastViewport />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Portfolio />
      </ToastProvider>
    </ThemeProvider>
  );
}
