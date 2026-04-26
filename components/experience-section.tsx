"use client"

import { useEffect, useRef, useState } from "react"
import { Award, BookOpen, GraduationCap } from "lucide-react"

type CertificateType = "sertifikat" | "pelatihan" | "pendidikan"

interface Certificate {
  id: number
  type: CertificateType
  title: string
  organization: string
  period: string
  description: string
  link: string
}

const certificates: Certificate[] = [
  {
    id: 1,
    type: "pelatihan",
    title: "Peserta LKMM PRA-TD",
    organization: "Himpunan Mahasiswa Jurusan Teknologi Informasi | Politeknik Negeri Jember",
    period: "Oktober 2024",
    description: "Mengikuti Latihan Keterampilan Manajemen Mahasiswa tingkat dasar...",
    link: "/sertifikat/lkmm.pdf"
  },
  {
    id: 2,
    type: "pelatihan",
    title: "Peserta English Proficiency Test",
    organization: "UPA Bahasa | Politeknik Negeri Jember",
    period: "Juni 2025",
    description: "Mengikuti tes kemampuan bahasa Inggris...",
    link: "/sertifikat/english.pdf"
  },
  {
    id: 3,
    type: "pelatihan",
    title: "Peserta Study Club",
    organization: "Teknik Informatika PSDKU Kampus 3 | Politeknik Negeri Jember",
    period: "Mei 2025",
    description: "Berpartisipasi dalam kegiatan belajar kelompok...",
    link: "/sertifikat/studyclub.pdf"
  },
  {
    id: 4,
    type: "pelatihan",
    title: "Peserta Sekolah Ilmiah 2025",
    organization: "Badan Eksekutif Mahasiswa | Politeknik Negeri Jember",
    period: "Mei 2025",
    description: "Mengikuti program pengembangan akademik...",
    link: "/sertifikat/sekolah-ilmiah.pdf"
  }
]

const getIcon = (type: CertificateType) => {
  switch (type) {
    case "sertifikat":
      return Award
    case "pelatihan":
      return BookOpen
    case "pendidikan":
      return GraduationCap
    default:
      return Award
  }
}

const getColor = (type: CertificateType) => {
  switch (type) {
    case "sertifikat":
      return "from-blue-500 to-cyan-500"
    case "pelatihan":
      return "from-blue-600 to-indigo-500"
    case "pendidikan":
      return "from-cyan-500 to-teal-500"
    default:
      return "from-blue-500 to-cyan-500"
  }
}

const getLabel = (type: CertificateType) => {
  switch (type) {
    case "sertifikat":
      return "Sertifikat"
    case "pelatihan":
      return "Pelatihan"
    case "pendidikan":
      return "Pendidikan"
    default:
      return "Sertifikat"
  }
}

export function ExperienceSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="sertifikat"
      ref={sectionRef}
      className="py-20 md:py-32 px-6"
    >
      <div className="container mx-auto">
        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Sertifikat & <span className="gradient-text">Pelatihan</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Pelatihan dan kegiatan yang telah saya ikuti untuk mengembangkan kemampuan akademik dan keterampilan di bidang teknologi.
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-500 to-teal-500 transform md:-translate-x-1/2" />

            <div className="space-y-8">
              {certificates.map((cert, index) => {
                const Icon = getIcon(cert.type)
                const colorClass = getColor(cert.type)
                const label = getLabel(cert.type)
                const isLeft = index % 2 === 0

                return (
                  <div
                    key={cert.id}
                    className={`relative flex items-start gap-6 md:gap-0 transition-all duration-700 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    {/* MOBILE */}
                    <div className="md:hidden flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>

                      <a 
                        href={cert.link} 
                        target="_blank"
                        className="flex-1 glass-card rounded-xl p-5 block hover:scale-[1.02] transition">
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${colorClass} text-white`}>
                            {label}
                          </span>
                          <span className="text-xs text-blue-400">{cert.period}</span>
                        </div>
                        <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                        <p className="text-sm text-blue-300">{cert.organization}</p>
                        <p className="text-sm text-white/60 mt-2">{cert.description}</p>
                      </a>
                    </div>

                    {/* DESKTOP */}
                    <div className="hidden md:flex w-full items-center">
                      <div className={`w-5/12 ${isLeft ? "pr-8 text-right" : "opacity-0"}`}>
                        {isLeft && (
                          <a 
                            href={cert.link} 
                            target="_blank"
                            className="glass-card rounded-xl p-5 block hover:scale-[1.02] transition">
                            <div className="flex justify-end gap-2 mb-1">
                              <span className="text-xs text-blue-400">{cert.period}</span>
                              <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${colorClass} text-white`}>
                                {label}
                              </span>
                            </div>
                            <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                            <p className="text-sm text-blue-300">{cert.organization}</p>
                            <p className="text-sm text-white/60 mt-2">{cert.description}</p>
                          </a>
                        )}
                      </div>

                      <div className="w-2/12 flex justify-center">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${colorClass} flex items-center justify-center`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                      </div>

                      <div className={`w-5/12 ${!isLeft ? "pl-8" : "opacity-0"}`}>
                        {!isLeft && (
                          <a 
                            href={cert.link} 
                            target="_blank"
                            className="glass-card rounded-xl p-5 block hover:scale-[1.02] transition">
                            <div className="flex gap-2 mb-1">
                              <span className={`text-xs px-2 py-0.5 rounded-full bg-gradient-to-r ${colorClass} text-white`}>
                                {label}
                              </span>
                              <span className="text-xs text-blue-400">{cert.period}</span>
                            </div>
                            <h3 className="text-lg font-semibold text-white">{cert.title}</h3>
                            <p className="text-sm text-blue-300">{cert.organization}</p>
                            <p className="text-sm text-white/60 mt-2">{cert.description}</p>
                          </a>
                        )}
                      </div>
                    </div>

                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}