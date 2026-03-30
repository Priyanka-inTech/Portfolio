"use client"

import { Code, Shield, Network, Terminal, Brain } from "lucide-react"

const skillCategories = [
  {
    title: "Programming",
    icon: Code,
    skills: ["C", "C++", "Python"],
  },
  {
    title: "Security Tools",
    icon: Shield,
    skills: ["Nmap", "Wireshark", "Kali Linux"],
  },
  {
    title: "Concepts",
    icon: Network,
    skills: ["Networking", "OSINT", "Linux Security"],
  },
  {
    title: "Scripting",
    icon: Terminal,
    skills: ["Bash"],
  },
  {
    title: "Soft Skills",
    icon: Brain,
    skills: ["Communication", "Analytical Thinking"],
  },
]

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            My <span className="text-primary cyber-glow-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for cybersecurity analysis and threat detection
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <div
              key={category.title}
              className={`cyber-card p-6 rounded-xl group fade-in-section stagger-${categoryIndex + 1}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_oklch(0.75_0.15_195/0.3)]">
                  <category.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-secondary/50 rounded-full text-sm text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300 cursor-default border border-transparent hover:border-primary/30"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
