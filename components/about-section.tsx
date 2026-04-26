"use client"

import { useEffect, useRef, useState } from "react"
import { Code2, TestTube2, Palette, Users } from "lucide-react"

const technical = [
  "Microsoft Office", "Trello", "VS Code", "MySQL",
  "Canva", "Figma", "NetBeans", "GitHub", "Katalon Studio",
  "HTML", "CSS", "Java", "JavaScript"
]

export function AboutSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-20 md:py-32 px-6"
    >
      <div className="container mx-auto max-w-4xl">

        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Kenali lebih lanjut tentang keahlian, pengalaman, dan motivasi saya.
          </p>
        </div>

        {/* CARD */}
        <div className={`glass-card rounded-2xl p-8 relative overflow-hidden transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>

          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-cyan-500/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />

          {/* WHO I AM */}
          <h3 className="text-xl font-semibold text-white mb-4 relative z-10">
            Who I Am
          </h3>

          <p className="text-white/70 leading-relaxed mb-6 relative z-10 text-justify">
            Saya merupakan mahasiswi semester 4 Program Studi Teknik Informatika di Politeknik Negeri Jember. 
            Saya memiliki pengalaman di bidang Quality Assurance, Front-End Web Developer, Front-End Mobile Developer, 
            serta penyusunan dokumentasi laporan proyek.
          </p>

          <p className="text-white/70 leading-relaxed mb-8 relative z-10 text-justify">
            Saya menguasai beberapa bahasa pemrograman seperti Java, HTML, dan PHP. 
            Salah satu proyek yang pernah saya kembangkan adalah aplikasi Go-Book. 
            Saat ini saya memiliki IPK sementara 3,68 dan terus berupaya mengembangkan keterampilan melalui pembelajaran mandiri, 
            serta terbuka untuk pengalaman baru yang dapat memberikan kontribusi positif.
          </p>

          {/* TECHNICAL (UPDATED JADI BADGE) */}
          <div className="mb-6 relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <Code2 className="text-blue-400 w-5 h-5" />
              <span className="text-white font-medium">Technical</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {technical.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 text-sm bg-blue-500/20 text-blue-300 rounded-full border border-blue-500/30"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* LANGUAGE */}
          <div className="mb-6 relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <Users className="text-cyan-400 w-5 h-5" />
              <span className="text-white font-medium">Language</span>
            </div>
            <p className="text-white/70 text-sm text-justify">
              Bahasa Indonesia (Fasih) dan Bahasa Inggris (Dasar).
            </p>
          </div>

          {/* QA */}
          <div className="mb-6 relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <TestTube2 className="text-blue-400 w-5 h-5" />
              <span className="text-white font-medium">Development & QA</span>
            </div>
            <p className="text-white/70 text-sm text-justify">
              Berpengalaman dalam Quality Assurance, manual testing dan automation testing menggunakan Katalon, serta pengembangan Front-End Web dan Mobile.
            </p>
          </div>

          {/* SOFT SKILLS */}
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <Palette className="text-cyan-400 w-5 h-5" />
              <span className="text-white font-medium">Soft Skills</span>
            </div>
            <p className="text-white/70 text-sm text-justify">
              Kepemimpinan, komunikasi, berpikir kritis, problem solving, kerja tim, organisasi, dan kreativitas.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}