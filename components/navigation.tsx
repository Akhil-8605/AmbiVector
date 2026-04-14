"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Zap } from "lucide-react"
import Image from "next/image"
import Logo from "../Assets/LogoTransperant.png"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
]

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
      >
        <div
          className="w-full max-w-6xl flex items-center justify-between px-5 py-3 rounded-2xl transition-all duration-500"
          style={{
            background: scrolled ? "oklch(0.11 0.018 262 / 0.92)" : "oklch(0.11 0.018 262 / 0.60)",
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
            border: scrolled ? "1px solid oklch(0.22 0.028 262 / 0.70)" : "1px solid oklch(0.18 0.022 262 / 0.45)",
            boxShadow: scrolled
              ? "10px 10px 28px oklch(0.06 0.010 262 / 0.85), -10px -10px 28px oklch(0.16 0.024 262 / 0.30)"
              : "none",
          }}
        >
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <Image src={Logo} alt="Logo" width={40} height={40} className="rounded-full" />
            <span
              className="text-base font-extrabold tracking-tight"
              style={{ background: "#00bffe", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
            >
              AmbiVector
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 rounded-xl text-[11px] font-bold text-white/45 hover:text-white uppercase tracking-widest transition-colors duration-200 group"
                initial={{ opacity: 0, y: -14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 + 0.2 }}
              >
                {link.label}
                <span className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-px w-0 group-hover:w-2/3 bg-gradient-to-r from-[#a855f7] to-[#22d3ee] rounded-full transition-all duration-300" />
              </motion.a>
            ))}
          </nav>

          {/* CTA + hamburger */}
          <div className="flex items-center gap-3">
            <motion.a
              href="#contact"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl text-[11px] font-bold text-white transition-all duration-200"
              style={{ background: "#00bffe", boxShadow: "0 0 22px #00bffe42" }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/80 dot-pulse" />
              Get Started
            </motion.a>

            <button
              className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
              style={{
                background: "oklch(0.15 0.022 262)",
                border: "1px solid oklch(0.22 0.028 262)",
                boxShadow: "5px 5px 12px oklch(0.06 0.010 262), -5px -5px 12px oklch(0.17 0.026 262)",
              }}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="w-4 h-4 text-white/70" /> : <Menu className="w-4 h-4 text-white/70" />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[76px] left-4 right-4 z-40 rounded-2xl border p-5 flex flex-col gap-2"
            style={{
              background: "oklch(0.12 0.018 262 / 0.97)",
              backdropFilter: "blur(36px)",
              WebkitBackdropFilter: "blur(36px)",
              border: "1px solid oklch(0.22 0.028 262 / 0.70)",
              boxShadow: "0 24px 64px oklch(0.06 0.010 262 / 0.90)",
            }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-white/55 hover:text-white transition-all duration-200"
                style={{ border: "1px solid transparent" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "oklch(0.16 0.022 262)"; (e.currentTarget as HTMLElement).style.borderColor = "oklch(0.22 0.028 262)" }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.borderColor = "transparent" }}
              >
                {link.label}
              </motion.a>
            ))}
            <div className="h-px my-1" style={{ background: "oklch(0.20 0.024 262)" }} />
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center py-3.5 rounded-xl text-sm font-bold text-white"
              style={{ background: "#00bffe", boxShadow: "0 0 22px #00bffe42" }}
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
