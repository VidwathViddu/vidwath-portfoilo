
import { motion } from "motion/react";
import {
  GraduationCap,
  Trophy,
  BookOpen,
  Code2,
  Award,
} from "lucide-react";

const achievements = [
  {
    icon: GraduationCap,
    value: "9.16",
    title: "Academic Performance",
    description: "CGPA · B.Tech Electronics & Communication Engineering",
  },
  {
    icon: Code2,
    value: "250+",
    title: "Coding Problems",
    description: "Programming and web development problems solved on NxtWave.",
  },
  {
    icon: Trophy,
    value: "PEDES 2026",
    title: "Research Recognition",
    description: "Research paper accepted for presentation at IIT Guwahati.",
  },
  {
    icon: Award,
    value: "5",
    title: "Certifications",
    description: "Certifications across JavaScript, Python, databases and web development.",
  },
];

function Achievements() {
  return (
    <section className="section achievements-section" id="achievements">
      <motion.div
        className="section-heading"
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <p className="section-label">04 / BEYOND DEVELOPMENT</p>
        <h2>
          Research, learning
          <br />
          <span>& achievements.</span>
        </h2>
        <p className="section-description">
          A journey shaped by continuous learning,
          experimentation and academic research.
        </p>
      </motion.div>

      <motion.article
        className="research-card"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
      >
        <div className="research-top">
          <span>FEATURED RESEARCH</span>
          <BookOpen size={19} />
        </div>

        <div className="research-content">
          <span className="research-label">
            MACHINE LEARNING · SMART GRIDS · CYBERSECURITY
          </span>

          <h3>
            False Data Injection Attack Detection
            <br />
            in Smart Grids
          </h3>

          <p>
            Developed a machine learning pipeline using the
            IEEE 14-bus system and evaluated seven models
            for detecting false data injection attacks.
          </p>

          <div className="research-metrics">
            <div>
              <strong>97.62%</strong>
              <span>Accuracy</span>
            </div>
            <div>
              <strong>97.57%</strong>
              <span>F1-score</span>
            </div>
            <div>
              <strong>7</strong>
              <span>Models evaluated</span>
            </div>
          </div>

          <div className="research-acceptance">
            <Award size={17} />
            Paper accepted for presentation · PEDES 2026
          </div>
        </div>

        <div className="research-bottom">
          <span>IIT Guwahati · December 2026</span>
          <span>IEEE PEDES 2026</span>
        </div>
      </motion.article>

      <div className="achievement-grid">
        {achievements.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              className="achievement-card"
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -5 }}
            >
              <div className="achievement-icon">
                <Icon size={21} />
              </div>

              <strong className="achievement-value">
                {item.value}
              </strong>

              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

export default Achievements;
