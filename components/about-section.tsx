"use client"

import { GraduationCap, Target, Shield, Activity } from "lucide-react"

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "B.Tech CSE - Cybersecurity at GNA University",
  },
  {
    icon: Target,
    title: "CGPA",
    description: "9.8 out of 10",
  },
  {
    icon: Shield,
    title: "Focus",
    description: "Blue Teaming & Security Analysis",
  },
  {
    icon: Activity,
    title: "Active On",
    description: "TryHackMe, Bugcrowd, LinkedIn",
  },
]

export function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            About <span className="text-primary cyber-glow-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-6 fade-in-section stagger-1">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I&apos;m a passionate <span className="text-primary font-medium">Cybersecurity student</span> at GNA University, 
              pursuing my B.Tech in Computer Science with a specialization in Cybersecurity. With a CGPA of 9.8, 
              I&apos;ve dedicated myself to understanding the intricacies of digital security.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My primary interest lies in <span className="text-primary font-medium">Blue Teaming</span> and 
              Security Operations Center (SOC) analysis. I believe in the importance of defensive security 
              measures and threat detection in today&apos;s digital landscape.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I&apos;m not studying, you&apos;ll find me practicing on <span className="text-primary font-medium">TryHackMe</span>, 
              exploring bug bounty platforms like Bugcrowd, and staying updated with the latest cybersecurity trends. 
              I&apos;m passionate about continuous learning and applying my knowledge to real-world security challenges.
            </p>
          </div>

          {/* Right content - Highlight cards */}
          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, index) => (
              <div
                key={item.title}
                className={`cyber-card p-6 rounded-xl group fade-in-section stagger-${index + 2}`}
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_15px_oklch(0.75_0.15_195/0.3)]">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-foreground font-semibold mb-2 group-hover:text-primary transition-colors duration-300">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
