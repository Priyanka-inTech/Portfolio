"use client"

import { Briefcase, Award, TrendingUp, Video } from "lucide-react"

const achievements = [
  {
    icon: Award,
    text: "Selected among top 50 candidates nationwide",
  },
  {
    icon: Video,
    text: "Created short-form Instagram marketing videos",
  },
  {
    icon: TrendingUp,
    text: "Improved engagement through creative content",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Work <span className="text-primary cyber-glow-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="cyber-card p-8 rounded-xl group fade-in-section stagger-1">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_oklch(0.75_0.15_195/0.3)]">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Social Media Marketing Intern
                    </h3>
                    <p className="text-primary font-medium">Masai</p>
                  </div>
                  <span className="px-4 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full border border-primary/20 w-fit">
                    Stipend: ₹5000
                  </span>
                </div>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Contributed to digital marketing initiatives by creating engaging content and managing social media presence. 
                  This experience helped me develop strong communication skills and understand the importance of strategic thinking.
                </p>
                
                <div className="space-y-3">
                  {achievements.map((achievement) => (
                    <div key={achievement.text} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-secondary flex items-center justify-center">
                        <achievement.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-muted-foreground">{achievement.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
