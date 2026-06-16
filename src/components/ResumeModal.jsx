import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiPrinter, FiDownload } from 'react-icons/fi';

export default function ResumeModal({ isOpen, onClose }) {
  const resumeRef = useRef();

  if (!isOpen) return null;

  const handlePrint = () => {
    const printContent = resumeRef.current.innerHTML;
    const originalContent = document.body.innerHTML;

    // Create a temporary styles tag for A4 print
    const style = document.createElement('style');
    style.innerHTML = `
      @media print {
        body * {
          visibility: hidden;
        }
        #print-section, #print-section * {
          visibility: visible;
        }
        #print-section {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          padding: 20px;
          margin: 0;
          font-size: 12px;
          color: black !important;
          background: white !important;
        }
        .no-print {
          display: none !important;
        }
        a {
          text-decoration: none !important;
          color: black !important;
        }
      }
    `;
    document.head.appendChild(style);

    // Give it a temp id
    resumeRef.current.id = 'print-section';
    window.print();
    
    // Cleanup
    resumeRef.current.removeAttribute('id');
    document.head.removeChild(style);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      {/* Modal Card */}
      <motion.div 
        className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
      >
        {/* Header Controls */}
        <div className="p-4 border-b border-slate-200/50 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-900/50">
          <h3 className="font-bold text-slate-800 dark:text-white flex items-center gap-2 text-sm sm:text-base">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            Sudharsan M - Professional Resume
          </h3>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
              title="Print Resume / Save as PDF"
            >
              <FiPrinter className="w-4 h-4" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <FiX className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Container */}
        <div className="p-6 md:p-12 overflow-y-auto bg-slate-100 dark:bg-slate-950/40 flex justify-center">
          <div 
            ref={resumeRef}
            className="w-full max-w-2xl bg-white text-slate-900 p-8 sm:p-12 shadow-md border border-slate-200 text-left font-serif"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {/* Header info */}
            <div className="text-center border-b-2 border-slate-800 pb-6 mb-6">
              <h1 className="text-3xl font-extrabold tracking-wide uppercase text-slate-900 mb-2">Sudharsan M</h1>
              <p className="text-xs uppercase tracking-widest font-sans font-bold text-slate-500 mb-3">
                Computer Science & Engineering Student
              </p>
              <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-slate-600 font-sans">
                <span>Salem, Tamil Nadu, India</span>
                <span>•</span>
                <a href="mailto:manivannansudharsan542@gmail.com">manivannansudharsan542@gmail.com</a>
                <span>•</span>
                <span>+91 8838527718</span>
                <span>•</span>
                <a href="https://linkedin.com/in/sudharsan-m-07b266291">linkedin.com/in/sudharsan-m-07b266291</a>
                <span>•</span>
                <a href="https://github.com/sudhan-1112">github.com/sudhan-1112</a>
              </div>
            </div>

            {/* Career Objective */}
            <div className="mb-6">
              <h3 className="text-sm uppercase tracking-widest font-sans font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Career Objective
              </h3>
              <p className="text-xs text-slate-700 leading-relaxed">
                Motivated and enthusiastic Computer Science and Engineering student with a strong interest in software development, data analytics, cloud computing, and emerging technologies. Passionate about building innovative solutions and continuously improving technical skills to deliver value in software development roles.
              </p>
            </div>

            {/* Education */}
            <div className="mb-6">
              <h3 className="text-sm uppercase tracking-widest font-sans font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Education
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start font-sans font-bold text-xs text-slate-800">
                    <span>B.E. Computer Science and Engineering</span>
                    <span>2023 – 2027</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-600 italic mt-0.5">
                    <span>Karpagam Academy of Higher Education, Coimbatore</span>
                    <span>CGPA: 7.91 / 10</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-start font-sans font-bold text-xs text-slate-800">
                    <span>Higher Secondary Education (HSC)</span>
                    <span>Completed 2023</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-600 italic mt-0.5">
                    <span>Tagore Matric Higher Secondary School, Salem</span>
                    <span>Percentage: 90.3%</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-start font-sans font-bold text-xs text-slate-800">
                    <span>Secondary School Education (SSLC)</span>
                    <span>Completed 2021</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-600 italic mt-0.5">
                    <span>Tagore Matric Higher Secondary School, Salem</span>
                    <span>First Class</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Internships */}
            <div className="mb-6">
              <h3 className="text-sm uppercase tracking-widest font-sans font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Internship Experience
              </h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-start font-sans font-bold text-xs text-slate-800">
                    <span>Project Intern</span>
                    <span>Summer Internship</span>
                  </div>
                  <div className="text-xs text-slate-600 italic mt-0.5 mb-1.5">IDIGISOFT Technologies</div>
                  <ul className="list-disc pl-5 text-[11px] text-slate-700 space-y-1">
                    <li>Participated in project-based software engineering and prototyping activities.</li>
                    <li>Collaborated in functional sprints and code brainstorming with peers.</li>
                    <li>Demonstrated exceptional communication and agile engineering alignment.</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start font-sans font-bold text-xs text-slate-800">
                    <span>Data Analytics Intern</span>
                    <span>Training Internship</span>
                  </div>
                  <div className="text-xs text-slate-600 italic mt-0.5 mb-1.5">Pantech E-Learning</div>
                  <ul className="list-disc pl-5 text-[11px] text-slate-700 space-y-1">
                    <li>Learned fundamentals of data analysis, cleaning, and model representation.</li>
                    <li>Worked with tabular structures, data reporting scripts, and graphing engines.</li>
                    <li>Synthesized summaries from mockup datasets to draw critical business trends.</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div className="mb-6">
              <h3 className="text-sm uppercase tracking-widest font-sans font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Academic & Key Projects
              </h3>
              <div className="space-y-3">
                <div>
                  <span className="font-sans font-bold text-xs text-slate-800">Premium URL Shortener Pro</span>
                  <span className="text-[11px] text-slate-600 italic ml-2">(React.js, Node.js, Express, MongoDB, Tailwind)</span>
                  <p className="text-[11px] text-slate-700 mt-1 leading-relaxed">
                    Designed and built a functional URL shortener engine equipped with customizable click aliases, device client logging telemetry, click charts, and links lifetime rules.
                  </p>
                </div>
                <div>
                  <span className="font-sans font-bold text-xs text-slate-800">Legal Document Summarizer</span>
                  <span className="text-[11px] text-slate-600 italic ml-2">(Python, FastAPI, NLP, React, Gemini API)</span>
                  <p className="text-[11px] text-slate-700 mt-1 leading-relaxed">
                    Developed a natural language text summarizer that reduces lengthy legal text into key summaries while automatically highlighting liability clauses and risk percentages.
                  </p>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-6">
              <h3 className="text-sm uppercase tracking-widest font-sans font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Technical & Soft Skills
              </h3>
              <div className="space-y-2 text-xs text-slate-700">
                <div>
                  <strong className="font-sans text-[11px] text-slate-800 uppercase tracking-wider block">Programming & Databases:</strong>
                  <span className="text-xs">Java, Python (Basic), C++ (Basic), MySQL, Cloud Basics</span>
                </div>
                <div>
                  <strong className="font-sans text-[11px] text-slate-800 uppercase tracking-wider block">Web Technologies:</strong>
                  <span className="text-xs">HTML, CSS, JavaScript, React.js, Tailwind CSS, Node.js, Express</span>
                </div>
                <div>
                  <strong className="font-sans text-[11px] text-slate-800 uppercase tracking-wider block">Core Competencies:</strong>
                  <span className="text-xs">Data Analytics, Problem Solving, Communication, Team Collaboration, Active Listening, Leadership</span>
                </div>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h3 className="text-sm uppercase tracking-widest font-sans font-bold text-slate-800 border-b border-slate-300 pb-1 mb-2">
                Certifications & Achievements
              </h3>
              <ul className="list-disc pl-5 text-[11px] text-slate-700 space-y-1">
                <li><strong>Software Engineering & Agile Methodologies:</strong> Infosys Springboard</li>
                <li><strong>Introduction to Cloud Computing:</strong> Simplilearn Certification</li>
                <li><strong>Internet of Things (IoT):</strong> NPTEL Course Certificate</li>
                <li><strong>Certified System Administrator (CSA) - ServiceNow:</strong> Ongoing Prep</li>
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
