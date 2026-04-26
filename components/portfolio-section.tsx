"use client"

import { useEffect, useRef, useState } from "react"
import { ExternalLink, Layers, ShoppingCart, MessageSquare, BarChart3, X } from "lucide-react"
import { Button } from "@/components/ui/button"

const projects = [
  {
    id: 1,
    title: "Go-Book",
    description: "Menganalisis kebutuhan pengguna untuk aplikasi kasir (Go-Book) berbasis desktop, merancang dan membangun program perangkat lunak bagian transaksi pada aplikasi kasir (Go-Book) menggunakan Bahasa Pemrograman Java dan software NetBeans 24, menyusun dokumentasi dan laporan akhir proyek sebagai bentuk pertanggungjawaban pengembangan sistem",
    icon: ShoppingCart,
    image: "/gobook.jpeg",
    tags: ["Java", "NetBeans", "Desktop App"],
    url: "https://go-book-demo.vercel.app",
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    title: "CaVi",
    description: "Merancang sistem melalui pembuatan diagram seperti Use Case Diagram, Activity Diagram dan flowchart untuk menggambarkan alur proses aplikasi, menyusun dokumentasi proyek, termasuk laporan akhir dan user manual (panduan penggunaan aplikasi).",
    icon: Layers,
    image: "/cavi.jpeg",
    tags: ["System Analyst", "UML"],
    url: "https://cavi-app.vercel.app",
    color: "from-blue-600 to-indigo-500"
  },
  {
    id: 3,
    title: "Nganjuk Abirupa (QA Tester)",
    description: "Menyusun dokumen Requirement Traceability Matrix (RTM) untuk memastikan keterkaitan antara kebutuhan dan pengujian, menyusun dokumen User Acceptance Testing (UAT), melakukan pengujian manual pada aplikasi mobile, serta melkukan pengujian otomatis menggunakan katalon pada website.",
    icon: MessageSquare,
    image: "/abirupa.png",
    tags: ["QA", "Testing"],
    url: "https://nganjuk-abirupa.vercel.app",
    color: "from-cyan-500 to-teal-500"
  },
  {
    id: 4,
    title: "E-Deslay",
    description: "Membuat perancangan sistem menggunakan Activity Diagram untuk menggambarkan alur proses pada mobile admin dan Class Diagram untuk struktur sistem, mengimplementasikan tampilan (UI) pada aplikasi mobile bagian pelayanan admin dan kotak surat admin, serta tampilan website pada fitur kegiatan desa untuk admin.",
    icon: BarChart3,
    image: "/edeslay.jpeg",
    tags: ["Frontend", "UI/UX"],
    url: "https://edeslay.pbltifnganjuk.com/",
    color: "from-blue-400 to-sky-500"
  }
]

export function PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false)
  const [selectedProject, setSelectedProject] = useState<any>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const [isTallImage, setIsTallImage] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="project"
      ref={sectionRef}
      className="py-20 md:py-32 px-6 relative"
    >
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent blur-2xl" />

      <div className="container mx-auto max-w-5xl">

        {/* Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            My <span className="gradient-text">Project</span>
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Berikut adalah beberapa project yang telah saya kerjakan.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-6 md:p-10 relative overflow-hidden">

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project, index) => (

              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="glass-card rounded-2xl overflow-hidden h-full hover:scale-[1.02] transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-500/10">

                  <div className="h-40 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-white mb-2">
                      {project.title}
                    </h3>

                    <p className="text-white/60 text-sm leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs bg-blue-500/10 text-blue-300 rounded-full border border-blue-500/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </div>

            ))}
          </div>
        </div>
      </div>

      {/* MODAL */}
{selectedProject && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 px-4">
    
    <div className="glass-card rounded-2xl max-w-3xl w-full p-6 relative">

      <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl" />

      <button
        onClick={() => setSelectedProject(null)}
        className="absolute top-4 right-4 text-white/60 hover:text-white"
      >
        <X />
      </button>

      {/* CONTENT */}
      <div
        className={`flex gap-6 ${
          isTallImage ? "flex-row items-center" : "flex-col"
        }`}
      >

        {/* IMAGE */}
        <div className="flex-1 flex items-center justify-center bg-black/20 rounded-lg overflow-hidden">
          <img
            src={selectedProject.image}
            alt={selectedProject.title}
            onLoad={(e) => {
              const img = e.currentTarget
              setIsTallImage(img.naturalHeight > img.naturalWidth)
            }}
            className="max-h-[300px] w-auto object-contain"
          />
        </div>

        {/* TEXT */}
        <div className="flex-1">
          <h3 className="text-xl font-bold text-white mb-3">
            {selectedProject.title}
          </h3>

          <p className="text-white/70 leading-relaxed text-justify">
            {selectedProject.description}
          </p>
        </div>

      </div>

      {/* BUTTON KHUSUS EDESLAY */}
      {selectedProject.title.includes("E-Deslay") && (
  <Button
    className="w-full bg-blue-500 hover:bg-blue-600 text-white mt-6"
    onClick={() => window.open(selectedProject.url, "_blank")}
  >
    <ExternalLink className="w-4 h-4 mr-2" />
    Kunjungi Website
  </Button>
)}

    </div>
  </div>
)}

         
    </section>
  )
}