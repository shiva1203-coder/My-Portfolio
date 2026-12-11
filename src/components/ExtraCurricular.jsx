import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { EXTRA_CURRICULAR_DATA } from '../data/resumeData';
import { FootballIcon } from './SocialIcons';
import { SectionHeader } from './SectionHeader';

export function ExtraCurricular() {
  return (
    <section id="activities" className="py-16 sm:py-20 relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Extra-Curricular Activities"
          title="Beyond Code & Engineering"
          subtitle="Teamwork, discipline, and competitive energy carried from the field into software engineering."
        />

        <div className="grid sm:grid-cols-2 gap-6">
          {EXTRA_CURRICULAR_DATA.map((item, idx) => {
            const isFootball = item.id === 'football';
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="glass-card rounded-3xl p-6 sm:p-7 flex items-start gap-5 hover:border-blue-500/45 hover:-translate-y-1 transition-all"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 text-white flex items-center justify-center shrink-0 shadow-md shadow-blue-600/20">
                  {isFootball ? <FootballIcon className="w-7 h-7" /> : <Trophy className="w-7 h-7" />}
                </div>

                <div className="space-y-2">
                  <span className="inline-block text-xs font-mono uppercase tracking-wider text-blue-600 dark:text-blue-400">
                    {item.tag}
                  </span>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{item.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
