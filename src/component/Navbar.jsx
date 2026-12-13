import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import { FiSend, FiCode } from "react-icons/fi";
import ThemeToggle from "./ThemeToggle.jsx";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = links.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 px-4"
    >
      <nav className="neon-card max-w-6xl mx-auto flex items-center justify-between rounded-2xl px-4 sm:px-5 py-3">
        {/* logo */}
        <a href="#home" className="flex items-center gap-2.5 font-display font-bold text-base text-text">
          <span className="h-9 w-9 rounded-xl neon-chip flex items-center justify-center shadow-[0_0_16px_rgb(var(--primary)/0.4)]">
            <FiCode />
          </span>
          <span>
            Krishani<span className="neon-text">Kumarasinghe</span>
          </span>
        </a>

        {/* links */}
        <ul className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <li key={l.label}>
                <a
                  href={l.href}
                  className={`px-4 py-2 text-[13px] rounded-lg transition-all ${
                    isActive
                      ? "text-pink bg-pink/10 border border-pink/30 shadow-[0_0_14px_rgb(var(--primary)/0.3)]"
                      : "text-muted border border-transparent hover:text-text hover:bg-pink/5"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* right */}
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-[13px] px-5 py-2.5 rounded-xl neon-btn-ghost"
          >
            Let's Talk <FiSend />
          </a>
          <button
            className="md:hidden text-2xl text-text"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <HiX /> : <HiMenu />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden neon-card max-w-6xl mx-auto mt-2 rounded-2xl overflow-hidden"
          >
            {links.map((l) => (
              <li key={l.label} className="border-b border-pink/10 last:border-b-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block px-6 py-4 text-sm ${active === l.href ? "text-pink" : "text-text"}`}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

export default Navbar;