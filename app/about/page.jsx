// app/about/page.jsx
export default function AboutPage() {
  return (
    <section className="min-h-screen bg-black text-white flex flex-col items-center px-4 md:px-6 py-24 md:py-32">
      
      {/* Responsive Heading */}
      <h1 className="text-4xl md:text-6xl font-bold mb-10 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
        About Me
      </h1>

      {/* Content Container with Glassmorphism Effect */}
      <div className="max-w-3xl w-full bg-neutral-900/40 border border-white/5 p-6 md:p-12 rounded-3xl backdrop-blur-sm space-y-6 md:space-y-8 text-center md:text-left">

        <p className="text-gray-200 text-lg md:text-2xl leading-relaxed">
          Hi, I'm <span className="text-cyan-400 font-semibold">Mohammad Anas</span>, 
          a 15-year-old full-stack developer crafting modern, high-performance web applications.
        </p>

        <p className="text-gray-400 text-base md:text-xl leading-relaxed">
          I specialize in the <span className="text-white">MERN stack</span> and <span className="text-white">Next.js</span>, 
          focusing on turning complex ideas into clean, user-friendly digital experiences.
        </p>

        <p className="text-gray-400 text-base md:text-xl leading-relaxed">
          Currently, I’m deep-diving into <span className="text-cyan-400">Python</span>, <span className="text-cyan-400">SQL</span>, and <span className="text-cyan-400">Machine Learning</span> to build intelligent systems that solve real-world problems.
        </p>

        <p className="text-gray-500 text-base md:text-lg italic border-l-2 border-cyan-500/30 pl-4 mx-auto md:mx-0 max-w-fit">
          "I believe great code is not just functional, but also beautiful and efficient."
        </p>

        <div className="pt-6">
          <a 
            href="/contact"
            className="inline-block w-full sm:w-auto bg-cyan-400 text-black px-10 py-4 rounded-xl font-bold hover:bg-cyan-300 hover:scale-105 transition-all shadow-lg shadow-cyan-500/10"
          >
            Work With Me
          </a>
        </div>

      </div>
    </section>
  );
}
