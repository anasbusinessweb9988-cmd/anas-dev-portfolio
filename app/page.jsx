// app/page.tsx
import Link from "next/link"

export default function Home() {
  return (
    <div className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center overflow-hidden">
      
      {/* Premium Background Ambient Glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Hero Container */}
      <div className="relative z-10 max-w-5xl text-center px-6">
        
        {/* Status Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-xs font-medium tracking-widest uppercase text-gray-400">Available for 2025 Projects</span>
        </div>
        
        {/* Responsive Heading: Refined weight and tracking */}
        <h1 className="text-5xl md:text-8xl font-black mb-8 tracking-tighter leading-[1.1] bg-gradient-to-b from-white to-gray-500 bg-clip-text text-transparent">
          Engineering digital <br className="hidden md:block" /> 
          <span className="bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text">experiences.</span>
        </h1>

        {/* Responsive Text: Better line height and width */}
        <p className="text-lg md:text-2xl mb-12 text-gray-400 max-w-3xl mx-auto leading-relaxed font-medium">
          I&apos;m <span className="text-white">Anas</span>, a 15-year-old developer building high-performance 
          applications with <span className="text-white">Next.js</span>, <span className="text-white">Python</span>, 
          and <span className="text-white">Rust</span>.
        </p>

        {/* Action Buttons: Premium padding and shadow */}
        <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
          <Link 
            href="/projects" 
            className="group w-full sm:w-auto px-10 py-4 bg-white text-black rounded-2xl font-bold hover:bg-cyan-400 hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-cyan-500/40"
          >
            Explore Projects
          </Link>
          <Link 
            href="/contact" 
            className="w-full sm:w-auto px-10 py-4 bg-neutral-900/50 border border-white/10 rounded-2xl font-bold hover:bg-white hover:text-black transition-all duration-300"
          >
            Contact Me
          </Link>
        </div>
      </div>

      {/* Modern Footer */}
      <footer className="absolute bottom-8 w-full text-center px-4">
        <div className="h-px w-full max-w-[200px] bg-gradient-to-r from-transparent via-white/10 to-transparent mx-auto mb-6" />
        <p className="text-gray-600 text-[10px] uppercase tracking-[0.2em]">
          Designed & Built by Anas • 2025 Edition
        </p>
      </footer>
    </div>
  )
}
