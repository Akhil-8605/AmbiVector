"use client"

import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react"

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "CEO, TechStart India",
    content: "AmbiVector transformed our online presence. Traffic increased 400% within 3 months. Professional, creative, and they deliver way beyond expectations.",
    rating: 5,
    color: "#a855f7",
  },
  {
    name: "Priya Patel",
    role: "Founder, Fashion Hub",
    content: "Working with AmbiVector was a total game-changer. They understood our vision perfectly and built a stunning store our customers absolutely love.",
    rating: 5,
    color: "#22d3ee",
  },
  {
    name: "Amit Desai",
    role: "Marketing Director, Restaurant Chain",
    content: "The SEO and Google Ads campaigns brought in more customers than we could handle! Data-driven, transparent, and results-focused at every step.",
    rating: 5,
    color: "#fb923c",
  },
  {
    name: "Sneha Kulkarni",
    role: "Owner, Wellness Studio",
    content: "From branding to social media management — flawlessly executed. Our brand now has a consistent premium look across every platform.",
    rating: 5,
    color: "#a3e635",
  },
  {
    name: "Vikram Joshi",
    role: "CTO, FinTech Solutions",
    content: "The mobile app exceeded all expectations. Clean code, smooth performance, delivered ahead of schedule. A truly reliable technology partner.",
    rating: 5,
    color: "#f472b6",
  },
]

export default function TestimonialsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const [current, setCurrent] = useState(0)

  const next = () => setCurrent((c) => (c + 1) % testimonials.length)
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)
  const active = testimonials[current]

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-[#f472b6]/35 to-transparent" />

      <div className="mx-auto max-w-5xl px-4 md:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-14">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#f472b6] border border-[#f472b6]/30 bg-[#f472b6]/[0.08]"
          >
            Testimonials
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight text-balance"
          >
            Loved by{" "}
            <span style={{ background: "linear-gradient(135deg, #f472b6, #a855f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Our Clients
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-lg text-base text-white/55 leading-relaxed"
          >
            Real results, real people. Hear directly from the businesses we&apos;ve helped grow.
          </motion.p>
        </div>

        {/* Featured testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3, duration: 0.75 }}
          className="relative rounded-3xl p-8 md:p-10 mb-6 border border-white/[0.08] overflow-hidden"
          style={{
            background: "oklch(0.17 0.026 265)",
            boxShadow: `12px 12px 32px oklch(0.06 0.010 265), -12px -12px 32px oklch(0.21 0.030 265), 0 0 40px ${active.color}12`,
          }}
        >
          {/* Top accent bar */}
          <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ background: `linear-gradient(to right, transparent, ${active.color}, transparent)` }} />

          {/* Quote icon */}
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
            style={{ background: `${active.color}20`, border: `1px solid ${active.color}40` }}
          >
            <Quote className="w-5 h-5" style={{ color: active.color }} />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-lg md:text-xl font-semibold text-white/80 leading-relaxed mb-8 max-w-3xl">
                &ldquo;{active.content}&rdquo;
              </p>
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center font-extrabold text-base text-white"
                    style={{ background: `linear-gradient(135deg, ${active.color}, ${active.color}80)` }}
                  >
                    {active.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white/85">{active.name}</p>
                    <p className="text-xs text-white/40">{active.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {Array.from({ length: active.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#fb923c] text-[#fb923c]" />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Nav */}
        <div className="flex items-center justify-between">
          {/* Dots */}
          <div className="flex items-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className="rounded-full transition-all duration-300"
                style={{
                  width: i === current ? "24px" : "8px",
                  height: "8px",
                  background: i === current ? active.color : "oklch(0.28 0.033 265)",
                }}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>

          {/* Arrow controls */}
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={prev}
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/[0.10] text-white/50 hover:text-white transition-colors"
              style={{ background: "oklch(0.17 0.026 265)", boxShadow: "6px 6px 16px oklch(0.06 0.010 265), -6px -6px 16px oklch(0.21 0.030 265)" }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              onClick={next}
              className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/[0.10] text-white/50 hover:text-white transition-colors"
              style={{ background: "oklch(0.17 0.026 265)", boxShadow: "6px 6px 16px oklch(0.06 0.010 265), -6px -6px 16px oklch(0.21 0.030 265)" }}
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Mini cards row */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-8">
          {testimonials.map((t, i) => (
            <motion.button
              key={t.name}
              onClick={() => setCurrent(i)}
              whileHover={{ y: -3 }}
              className="flex flex-col items-center gap-2 p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer text-center"
              style={{
                background: "oklch(0.17 0.026 265)",
                border: i === current ? `1px solid ${t.color}55` : "1px solid oklch(0.24 0.030 265)",
                boxShadow: i === current ? `6px 6px 18px oklch(0.06 0.010 265), -6px -6px 18px oklch(0.21 0.030 265), 0 0 20px ${t.color}18` : "5px 5px 14px oklch(0.06 0.010 265), -5px -5px 14px oklch(0.21 0.030 265)",
              }}
            >
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold text-white"
                style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}80)` }}
              >
                {t.name[0]}
              </div>
              <p className="text-[10px] font-bold text-white/55 leading-snug">{t.name.split(" ")[0]}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
