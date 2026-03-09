"use client";

import { useEffect, useRef, useState } from "react";

// Simulated chart data
const histogramData = [15, 25, 45, 65, 80, 70, 55, 40, 30, 20];
const lineData = [20, 35, 45, 40, 60, 75, 65, 80, 85, 90];
const scatterData = [
  { x: 10, y: 20 }, { x: 20, y: 35 }, { x: 30, y: 25 },
  { x: 40, y: 50 }, { x: 50, y: 45 }, { x: 60, y: 65 },
  { x: 70, y: 55 }, { x: 80, y: 75 }, { x: 90, y: 85 },
];
const heatmapData = [
  [0.2, 0.5, 0.8, 0.3],
  [0.6, 0.9, 0.4, 0.7],
  [0.3, 0.7, 0.6, 0.9],
  [0.8, 0.4, 0.5, 0.2],
];

function AnimatedBar({ height, delay, color }: { height: number; delay: number; color: string }) {
  const [animatedHeight, setAnimatedHeight] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => setAnimatedHeight(height), delay * 100);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [height, delay]);

  return (
    <div ref={ref} className="flex-1 flex flex-col justify-end h-full">
      <div
        className={`w-full rounded-t transition-all duration-1000 ${color}`}
        style={{ height: `${animatedHeight}%` }}
      />
    </div>
  );
}

export function DashboardSection() {
  const [lineProgress, setLineProgress] = useState(0);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let progress = 0;
          const interval = setInterval(() => {
            progress += 2;
            setLineProgress(progress);
            if (progress >= 100) clearInterval(interval);
          }, 20);
        }
      },
      { threshold: 0.5 }
    );

    if (lineRef.current) observer.observe(lineRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="dashboards" className="relative py-20">
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-4">
            VISUALIZATION MATRIX
          </h2>
          <div className="font-rajdhani text-[#8888aa] tracking-wider">
            {"// REAL-TIME DATA VISUALIZATION PANELS"}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Histogram */}
          <div className="cyber-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-orbitron text-sm text-cyan-400">PRICE DISTRIBUTION</h3>
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-neon-pulse" />
            </div>
            <div className="h-40 flex items-end gap-1">
              {histogramData.map((value, i) => (
                <AnimatedBar
                  key={i}
                  height={value}
                  delay={i}
                  color="bg-gradient-to-t from-cyan-600 to-cyan-400"
                />
              ))}
            </div>
            <div className="mt-2 flex justify-between font-rajdhani text-xs text-[#8888aa]">
              <span>$0</span>
              <span>$500</span>
              <span>$1000</span>
            </div>
          </div>

          {/* Line Chart */}
          <div ref={lineRef} className="cyber-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-orbitron text-sm text-fuchsia-400">REVENUE TREND</h3>
              <div className="w-2 h-2 rounded-full bg-fuchsia-400 animate-neon-pulse" />
            </div>
            <div className="h-40 relative">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Grid Lines */}
                {[0, 25, 50, 75, 100].map((y) => (
                  <line
                    key={y}
                    x1="0"
                    y1={100 - y}
                    x2="100"
                    y2={100 - y}
                    stroke="rgba(255, 0, 255, 0.1)"
                    strokeWidth="0.5"
                  />
                ))}
                {/* Line Path */}
                <polyline
                  fill="none"
                  stroke="url(#magentaGradient)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={lineData
                    .slice(0, Math.floor((lineProgress / 100) * lineData.length) + 1)
                    .map((y, i) => `${(i * 100) / (lineData.length - 1)},${100 - y}`)
                    .join(" ")}
                />
                {/* Glow Effect */}
                <polyline
                  fill="none"
                  stroke="rgba(255, 0, 255, 0.3)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={lineData
                    .slice(0, Math.floor((lineProgress / 100) * lineData.length) + 1)
                    .map((y, i) => `${(i * 100) / (lineData.length - 1)},${100 - y}`)
                    .join(" ")}
                />
                <defs>
                  <linearGradient id="magentaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff00ff" />
                    <stop offset="100%" stopColor="#00ffff" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div className="mt-2 flex justify-between font-rajdhani text-xs text-[#8888aa]">
              <span>Q1</span>
              <span>Q2</span>
              <span>Q3</span>
              <span>Q4</span>
            </div>
          </div>

          {/* Scatter Plot */}
          <div className="cyber-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-orbitron text-sm text-green-400">REGRESSION ANALYSIS</h3>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-neon-pulse" />
            </div>
            <div className="h-40 relative">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {/* Grid */}
                {[0, 25, 50, 75, 100].map((v) => (
                  <g key={v}>
                    <line
                      x1={v}
                      y1="0"
                      x2={v}
                      y2="100"
                      stroke="rgba(0, 255, 136, 0.1)"
                      strokeWidth="0.5"
                    />
                    <line
                      x1="0"
                      y1={v}
                      x2="100"
                      y2={v}
                      stroke="rgba(0, 255, 136, 0.1)"
                      strokeWidth="0.5"
                    />
                  </g>
                ))}
                {/* Regression Line */}
                <line
                  x1="5"
                  y1="90"
                  x2="95"
                  y2="10"
                  stroke="rgba(0, 255, 136, 0.5)"
                  strokeWidth="1"
                  strokeDasharray="4,2"
                />
                {/* Data Points */}
                {scatterData.map((point, i) => (
                  <circle
                    key={i}
                    cx={point.x}
                    cy={100 - point.y}
                    r="3"
                    fill="#00ff88"
                    className="animate-neon-pulse"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Heatmap */}
          <div className="cyber-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-orbitron text-sm text-cyan-400">CATEGORY PERFORMANCE</h3>
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-neon-pulse" />
            </div>
            <div className="h-40 grid grid-cols-4 gap-1">
              {heatmapData.flat().map((value, i) => (
                <div
                  key={i}
                  className="rounded transition-all duration-300 hover:scale-105"
                  style={{
                    background: `rgba(0, 255, 255, ${value})`,
                    boxShadow: value > 0.6 ? `0 0 10px rgba(0, 255, 255, ${value})` : "none",
                  }}
                />
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              <span className="font-rajdhani text-xs text-[#8888aa]">LOW</span>
              <div className="w-24 h-2 rounded bg-gradient-to-r from-cyan-900 to-cyan-400" />
              <span className="font-rajdhani text-xs text-[#8888aa]">HIGH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
