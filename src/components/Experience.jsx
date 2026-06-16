import React from 'react';
import { motion } from 'framer-motion';
import { FiBriefcase, FiCalendar, FiCheckCircle } from 'react-icons/fi';

export default function Experience() {
  const internships = [
    {
      role: 'Project Intern',
      company: 'IDIGISOFT Technologies',
      duration: 'Summer Internship',
      points: [
        'Participated in project-based internship activities focused on software development paradigms.',
        'Collaborated with teams to analyze design requisites and implementation plans.',
        'Improved technical communication, collaboration, and agile teamwork skills.',
        'Familiarized with industry code standards, debugging procedures, and testing flows.'
      ],
      color: 'from-blue-600/10 to-indigo-600/10 dark:from-cyan-400/5 dark:to-blue-500/5',
      borderColor: 'hover:border-blue-500/30 dark:hover:border-cyan-400/30'
    },
    {
      role: 'Data Analytics Intern',
      company: 'Pantech E-Learning',
      duration: 'Training Internship',
      points: [
        'Learned fundamental metrics of data analytics, including collection and preprocessing.',
        'Worked on data handling practices, tabular manipulation, and visual reporting techniques.',
        'Developed algorithms and scripts for parsing dataset records to extract trends.',
        'Gained hands-on knowledge in database querying, structures, and analytics tools.'
      ],
      color: 'from-indigo-600/10 to-purple-600/10 dark:from-indigo-500/5 dark:to-purple-500/5',
      borderColor: 'hover:border-indigo-500/30 dark:hover:border-purple-400/30'
    }
  ];

  return (
    <section id="experience" className="py-20 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Internship Experience
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {internships.map((internship, index) => (
            <motion.div 
              key={index}
              className={`glass-panel p-8 rounded-2xl border transition-all duration-300 bg-gradient-to-br ${internship.color} ${internship.borderColor}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 text-blue-600 dark:text-cyan-400 shadow-sm">
                    <FiBriefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-800 dark:text-white leading-tight">
                      {internship.role}
                    </h3>
                    <p className="text-base font-semibold text-slate-500 dark:text-slate-400">
                      {internship.company}
                    </p>
                  </div>
                </div>

                <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/50 dark:bg-slate-900/40 text-slate-600 dark:text-slate-300 border border-slate-200/40 dark:border-slate-800/40 shadow-xs">
                  <FiCalendar className="w-3.5 h-3.5" />
                  {internship.duration}
                </span>
              </div>

              <ul className="space-y-3.5">
                {internship.points.map((point, ptIndex) => (
                  <li key={ptIndex} className="flex items-start gap-3 text-slate-600 dark:text-slate-400 leading-relaxed text-sm">
                    <FiCheckCircle className="w-4 h-4 text-emerald-500 mt-1 shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
