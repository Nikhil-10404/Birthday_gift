"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Particle {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
}

export default function FloatingParticles() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const generatedParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 8 + 3,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * 5,
    }));

    setParticles(generatedParticles);
  }, []);

  return (
    <>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="fixed rounded-full bg-yellow-300"
          style={{
            left: `${particle.left}%`,
            bottom: "-30px",
            width: particle.size,
            height: particle.size,
            boxShadow: "0 0 12px #facc15",
          }}
          initial={{
            y: 0,
            opacity: 0,
          }}
          animate={{
            y: -1200,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}
    </>
  );
}