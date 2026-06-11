import React from 'react';
import stackImage from '../assets/about/image.png';

const About = () => {
  return (
    <section className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">

        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">

          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>

            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img
                  src={stackImage}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">

          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">Hello!</h2>
          <p className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50">
            Hi, my name is <span className="text-black text-xl font-black mx-1 tracking-wide uppercase">Abhinand K S</span>, a passionate graphic designer based in Kerala, India, dedicated to crafting unique brand identities, outstanding typography, and visually compelling designs.
          </p>

          {/* Horizontal Skills Row (Transparent & Large) */}
          <div className="flex items-center gap-10 mt-8">
            {/* Photoshop Icon */}
            <div data-aos="zoom-in" data-aos-delay="300" className="w-20 h-20 md:w-24 md:h-24 hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl bg-[#001c2c] border border-[#00c8ff]/30 rounded-2xl flex items-center justify-center p-4">
              <svg viewBox="0 0 256 256" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <text x="50%" y="55%" fontFamily="sans-serif" fontWeight="900" fontSize="110" fill="#00c8ff" textAnchor="middle" dominantBaseline="middle">Ps</text>
              </svg>
            </div>
            {/* Illustrator Icon */}
            <div data-aos="zoom-in" data-aos-delay="450" className="w-20 h-20 md:w-24 md:h-24 hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl bg-[#200c00] border border-[#ff9a00]/30 rounded-2xl flex items-center justify-center p-4">
              <svg viewBox="0 0 256 256" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <text x="50%" y="55%" fontFamily="sans-serif" fontWeight="900" fontSize="110" fill="#ff9a00" textAnchor="middle" dominantBaseline="middle">Ai</text>
              </svg>
            </div>
            {/* Figma Icon */}
            <div data-aos="zoom-in" data-aos-delay="600" className="w-20 h-20 md:w-24 md:h-24 hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl bg-black/40 border border-white/10 rounded-2xl flex items-center justify-center p-4">
              <svg viewBox="0 0 38 57" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 0H9.5C4.25329 0 0 4.25329 0 9.5C0 14.7467 4.25329 19 9.5 19H19V0Z" fill="#F24E1E" />
                <path d="M28.5 19C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19V19H28.5Z" fill="#FF7262" />
                <path d="M19 19H9.5C4.25329 19 0 23.2533 0 28.5C0 33.7467 4.25329 38 9.5 38H19V19Z" fill="#A259FF" />
                <path d="M19 38H28.5C33.7467 38 38 33.7467 38 28.5C38 23.2533 33.7467 19 28.5 19H19V38Z" fill="#1ABC9C" />
                <path d="M9.5 57C14.7467 57 19 52.7467 19 47.5V38H9.5C4.25329 38 0 42.2533 0 47.5C0 52.7467 4.25329 57 9.5 57Z" fill="#0ACF83" />
              </svg>
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" /></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z" /></svg>
      </div>
    </section>
  );
};

export default About;
