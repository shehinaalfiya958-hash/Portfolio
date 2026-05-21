
import React from "react";

function Skills() {
  // Structured data array to keep the markup clean and modular
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
        </svg>
      ),
      borderColor: "hover:border-violet-500/40",
      accentColor: "from-violet-500 to-purple-500",
      textColor: "text-violet-400",
      bgBadge: "bg-violet-950/30 text-violet-300 border-violet-500/10",
      skillsList: [
        { name: "HTML5", level: "90%" },
        { name: "CSS3", level: "85%" },
      ]
    },
    {
      title: "Engineering Core",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 0 1-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0 1 15 18.257V17.25m6-12V15a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 15V5.25m18 0A2.25 2.25 0 0 0 18.75 3H5.25A2.25 2.25 0 0 0 3 5.25m18 0V12a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 12V5.25" />
        </svg>
      ),
      borderColor: "hover:border-fuchsia-500/40",
      accentColor: "from-fuchsia-500 to-purple-600",
      textColor: "text-fuchsia-400",
      bgBadge: "bg-fuchsia-950/30 text-fuchsia-300 border-fuchsia-500/10",
      skillsList: [
        { name: "Basic Computer Knowledge", level: "95%" },
        { name: "Hardware Systems", level: "75%" },
      ]
    },
    {
      title: "Professional Attributes",
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
        </svg>
      ),
      borderColor: "hover:border-purple-500/40",
      accentColor: "from-purple-500 to-violet-600",
      textColor: "text-purple-400",
      bgBadge: "bg-purple-950/30 text-purple-300 border-purple-500/10",
      skillsList: [
        { name: "Communication Skill", level: "90%" },
        { name: "Team Integration", level: "85%" },
      ]
    }
  ];

  return (
    <section className="relative overflow-hidden bg-black/95 text-white py-20 px-6 sm:px-10 rounded-[3rem] border border-violet-500/20 shadow-[0_0_100px_-20px_rgba(139,92,246,0.15)] m-4 md:m-8 max-w-20xl mx-auto transition duration-500 hover:border-violet-500/30">
      
      {/* Background ambient lighting fields */}
      <div className="absolute top-0 left-10 w-[35rem] h-[35rem] bg-violet-600/5 rounded-full blur-[160px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-10 w-[35rem] h-[35rem] bg-fuchsia-600/5 rounded-full blur-[160px] pointer-events-none"></div>

      {/* Modern Split Header Row */}
      <div className="relative flex flex-col md:flex-row md:items-end justify-between border-b border-zinc-900 pb-10 mb-14 gap-6">
        <div>
          <span className="text-xs font-bold tracking-widest text-violet-400 uppercase bg-violet-950/50 border border-violet-500/30 px-3 py-1.5 rounded-lg">
            Capabilities
          </span>
          <h2 className="text-4xl lg:text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-purple-200 to-fuchsia-400 tracking-wider mt-4">
            Skills & Expertise
          </h2>
        </div>
        <p className="text-zinc-400 max-w-md md:text-right text-sm sm:text-base leading-relaxed">
          An organized overview of my engineering competencies, technical systems knowledge, and communication strengths.
        </p>
      </div>

      {/* Widescreen Responsive Dashboard Grid */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
        {skillCategories.map((cat, idx) => (
          <div 
            key={idx} 
            className={`group h-full bg-zinc-950/20 border border-zinc-900/80 ${cat.borderColor} p-8 rounded-[2.5rem] transition-all duration-300 backdrop-blur-xl flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.5)]`}
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`p-3 rounded-2xl bg-zinc-900 border border-zinc-800 ${cat.textColor} shadow-[0_0_15px_rgba(139,92,246,0.1)] group-hover:scale-105 transition-transform duration-300`}>
                  {cat.icon}
                </div>
                <h3 className="text-xl font-extrabold tracking-wide text-zinc-100 group-hover:text-white transition-colors">
                  {cat.title}
                </h3>
              </div>

              {/* Skill Bars Section */}
              <div className="space-y-6">
                {cat.skillsList.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-sm">
                      <span className="font-semibold text-zinc-300 tracking-wide">{skill.name}</span>
                      <span className={`font-mono text-xs font-bold ${cat.textColor}`}>{skill.level}</span>
                    </div>
                    {/* Progress Bar Track */}
                    <div className="w-full h-2 bg-zinc-900/80 border border-zinc-800/60 rounded-full overflow-hidden">
                      {/* Animated Shaded Fill */}
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r ${cat.accentColor} shadow-[0_0_8px_rgba(139,92,246,0.4)] transition-all duration-500`}
                        style={{ width: skill.level }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Micro Tag Badges Footer */}
            <div className="flex flex-wrap gap-2 mt-8 pt-6 border-t border-zinc-900/60">
              {cat.skillsList.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-lg border backdrop-blur-sm ${cat.bgBadge}`}
                >
                  {skill.name.split(' ')[0]} {/* Takes the first word as a short tag */}
                </span>
              ))}
            </div>

          </div>
        ))}
      </div>

    </section>
  );
}

export default Skills;