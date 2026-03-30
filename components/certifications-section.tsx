"use client"

import { Award, Server, Languages, Brain } from "lucide-react"

const certifications = [
  {
    title: "Red Hat Linux Certification",
    issuer: "Red Hat",
    icon: Server,
    status: "Completed",
  },
  {
    title: "IELTS Band 8",
    issuer: "British Council / IDP",
    icon: Languages,
    status: "Completed",
  },
  {
    title: "Minor in AI",
    issuer: "IIT Ropar",
    icon: Brain,
    status: "Certificate Awaited",
  },
]

export function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            <span className="text-primary cyber-glow-text">Certifications</span> & Achievements
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.title}
              className={`cyber-card p-6 rounded-xl group text-center fade-in-section stagger-${index + 1}`}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_0_20px_oklch(0.75_0.15_195/0.3)]">
                <cert.icon className="w-8 h-8 text-primary" />
              </div>
              
              <div className="mb-4">
                <Award className="w-6 h-6 text-primary/50 mx-auto" />
              </div>
              
              <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                {cert.title}
              </h3>
              
              <p className="text-muted-foreground text-sm mb-4">
                {cert.issuer}
              </p>
              
              <span
                className={`inline-block px-4 py-1 text-xs font-medium rounded-full ${
                  cert.status === "Completed"
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "bg-secondary text-muted-foreground"
                }`}
              >
                {cert.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
