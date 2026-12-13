import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="px-5 md:px-8 pb-8 pt-4">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* CTA banner */}
        <div className="neon-card rounded-2xl px-6 py-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <p className="text-sm text-muted">Let's build something</p>
            <h3 className="font-display font-bold text-2xl neon-text">Amazing together 👋</h3>
          </div>
          <p className="text-sm text-muted max-w-xs text-center md:text-left">
            I'm always open to internship opportunities and new project ideas.
          </p>
          <a
            href="#contact"
            className="neon-btn-ghost px-6 py-3 rounded-lg text-sm inline-flex items-center gap-2"
          >
            Get In Touch
          </a>
        </div>

        {/* bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-muted">
          <p>© {year} Krishani Kumarasinghe. All rights reserved.</p>

          <ul className="flex flex-wrap justify-center gap-5">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="hover:text-[#22d3ee] transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 text-lg">
            <a
              href="https://github.com/kumarasinghedhanushika-bit"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="hover:text-[#22d3ee] transition-colors"
            >
              <FiGithub />
            </a>
            <a
              href="https://linkedin.com/in/dhanushika-kumarasinghe"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="hover:text-[#22d3ee] transition-colors"
            >
              <FiLinkedin />
            </a>
            <a
              href="mailto:kumarasinghedhanushika@gmail.com"
              aria-label="Email"
              className="hover:text-[#22d3ee] transition-colors"
            >
              <FiMail />
            </a>
            <a
            href="#home"
            aria-label="Back to top"
            className="h-9 w-9 rounded-full flex items-center justify-center transition-all hover:-translate-y-1"
            style={{
              color: "rgb(var(--primary))",
              border: "1px solid rgb(var(--primary) / 0.5)",
              background: "rgb(var(--primary) / 0.08)",
              boxShadow: "0 0 14px rgb(var(--primary) / 0.35)",
            }}
          >
            <FiArrowUp />
          </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;