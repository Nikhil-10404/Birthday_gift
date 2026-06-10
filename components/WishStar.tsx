"use client";

import { motion } from "framer-motion";

export default function WishStar() {
  return (
    <motion.div
      initial={{
        y: 200,
        opacity: 0,
        scale: 0.5,
      }}
      animate={{
        y: -900,
        opacity: [0, 1, 1, 0],
        scale: [0.5, 1.5, 1],
      }}
      transition={{
        duration: 3,
        ease: "easeOut",
      }}
      className="
        absolute
        text-8xl
        text-yellow-300
        z-50
      "
    >
      ⭐
    </motion.div>
  );
}