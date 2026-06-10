"use client";

import { motion } from "framer-motion";
import LetterContent from "./LetterContent";

interface Props {
  stage: string;
}

export default function HogwartsLetter({
  stage,
}: Props) {
  return (
    <motion.div
  animate={{
    y: 0,
    opacity: 1,
    scale: stage === "letter-open" ? 1 : 0.85,
  }}
  initial={{
    y: 250,
    opacity: 0,
    scale: 0.85,
  }}
  transition={{
    duration: 1.5,
  }}
  className="
    absolute
    z-40
    w-[600px]
    h-[700px]
    bg-[#f5e6c8]
    rounded-lg
    shadow-2xl
    overflow-hidden
  "
>

  {stage === "letter-open" && (
    <LetterContent />
  )}

</motion.div>
  );
}