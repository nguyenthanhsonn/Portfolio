import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ArrowLeft, X, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { animate, stagger, splitText } from 'animejs';

const GithubIcon = () => (
  <svg className="w-4 h-4 fill-current transition-colors" viewBox="0 0 24 24">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg className="w-4 h-4 fill-current transition-colors" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-4 h-4 fill-current transition-colors" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

export default function Hero() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const title1Ref = useRef(null);
  const title2Ref = useRef(null);

  useEffect(() => {
    if (!title1Ref.current || !title2Ref.current) return;

    const target1 = title1Ref.current;
    const target2 = title2Ref.current;

    // Reset nodes to original text before splitting to avoid multiple splittings on mount/update
    target1.textContent = t.hero.title1;
    target2.textContent = t.hero.title2;

    const { chars: chars1 } = splitText(target1, { words: false, chars: true });
    const { chars: chars2 } = splitText(target2, { words: false, chars: true });

    const allChars = [...chars1, ...chars2];

    const anim = animate(allChars, {
      y: [
        { to: '-2.75rem', ease: 'outExpo', duration: 600 },
        { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
      ],
      rotate: {
        from: '-1turn',
        delay: 0
      },
      delay: stagger(50),
      ease: 'inOutCirc',
      loopDelay: 1000,
      loop: true
    });

    return () => {
      try {
        anim.pause();
      } catch (e) {}
    };
  }, [t.hero.title1, t.hero.title2]);

  const slides = t.projects || [];

  const nextSlide = () => {
    setActiveSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const openDetail = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  // Implement auto-slide interval
  useEffect(() => {
    if (isModalOpen || isHovered || slides.length === 0) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isModalOpen, isHovered, activeSlide, slides.length]);

  const socials = [
    {
      name: 'Github',
      icon: GithubIcon,
      href: 'https://github.com/nguyenthanhsonn',
      hoverStyle: 'hover:text-purple-400 hover:border-purple-500/80 hover:bg-purple-950/40 hover:shadow-[0_0_15px_rgba(168,85,247,0.35)]'
    },
    {
      name: 'Facebook',
      icon: FacebookIcon,
      href: 'https://www.facebook.com/nguyen.son.82825',
      hoverStyle: 'hover:text-[#1877f2] hover:border-[#1877f2] hover:bg-[#1877f2]/10 hover:shadow-[0_0_15px_rgba(24,119,242,0.4)]'
    },
    {
      name: 'Instagram',
      icon: InstagramIcon,
      href: 'https://www.instagram.com/ng.tsonw_/',
      hoverStyle: 'hover:text-[#e1306c] hover:border-[#e1306c] hover:bg-[#e1306c]/10 hover:shadow-[0_0_15px_rgba(225,48,108,0.4)]'
    }
  ];

  const prevIndex = (activeSlide - 1 + slides.length) % slides.length;
  const nextIndex = (activeSlide + 1) % slides.length;

  return (
    <section id="projects" className="pt-12 pb-16 relative overflow-hidden">
      {/* Decorative background curves */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none opacity-20 border border-white/20 rounded-full translate-x-1/3 -translate-y-1/3 overflow-hidden" />

      <div className="w-full">
        <div className="flex flex-col mb-12 relative">
          
          {/* Row 1: Heading title1 (left) + Capsule Projects Buttons (right) */}
          <div className="flex items-center justify-between flex-wrap gap-4 w-full">
            <h1 ref={title1Ref} className="text-3xl sm:text-6xl md:text-[90px] lg:text-[115px] xl:text-[130px] font-mono-code font-bold tracking-tighter text-white leading-none">
              {t.hero.title1}
            </h1>

            {/* Pill shape Projects Button + Black circle arrow icon button */}
            <div className="flex items-center space-x-2">
              <a
                href="#projects"
                className="px-8 py-3 rounded-full bg-white text-black font-serif italic text-sm font-medium hover:bg-gray-200 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                {t.hero.projectsBtn}
              </a>
              <a
                href="#projects"
                className="w-10 h-10 rounded-full bg-black border border-white/10 text-white flex items-center justify-center hover:bg-white/10 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <ArrowRight className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Row 2: Description Text (left) + Developer Title (right, shifted, generous vertical space) */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-6 md:mt-4 w-full">
            <p 
              className="text-xs sm:text-sm text-[#9ca3af] max-w-sm md:max-w-md font-mono leading-relaxed [&>i]:text-white [&>i]:italic [&>i]:font-semibold"
              dangerouslySetInnerHTML={{ __html: t.hero.tagline }}
            />

            <h1 ref={title2Ref} className="text-3xl sm:text-6xl md:text-[90px] lg:text-[115px] xl:text-[130px] font-mono-code font-bold tracking-tighter text-white leading-none md:text-right w-full md:w-auto">
              {t.hero.title2}
            </h1>
          </div>

        </div>

        {/* Social Media Badges */}
        <div className="flex flex-wrap items-center gap-3 my-8">
          {socials.map((soc) => {
            const Icon = soc.icon;
            return (
              <a
                key={soc.name}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className={`social-pill px-4.5 py-2.5 rounded-full flex items-center space-x-2 text-xs font-mono text-gray-400 hover:scale-105 transition-all duration-300 ${soc.hoverStyle}`}
              >
                <Icon />
                <span className="font-semibold">{soc.name}</span>
              </a>
            );
          })}
        </div>

        {/* Featured Projects Carousel Showcase */}
        {slides.length > 0 && (
          <div className="mt-12 relative">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Left collapsed slide (Previous) */}
              <div 
                onClick={prevSlide}
                className="hidden md:block md:col-span-3 cursor-pointer opacity-40 hover:opacity-75 transition-all duration-300"
              >
                <div className="portfolio-card p-5 rounded-3xl relative overflow-hidden group border border-white/10">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
                      <ArrowLeft className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-xs font-mono text-gray-400">{t.hero.previous}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-white line-clamp-2">
                    {slides[prevIndex].title}
                  </h4>
                </div>
              </div>

              {/* Center Main active project card */}
              <div 
                className="md:col-span-6"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="portfolio-card rounded-3xl p-6 sm:p-8 border border-white/15 relative overflow-hidden shadow-2xl bg-gradient-to-b from-white/10 to-white/5"
                  >
                    <div className="flex flex-col sm:flex-row items-center gap-6">
                      {/* Image Thumbnail Left */}
                      <div className="w-36 h-36 shrink-0 rounded-2xl overflow-hidden relative group">
                        <img
                          src={slides[activeSlide].image}
                          alt="Project Thumbnail"
                          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-purple-500/20 mix-blend-overlay" />
                      </div>

                      {/* Content Right */}
                      <div className="flex flex-col justify-between flex-1">
                        <div>
                          <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300 bg-purple-950/60 border border-purple-500/30 px-2.5 py-1 rounded-full inline-block mb-2">
                            {slides[activeSlide].tag}
                          </span>
                          <h3 className="text-lg font-bold text-white leading-snug font-display mb-2">
                            {slides[activeSlide].title}
                          </h3>
                          <p className="text-xs text-gray-400 leading-relaxed font-mono line-clamp-3">
                            {slides[activeSlide].desc}
                          </p>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center space-x-3 mt-5">
                          <button 
                            onClick={() => openDetail(slides[activeSlide])}
                            className="px-5 py-2 rounded-full bg-white text-black text-xs font-mono font-medium hover:bg-gray-200 transition-colors inline-block cursor-pointer"
                          >
                            {t.hero.viewCode}
                          </button>
                          <button 
                            onClick={nextSlide}
                            className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center hover:bg-white/10 text-white transition-colors"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right collapsed slide (Next) */}
              <div 
                onClick={nextSlide}
                className="hidden md:block md:col-span-3 cursor-pointer opacity-40 hover:opacity-75 transition-all duration-300"
              >
                <div className="portfolio-card p-5 rounded-3xl relative overflow-hidden group border border-white/10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono text-gray-400">{t.hero.next}</span>
                    <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
                      <ArrowRight className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <h4 className="text-sm font-semibold text-white line-clamp-2">
                    {slides[nextIndex].title}
                  </h4>
                </div>
              </div>

            </div>

            {/* Mobile Navigation controls */}
            <div className="flex md:hidden items-center justify-center space-x-4 mt-6">
              <button
                onClick={prevSlide}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 text-white"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono text-gray-400">
                {activeSlide + 1} / {slides.length}
              </span>
              <button
                onClick={nextSlide}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center bg-white/5 text-white"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        )}

      </div>

      {/* Modern Glassmorphic Detail Modal Popup */}
      <AnimatePresence>
        {isModalOpen && selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
            {/* Dark glass backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-[#0e0f13] border border-white/10 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl relative z-10 max-h-[85vh] flex flex-col"
            >
              {/* Header Close */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full border border-white/10 bg-black/50 text-gray-400 hover:text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Scrollable Content */}
              <div className="overflow-y-auto p-6 sm:p-8 flex-1">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  {/* Left Column: Image/Stats */}
                  <div className="md:col-span-4 flex flex-col space-y-4">
                    <div className="rounded-2xl overflow-hidden border border-white/10 aspect-square relative bg-neutral-900">
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-purple-500/10 mix-blend-overlay" />
                    </div>

                    {/* Role Tag */}
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <span className="text-[10px] font-mono uppercase text-gray-500 block mb-1">
                        {t.modal.role}
                      </span>
                      <span className="text-xs font-mono font-medium text-gray-200">
                        {selectedProject.role}
                      </span>
                    </div>

                    {/* Tech Stack List */}
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <span className="text-[10px] font-mono uppercase text-gray-500 block mb-2">
                        {t.modal.techStack}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-full bg-purple-950/60 border border-purple-500/20 text-[10px] font-mono text-purple-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Descriptions & Details */}
                  <div className="md:col-span-8 flex flex-col justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-purple-300 bg-purple-950/60 border border-purple-500/30 px-2.5 py-1 rounded-full inline-block mb-3">
                        {selectedProject.tag}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-bold font-display text-white mb-2">
                        {selectedProject.title}
                      </h2>
                      <p className="text-xs font-mono text-gray-400 mb-6 leading-relaxed">
                        {selectedProject.desc}
                      </p>

                      {/* Problem Statement */}
                      <div className="mb-6">
                        <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-2 font-bold flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 inline-block" />
                          {t.modal.problem}
                        </h4>
                        <p className="text-xs font-mono text-gray-300 leading-relaxed bg-white/5 p-4 rounded-2xl border border-white/5">
                          {selectedProject.problem}
                        </p>
                      </div>

                      {/* Highlights */}
                      <div>
                        <h4 className="text-xs font-mono uppercase tracking-wider text-white mb-2 font-bold flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 inline-block" />
                          {t.modal.highlights}
                        </h4>
                        <ul className="space-y-2 text-xs font-mono text-gray-300">
                          {selectedProject.highlights.map((highlight, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* GitHub Link Button */}
                    <div className="mt-8 pt-4 border-t border-white/5 flex justify-end">
                      <a
                        href={selectedProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="px-6 py-3 rounded-full bg-white text-black font-mono text-xs font-semibold flex items-center space-x-2 hover:bg-gray-200 transition-colors shadow-lg"
                      >
                        <GithubIcon />
                        <span>{t.modal.githubLink}</span>
                      </a>
                    </div>

                  </div>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
