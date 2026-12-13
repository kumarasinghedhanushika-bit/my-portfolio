import { useState } from "react";
import { motion } from "framer-motion";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiTailwindcss,
  SiMongodb,
  SiSpringboot,
  SiJavascript,
  SiOpenjdk,
  SiMysql,
  SiPostgresql, // <- aluth
  SiPostman,
  SiGithub,
  SiVercel,
  SiFigma,
} from "react-icons/si";
import { FiArrowRight } from "react-icons/fi";
import Reveal from "./Reveal.jsx";

const skills = [
  { name: "React", level: 80, label: "Intermediate", icon: SiReact, color: "#61dafb" },
  { name: "Next.js", level: 65, label: "Learning", icon: SiNextdotjs, color: "rgb(var(--text))" },
  { name: "TypeScript", level: 60, label: "Learning", icon: SiTypescript, color: "#3178c6" },
  { name: "Node.js", level: 70, label: "Intermediate", icon: SiNodedotjs, color: "#6cc24a" },
  { name: "Tailwind CSS", level: 85, label: "Advanced", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "MongoDB", level: 72, label: "Intermediate", icon: SiMongodb, color: "#47a248" },
  { name: "JavaScript", level: 80, label: "Intermediate", icon: SiJavascript, color: "#f7df1e" },
  { name: "Java", level: 75, label: "Intermediate", icon: SiOpenjdk, color: "#f89820" },
  { name: "Spring Boot", level: 70, label: "Intermediate", icon: SiSpringboot, color: "#6db33f" },
  { name: "SQL", level: 65, label: "Intermediate", icon: SiMysql, color: "#4479a1" },
  { name: "PostgreSQL", level: 60, label: "Learning", icon: SiPostgresql, color: "#4169e1" },
];

const tools = [
  { name: "GitHub", icon: SiGithub },
  { name: "Postman", icon: SiPostman },
  { name: "Vercel", icon: SiVercel },
  { name: "Figma", icon: SiFigma },
];

function Skills() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? skills : skills.slice(0, 6);

  return (
    <section id="skills" className="py-24 px-4 md:px-8 relative">
      <div className="absolute top-20 left-0 h-72 w-72 rounded-full bg-pink/10 blur-[110px]" />
      <div className="max-w-6xl mx-auto relative neon-card rounded-3xl p-6 sm:p-8 md:p-10">
        <Reveal>
          <span className="section-chip">My Expertise</span>
          <div className="flex items-end justify-between mt-4 mb-8">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-text">
              Skills &amp; <span className="neon-text">Technologies</span>
            </h2>
            <button
              onClick={() => setShowAll(!showAll)}
              className="text-xs text-pink inline-flex items-center gap-1.5 hover:gap-2.5 transition-all"
            >
              {showAll ? "Show Less" : "View All Skills"} <FiArrowRight />
            </button>
          </div>
        </Reveal>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {visible.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <Reveal key={skill.name} delay={i * 0.06}>
                <motion.div whileHover={{ y: -6 }} className="neon-card rounded-2xl p-4 h-full">
                  <Icon className="text-3xl mb-3" style={{ color: skill.color }} />
                  <h3 className="font-semibold text-sm text-text">{skill.name}</h3>
                  <div className="flex justify-between items-center mt-1 mb-3">
                    <span className="text-[10px] text-muted">{skill.label}</span>
                    <span className="text-[10px] text-pink font-semibold">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-pink/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-pink to-gold shadow-[0_0_10px_rgb(var(--primary)/0.8)]"
                    />
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2} className="mt-10">
          <div className="glow-line mb-6" />
          <p className="text-[10px] uppercase tracking-widest text-muted mb-3">Tools I use</p>
          <div className="flex flex-wrap gap-3">
            {tools.map(({ name, icon: Icon }) => (
              <motion.span
                key={name}
                whileHover={{ scale: 1.08, y: -3 }}
                className="neon-chip inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg"
              >
                <Icon /> {name}
              </motion.span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export default Skills;