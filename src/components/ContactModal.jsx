import React, { useState } from 'react';
import { Mail, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

export default function ContactModal({ isOpen, onClose }) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const recipient = 'nguyensonn2805@gmail.com';
    const subject = `Portfolio Contact from ${formData.name}`;
    const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
    
    // Create mailto link and trigger native mail app
    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;

    // Reset and close
    setFormData({ name: '', email: '', message: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Form Modal Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="bg-[#0e0f13] border border-white/10 rounded-3xl w-full max-w-lg overflow-hidden shadow-2xl relative z-10 p-6 sm:p-8"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full border border-white/10 bg-black/50 text-gray-400 hover:text-white flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-xl sm:text-2xl font-bold font-display text-white mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-purple-400" />
              <span>{t.contactForm.title}</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Field */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  {t.contactForm.nameLabel}
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder={t.contactForm.placeholderName}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  {t.contactForm.emailLabel}
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={t.contactForm.placeholderEmail}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col space-y-1.5">
                <label className="text-[10px] font-mono uppercase tracking-wider text-gray-400">
                  {t.contactForm.msgLabel}
                </label>
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder={t.contactForm.placeholderMsg}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white font-mono text-xs focus:outline-none focus:border-purple-500 transition-colors resize-none"
                />
              </div>

              {/* Submit / Cancel Action Buttons */}
              <div className="flex items-center justify-end space-x-3 pt-4 border-t border-white/5">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full border border-white/10 text-gray-400 hover:text-white font-mono text-xs transition-colors"
                >
                  {t.contactForm.cancelBtn}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-white text-black font-mono text-xs font-semibold flex items-center space-x-2 hover:bg-gray-200 transition-colors shadow-lg cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t.contactForm.sendBtn}</span>
                </button>
              </div>

            </form>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
