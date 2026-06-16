import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheck } from 'react-icons/fi';

export default function Contact() {
  const formRef = useRef();
  const [formData, setFormData] = useState({
    user_name: '',
    user_email: '',
    user_subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error'

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Check if EmailJS credentials exist
    if (serviceId && templateId && publicKey) {
      emailjs
        .sendForm(serviceId, templateId, formRef.current, publicKey)
        .then(
          () => {
            setLoading(false);
            setStatus('success');
            setFormData({ user_name: '', user_email: '', user_subject: '', message: '' });
          },
          (error) => {
            setLoading(false);
            setStatus('error');
            console.error('EmailJS Error:', error);
          }
        );
    } else {
      // Mock Submission fallback for immediate execution testing
      setTimeout(() => {
        setLoading(false);
        setStatus('success');
        console.log('Form Submitted (Mock):', formData);
        setFormData({ user_name: '', user_email: '', user_subject: '', message: '' });
      }, 1000);
    }
  };

  const contactDetails = [
    { icon: <FiMail className="w-5 h-5" />, label: 'Email Address', value: 'manivannansudharsan542@gmail.com', href: 'mailto:manivannansudharsan542@gmail.com' },
    { icon: <FiPhone className="w-5 h-5" />, label: 'Phone Number', value: '+91 8838527718', href: 'tel:+918838527718' },
    { icon: <FiMapPin className="w-5 h-5" />, label: 'Location', value: 'Salem, Tamil Nadu, India' },
  ];

  return (
    <section id="contact" className="py-20 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl sm:text-4xl font-bold mb-4 text-slate-900 dark:text-white"
          >
            Get In Touch
          </motion.h2>
          <motion.div 
            initial={{ width: 0 }}
            whileInView={{ width: 64 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-cyan-400 dark:to-blue-500 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Contact Details Panel */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-between"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-panel p-8 rounded-2xl border flex-grow space-y-8 flex flex-col justify-center">
              <div>
                <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">
                  Contact Information
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Feel free to reach out directly or send a message via the form. I will respond as soon as possible.
                </p>
              </div>

              <div className="space-y-6">
                {contactDetails.map((detail, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="p-3.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-cyan-400 border border-slate-200/20 shadow-xs">
                      {detail.icon}
                    </div>
                    <div>
                      <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">{detail.label}</span>
                      {detail.href ? (
                        <a href={detail.href} className="text-slate-700 dark:text-slate-200 font-semibold hover:underline">
                          {detail.value}
                        </a>
                      ) : (
                        <span className="text-slate-700 dark:text-slate-200 font-semibold">{detail.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Channels inside Contact */}
              <div className="pt-6 border-t border-slate-200/50 dark:border-slate-800">
                <span className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Social Channels</span>
                <div className="flex gap-4">
                  <a 
                    href="https://linkedin.com/in/sudharsan-m-07b266291" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-blue-600 dark:hover:bg-cyan-400 hover:text-white dark:hover:text-slate-900 border border-slate-200/30 transition-all duration-300"
                  >
                    <FiLinkedin className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://github.com/sudhan-1112" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 hover:bg-slate-900 dark:hover:bg-slate-200 hover:text-white dark:hover:text-slate-900 border border-slate-200/30 transition-all duration-300"
                  >
                    <FiGithub className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-panel p-8 rounded-2xl border relative overflow-hidden h-full flex flex-col justify-center">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="user_name" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Your Name</label>
                    <input 
                      type="text" 
                      id="user_name"
                      name="user_name"
                      required
                      value={formData.user_name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400 transition-colors"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="user_email" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Email Address</label>
                    <input 
                      type="email" 
                      id="user_email"
                      name="user_email"
                      required
                      value={formData.user_email}
                      onChange={handleChange}
                      placeholder="johndoe@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="user_subject" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Subject</label>
                  <input 
                    type="text" 
                    id="user_subject"
                    name="user_subject"
                    required
                    value={formData.user_subject}
                    onChange={handleChange}
                    placeholder="Internship Opportunity / Inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Your Message</label>
                  <textarea 
                    id="message"
                    name="message"
                    required
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hello Sudharsan..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-100/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 dark:focus:border-cyan-400 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 dark:from-cyan-500 dark:to-blue-600 text-white font-semibold flex items-center justify-center gap-2 transform hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {loading ? (
                    <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <FiSend className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>

              {/* Status Alert Overlay */}
              <AnimatePresence>
                {status && (
                  <motion.div 
                    className="absolute inset-0 bg-white/95 dark:bg-slate-950/95 flex flex-col items-center justify-center p-6 text-center z-20"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {status === 'success' ? (
                      <>
                        <motion.div 
                          className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-500/10 text-emerald-500 flex items-center justify-center border-2 border-emerald-500 mb-4"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                        >
                          <FiCheck className="w-8 h-8" />
                        </motion.div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Message Sent!</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mb-6">
                          Thank you. Your message has been received, and I will get back to you shortly.
                        </p>
                      </>
                    ) : (
                      <>
                        <div className="w-16 h-16 rounded-full bg-rose-100 text-rose-500 flex items-center justify-center border border-rose-200 mb-4 text-2xl font-bold">!</div>
                        <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Something went wrong</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mb-6">
                          Failed to send the email. Please try again or email me directly at the address listed.
                        </p>
                      </>
                    )}
                    <button
                      onClick={() => setStatus(null)}
                      className="px-6 py-2 border rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 text-sm font-semibold transition-colors"
                    >
                      Close
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
