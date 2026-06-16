import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

export default function Projects() {
  const projectsList = [
    {
      title: 'Premium URL Shortener Pro',
      description: 'A robust URL shortener system featuring custom aliases, click tracking analytics, client device telemetry, QR code generation, and link expiry options.',
      image: '/url-shortener.png',
      technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/sudhan-1112',
      demo: 'http://localhost:5173/dashboard',
    },
    {
      title: 'Legal Document Summarizer',
      description: 'An AI-powered document processor that parses legal clauses, extracts key liabilities, highlights hidden clauses, and provides brief bulleted summaries.',
      image: '/legal-summarizer.png',
      technologies: ['Python', 'FastAPI', 'React.js', 'Tailwind CSS', 'Gemini API'],
      github: 'https://github.com/sudhan-1112',
      demo: '#',
    },
    {
      title: 'AI Code Review & Debugger',
      description: 'An interactive web-based IDE integration that automatically reviews loaded code blocks, explains syntax bugs, and suggests optimized refactors.',
      image: '/code-reviewer.png',
      technologies: ['React.js', 'Monaco Editor', 'Node.js', 'Tailwind CSS', 'Gemini API'],
      github: 'https://github.com/sudhan-1112',
      demo: '#',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Featured Projects
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsList.map((project, index) => (
            <motion.div 
              key={index}
              className="glass-panel rounded-2xl overflow-hidden border flex flex-col justify-between hover:shadow-xl dark:hover:shadow-none hover:border-blue-500/20 dark:hover:border-cyan-400/20 group transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              {/* Image Preview with Hover Overlay */}
              <div className="relative h-48 overflow-hidden bg-slate-900 border-b border-slate-200/50 dark:border-slate-800/40">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent pointer-events-none" />
              </div>

              {/* Text Area */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-2 leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mb-5 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div>
                  {/* Tech badging */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.technologies.map((tech, techIdx) => (
                      <span 
                        key={techIdx} 
                        className="text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/20 dark:border-slate-700/40"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-800/60">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                    >
                      <FiGithub className="w-4 h-4" />
                      Repository
                    </a>
                    
                    {project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline transition-colors ml-auto"
                      >
                        <FiExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
