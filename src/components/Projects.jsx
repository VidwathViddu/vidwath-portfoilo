
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Headphones,
  ShoppingBag,
  ShieldCheck,
  Image,
  ExternalLink,
  Sparkles,
  Code2
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Viddu's Podcast",
    category: "GENERATIVE AI · AUTOMATION",
    description:
      "A multi-topic AI podcast studio that transforms ideas into podcast episodes using LLM-powered script generation and AI voice synthesis.",
    stack: ["Gemini API", "Murf AI", "n8n", "Webhooks"],
    icon: Headphones,
    type: "LIVE DEMO",
    url: "https://viddu-podcast.lovable.app/",
    visual: "podcast-visual",
    featured: true,
  },
  {
    number: "02",
    title: "VAR Store",
    category: "FULL-STACK · AI E-COMMERCE",
    description:
      "An AI-powered football e-commerce platform featuring product discovery, cart management, personalized recommendations and virtual jersey try-on.",
    stack: ["React", "Node.js", "Gemini", "IDM-VTON"],
    icon: ShoppingBag,
    type: "LIVE DEMO",
    url: "https://var-store-five.vercel.app/",
    visual: "var-visual",
  },
  {
    number: "03",
    title: "VoxShield",
    category: "VOICE AI · CYBERSECURITY",
    description:
      "A voice security platform combining speaker verification and audio spoof detection to identify potential voice impersonation.",
    stack: ["React", "FastAPI", "ECAPA-TDNN", "AASIST"],
    icon: ShieldCheck,
    type: "GITHUB",
    url: "https://github.com/VidwathViddu/shieldsight",
    visual: "vox-visual",
  },
  {
    number: "04",
    title: "Slice of Life",
    category: "GENERATIVE AI · IMAGE GENERATION",
    description:
      "An AI image generation studio powered by FLUX.1 Schnell, with automated generation workflows, image previews and downloads.",
    stack: ["FLUX.1 Schnell", "Cloudflare AI", "n8n"],
    icon: Image,
    type: "LIVE DEMO",
    url: "https://slice-of-life-imagegenstudio.lovable.app/",
    visual: "slice-visual",
  },
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardReveal = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <motion.div
        className="section-heading projects-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">03 / SELECTED WORK</p>

        <h2>
          Things I've
          <br />
          <span>built with purpose.</span>
        </h2>

        <p className="section-description">
          From intelligent AI workflows to full-stack
          applications, here's a look at what I've been building.
        </p>
      </motion.div>

      <motion.div
        className="projects-grid"
        variants={container}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.08 }}
      >
        {projects.map((project) => {
          const Icon = project.icon;

          return (
            <motion.article
              className={`project-card ${project.featured ? "project-featured" : ""}`}
              key={project.number}
              variants={cardReveal}
              whileHover={{
                y: -7,
                transition: { duration: 0.3 },
              }}
            >
              <div className={`project-visual ${project.visual}`}>
                <div className="project-visual-glow" />

                <div className="project-visual-top">
                  <span>PROJECT / {project.number}</span>
                  <Sparkles size={16} />
                </div>

                <motion.div
                  className="project-icon"
                  whileHover={{
                    scale: 1.12,
                    rotate: -5,
                  }}
                  transition={{ type: "spring", stiffness: 250 }}
                >
                  <Icon size={48} strokeWidth={1.2} />
                </motion.div>

                <div className="project-visual-name">
                  {project.title}
                </div>

                <span className="project-visual-category">
                  {project.category}
                </span>
              </div>

              <div className="project-info">
                <div className="project-category">
                  {project.category}
                </div>

                <div className="project-title-row">
                  <h3>{project.title}</h3>
                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-stack">
                  {project.stack.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    {project.type === "GITHUB" ? (
                      <Code2 size={16} />
                    ) : (
                      <ExternalLink size={16} />
                    )}

                    {project.type === "GITHUB"
                      ? "View source"
                      : "Live project"}

                    <ArrowUpRight size={16} />
                  </a>

                  <span className="project-built">
                    BUILT WITH INTENT
                  </span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>

      <motion.div
        className="projects-bottom"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span>More experiments. More things to build.</span>
        <a
          href="https://github.com/VidwathViddu"
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore GitHub <ArrowUpRight size={16} />
        </a>
      </motion.div>
    </section>
  );
}

export default Projects;
