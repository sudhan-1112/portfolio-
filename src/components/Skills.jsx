import React from 'react';
import { motion } from 'framer-motion';
import { FaJava, FaPython, FaHtml5, FaCss3Alt, FaJs, FaDatabase, FaChartBar, FaBrain, FaComments, FaCode } from 'react-icons/fa';
import { SiCplusplus, SiMysql } from 'react-icons/si';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Java', level: 85, icon: <FaJava className="w-6 h-6 text-red-500" /> },
        { name: 'Python (Basic)', level: 60, icon: <FaPython className="w-6 h-6 text-blue-500" /> },
        { name: 'C++ (Basic)', level: 55, icon: <SiCplusplus className="w-6 h-6 text-sky-600" /> },
      ],
    },
    {
      title: 'Web Development',
      skills: [
        { name: 'HTML5', level: 90, icon: <FaHtml5 className="w-6 h-6 text-orange-500" /> },
        { name: 'CSS3', level: 85, icon: <FaCss3Alt className="w-6 h-6 text-blue-600" /> },
        { name: 'JavaScript', level: 80, icon: <FaJs className="w-6 h-6 text-yellow-500" /> },
      ],
    },
    {
      title: 'Databases & Cloud',
      skills: [
        { name: 'MySQL', level: 75, icon: <SiMysql className="w-8 h-8 text-blue-600" /> },
        { name: 'Cloud Basics', level: 65, icon: <FaDatabase className="w-6 h-6 text-indigo-500" /> },
      ],
    },
    {
      title: 'Other Key Skills',
      skills: [
        { name: 'Data Analytics', level: 80, icon: <FaChartBar className="w-6 h-6 text-teal-500" /> },
        { name: 'Problem Solving', level: 85, icon: <FaBrain className="w-6 h-6 text-purple-500" /> },
        { name: 'Communication', level: 90, icon: <FaComments className="w-6 h-6 text-emerald-500" /> },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Skills & Competencies
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              className="glass-panel p-8 rounded-2xl border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: catIndex * 0.1 }}
            >
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6 border-b border-slate-200/50 dark:border-slate-800 pb-3">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="p-1 rounded bg-slate-100/50 dark:bg-slate-800/50 flex items-center justify-center">
                          {skill.icon}
                        </div>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-blue-600 dark:text-cyan-400">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar Track */}
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
