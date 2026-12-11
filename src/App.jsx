import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { NAV_ITEMS } from './data/resumeData';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { ExtraCurricular } from './components/ExtraCurricular';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'dark';
    return localStorage.getItem('sg-portfolio-theme') || 'dark';
  });
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('sg-portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const handleScrollSpy = () => {
      const scrollY = window.scrollY + 140;
      let current = 'home';

      for (const el of elements) {
        if (el.offsetTop <= scrollY) {
          current = el.id;
        }
      }

      // Highlight Contact when scrolled to the very bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    handleScrollSpy();
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#080B14] dark:text-slate-100 transition-colors duration-300">
        <CustomCursor />
        <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Experience />
          <Certifications />
          <ExtraCurricular />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
