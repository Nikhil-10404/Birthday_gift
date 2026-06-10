"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function RavenclawReveal() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.7,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 1.5,
      }}
      className="
        fixed
        inset-0
        z-[100]
        flex
        flex-col
        items-center
        justify-center
        bg-black/80
      "
    >
      <Image
        src="/images/ravenclaw-logo.png"
        alt="Ravenclaw"
        width={250}
        height={250}
      />

      <h1
        className="
          text-blue-300
          text-4xl
          mt-6
        "
      >
        Ravenclaw House
      </h1>

      <p
        className="
          text-gray-300
          mt-4
          text-xl
        "
      >
        Wit beyond measure is a person's greatest treasure.
      </p>
    </motion.div>
  );
}