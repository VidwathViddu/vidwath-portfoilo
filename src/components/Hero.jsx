
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import {
  ArrowUpRight,
  Sparkles,
  Code2,
  BrainCircuit,
} from "lucide-react";

const reveal = {
  hidden: {
    opacity: 0,
    y: 25,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.2,
    },
  },
};

function Hero() {
  const visualRef = useRef(null);

  // Mouse position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring movement
  const springConfig = {
    stiffness: 120,
    damping: 18,
    mass: 0.7,
  };

  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // 3D core rotation
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-11, 11]);

  // Orbit parallax
  const orbitOneX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const orbitOneY = useTransform(smoothY, [-0.5, 0.5], [-12, 12]);

  const orbitTwoX = useTransform(smoothX, [-0.5, 0.5], [18, -18]);
  const orbitTwoY = useTransform(smoothY, [-0.5, 0.5], [18, -18]);

  // Reactive lighting
  const glowX = useTransform(smoothX, [-0.5, 0.5], [-35, 35]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [-35, 35]);

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;

    const bounds = visualRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handlePointerLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section className="hero" id="home">
      <motion.div
        className="hero-content"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="availability" variants={reveal}>
          <span className="status-dot" />
          Open to opportunities
          <Sparkles size={13} />
        </motion.div>

        <motion.p className="eyebrow" variants={reveal}>
          HELLO, I'M VIDWATH
        </motion.p>

        <motion.h1 variants={reveal}>
          Building digital
          <br />
          experiences with
          <br />
          <span>code & intelligence.</span>
        </motion.h1>

        <motion.p className="hero-description" variants={reveal}>
          Frontend developer and AI enthusiast exploring
          Generative AI and Agentic AI. I turn ideas into
          modern web experiences and intelligent applications.
        </motion.p>

        <motion.div className="hero-buttons" variants={reveal}>
          <a href="#projects" className="primary-btn">
            Explore my work
            <ArrowUpRight size={17} />
          </a>

          <a
            href="https://github.com/VidwathViddu"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn"
          >
            GitHub <ArrowUpRight size={16} />
          </a>
        </motion.div>

        <motion.div className="hero-meta" variants={reveal}>
          <span>Based in India 🇮🇳</span>
          <span className="meta-divider" />
          <span>Frontend · GenAI · Agentic AI</span>
        </motion.div>
      </motion.div>

      {/* INTERACTIVE AI GLASS VISUAL */}

      <motion.div
        ref={visualRef}
        className="hero-visual"
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.4 }}
      >
        {/* Cursor-reactive glow */}
        <motion.div
          className="visual-glow"
          style={{
            x: glowX,
            y: glowY,
          }}
        />

        {/* Parallax orbits */}
        <motion.div
          className="visual-orbit orbit-one"
          style={{
            x: orbitOneX,
            y: orbitOneY,
          }}
        />

        <motion.div
          className="visual-orbit orbit-two"
          style={{
            x: orbitTwoX,
            y: orbitTwoY,
          }}
        />

        {/* 3D glass core */}
        <motion.div
          className="core-card"
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            y: {
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <motion.div
            style={{ translateZ: 25 }}
            className="core-content"
          >
            <BrainCircuit size={66} strokeWidth={1.1} />
            <span>INTELLIGENCE</span>
            <strong>∞</strong>
          </motion.div>
        </motion.div>

        {/* Floating technology labels */}
        <div className="tech-card tech-one">
          <Code2 size={15} />
          React
        </div>

        <div className="tech-card tech-two">
          <Sparkles size={15} />
          Generative AI
        </div>

        <div className="tech-card tech-three">
          Agentic AI
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;
