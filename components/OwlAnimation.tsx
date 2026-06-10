"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect } from "react";

export default function OwlAnimation() {

//   useEffect(() => {
//     const audio = new Audio("/audio/owl-hoot.mp3");

//     audio.volume = 0.5;

//     setTimeout(() => {
//       audio.play().catch(() => {});
//     }, 500);

//   }, []);

  return (
    <motion.div
      className="absolute z-30"
      initial={{
        x: -400,
        y: -100,
        rotate: -10,
      }}
      animate={{
        x: -150,
        y: 0,
        rotate: 0,
      }}
      transition={{
        duration: 4,
        ease: "easeOut",
      }}
    >
      <Image
        src="/images/owl.png"
        alt="Owl"
        width={180}
        height={180}
        priority
      />
    </motion.div>
  );
}