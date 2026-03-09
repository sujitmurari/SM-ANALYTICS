"use client";

import { useEffect, useState } from "react";
import { Activity, Database, Cpu } from "lucide-react";

const statusItems = [
  { label: "SYSTEM STATUS", value: "ONLINE", icon: Activity, color: "cyan" },
  { label: "DATA STREAM", value: "ACTIVE", icon: Database, color: "green" },
  { label: "ANALYTICS ENGINE", value: "RUNNING", icon: Cpu, color: "magenta" },
];

export function HeroSection() {
  const [glitchText, setGlitchText] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitchText(true);
      setTimeout(() => setGlitchText(false), 100);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 cyber-grid animate-grid-move" />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-[#0a0a0f]/50 to-[#0a0a0f]" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-500 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Main Title */}
        <div className="mb-6">
          <h1
            className={`font-orbitron text-4xl sm:text-5xl md:text-7xl font-bold mb-4 tracking-wider ${
              glitchText ? "animate-pulse" : ""
            }`}
          >
            <span className="neon-text-cyan animate-text-glow">SUJIT MURARI</span>
          </h1>
          <div className="font-rajdhani text-xl sm:text-2xl md:text-3xl text-[#e0e0ff] tracking-[0.3em]">
            BUSINESS ANALYTICS INTERFACE
          </div>
        </div>

        {/* Subtitle */}
        <div className="mb-12">
          <p className="font-rajdhani text-lg sm:text-xl text-cyan-400/80 tracking-wider">
            {"< "} DATA ANALYTICS COMMAND CENTER {" />"}
          </p>
        </div>

        {/* Status Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {statusItems.map((item, index) => (
            <div
              key={item.label}
              className="cyber-card rounded-lg p-4 animate-float"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex items-center justify-center gap-3">
                <item.icon
                  className={`w-5 h-5 ${
                    item.color === "cyan"
                      ? "text-cyan-400"
                      : item.color === "green"
                      ? "text-green-400"
                      : "text-fuchsia-400"
                  } animate-neon-pulse`}
                />
                <div className="text-left">
                  <div className="font-rajdhani text-xs text-[#8888aa] tracking-wider">
                    {item.label}
                  </div>
                  <div
                    className={`font-orbitron text-sm font-bold ${
                      item.color === "cyan"
                        ? "neon-text-cyan"
                        : item.color === "green"
                        ? "neon-text-green"
                        : "neon-text-magenta"
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-cyan-500/50 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-cyan-400 rounded-full animate-neon-pulse" />
          </div>
        </div>
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-20 left-4 w-24 h-24 border-l-2 border-t-2 border-cyan-500/30" />
      <div className="absolute top-20 right-4 w-24 h-24 border-r-2 border-t-2 border-cyan-500/30" />
      <div className="absolute bottom-4 left-4 w-24 h-24 border-l-2 border-b-2 border-fuchsia-500/30" />
      <div className="absolute bottom-4 right-4 w-24 h-24 border-r-2 border-b-2 border-fuchsia-500/30" />
    </section>
  );
}
