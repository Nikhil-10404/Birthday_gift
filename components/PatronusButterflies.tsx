"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Butterfly {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

export default function PatronusButterflies() {
  const [butterflies, setButterflies] = useState<Butterfly[]>([]);

  useEffect(() => {
    const generated = Array.from({ length: 10 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 50 + 60,
      duration: Math.random() * 10 + 15,
      delay: Math.random() * 8,
    }));

    setButterflies(generated);
  }, []);

  return (
    <>
      {butterflies.map((butterfly) => (
        <motion.div
          key={butterfly.id}
          className="fixed pointer-events-none z-10"
          style={{
            left: `${butterfly.left}%`,
            bottom: "-150px",
          }}
          initial={{
            y: 0,
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            y: -1800,
            opacity: [0, 1, 1, 0],
            scale: [0.8, 1, 0.9],
            x: [0, 30, -30, 20, 0],
            rotate: [-5, 5, -5],
          }}
          transition={{
            duration: butterfly.duration,
            delay: butterfly.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <Image
            src="/images/patronus-butterfly.png"
            alt="Patronus Butterfly"
            width={butterfly.size}
            height={butterfly.size}
            className="
              object-contain
              drop-shadow-[0_0_15px_#60a5fa]
              drop-shadow-[0_0_35px_#3b82f6]
            "
          />
        </motion.div>
      ))}
    </>
  );
}