"use client";

import { createContext, useContext, useRef } from "react";

const MusicContext = createContext<any>(null);

export function MusicProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const startHarryPotterTheme = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(
        "/audio/harry-potter-theme.mp3"
      );

      audioRef.current.loop = true;
      audioRef.current.volume = 0.4;

      audioRef.current.play().catch(console.error);
    }
  };

  const stopHarryPotterTheme = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
  };

  return (
    <MusicContext.Provider
      value={{
        startHarryPotterTheme,
        stopHarryPotterTheme,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
}

export const useMusic = () => useContext(MusicContext);