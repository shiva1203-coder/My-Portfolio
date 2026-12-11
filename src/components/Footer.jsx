import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Download, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/resumeData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

export function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white/60 dark:bg-[#060911]/90 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-10 items-start">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-2.5">
                <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 text-white font-display font-bold text-sm">
                  {PERSONAL_INFO.initials}
                </span>
                <div>
                  <p className="font-display font-bold text-slate-900 dark:text-white">
                    {PERSONAL_INFO.name}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {PERSONAL_INFO.headline}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-xs">
                {PERSONAL_INFO.location}
              </p>
              <a
                href={PERSONAL_INFO.resumePdfPath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Resume PDF</span>
              </a>
            </div>

            {/* Quick Navigation Links */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Quick Links
              </h3>
              <ul className="grid grid-cols-2 gap-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-sm text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Connect
              </h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href={PERSONAL_INFO.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-blue-500 hover:border-blue-500/50 transition-all"
                >
                  <GitHubIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-blue-500 hover:border-blue-500/50 transition-all"
                >
                  <LinkedInIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LeetCode"
                  className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-amber-500 hover:border-amber-500/50 transition-all"
                >
                  <LeetCodeIcon className="w-5 h-5" />
                </a>
                <a
                  href={PERSONAL_INFO.emailHref}
                  aria-label="Email"
                  className="p-2.5 rounded-xl glass-card text-slate-700 dark:text-slate-200 hover:text-violet-500 hover:border-violet-500/50 transition-all"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 pb-8 sm:pb-0 sm:pr-16 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
            <p>&copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.</p>
            <p className="font-mono">
              Built with React, Tailwind CSS &amp; Framer Motion
            </p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 12 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            className="fixed bottom-6 right-6 z-40 p-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/30 hover:scale-105 transition-transform"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
