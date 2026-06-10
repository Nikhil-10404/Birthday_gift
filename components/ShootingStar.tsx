"use client";

import { motion } from "framer-motion";

export default function ShootingStar() {
  return (
    <motion.div
      initial={{
        x: "110vw",
        y: "10vh",
        opacity: 0,
      }}
      animate={{
        x: "-20vw",
        y: "80vh",
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 4,
        delay: 1,
        ease: "linear",
      }}
      className="absolute z-30"
    >
   <div
  className="
    relative
    flex
    items-center
    rotate-[300deg]
  "
>

  {/* Tail */}

  <div
    className="
      absolute
      top-1/2
      left-3
      w-64
      h-[4px]
      rounded-full
      bg-gradient-to-r
      from-white
      via-white/70
      to-transparent
      -translate-y-1/2
      rotate-[35deg]
      origin-left
    "
  />

  {/* Glow */}

  <div
    className="
      absolute
      inset-0
      bg-white
      rounded-full
      blur-lg
      scale-[2]
      opacity-80
    "
  />

  {/* Star */}

  <div
    className="
      relative
      text-4xl
      text-white
      z-10
    "
  >
    ✦
  </div>

</div>
    </motion.div>
  );
}
 