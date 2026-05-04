'use client'
import { 
  Code2, Terminal, Cpu, Layout, 
  Database, Zap, Brain, // Removed Github from here
  Layers, Globe, Box, Rocket 
} from 'lucide-react'

export default function SkillsPage() {
  const skillCategories = [
    {
      title: "Languages",
      icon: <Code2 className="w-5 h-5 text-cyan-400" />,
      skills: ["JavaScript (ES6+)", "TypeScript (Learning)", "HTML5 & CSS3"],
      accent: "border-white/10"
    },
    {
      title: "Python & AI",
      icon: <Terminal className="w-5 h-5 text-cyan-400" />,
      skills: ["Python Scripting", "Automation Bots", "Scrapers & Data"],
      accent: "border-t-cyan-500/50"
    },
    {
      title: "Front-End",
      icon: <Layout className="w-5 h-5 text-cyan-400" />,
      skills: ["React & Next.js 15", "Tailwind CSS", "Redux Toolkit"],
      accent: "border-white/10"
    },
    {
      title: "Back-End & DBs",
      icon: <Database className="w-5 h-5 text-cyan-400" />,
      skills: ["Node.js & Express", "SQL (Postgres/MySQL)", "MongoDB", "REST APIs"],
      accent: "border-white/10"
    },
    {
  title: "Tools",
  icon: <Rocket className="w-5 h-5 text-cyan-400" />, // Swapped to Rocket for "Deployment" vibes
  skills: ["Git & GitHub", "Vercel Deployment", "NPM & Yarn"],
  accent: "border-white/10"
},

    {
      title: "In-Learning",
      icon: <Cpu className="w-5 h-5 text-purple-400" />,
      skills: ["Rust (Performance)", "Neural Networks", "TensorFlow Basics"],
      accent: "border-t-purple-500/50"
    }
  ]

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-24">
      <div className="container mx-auto">
        <h1 className="text-4xl md:text-5xl font-black mb-12 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-tighter">
          Technical Skills & Expertise
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((cat, i) => (
            <div 
              key={i} 
              className={`group p-8 rounded-2xl border ${cat.accent} bg-neutral-900/40 backdrop-blur-xl hover:border-cyan-500/30 transition-all duration-300`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-white/5 rounded-lg">
                  {cat.icon}
                </div>
                <h3 className={`text-xl font-bold ${cat.title === "Future-Proof" ? "text-purple-400" : "text-white"}`}>
                  {cat.title}
                </h3>
              </div>
              
              <ul className="space-y-4">
                {cat.skills.map((skill, j) => (
                  <li key={j} className="flex items-center gap-3 text-gray-400 group-hover:text-gray-200 transition-colors">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/50" />
                    <span className="text-sm font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
