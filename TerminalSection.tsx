"use client";

import { useEffect, useRef, useState } from "react";
import { Terminal, Circle } from "lucide-react";

const terminalLines = [
  { text: "> Initializing analytics engine...", delay: 0 },
  { text: "> Loading datasets... [25 files]", delay: 500 },
  { text: "> Running regression models...", delay: 1000 },
  { text: "> Processing visualization queue...", delay: 1500 },
  { text: "> Generating statistical reports...", delay: 2000 },
  { text: "> Analysis complete", delay: 2500, color: "green" },
  { text: "> Insights generated successfully", delay: 3000, color: "cyan" },
  { text: "_", delay: 3500, blink: true },
];

export function TerminalSection() {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [typedChars, setTypedChars] = useState<{ [key: number]: number }>({});
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          terminalLines.forEach((line, index) => {
            setTimeout(() => {
              setVisibleLines((prev) => [...prev, index]);
              // Type effect
              let chars = 0;
              const typeInterval = setInterval(() => {
                chars++;
                setTypedChars((prev) => ({ ...prev, [index]: chars }));
                if (chars >= line.text.length) {
                  clearInterval(typeInterval);
                }
              }, 30);
            }, line.delay);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative py-20 bg-[#0d0d14]">
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-4">
            SYSTEM CONSOLE
          </h2>
          <div className="font-rajdhani text-[#8888aa] tracking-wider">
            {"// TERMINAL OUTPUT LOG"}
          </div>
        </div>

        {/* Terminal Window */}
        <div className="cyber-card rounded-lg overflow-hidden">
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#1a1a2e] border-b border-cyan-500/20">
            <Circle className="w-3 h-3 text-red-500 fill-red-500" />
            <Circle className="w-3 h-3 text-yellow-500 fill-yellow-500" />
            <Circle className="w-3 h-3 text-green-500 fill-green-500" />
            <div className="flex-1 text-center">
              <span className="font-rajdhani text-xs text-[#8888aa]">
                analytics_terminal.sh — bash
              </span>
            </div>
            <Terminal className="w-4 h-4 text-cyan-400" />
          </div>

          {/* Terminal Body */}
          <div className="p-6 font-mono text-sm min-h-[300px] bg-[#0a0a0f]">
            {terminalLines.map((line, index) => (
              <div
                key={index}
                className={`mb-2 transition-opacity duration-300 ${
                  visibleLines.includes(index) ? "opacity-100" : "opacity-0"
                }`}
              >
                <span
                  className={`${
                    line.color === "green"
                      ? "text-green-400"
                      : line.color === "cyan"
                      ? "text-cyan-400"
                      : "text-[#e0e0ff]"
                  } ${line.blink ? "animate-pulse" : ""}`}
                >
                  {line.text.slice(0, typedChars[index] || 0)}
                  {typedChars[index] < line.text.length && (
                    <span className="inline-block w-2 h-4 bg-cyan-400 ml-0.5 animate-pulse" />
                  )}
                </span>
              </div>
            ))}
          </div>

          {/* Terminal Footer */}
          <div className="px-4 py-2 bg-[#1a1a2e] border-t border-cyan-500/20 flex items-center justify-between">
            <span className="font-rajdhani text-xs text-[#8888aa]">
              STATUS: READY
            </span>
            <span className="font-rajdhani text-xs text-cyan-400">
              OUTPUT: SUCCESS
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
