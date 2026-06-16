import React from 'react';
import { motion } from 'framer-motion';
import { FiMessageSquare, FiVolume2, FiCpu, FiUsers, FiAward, FiMusic, FiZap, FiDribbble, FiActivity } from 'react-icons/fi';

export default function SoftSkills() {
  const softSkills = [
    { name: 'Communication', desc: 'Conveying technical terms clearly to diverse stakeholders.', icon: <FiMessageSquare className="w-5 h-5 text-blue-500" /> },
    { name: 'Active Listening', desc: 'Understanding requirements thoroughly before implementation.', icon: <FiVolume2 className="w-5 h-5 text-emerald-500" /> },
    { name: 'Problem Solving', desc: 'Structuring algorithmic pathways to resolve bottlenecks.', icon: <FiCpu className="w-5 h-5 text-indigo-500" /> },
    { name: 'Team Collaboration', desc: 'Fostering shared vision and cooperation in sprints.', icon: <FiUsers className="w-5 h-5 text-purple-500" /> },
    { name: 'Leadership', desc: 'Mentoring peers and organizing structured delivery pipelines.', icon: <FiAward className="w-5 h-5 text-amber-500" /> }
  ];

  const hobbies = [
    { name: 'Sports', desc: 'Team sports and strategic games.', icon: <FiDribbble className="w-5 h-5 text-orange-500" /> },
    { name: 'Physical Activities', desc: 'Gym sessions and physical endurance routines.', icon: <FiActivity className="w-5 h-5 text-rose-500" /> },
    { name: 'Listening to Music', desc: 'Lo-Fi tracks during deep-focus coding sessions.', icon: <FiMusic className="w-5 h-5 text-pink-500" /> },
    { name: 'Learning New Tech', desc: 'Exploring recent LLMs, cloud engines, and frameworks.', icon: <FiZap className="w-5 h-5 text-yellow-500" /> }
  ];

  return (
    <section id="soft-skills" className="py-20 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="w-1.5 h-6 rounded-full bg-blue-600 dark:bg-cyan-400" />
              Core Interpersonal Skills
            </h3>
            
            <div className="space-y-4">
              {softSkills.map((skill, index) => (
                <div key={index} className="glass-panel p-5 rounded-xl border flex gap-4 hover:border-blue-500/20 dark:hover:border-cyan-400/20 transition-all duration-300">
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-xs h-fit shrink-0">
                    {skill.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white mb-0.5">
                      {skill.name}
                    </h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {skill.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Hobbies & Interests */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-8 flex items-center gap-3">
              <span className="w-1.5 h-6 rounded-full bg-indigo-600 dark:bg-purple-400" />
              Hobbies & Interests
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hobbies.map((hobby, index) => (
                <div key={index} className="glass-panel p-5 rounded-xl border flex flex-col justify-between hover:border-indigo-500/20 dark:hover:border-purple-400/20 transition-all duration-300">
                  <div className="p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 shadow-xs w-fit mb-4 shrink-0">
                    {hobby.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-white mb-1">
                      {hobby.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {hobby.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
