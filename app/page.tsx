"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Envelope from "@/components/Envelope";
import FloatingParticles from "@/components/FloatingParticles";
import OwlShadow from "@/components/OwlShadow";
import OwlAnimation from "@/components/OwlAnimation";
import LetterReveal from "@/components/LetterReveal";
import HogwartsLetter from "@/components/HogwartsLetter";

export default function Home() {
  const router = useRouter();
  const [transitioning, setTransitioning] = useState(false);
const [stage, setStage] = useState<
  "idle" |
  "seal-glow" |
  "seal-break" |
  "letter-slide" |
  "letter-open"
>("idle");

const [hasOpened, setHasOpened] = useState(false);

const handleOpen = () => {

  if (hasOpened) return;

  setHasOpened(true);

  const owlSound = new Audio("/audio/owl-hoot.mp3");

  owlSound.volume = 0.7;

  owlSound.play().catch(() => {});

  setStage("seal-glow");

  setTimeout(() => {
    setStage("seal-break");
  }, 1000);

  setTimeout(() => {
    setStage("letter-slide");
  }, 1800);

  setTimeout(() => {
    setStage("letter-open");
  }, 3000);
};

  return (
    <main className="min-h-screen bg-gradient-to-b
from-black
via-[#0f172a]
to-black flex items-center justify-center relative overflow-hidden">
       {/* <OwlShadow /> */}
       <OwlAnimation />
      <FloatingParticles />

      <Envelope
  onOpen={handleOpen}
  stage={stage}
/>

 {(
  stage === "letter-slide" ||
  stage === "letter-open"
) && (
  <HogwartsLetter stage={stage} />
)}

      <div className="absolute bottom-20 text-center">
        <p className="text-yellow-300 text-xl">
          ✨ A Special Owl Has Arrived ✨
        </p>

        <p className="text-gray-400 mt-2">
          Click the envelope
        </p>
      </div>

    </main>
  );
}