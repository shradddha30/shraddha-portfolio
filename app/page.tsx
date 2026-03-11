import React from 'react';

export default function Portfolio() {
  const projects = [
    {
      title: "Interactive Car Showcase",
      desc: "A high-end creative project featuring advanced GSAP scroll animations and parallax effects. It demonstrates high-performance front-end engineering and immersive UI design.",
      tech: ["GSAP", "JavaScript", "Vercel", "CSS3"],
      isLatest: true,
      url: "https://car-scroll-animation-beta.vercel.app/" 
    },
    {
      title: "KaroPitch Platform",
      desc: "A business-focused landing page designed for pitching ideas. Built with a focus on clean user flow, modern aesthetics, and responsive layout for professional presentations.",
      tech: ["HTML5", "CSS3", "GitHub Pages", "JavaScript"],
      isLatest: false,
      url: "https://shradddha30.github.io/KaroPitchProject/" 
    },
    {
      title: "IIT BHU Landing Page",
      desc: "A structured educational portal developed for IIT BHU. Prioritizes information architecture, fast loading times, and a clean, institutional design system.",
      tech: ["React", "Tailwind CSS", "Vercel"],
      isLatest: false,
      url: "https://iit-bhu-landing-page.vercel.app/" 
    }
  ];

  const skills = ["JavaScript (ES6+)", "React.js", "Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Git & GitHub", "Firebase"];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 selection:bg-blue-500/30 font-sans">
      
      {/* --- Navigation --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="text-xl font-bold tracking-tighter text-white uppercase">
            SHRADDHA<span className="text-blue-500">.</span>DEV
          </span>
          <div className="hidden md:flex gap-10 text-xs font-bold uppercase tracking-widest">
            <a href="#projects" className="hover:text-blue-400 transition cursor-pointer">Projects</a>
            <a href="#skills" className="hover:text-blue-400 transition cursor-pointer">Skills</a>
            <a href="https://github.com/shradddha30" target="_blank" className="text-blue-500 border border-blue-500/50 px-4 py-2 rounded-full hover:bg-blue-500 hover:text-white transition">GitHub</a>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-40 pb-20">
        
        {/* --- Hero Section --- */}
        <section className="mb-40">
          <div className="inline-block px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/5 text-blue-400 text-xs font-bold mb-6 uppercase tracking-widest">
            Ready for Opportunities
          </div>
          <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
            Building digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">experiences.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed font-light">
            Hi, I’m Shraddha — a passionate developer who turns ideas into reality through code. 
            Currently focusing on building modern web applications with a focus on clean UI and smooth performance. 🚀
          </p>
        </section>

        {/* --- Skills Section --- */}
        <section id="skills" className="mb-40">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-8">Technical Stack</h2>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill) => (
              <span key={skill} className="px-5 py-3 bg-slate-900/50 border border-slate-800 rounded-xl text-sm font-medium hover:border-blue-500/50 transition duration-300">
                {skill}
              </span>
            ))}
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects">
          <div className="flex justify-between items-end mb-16">
            <div>
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-[0.3em] mb-4">Portfolio</h2>
              <h3 className="text-4xl font-bold text-white tracking-tight">Live Projects</h3>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <a 
                key={index} 
                href={project.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`group relative p-1 rounded-3xl transition-all duration-500 hover:-translate-y-2 block ${
                  project.isLatest ? 'bg-gradient-to-br from-blue-500/40 to-transparent' : 'bg-slate-800/20'
                }`}
              >
                <div className="bg-[#030a1c] p-10 rounded-[22px] h-full border border-slate-800/50 group-hover:border-blue-500/30 transition">
                  {project.isLatest && (
                    <div className="flex items-center gap-2 mb-6">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                      <span className="text-[10px] font-black tracking-[0.2em] text-blue-400 uppercase">Featured Project</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition tracking-tight">
                      {project.title}
                    </h3>
                    <svg className="w-5 h-5 text-slate-600 group-hover:text-blue-500 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </div>

                  <p className="text-slate-400 mb-8 text-base leading-relaxed font-light">
                    {project.desc}
                  </p>
                  
                  <div className="flex gap-2 flex-wrap mt-auto">
                    {project.tech.map(t => (
                      <span key={t} className="text-[10px] px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 font-mono tracking-tighter uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>

      </main>

      <footer className="py-20 text-center border-t border-slate-900/50">
        <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em]">
          Designed & Built by Shraddha © {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
}