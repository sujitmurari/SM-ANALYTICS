"use client";

import { ExternalLink, Database, BarChart3, TrendingUp } from "lucide-react";

const projects = [
  {
    title: "AIRLINE TICKET PRICE ANALYSIS",
    dataset: "Flight booking data with 10,000+ records across multiple airlines",
    tools: ["Python", "Pandas", "Matplotlib", "Scikit-learn"],
    analysis: "Price prediction model with regression analysis",
    insight: "Identified optimal booking windows saving customers up to 35% on fares",
    color: "cyan",
  },
  {
    title: "E-COMMERCE PRICING STRATEGY",
    dataset: "Product catalog with dynamic pricing data",
    tools: ["SQL", "Tableau", "Excel", "Python"],
    analysis: "Competitive pricing analysis with market basket analysis",
    insight: "Developed pricing strategy increasing revenue by 22%",
    color: "magenta",
  },
  {
    title: "AI PRODUCTIVITY IMPACT STUDY",
    dataset: "Survey data from 500+ professionals across industries",
    tools: ["Python", "SPSS", "Power BI", "NLP"],
    analysis: "Statistical analysis with sentiment analysis on AI adoption",
    insight: "Quantified 40% productivity boost in AI-adopting teams",
    color: "green",
  },
  {
    title: "GYM PERFORMANCE ANALYTICS",
    dataset: "Member workout logs and facility usage data",
    tools: ["SQL", "Tableau", "Python", "Excel"],
    analysis: "Time-series analysis of member engagement patterns",
    insight: "Optimized class schedules increasing attendance by 28%",
    color: "cyan",
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="relative py-20 bg-[#0d0d14]">
      {/* Background Pattern */}
      <div className="absolute inset-0 cyber-grid opacity-10" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-4">
            DATA MODULES
          </h2>
          <div className="font-rajdhani text-[#8888aa] tracking-wider">
            {"// ANALYTICS PROJECT ARCHIVE"}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="cyber-card rounded-lg overflow-hidden group"
            >
              {/* Header */}
              <div
                className={`p-4 border-b ${
                  project.color === "cyan"
                    ? "border-cyan-500/30 bg-cyan-500/5"
                    : project.color === "magenta"
                    ? "border-fuchsia-500/30 bg-fuchsia-500/5"
                    : "border-green-500/30 bg-green-500/5"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3
                    className={`font-orbitron text-sm sm:text-base font-bold ${
                      project.color === "cyan"
                        ? "text-cyan-400"
                        : project.color === "magenta"
                        ? "text-fuchsia-400"
                        : "text-green-400"
                    }`}
                  >
                    {project.title}
                  </h3>
                  <div
                    className={`w-2 h-2 rounded-full animate-neon-pulse ${
                      project.color === "cyan"
                        ? "bg-cyan-400"
                        : project.color === "magenta"
                        ? "bg-fuchsia-400"
                        : "bg-green-400"
                    }`}
                  />
                </div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-4">
                {/* Dataset */}
                <div className="flex items-start gap-3">
                  <Database className="w-4 h-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-rajdhani text-xs text-[#8888aa] mb-1">
                      DATASET
                    </div>
                    <div className="font-rajdhani text-sm text-[#e0e0ff]">
                      {project.dataset}
                    </div>
                  </div>
                </div>

                {/* Tools */}
                <div className="flex items-start gap-3">
                  <BarChart3 className="w-4 h-4 text-fuchsia-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-rajdhani text-xs text-[#8888aa] mb-1">
                      TOOLS UTILIZED
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="font-rajdhani text-xs px-2 py-1 rounded bg-[#1a1a2e] text-cyan-400 border border-cyan-500/20"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Analysis */}
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-rajdhani text-xs text-[#8888aa] mb-1">
                      KEY ANALYSIS
                    </div>
                    <div className="font-rajdhani text-sm text-[#e0e0ff]">
                      {project.analysis}
                    </div>
                  </div>
                </div>

                {/* Insight */}
                <div
                  className={`p-3 rounded border-l-2 ${
                    project.color === "cyan"
                      ? "border-cyan-500 bg-cyan-500/5"
                      : project.color === "magenta"
                      ? "border-fuchsia-500 bg-fuchsia-500/5"
                      : "border-green-500 bg-green-500/5"
                  }`}
                >
                  <div className="font-rajdhani text-xs text-[#8888aa] mb-1">
                    BUSINESS INSIGHT
                  </div>
                  <div
                    className={`font-rajdhani text-sm font-semibold ${
                      project.color === "cyan"
                        ? "text-cyan-400"
                        : project.color === "magenta"
                        ? "text-fuchsia-400"
                        : "text-green-400"
                    }`}
                  >
                    {project.insight}
                  </div>
                </div>
              </div>

              {/* Hover Effect Line */}
              <div
                className={`h-0.5 w-0 group-hover:w-full transition-all duration-500 ${
                  project.color === "cyan"
                    ? "bg-cyan-500"
                    : project.color === "magenta"
                    ? "bg-fuchsia-500"
                    : "bg-green-500"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
