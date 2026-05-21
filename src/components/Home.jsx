 import React from "react";

function Home() {
  return (
    <section className="relative overflow-hidden bg-black/95 text-white min-h-[85vh] flex flex-col justify-center items-center py-20 px-6 text-center rounded-[2.5rem] border border-violet-500/20 shadow-[0_0_80px_-15px_rgba(139,92,246,0.2)] m-4 md:m-8 transition duration-500 hover:border-violet-500/30">
      
      {/* Dynamic Complex Ambient Glows */}
      <div className="absolute top-12 left-12 w-72 h-72 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-12 right-12 w-80 h-80 bg-fuchsia-600/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30rem] h-[30rem] bg-purple-900/5 rounded-full blur-[180px] pointer-events-none"></div>

      {/* Main Grid Wrapper */}
      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center gap-8">
        
        {/* --- Profile Image Container --- */}
        <div className="relative group">
          {/* Animated Gradient Border Ring */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-600 rounded-full blur-sm opacity-75 group-hover:opacity-100 transition duration-500 group-hover:duration-200 animate-tilt"></div>
          
          {/* Main Frame */}
          <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden bg-zinc-900 border-4 border-black shadow-2xl">
            {/* REPLACE THE SRC URL BELOW WITH YOUR ACTUAL IMAGE PATH */}
            <img 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400&h=400" 
              alt="Shehina Beevi R Profile" 
              className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition duration-500"
            />
          </div>
          
          {/* Small Status Glow Badge */}
          <div className="absolute bottom-2 right-2 w-5 h-5 bg-emerald-500 border-4 border-black rounded-full shadow-[0_0_12px_rgba(16,185,129,0.6)] animate-pulse" title="Available for Projects"></div>
        </div>

        {/* --- Header Content Block --- */}
        <div className="space-y-4 max-w-3xl mt-4">
          <div className="inline-flex items-center gap-2 bg-violet-950/40 border border-violet-500/20 px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold tracking-wider uppercase text-violet-300 backdrop-blur-sm shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            🚀 Welcome to my portfolio
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-wider leading-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-200 to-fuchsia-400 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
            SHEHINA BEEVI R
          </h1>

          <p className="text-lg sm:text-xl md:text-2xl font-bold text-violet-200/90 tracking-wide max-w-xl mx-auto">
            Diploma Computer Engineering Student
          </p>
          
          <p className="text-sm sm:text-base text-zinc-400 font-medium max-w-2xl mx-auto leading-relaxed pt-2">
            Passionate tech builder focused on engineering hardware systems, mastering software architectures, and creating responsive web applications.
          </p>
        </div>

        {/* --- Call to Action & Interactions --- */}
        <div className="flex flex-wrap justify-center gap-4 mt-4 w-full">
          {/* Main Primary Button */}
          <a 
            href="#contact" 
            className="group relative px-8 py-3.5 rounded-2xl font-bold overflow-hidden shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)] transition duration-300"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-300 group-hover:scale-105"></span>
            <span className="relative flex items-center gap-2 text-white">
              Get In Touch 
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </span>
          </a>

          {/* Secondary Outline Button */}
          <a 
            href="#projects" 
            className="group px-8 py-3.5 rounded-2xl font-bold bg-zinc-950/40 border border-zinc-800 hover:border-violet-500/40 text-zinc-300 hover:text-white transition duration-300 backdrop-blur-sm"
          >
            View Projects
          </a>
        </div>

        {/* --- Quick Metrics Block --- */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8 max-w-2xl w-full mt-10 pt-10 border-t border-zinc-900/60">
          <div className="p-4 rounded-2xl bg-zinc-950/20 border border-zinc-900/40 backdrop-blur-sm">
            <h4 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-purple-300">GPT-TVM</h4>
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mt-1">Institution</p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-950/20 border border-zinc-900/40 backdrop-blur-sm">
            <h4 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-purple-300">2026</h4>
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mt-1">Timeline</p>
          </div>
          <div className="p-4 rounded-2xl bg-zinc-950/20 border border-zinc-900/40 backdrop-blur-sm col-span-2 sm:col-span-1">
            <h4 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-violet-400 to-purple-300">Hardware & Web</h4>
            <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold mt-1">Focus Areas</p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Home;