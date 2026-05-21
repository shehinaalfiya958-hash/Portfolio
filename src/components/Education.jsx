 

 import React from "react";

function Education() {
  return (
    <section className="relative w-full max-w-20xl mx-auto mt-16 px-4 sm:px-8 overflow-hidden">
      
      {/* --- Deep Cyber Violet Ambient Glow Blobs --- */}
      <div className="absolute -top-40 -right-20 w-[45rem] h-[45rem] bg-violet-900/15 rounded-[50%_40%_60%_50%] blur-[140px] pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-20 w-[45rem] h-[45rem] bg-fuchsia-900/10 rounded-[40%_60%_30%_50%] blur-[140px] pointer-events-none"></div>

      {/* --- Big Template Container with pronounced 3.5rem Curved Edges --- */}
      <div className="relative z-10 w-full bg-zinc-950/40 backdrop-blur-xl border border-violet-500/20 rounded-[3.5rem] p-8 md:p-14 shadow-[0_0_80px_-20px_rgba(139,92,246,0.3)] hover:border-violet-500/40 transition duration-500">
        
        {/* Curved Status Badge pill */}
        <div className="flex justify-center md:justify-start mb-6">
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase bg-violet-950/40 border border-violet-500/30 px-5 py-2 rounded-full shadow-inner">
            Timeline
          </span>
        </div>

        {/* Big Screen Responsive Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: Large Font Heading with Modern Underline */}
          <div className="lg:col-span-5 space-y-4 text-center md:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-200 to-fuchsia-300 tracking-wide leading-tight">
              Qualification
            </h2>
            
            {/* --- Premium Gradient Underline / Divider Line --- */}
            <div className="w-32 h-1.5 bg-gradient-to-r from-violet-600 via-purple-500 to-fuchsia-500 rounded-full mx-auto md:mx-0 shadow-[0_0_15px_rgba(139,92,246,0.6)]"></div>
            
            <p className="text-zinc-500 text-sm max-w-xs mx-auto md:mx-0 pt-3 leading-relaxed">
              Academic milestones and educational foundations that built my core engineering journey.
            </p>
          </div>

          {/* RIGHT COLUMN: Qualification Items with Smooth Curved Edges */}
          <div className="lg:col-span-7 space-y-5 w-full">
            
            {/* SSLC Card */}
            <div className="group relative bg-zinc-950/60 border border-zinc-900 hover:border-violet-500/30 p-6 sm:p-8 rounded-[2.5rem] transition duration-300 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] flex items-center gap-5">
              {/* Animated Inner Bullet */}
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-[0_0_15px_rgba(139,92,246,0.7)] shrink-0 group-hover:scale-110 transition duration-300"></div>
              <div>
                <span className="block text-xs font-bold text-violet-400 uppercase tracking-widest mb-1">Secondary Education</span>
                <div className="text-lg sm:text-xl font-extrabold text-zinc-100 group-hover:text-white transition duration-200">
                  SSLC <span className="text-zinc-600 font-normal mx-2">—</span> <span className="font-medium text-zinc-400">GGHSS Cotton Hill</span>
                </div>
              </div>
            </div>

            {/* Plus Two Card */}
            <div className="group relative bg-zinc-950/60 border border-zinc-900 hover:border-fuchsia-500/30 p-6 sm:p-8 rounded-[2.5rem] transition duration-300 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] flex items-center gap-5">
              {/* Animated Inner Bullet */}
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-[0_0_15px_rgba(139,92,246,0.7)] shrink-0 group-hover:scale-110 transition duration-300"></div>
              <div>
                <span className="block text-xs font-bold text-fuchsia-400 uppercase tracking-widest mb-1">Higher Secondary</span>
                <div className="text-lg sm:text-xl font-extrabold text-zinc-100 group-hover:text-white transition duration-200">
                  Plus Two <span className="text-zinc-600 font-normal mx-2">—</span> <span className="font-medium text-zinc-400">GGHSS Cotton Hill</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Education;