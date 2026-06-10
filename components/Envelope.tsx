"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface Props {
  onOpen: () => void;
  stage: string;
}

export default function Envelope({
  onOpen,
  stage,
}: Props) {
  return (
    <motion.div
      onClick={onOpen}
      className="cursor-pointer relative"
      whileHover={{
        scale: 1.05,
      }}
      animate={
        stage === "seal-glow"
          ? {
              scale: [1, 1.08, 1],
            }
          : {
              y: [0, -15, 0],
            }
      }
      transition={{
        duration: stage === "seal-glow" ? 1 : 4,
        repeat: stage === "seal-glow" ? 0 : Infinity,
      }}
    >
      <div className="relative">

        {/* Red Magical Seal Glow */}
        {stage === "seal-glow" && (
          <motion.div
            className="
              absolute
              inset-0
              rounded-full
              bg-red-600/50
              blur-3xl
              z-0
            "
            initial={{
              opacity: 0,
              scale: 0.5,
            }}
            animate={{
              opacity: 1,
              scale: 2,
            }}
            transition={{
              duration: 1,
            }}
          />
        )}

        {/* Golden Ambient Glow */}
        <div
          className="
            absolute
            inset-0
            bg-yellow-500/20
            blur-3xl
            rounded-full
            scale-125
            z-0
          "
        />

        {/* Envelope */}
        <Image
          src="/images/hogwarts-envelope.png"
          width={500}
          height={350}
          alt="Hogwarts Letter"
          priority
          className="relative z-10"
          style={{
            width: "auto",
            height: "auto",
          }}
        />
      </div>
    </motion.div>
  );
}