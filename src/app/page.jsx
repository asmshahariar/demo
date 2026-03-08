"use client"

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import IntroScreen from '@/components/screens/IntroScreen';
import StarScreen from '@/components/screens/StarScreen';
import MemorySlideshow from '@/components/screens/MemorySlideshow';
import MessageScreen from '@/components/screens/MessageScreen';
import OutroScreen from '@/components/screens/OutroScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState(0);
  const audioRef = useRef(null);

  const playMusic = () => {
    if (audioRef.current) {
      audioRef.current.play();
    }
  };

  const screens = [
    <IntroScreen key="screen-0" onNext={() => { playMusic(); setCurrentScreen(1); }} />,
    <StarScreen key="screen-1" onNext={() => setCurrentScreen(2)} />,
    <MemorySlideshow key="screen-2" onNext={() => setCurrentScreen(3)} />,
    <MessageScreen key="screen-3" onNext={() => setCurrentScreen(4)} />,
    <OutroScreen key="screen-4" />
  ];

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-linear-to-b from-purple-500/20 via-black to-fuchsia-600/20">

      <main className="relative w-full min-h-screen flex items-center justify-center p-6 py-10">
        <AnimatePresence mode="wait">
          {screens[currentScreen]}
        </AnimatePresence>
      </main>

      {/* Background Music */}
      <audio ref={audioRef} src="/background-music.mp3" loop />

      {/* Watermark */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: 0.5,
        }}
        className="fixed bottom-4 right-4 text-sm text-white/40 pointer-events-none z-50 font-light">
        @shahariar
      </motion.div>

    </div>
  );
}