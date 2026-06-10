"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import FloatingCandles from "@/components/FloatingCandles";
import FawkesFlight from "@/components/FawkesFlight";
import FloatingLetter  from "@/components/FloatingLetter";
import { useEffect, useState } from "react";
import RavenclawReveal from "@/components/RavenclawReveal";
import BirthdayLetter from "@/components/BirthdayLetter";
export default function GreatHallPage() {
    const [showCandles, setShowCandles] = useState(false);
    const [showPhoenix, setShowPhoenix] = useState(false);
const [showLetter, setShowLetter] = useState(false);
const [letterOpened, setLetterOpened] = useState(false);
const [showBirthdayLetter, setShowBirthdayLetter] = useState(false);
useEffect(() => {
  if (!letterOpened) return;

  const timer = setTimeout(() => {
    setShowBirthdayLetter(true);
  }, 3000);

  return () => clearTimeout(timer);
}, [letterOpened]);
    useEffect(() => {
  const timer = setTimeout(() => {
    setShowCandles(true);
  }, 2500);
  setTimeout(() => {
  setShowPhoenix(true);
}, 5000);

  return () => clearTimeout(timer);
}, []);
useEffect(() => {
  const timer = setTimeout(() => {
    const sound = new Audio("/audio/phoenix-cry.mp3");

    sound.volume = 0;

    sound.play().catch(console.error);
  }, 9000);

  return () => clearTimeout(timer);
}, []);
  return (
    <main className="relative min-h-screen overflow-hidden">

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
        className="absolute inset-0"
      >
        <Image
          src="/images/great-hall.jpg"
          alt="Great Hall"
          fill
          priority
          className="object-cover"
        />
      </motion.div>

      <div className="absolute inset-0 bg-black/40" />
<div
  className="
    absolute
    inset-0
    bg-yellow-500/10
    blur-[150px]
  "
/>
      {showCandles && <FloatingCandles />}
{showPhoenix && (
  <FawkesFlight
    onDrop={() => {
      setShowLetter(true);
    }}
  />
)}
{showLetter && (
  <FloatingLetter
    onOpen={() => setLetterOpened(true)}
  />
)}
{letterOpened && <RavenclawReveal />}
{showBirthdayLetter && <BirthdayLetter />}
    </main>
  );
}