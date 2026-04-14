"use client"

import { motion } from "framer-motion"
import { Zap, Instagram, Twitter, Linkedin, Youtube, Mail, Phone } from "lucide-react"

const services = [
  "Website Development", "Mobile App Dev", "SEO Optimisation",
  "Google Ads", "Social Media", "Brand Identity",
]
const company = [
  { label: "About Us", href: "#about" },
  { label: "Our Work", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
]
const socials = [
  { icon: Instagram, href: "#", label: "Instagram", color: "#f472b6" },
  { icon: Twitter, href: "#", label: "Twitter", color: "#22d3ee" },
  { icon: Linkedin, href: "#", label: "LinkedIn", color: "#a855f7" },
  { icon: Youtube, href: "#", label: "YouTube", color: "#fb923c" },
]

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8 overflow-hidden" style={{ borderTop: "1px solid oklch(0.22 0.028 262)" }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-[#a855f7]/55 to-transparent" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] rounded-full bg-[#a855f7]/[0.06] blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[350px] h-[250px] rounded-full bg-[#22d3ee]/[0.05] blur-[100px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-16">

          {/* Brand */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="#hero" className="flex items-center gap-2.5 w-fit">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)", boxShadow: "0 0 20px #a855f740" }}
              >
                <Zap className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <span
                className="text-xl font-extrabold tracking-tight"
                style={{ background: "linear-gradient(135deg, #c084fc, #67e8f9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              >
                AmbiVector
              </span>
            </a>

            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              Solapur&apos;s premier digital agency crafting world-class websites, apps, and marketing
              that turn visitors into loyal customers.
            </p>

            <div className="flex flex-col gap-2.5">
              <a href="mailto:akhileshadam186@gmail.com" className="flex items-center gap-2.5 text-xs text-white/45 hover:text-white transition-colors group">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "#a855f715", border: "1px solid #a855f728" }}>
                  <Mail className="w-3 h-3 text-[#a855f7]" />
                </div>
                akhileshadam186@gmail.com
              </a>
              <a href="tel:+919876543210" className="flex items-center gap-2.5 text-xs text-white/45 hover:text-white transition-colors group">
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: "#22d3ee15", border: "1px solid #22d3ee28" }}>
                  <Phone className="w-3 h-3 text-[#22d3ee]" />
                </div>
                +91 86050 50804
              </a>
            </div>

            <div className="flex items-center gap-2">
              {socials.map(({ icon: Icon, href, label, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -3 }}
                  whileTap={{ scale: 0.94 }}
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${color}12`,
                    border: `1px solid ${color}25`,
                    boxShadow: "5px 5px 14px oklch(0.06 0.010 262), -5px -5px 14px oklch(0.20 0.028 262)",
                  }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/35">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services" className="text-xs text-white/45 hover:text-white transition-colors duration-200 flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-white/18 group-hover:bg-[#a855f7] transition-colors duration-200" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/35">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {company.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-xs text-white/45 hover:text-white transition-colors duration-200 flex items-center gap-1.5 group">
                    <span className="w-1 h-1 rounded-full bg-white/18 group-hover:bg-[#22d3ee] transition-colors duration-200" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA panel */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div
              className="rounded-3xl p-6 border border-white/[0.08]"
              style={{
                background: "oklch(0.17 0.026 265)",
                boxShadow: "10px 10px 28px oklch(0.06 0.010 265), -10px -10px 28px oklch(0.21 0.030 265)",
              }}
            >
              <h4 className="text-sm font-bold text-white/80 mb-2">Ready to grow?</h4>
              <p className="text-xs text-white/45 leading-relaxed mb-4">
                Let&apos;s turn your digital vision into a revenue-generating reality.
              </p>
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center w-full py-3 rounded-2xl font-bold text-white text-sm"
                style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)", boxShadow: "0 0 22px #a855f750" }}
              >
                Start Your Project
              </motion.a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-3" style={{ borderTop: "1px solid oklch(0.20 0.024 262)" }}>
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} AmbiVector Digital Agency. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
              <a key={item} href="#" className="text-xs text-white/25 hover:text-white/60 transition-colors duration-200">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
