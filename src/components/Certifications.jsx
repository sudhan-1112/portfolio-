import React from 'react';
import { motion } from 'framer-motion';
import { FiAward, FiExternalLink } from 'react-icons/fi';
import { FaGraduationCap, FaCloud, FaLaptopCode, FaServer } from 'react-icons/fa';

export default function Certifications() {
  const certs = [
    {
      title: 'Software Engineering and Agile Software Development',
      issuer: 'Infosys Springboard',
      status: 'Completed',
      statusColor: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-400 border border-emerald-200/30',
      icon: <FaLaptopCode className="w-6 h-6 text-blue-500" />,
      details: 'Covers agile methodologies, version control, software development life cycle, object-oriented concepts, and software testing practices.'
    },
    {
      title: 'Introduction to Cloud Computing',
      issuer: 'Simplilearn',
      status: 'Completed',
      statusColor: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-400 border border-emerald-200/30',
      icon: <FaCloud className="w-6 h-6 text-cyan-500" />,
      details: 'Covers cloud services model (IaaS, PaaS, SaaS), cloud deployment architectures, key service providers (AWS, Azure), and security foundations.'
    },
    {
      title: 'Internet of Things (IoT)',
      issuer: 'NPTEL',
      status: 'Completed',
      statusColor: 'bg-emerald-100 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-400 border border-emerald-200/30',
      icon: <FiAward className="w-6 h-6 text-amber-500" />,
      details: 'Academically reviewed coursework on sensor interfaces, embedded systems programming, communication protocols, and industrial IoT architecture.'
    },
    {
      title: 'Certified System Administrator (CSA)',
      issuer: 'ServiceNow',
      status: 'Ongoing',
      statusColor: 'bg-amber-100 dark:bg-amber-500/15 text-amber-800 dark:text-amber-400 border border-amber-200/30',
      icon: <FaServer className="w-6 h-6 text-emerald-500" />,
      details: 'Ongoing preparation covering database structure, user administration, system tools, workflow triggers, and custom ServiceNow app generation.'
    }
  ];

  return (
    <section id="certifications" className="py-20 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Certifications & Credentials
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {certs.map((cert, index) => (
            <motion.div 
              key={index}
              className="glass-panel p-6 rounded-2xl border flex flex-col justify-between hover:shadow-lg dark:hover:shadow-none hover:border-blue-500/20 dark:hover:border-cyan-400/20 transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div>
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 shadow-xs flex items-center justify-center shrink-0">
                    {cert.icon}
                  </div>
                  <span className={`text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${cert.statusColor}`}>
                    {cert.status}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-1 leading-snug">
                  {cert.title}
                </h3>
                <p className="text-sm font-semibold text-blue-600 dark:text-cyan-400 mb-3">
                  {cert.issuer}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {cert.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
