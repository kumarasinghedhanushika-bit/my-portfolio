import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiGithub, FiLinkedin, FiMail, FiArrowUpRight, FiDownload,
  FiLayers, FiBookOpen, FiClock, FiAward,
} from "react-icons/fi";

const roles = [
  "Full Stack Developer",
  "React & Next.js Developer",
  "Spring Boot Learner",
];

const stats = [
  { icon: FiLayers, value: "2", label: "Full-Stack Projects" },
  { icon: FiBookOpen, value: "3", label: "Courses in 2026" },
  { icon: FiClock, value: "2+", label: "Years Learning IT" },
  { icon: FiAward, value: "HNDIT", label: "SLIATE, Gampaha" },
];

const socials = [
  { icon: FiGithub, href: "https://github.com/kumarasinghedhanushika-bit", label: "GitHub" },
  { icon: FiLinkedin, href: "https://linkedin.com/in/dhanushika-kumarasinghe", label: "LinkedIn" },
  { icon: FiMail, href: "mailto:kumarasinghedhanushika@gmail.com", label: "Email" },
];

function useTypewriter(words, speed = 70, pause = 1400) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? speed / 2 : speed;
    if (!deleting && text === word) delay = pause;

    const t = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => i + 1);
      } else {
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, index, words, speed, pause]);

  return text;
}

/* ---------- CSS-only laptop mockup (theme aware, green) ---------- */
const codeLines = [
  [30, "secondary"], [55, "accent"], [42, "primary"], [66, "accent"],
  [38, "secondary"], [58, "primary"], [26, "accent"], [48, "secondary"],
  [62, "primary"], [34, "accent"], [52, "secondary"],
];

function Laptop() {
  return (
    <div className="relative w-full max-w-[440px] mx-auto lg:mx-0">
      {/* screen */}
      <div
        className="relative rounded-t-2xl p-2 pb-0"
        style={{
          background: "#06241a",
          border: "1px solid rgb(var(--primary) / 0.45)",
          boxShadow: "0 0 40px rgb(var(--primary) / 0.28)",
        }}
      >
        <div
          className="relative rounded-t-lg overflow-hidden grid grid-cols-[1.1fr_0.9fr] gap-2 p-3 h-[170px] sm:h-[200px]"
          style={{ background: "#03140d" }}
        >
          {/* code bars */}
          <div className="space-y-2 pt-1">
            {codeLines.map(([w, c], i) => (
              <div
                key={i}
                className="h-1.5 rounded-full"
                style={{
                  width: `${w}%`,
                  marginLeft: i % 3 === 1 ? "12px" : 0,
                  background: `rgb(var(--${c}) / 0.85)`,
                }}
              />
            ))}
          </div>

          {/* glowing hexagon */}
          <div className="flex items-center justify-center">
            <svg
              viewBox="0 0 100 100"
              className="w-24 h-24 hex-spin"
              style={{ filter: "drop-shadow(0 0 8px rgb(var(--primary)))" }}
            >
              <polygon points="50,6 90,28 90,72 50,94 10,72 10,28" fill="none" stroke="rgb(var(--primary))" strokeWidth="2" />
              <polygon points="50,24 74,38 74,62 50,76 26,62 26,38" fill="none" stroke="rgb(var(--secondary))" strokeWidth="1.5" />
              <line x1="50" y1="6" x2="50" y2="94" stroke="rgb(var(--primary))" strokeWidth="0.8" opacity="0.6" />
              <line x1="10" y1="28" x2="90" y2="72" stroke="rgb(var(--primary))" strokeWidth="0.8" opacity="0.6" />
              <line x1="90" y1="28" x2="10" y2="72" stroke="rgb(var(--primary))" strokeWidth="0.8" opacity="0.6" />
            </svg>
          </div>

          <div
            className="scanline absolute left-0 right-0 top-0 h-8 pointer-events-none"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgb(var(--primary) / 0.12), transparent)",
            }}
          />
        </div>
      </div>

      {/* base */}
      <div
        className="h-3 mx-[-6%] rounded-b-2xl"
        style={{
          background: "linear-gradient(#14382a, #06241a)",
          border: "1px solid rgb(var(--primary) / 0.35)",
          boxShadow: "0 12px 40px rgb(var(--primary) / 0.45)",
        }}
      />
    </div>
  );
}

function Hero() {
  const typed = useTypewriter(roles);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-4 md:px-8 pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 cyber-grid" />
      <div className="absolute -top-24 left-1/4 h-96 w-96 rounded-full blur-[120px]" style={{ background: "rgb(var(--primary) / 0.2)" }} />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full blur-[120px]" style={{ background: "rgb(var(--secondary) / 0.2)" }} />

      <div className="relative max-w-6xl mx-auto w-full">
        <div className="neon-card rounded-[2rem] relative overflow-hidden">
          <div className="grid lg:grid-cols-[1fr_0.95fr_1fr] items-stretch lg:min-h-[600px]">

            {/* ============ LEFT: text ============ */}
            <div className="p-8 md:p-12 flex flex-col justify-center relative z-10">
              <motion.span
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="neon-chip inline-flex items-center gap-2 self-start text-[11px] tracking-widest uppercase px-3 py-1.5 rounded-md mb-6"
              >
                <span className="h-2 w-2 rounded-full animate-pulse" style={{ background: "rgb(var(--primary))" }} />
                Available for internship
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-extrabold leading-[1.05] text-5xl sm:text-6xl"
              >
                <span className="c-muted font-bold">Hi, I'm</span>
                <br />
                <span className="neon-text">Krishani</span>
                <span className="caret c-primary font-light"> |</span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="c-text mt-5 text-lg font-semibold h-7"
              >
                {typed}
                <span className="caret c-primary">_</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="c-muted mt-5 max-w-sm leading-relaxed text-sm"
              >
                HNDIT student building modern full-stack apps with React,
                Spring Boot and MongoDB. Looking for an IT internship to learn
                from real-world projects.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="mt-8 flex flex-wrap items-center gap-4"
              >
                <a href="#projects" className="neon-btn inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm">
                  View My Work <FiArrowUpRight />
                </a>
                <a
                  href="/Krishani_Kumarasinghe CV.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neon-btn-ghost inline-flex items-center gap-2 px-6 py-3 rounded-lg text-sm"
                >
                  Download CV <FiDownload />
                </a>
              </motion.div>

              <a href="#about" className="c-muted hidden lg:flex mt-12 items-center gap-3 text-[11px] tracking-widest uppercase">
                <span
                  className="h-9 w-5 rounded-full flex justify-center pt-1.5"
                  style={{ border: "1px solid rgb(var(--primary) / 0.5)" }}
                >
                  <span className="h-1.5 w-1 rounded-full animate-bounce" style={{ background: "rgb(var(--primary))" }} />
                </span>
                Scroll down
              </a>
            </div>

            {/* ============ CENTER: photo ============ */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.3 }}
              className="relative flex items-end justify-center px-6 lg:px-0 order-first lg:order-none pt-8 lg:pt-0"
            >
              <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 h-72 w-72 rounded-full blur-[90px]"
                style={{ background: "rgb(var(--primary) / 0.35)" }}
              />
                <img
                src="/mine.png"
                alt="Krishani Kumarasinghe"
                className="photo-fade relative w-full max-w-sm lg:max-w-none max-h-[560px] object-contain object-bottom"
              />
            </motion.div>

            {/* ============ RIGHT: stats, socials, laptop ============ */}
            <div className="p-6 md:p-10 flex flex-col justify-center gap-5 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="neon-card rounded-2xl p-5 space-y-4 float-y"
              >
                {stats.map(({ icon: Icon, value, label }) => (
                  <div key={label} className="flex items-center gap-4">
                    <span className="neon-chip h-9 w-9 rounded-lg flex items-center justify-center shrink-0">
                      <Icon />
                    </span>
                    <div>
                      <div className="c-text font-bold text-base leading-none">{value}</div>
                      <div className="c-muted text-[11px] mt-1">{label}</div>
                    </div>
                  </div>
                ))}
              </motion.div>

              <div className="flex items-center gap-3">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={label}
                    className="neon-card c-primary h-11 w-11 rounded-xl flex items-center justify-center text-lg hover:-translate-y-1"
                  >
                    <Icon />
                  </a>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="mt-2"
              >
                <Laptop />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;