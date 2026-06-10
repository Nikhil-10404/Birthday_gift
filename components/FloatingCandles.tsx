"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const leftCandles = [
  { id: 1, left: 10, top: 8 },
  { id: 2, left: 16, top: 15 },
  { id: 3, left: 12, top: 24 },
  { id: 4, left: 18, top: 32 },
  { id: 5, left: 14, top: 42 },
  { id: 6, left: 20, top: 52 },
  { id: 7, left: 12, top: 60 },
  { id: 8, left: 18, top: 68 },
];

const rightCandles = [
  { id: 1, right: 10, top: 8 },
  { id: 2, right: 16, top: 15 },
  { id: 3, right: 12, top: 24 },
  { id: 4, right: 18, top: 32 },
  { id: 5, right: 14, top: 42 },
  { id: 6, right: 20, top: 52 },
  { id: 7, right: 12, top: 60 },
  { id: 8, right: 18, top: 68 },
];

export default function FloatingCandles() {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      transition={{
        duration: 2,
      }}
    >
      {/* LEFT SIDE */}

      {leftCandles.map((candle) => (
        <motion.div
          key={`left-${candle.id}`}
          className="absolute z-20"
          style={{
            left: `${candle.left}%`,
            top: `${candle.top}%`,
          }}
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: {
              delay: candle.id * 0.15,
              duration: 1,
            },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Image
            src="/images/candle.png"
            alt="Candle"
            width={55}
            height={160}
          />
        </motion.div>
      ))}

      {/* RIGHT SIDE */}

      {rightCandles.map((candle) => (
        <motion.div
          key={`right-${candle.id}`}
          className="absolute z-20"
          style={{
            right: `${candle.right}%`,
            top: `${candle.top}%`,
          }}
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: {
              delay: candle.id * 0.15,
              duration: 1,
            },
            y: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Image
            src="/images/candle.png"
            alt="Candle"
            width={55}
            height={160}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}