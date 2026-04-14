"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Zap, Shield, Users, Clock, Award, TrendingUp } from "lucide-react"

const features = [
  { icon: Award,      title: "Premium Quality", desc: "Rigorous QA, pixel-perfect execution, code review every time.",      color: "#a3e635" },
  { icon: TrendingUp, title: "Results-Driven",  desc: "We measure success in your growth — not vanity deliverables.",       color: "#22d3ee" },
]

const bigStats = [
  { value: "50+",  label: "Projects Delivered", color: "#a855f7" },
  { value: "40+",  label: "Happy Clients",       color: "#22d3ee" },
  { value: "3+",   label: "Years Experience",    color: "#fb923c" },
  { value: "100%", label: "Satisfaction Rate",   color: "#a3e635" },
]

const locations = ["Solapur", "Pune", "Mumbai", "Bangalore", "Global"]

export default function WhyUsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-28 md:py-36 overflow-hidden">
      <div className="section-line absolute top-0 left-0 right-0 opacity-50" />
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] rounded-full bg-[#22d3ee]/[0.06] blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ── Left: feature grid ── */}
          <div className="flex flex-col gap-7">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="w-fit px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#22d3ee]"
              style={{ background: "#22d3ee10", border: "1px solid #22d3ee30" }}
            >
              Why Choose Us
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-balance leading-[1.0] tracking-tight"
            >
              We&apos;re Not Just
              <br />
              <span className="grad-cyan-text">Another Agency</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-base text-white/38 leading-relaxed max-w-lg"
            >
              AmbiVector combines creative vision with engineering precision to build digital products that
              grow your business. Based in Solapur — serving clients across India and beyond.
            </motion.p>

            {/* Feature cards */}
            <div className="grid sm:grid-cols-2 gap-3">
              {features.map(({ icon: Icon, title, desc, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: -32 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="group flex items-start gap-3.5 p-4 rounded-2xl overflow-hidden relative cursor-default transition-all duration-300"
                  style={{
                    background: "oklch(0.15 0.022 262)",
                    border: "1px solid oklch(0.20 0.024 262)",
                    boxShadow: "7px 7px 18px oklch(0.06 0.010 262), -7px -7px 18px oklch(0.17 0.026 262)",
                  }}
                >
                  {/* hover glow bg */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                    style={{ background: `radial-gradient(circle at 0% 0%, ${color}10, transparent 65%)` }}
                  />
                  {/* Left color strip */}
                  <div
                    className="absolute left-0 top-3 bottom-3 w-[2px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: color }}
                  />
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                    style={{ background: `${color}18`, border: `1px solid ${color}35` }}
                  >
                    <Icon className="w-4 h-4" style={{ color }} />
                  </div>
                  <div className="relative z-10">
                    <h3 className="text-sm font-bold text-white/85 mb-0.5 group-hover:text-white transition-colors">{title}</h3>
                    <p className="text-xs text-white/38 leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right: stats panel ── */}
          <motion.div
            initial={{ opacity: 0, x: 48 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            {/* Decorative blobs */}
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#22d3ee]/08 blur-[90px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-[#a855f7]/08 blur-[80px] pointer-events-none" />

            {/* Spinning ring decorations */}
            <div
              className="absolute -top-8 -right-8 w-24 h-24 rounded-full border border-[#22d3ee]/20 spin-slow pointer-events-none"
            />
            <div
              className="absolute -bottom-6 -left-6 w-16 h-16 rounded-full border border-[#a855f7]/20 spin-slow-rev pointer-events-none"
            />

            <div
              className="relative rounded-[2rem] p-8 md:p-10"
              style={{
                background: "oklch(0.13 0.020 262)",
                border: "1px solid oklch(0.20 0.024 262)",
                boxShadow: "16px 16px 44px oklch(0.06 0.010 262), -16px -16px 44px oklch(0.17 0.026 262), inset 0 1px 0 oklch(0.22 0.028 262 / 0.55), inset 0 -1px 0 oklch(0.07 0.010 262 / 0.80)",
              }}
            >
              {/* Big stats grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {bigStats.map(({ value, label, color }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4 + i * 0.09, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ scale: 1.06, y: -4 }}
                    className="group relative flex flex-col items-center gap-2 p-5 rounded-2xl text-center cursor-default overflow-hidden"
                    style={{
                      background: "oklch(0.12 0.018 262)",
                      border: "1px solid oklch(0.18 0.022 262)",
                      boxShadow: `6px 6px 18px oklch(0.06 0.010 262), -6px -6px 18px oklch(0.17 0.026 262)`,
                    }}
                  >
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                      style={{ background: `radial-gradient(circle at 50% 100%, ${color}14, transparent 70%)` }}
                    />
                    <span
                      className="text-3xl md:text-4xl font-extrabold relative z-10"
                      style={{ background: `linear-gradient(135deg, ${color}, ${color}88)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                    >
                      {value}
                    </span>
                    <span className="text-[10px] text-white/38 font-bold uppercase tracking-widest relative z-10">{label}</span>
                  </motion.div>
                ))}
              </div>

              <div className="w-full h-px bg-gradient-to-r from-transparent via-white/[0.10] to-transparent mb-7" />

              {/* Locations */}
              <div className="flex flex-col gap-3">
                <p className="text-center text-[10px] font-bold uppercase tracking-[0.2em] text-white/25">
                  Trusted by businesses in
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {locations.map((loc, i) => (
                    <motion.span
                      key={loc}
                      initial={{ opacity: 0, scale: 0.75 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.65 + i * 0.07 }}
                      whileHover={{ scale: 1.1 }}
                      className="px-3.5 py-1.5 rounded-full text-xs font-bold text-[#22d3ee]"
                      style={{ background: "#22d3ee10", border: "1px solid #22d3ee28" }}
                    >
                      {loc}
                    </motion.span>
                  ))}
                </div>
              </div>

              {/* Bottom trust signal */}
              <div className="mt-6 flex items-center justify-center gap-2 pt-5 border-t border-white/[0.07]">
                <div className="w-2 h-2 rounded-full bg-[#a3e635] dot-pulse" />
                <span className="text-xs font-semibold text-white/30">Currently accepting new clients</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
