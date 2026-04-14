"use client"

import { useRef, useState } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    q: "How long does it take to build a website?",
    a: "A standard business website typically takes 3–5 weeks. E-commerce sites take 5–8 weeks, and custom web applications 8–16 weeks, depending on complexity. We always provide a detailed timeline before starting.",
    color: "#a855f7",
  },
  {
    q: "What is included in your SEO service?",
    a: "Our SEO service covers on-page optimisation, technical SEO audits, keyword research, content strategy, link building, local SEO, and monthly performance reports. We target measurable results — not vanity metrics.",
    color: "#22d3ee",
  },
  {
    q: "Do you work with clients outside Solapur?",
    a: "Absolutely! While we're based in Solapur, Maharashtra, we work with clients across India and internationally. We collaborate seamlessly via video calls, project management tools, and regular updates.",
    color: "#fb923c",
  },
  {
    q: "What technologies do you use for development?",
    a: "We build with Next.js, React, Node.js, and React Native. For databases we use PostgreSQL, MongoDB, and Firebase. Our stack is chosen for performance, scalability, and long-term maintainability.",
    color: "#a3e635",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Yes — redesign is one of our most common projects. We audit your current site's performance and UX, then rebuild it to convert better and rank higher, while preserving your brand equity and SEO history.",
    color: "#f472b6",
  },
  {
    q: "How does Google Ads management work?",
    a: "We start with a deep audit of your business goals, then research keywords and build campaigns optimised for your budget. Ongoing A/B testing, bid optimisation, and monthly reports keep your ROAS continually improving.",
    color: "#a855f7",
  },
  {
    q: "What is your payment structure?",
    a: "We typically work with a 50% upfront deposit and 50% on delivery for projects. Monthly retainer services are billed at the start of each cycle. We accept bank transfers and UPI.",
    color: "#22d3ee",
  },
  {
    q: "Do you provide post-launch support?",
    a: "Yes — every project comes with 30 days of free post-launch support. We also offer ongoing monthly maintenance packages that cover security updates, performance monitoring, content updates, and priority support.",
    color: "#fb923c",
  },
]

export default function FaqSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-[#a855f7]/35 to-transparent" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full bg-[#a855f7]/[0.06] blur-[110px] pointer-events-none" />

      <div className="mx-auto max-w-3xl px-4 md:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-14">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#a855f7] border border-[#a855f7]/30 bg-[#a855f7]/[0.08]"
          >
            FAQ
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight text-balance"
          >
            Questions{" "}
            <span style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Answered
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-md text-base text-white/55 leading-relaxed"
          >
            Everything you need to know before working with AmbiVector. Still have questions? Just ask us.
          </motion.p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-3">
          {faqs.map(({ q, a, color }, i) => (
            <motion.div
              key={q}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.06, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-white/[0.08] overflow-hidden transition-all duration-300"
              style={{
                background: "oklch(0.17 0.026 265)",
                boxShadow: open === i
                  ? `10px 10px 28px oklch(0.06 0.010 265), -10px -10px 28px oklch(0.21 0.030 265), 0 0 30px ${color}15`
                  : "8px 8px 22px oklch(0.06 0.010 265), -8px -8px 22px oklch(0.21 0.030 265)",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left group"
              >
                <span className="text-sm font-bold text-white/80 group-hover:text-white transition-colors leading-snug">{q}</span>
                <div
                  className="shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-all duration-300"
                  style={{
                    background: open === i ? `${color}25` : "oklch(0.20 0.026 265)",
                    border: `1px solid ${open === i ? color + "50" : "oklch(0.27 0.033 265)"}`,
                  }}
                >
                  {open === i
                    ? <Minus className="w-3.5 h-3.5" style={{ color }} />
                    : <Plus className="w-3.5 h-3.5 text-white/45" />
                  }
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm text-white/55 leading-relaxed">
                      {a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA below */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-10 flex flex-col items-center gap-3 text-center"
        >
          <p className="text-sm text-white/40">Still have questions?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:opacity-90"
            style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)", boxShadow: "0 0 24px #a855f750" }}
          >
            Talk to Us
          </a>
        </motion.div>
      </div>
    </section>
  )
}
