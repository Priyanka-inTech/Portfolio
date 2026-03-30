"use client"

import { Radar, Activity, Search, FileText, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "Network Scanning and Service Enumeration Lab",
    description: "Used Nmap to identify open ports and services. Analyzed potential vulnerabilities in a controlled lab environment to understand attack surfaces.",
    icon: Radar,
    tags: ["Nmap", "Network Security", "Enumeration"],
  },
  {
    title: "Network Traffic Analysis using Wireshark",
    description: "Captured and analyzed network packets including HTTP, DNS, and TCP protocols. Identified anomalies and suspicious traffic patterns.",
    icon: Activity,
    tags: ["Wireshark", "Packet Analysis", "Protocol Analysis"],
  },
  {
    title: "OSINT Investigation Project",
    description: "Collected publicly available intelligence using various OSINT tools and techniques. Analyzed digital footprints and metadata for threat intelligence.",
    icon: Search,
    tags: ["OSINT", "Reconnaissance", "Intelligence Gathering"],
  },
  {
    title: "Log Analysis Simulation (SOC Project)",
    description: "Simulated security logs and identified suspicious activity patterns. Practiced basic incident detection workflow typical of SOC operations.",
    icon: FileText,
    tags: ["Log Analysis", "SOC", "Incident Detection"],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">
            Hands-on security projects demonstrating practical skills in threat detection and analysis
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className={`cyber-card p-8 rounded-xl group fade-in-section stagger-${index + 1}`}
            >
              <div className="flex items-start justify-between mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_oklch(0.75_0.15_195/0.3)]">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>
                <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                {project.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full border border-primary/20 transition-all duration-300 hover:bg-primary/20 hover:border-primary/40"
                  >
                    {tag}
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
