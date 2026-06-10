"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Props {
  onDrop: () => void;
}

export default function FawkesFlight({
  onDrop,
}: Props) {
  const [hasDropped, setHasDropped] = useState(false);
  useEffect(() => {
    const phoenixSound = new Audio("/audio/phoenix-cry.mp3");

    phoenixSound.volume = 0.7;

    phoenixSound.play().catch(() => {});

    return () => {
      phoenixSound.pause();
      phoenixSound.currentTime = 0;
    };
  }, []);

  return (
    <motion.div
      initial={{
    x: window.innerWidth - 350,
    y: 120,
  }}
  animate={{
    x: -350,
    y: 120,
  }}
  transition={{
    duration: 8,
    ease: "linear",
  }}
      onUpdate={(latest) => {
  if (
  !hasDropped &&
  typeof latest.x === "number" &&
  latest.x + 175 <= window.innerWidth / 2
){
    setHasDropped(true);
    onDrop();
  }
}}
      className="absolute z-40"
    >
      <Image
        src="/images/fawkes.png"
        alt="Fawkes"
        width={350}
        height={250}
      />
    </motion.div>
  );
}