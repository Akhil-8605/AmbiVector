"use client"

import { useRef, ReactNode } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion"

/* ────────────────────────────────────────────
   GLOBAL SCROLL PROGRESS BAR
──────────────────────────────────────────── */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <motion.div
      className="scroll-progress pointer-events-none"
      style={{ scaleX }}
    />
  )
}

/* ────────────────────────────────────────────
   PARALLAX SECTION WRAPPER
──────────────────────────────────────────── */
interface ParallaxSectionProps {
  children: ReactNode
  className?: string
  speed?: number
  yOffset?: number
}

export function ParallaxSection({
  children,
  className = "",
  speed = 0.15,
  yOffset = 60,
}: ParallaxSectionProps) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [yOffset * speed * 4, -(yOffset * speed * 4)]
  )

  const smoothY = useSpring(y, { stiffness: 80, damping: 20, restDelta: 0.01 })

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.div style={{ y: smoothY }} className="parallax-section">
        {children}
      </motion.div>
    </div>
  )
}

/* ────────────────────────────────────────────
   REVEAL ON SCROLL
──────────────────────────────────────────── */
interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  direction?: "up" | "down" | "left" | "right"
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: RevealProps) {
  const dirMap = {
    up:    { y: 40, x: 0 },
    down:  { y: -40, x: 0 },
    left:  { y: 0, x: 40 },
    right: { y: 0, x: -40 },
  }
  const { y, x } = dirMap[direction]

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay, duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ────────────────────────────────────────────
   SCROLL-DRIVEN 3-D TILT CARD
──────────────────────────────────────────── */
export function ScrollTiltCard({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const rotateX = useTransform(scrollYProgress, [0, 0.5, 1], [12, 0, -12])
  const scale   = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 0.92])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const smoothRotateX = useSpring(rotateX, { stiffness: 60, damping: 16 })
  const smoothScale   = useSpring(scale,   { stiffness: 60, damping: 16 })

  return (
    <div ref={ref} style={{ perspective: 1200 }}>
      <motion.div
        className={className}
        style={{
          rotateX: smoothRotateX,
          scale: smoothScale,
          opacity,
          transformStyle: "preserve-3d",
        }}
      >
        {children}
      </motion.div>
    </div>
  )
}
