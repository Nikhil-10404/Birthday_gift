"use client";

import { motion } from "framer-motion";

export default function LetterReveal() {
  return (
    <motion.div
      initial={{
        scale: 1,
      }}
      animate={{
        scale: [1, 1.2, 0.8],
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: 0.8,
      }}
      className="
        absolute
        inset-0
        flex
        items-center
        justify-center
        text-7xl
        z-50
      "
    >
      💥
    </motion.div>
  );
}