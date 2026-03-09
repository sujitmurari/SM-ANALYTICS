"use client";

import { useEffect, useRef, useState } from "react";
import { BarChart3, Database, LayoutDashboard, Wrench } from "lucide-react";

const kpiData = [
  { label: "PROJECTS ANALYZED", value: 12, icon: BarChart3, color: "cyan" },
  { label: "DATASETS PROCESSED", value: 25, icon: Database, color: "magenta" },
  { label: "DASHBOARDS CREATED", value: 15, icon: LayoutDashboard, color: "green" },
  { label: "TOOLS MASTERED", value: 6, icon: Wrench, color: "cyan" },
];

function AnimatedCounter({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const step = target / (duration / 16);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return <div ref={ref}>{count}</div>;
}

export function KPISection() {
  return (
    <section id="kpi" className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-4">
            ANALYTICS METRICS
          </h2>
          <div className="font-rajdhani text-[#8888aa] tracking-wider">
            {"// REAL-TIME PERFORMANCE INDICATORS"}
          </div>
        </div>

        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpiData.map((kpi, index) => (
            <div
              key={kpi.label}
              className="cyber-card rounded-lg p-6 text-center group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div
                  className={`w-16 h-16 rounded-lg flex items-center justify-center ${
                    kpi.color === "cyan"
                      ? "bg-cyan-500/10 border border-cyan-500/30"
                      : kpi.color === "magenta"
                      ? "bg-fuchsia-500/10 border border-fuchsia-500/30"
                      : "bg-green-500/10 border border-green-500/30"
                  } group-hover:animate-glow transition-all duration-300`}
                >
                  <kpi.icon
                    className={`w-8 h-8 ${
                      kpi.color === "cyan"
                        ? "text-cyan-400"
                        : kpi.color === "magenta"
                        ? "text-fuchsia-400"
                        : "text-green-400"
                    }`}
                  />
                </div>
              </div>

              {/* Value */}
              <div
                className={`font-orbitron text-4xl sm:text-5xl font-bold mb-2 ${
                  kpi.color === "cyan"
                    ? "neon-text-cyan"
                    : kpi.color === "magenta"
                    ? "neon-text-magenta"
                    : "neon-text-green"
                }`}
              >
                <AnimatedCounter target={kpi.value} />
              </div>

              {/* Label */}
              <div className="font-rajdhani text-sm text-[#8888aa] tracking-wider">
                {kpi.label}
              </div>

              {/* Decorative Line */}
              <div
                className={`mt-4 h-0.5 mx-auto w-0 group-hover:w-full transition-all duration-500 ${
                  kpi.color === "cyan"
                    ? "bg-gradient-to-r from-transparent via-cyan-500 to-transparent"
                    : kpi.color === "magenta"
                    ? "bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent"
                    : "bg-gradient-to-r from-transparent via-green-500 to-transparent"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
