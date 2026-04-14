"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { MapPin, Search, Target, BarChart3, CheckCircle, Globe } from "lucide-react"

const seoServices = [
  {
    icon: Search,
    title: "Search Engine Optimisation",
    keywords: ["Website builder in Solapur", "SEO services Solapur", "keyword optimisation"],
    description: "Comprehensive SEO strategies that improve your Google rankings, drive organic traffic, and grow your business online.",
    color: "#a855f7",
  },
  {
    icon: Target,
    title: "Google Ads Management",
    keywords: ["Google Ads agency Solapur", "PPC management", "paid advertising"],
    description: "Expert Google Ads campaign management delivering targeted traffic with exceptional ROI — avg 4× ROAS.",
    color: "#22d3ee",
  },
  {
    icon: BarChart3,
    title: "Analytics & Performance",
    keywords: ["web analytics", "performance tracking", "data insights"],
    description: "In-depth analytics and regular reporting to track KPIs and make data-driven decisions that matter.",
    color: "#fb923c",
  },
  {
    icon: Globe,
    title: "Digital Marketing Suite",
    keywords: ["digital marketing Maharashtra", "social media marketing", "email marketing"],
    description: "Full-stack digital marketing — social, email, content, and paid — all managed under one roof.",
    color: "#a3e635",
  },
]

const keyServices = [
  "Website builder in Solapur",
  "Digital agency Solapur",
  "Best web developer Solapur",
  "SEO services Solapur",
  "Google Ads agency Maharashtra",
  "Mobile app development",
  "E-commerce website Solapur",
  "Social media marketing",
  "Branding agency Solapur",
  "Digital marketing Solapur",
]

const locations = [
  { city: "Solapur", primary: true },
  { city: "Pune", primary: false },
  { city: "Mumbai", primary: false },
  { city: "Maharashtra", primary: false },
  { city: "Pan India", primary: false },
]

export default function SeoContentSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-28 md:py-36 overflow-hidden">
      <div className="section-line absolute top-0 left-0 right-0 opacity-50" />
      <div className="absolute top-1/2 right-1/4 w-[600px] h-[400px] rounded-full bg-[#a855f7]/[0.05] blur-[140px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-16">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#a855f7]"
            style={{ background: "#a855f710", border: "1px solid #a855f730" }}
          >
            Digital Excellence
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-balance leading-[1.0] tracking-tight"
          >
            Your Trusted
            <br />
            <span className="grad-violet-text">Digital Partner in Solapur</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-2xl text-base text-white/38 leading-relaxed"
          >
            As a leading digital agency in Solapur, we specialise in website development, SEO services,
            Google Ads management, and comprehensive digital marketing for businesses across Maharashtra.
          </motion.p>
        </div>

        {/* Service cards + sidebar */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Services */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {seoServices.map(({ icon: Icon, title, keywords, description, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 36 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="group flex flex-col gap-4 p-6 rounded-3xl overflow-hidden relative cursor-default transition-all duration-300"
                style={{
                  background: "oklch(0.15 0.022 262)",
                  border: `1px solid ${color}18`,
                  boxShadow: `10px 10px 28px oklch(0.06 0.010 262), -10px -10px 28px oklch(0.17 0.026 262), 0 0 0 1px ${color}0a`,
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at 20% 20%, ${color}10, transparent 65%)` }}
                />
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                  style={{ background: `${color}18`, border: `1px solid ${color}38`, boxShadow: `0 0 20px ${color}15` }}
                >
                  <Icon className="w-5 h-5" style={{ color }} />
                </div>
                <div className="flex flex-col gap-1.5 relative z-10">
                  <h3 className="text-sm font-bold text-white/85 group-hover:text-white transition-colors">{title}</h3>
                  <p className="text-xs text-white/38 leading-relaxed">{description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-auto relative z-10">
                  {keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[10px] px-2.5 py-1 rounded-full font-semibold"
                      style={{ background: `${color}12`, color, border: `1px solid ${color}25` }}
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-4">
            {/* Locations */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.65 }}
              className="rounded-3xl p-6"
              style={{
                background: "oklch(0.15 0.022 262)",
                border: "1px solid oklch(0.20 0.024 262)",
                boxShadow: "10px 10px 28px oklch(0.06 0.010 262), -10px -10px 28px oklch(0.17 0.026 262)",
              }}
            >
              <div className="flex items-center gap-2 mb-5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "#fb923c18", border: "1px solid #fb923c35" }}>
                  <MapPin className="w-3.5 h-3.5 text-[#fb923c]" />
                </div>
                <h3 className="text-sm font-bold text-white/80">Serving Clients In</h3>
              </div>
              <div className="flex flex-col gap-2">
                {locations.map(({ city, primary }) => (
                  <div
                    key={city}
                    className="flex items-center gap-3 p-2.5 rounded-xl transition-colors"
                    style={{ background: primary ? "#a855f710" : "transparent" }}
                  >
                    <CheckCircle className={`w-4 h-4 shrink-0 ${primary ? "text-[#a855f7]" : "text-white/25"}`} />
                    <span className={`text-xs font-semibold ${primary ? "text-[#a855f7]" : "text-white/38"}`}>{city}</span>
                    {primary && (
                      <span className="ml-auto text-[9px] font-bold uppercase tracking-widest text-[#a855f7] bg-[#a855f715] px-2 py-0.5 rounded-full">HQ</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Key services cloud */}
            <motion.div
              initial={{ opacity: 0, x: 28 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.42, duration: 0.65 }}
              className="rounded-3xl p-6"
              style={{
                background: "oklch(0.15 0.022 262)",
                border: "1px solid oklch(0.20 0.024 262)",
                boxShadow: "10px 10px 28px oklch(0.06 0.010 262), -10px -10px 28px oklch(0.17 0.026 262)",
              }}
            >
              <h3 className="text-sm font-bold text-white/80 mb-4">Our Key Services</h3>
              <div className="flex flex-wrap gap-2">
                {keyServices.map((service, i) => {
                  const colors = ["#a855f7", "#22d3ee", "#fb923c", "#a3e635", "#f472b6"]
                  const color = colors[i % colors.length]
                  return (
                    <span
                      key={service}
                      className="text-[10px] px-3 py-1.5 rounded-full font-semibold cursor-default hover:scale-105 transition-transform"
                      style={{ background: `${color}10`, color, border: `1px solid ${color}22` }}
                    >
                      {service}
                    </span>
                  )
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* SEO prose */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-12 text-center text-sm text-white/28 max-w-3xl mx-auto leading-relaxed"
        >
          Looking for a reliable <strong className="text-white/55">website builder in Solapur</strong> or professional{" "}
          <strong className="text-white/55">SEO services</strong>? AmbiVector is your go-to{" "}
          <strong className="text-white/55">digital agency in Solapur</strong> for all your online business needs.
          Contact us for a free consultation and start growing your digital presence today.
        </motion.p>
      </div>
    </section>
  )
}
