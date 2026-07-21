import Link from "next/link";

export default function ProjectsPage() {
  const projects = [
    {
      title: "NovaERP AI",
      description:
        "AI-powered multi-channel e-commerce ERP platform featuring inventory management, analytics, marketplace operations, order tracking, and the Nova AI assistant.",
      status: "Featured",
      href: "/projects/novaErpAi",
      demo: "https://ai-multi-platform-erp.vercel.app/dashboard",
      tech: ["Next.js", "TypeScript", "Tailwind", "Supabase"],
      featured: true,
    },
    {
      title: "AI SaaS Platform",
      description:
        "Currently designing a modern AI-powered SaaS application.",
      status: "Coming Soon",
    },
    {
      title: "Developer Toolkit",
      description:
        "A collection of tools built to improve developer productivity.",
      status: "Coming Soon",
    },
    {
      title: "Next Project",
      description:
        "Another production-ready application currently in planning.",
      status: "Coming Soon",
    },
  ];

  return (
    <section className="min-h-screen bg-black text-white px-6 py-20">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold mb-6">
            Featured Work
          </h1>

          <p className="text-gray-400 max-w-3xl mx-auto text-lg">
            A collection of applications I've designed and developed using
            modern web technologies, with a focus on performance, clean user
            experience, and solving real-world problems.
          </p>
        </div>

        <div className="grid gap-8">

          {projects.map((project, index) => (

            <div
              key={index}
              className={`group rounded-3xl border transition-all duration-500 overflow-hidden
              ${
                project.featured
                  ? "border-cyan-500/40 bg-neutral-900"
                  : "border-white/10 bg-neutral-900/40"
              }`}
            >

              <div className="p-10">

                <div className="flex justify-between items-start flex-wrap gap-4">

                  <div>

                    <span
                      className={`text-xs uppercase tracking-widest px-3 py-1 rounded-full border
                      ${
                        project.featured
                          ? "border-cyan-500 text-cyan-400"
                          : "border-white/10 text-gray-400"
                      }`}
                    >
                      {project.status}
                    </span>

                    <h2 className="text-4xl font-bold mt-5 mb-4">
                      {project.title}
                    </h2>

                    <p className="text-gray-400 max-w-3xl leading-8">
                      {project.description}
                    </p>

                  </div>

                </div>

                {project.tech && (

                  <div className="flex flex-wrap gap-3 mt-8">

                    {project.tech.map((tech) => (

                      <span
                        key={tech}
                        className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                )}

                {project.featured && (

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">

                    {[
                      "10+ Modules",
                      "AI Powered",
                      "Responsive",
                      "Live MVP",
                    ].map((item) => (

                      <div
                        key={item}
                        className="rounded-xl bg-black/40 border border-white/10 p-4 text-center"
                      >
                        {item}
                      </div>

                    ))}

                  </div>

                )}

                {project.featured ? (

                  <div className="flex gap-4 mt-10 flex-wrap">

                    <a
                      href={project.demo}
                      target="_blank"
                      className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 transition text-black font-semibold"
                    >
                      Live Demo
                    </a>

                    <Link
                      href={project.href}
                      className="px-6 py-3 rounded-xl border border-white/10 hover:border-cyan-500 transition"
                    >
                      Explore Project →
                    </Link>

                  </div>

                ) : (

                  <div className="mt-10 text-gray-500">
                    Details will be available soon.
                  </div>

                )}

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}