import { motion } from 'framer-motion';
import { Calendar, Globe, GraduationCap, MapPin, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/resumeData';
import { SectionHeader } from './SectionHeader';

const PERSONAL_CARDS = [
  {
    label: 'Full Name',
    value: PERSONAL_INFO.name,
    icon: User,
  },
  {
    label: 'Location',
    value: PERSONAL_INFO.location,
    icon: MapPin,
  },
  {
    label: 'Degree',
    value: PERSONAL_INFO.degree,
    icon: GraduationCap,
  },
  {
    label: 'Graduation Year',
    value: PERSONAL_INFO.graduationYear,
    icon: Calendar,
  },
];

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title="Engineering Intelligent & Human-Centered Software"
          subtitle="Bridging full-stack web engineering, deep learning research, and UI/UX design."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Professional Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden"
          >
            <div
              className="pointer-events-none absolute -top-20 -right-20 w-56 h-56 rounded-full bg-gradient-to-br from-blue-500/15 to-violet-500/15 blur-2xl"
              aria-hidden="true"
            />
            <div className="relative space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-600 dark:text-violet-400">
                <span className="w-6 h-0.5 bg-gradient-to-r from-blue-500 to-violet-500 rounded-full" />
                Professional Summary
              </div>

              <p className="text-lg sm:text-xl text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                {PERSONAL_INFO.professionalSummary}
              </p>

              <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={PERSONAL_INFO.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  <Globe className="w-4 h-4" />
                  <span>{PERSONAL_INFO.portfolioDisplay}</span>
                </a>
                <span className="text-slate-400">•</span>
                <a
                  href={PERSONAL_INFO.emailHref}
                  className="text-slate-600 dark:text-slate-300 hover:text-violet-500 transition-colors font-mono text-xs sm:text-sm"
                >
                  {PERSONAL_INFO.email}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Personal Info Grid */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 grid sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            {PERSONAL_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="glass-card rounded-2xl p-4 sm:p-5 flex items-start gap-4 hover:border-blue-500/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 border border-blue-500/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {card.label}
                    </p>
                    <p className="mt-0.5 text-sm sm:text-base font-semibold text-slate-900 dark:text-white leading-snug">
                      {card.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
