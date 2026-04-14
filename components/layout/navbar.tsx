"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Zap } from "lucide-react"
import Image from "next/image"
import Logo from "../../Assets/LogoTransperant.png"

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const close = () => setOpen(false)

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
            background: scrolled ? "oklch(0.12 0.018 265 / 0.88)" : "oklch(0.12 0.018 265 / 0.60)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: scrolled ? "1px solid oklch(0.25 0.03 265 / 0.65)" : "1px solid oklch(0.20 0.025 265 / 0.45)",
            boxShadow: scrolled ? "0 8px 32px oklch(0.07 0.012 265 / 0.8)" : "none",
          }}
        >
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <Image src={Logo} alt="Logo" width={40} height={40} className="rounded-full" />
            <span
              className="text-base font-extrabold tracking-tight"
              style={{ background: "#00befedd", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}
            >
              AmbiVector
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white/50 hover:text-white hover:bg-white/08 transition-all duration-200 uppercase tracking-widest"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-200"
              style={{ background: "#00befedd", boxShadow: "0 0 22px #00befedd42" }}
            >
              Get Started
            </a>
            <button
              className="md:hidden w-9 h-9 rounded-xl flex items-center justify-center border border-white/12 hover:border-white/25 transition-colors"
              style={{ background: "oklch(0.16 0.022 265)" }}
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
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-[76px] left-4 right-4 z-40 rounded-2xl border border-white/10 p-5 flex flex-col gap-2"
            style={{ background: "oklch(0.13 0.018 265 / 0.96)", backdropFilter: "blur(32px)", WebkitBackdropFilter: "blur(32px)", boxShadow: "0 20px 60px oklch(0.07 0.012 265)" }}
          >
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                onClick={close}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="px-4 py-3 rounded-xl text-sm font-semibold text-white/60 hover:text-white hover:bg-white/08 transition-all duration-200"
              >
                {link.label}
              </motion.a>
            ))}
            <div className="h-px bg-white/08 my-1" />
            <a
              href="#contact"
              onClick={close}
              className="flex items-center justify-center py-3.5 rounded-xl text-sm font-bold text-white"
              style={{ background: "#00befedd", boxShadow: "0 0 22px #00befedd42" }}
            >
              Get Started
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
