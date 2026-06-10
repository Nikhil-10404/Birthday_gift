"use client";

import { motion } from "framer-motion";

export default function MagicalFireworks() {
  const fireworks = Array.from({ length: 20 });

  return (
    <>
      {fireworks.map((_, i) => (
        <motion.div
          key={i}
          className="
            absolute
            w-3
            h-3
            rounded-full
            bg-yellow-300
          "
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0, 2, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 0.2,
          }}
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
        />
      ))}
    </>
  );
}