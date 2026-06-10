"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { hogwartsFont } from "@/app/fonts";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useMusic } from "@/components/BackgroundMusic";

export default function LetterContent() {
  const [transitioning, setTransitioning] = useState(false);
  const router = useRouter();
  const { startHarryPotterTheme } = useMusic();
  const handleEnterHogwarts = () => {
  startHarryPotterTheme();

  setTransitioning(true);

  setTimeout(() => {
    router.push("/corridor");
  }, 1200);
};
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        delay: 0.8,
        duration: 1,
      }}
      className="
        h-full
        overflow-y-auto
        px-12
        py-10
        text-[#2d1f12]
        font-serif
      "
    >
      <div className="flex flex-col items-center">

        <Image
          src="/images/hogwarts-crest.png"
          alt="Hogwarts Crest"
          width={100}
          height={100}
        />

       
  <h1
  className={`${hogwartsFont.className}
  text-5xl
  text-center`}
>
  HOGWARTS SCHOOL
</h1>

        <h2 className="text-2xl text-center mb-8">
          of Witchcraft and Wizardry
        </h2>

      </div>

      <div className="leading-9 text-lg">

        <p className="mb-8">
          Headmaster:
          <br />
          Albus Dumbledore
            <br />
            Order of merlin,First class,Grand Sorc.,Chf. Warlock,Supreme Mugwump,International Confend of wizards
        </p>

        <p className="mb-8">
          Dear Miss Khushi,
        </p>

        <p className="mb-6">
          We are delighted to inform you that you
          have been specially invited to attend a
          most extraordinary celebration at
          Hogwarts School of Witchcraft and
          Wizardry.
        </p>

        <p className="mb-6">
          As a proud member of Ravenclaw House,
          a friend of Fawkes the Phoenix, and a
          witch known for her mastery of the spell
          Accio, your presence has been requested
          at a very special gathering within the
          castle walls.
        </p>

        <p className="mb-6">
          The Great Hall has been prepared.
          <br />
          The candles have been enchanted.
          <br />
          The owls have delivered their messages.
        </p>

        <p className="mb-6">
          And Hogwarts eagerly awaits your arrival.
        </p>

        <p className="mb-8">
          Please proceed through the castle gates
          to begin your magical journey.
        </p>

        <p>
          Yours sincerely,
        </p>

        <div className="mt-4 text-4xl italic">
          Minerva McGonagall
        </div>

      </div>

      <motion.div
  initial={{
    opacity: 0,
  }}
  animate={{
    opacity: 1,
  }}
  transition={{
    duration: 1,
  }}
  className="flex justify-center mt-10"
>
  <button
    className="
      px-8
      py-4
      rounded-full
      bg-yellow-500
      text-black
      font-bold
      text-lg
      hover:scale-105
      transition
      shadow-xl
    " onClick={handleEnterHogwarts}
  >
    ✨ Enter Hogwarts ✨
  </button>

</motion.div>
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
    </motion.div>
  );
}