
import { motion } from "motion/react";
import {
  GraduationCap,
  BrainCircuit,
  Code2,
  Rocket,
  ArrowUpRight,
} from "lucide-react";

const highlights = [
  {
    icon: GraduationCap,
    title: "ECE Student",
    description: "B.Tech · BVRIT · CGPA 9.16",
  },
  {
    icon: Code2,
    title: "Full-stack Development",
    description: "Building applications from frontend to backend.",
  },
  {
    icon: BrainCircuit,
    title: "Generative & Agentic AI",
    description: "Exploring LLMs, AI workflows and intelligent systems.",
  },
  {
    icon: Rocket,
    title: "Product Builder",
    description: "Turning ideas into functional applications.",
  },
];

function About() {
  return (
    <section className="section about-section" id="about">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">01 / ABOUT ME</p>
        <h2>
          Curious by nature.
          <br />
          <span>Builder by passion.</span>
        </h2>
      </motion.div>

      <div className="about-layout">
        <motion.div
          className="about-copy"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <p>
            I'm <strong>Vidwath</strong>, an Electronics and
            Communication Engineering student passionate
            about building intelligent software experiences.
          </p>

          <p>
            My interests lie at the intersection of full-stack
            development, Generative AI and Agentic AI. I enjoy
            turning ideas into working products — from
            AI-powered podcast generation to voice security
            systems and intelligent applications.
          </p>

          <p>
            I work with React, Node.js, FastAPI, Python and
            modern AI technologies to build applications
            that solve practical problems.
          </p>

          <p className="about-highlight">
            I don't just enjoy exploring technology.
            I enjoy building with it.
          </p>

          <a
            href="https://github.com/VidwathViddu"
            target="_blank"
            rel="noreferrer"
            className="text-link"
          >
            Explore my GitHub <ArrowUpRight size={16} />
          </a>
        </motion.div>

        <div className="about-highlights">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                className="highlight-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="highlight-icon">
                  <Icon size={21} />
                </div>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default About;
