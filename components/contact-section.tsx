"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, MapPin } from "lucide-react"

import { FaWhatsapp, FaGithub, FaLinkedin, FaInstagram, FaTiktok } from "react-icons/fa"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "yevileony601@email.com",
    href: "mailto:yevileony601@email.com"
  },
  {
    icon: FaLinkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/yevi-leony-agustina",
    href: "https://www.linkedin.com/in/yevi-leony-agustina-5b7376404"
  },
  {
    icon: FaGithub,
    label: "GitHub",
    value: "github.com/YeviLA",
    href: "https://github.com/YeviLA"
  },
  {
    icon: FaWhatsapp,
    label: "WhatsApp",
    value: "+62 856 0412 2316",
    href: "https://wa.me/6285604122316"
  },
  {
    icon: FaInstagram,
    label: "Instagram",
    value: "instagram.com/yev_lyaa",
    href: "https://instagram.com/yev_lyaa"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nganjuk, Jawa Timur, Indonesia",
    href: null
  }
]

export function ContactSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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
      id="contact"
      ref={sectionRef}
      className="py-20 md:py-32 px-6"
    >
      <div className="container mx-auto">

        {/* Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Hubungi <span className="gradient-text">Saya</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Tertarik untuk berkolaborasi atau memiliki pertanyaan? Jangan ragu untuk menghubungi saya!
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">

          {/* Contact Info */}
          <div className={`transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
          }`}>
            <div className="glass-card rounded-2xl p-8 h-full relative overflow-hidden">

              {/* Gradient */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-blue-500/15 rounded-full blur-2xl -translate-y-1/2 -translate-x-1/2" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-cyan-500/15 rounded-full blur-2xl translate-y-1/2 translate-x-1/2" />

              <h3 className="text-xl font-semibold text-white mb-6 relative z-10">
                Contact Information
              </h3>

              <div className="space-y-6 relative z-10">
                {contactInfo.map((item, index) => (
                  <div
                    key={item.label}
                    className={`flex items-center gap-4 transition-all duration-500 ${
                      isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"
                    }`}
                    style={{ transitionDelay: `${index * 100 + 400}ms` }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-white" />
                    </div>

                    <div>
                      <p className="text-sm text-white/50">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          className="text-white hover:text-blue-400 transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-white">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* SOCIAL MEDIA */}
              <div className="mt-8 pt-6 border-t border-white/10 relative z-10">
                <p className="text-white/50 text-sm mb-4">
                  Follow me on social media
                </p>

                <div className="flex gap-3">
                  {[
                    { icon: FaGithub, href: "https://github.com/YeviLA" },
                    { icon: FaLinkedin, href: "https://www.linkedin.com/in/yevi-leony-agustina-5b7376404" },
                    { icon: FaInstagram, href: "https://instagram.com/yev_lyaa" },
                    { icon: FaWhatsapp, href: "https://wa.me/6285604122316" },
                    { icon: FaTiktok, href: "https://tiktok.com/@yepi_la" },
                  ].map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 hover:border-blue-500/50 transition-all hover:scale-110"
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Form */}
          <div className={`transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
          }`}>
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden">

              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />

              <h3 className="text-xl font-semibold text-white mb-6 relative z-10">
                Send a Message
              </h3>

              <div className="overflow-hidden rounded-2xl">
                <iframe
                  src="https://form.jotform.com/261143831042042"
                  className="w-full h-[850px] border-none -mt-50 -mb-20"
                />
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}