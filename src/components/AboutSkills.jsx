import React, { useState, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function AboutSkills() {
  const { t } = useLanguage();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Mouse position relative to the element
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Middle point
    const midX = rect.width / 2;
    const midY = rect.height / 2;
    
    // Degrees of tilt (max 15 degrees)
    const maxTilt = 15;
    const tiltX = -((y - midY) / midY) * maxTilt;
    const tiltY = ((x - midX) / midX) * maxTilt;

    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const skillCategories = [
    {
      title: 'Backend',
      skills: ['NestJS', 'Express.js', 'Node.js', 'TypeScript'],
      hoverBorder: 'hover:border-purple-500/50 hover:shadow-[0_10px_20px_rgba(168,85,247,0.15)]'
    },
    {
      title: 'Database',
      skills: ['PostgreSQL', 'MySQL', 'TypeORM', 'Prisma'],
      hoverBorder: 'hover:border-blue-500/50 hover:shadow-[0_10px_20px_rgba(59,130,246,0.15)]'
    },
    {
      title: 'Auth & Security',
      skills: ['JWT', 'OAuth2', 'Passport', 'RBAC'],
      hoverBorder: 'hover:border-emerald-500/50 hover:shadow-[0_10px_20px_rgba(16,185,129,0.15)]'
    },
    {
      title: 'DevOps',
      skills: ['Docker', 'Nginx', 'Git'],
      hoverBorder: 'hover:border-amber-500/50 hover:shadow-[0_10px_20px_rgba(245,158,11,0.15)]'
    }
  ];

  return (
    <section id="about" className="py-16 border-t border-white/10 relative">
      <div className="w-full">

        {/* Section Intro Sub-header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
          <span className="font-mono text-xs text-gray-500 tracking-wider">
            {t.about.tag}
          </span>
          <p className="text-sm md:text-base font-mono text-gray-300">
            {t.about.introPrefix}
            <span className="text-white font-semibold italic">{t.about.introHighlight}</span>.
          </p>
        </div>

        {/* Grid: Left Skills Cards | Right Profile Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Skill Blocks Column */}
          <div className="lg:col-span-7 flex flex-col space-y-4" data-aos="fade-right">
            {skillCategories.map((cat) => (
              <div
                key={cat.title}
                className={`p-6 rounded-3xl transition-all duration-300 hover:-translate-y-1 cursor-default portfolio-card text-white border-white/8 hover:bg-white/5 ${cat.hoverBorder}`}
              >
                <h3 className="text-sm font-mono uppercase tracking-wider mb-3 font-semibold text-gray-400">
                  {cat.title}
                </h3>

                <div className="flex flex-wrap gap-x-2 gap-y-1.5 font-mono text-xs leading-relaxed">
                  {cat.skills.map((skill, idx) => (
                    <span key={skill} className="inline-flex items-center">
                      <span className="text-gray-300">
                        {skill}
                      </span>
                      {idx < cat.skills.length - 1 && (
                        <span className="ml-2 text-gray-600">/</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Bottom note */}
            <p className="text-[11px] font-mono text-gray-500 pt-2">
              {t.about.favoriteTech}
            </p>
          </div>

          {/* Right Image Column with Interactive Parallax 3D Tilt Effect */}
          <div className="lg:col-span-5 flex justify-center" data-aos="fade-left">
            <div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-md rounded-3xl overflow-hidden border border-white/15 bg-[#0e0f13] p-2 shadow-2xl cursor-pointer"
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: tilt.x === 0 && tilt.y === 0 ? 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)' : 'transform 0.1s ease-out',
                transformStyle: 'preserve-3d'
              }}
            >
              <div 
                className="rounded-2xl overflow-hidden aspect-[4/5] relative"
                style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}
              >
                <img
                  src="/images/image.png"
                  alt="Son - Back-end Developer"
                  className="w-full h-full object-cover transform scale-105"
                  style={{ transform: 'translateZ(10px)' }}
                />
                
                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent pointer-events-none" />
                
                {/* Parallax Label Tag */}
                <div 
                  className="absolute bottom-4 left-4 right-4 text-xs font-mono text-gray-200 backdrop-blur-md bg-black/45 p-3 rounded-xl border border-white/10 text-center"
                  style={{ transform: 'translateZ(45px)' }}
                >
                  {t.about.avatarLabel}
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
