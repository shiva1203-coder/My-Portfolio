import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, CheckCircle2, Database, ExternalLink, Eye, Layers, X } from 'lucide-react';
import { PROJECTS_DATA } from '../data/resumeData';
import { GitHubIcon } from './SocialIcons';
import { SectionHeader } from './SectionHeader';

function ProjectVisual({ type, title }) {
  if (type === 'derma') {
    return (
      <svg
        viewBox="0 0 480 240"
        className="w-full h-full object-cover"
        role="img"
        aria-label={`${title} visual`}
      >
        <defs>
          <linearGradient id="dermaBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="50%" stopColor="#1E1B4B" />
            <stop offset="100%" stopColor="#090D16" />
          </linearGradient>
          <linearGradient id="dermaBeam" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
            <stop offset="50%" stopColor="#60A5FA" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="480" height="240" fill="url(#dermaBg)" />
        {/* Grid */}
        <g stroke="#3B82F6" strokeOpacity="0.12" strokeWidth="1">
          {[40, 80, 120, 160, 200].map((y) => (
            <line key={y} x1="0" y1={y} x2="480" y2={y} />
          ))}
          {[60, 120, 180, 240, 300, 360, 420].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="240" />
          ))}
        </g>
        {/* Dermatology Scan Reticle */}
        <circle cx="170" cy="120" r="64" fill="#3B82F6" fillOpacity="0.12" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="6 4" />
        <circle cx="170" cy="120" r="38" fill="#8B5CF6" fillOpacity="0.18" stroke="#A78BFA" strokeWidth="1.5" />
        <path d="M125 90 L125 75 L140 75 M200 75 L215 75 L215 90 M125 150 L125 165 L140 165 M200 165 L215 165 L215 150" stroke="#38BDF8" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="115" y="118" width="110" height="3" fill="url(#dermaBeam)" />
        {/* Model Pipeline Nodes */}
        <rect x="275" y="54" width="160" height="34" rx="8" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.5" />
        <text x="355" y="75" textAnchor="middle" fill="#93C5FD" fontSize="11" fontFamily="JetBrains Mono, monospace">EfficientNet-B0</text>
        <rect x="275" y="103" width="160" height="34" rx="8" fill="#0F172A" stroke="#8B5CF6" strokeOpacity="0.5" />
        <text x="355" y="124" textAnchor="middle" fill="#C4B5FD" fontSize="11" fontFamily="JetBrains Mono, monospace">HAM10000 • SCIN</text>
        <rect x="275" y="152" width="160" height="34" rx="8" fill="#0F172A" stroke="#10B981" strokeOpacity="0.5" />
        <text x="355" y="173" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">MongoDB Backend</text>
        <path d="M236 120 L275 71 M236 120 L275 120 M236 120 L275 169" stroke="#60A5FA" strokeOpacity="0.45" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 240"
      className="w-full h-full object-cover"
      role="img"
      aria-label={`${title} visual`}
    >
      <defs>
        <linearGradient id="eegBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#090D18" />
          <stop offset="50%" stopColor="#17153B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect width="480" height="240" fill="url(#eegBg)" />
      {/* EEG Signal Channels */}
      <path
        d="M24 72 L70 72 L82 54 L94 90 L106 42 L118 102 L130 62 L144 72 L200 72 L214 48 L226 96 L238 35 L252 108 L266 56 L280 72 L360 72 L374 52 L386 88 L398 72 L456 72"
        fill="none"
        stroke="url(#waveGrad)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 128 L96 128 L108 112 L120 144 L132 100 L146 156 L160 118 L174 128 L250 128 L264 108 L276 146 L290 128 L380 128 L394 114 L408 142 L420 128 L456 128"
        fill="none"
        stroke="#60A5FA"
        strokeOpacity="0.6"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 178 L120 178 L134 166 L146 190 L158 158 L172 196 L184 178 L310 178 L322 162 L334 192 L348 178 L456 178"
        fill="none"
        stroke="#A78BFA"
        strokeOpacity="0.45"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Highlight Badge */}
      <rect x="28" y="20" width="190" height="26" rx="13" fill="#0F172A" fillOpacity="0.85" stroke="#8B5CF6" strokeOpacity="0.5" />
      <text x="123" y="37" textAnchor="middle" fill="#DDD6FE" fontSize="11" fontFamily="JetBrains Mono, monospace">
        EEG • CNN Deep Learning
      </text>
    </svg>
  );
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[80] bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.22 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#0C1120] border border-slate-200 dark:border-slate-800 shadow-2xl"
        >
          <div className="relative h-52 sm:h-60 overflow-hidden rounded-t-3xl border-b border-slate-200 dark:border-slate-800">
            <ProjectVisual type={project.visualType} title={project.title} />
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-900 border border-white/15 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20">
                  {project.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <Calendar className="w-3.5 h-3.5" />
                  {project.date}
                </span>
              </div>
              <h3 id="project-modal-title" className="text-2xl font-bold text-slate-900 dark:text-white">
                {project.title}
              </h3>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                Key Implementation Highlights
              </h4>
              <ul className="space-y-2.5">
                {project.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
                  <Database className="w-3.5 h-3.5 text-violet-500" />
                  Data &amp; Inputs
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.datasets.map((ds) => (
                    <span
                      key={ds}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                    >
                      {ds}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-800">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5 mb-2.5">
                  <Layers className="w-3.5 h-3.5 text-blue-500" />
                  Technologies
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-medium bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
                System Flow
              </h4>
              <div className="space-y-2">
                {project.architecture.map((step, i) => (
                  <div
                    key={step}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/70 dark:border-slate-800 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <span className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {(project.githubUrl || project.liveUrl) && (
              <div className="pt-2 flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold glass-card hover:border-blue-500/50"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Applied AI & Deep Learning Engineering"
          subtitle="Real-world intelligent systems built with EfficientNet-B0, CNN architectures, Python, and MongoDB."
        />

        <div className="grid lg:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col justify-between hover:border-blue-500/50 hover:-translate-y-1.5 transition-all duration-300"
            >
              <div>
                {/* Project Banner Visual */}
                <div className="relative h-52 sm:h-56 overflow-hidden border-b border-slate-200/80 dark:border-slate-800">
                  <div className="w-full h-full group-hover:scale-105 transition-transform duration-500">
                    <ProjectVisual type={project.visualType} title={project.title} />
                  </div>
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/75 text-blue-300 border border-blue-500/30 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute top-4 right-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-slate-950/75 text-slate-200 border border-white/10 backdrop-blur-md">
                      <Calendar className="w-3.5 h-3.5 text-violet-400" />
                      {project.date}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 space-y-4">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <ul className="space-y-2">
                    {project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 mt-2 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-2 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 shadow-md shadow-blue-600/20 transition-all"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Details</span>
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold glass-card text-slate-700 dark:text-slate-200 hover:border-blue-500/50 transition-all"
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold glass-card text-slate-700 dark:text-slate-200 hover:border-violet-500/50 transition-all"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Demo</span>
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {activeProject && <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />}
    </section>
  );
}
