import { motion } from "framer-motion";
import Reveal from "./Reveal.jsx";

const timeline = [
  {
    year: "09/2024 — Present",
    title: "Higher National Diploma in Information Technology (HNDIT)",
    place: "SLIATE — Sri Lanka Institute of Advanced Technological Education, Gampaha",
    desc: "Coursework includes Software Engineering, Machine Learning, Software Quality Assurance, Enterprise Architecture, Principles of User Interface Design and Fundamentals of Programming.",
  },
  {
    year: "2026",
    title: "Python for Beginners",
    place: "Centre for Open & Distance Learning (CODL), University of Moratuwa",
    desc: "Learned the fundamentals of Python programming.",
  },
  {
    year: "2026",
    title: "MERN Stack Online Course",
    place: "SKYREK",
    desc: "Built a complete full-stack web application using MongoDB, Express.js, React.js and Node.js, covering authentication, CRUD operations, Git & GitHub and API testing with Postman.",
  },
  {
    year: "2026",
    title: "AI Fundamentals",
    place: "Lanka Education and Research Network (LEARN)",
    desc: "Introductory course on the fundamentals of Artificial Intelligence.",
  },
  {
    year: "10/2024",
    title: "Human Resource Management Course",
    place: "Open University, Kalutara",
  },
  {
    year: "2024",
    title: "Certificate Course in CELV",
    place: "National Apprentice and Industrial Training Authority (NAITA), Moratuwa",
  },
  {
    year: "09/2023 — 03/2024",
    title: "Bank Trainee",
    place: "Bank of Ceylon — Head Office, Colombo",
    desc: "Gained early workplace experience as a school leaver at the Bank of Ceylon head office.",
  },
  {
    year: "10/2022",
    title: "G.C.E. Advanced Level Examination",
    place: "Buddhist Girls' College, Mount Lavinia",
  },
  {
    year: "01/2020 — 05/2020",
    title: "Introduction to Basic Computer Course",
    place: "Kalutara Zonal Computer Resource Center, Kalutara",
  },
  {
    year: "12/2019",
    title: "G.C.E. Ordinary Level Examination",
    place: "Uggalboda Maha Vidyalaya, Kalutara",
  },
];

function Education() {
  return (
    <section id="education" className="py-28 px-5 md:px-8 relative">
      <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-pink/10 blur-[100px]" />
      <div className="max-w-4xl mx-auto relative">
        <Reveal>
          <span className="text-sm font-semibold text-gold">Education</span>
          <h2 className="font-display font-bold text-3xl md:text-4xl mt-2 mb-14">
            Where I've <span className="text-gradient">learned</span>
          </h2>
        </Reveal>

        <div className="relative">
          <div className="absolute left-4 top-2 bottom-2 w-px bg-gradient-to-b from-pink via-gold to-teal" />
          <div className="space-y-10">
            {timeline.map((item, i) => (
              <Reveal key={`${item.title}-${item.year}`} delay={Math.min(i, 5) * 0.1}>
                <motion.div whileHover={{ x: 6 }} className="relative pl-12">
                  <span className="absolute left-0 top-1.5 h-8 w-8 rounded-full glass flex items-center justify-center">
                    <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-pink to-gold" />
                  </span>
                  <span className="text-xs font-semibold text-teal">{item.year}</span>
                  <h3 className="font-display font-semibold text-lg mt-1">{item.title}</h3>
                  <p className="text-sm text-muted mt-0.5">{item.place}</p>
                  {item.desc && (
                    <p className="text-sm text-muted mt-2 leading-relaxed max-w-xl">
                      {item.desc}
                    </p>
                  )}
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;