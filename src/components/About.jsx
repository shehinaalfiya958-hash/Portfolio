
import React from "react";

function About() {
  return (
    <section className="relative w-full max-w-20xl mx-auto mt-16 px-4 sm:px-8 overflow-hidden">
      
      {/* --- Deep Liquid Shaded Background Edges (Organic Glow Blobs) --- */}
      <div className="absolute -top-40 -left-20 w-[45rem] h-[45rem] bg-violet-900/15 rounded-[50%_40%_60%_50%] blur-[140px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-20 w-[45rem] h-[45rem] bg-fuchsia-900/10 rounded-[40%_60%_30%_50%] blur-[140px] pointer-events-none"></div>
      <div className="absolute top-1/4 right-1/3 w-96 h-96 bg-purple-600/5 rounded-full blur-[120px] pointer-events-none"></div>

      {/* --- Large Template Dashboard Container with 3.5rem Curved Edges --- */}
      <div className="relative z-10 w-full bg-zinc-950/50 backdrop-blur-xl border border-violet-500/20 rounded-[3.5rem] p-8 md:p-14 shadow-[0_0_80px_-20px_rgba(139,92,246,0.3)] hover:border-violet-500/40 transition duration-500">
        
        {/* Curvature-Matched Introduction Pill */}
        <div className="flex justify-center md:justify-start mb-6">
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase bg-violet-950/40 border border-violet-500/30 px-5 py-2 rounded-full shadow-inner">
            Introduction
          </span>
        </div>

        {/* Big Screen Responsive Layout Matrix */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Extensive Typography & Narrative (Takes 7/12 layout rows) */}
          <div className="lg:col-span-7 space-y-6 text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-200 to-fuchsia-300 tracking-wide leading-tight">
              About Me
            </h2>
            
            {/* Shaded Rounded Accent Bar */}
            <div className="w-24 h-2 bg-gradient-to-r from-violet-600 to-fuchsia-500 rounded-full mx-auto md:mx-0 shadow-[0_0_15px_rgba(139,92,246,0.5)]"></div>

            <p className="text-zinc-200 text-lg md:text-xl leading-relaxed font-normal pt-4">
              Hello! I'm{" "}
              <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-fuchsia-300">
                Shehina Beevi R
              </span>
              , a tech enthusiast from Vilappilsala.
            </p>

            <p className="text-zinc-400 text-base md:text-lg leading-9">
              I am currently pursuing a{" "}
              <span className="font-bold italic text-violet-400 border-b border-violet-500/20 pb-1">
                Diploma in Computer Engineering
              </span>{" "}
              at Govt Womens Polytechnic College, Kaimanam, TVM. My academic path is centered around mastering hardware infrastructures, computing logic system architectures, and engineering modern frontend user interfaces.
            </p>
          </div>

          {/* Right Column: Visual Component Cards with Nested Curves (Takes 5/12 layout rows) */}
          <div className="lg:col-span-5 grid grid-cols-1 gap-6 w-full">
            
            {/* Feature Dashboard Card 1 */}
            <div className="group bg-zinc-950/60 border border-zinc-900 hover:border-violet-500/30 p-8 rounded-[2.5rem] transition duration-300 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
              <span className="text-[11px] font-bold text-violet-400 uppercase tracking-widest bg-violet-950/30 px-3 py-1 rounded-full border border-violet-500/10">
                Primary Track
              </span>
              <h4 className="text-xl font-bold text-zinc-100 mt-4 group-hover:text-violet-300 transition duration-300">
                Computer Engineering
              </h4>
              <p className="text-sm text-zinc-500 mt-2 leading-relaxed">
                Specializing in digital computing systems, software architectures, logic design, and interactive responsive technologies.
              </p>
            </div>

            {/* Feature Dashboard Card 2 */}
            <div className="group bg-zinc-950/60 border border-zinc-900 hover:border-fuchsia-500/30 p-8 rounded-[2.5rem] transition duration-300 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)]">
              <span className="text-[11px] font-bold text-fuchsia-400 uppercase tracking-widest bg-fuchsia-950/30 px-3 py-1 rounded-full border border-fuchsia-500/10">
                Academic Hub
              </span>
              <h4 className="text-xl font-bold text-zinc-100 mt-4 group-hover:text-fuchsia-300 transition duration-300">
                GWPTC Kaimanam
              </h4>
              <p className="text-sm text-zinc-500 mt-2 leading-relaxed">
                Building technical leadership skills and formal vocational training principles inside Trivandrum (TVM).
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;