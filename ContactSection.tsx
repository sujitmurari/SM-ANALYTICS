"use client";

import { Mail, Github, Linkedin, BarChart3 } from "lucide-react";

const contactLinks = [
  {
    label: "EMAIL",
    value: "sujit.murari@email.com",
    icon: Mail,
    href: "mailto:sujit.murari@email.com",
    color: "cyan",
  },
  {
    label: "GITHUB",
    value: "github.com/sujitmurari",
    icon: Github,
    href: "https://github.com/sujitmurari",
    color: "magenta",
  },
  {
    label: "LINKEDIN",
    value: "linkedin.com/in/sujitmurari",
    icon: Linkedin,
    href: "https://linkedin.com/in/sujitmurari",
    color: "cyan",
  },
  {
    label: "TABLEAU PUBLIC",
    value: "public.tableau.com/sujitmurari",
    icon: BarChart3,
    href: "https://public.tableau.com/sujitmurari",
    color: "green",
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative py-20">
      <div className="absolute inset-0 cyber-grid opacity-20" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-orbitron text-2xl sm:text-3xl md:text-4xl font-bold neon-text-cyan mb-4">
            ESTABLISH CONNECTION
          </h2>
          <div className="font-rajdhani text-[#8888aa] tracking-wider">
            {"// COMMUNICATION PROTOCOLS"}
          </div>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="cyber-card rounded-lg p-6 group block"
            >
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-lg flex items-center justify-center transition-all duration-300 ${
                    link.color === "cyan"
                      ? "bg-cyan-500/10 border border-cyan-500/30 group-hover:border-cyan-500 group-hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]"
                      : link.color === "magenta"
                      ? "bg-fuchsia-500/10 border border-fuchsia-500/30 group-hover:border-fuchsia-500 group-hover:shadow-[0_0_20px_rgba(255,0,255,0.3)]"
                      : "bg-green-500/10 border border-green-500/30 group-hover:border-green-500 group-hover:shadow-[0_0_20px_rgba(0,255,136,0.3)]"
                  }`}
                >
                  <link.icon
                    className={`w-7 h-7 ${
                      link.color === "cyan"
                        ? "text-cyan-400"
                        : link.color === "magenta"
                        ? "text-fuchsia-400"
                        : "text-green-400"
                    }`}
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="font-rajdhani text-xs text-[#8888aa] tracking-wider mb-1">
                    {link.label}
                  </div>
                  <div
                    className={`font-orbitron text-sm truncate transition-colors duration-300 ${
                      link.color === "cyan"
                        ? "text-cyan-400 group-hover:text-cyan-300"
                        : link.color === "magenta"
                        ? "text-fuchsia-400 group-hover:text-fuchsia-300"
                        : "text-green-400 group-hover:text-green-300"
                    }`}
                  >
                    {link.value}
                  </div>
                </div>

                {/* Status Indicator */}
                <div
                  className={`w-2 h-2 rounded-full animate-neon-pulse ${
                    link.color === "cyan"
                      ? "bg-cyan-400"
                      : link.color === "magenta"
                      ? "bg-fuchsia-400"
                      : "bg-green-400"
                  }`}
                />
              </div>

              {/* Hover Line */}
              <div
                className={`mt-4 h-0.5 w-0 group-hover:w-full transition-all duration-500 ${
                  link.color === "cyan"
                    ? "bg-gradient-to-r from-cyan-500 to-transparent"
                    : link.color === "magenta"
                    ? "bg-gradient-to-r from-fuchsia-500 to-transparent"
                    : "bg-gradient-to-r from-green-500 to-transparent"
                }`}
              />
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-16 text-center">
          <div className="cyber-card inline-block rounded-lg px-8 py-4">
            <div className="font-orbitron text-sm text-cyan-400 mb-2">
              SUJIT MURARI
            </div>
            <div className="font-rajdhani text-xs text-[#8888aa] tracking-wider">
              BUSINESS ANALYTICS INTERFACE v1.0
            </div>
            <div className="font-rajdhani text-xs text-[#8888aa] mt-2">
              © 2024 — ALL SYSTEMS OPERATIONAL
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
