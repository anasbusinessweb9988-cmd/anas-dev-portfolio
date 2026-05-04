// app/contact/page.jsx
export default function ContactPage() {
  const contactLinks = [
    { label: "Email", value: "anasbusinessweb9988@gmail.com", href: "mailto:anasbusinessweb9988@gmail.com", icon: "📧" },
    { label: "Instagram", value: "@anasbusinessweb9988", href: "https://instagram.com", icon: "📸" },
    // { label: "LinkedIn", value: "linkedin.com/in/anas", href: "https://linkedin.com/in/yourprofile", icon: "💼" },
    {
      label: "GitHub",
      value: "github.com/anasbusinessweb9988-cmd",
      href: "https://github.com/anasbusinessweb9988-cmd",
      icon: "🐙"
    }

  ];

  return (
    <section className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 py-24">

      {/* Header */}
      <div className="text-center max-w-2xl mb-12">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Get in Touch
        </h1>
        <p className="text-gray-400 text-lg md:text-xl">
          I&apos;m always open to new opportunities and collaborations.
          Let&apos;s build something incredible together!
        </p>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-3xl">
        {contactLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.href}
            // All links except email should open in a new tab
            target={link.label !== "Email" ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="group p-6 bg-neutral-900/50 border border-white/5 rounded-2xl hover:border-cyan-500/50 hover:bg-neutral-800/50 transition-all duration-300 flex items-center gap-4"
          >
            <div className="text-3xl group-hover:scale-110 transition-transform">
              {link.icon}
            </div>
            <div className="overflow-hidden text-left">
              <p className="text-sm font-semibold text-cyan-400 uppercase tracking-wider">{link.label}</p>
              <p className="text-gray-300 truncate font-medium">{link.value}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Trust Badge */}
      <div className="mt-16 p-6 rounded-2xl bg-cyan-500/5 border border-cyan-500/10 text-center max-w-md">
        <p className="text-cyan-400/80 text-sm italic">
          &quot;The best way to reach me is via Instagram DM or Email.&quot;
        </p>
      </div>

    </section>
  );
}
