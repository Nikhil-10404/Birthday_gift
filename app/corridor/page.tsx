"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import FloatingParticles from "@/components/FloatingParticles";
import PatronusButterflies from "@/components/PatronusButterflies";
import WishStar from "@/components/WishStar";

export default function CorridorPage() {
  const [wish, setWish] = useState("");
const [casting, setCasting] = useState(false);
  const router = useRouter();
const [transitioning, setTransitioning] = useState(false);

 const handleAccio = () => {
  if (!wish.trim()) return;

  localStorage.setItem("khushiWish", wish);

  setCasting(true);
  setTransitioning(true);
setTimeout(() => {
  router.push("/wish-accepted");
}, 1000);
};

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-b
        from-black
        via-[#0f172a]
        to-black
        flex
        items-center
        justify-center
        px-6
      "
    >
      {/* Magical Effects */}
      <PatronusButterflies />
      <FloatingParticles />
    
      {/* Main Content */}
      <div
        className="
          relative
          z-20
          flex
          flex-col
          items-center
          text-center
          max-w-3xl
        "
      >
        {/* Castle Glow */}
        <div className="relative mb-8">

          <div
            className="
              absolute
              -inset-12
              bg-yellow-500/20
              blur-[120px]
              rounded-full
            "
          />

          <Image
            src="/images/Hogwartscastle.png"
            alt="Hogwarts Castle"
            width={260}
            height={260}
            className="
              relative
              z-10
              drop-shadow-[0_0_30px_rgba(255,215,0,0.7)]
            "
          />
        </div>

        {/* Title */}

        <h1
          className="
            text-5xl
            text-yellow-300
            mb-4
          "
        >
          ✨ The Corridor of Wishes ✨
        </h1>

        <p
          className="
            text-gray-300
            text-xl
            mb-10
          "
        >
          Tonight Hogwarts grants one birthday wish...
        </p>

        {/* Wish Box */}

        <textarea
          value={wish}
          onChange={(e) => setWish(e.target.value)}
          placeholder="What do you wish for?"
          className="
            w-full
            max-w-xl
            h-36
            rounded-2xl
            bg-white/10
            border
            border-yellow-500/50
            text-white
            p-5
            text-lg
            outline-none
            backdrop-blur-md
          "
        />

        {/* Accio Button */}

        <button
          onClick={handleAccio}
          className="
            mt-8
            px-10
            py-4
            rounded-full
            bg-yellow-500
            text-black
            font-bold
            text-xl
            hover:scale-105
            transition
            shadow-xl
          "
        >
          🪄 Cast Accio
        </button>

        <p
          className="
            mt-6
            text-sm
            text-gray-400
          "
        >
          Whisper your wish to Hogwarts...
        </p>
      </div>
      {transitioning && (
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
          className="
            fixed
            inset-0
            bg-black
            z-[999]
          "
        />
      )}

    </main>
  );
}