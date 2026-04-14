"use client"

import { useState, useRef } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import {
  Globe, Smartphone, Search, BarChart3, Megaphone,
  Palette, ShoppingCart, Video, Mail, Code2, ArrowUpRight, X, MessageSquare, CheckCircle2
} from "lucide-react"

const services = [
  { icon: Globe,        title: "Website Development",   desc: "Lightning-fast, conversion-optimised sites. SEO-ready & mobile-first from day one.",       color: "#a855f7", tag: "Most Popular", num: "01", longDesc: "We build high-performance websites using modern frameworks like Next.js and React. Our focus is on speed, accessibility, and converting visitors into customers with stunning UI/UX." },
  { icon: Smartphone,   title: "Mobile App Dev",         desc: "Native & cross-platform iOS/Android apps users love. React Native & Flutter.",              color: "#22d3ee", tag: null,           num: "02", longDesc: "Our mobile solutions bridge the gap between performance and design. Whether it's a social platform or a business tool, we deliver seamless experiences on both iOS and Android." },
  { icon: Search,       title: "SEO Optimisation",       desc: "Rank #1 on Google. Technical SEO, content strategy & local SEO for Solapur businesses.",    color: "#a3e635", tag: "High ROI",     num: "03", longDesc: "Visibility is everything. We optimize your technical foundation and content strategy to ensure your business stays at the top of search results for relevant keywords." },
  { icon: BarChart3,    title: "Google Ads (PPC)",       desc: "Precision-targeted campaigns. Avg 4× ROAS across all our managed client accounts.",          color: "#fb923c", tag: null,           num: "04", longDesc: "Get immediate results with data-driven advertising. We manage your budget across Google Search, Display, and Video to maximize your return on ad spend." },
  { icon: Megaphone,    title: "Social Media Marketing", desc: "Organic & paid social growth. Instagram, Facebook & LinkedIn done right.",                   color: "#f472b6", tag: null,           num: "05", longDesc: "Build a community around your brand. We handle everything from content creation and scheduling to paid social campaigns that drive engagement." },
  { icon: Palette,      title: "Brand Identity",         desc: "Logos, visual systems & guidelines that make you unforgettable and credible.",               color: "#a855f7", tag: null,           num: "06", longDesc: "Your brand is more than just a logo. We create comprehensive visual identities that communicate your values and resonate with your target audience." },
  { icon: ShoppingCart, title: "E-Commerce Solutions",   desc: "Shopify, WooCommerce & custom stores built to convert. Full setup & integration.",          color: "#22d3ee", tag: null,           num: "07", longDesc: "Turn your store into an automated selling machine. We provide end-to-end e-commerce development with secure payments and inventory management." },
  { icon: Video,        title: "Video & Reels",          desc: "Scroll-stopping short-form content for Reels, YouTube Shorts & high-impact ads.",           color: "#fb923c", tag: "Trending",     num: "08", longDesc: "Content is king in the age of short-form video. We script, film, and edit scroll-stopping Reels and TikToks that tell your story in seconds." },
  { icon: Mail,         title: "Email Marketing",        desc: "Automated drip campaigns & newsletters that nurture leads and retain customers.",            color: "#a3e635", tag: null,           num: "09", longDesc: "Owned channels are your most valuable asset. We build automated flows that turn leads into loyal fans through personalized email communication." },
  { icon: Code2,        title: "Web App Development",    desc: "Scalable SaaS products, dashboards & internal tools. Full-stack modern architecture.",      color: "#f472b6", tag: null,           num: "10", longDesc: "Complex problems require elegant web solutions. We develop robust internal tools, dashboards, and SaaS platforms that scale with your business node by node." },
]

/* ─────────────────────────────────────────
   SERVICE MODAL
───────────────────────────────────────── */
function ServiceModal({ service, onClose }: { service: typeof services[0]; onClose: () => void }) {
  const handleDiscuss = () => {
    onClose()
    // Small delay to let modal close before scrolling
    setTimeout(() => {
      const contactForm = document.getElementById('message')
      if (contactForm) {
        // Find the input and set value
        const messageInput = contactForm as HTMLTextAreaElement
        messageInput.value = `Hi AmbiVector, I'm interested in your "${service.title}" service. Let's discuss how we can work together.`
        // Scroll to form
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
      }
    }, 400)
  }

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />
      
      <motion.div
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-[2rem]"
        style={{
          background: "oklch(0.14 0.020 262)",
          border: "1px solid oklch(0.24 0.030 262)",
          boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
        }}
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 20, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4 text-white/50" />
        </button>

        <div className="p-8 flex flex-col gap-6">
          <div 
            className="w-16 h-16 rounded-2xl flex items-center justify-center"
            style={{ background: `${service.color}15`, border: `1px solid ${service.color}30` }}
          >
            <service.icon className="w-8 h-8" style={{ color: service.color }} />
          </div>

          <div className="flex flex-col gap-2">
            <h3 className="text-2xl font-bold text-white">{service.title}</h3>
            <span className="text-xs font-bold text-white/30 uppercase tracking-widest">{service.tag || "Core Service"}</span>
          </div>

          <p className="text-sm text-white/50 leading-relaxed">
            {service.longDesc}
          </p>

          <div className="flex flex-col gap-3 py-4 border-y border-white/5">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#a3e635]" />
              <span className="text-xs text-white/70">Tailored strategy for your niche</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#a3e635]" />
              <span className="text-xs text-white/70">Dedicated project dashboard</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-4 h-4 text-[#a3e635]" />
              <span className="text-xs text-white/70">Post-launch support included</span>
            </div>
          </div>

          <button
            onClick={handleDiscuss}
            className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl font-bold text-white text-sm transition-transform hover:scale-[1.02] active:scale-95"
            style={{ background: `linear-gradient(135deg, ${service.color}, #00bffe)`, boxShadow: `0 8px 32px ${service.color}30` }}
          >
            <MessageSquare className="w-4 h-4" />
            Discuss This Project
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

function ServiceCard({ service, index, onClick }: { service: typeof services[0]; index: number; onClick: () => void }) {
  const { icon: Icon, title, desc, color, tag, num } = service
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 5) * 0.06, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -10, scale: 1.03 }}
      onClick={onClick}
      className="group relative flex flex-col gap-4 p-6 rounded-3xl overflow-hidden cursor-pointer transition-all duration-350"
      style={{
        background: "oklch(0.15 0.022 262)",
        border: "1px solid oklch(0.20 0.024 262)",
        boxShadow: `10px 10px 28px oklch(0.06 0.010 262), -10px -10px 28px oklch(0.17 0.026 262), inset 0 1px 0 oklch(0.22 0.028 262 / 0.55)`,
        transformStyle: "preserve-3d",
      }}
    >
      {/* Radial hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle at 20% 20%, ${color}14, transparent 68%)` }}
      />
      {/* Animated top border on hover */}
      <div
        className="absolute top-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-600 rounded-full"
        style={{ background: `linear-gradient(to right, ${color}, ${color}44)` }}
      />
      {/* Number watermark */}
      <span
        className="absolute -bottom-3 -right-2 text-[72px] font-extrabold leading-none pointer-events-none select-none opacity-[0.04] group-hover:opacity-[0.08] transition-opacity duration-300"
        style={{ color }}
      >
        {num}
      </span>

      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{ background: `${color}18`, border: `1px solid ${color}38`, boxShadow: `0 0 20px ${color}18` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {tag && (
          <span
            className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest"
            style={{ background: `${color}15`, color, border: `1px solid ${color}32` }}
          >
            {tag}
          </span>
        )}
      </div>

      {/* Text */}
      <div className="flex flex-col gap-1.5 flex-1">
        <h3 className="text-sm font-bold text-white/85 leading-snug group-hover:text-white transition-colors duration-300">
          {title}
        </h3>
        <p className="text-xs text-white/38 leading-relaxed group-hover:text-white/52 transition-colors duration-300">
          {desc}
        </p>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Learn more</span>
        <div
          className="w-6 h-6 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0"
          style={{ background: `${color}20` }}
        >
          <ArrowUpRight className="w-3 h-3" style={{ color }} />
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)

  return (
    <>
      <section id="services" className="relative py-28 md:py-36 overflow-hidden">
        <div className="section-line absolute top-0 left-0 right-0 opacity-60" />

        {/* Background glow */}
        <div className="absolute top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-[#a855f7]/[0.05] blur-[160px] pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 md:px-8">
          {/* Header */}
          <div ref={ref} className="flex flex-col items-center text-center gap-5 mb-16">
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#a855f7]"
              style={{ background: "#a855f710", border: "1px solid #a855f730" }}
            >
              What We Do
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white text-balance leading-[1.0] tracking-tight"
            >
              Every Digital Service
              <br />
              <span className="grad-violet-text">Your Business Needs</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="max-w-lg text-base text-white/38 leading-relaxed"
            >
              From strategy to execution — your end-to-end digital partner delivering measurable results across every channel.
            </motion.p>
          </div>

          {/* Bento-style grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {services.map((s, i) => (
              <ServiceCard key={s.title} service={s} index={i} onClick={() => setSelectedService(s)} />
            ))}
          </div>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white text-sm"
              style={{ background: "#00bffe", boxShadow: "0 0 36px #a855f748" }}
            >
              Discuss Your Project
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
            <p className="text-xs text-white/25">Free consultation — no commitment</p>
          </motion.div>
        </div>
      </section>

      {/* Service Modal */}
      <AnimatePresence>
        {selectedService && (
          <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
        )}
      </AnimatePresence>
    </>
  )
}

