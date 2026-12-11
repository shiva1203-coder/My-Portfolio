import { motion } from 'framer-motion';
import { ArrowRight, Download, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './SocialIcons';

export function Hero() {
  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-72px)] flex items-center py-16 sm:py-24 overflow-hidden"
    >
      {/* Background ambient gradients & grid */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-70 dark:opacity-100" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-blue-600/20 dark:bg-blue-600/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 w-[28rem] h-[28rem] rounded-full bg-violet-600/20 dark:bg-violet-600/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-700 dark:text-blue-300 text-xs sm:text-sm font-medium">
              <Sparkles className="w-3.5 h-3.5 text-violet-500" />
              <span>Open to Software Developer Opportunities</span>
              <span className="hidden sm:inline text-slate-400">•</span>
              <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300">
                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <div className="space-y-3">
              <p className="text-sm sm:text-base font-mono font-medium text-blue-600 dark:text-blue-400 tracking-wide">
                Hello, I&apos;m
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                <span className="gradient-text">{PERSONAL_INFO.name}</span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl font-medium text-slate-700 dark:text-slate-200 leading-snug">
                {PERSONAL_INFO.roles.join(' | ')}
              </p>
            </div>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={PERSONAL_INFO.resumePdfPath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-lg shadow-blue-600/25 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm sm:text-base glass-card text-slate-800 dark:text-white hover:border-blue-500/60 hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4 text-blue-500" />
              </button>
            </div>

            {/* Social Profiles + Portfolio URL */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 transition-all"
              >
                <GitHubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-500/50 transition-all"
              >
                <LinkedInIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.socials.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LeetCode Profile"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl glass-card text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-500/50 transition-all"
              >
                <LeetCodeIcon className="w-4 h-4" />
                <span>LeetCode</span>
              </a>

              <a
                href={PERSONAL_INFO.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-mono text-slate-500 dark:text-slate-400 hover:text-violet-500 dark:hover:text-violet-400 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>{PERSONAL_INFO.portfolioDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Profile Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              {/* Glow ring */}
              <div
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-600/40 via-indigo-500/30 to-violet-600/40 blur-xl opacity-70"
                aria-hidden="true"
              />

              <div className="relative glass-card rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center overflow-hidden">
                {/* Profile Portrait Photo */}
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1 bg-gradient-to-tr from-blue-500 via-indigo-500 to-violet-500 shadow-glow">
                  <div className="w-full h-full rounded-full bg-slate-900 dark:bg-[#080B14] relative overflow-hidden">
                    <img
                      src={PERSONAL_INFO.profileImagePath}
                      alt={`${PERSONAL_INFO.name} profile portrait`}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Profile Metadata */}
                <div className="mt-6 space-y-1.5">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white font-display">
                    {PERSONAL_INFO.name}
                  </h2>
                  <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                    {PERSONAL_INFO.headline}
                  </p>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                    B.E. CSE • Batch of {PERSONAL_INFO.graduationYear}
                  </p>
                </div>

                {/* Focus Pills */}
                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {['Python', 'React JS', 'Deep Learning', 'Figma'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
