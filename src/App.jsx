import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSkills from './components/AboutSkills';
import WorkExperience from './components/WorkExperience';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Initialize AOS animations
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-quad',
    });

    // Track mouse position globally for background glow effect
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="min-h-screen w-full bg-gradient-to-r from-[#0a0a0a] to-[#12101c] text-gray-200 selection:bg-purple-500 selection:text-white relative overflow-x-hidden">
      
      {/* Global Interactive Interactive Mouse-Follow Spotlight Background Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300 hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.15), transparent 80%)`,
        }}
      />

      {/* Floating Dynamic Blur Blobs Layer */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-30 select-none">
        <div className="absolute top-[10%] left-[15%] w-72 h-72 rounded-full bg-purple-500/10 blur-[100px] animate-blob-1" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 rounded-full bg-blue-500/10 blur-[120px] animate-blob-2" />
        <div className="absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-indigo-500/8 blur-[110px] animate-blob-3" />
      </div>

      {/* Container with optimal padding & width */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 box-border relative z-10">
        
        <div data-aos="fade-down">
          <Header />
        </div>

        <main>
          <div data-aos="fade-up" data-aos-delay="100">
            <Hero />
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <AboutSkills />
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <WorkExperience />
          </div>
        </main>

      </div>

      <div data-aos="fade-up" className="relative z-10">
        <Footer onOpenContact={() => setIsContactOpen(true)} />
      </div>

      {/* Render ContactModal at root viewport level to avoid AOS parent transform issues */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

    </div>
  );
}
