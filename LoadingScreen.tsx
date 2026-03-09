"use client";

import { useEffect, useState } from "react";

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("INITIALIZING ANALYTICS SYSTEM...");

  useEffect(() => {
    const messages = [
      "INITIALIZING ANALYTICS SYSTEM...",
      "LOADING DATA MODULES...",
      "CONNECTING TO DATABASE...",
      "CALIBRATING VISUALIZATION ENGINE...",
      "SYSTEM READY",
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + Math.random() * 15 + 5;
        if (newProgress >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        const messageIndex = Math.min(
          Math.floor((newProgress / 100) * messages.length),
          messages.length - 1
        );
        setStatusText(messages[messageIndex]);
        return newProgress;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0a0f]">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 cyber-grid animate-grid-move opacity-30" />
      
      {/* Glowing Logo */}
      <div className="relative mb-8">
        <div className="text-4xl md:text-6xl font-orbitron font-bold neon-text-cyan animate-text-glow">
          SM
        </div>
        <div className="absolute -inset-4 bg-cyan-500/20 blur-xl rounded-full animate-neon-pulse" />
      </div>

      {/* Status Text */}
      <div className="font-rajdhani text-lg md:text-xl text-cyan-400 mb-8 tracking-widest">
        {statusText}
      </div>

      {/* Progress Bar Container */}
      <div className="w-64 md:w-96 h-2 bg-[#1a1a2e] rounded-full overflow-hidden neon-border-cyan">
        <div
          className="h-full bg-gradient-to-r from-cyan-500 via-cyan-400 to-cyan-300 transition-all duration-200 animate-progress-glow"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Progress Percentage */}
      <div className="mt-4 font-orbitron text-cyan-400 text-sm">
        {Math.floor(progress)}%
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-cyan-500/50" />
      <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-cyan-500/50" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-cyan-500/50" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-cyan-500/50" />
    </div>
  );
}
