import React from 'react';
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear(); // Safe dynamically or static 2026 per request

  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200/50 dark:border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand */}
        <div className="text-center md:text-left">
          <a href="#home" className="text-lg font-bold tracking-wider text-slate-805 dark:text-white">
            Sudharsan M
          </a>
          <p className="text-xs text-slate-400 mt-1.5 font-medium">
            Computer Science Engineer & Aspiring Software Developer
          </p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-slate-500 dark:text-slate-400">
          <a href="#about" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">About</a>
          <a href="#education" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Education</a>
          <a href="#skills" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Skills</a>
          <a href="#projects" className="hover:text-blue-600 dark:hover:text-cyan-400 transition-colors">Projects</a>
        </div>

        {/* Socials & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-3">
          <div className="flex gap-4">
            <a 
              href="https://linkedin.com/in/sudharsan-m-07b266291" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin className="w-5 h-5" />
            </a>
            
            <a 
              href="https://github.com/sudhan-1112" 
              target="_blank" 
              rel="noreferrer" 
              className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <FiGithub className="w-5 h-5" />
            </a>

            <a 
              href="mailto:manivannansudharsan542@gmail.com" 
              className="text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
              aria-label="Email"
            >
              <FiMail className="w-5 h-5" />
            </a>
          </div>

          <div className="text-center md:text-right text-xs font-semibold text-slate-400 space-y-1">
            <p>Copyright © 2026 Sudharsan M. All Rights Reserved.</p>
            <p className="text-[10px] text-slate-400/80">Designed & Developed by Sudharsan M</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
