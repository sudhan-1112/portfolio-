import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen } from 'react-icons/fi';

export default function Education() {
  const educationData = [
    {
      degree: 'B.E. Computer Science and Engineering',
      school: 'Karpagam Academy of Higher Education, Coimbatore',
      period: '2023 – 2027',
      metricLabel: 'CGPA',
      metricValue: '7.91',
      details: 'Focusing on core Computer Science subjects including Data Structures, Database Systems, Computer Networks, and Software Engineering.',
    },
    {
      degree: 'Higher Secondary Education (HSC)',
      school: 'Tagore Matric Higher Secondary School, Tamil Nadu',
      period: 'Completed 2023',
      metricLabel: 'Percentage',
      metricValue: '90.3%',
      details: 'Studied Physics, Chemistry, Mathematics, and Computer Science subjects.',
    },
    {
      degree: 'Secondary School Education (SSLC)',
      school: 'Tagore Matric Higher Secondary School, Tamil Nadu',
      period: 'Completed 2021',
      metricLabel: 'Status',
      metricValue: 'First Class',
      details: 'Acquired foundational academic concepts in general science, social science, and languages.',
    },
  ];

  return (
    <section id="education" className="py-20 bg-transparent relative">
      {/* Background soft light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 dark:bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Education Timeline
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 mx-auto rounded-full"
          />
        </div>

        {/* Timeline container */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-32">
          {educationData.map((item, index) => (
            <motion.div 
              key={index} 
              className="mb-12 last:mb-0 relative pl-8 md:pl-12"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Timeline dot */}
              <div className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-white dark:bg-slate-900 border-2 border-blue-600 dark:border-cyan-400 flex items-center justify-center text-blue-600 dark:text-cyan-400 shadow-md">
                <FiBookOpen className="w-4 h-4" />
              </div>

              {/* Side date indicator for larger displays */}
              <div className="hidden md:block absolute -left-[140px] top-2.5 w-28 text-right font-medium text-slate-500 dark:text-slate-400 text-sm">
                {item.period}
              </div>

              {/* Card content */}
              <div className="glass-panel p-6 rounded-2xl border hover:border-blue-500/35 dark:hover:border-cyan-400/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                  <div>
                    <span className="block md:hidden text-xs font-semibold text-blue-650 dark:text-cyan-400 mb-1">
                      {item.period}
                    </span>
                    <h3 className="text-xl font-bold text-slate-800 dark:text-white">
                      {item.degree}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                      {item.school}
                    </p>
                  </div>
                  
                  <div className="inline-block px-3 py-1.5 bg-blue-50 dark:bg-slate-800 text-blue-800 dark:text-cyan-400 border border-blue-100 dark:border-slate-700/60 rounded-xl text-center self-start">
                    <span className="block text-[10px] uppercase font-bold text-slate-400">{item.metricLabel}</span>
                    <span className="text-sm font-extrabold">{item.metricValue}</span>
                  </div>
                </div>
                
                <p className="text-sm text-slate-600 dark:text-slate-350 leading-relaxed">
                  {item.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
