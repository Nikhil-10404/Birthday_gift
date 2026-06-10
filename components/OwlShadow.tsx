"use client";

import { motion } from "framer-motion";

export default function OwlShadow() {
  return (
    <motion.div
      className="
        absolute
        text-6xl
        opacity-20
      "
      initial={{
        x: -300,
        y: 100,
      }}
      animate={{
        x: 1800,
        y: 50,
      }}
      transition={{
        duration: 12,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      🦉
    </motion.div>
  );
}