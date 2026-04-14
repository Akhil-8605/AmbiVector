"use client"

import { useEffect, createContext, useContext, useRef, ReactNode } from "react"
import Lenis from "lenis"

/* ── Context ── */
const LenisContext = createContext<Lenis | null>(null)
export const useLenisInstance = () => useContext(LenisContext)

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.4,
      // Expo ease-out — the signature "Spline" feel
      easing: (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.6,
      infinite: false,
      autoRaf: false,
    })

    lenisRef.current = lenis

    // Sync Framer Motion's scroll events so useScroll hooks stay accurate
    lenis.on("scroll", () => {
      // dispatch a synthetic scroll event so Framer Motion's useScroll keeps tracking
      window.dispatchEvent(new Event("scroll", { bubbles: true }))
    })

    // RAF loop
    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return (
    <LenisContext.Provider value={lenisRef.current}>
      {children}
    </LenisContext.Provider>
  )
}
