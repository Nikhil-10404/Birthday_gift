"use client";

import Image from "next/image";
import { motion } from "framer-motion";
interface Props {
  onOpen: () => void;
}
export default function FloatingLetter({
  onOpen,
}: Props) {
  
  return (
    <motion.div
      initial={{
        y: -150,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 1.5,
        ease: "easeOut",
      }}
      onClick={onOpen}
      className="
        absolute
        left-1/2
        top-1/2
        -translate-x-1/2
        -translate-y-1/2
        z-50
      "
    >
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      >
        <Image
          src="/images/hogwarts-envelope.png"
          alt="Letter"
          width={260}
          height={180}
        />
      </motion.div>
    </motion.div>
  );
}