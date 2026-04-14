"use client"

import { motion } from "framer-motion"
import { Zap, Star, Globe, Smartphone, TrendingUp, Palette, ShoppingCart, Search } from "lucide-react"

const items = [
  { icon: Zap,          label: "Website Development",   color: "#a855f7" },
  { icon: Star,         label: "5-Star Rated Agency",   color: "#fb923c" },
  { icon: Globe,        label: "SEO Optimisation",      color: "#22d3ee" },
  { icon: Smartphone,   label: "Mobile App Dev",        color: "#f472b6" },
  { icon: TrendingUp,   label: "Google Ads ROI 4×",     color: "#a3e635" },
  { icon: Palette,      label: "Brand Identity",        color: "#a855f7" },
  { icon: ShoppingCart, label: "E-Commerce Solutions",  color: "#22d3ee" },
  { icon: Search,       label: "Solapur #1 Agency",     color: "#fb923c" },
]

const doubled = [...items, ...items]

interface MarqueeStripProps {
  reverse?: boolean
}

export default function MarqueeStrip({ reverse = false }: MarqueeStripProps) {
  return (
    <div className="relative py-5 overflow-hidden border-y border-white/[0.06]">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#090916] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#090916] to-transparent z-10 pointer-events-none" />

      <div
        className="flex"
        style={{ animation: `ticker ${reverse ? "28s" : "34s"} linear infinite ${reverse ? "reverse" : ""}` }}
      >
        {doubled.map(({ icon: Icon, label, color }, i) => (
          <motion.div
            key={`${label}-${i}`}
            whileHover={{ scale: 1.08 }}
            className="flex items-center gap-2.5 shrink-0 mx-5 px-5 py-2.5 rounded-2xl border border-white/[0.08] cursor-default select-none"
            style={{
              background: "oklch(0.17 0.026 265)",
              boxShadow: "6px 6px 18px oklch(0.06 0.010 262), -6px -6px 18px oklch(0.20 0.030 262), inset 0 1px 0 oklch(0.26 0.033 262 / 0.5)",
            }}
          >
            <div
              className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: `${color}28`, border: `1px solid ${color}50` }}
            >
              <Icon className="w-3 h-3" style={{ color }} />
            </div>
            <span className="text-xs font-bold text-white/65 whitespace-nowrap tracking-wide">{label}</span>
            <span className="w-1 h-1 rounded-full shrink-0" style={{ background: color }} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
