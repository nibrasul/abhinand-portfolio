import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-[#111111] text-[#d4d4d4] py-16 px-6 md:px-12 w-full font-mono text-[10px] md:text-xs tracking-widest flex flex-col justify-between min-h-[50vh]">

      {/* Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full font-medium">
        <div className="flex flex-col gap-1">
          <p>Cinematic & Creative Production</p>
          <p>Lighting, Editing, Photo</p>
          <p>Motion Graphics</p>
        </div>

        <div className="flex flex-col gap-1 md:items-center">
          <p>5+ years of experience</p>
          <a href="#work" className="underline hover:text-white transition-colors mt-1 underline-offset-4 decoration-1">View Work</a>
        </div>

        <div className="flex flex-col gap-1 md:items-end">
          <p>Worldwide Available</p>
          <p>{new Date().getFullYear()}</p>
        </div>
      </div>

      {/* Middle Huge Text */}
      <div className="w-full flex justify-center items-center py-20 md:py-24 overflow-hidden">
        <h2 className="text-[14vw] md:text-[12vw] leading-none font-sans font-bold tracking-tighter lowercase select-none text-[#f4f4f4] w-full text-center">
          abhinand k s
        </h2>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 w-full items-end font-medium">
        <div className="flex flex-col gap-6">
          <a href="#contact" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 font-bold">Contact</a>
          <p className="text-white/60 font-mono text-[9px] md:text-[10px]">
            &copy; {new Date().getFullYear()} Abhinand K S | Built with React
          </p>
        </div>

        <div className="flex flex-col gap-2 md:items-center">
          <a href="mailto:abhinandks2255@gmail.com" className="flex items-center gap-1.5 underline hover:text-white transition-colors underline-offset-4 decoration-1 lowercase">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            abhinandks2255@gmail.com
          </a>
          <a href="https://wa.me/917736650217" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 underline hover:text-white transition-colors underline-offset-4 decoration-1">
            <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 001.37 5.054L2 22l5.075-1.33a9.96 9.96 0 004.93 1.302h.005c5.507 0 9.991-4.479 9.992-9.986.002-2.667-1.034-5.176-2.92-7.065C17.198 3.032 14.69 2 12.012 2zm5.836 14.16c-.3.84-1.545 1.545-2.13 1.62-.54.075-1.245.105-3.69-.9-3.12-1.275-5.115-4.44-5.265-4.65-.15-.195-1.215-1.62-1.215-3.09 0-1.47.765-2.19 1.035-2.475.27-.285.585-.36.78-.36.195 0 .39 0 .555.015.18.008.42-.075.66.495.255.6.87 2.115.945 2.265.075.15.135.33.03.54-.105.21-.225.345-.345.495-.12.15-.255.315-.36.435-.12.12-.24.255-.105.48.135.225.6 1 .87 1.245.345.315.615.42.87.54.255.12.39.06.54-.12.15-.18.66-.765.84-.96.18-.195.36-.15.6.06.24.21 1.515.75 1.77.87.255.12.42.18.48.285.06.105.06.615-.24 1.455z" />
            </svg>
            WhatsApp: +91 7736650217
          </a>

          <a href="https://instagram.com/ft_abhinand_" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 underline hover:text-white transition-colors underline-offset-4 decoration-1">
            <svg className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            Instagram: @ft_abhinand_
          </a>
          <a href="#" className="underline hover:text-white transition-colors underline-offset-4 decoration-1 font-bold">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
