"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ShootingStar from "@/components/ShootingStar";
import { useState } from "react";
export default function WishAcceptedPage() {
  const router = useRouter();
const [transitioning, setTransitioning] = useState(false);

const handleContinue = () => {
  setTransitioning(true);

  setTimeout(() => {
    router.push("/great-hall");
  }, 1200);
};
  return (

    <main className="relative min-h-screen overflow-hidden">
    {transitioning && (
  <motion.div
    initial={{
      opacity: 0,
    }}
    animate={{
      opacity: 1,
    }}
    transition={{
      duration: 1.2,
    }}
    className="
      fixed
      inset-0
      bg-black
      z-[999]
    "
  />
)}
      {/* Paris Background */}
      <motion.div
  initial={{
    opacity: 0,
  }}
  animate={{
    opacity: 1,
  }}
  transition={{
    duration: 2.5,
  }}
  className="absolute inset-0"
>
  <Image
    src="/images/paris-night.jpg"
    alt="Paris"
    fill
    priority
    className="object-cover"
  />
</motion.div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Shooting Star */}
      <ShootingStar />

      {/* Content */}
      <div
        className="
          absolute
          inset-0
          z-40
          flex
          flex-col
          items-center
          justify-center
          text-center
          px-6
        "
      >
        <motion.h1
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 5,
            duration: 1,
          }}
          className="
            text-5xl
            text-yellow-300
            mb-6
          "
        >
          ✨ Hogwarts Has Accepted Your Wish ✨
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 6,
            duration: 1,
          }}
          className="
            text-xl
            text-white
            max-w-2xl
          "
        >
          A shooting star has carried your wish
          across the magical skies of Paris.
        </motion.p>

        <motion.button
          initial={{
            opacity: 0,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 7,
            duration: 1,
          }}
          onClick={handleContinue}
          className="
            mt-10
            px-8
            py-4
            rounded-full
            bg-yellow-500
            text-black
            font-bold
            text-lg
            hover:scale-105
            transition
          "
        >
          Continue To Hogwarts
        </motion.button>
      </div>
    </main>
  );
}