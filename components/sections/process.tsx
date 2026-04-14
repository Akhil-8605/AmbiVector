"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { MessageSquare, Lightbulb, Code2, Rocket, Headphones } from "lucide-react"

const steps = [
  {
    num: "01", icon: MessageSquare, title: "Discovery & Consultation",
    desc: "We dig deep into your business goals, audience, and competitive landscape.",
    details: ["Requirements gathering", "Competitor analysis", "Goal mapping", "Timeline planning"],
    color: "#a855f7",
  },
  {
    num: "02", icon: Lightbulb, title: "Strategy & Planning",
    desc: "A detailed roadmap and architecture built around your unique needs.",
    details: ["Information architecture", "UX wireframing", "Tech stack selection", "Resource planning"],
    color: "#22d3ee",
  },
  {
    num: "03", icon: Code2, title: "Design & Development",
    desc: "Pixel-perfect design meets clean, performant code — in perfect harmony.",
    details: ["UI/UX design", "Frontend engineering", "Backend integration", "QA & testing"],
    color: "#fb923c",
  },
  {
    num: "04", icon: Rocket, title: "Launch & Deploy",
    desc: "Thorough testing and a smooth, zero-downtime release to the world.",
    details: ["Final QA pass", "Performance audit", "Security review", "Go-live support"],
    color: "#a3e635",
  },
  {
    num: "05", icon: Headphones, title: "Support & Growth",
    desc: "Ongoing optimisation, monitoring, and iteration to keep you ahead.",
    details: ["24/7 monitoring", "Regular updates", "KPI tracking", "Continuous improvement"],
    color: "#f472b6",
  },
]

export default function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="process" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-[#a3e635]/35 to-transparent" />

      <div className="mx-auto max-w-5xl px-4 md:px-8">
        {/* Header */}
        <div ref={ref} className="flex flex-col items-center text-center gap-5 mb-16">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#a3e635] border border-[#a3e635]/30 bg-[#a3e635]/[0.08]"
          >
            Our Process
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight text-balance"
          >
            How We{" "}
            <span style={{ background: "linear-gradient(135deg, #a3e635, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Work Together
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-lg text-base text-white/55 leading-relaxed"
          >
            A proven 5-step process that ensures quality delivery and total client satisfaction every time.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          <div className="absolute left-1/2 top-8 bottom-8 w-px hidden md:block" style={{ background: "linear-gradient(to bottom, #a855f730, #f472b630)" }} />

          <div className="flex flex-col gap-6 md:gap-0">
            {steps.map((step, i) => {
              const isEven = i % 2 === 0
              const { icon: Icon, num, title, desc, details, color } = step
              return (
                <motion.div
                  key={num}
                  initial={{ opacity: 0, y: 44 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative md:flex items-center gap-8 md:mb-12 ${isEven ? "md:flex-row" : "md:flex-row-reverse"}`}
                >
                  {/* Card */}
                  <div className="flex-1">
                    <motion.div
                      whileHover={{ scale: 1.02, y: -4 }}
                      className="group relative p-6 md:p-7 rounded-3xl border border-white/[0.08] hover:border-white/[0.16] overflow-visible transition-all duration-300"
                      style={{
                        background: "oklch(0.17 0.026 265)",
                        boxShadow: "10px 10px 28px oklch(0.06 0.010 265), -10px -10px 28px oklch(0.21 0.030 265), inset 0 1px 0 oklch(0.26 0.034 265 / 0.5)",
                      }}
                    >
                      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none" style={{ background: `radial-gradient(circle at 30% 30%, ${color}14, transparent 65%)` }} />
                      <div
                        className="absolute -top-3 left-5 px-3 py-1.5 rounded-2xl text-[15px] font-extrabold uppercase tracking-widest text-white"
                        style={{ background: `linear-gradient(135deg, ${color}, ${color}88)` }}
                      >
                        {num}
                      </div>
                      <div className="pt-2 flex flex-col gap-3">
                        <h3 className="text-base font-bold text-white/90 group-hover:text-white transition-colors">{title}</h3>
                        <p className="text-xs text-white/55 leading-relaxed">{desc}</p>
                        <div className="flex flex-wrap gap-1.5">
                          {details.map((d) => (
                            <span key={d} className="text-[10px] px-2.5 py-1 rounded-full font-semibold" style={{ background: `${color}15`, color, border: `1px solid ${color}35` }}>
                              {d}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center icon node */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.25, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="hidden md:flex shrink-0 z-10 w-12 h-12 rounded-2xl items-center justify-center border border-white/10"
                    style={{ background: `linear-gradient(135deg, ${color}35, ${color}20)`, boxShadow: `0 0 28px ${color}35` }}
                  >
                    <Icon className="w-5 h-5" style={{ color }} />
                  </motion.div>

                  <div className="hidden md:block flex-1" />
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
