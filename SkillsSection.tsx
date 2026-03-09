"use client";

import { useEffect, useRef, useState } from "react";
import { Code, Database, BarChart3, FileSpreadsheet, Calculator, Brain } from "lucide-react";

const skills = [
  { name: "PYTHON", level: 90, icon: Code, color: "cyan" },
  { name: "SQL", level: 85, icon: Database, color: "magenta" },
  { name: "TABLEAU", level: 80, icon: BarChart3, color: "green" },
  { name: "EXCEL", level: 95, icon: FileSpreadsheet, color: "cyan" },
  { name: "STATISTICS", level: 75, icon: Calculator, color: "magenta" },
  { name: "MACHINE LEARNING", level: 70, icon: Brain, color: "green" },
];

function SkillBar({ skill, index }: { skill: typeof skills[0]; index: number }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => setWidth(skill.level), index * 100);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [skill.level, index]);

  const colorClasses = {
    cyan: {
      bg: "bg-cyan-500/20",
      fill: "bg-gradient-to-r from-cyan-600 to-cyan-400",
      text: "text-cyan-400",
      border: "border-cyan-500/30",
      glow: "shadow-[0_0_10px_rgba(0,255,255,0.3)]",
    },
    magenta: {
      bg: "bg-fuchsia-500/20",
      fill: "bg-gradient-to-r from-fuchsia-600 to-fuchsia-400",
      text: "text-fuchsia-400",
      border: "border-fuchsia-500/30",
      glow: "shadow-[0_0_10px_rgba(255,0,255,0.3)]",
    },
    green: {
      bg: "bg-green-500/20",
      fill: "bg-gradient-to-r from-green-600 to-green-400",
      text: "text-green-400",
      border: "border-green-500/30",
      glow: "shadow-[0_0_10px_rgba(0,255,136,0.3)]",
    },
  };

  const colors = colorClasses[skill.color as keyof typeof colorClasses];

  return (
    <div ref={ref} className="cyber-card rounded-lg p-5 group">
      <div className="flex items-center gap-4 mb-3">
        <div
          className={`w-12 h-12 rounded-lg flex items-center justify-center ${colors.bg} border ${colors.border} group-hover:${colors.glow} transition-all duration-300`}
        >
          <skill.icon className={`w-6 h-6 ${colors.text}`} />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <span className={`font-orbitron text-sm font-bold ${colors.text}`}>
              {skill.name}
            </span>
            <span className="font-rajdhani text-sm text-[#8888aa]">{skill.level}%</span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className={`h-2 rounded-full ${colors.bg} overflow-hidden`}>
        <div
          className={`h-full rounded-full ${colors.fill} transition-all duration-1000 ease-out`}
          style={{ width: `${width}%` }}
        />
      </div>

      {/* Status Indicator */}
      <div className="mt-3 flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${colors.text.replace("text", "bg")} animate-neon-pulse`} />
        <span className="font-rajdhani text-xs text-[#8888aa]">MODULE LOADED</span>
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="relative py-20 bg-[#0d0d14]">
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-4">
            SYSTEM MODULES
          </h2>
          <div className="font-rajdhani text-[#8888aa] tracking-wider">
            {"// ANALYTICS MODULES LOADED"}
          </div>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, index) => (
            <SkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
