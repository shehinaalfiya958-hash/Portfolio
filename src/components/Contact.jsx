
      
import React from "react";

function Contact() {
  return (
    <section className="relative overflow-hidden bg-black/95 text-white py-20 px-6 sm:px-10 rounded-[3rem] border border-violet-500/20 shadow-[0_0_100px_-20px_rgba(139,92,246,0.15)] m-4 md:m-8 max-w-20xl mx-auto transition duration-500 hover:border-violet-500/30">
      
      {/* --- Smoothly Curved Ambient Background Glow Blobs --- */}
      <div className="absolute top-0 left-0 w-[35rem] h-[35rem] bg-violet-900/10 rounded-[50%_30%_50%_40%] blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-[35rem] h-[35rem] bg-fuchsia-900/10 rounded-[40%_60%_30%_50%] blur-[150px] pointer-events-none"></div>

      {/* --- Modern Split Header Row --- */}
      <div className="relative flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-900 pb-10 mb-14 gap-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase bg-violet-950/50 border border-violet-500/30 px-4 py-2 rounded-full">
            Get In Touch
          </span>
          <h2 className="text-4xl lg:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-200 to-fuchsia-400 tracking-wider mt-4">
            Let's Connect
          </h2>
        </div>
        <p className="text-zinc-400 max-w-sm md:text-right text-sm sm:text-base leading-relaxed">
          Reach out for collaborations, academic inquiries, or technical projects. I will get back to you as soon as possible.
        </p>
      </div>

      {/* --- Big Template Two-Column Grid Layout --- */}
      <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Left Column: Direct Contact Action Grid (Takes 7/12 cols) */}
        <div className="lg:col-span-7 space-y-4 flex flex-col justify-center">
          
          {/* Email Container Card */}
          <div className="group relative bg-zinc-950/40 border border-zinc-900 hover:border-violet-500/30 p-6 sm:p-8 rounded-[2.5rem] transition duration-300 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Violet Icon Frame */}
              <div className="p-4 rounded-2xl bg-violet-950/50 border border-violet-500/30 text-violet-400 shadow-[0_0_15px_rgba(139,92,246,0.15)] group-hover:scale-105 transition duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0l-7.5-4.615a2.25 2.25 0 0 1-1.07-1.916V6.75" />
                </svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-violet-400 uppercase tracking-widest block mb-0.5">Drop an email</span>
                <span className="text-base sm:text-lg font-bold text-zinc-200 group-hover:text-white transition duration-200 break-all">
                  shehina1234@gmail.com
                </span>
              </div>
            </div>
            
            {/* Functional Link Action Action */}
            <a 
              href="mailto:shehina1234@gmail.com"
              className="text-xs font-bold uppercase tracking-wider text-zinc-400 bg-zinc-900 border border-zinc-800 hover:border-violet-500/40 hover:text-white px-4 py-2.5 rounded-xl text-center transition duration-200 shrink-0"
            >
              Email Me
            </a>
          </div>

          {/* Mobile Container Card */}
          <div className="group relative bg-zinc-950/40 border border-zinc-900 hover:border-fuchsia-500/30 p-6 sm:p-8 rounded-[2.5rem] transition duration-300 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.4)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Fuchsia Icon Frame */}
              <div className="p-4 rounded-2xl bg-fuchsia-950/50 border border-fuchsia-500/30 text-fuchsia-400 shadow-[0_0_15px_rgba(217,70,239,0.15)] group-hover:scale-105 transition duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" />
                </svg>
              </div>
              <div>
                <span className="text-[11px] font-bold text-fuchsia-400 uppercase tracking-widest block mb-0.5">Call directly</span>
                <span className="text-base sm:text-lg font-bold text-zinc-200 group-hover:text-white transition duration-200 tracking-wide">
                  +91 9867543213
                </span>
              </div>
            </div>

            {/* Functional Call Action */}
            <a 
              href="tel:+919867543213"
              className="text-xs font-bold uppercase tracking-wider text-zinc-400 bg-zinc-900 border border-zinc-800 hover:border-fuchsia-500/40 hover:text-white px-4 py-2.5 rounded-xl text-center transition duration-200 shrink-0"
            >
              Call Now
            </a>
          </div>

        </div>

        {/* Right Column: Decorative Card Feature (Takes 5/12 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-br from-violet-950/20 via-purple-950/10 to-zinc-950/40 border border-zinc-900 p-8 rounded-[2.5rem] flex flex-col justify-between shadow-inner">
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-zinc-200 tracking-wide">
              Based in Kerala, India 📍
            </h3>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Available for communication during standard weekday engineering hours. Let's build something exceptional together!
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-900/60 flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 uppercase tracking-widest">
              Response Time
            </span>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950/30 border border-emerald-500/20 px-3 py-1 rounded-full animate-pulse">
              Under 24 Hours
            </span>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Contact;