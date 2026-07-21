import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function WorkExperience() {
  const { t, lang } = useLanguage();
  const [activeRow, setActiveRow] = useState(0);

  const journeys = [
    {
      period: '2024',
      company: 'CSMTS',
      role: lang === 'vi' ? 'Freelancer | NestJS, Prisma, Socket.IO' : 'Freelancer | NestJS, Prisma, Socket.IO',
      subline: t.journey.client
    },
    {
      period: `2024 - ${t.journey.present}`,
      company: 'CINEPRO',
      role: lang === 'vi' ? 'Solo Project | NestJS, PostgreSQL, PayOS' : 'Solo Project | NestJS, PostgreSQL, PayOS',
      subline: null
    },
    {
      period: '2023 - 2024',
      company: 'Social Network & Chat App',
      role: lang === 'vi' ? 'Solo Project | NestJS, MySQL, Socket.io' : 'Solo Project | NestJS, MySQL, Socket.io',
      subline: null
    }
  ];

  return (
    <section id="work" className="py-20 border-t border-white/10 relative">
      <div className="w-full">
        
        {/* Large Display Header Top-Right */}
        <div className="flex justify-end mb-16" data-aos="fade-left">
          <h2 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-display font-bold text-white tracking-tight uppercase">
            {t.journey.title}
          </h2>
        </div>

        {/* Timeline Journey Milestones Container */}
        <div className="relative py-8">
          
          {/* Vertical Timeline Track Line - Centered on desktop, left on mobile */}
          <div 
            className="absolute left-[17px] md:left-1/2 top-4 bottom-4 w-[2px] bg-gradient-to-b from-purple-500/80 via-purple-500/30 to-white/10 -translate-x-1/2"
            data-aos="fade-down"
            data-aos-duration="1200"
          />

          <div className="flex flex-col space-y-12">
            {journeys.map((item, index) => {
              const isActive = activeRow === index;
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  onClick={() => setActiveRow(index)}
                  className="relative flex flex-col md:flex-row items-center w-full transition-all duration-300 md:flex-row"
                >
                  
                  {/* Timeline Dot Node */}
                  <div
                    className={`absolute left-[10px] md:left-1/2 w-4 h-4 rounded-full border-2 bg-[#08080a] z-10 -translate-x-1/2 transition-all duration-500 ${
                      isActive
                        ? 'border-purple-500 bg-white scale-125 shadow-[0_0_15px_#c084fc]'
                        : 'border-white/20'
                    }`}
                    style={{ top: '1.5rem' }}
                    data-aos="zoom-in"
                    data-aos-delay={index * 150}
                  />

                  {/* Left Column Card (Visible for even rows, spacer for odd rows) */}
                  <div 
                    className="w-full md:w-[45%] flex justify-end px-4 md:px-6"
                    data-aos={isLeft ? "fade-right" : ""}
                    data-aos-delay={index * 100}
                  >
                    {isLeft ? (
                      <div
                        className={`p-6 rounded-3xl cursor-pointer transition-all duration-300 w-full text-right ${
                          isActive
                            ? 'bg-white text-black shadow-lg font-medium translate-x-1'
                            : 'portfolio-card text-white border-white/8 hover:bg-white/5 hover:border-purple-500/40'
                        }`}
                      >
                        {/* Period / Year */}
                        <span className={`font-mono text-xs sm:text-sm font-bold block mb-1 ${isActive ? 'text-black' : 'text-gray-400'}`}>
                          {item.period}
                        </span>

                        {/* Company Name */}
                        <h4 className="font-display font-bold text-sm sm:text-base mb-1">
                          {item.company}
                        </h4>

                        {/* Role / Tech Stack */}
                        <p className={`font-mono text-xs sm:text-sm ${isActive ? 'text-black' : 'text-gray-300'}`}>
                          {item.role}
                        </p>

                        {/* Subline */}
                        {item.subline && (
                          <span className={`text-[11px] font-semibold mt-1 font-mono block ${
                            isActive ? 'text-purple-700' : 'text-gray-500'
                          }`}>
                            {item.subline}
                          </span>
                        )}
                      </div>
                    ) : (
                      // Empty space for right-side cards on left column
                      <div className="hidden md:block w-full" />
                    )}
                  </div>

                  {/* Center Spacer / Node bridge */}
                  <div className="hidden md:block w-[10%]" />

                  {/* Right Column Card (Visible for odd rows, spacer for even rows) */}
                  <div 
                    className="w-full md:w-[45%] flex justify-start px-4 md:px-6 ml-4 md:ml-0"
                    data-aos={!isLeft ? "fade-left" : ""}
                    data-aos-delay={index * 100}
                  >
                    {!isLeft ? (
                      <div
                        className={`p-6 rounded-3xl cursor-pointer transition-all duration-300 w-full text-left ${
                          isActive
                            ? 'bg-white text-black shadow-lg font-medium translate-x-1'
                            : 'portfolio-card text-white border-white/8 hover:bg-white/5 hover:border-purple-500/40'
                        }`}
                      >
                        {/* Period / Year */}
                        <span className={`font-mono text-xs sm:text-sm font-bold block mb-1 ${isActive ? 'text-black' : 'text-gray-400'}`}>
                          {item.period}
                        </span>

                        {/* Company Name */}
                        <h4 className="font-display font-bold text-sm sm:text-base mb-1">
                          {item.company}
                        </h4>

                        {/* Role / Tech Stack */}
                        <p className={`font-mono text-xs sm:text-sm ${isActive ? 'text-black' : 'text-gray-300'}`}>
                          {item.role}
                        </p>

                        {/* Subline */}
                        {item.subline && (
                          <span className={`text-[11px] font-semibold mt-1 font-mono block ${
                            isActive ? 'text-purple-700' : 'text-gray-500'
                          }`}>
                            {item.subline}
                          </span>
                        )}
                      </div>
                    ) : (
                      // Empty space for left-side cards on right column
                      <div className="hidden md:block w-full" />
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

        {/* Total Experience Summary Footer */}
        <div className="flex justify-end mt-12" data-aos="fade-up">
          <div className="text-right font-mono text-xs">
            <span className="text-gray-500 block mb-0.5">{t.journey.label}</span>
            <div className="text-sm font-semibold text-white font-mono uppercase tracking-wider">
              {t.journey.summary}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
