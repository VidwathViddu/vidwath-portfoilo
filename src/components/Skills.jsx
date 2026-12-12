
import { motion } from "motion/react";
import {
  Code2,
  Layers3,
  BrainCircuit,
  AudioLines,
  Wrench,
} from "lucide-react";

const skillGroups = [
  {
    title: "Programming Languages",
    subtitle: "The foundations",
    icon: Code2,
    skills: ["C++", "C", "Python", "JavaScript", "SQL"],
  },
  {
    title: "Full-stack Development",
    subtitle: "Building applications",
    icon: Layers3,
    skills: [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "Tailwind CSS",
      "Bootstrap",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Generative & Agentic AI",
    subtitle: "Building intelligent workflows",
    icon: BrainCircuit,
    skills: [
      "Gemini API",
      "LLM Integration",
      "Prompt Engineering",
      "n8n",
      "Webhooks",
      "Hugging Face",
      "FLUX.1 Schnell",
      "Text-to-Speech",
    ],
  },
  {
    title: "Machine Learning & Audio AI",
    subtitle: "Intelligence and experimentation",
    icon: AudioLines,
    skills: [
      "PyTorch",
      "Scikit-learn",
      "XGBoost",
      "SpeechBrain",
      "ECAPA-TDNN",
      "AASIST",
      "Librosa",
    ],
  },
  {
    title: "Tools & Fundamentals",
    subtitle: "Developer toolkit",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Render",
      "Cloudflare Workers AI",
      "DSA",
      "OOP",
      "DBMS",
    ],
  },
];

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">02 / MY TOOLKIT</p>

        <h2>
          Technologies I work
          <br />
          <span>and experiment with.</span>
        </h2>

        <p className="section-description">
          A growing toolkit across software engineering,
          artificial intelligence and intelligent automation.
        </p>
      </motion.div>

      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <motion.div
              className="skill-card"
              key={group.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
              }}
            >
              <div className="skill-card-heading">
                <div className="skill-icon">
                  <Icon size={22} />
                </div>

                <div>
                  <h3>{group.title}</h3>
                  <p>{group.subtitle}</p>
                </div>
              </div>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <span className="skill-tag" key={skill}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Skills;
