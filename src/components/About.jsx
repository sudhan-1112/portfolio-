import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function About() {
  const infoItems = [
    { icon: <FiMapPin className="w-5 h-5 text-blue-500" />, label: 'Location', value: 'Salem, Tamil Nadu, India' },
    { icon: <FiMail className="w-5 h-5 text-indigo-500" />, label: 'Email', value: 'manivannansudharsan542@gmail.com', href: 'mailto:manivannansudharsan542@gmail.com' },
    { icon: <FiPhone className="w-5 h-5 text-emerald-500" />, label: 'Phone', value: '+91 8838527718', href: 'tel:+918838527718' },
    { icon: <FiLinkedin className="w-5 h-5 text-sky-600" />, label: 'LinkedIn', value: 'sudharsan-m-07b266291', href: 'https://linkedin.com/in/sudharsan-m-07b266291' },
    { icon: <FiGithub className="w-5 h-5 text-slate-800 dark:text-slate-200" />, label: 'GitHub', value: 'sudhan-1112', href: 'https://github.com/sudhan-1112' },
  ];

  const stats = [
    { number: '7.91', label: 'B.E. CGPA' },
    { number: '3+', label: 'Practical Projects' },
    { number: '2', label: 'Internships Done' },
    { number: '4+', label: 'Technical Certs' },
  ];

  return (
    <section id="about" className="py-20 bg-slate-50/50 dark:bg-slate-900/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            About Me
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Block: Summary & Stats */}
          <motion.div 
            className="lg:col-span-7 space-y-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-panel p-8 rounded-2xl border">
              <h3 className="text-2xl font-bold mb-4 text-slate-800 dark:text-white">
                Professional Summary
              </h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6 text-lg">
                "Motivated and enthusiastic Computer Science and Engineering student with a strong interest in software development, data analytics, cloud computing, and emerging technologies. Passionate about building innovative solutions and continuously improving technical skills."
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
                {stats.map((stat, i) => (
                  <div key={i} className="glass-card p-4 rounded-xl border text-center">
                    <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 dark:text-cyan-400">
                      {stat.number}
                    </div>
                    <div className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1 uppercase tracking-wider">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Block: Personal Details */}
          <motion.div 
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-panel p-8 rounded-2xl border space-y-6">
              <h3 className="text-2xl font-bold text-slate-800 dark:text-white border-b border-slate-200/50 dark:border-slate-800 pb-4">
                Personal Details
              </h3>

              <div className="space-y-4">
                {infoItems.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200/20">
                      {item.icon}
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        {item.label}
                      </span>
                      {item.href ? (
                        <a 
                          href={item.href}
                          target={item.href.startsWith('http') ? '_blank' : '_self'}
                          rel="noreferrer"
                          className="text-slate-700 dark:text-slate-200 font-medium hover:text-blue-600 dark:hover:text-cyan-400 transition-colors break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-slate-700 dark:text-slate-200 font-medium break-all">
                          {item.value}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
