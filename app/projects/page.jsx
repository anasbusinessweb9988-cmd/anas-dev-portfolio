// app/projects/page.jsx
export default function ProjectsPage() {
  const placeholderProjects = [
    { title: "E-commerce Web App", desc: "A full-featured online store in development." },
    { title: "Gym Website", desc: "A modern responsive website for fitness enthusiasts coming soon." },
    { title: "Creative Personal Project", desc: "A unique, original project showcasing my design and coding skills." },
  ];

  return (
    <section className="min-h-screen bg-black text-white flex flex-col items-center px-6 py-20">
      
      <h1 className="text-5xl font-bold mb-8">Projects</h1>

      <p className="text-gray-400 text-xl text-center max-w-3xl mb-12">
        I’m currently building several web applications. More projects will be added here soon as I continue developing my skills.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl w-full">
        
        {placeholderProjects.map((project, idx) => (
         <div 
  key={idx} 
  className="group relative bg-neutral-900/50 backdrop-blur-xl p-8 rounded-2xl border border-white/10 hover:border-cyan-500/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(6,182,212,0.3)] overflow-hidden"
>
  {/* The "Glow" background effect that appears on hover */}
  <div className="absolute -inset-px bg-gradient-to-br from-cyan-500 to-purple-600 opacity-0 group-hover:opacity-10 transition-opacity duration-500" />
  
  <div className="relative z-10">
    <div className="flex justify-between items-start mb-4">
      <h2 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">
        {project.title}
      </h2>
      <span className="text-[10px] uppercase tracking-widest px-2 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded">
        In Progress
      </span>
    </div>
    
    <p className="text-gray-400 leading-relaxed mb-6">
      {project.desc}
    </p>

    <div className="flex items-center text-sm font-semibold text-cyan-400 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-[-10px] group-hover:translate-x-0">
      View Details <span className="ml-2">→</span>
    </div>
  </div>
</div>

        ))}

      </div>
    </section>
  );
}
