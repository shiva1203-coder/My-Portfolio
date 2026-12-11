import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES_DATA } from '../data/resumeData';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Internship Experience & Industry Practice"
          subtitle="Hands-on industry internships across UI/UX product design and applied artificial intelligence."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Vertical Animated Timeline Line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{ transformOrigin: 'top' }}
            className="absolute left-[11px] sm:left-[19px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-violet-500"
            aria-hidden="true"
          />

          <div className="space-y-8">
            {EXPERIENCES_DATA.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  className="absolute -left-[22px] sm:-left-[30px] top-7 w-5 h-5 rounded-full bg-white dark:bg-[#080B14] border-4 border-blue-500 shadow-md shadow-blue-500/30"
                  aria-hidden="true"
                />

                <div className="glass-card rounded-3xl p-6 sm:p-8 hover:border-blue-500/45 transition-all">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div className="space-y-1.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-600 dark:text-violet-300 border border-violet-500/20">
                        <Briefcase className="w-3.5 h-3.5" />
                        {exp.badge}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white pt-1">
                        {exp.role} <span className="text-blue-600 dark:text-blue-400">– {exp.company}</span>
                      </h3>
                    </div>

                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-xs sm:text-sm font-mono text-slate-700 dark:text-slate-300">
                      <Calendar className="w-4 h-4 text-blue-500" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/70">
                    {exp.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-lg text-xs font-medium bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
