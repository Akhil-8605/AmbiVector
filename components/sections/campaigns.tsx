"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { TrendingUp, Users, MousePointer, ShoppingCart, ArrowUpRight } from "lucide-react"

const campaigns = [
  {
    client: "Fashion Retailer",
    title: "Holiday Sales Campaign",
    desc: "Multi-channel campaign across Google Ads, Facebook & Instagram driving record festive sales.",
    color: "#a855f7",
    metrics: [
      { icon: TrendingUp,    value: "450%",  label: "ROI"         },
      { icon: Users,         value: "2.5M",  label: "Reach"       },
      { icon: MousePointer,  value: "8.5%",  label: "CTR"         },
      { icon: ShoppingCart,  value: "12K",   label: "Conversions" },
    ],
  },
  {
    client: "Restaurant Chain",
    title: "Local SEO Domination",
    desc: "Comprehensive local SEO strategy resulting in top rankings across every restaurant location.",
    color: "#22d3ee",
    metrics: [
      { icon: TrendingUp,    value: "#1",    label: "Rankings"    },
      { icon: Users,         value: "300%",  label: "Traffic"     },
      { icon: MousePointer,  value: "15K",   label: "Clicks/mo"   },
      { icon: ShoppingCart,  value: "500%",  label: "Bookings"    },
    ],
  },
  {
    client: "FinTech Startup",
    title: "App Launch Campaign",
    desc: "Product launch with influencer marketing and performance ads hitting 100K downloads in 30 days.",
    color: "#fb923c",
    metrics: [
      { icon: TrendingUp,    value: "100K",  label: "Downloads"   },
      { icon: Users,         value: "5M",    label: "Impressions" },
      { icon: MousePointer,  value: "12%",   label: "Conversion"  },
      { icon: ShoppingCart,  value: "$0.50", label: "CPI"         },
    ],
  },
]

export default function CampaignsSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-[#22d3ee]/35 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 md:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-14">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#22d3ee] border border-[#22d3ee]/30 bg-[#22d3ee]/08"
          >
            Campaign Highlights
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight text-balance"
          >
            Campaigns That{" "}
            <span style={{ background: "linear-gradient(135deg, #22d3ee, #a3e635)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Drive Growth
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-xl text-base text-white/40 leading-relaxed"
          >
            Real campaigns, real numbers. Data-driven strategies that deliver exceptional ROI every time.
          </motion.p>
        </div>

        {/* Campaign cards */}
        <div className="flex flex-col gap-5">
          {campaigns.map(({ client, title, desc, color, metrics }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className="group relative rounded-3xl border border-white/8 hover:border-white/16 overflow-hidden transition-all duration-300"
              style={{ background: "oklch(0.14 0.020 265)", boxShadow: "8px 8px 24px oklch(0.07 0.012 265), -8px -8px 24px oklch(0.18 0.025 265)" }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 0% 50%, ${color}09, transparent 60%)` }}
              />
              {/* Left color bar */}
              <div className="absolute left-0 top-4 bottom-4 w-[3px] rounded-full" style={{ background: `linear-gradient(to bottom, ${color}, ${color}40)` }} />

              <div className="grid md:grid-cols-2 gap-6 px-8 py-7 items-center">
                {/* Text */}
                <div className="flex flex-col gap-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color }}>{client}</span>
                  <h3 className="text-lg font-extrabold text-white/90 group-hover:text-white transition-colors leading-snug">{title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed">{desc}</p>
                  <motion.a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold transition-colors"
                    style={{ color }}
                    whileHover={{ x: 4 }}
                  >
                    View Case Study <ArrowUpRight className="w-3 h-3" />
                  </motion.a>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {metrics.map(({ icon: Icon, value, label }, j) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + j * 0.07 }}
                      whileHover={{ scale: 1.07 }}
                      className="flex flex-col items-center gap-2 p-3.5 rounded-2xl border border-white/8 text-center cursor-default"
                      style={{ background: "oklch(0.13 0.018 265)" }}
                    >
                      <Icon className="w-3.5 h-3.5" style={{ color }} />
                      <span
                        className="text-xl font-extrabold leading-none"
                        style={{ background: `linear-gradient(135deg, ${color}, ${color}80)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
                      >
                        {value}
                      </span>
                      <span className="text-[10px] text-white/35 font-semibold">{label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
