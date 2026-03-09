"use client";

import { useEffect, useRef, useState } from "react";
import { Download, Trash2, Search, Calculator, BarChart3, Lightbulb, ChevronDown } from "lucide-react";

const workflowSteps = [
  { name: "DATA COLLECTION", icon: Download, description: "Gathering raw data from multiple sources" },
  { name: "DATA CLEANING", icon: Trash2, description: "Removing inconsistencies and handling missing values" },
  { name: "EXPLORATORY DATA ANALYSIS", icon: Search, description: "Discovering patterns and anomalies" },
  { name: "STATISTICAL MODELING", icon: Calculator, description: "Building predictive models" },
  { name: "DATA VISUALIZATION", icon: BarChart3, description: "Creating interactive dashboards" },
  { name: "BUSINESS INSIGHTS", icon: Lightbulb, description: "Translating data into actionable recommendations" },
];

export function WorkflowSection() {
  const [activeStep, setActiveStep] = useState(-1);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          workflowSteps.forEach((_, index) => {
            setTimeout(() => setActiveStep(index), index * 300);
          });
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="workflow" className="relative py-20">
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-4">
            ANALYTICS PIPELINE
          </h2>
          <div className="font-rajdhani text-[#8888aa] tracking-wider">
            {"// DATA PROCESSING WORKFLOW"}
          </div>
        </div>

        {/* Pipeline */}
        <div className="space-y-0">
          {workflowSteps.map((step, index) => (
            <div key={step.name}>
              {/* Step Card */}
              <div
                className={`cyber-card rounded-lg p-6 transition-all duration-500 ${
                  index <= activeStep
                    ? "opacity-100 translate-x-0"
                    : "opacity-30 translate-x-4"
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Step Number */}
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                      index <= activeStep
                        ? "bg-cyan-500/20 border border-cyan-500 neon-border-cyan"
                        : "bg-[#1a1a2e] border border-[#2a2a4e]"
                    }`}
                  >
                    <step.icon
                      className={`w-6 h-6 transition-colors duration-300 ${
                        index <= activeStep ? "text-cyan-400" : "text-[#8888aa]"
                      }`}
                    />
                  </div>

                  {/* Step Content */}
                  <div className="flex-1">
                    <h3
                      className={`font-orbitron text-sm font-bold transition-colors duration-300 ${
                        index <= activeStep ? "neon-text-cyan" : "text-[#8888aa]"
                      }`}
                    >
                      {step.name}
                    </h3>
                    <p className="font-rajdhani text-sm text-[#8888aa] mt-1">
                      {step.description}
                    </p>
                  </div>

                  {/* Status */}
                  <div
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index <= activeStep
                        ? "bg-cyan-400 animate-neon-pulse"
                        : "bg-[#2a2a4e]"
                    }`}
                  />
                </div>
              </div>

              {/* Connector */}
              {index < workflowSteps.length - 1 && (
                <div className="flex justify-center py-2">
                  <div
                    className={`flex flex-col items-center transition-all duration-300 ${
                      index < activeStep ? "opacity-100" : "opacity-30"
                    }`}
                  >
                    <div
                      className={`w-0.5 h-6 ${
                        index < activeStep
                          ? "bg-gradient-to-b from-cyan-500 to-fuchsia-500"
                          : "bg-[#2a2a4e]"
                      }`}
                    />
                    <ChevronDown
                      className={`w-4 h-4 ${
                        index < activeStep ? "text-fuchsia-400" : "text-[#2a2a4e]"
                      }`}
                    />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
