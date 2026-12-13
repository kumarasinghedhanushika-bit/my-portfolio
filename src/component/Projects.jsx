import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowRight } from "react-icons/fi";
import Reveal from "./Reveal.jsx";

const projects = [
  {
    name: "Hospital Management System",
    desc: "Manage patients, doctors, appointments and payments with JWT auth, role-based access and RESTful APIs.",
    tags: ["React.js", "Spring Boot", "MongoDB", "JWT"],
    kind: "dashboard",
    image: "", // e.g. "/hospital.png"
    github: "https://github.com/kumarasinghedhanushika-bit",
    live: "",
  },
  {
    name: "I-Computer E-Commerce",
    desc: "Computer shop website with registration, login, product browsing and basic online shopping features.",
    tags: ["MongoDB", "Express.js", "React.js", "Node.js"],
    kind: "shop",
    image: "", // e.g. "/icomputer.png"
    github: "https://github.com/kumarasinghedhanushika-bit",
    live: "",
  },
];

function Thumb({ kind, image, name }) {
  if (image) {
    return <img src={image} alt={name} className="h-40 w-full rounded-xl object-cover object-top" />;
  }
  return (
    <div className="h-40 rounded-xl overflow-hidden bg-bg/70 border border-pink/15 p-3">
      {kind === "dashboard" ? (
        <div className="flex h-full gap-3">
          <div className="w-1/4 space-y-2">
            {[1, 2, 3, 4, 5].map((n) => (
              <div key={n} className="h-2 rounded-full bg-pink/25" />
            ))}
          </div>
          <div className="flex-1 flex items-end gap-1.5">
            {[40, 65, 50, 80, 60, 90, 70, 55].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="flex-1 rounded-sm bg-gradient-to-t from-pink/70 to-gold/40"
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2 h-full">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="rounded-md bg-gradient-to-br from-pink/30 to-gold/15 border border-pink/15" />
          ))}
        </div>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-4 md:px-8 relative">
      <div className="max-w-6xl mx-auto neon-card rounded-3xl p-6 sm:p-8 md:p-10">
        <Reveal>
          <span className="section-chip">Featured Work</span>
          <div className="flex items-end justify-between mt-4 mb-8">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-text">
              Selected <span className="neon-text">Projects</span>
            </h2>
            <a
              href="https://github.com/kumarasinghedhanushika-bit"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-pink inline-flex items-center gap-1.5 hover:gap-2.5 transition-all"
            >
              View All Projects <FiArrowRight />
            </a>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="neon-card rounded-2xl p-4 h-full">
                <Thumb kind={p.kind} image={p.image} name={p.name} />
                <div className="flex items-start justify-between mt-4">
                  <h3 className="font-display font-semibold text-base text-text">{p.name}</h3>
                  <div className="flex items-center gap-3 text-lg text-pink shrink-0 ml-3">
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" aria-label={`${p.name} GitHub`}>
                        <FiGithub />
                      </a>
                    )}
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" aria-label={`${p.name} live`}>
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-xs text-muted mt-2 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {p.tags.map((tag) => (
                    <span key={tag} className="neon-chip text-[10px] px-2.5 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;