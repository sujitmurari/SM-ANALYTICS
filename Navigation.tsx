"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "HOME", href: "#home" },
  { label: "ANALYTICS", href: "#kpi" },
  { label: "PROJECTS", href: "#projects" },
  { label: "DASHBOARDS", href: "#dashboards" },
  { label: "SKILLS", href: "#skills" },
  { label: "WORKFLOW", href: "#workflow" },
  { label: "CONTACT", href: "#contact" },
];

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-cyan-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <span className="font-orbitron text-xl font-bold neon-text-cyan">
              SM
            </span>
            <span className="hidden sm:block font-rajdhani text-sm text-[#8888aa]">
              ANALYTICS_INTERFACE
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-rajdhani text-sm px-4 py-2 text-[#e0e0ff] hover:text-cyan-400 hover:bg-cyan-500/10 rounded transition-all duration-300 tracking-wider"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-cyan-400 hover:bg-cyan-500/10 rounded transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-[#0d0d14] border-t border-cyan-500/20">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block font-rajdhani text-sm px-6 py-3 text-[#e0e0ff] hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-300 tracking-wider border-b border-cyan-500/10"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
