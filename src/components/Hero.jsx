import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight, FiUser } from 'react-icons/fi';

export default function Hero({ onOpenResume }) {
  const titles = [
    'Computer Science Engineer',
    'Aspiring Software Developer',
    'Data Analytics Enthusiast',
  ];
  
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullText = titles[currentTitleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText((prev) => fullText.substring(0, prev.length + 1));
        if (currentText === fullText) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText((prev) => fullText.substring(0, prev.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
          setTypingSpeed(100);
          return;
        }
      }
      setTypingSpeed(isDeleting ? 50 : 100);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentTitleIndex, typingSpeed]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Dynamic Background Glow Blobs */}
      <div className="absolute top-1/4 left-[10%] w-72 h-72 bg-blue-400/20 dark:bg-cyan-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/4 right-[10%] w-96 h-96 bg-purple-400/20 dark:bg-indigo-500/10 rounded-full blur-3xl animate-pulse-slow pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Left: Text Content */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block self-center lg:self-start px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-blue-100/80 dark:bg-cyan-500/10 text-blue-700 dark:text-cyan-400 border border-blue-200/50 dark:border-cyan-500/20 mb-6">
            Welcome to my space
          </span>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 text-slate-900 dark:text-white leading-none">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-cyan-400 dark:via-blue-400 dark:to-indigo-500 bg-clip-text text-transparent">
              Sudharsan M
            </span>
          </h1>

          {/* Typing Title */}
          <div className="h-12 flex items-center justify-center lg:justify-start mb-6">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-slate-600 dark:text-slate-300">
              I am a <span className="text-blue-600 dark:text-cyan-400 border-r-2 border-blue-600 dark:border-cyan-400 animate-pulse">{currentText}</span>
            </h2>
          </div>

          <p className="text-base sm:text-lg text-slate-500 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
            A passionate Computer Science student focusing on building scalable web software, extracting meaningful data insights, and implementing intelligent algorithms.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <button
              onClick={onOpenResume}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 dark:from-cyan-500 dark:to-blue-600 text-white font-medium shadow-lg hover:shadow-xl dark:shadow-cyan-900/20 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
            >
              <FiDownload className="w-5 h-5" />
              View Resume
            </button>
            
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-white dark:bg-slate-900/50 text-slate-800 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-slate-700 font-medium transition-all duration-200 flex items-center gap-2"
            >
              Contact Me
              <FiArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#about"
              className="px-6 py-3 rounded-xl bg-transparent text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 font-medium transition-all duration-200 flex items-center gap-1.5"
            >
              <FiUser className="w-4 h-4" />
              About Me
            </a>
          </div>
        </motion.div>

        {/* Right: Profile Image with Glassmorphic Elements */}
        <motion.div 
          className="lg:col-span-5 flex justify-center items-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="relative">
            {/* Background Decorative Rings/Frames */}
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-blue-600 to-purple-600 opacity-20 dark:opacity-30 blur-md" />
            
            {/* Profile Image Wrap */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden border-2 border-white/40 dark:border-slate-800/40 shadow-2xl glass-panel">
              <img 
                src="/profile.png" 
                alt="Sudharsan M" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-505"
              />
            </div>

            {/* Quick Stats Badges Floating */}
            <motion.div 
              className="absolute -top-6 -right-6 glass-panel py-2.5 px-4 rounded-xl shadow-lg border flex items-center gap-2"
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">Available for Placement</span>
            </motion.div>

            <motion.div 
              className="absolute -bottom-6 -left-6 glass-panel py-2.5 px-4 rounded-xl shadow-lg border flex flex-col"
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 2 }}
            >
              <span className="text-[10px] uppercase font-bold text-slate-400">CGPA</span>
              <span className="text-base font-bold text-blue-600 dark:text-cyan-400">7.91 / 10</span>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
