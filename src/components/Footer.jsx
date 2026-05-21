import React from "react";

function Footer() {
  return (
    <footer className="relative mt-20 bg-zinc-950/60 backdrop-blur-xl border-t border-violet-500/20 rounded-t-[3.5rem] px-6 py-12 md:py-16 overflow-hidden shadow-[0_-15px_50px_-20px_rgba(139,92,246,0.2)]">
      
      {/* Background Subtle Shaded Glow Blobs */}
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-violet-900/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-fuchsia-900/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Main 3-Column Grid Container */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-start relative z-10">
        
        {/* LEFT SECTION: Heading & Passion Content (Takes 5/12 cols) */}
        <div className="md:col-span-5 space-y-4 text-center md:text-left">
          <h3 className="text-2xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-200 to-fuchsia-400">
            SHEHINA BEEVI R<span className="text-fuchsia-500">.</span>
          </h3>
          <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mx-auto md:mx-0">
            A passionate Computer Engineering student driven by crafting innovative digital solutions, clean system designs, and immersive web experiences. Constantly learning and transforming complex code into beautiful interfaces.
          </p>
        </div>

        {/* MIDDLE SECTION: Navbar Links (Takes 3/12 cols) */}
        <div className="md:col-span-3 text-center md:text-left space-y-4">
          <h4 className="text-sm font-bold tracking-widest uppercase text-violet-400">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-sm">
            {["Home", "About", "Education", "Skills"].map((link) => (
              <li key={link}>
                <a 
                  href={`#${link.toLowerCase()}`} 
                  className="text-zinc-400 hover:text-white transition duration-200 hover:underline decoration-violet-500 underline-offset-4"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* RIGHT SECTION: Contact Icons & Info (Takes 4/12 cols) */}
        <div className="md:col-span-4 text-center md:text-left space-y-4">
          <h4 className="text-sm font-bold tracking-widest uppercase text-fuchsia-400">
            Contact Me
          </h4>
          <ul className="space-y-3.5 text-zinc-400 text-sm flex flex-col items-center md:items-start">
            
            {/* Email Row */}
            <li className="flex items-center gap-3 group">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-violet-400 group-hover:border-violet-500/40 transition duration-300 shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0l-7.5-4.615a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>
              <a href="mailto:shehina1234@gmail.com" className="hover:text-white transition duration-200">
                shehina1234@gmail.com
              </a>
            </li>

            {/* Phone Row */}
            <li className="flex items-center gap-3 group">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-fuchsia-400 group-hover:border-fuchsia-500/40 transition duration-300 shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                </svg>
              </div>
              <a href="tel:+919867543213" className="hover:text-white transition duration-200">
                +91 9867543213
              </a>
            </li>

            {/* Location Row */}
            <li className="flex items-center gap-3 group">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-violet-400 group-hover:border-violet-500/40 transition duration-300 shadow-md">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z" />
                </svg>
              </div>
              <span className="text-zinc-400">Vilappilsala, Trivandrum</span>
            </li>

          </ul>
        </div>

      </div>

      {/* Bottom Copyright Line */}
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-zinc-900/60 text-center text-xs text-zinc-600 tracking-wider relative z-10">
        © {new Date().getFullYear()} SHEHINA BEEVI R. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;