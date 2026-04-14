"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { Linkedin, Twitter, Mail, Quote, Target, Eye, Sparkles, Instagram } from "lucide-react"
import FounderImage from "../../Assets/Akhilesh Profile PIC 1.jpeg"

const socials = [
  { icon: Linkedin, href: "https://www.linkedin.com/in/akhil-8605-adam", label: "LinkedIn", color: "#22d3ee" },
  { icon: Instagram, href: "https://www.instagram.com/itz__your__akil/", label: "Instagram", color: "#a855f7" },
  { icon: Mail, href: "mailto:akhileshadam186@gmail.com", label: "Email", color: "#fb923c" },
]

export default function FounderSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="founder" className="relative py-28 md:py-36 overflow-hidden">
      <div className="section-line absolute top-0 left-0 right-0 opacity-50" />
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[400px] rounded-full bg-[#fb923c]/[0.06] blur-[130px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-[2.5rem] overflow-hidden"
          style={{
            background: "oklch(0.13 0.020 262)",
            border: "1px solid oklch(0.20 0.024 262)",
            boxShadow: "16px 16px 48px oklch(0.06 0.010 262), -16px -16px 48px oklch(0.17 0.026 262), inset 0 1px 0 oklch(0.22 0.028 262 / 0.45)",
          }}
        >
          {/* Animated border on the card */}
          <div className="absolute inset-0 rounded-[2.5rem] overflow-hidden pointer-events-none">
            <div
              className="absolute -top-px left-1/4 right-1/4 h-[2px] rounded-full"
              style={{ background: "linear-gradient(to right, transparent, #fb923c60, #f472b660, transparent)" }}
            />
          </div>

          {/* Background glows */}
          <div className="absolute top-0 left-0 w-80 h-80 rounded-full bg-[#a855f7]/[0.07] blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-64 h-64 rounded-full bg-[#fb923c]/[0.07] blur-[90px] pointer-events-none" />
          <Quote className="absolute top-8 right-8 w-24 h-24 text-white/[0.03] pointer-events-none" />

          <div className="relative grid md:grid-cols-5 gap-10 p-8 md:p-12 lg:p-16 items-center">

            {/* ── Avatar ── */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-2 flex justify-center"
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                {/* Spinning outer ring */}
                <div
                  className="absolute inset-0 rounded-[2.5rem] spin-slow border border-[#a855f7]/30"
                  style={{ transform: "rotate(15deg)" }}
                />
                {/* Second ring */}
                <div
                  className="absolute inset-4 rounded-[2rem] spin-slow-rev border border-[#22d3ee]/20"
                />

                {/* Main avatar card */}
                <motion.div
                  whileHover={{ scale: 1.05, rotateY: 10, rotateX: -5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="absolute inset-8 rounded-3xl flex flex-col items-center justify-center card-3d overflow-hidden"
                  style={{
                    background: "oklch(0.12 0.018 262)",
                    border: "1px solid oklch(0.20 0.024 262)",
                    boxShadow: "15px 15px 35px oklch(0.06 0.010 262), -15px -15px 35px oklch(0.17 0.026 262)",
                  }}
                >
                  <div className="relative w-full h-full">
                    <Image
                      src={FounderImage}
                      alt="Akhilesh A. Adam"
                      fill
                      className="object-cover"
                      priority
                    />
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    {/* <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-full" style={{ background: "rgba(163, 230, 53, 0.15)", backdropFilter: "blur(8px)", border: "1px solid rgba(163, 230, 53, 0.3)" }}>
                        <div className="w-1.5 h-1.5 rounded-full bg-[#a3e635] dot-pulse" />
                        <span className="text-[10px] font-bold text-[#a3e635] uppercase tracking-widest">Available</span>
                      </div>
                    </div> */}
                  </div>
                </motion.div>

                {/* Floating icon badges */}
                <motion.div
                  initial={{ opacity: 0, x: 20, y: -20 }}
                  animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ delay: 0.6 }}
                  className="absolute top-0 right-0 w-12 h-12 rounded-2xl float-1 flex items-center justify-center"
                  style={{ background: "#22d3ee15", border: "1px solid #22d3ee35", boxShadow: "0 0 25px #22d3ee20", backdropFilter: "blur(10px)" }}
                >
                  <Sparkles className="w-5 h-5 text-[#22d3ee]" />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: -20, y: 20 }}
                  animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
                  transition={{ delay: 0.8 }}
                  className="absolute bottom-0 left-0 w-10 h-10 rounded-xl float-2 flex items-center justify-center"
                  style={{ background: "#fb923c15", border: "1px solid #fb923c35", boxShadow: "0 0 20px #fb923c18", backdropFilter: "blur(10px)" }}
                >
                  <Target className="w-4 h-4 text-[#fb923c]" />
                </motion.div>
              </div>
            </motion.div>

            {/* ── Content ── */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="md:col-span-3 flex flex-col gap-6"
            >
              <div className="flex flex-col gap-1">
                <span
                  className="w-fit px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#fb923c]"
                  style={{ background: "#fb923c10", border: "1px solid #fb923c30" }}
                >
                  Meet the Founder
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white mt-4">Akhilesh A. Adam</h3>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Founder & CEO</p>
              </div>

              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight">
                Building Dreams,
                <br />
                <span className="grad-coral-text">One Pixel at a Time</span>
              </h2>

              <p className="text-sm md:text-base text-white/38 leading-relaxed max-w-lg">
                AmbiVector was founded with a singular vision: to bridge the gap between traditional Solapur
                businesses and world-class digital excellence. Under Akhilesh&apos;s leadership, we&apos;ve
                grown into a full-service agency trusted by brands across India and beyond.
              </p>

              {/* Social links */}
              <div className="flex items-center gap-4 mt-2">
                <span className="text-[11px] font-bold text-white/25 uppercase tracking-widest">Connect</span>
                {socials.map(({ icon: Icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    whileHover={{ scale: 1.15, y: -4 }}
                    whileTap={{ scale: 0.93 }}
                    className="w-11 h-11 rounded-2xl flex items-center justify-center transition-all duration-400"
                    style={{
                      background: `${color}10`,
                      border: `1px solid ${color}25`,
                      boxShadow: `6px 6px 15px oklch(0.06 0.010 262), -6px -6px 15px oklch(0.17 0.026 262)`,
                    }}
                  >
                    <Icon className="w-4.5 h-4.5" style={{ color }} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

