"use client"

import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle2 } from "lucide-react"

const contactInfo = [
  { icon: Mail, label: "Email Us", value: "akhileshadam186@gmail.com", href: "mailto:akhileshadam186@gmail.com", color: "#a855f7" },
  { icon: Phone, label: "Call Us", value: "+91 86050 50804", href: "tel:+918605050804", color: "#22d3ee" },
  { icon: MapPin, label: "Visit Us", value: "Solapur, Maharashtra, India", href: "https://maps.google.com/?q=Solapur,Maharashtra", color: "#fb923c" },
]

const hours = [
  { day: "Monday – Friday", time: "9:00 AM – 6:00 PM" },
  { day: "Saturday", time: "10:00 AM – 4:00 PM" },
  { day: "Sunday", time: "Closed" },
]

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  // Pre-fill listener (simple implementation using window event or just checking input value change elsewhere)
  // Since we are setting the value directly in DOM in services.tsx, we don't strictly need a listener
  // unless we want to keep React state in sync.
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)

    // Construct WhatsApp message
    const waMessage = `*New Lead from AmbiVector Website*%0A%0A` +
      `*Name:* ${form.name}%0A` +
      `*Email:* ${form.email}%0A` +
      `*Phone:* ${form.phone || 'N/A'}%0A%0A` +
      `*Message:*%0A${form.message}`

    const waUrl = `https://wa.me/918605050804?text=${waMessage}`

    // Simulate sending delay for UI feedback
    await new Promise((r) => setTimeout(r, 1200))

    // Open WhatsApp
    window.open(waUrl, "_blank")

    setSending(false)
    setSent(true)
    setForm({ name: "", email: "", phone: "", message: "" })
  }

  const inputClass =
    "w-full px-4 py-3 rounded-xl text-sm text-white/85 placeholder:text-white/25 border border-white/[0.10] focus:border-[#a855f7]/50 focus:outline-none transition-all duration-200"
  const inputStyle = {
    background: "oklch(0.14 0.018 265)",
    boxShadow: "inset 3px 3px 10px oklch(0.08 0.010 265), inset -3px -3px 10px oklch(0.19 0.025 265)",
  }

  const cardStyle = {
    background: "oklch(0.17 0.026 265)",
    boxShadow: "10px 10px 28px oklch(0.06 0.010 265), -10px -10px 28px oklch(0.21 0.030 265)",
    border: "1px solid oklch(0.24 0.030 265)",
  }

  return (
    <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-[#a855f7]/40 to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#a855f7]/[0.07] blur-[120px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 md:px-8" ref={ref}>
        {/* Header */}
        <div className="flex flex-col items-center text-center gap-5 mb-14">
          <motion.span
            initial={{ opacity: 0, y: 14 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#a855f7] border border-[#a855f7]/30 bg-[#a855f7]/[0.08]"
          >
            Get In Touch
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight text-balance"
          >
            Let&apos;s Build Something
            <br />
            <span style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Amazing Together
            </span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {/* Left panel */}
          <motion.div
            initial={{ opacity: 0, x: -44 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            <div className="rounded-3xl p-6 flex flex-col gap-4" style={cardStyle}>
              <h3 className="text-sm font-bold text-white/80 uppercase tracking-widest">Contact Info</h3>
              <div className="flex flex-col gap-2">
                {contactInfo.map(({ icon: Icon, label, value, href, color }, i) => (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="group flex items-center gap-3.5 p-3.5 rounded-2xl border border-white/[0.08] hover:border-white/[0.16] transition-all duration-300"
                    style={{ background: "oklch(0.14 0.020 265)" }}
                  >
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
                      <Icon className="w-4 h-4" style={{ color }} />
                    </div>
                    <div>
                      <p className="text-[10px] text-white/35 font-semibold uppercase tracking-widest">{label}</p>
                      <p className="text-xs font-semibold text-white/70 group-hover:text-white transition-colors">{value}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              <motion.a
                href="https://wa.me/918605050804"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center justify-center gap-2.5 w-full py-3.5 rounded-2xl font-bold text-white text-sm"
                style={{ background: "linear-gradient(135deg, #25D366, #20BD5A)", boxShadow: "0 10px 20px rgba(37, 211, 102, 0.2)" }}
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </motion.a>
            </div>

            <div className="rounded-3xl p-6" style={cardStyle}>
              <h3 className="text-sm font-bold text-white/80 uppercase tracking-widest mb-4">Working Hours</h3>
              <div className="flex flex-col gap-2">
                {hours.map(({ day, time }) => (
                  <div key={day} className="flex items-center justify-between text-xs">
                    <span className="text-white/45">{day}</span>
                    <span className="text-white/75 font-semibold">{time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 44 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div
              className="rounded-3xl p-7 md:p-9"
              style={{ ...cardStyle, boxShadow: "10px 10px 28px oklch(0.06 0.010 265), -10px -10px 28px oklch(0.21 0.030 265), inset 0 1px 0 oklch(0.28 0.035 265 / 0.4)" }}
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center text-center gap-5 py-12"
                >
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #a855f720, #22d3ee20)", border: "1px solid #a855f740" }}>
                    <CheckCircle2 className="w-7 h-7 text-[#a3e635]" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Message Sent!</h4>
                    <p className="text-sm text-white/50 max-w-xs">We&apos;ll get back to you within 24 hours. Talk soon!</p>
                  </div>
                  <button
                    onClick={() => setSent(false)}
                    className="px-6 py-3 rounded-xl text-sm font-bold text-white/60 hover:text-white border border-white/10 hover:border-white/20 transition-all duration-200"
                    style={{ background: "oklch(0.20 0.026 265)" }}
                  >
                    Send Another
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5" id="form-lead">
                  <h3 className="text-base font-bold text-white/85 mb-1">Send Us a Message</h3>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-semibold text-white/40 uppercase tracking-widest">Name</label>
                      <input id="name" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className={inputClass} style={inputStyle} />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-white/40 uppercase tracking-widest">Email</label>
                      <input id="email" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className={inputClass} style={inputStyle} />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="phone" className="text-xs font-semibold text-white/40 uppercase tracking-widest">Phone (optional)</label>
                    <input id="phone" type="tel" placeholder="+91 86050 50804" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} style={inputStyle} />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-semibold text-white/40 uppercase tracking-widest">Message</label>
                    <textarea 
                      id="message" 
                      placeholder="Tell us about your project..." 
                      rows={5} 
                      value={form.message} 
                      onChange={(e) => setForm({ ...form, message: e.target.value })} 
                      onInput={(e) => {
                        // Custom handler to sync state if value was set manually via JS in services.tsx
                        const target = e.target as HTMLTextAreaElement
                        setForm(prev => ({ ...prev, message: target.value }))
                      }}
                      required 
                      className={`${inputClass} resize-none`} 
                      style={inputStyle} 
                    />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center justify-center gap-2.5 w-full py-4 rounded-2xl font-bold text-white text-sm disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)", boxShadow: "0 0 28px #a855f750" }}
                  >
                    {sending ? (
                      <><span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />Opening WhatsApp...</>
                    ) : (
                      <><Send className="w-4 h-4" />Discuss on WhatsApp</>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

