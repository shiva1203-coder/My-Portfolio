import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Code2, Database, Globe, Layers, Palette } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/resumeData';
import { SectionHeader } from './SectionHeader';

const ICON_MAP = {
  code: Code2,
  globe: Globe,
  database: Database,
  brain: Brain,
  palette: Palette,
  layers: Layers,
};

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Core Technologies & Design Stack"
          subtitle="Hands-on skills spanning software development, machine learning models, databases, and UI/UX tooling."
        />

        {/* Interactive Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist" aria-label="Skill category filters">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20'
                : 'glass-card text-slate-600 dark:text-slate-300 hover:border-blue-500/40'
            }`}
          >
            All Categories ({SKILL_CATEGORIES.length})
          </button>

          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-md shadow-blue-600/20'
                  : 'glass-card text-slate-600 dark:text-slate-300 hover:border-blue-500/40'
              }`}
            >
              {cat.category}
            </button>
          ))}
        </div>

        {/* Category Cards Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCategories.map((category, catIdx) => {
            const Icon = ICON_MAP[category.iconKey] || Code2;
            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: catIdx * 0.06 }}
                className="glass-card rounded-3xl p-6 sm:p-7 hover:border-blue-500/40 hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${category.accent} p-[1px] shadow-sm`}
                      >
                        <div className="w-full h-full rounded-[15px] bg-white dark:bg-[#0B101E] flex items-center justify-center">
                          <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {category.category}
                      </h3>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                      {category.skills.length}
                    </span>
                  </div>

                  {/* Individual Animated Progress Bars (no invented numerical ratings) */}
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIdx) => (
                      <div key={skill} className="group">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-500 dark:group-hover:text-blue-400 transition-colors">
                            {skill}
                          </span>
                          <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500 opacity-75 group-hover:scale-125 transition-transform" />
                        </div>
                        <div className="h-2 w-full rounded-full bg-slate-200/80 dark:bg-slate-800/90 overflow-hidden">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                              duration: 0.85,
                              delay: 0.1 + skillIdx * 0.08,
                              ease: 'easeOut',
                            }}
                            style={{ transformOrigin: 'left' }}
                            className={`h-full w-full rounded-full bg-gradient-to-r ${category.accent} opacity-85 group-hover:opacity-100 transition-opacity`}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
