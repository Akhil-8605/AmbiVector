"use client"

import { useEffect, useState } from "react"
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion"
import { ArrowRight, Sparkles, TrendingUp, Code2, Megaphone, Zap, Play } from "lucide-react"

const words = ["Websites", "Mobile Apps", "SEO Growth", "Brand Identity", "Google Ads"]
const wordColors = [
  ["#c084fc", "#67e8f9"],
  ["#22d3ee", "#a3e635"],
  ["#a3e635", "#22d3ee"],
  ["#fb923c", "#f472b6"],
  ["#f472b6", "#a855f7"],
]

function RotatingWord() {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600)
    return () => clearInterval(t)
  }, [])
  return (
    <motion.span
      key={index}
      initial={{ y: 70, opacity: 0, filter: "blur(16px)" }}
      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
      exit={{ y: -70, opacity: 0, filter: "blur(16px)" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block"
      style={{
        background: `linear-gradient(135deg, ${wordColors[index][0]}, ${wordColors[index][1]})`,
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
      }}
    >
      {words[index]}
    </motion.span>
  )
}

const stats = [
  { value: "50+",  label: "Projects",     from: "#a855f7", to: "#6366f1" },
  { value: "98%",  label: "Satisfaction", from: "#22d3ee", to: "#0ea5e9" },
  { value: "4×",   label: "Avg ROI",      from: "#fb923c", to: "#f43f5e" },
  { value: "24h",  label: "Response",     from: "#a3e635", to: "#22d3ee" },
]

const floatingBadges = [
  { icon: Code2,      label: "Next.js Expert",  pos: { top: "28%", left: "2%" },  color: "#a855f7", delay: 0.9 },
  { icon: TrendingUp, label: "SEO +300%",        pos: { top: "26%", right: "2%" }, color: "#22d3ee", delay: 1.1 },
  { icon: Megaphone,  label: "4× ROAS Ads",      pos: { top: "70%", left: "2%" },  color: "#fb923c", delay: 1.3 },
  { icon: Sparkles,   label: "Premium Design",   pos: { top: "68%", right: "2%" }, color: "#f472b6", delay: 1.5 },
]

export default function HeroSection() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 20 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 80, damping: 20 })

  const handleMouse = (e: React.MouseEvent) => {
    const { clientX, clientY, currentTarget } = e
    const { left, top, width, height } = currentTarget.getBoundingClientRect()
    mouseX.set((clientX - left) / width - 0.5)
    mouseY.set((clientY - top) / height - 0.5)
  }
  const resetMouse = () => { mouseX.set(0); mouseY.set(0) }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-28 pb-24"
      onMouseMove={handleMouse}
      onMouseLeave={resetMouse}
    >
      {/* Large ambient blobs */}
      <div className="absolute top-1/4 left-1/3 w-[900px] h-[900px] rounded-full bg-[#a855f7]/[0.12] blur-[200px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] rounded-full bg-[#22d3ee]/[0.10] blur-[180px] pointer-events-none" />
      <div className="absolute top-2/3 left-1/2 w-[500px] h-[500px] rounded-full bg-[#fb923c]/[0.07] blur-[130px] pointer-events-none" />

      {/* Floating side badges */}
      {floatingBadges.map(({ icon: Icon, label, pos, color, delay }) => (
        <motion.div
          key={label}
          className="absolute hidden xl:flex items-center gap-3 px-4 py-3 rounded-2xl float-1 z-10"
          style={{
            ...(pos as React.CSSProperties),
            background: "oklch(0.17 0.026 265 / 0.92)",
            backdropFilter: "blur(24px)",
            border: `1px solid ${color}45`,
            boxShadow: `10px 10px 28px oklch(0.04 0.008 265), -10px -10px 28px oklch(0.21 0.030 265), 0 0 24px ${color}22`,
          }}
          initial={{ opacity: 0, scale: 0.5, x: pos.left ? -30 : 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
            style={{ background: `${color}28`, border: `1px solid ${color}55` }}
          >
            <Icon className="w-3.5 h-3.5" style={{ color }} />
          </div>
          <span className="text-xs font-bold text-white/80 whitespace-nowrap">{label}</span>
          <div className="w-1.5 h-1.5 rounded-full dot-pulse" style={{ background: color }} />
        </motion.div>
      ))}

      {/* Core content with 3D tilt */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative z-10 mx-auto max-w-5xl px-4 md:px-8 flex flex-col items-center gap-8 text-center"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 px-5 py-2.5 rounded-full"
          style={{
            background: "oklch(0.17 0.026 265 / 0.90)",
            backdropFilter: "blur(20px)",
            border: "1px solid oklch(0.28 0.034 265 / 0.70)",
            boxShadow: "8px 8px 22px oklch(0.04 0.008 265), -8px -8px 22px oklch(0.21 0.030 265)",
          }}
        >
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-[#a3e635] dot-pulse" />
            <Zap className="w-3 h-3 text-[#a855f7]" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-white/70">
            Solapur&apos;s Premier Digital Agency
          </span>
        </motion.div>

        {/* Main headline */}
        <div className="flex flex-col items-center gap-2">
          <motion.h1
            className="text-5xl md:text-7xl lg:text-[90px] font-extrabold leading-[1.0] tracking-tight text-white drop-shadow-2xl"
            initial={{ opacity: 0, y: 48 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          >
            We Build
          </motion.h1>
          <motion.div
            className="text-5xl md:text-7xl lg:text-[88px] font-extrabold leading-[1.0] tracking-tight overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            style={{ minHeight: "1.1em" }}
          >
            <RotatingWord />
          </motion.div>
          <motion.p
            className="text-2xl md:text-4xl lg:text-5xl font-bold leading-[1.15] tracking-tight text-white/40"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.7 }}
          >
            That Drive Real Results
          </motion.p>
        </div>

        {/* Description */}
        <motion.p
          className="max-w-lg text-base md:text-lg text-white/60 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.6 }}
        >
          AmbiVector crafts world-class digital experiences — pixel-perfect websites, powerful apps,
          and data-driven marketing that turn visitors into loyal customers.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.78, duration: 0.6 }}
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="group relative flex items-center gap-3 px-9 py-4 rounded-2xl font-bold text-white text-sm overflow-hidden"
            style={{
              background: "#00befedd",
              boxShadow: "0 0 48px #a855f765, 0 8px 32px oklch(0.04 0.008 265)",
            }}
          >
            <span className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300 rounded-2xl" />
            Start Your Project
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
          </motion.a>

          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-white/75 hover:text-white text-sm transition-colors duration-300"
            style={{
              background: "oklch(0.17 0.026 265)",
              border: "1px solid oklch(0.26 0.032 265)",
              boxShadow: "10px 10px 26px oklch(0.04 0.008 265), -10px -10px 26px oklch(0.21 0.030 265)",
            }}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center"
              style={{ background: "#a855f725", border: "1px solid #a855f748" }}
            >
              <Play className="w-3 h-3 text-[#a855f7] fill-[#a855f7]" />
            </div>
            View Our Work
          </motion.a>
        </motion.div>

        {/* Stats */}
        {/* <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-3 w-full mt-2"
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.92, duration: 0.8 }}
        >
          {stats.map(({ value, label, from, to }, i) => (
            <motion.div
              key={label}
              whileHover={{ scale: 1.06, y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 20 }}
              className="group relative flex flex-col items-center gap-2.5 p-6 rounded-3xl overflow-hidden cursor-default"
              style={{
                background: "oklch(0.17 0.026 265)",
                boxShadow: `12px 12px 32px oklch(0.04 0.008 265), -12px -12px 32px oklch(0.21 0.030 265), inset 0 1px 0 oklch(0.30 0.038 265 / 0.60)`,
                border: `1px solid oklch(0.24 0.030 265)`,
                animationDelay: `${i * 0.5}s`,
              }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `radial-gradient(circle at 50% 0%, ${from}22, transparent 70%)` }}
              />
              <div
                className="absolute top-0 left-0 right-0 h-[2px] rounded-b-full"
                style={{ background: `linear-gradient(to right, ${from}, ${to})`, opacity: 0.7 }}
              />
              <span
                className="text-3xl md:text-4xl font-extrabold relative z-10"
                style={{ background: `linear-gradient(135deg, ${from}, ${to})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
              >
                {value}
              </span>
              <span className="text-[11px] text-white/55 font-bold uppercase tracking-widest text-center relative z-10">
                {label}
              </span>
            </motion.div>
          ))}
        </motion.div> */}
      </motion.div>
    </section>
  )
}
