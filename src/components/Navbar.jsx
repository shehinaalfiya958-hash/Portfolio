import React, { useState } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = ["Home", "About", "Education", "Skills"];

  return (
    <nav className="fixed top-5 left-0 right-0 z-50 w-full max-w-5xl mx-auto px-4 select-none">
      {/* --- Premium Outer Cyber Container with Glowing Shadows --- */}
      <div className="relative bg-zinc-950/60 backdrop-blur-xl border border-violet-500/20 rounded-full px-6 py-3.5 shadow-[0_15px_50px_-20px_rgba(139,92,246,0.4)] transition duration-500 hover:border-violet-500/40 group">
        
        {/* Subtle internal neon linear lighting line across top frame */}
        <div className="absolute top-0 inset-x-12 h-[1px] bg-gradient-to-r from-transparent via-violet-500/30 to-transparent"></div>

        <div className="flex items-center justify-between">
          
          {/* Neon Identity Logo */}
          <div className="flex-shrink-0">
            <a href="#home" className="relative font-black text-2xl tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-200 to-fuchsia-400 drop-shadow-[0_0_15px_rgba(168,85,247,0.4)] group-hover:scale-105 transition duration-300 block">
              SHEHINA<span className="text-fuchsia-500">.</span>
            </a>
          </div>

          {/* Desktop Core Links with Premium Hover Interaction */}
          <div className="hidden md:flex items-center space-x-1 bg-zinc-900/40 border border-zinc-800/60 p-1 rounded-full">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="relative text-sm font-semibold text-zinc-400 hover:text-white px-5 py-2 rounded-full transition duration-300 ease-out overflow-hidden group/item"
              >
                {/* Glowing capsule hover backdrop */}
                <span className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-fuchsia-600/10 opacity-0 group-hover/item:opacity-100 rounded-full blur-sm transition duration-300"></span>
                <span className="absolute bottom-1 inset-x-5 h-[1.5px] bg-violet-400 scale-x-0 group-hover/item:scale-x-100 transition duration-300 origin-center"></span>
                
                <span className="relative z-10">{item}</span>
              </a>
            ))}
          </div>

          {/* Eye-catching Magnetic 'Contact' Action Button */}
          <div className="hidden md:block">
            <a 
              href="#contact" 
              className="relative inline-flex items-center justify-center font-bold text-xs uppercase tracking-widest text-white px-6 py-2.5 rounded-full overflow-hidden transition duration-300 transform hover:scale-[1.03] active:scale-95 group/btn shadow-[0_0_20px_rgba(139,92,246,0.3)]"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 group-hover/btn:from-violet-500 group-hover/btn:to-fuchsia-500 transition duration-300"></span>
              {/* Internal dynamic bright reflex shine overlay */}
              <span className="absolute top-0 -inset-full h-full w-1/2 z-5 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/btn:animate-shine"></span>
              <span className="relative z-10 flex items-center gap-1.5">
                Contact
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-3.5 h-3.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.75M21 12H3" />
                </svg>
              </span>
            </a>
          </div>

          {/* Neon Hamburger Icon for Mobile Screens */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-full text-zinc-400 hover:text-violet-400 bg-zinc-900/50 border border-zinc-800 focus:outline-none transition duration-200"
            >
              <svg className="h-5 w-5 transform transition duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* --- Highly Stylized Liquid Mobile Dropdown Drawer --- */}
      <div 
        className={`md:hidden mt-3 w-full transform transition-all duration-300 origin-top ${
          isOpen ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-95 pointer-events-none absolute"
        }`}
      >
        <div className="bg-zinc-950/95 backdrop-blur-2xl border border-violet-500/20 rounded-[2.5rem] p-4 space-y-1 shadow-[0_25px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
          {/* Subtle decoration inside mobile panel */}
          <div className="absolute -top-10 -right-10 w-24 h-24 bg-violet-600/10 rounded-full blur-xl pointer-events-none"></div>
          
          {navItems.map((item) => (
            <a 
              key={item}
              href={`#${item.toLowerCase()}`} 
              onClick={() => setIsOpen(false)}
              className="block text-center font-medium text-zinc-300 hover:text-white py-3.5 rounded-2xl hover:bg-violet-950/30 border border-transparent hover:border-violet-500/10 transition duration-200"
            >
              {item}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={() => setIsOpen(false)}
            className="block text-center font-bold text-sm tracking-wider uppercase text-white bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3.5 mt-3 rounded-full shadow-lg active:scale-95 transition duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;