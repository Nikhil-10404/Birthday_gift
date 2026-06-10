"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { hogwartsFont } from "@/app/fonts";
import { useEffect } from "react";
import MagicalFireworks from "./MagicalFireworks";
import { useMusic } from "@/components/BackgroundMusic";
export default function BirthdayLetter() {
  const { stopHarryPotterTheme } = useMusic();
  useEffect(() => {
     stopHarryPotterTheme();
  const song = new Audio("/audio/one-direction.mp3");

  song.volume = 0.4;

  song.play().catch(() => {});

  return () => {
    song.pause();
    song.currentTime = 0;
  };
}, []);

  return (
    
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.8,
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
        z-[200]
        flex
        items-center
        justify-center
      "
    >
      <video
    autoPlay
    muted
    loop
    playsInline
    className="
      absolute
      inset-0
      w-full
      h-full
      object-cover
      opacity-70
      pointer-events-none
      mix-blend-screen
      z-0
    "
  >
    <source
      src="/videos/fireworks.mp4"
      type="video/mp4"
    />
  </video>

      {/* Blue Transfiguration Glow */}

      <div
        className="
          absolute
          inset-0
          bg-blue-500/20
          blur-[120px]
        "
      />

      {/* Letter */}

      <motion.div
        initial={{
          rotateX: -90,
        }}
        animate={{
          rotateX: 0,
        }}
        transition={{
          duration: 1.2,
        }}
        className="
          relative
          bg-[#f5e6c8]
          w-[800px]
          max-w-[90vw]
          h-[80vh]
          rounded-lg
          shadow-2xl
          overflow-y-auto
          p-10
        "
      >
        <div className="flex justify-center mb-6">
          <Image
            src="/images/ravenclaw-logo.png"
            alt="Ravenclaw"
            width={120}
            height={120}
          />
        </div>

        <h1
  className={`${hogwartsFont.className}
    text-center
    text-5xl
    mb-8
    text-black
    font-serif
    tracking-wide
  `}
>
          Happy Birthday Khushi
        </h1>

     <div
  className={`
    ${hogwartsFont.className}
    text-black
    text-xl
    leading-loose
    max-w-3xl
    mx-auto
    text-center
    space-y-8
  `}
>
  <p className="text-2xl">
    To Miss Khushi,
  </p>

  <p>
    On this most magical occasion of your twenty-third birthday,
    the halls of Hogwarts, the wisdom of Ravenclaw,
    the flight of Fawkes, and the glow of countless enchanted candles
    gather together to celebrate you.
  </p>

  <p>
    May your curiosity continue to lead you toward wonderful adventures.
    May your courage carry you through every challenge.
    And may every dream you hold find its way into reality.
  </p>

  <div className="my-10">
    <p className="italic text-2xl">
      "Winner never quits, and quitters never win."
    </p>
  </div>

  <p>
    May that belief guide you through every chapter ahead.
  </p>

  <p>
    May your Patronus always light the way.
  </p>

  <p>
    May Fawkes carry your hopes to the stars.
  </p>

  <p>
    May the magical skies above Paris one day witness your arrival.
  </p>

  <p>
    And may this year bring laughter,
    unforgettable memories,
    beautiful adventures,
    and countless reasons to smile.
  </p>

  <p className="text-3xl mt-10">
    Happy 23rd Birthday, Khushi.
  </p>

  <div className="mt-16">
    <p>With warm wishes,</p>

    <p className="mt-6">
      Your admirer,
    </p>

    <p className="text-2xl mt-4">
      Nikhil ✨🤍
    </p>
  </div>
</div>
      </motion.div>
    </motion.div>
  );
}