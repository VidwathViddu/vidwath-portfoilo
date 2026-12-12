
import { motion } from "motion/react";

function Background() {
  return (
    <div className="background-effects">
      <motion.div
        className="aurora aurora-one"
        animate={{
          x: [0, 90, -35, 0],
          y: [0, -55, 35, 0],
          scale: [1, 1.2, 0.9, 1],
          rotate: [0, 12, -8, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="aurora aurora-two"
        animate={{
          x: [0, -70, 45, 0],
          y: [0, 60, -30, 0],
          scale: [1, 0.85, 1.15, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <motion.div
        className="aurora aurora-three"
        animate={{
          x: [0, 45, -55, 0],
          y: [0, 35, -45, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="grid-overlay" />
      <div className="noise-overlay" />
    </div>
  );
}

export default Background;
