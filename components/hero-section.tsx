"use client"

import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function HeroSection() {
  const scrollToSection = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    const element = document.getElementById(targetId)
    
    if (element) {
      const offsetTop = element.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative px-6 pt-20"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          {/* Text Content */}
          <div className="lg:flex-shrink-0 text-center lg:text-left">
            <p className="text-blue-400 font-medium mb-2 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
              Hello, I&apos;m
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
              YEVI LEONY AGUSTINA
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-medium gradient-text mb-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
              Quality Assurance & Frontend Development
            </h2>

            <p className="text-white/70 text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-6 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
              Saya memiliki minat dalam Quality Assurance dan Frontend Development, dengan fokus pada kualitas sistem dan tampilan antarmuka yang nyaman digunakan. Berpengalaman dalam melakukan pengujian, menemukan bug, serta mengembangkan tampilan aplikasi yang responsif dan sesuai kebutuhan pengguna.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-medium px-8 rounded-full shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40 hover:scale-105 cursor-pointer"
              >
                <a href="/cv-yevi-leony-agustina.pdf" target="_blank" rel="noopener noreferrer">
                  Lihat CV
                </a>
              </Button>
              <Button
                onClick={(e) => scrollToSection(e, "contact")}
                variant="outline"
                size="lg"
                className="glass-button text-white rounded-full px-8 transition-all duration-300 hover:scale-105 cursor-pointer border-0"
              >
                Hubungi Saya
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="lg:flex-shrink-0 flex justify-center animate-fade-in opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
            <div className="relative group">
              {/* Decorative rings */}
              <div className="absolute inset-0 -m-4 rounded-full border border-blue-400/30 animate-pulse" />
              <div className="absolute inset-0 -m-8 rounded-full border border-blue-400/20" />
              <div className="absolute inset-0 -m-12 rounded-full border border-blue-400/10" />
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/40 to-cyan-500/40 rounded-full blur-2xl transition-all duration-500 group-hover:from-blue-500/60 group-hover:to-cyan-500/60" />
              
              {/* Profile picture container */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden glass-card p-1.5 animate-float transition-transform duration-500 group-hover:scale-105">
                <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-blue-900/80 to-blue-950/80">
                  <img
                    src="/profile-photo.jpeg"
                    alt="Yevi Leony Agustina"
                    className="w-full h-full object-cover rounded-full transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={(e) => scrollToSection(e, "about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce cursor-pointer"
        aria-label="Scroll to about section"
      >
        <ChevronDown size={32} />
      </button>
    </section>
  )
}
