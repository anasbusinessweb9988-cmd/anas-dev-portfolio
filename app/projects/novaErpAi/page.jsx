import Link from "next/link";

export default function NovaErpAi() {
  return (
    <section className="min-h-screen bg-black text-white">

      <div className="max-w-6xl mx-auto px-6 py-20">

        <Link
          href="/projects"
          className="text-cyan-400 hover:text-cyan-300"
        >
          ← Back to Projects
        </Link>

        <div className="mt-10">

          <span className="uppercase tracking-widest text-cyan-400 text-sm">
            Featured Project
          </span>

          <h1 className="text-6xl font-bold mt-4">
            NovaERP AI
          </h1>

          <p className="text-xl text-gray-400 mt-6 max-w-4xl leading-8">
            An AI-powered multi-channel ERP platform built for modern
            e-commerce sellers. NovaERP AI centralizes inventory,
            orders, analytics, catalog operations, marketplace
            management, and business insights into one intelligent
            dashboard powered by Nova AI.
          </p>

          <div className="flex gap-4 mt-10 flex-wrap">

            <a
              href="https://ai-multi-platform-erp.vercel.app/dashboard"
              target="_blank"
              className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold"
            >
              Live Demo
            </a>

            <a
              href="#"
              className="px-6 py-3 rounded-xl border border-white/10"
            >
              GitHub
            </a>

          </div>

        </div>

        <div className="grid md:grid-cols-4 gap-5 mt-20">

          {[
            "Nova AI Assistant",
            "Inventory",
            "Orders",
            "Returns",
            "Analytics",
            "Marketplace Calculator",
            "Responsive UI",
            "Modern Architecture",
          ].map((feature) => (

            <div
              key={feature}
              className="rounded-2xl border border-white/10 bg-neutral-900 p-6"
            >
              <h3 className="font-semibold">
                {feature}
              </h3>
            </div>

          ))}

        </div>

        <div className="mt-20">

          <h2 className="text-3xl font-bold mb-8">
            Technology Stack
          </h2>

          <div className="flex flex-wrap gap-4">

            {[
              "Next.js",
              "TypeScript",
              "Tailwind CSS",
              "Supabase",
              "PostgreSQL",
            ].map((tech) => (

              <span
                key={tech}
                className="px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/20"
              >
                {tech}
              </span>

            ))}

          </div>

        </div>

        <div className="mt-20">

          <h2 className="text-3xl font-bold mb-8">
            Project Overview
          </h2>

          <p className="text-gray-400 leading-8">
            NovaERP AI was built to simplify the day-to-day workflow of
            e-commerce sellers by combining inventory management,
            analytics, order tracking, returns, catalog management,
            marketplace insights, and AI-assisted business intelligence
            into one unified platform.

            Rather than navigating multiple dashboards, users can interact
            naturally with business data through Nova AI to retrieve
            information, perform calculations, and gain operational
            insights instantly.
          </p>

        </div>

        <div className="mt-20">

          <h2 className="text-3xl font-bold mb-8">
            Future Roadmap
          </h2>

          <ul className="space-y-4 text-gray-400">

            <li>✅ Real marketplace integrations</li>
            <li>✅ Authentication & Organizations</li>
            <li>✅ Team collaboration</li>
            <li>✅ AI workflow automation</li>
            <li>✅ Production deployment</li>

          </ul>

        </div>

      </div>

    </section>
  );
}