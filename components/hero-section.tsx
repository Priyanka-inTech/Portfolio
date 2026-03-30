"use client"

import { useEffect, useState, useMemo } from "react"
import { ArrowDown, Terminal } from "lucide-react"

const commands = [
  "nmap -sS 192.168.1.1",
  "whoami",
  "netstat -tulnp",
  "sudo tcpdump -i eth0",
  "grep -r 'suspicious' /var/log/",
]

// Seeded random function for consistent values
function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

export function HeroSection() {
  const [typedText, setTypedText] = useState("")
  const [currentCommandIndex, setCurrentCommandIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)
  const [isMounted, setIsMounted] = useState(false)
  const fullText = "Focused on Blue Teaming, Threat Detection, and Network Security"

  // Generate deterministic particle positions
  const particles = useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      left: seededRandom(i * 3 + 1) * 100,
      top: seededRandom(i * 3 + 2) * 100,
      delay: seededRandom(i * 3 + 3) * 2,
      duration: 2 + seededRandom(i * 3 + 4) * 3,
    }))
  }, [])

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    if (isTyping && typedText.length < fullText.length) {
      const timeout = setTimeout(() => {
        setTypedText(fullText.slice(0, typedText.length + 1))
      }, 50)
      return () => clearTimeout(timeout)
    }
  }, [typedText, isTyping])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCommandIndex((prev) => (prev + 1) % commands.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden cyber-grid">
      {/* Animated background particles */}
      {isMounted && (
        <div className="absolute inset-0 overflow-hidden">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary/30 rounded-full animate-pulse"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-sm text-primary">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Available for Internships
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Hi, I&apos;m{" "}
              <span className="text-primary cyber-glow-text">Priyanka Kalsi</span>
            </h1>

            <p className="text-xl sm:text-2xl text-muted-foreground font-medium">
              Cybersecurity Student | Aspiring SOC Analyst
            </p>

            <div className="h-8">
              <p className="text-lg text-muted-foreground font-mono">
                {typedText}
                <span className="animate-pulse text-primary">|</span>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium transition-all duration-300 hover:scale-105 cyber-glow"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass text-foreground rounded-lg font-medium transition-all duration-300 hover:border-primary cyber-border"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right content - Terminal */}
          <div className="hidden lg:block">
            <div className="glass rounded-xl overflow-hidden cyber-border">
              <div className="flex items-center gap-2 px-4 py-3 bg-secondary/50 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-destructive/70" />
                <div className="w-3 h-3 rounded-full bg-chart-4/70" />
                <div className="w-3 h-3 rounded-full bg-primary/70" />
                <span className="ml-2 text-sm text-muted-foreground font-mono">
                  terminal@security-lab
                </span>
              </div>
              <div className="p-6 font-mono text-sm space-y-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Terminal className="w-4 h-4 text-primary" />
                  <span className="text-primary">$</span>
                  <span className="text-foreground">{commands[currentCommandIndex]}</span>
                  <span className="animate-pulse text-primary">_</span>
                </div>
                <div className="text-muted-foreground/70 text-xs space-y-1">
                  <p>[*] Scanning target network...</p>
                  <p>[+] Found open ports: 22, 80, 443</p>
                  <p>[!] Analyzing traffic patterns...</p>
                  <p className="text-primary">[✓] Security analysis complete</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
            <ArrowDown className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  )
}
