import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, Building2, Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA } from '../data/resumeData';
import { SectionHeader } from './SectionHeader';

function AnimatedNumber({ target, decimals = 0, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frameId;
    const duration = 1100;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(target * eased);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {displayValue.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function CircularProgress({ percentage, displayLabel, accent = 'blue' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const radius = 46;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (percentage / 100) * circumference;

  const gradientId = accent === 'violet' ? 'eduGradViolet' : 'eduGradBlue';

  return (
    <div ref={ref} className="relative w-32 h-32 flex items-center justify-center shrink-0">
      <svg className="w-32 h-32 -rotate-90" viewBox="0 0 112 112" role="img" aria-label={`${displayLabel} score indicator`}>
        <defs>
          <linearGradient id="eduGradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
          <linearGradient id="eduGradViolet" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-slate-800"
        />

        <motion.circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: isInView ? targetOffset : circumference }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-bold font-display text-slate-900 dark:text-white">
          <AnimatedNumber
            target={percentage}
            decimals={Number.isInteger(percentage) ? 0 : 1}
            suffix="%"
          />
        </span>
        <span className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-medium">
          Score
        </span>
      </div>
    </div>
  );
}

export function Education() {
  const { higherEducation, schoolEducation } = EDUCATION_DATA;

  return (
    <section id="education" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background & Qualifications"
          subtitle="Complete academic record across undergraduate engineering and higher secondary schooling."
        />

        {/* Highlighted Bachelor Degree + CGPA Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-3xl p-[1px] bg-gradient-to-r from-blue-500/60 via-indigo-500/60 to-violet-500/60 shadow-glow mb-8"
        >
          <div className="rounded-[23px] bg-white/95 dark:bg-[#0C1120]/95 backdrop-blur-xl p-6 sm:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider">
                <GraduationCap className="w-4 h-4" />
                <span>Undergraduate Degree</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                {higherEducation.degree}
              </h3>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-blue-500 shrink-0" />
                  <span>{higherEducation.institution}</span>
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-sm">
                  <Calendar className="w-4 h-4 text-violet-500 shrink-0" />
                  <span>{higherEducation.duration}</span>
                </span>
              </div>
            </div>

            {/* Dedicated Animated CGPA Display (never converted to percentage) */}
            <div className="glass-card rounded-2xl p-6 sm:min-w-[240px] flex flex-col items-center lg:items-end text-center lg:text-right border-blue-500/30">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-violet-600 dark:text-violet-400">
                <Award className="w-4 h-4" />
                <span>Current CGPA</span>
              </div>
              <div className="mt-2 text-4xl sm:text-5xl font-bold font-display gradient-text">
                <AnimatedNumber target={higherEducation.cgpa} decimals={2} />
              </div>
              <p className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400">
                CGPA: {higherEducation.cgpa} (10.0 Scale)
              </p>

              <div className="mt-4 w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(higherEducation.cgpa / 10) * 100}%` }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* HSC & SSLC Cards with Animated Circular Progress Indicators */}
        <div className="grid md:grid-cols-2 gap-6">
          {schoolEducation.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row items-center gap-6 hover:border-blue-500/40 transition-all"
            >
              <CircularProgress
                percentage={item.percentage}
                displayLabel={item.percentageDisplay}
                accent={item.accent}
              />

              <div className="flex-1 text-center sm:text-left space-y-2.5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800/80 text-xs font-mono font-medium text-slate-700 dark:text-slate-300">
                  <Calendar className="w-3.5 h-3.5 text-blue-500" />
                  <span>Year: {item.year}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug">
                  {item.qualification}
                </h3>

                <p className="text-sm text-slate-600 dark:text-slate-300 flex items-center justify-center sm:justify-start gap-2">
                  <Building2 className="w-4 h-4 text-violet-500 shrink-0" />
                  <span>{item.institution}</span>
                </p>

                <p className="text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
                  Percentage: {item.percentageDisplay}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
