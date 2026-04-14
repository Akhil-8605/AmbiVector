"use client"

import { useState, useRef, useCallback } from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import Image, { StaticImageData } from "next/image"
import { ArrowUpRight, X, ChevronLeft, ChevronRight, ExternalLink, Smartphone, Globe } from "lucide-react"
import { projects } from "@/components/projects-data"

/* ── Types ────────────────────────────── */
type Project = (typeof projects)[number]

const CATEGORIES = ["All", "Corporate Website", "E-commerce", "Mobile Application", "Educational Tool", "Business Tool"]

/* ─────────────────────────────────────────
   FULL-SCREEN MODAL
───────────────────────────────────────── */
function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const [imgIndex, setImgIndex] = useState(0)
  const isApp = project.isApplication? true : false

  const prev = useCallback(() =>
    setImgIndex((i) => (i - 1 + project.images.length) % project.images.length), [project.images.length])
  const next = useCallback(() =>
    setImgIndex((i) => (i + 1) % project.images.length), [project.images.length])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {/* Backdrop with advanced blur */}
      <motion.div 
        className="absolute inset-0 bg-black/80 backdrop-blur-2xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal card */}
      <motion.div
        className="relative w-full max-w-6xl max-h-[95vh] overflow-y-auto rounded-[2.5rem] scrollbar-hide"
        style={{
          background: "oklch(0.14 0.020 262)",
          border: "1px solid oklch(0.24 0.030 262)",
          boxShadow: "0 40px 120px rgba(0,0,0,0.8), inset 0 1px 0 oklch(0.28 0.035 262 / 0.4)",
          zIndex: 9999,
          position: "absolute"
        }}
        initial={{ scale: 0.85, y: 60, opacity: 0, rotateX: 10 }}
        animate={{ scale: 1, y: 0, opacity: 1, rotateX: 0 }}
        exit={{ scale: 0.85, y: 60, opacity: 0, rotateX: -10 }}
        transition={{ type: "spring", stiffness: 180, damping: 22, mass: 1 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button with hover animation */}
        <motion.button
          onClick={onClose}
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          className="absolute top-6 right-6 z-20 w-11 h-11 flex items-center justify-center rounded-2xl transition-colors backdrop-blur-xl"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <X className="w-5 h-5 text-white/70" />
        </motion.button>

        <div className={`flex flex-col ${isApp ? "lg:flex-row" : "md:flex-row"} gap-0`}>

          {/* ─── IMAGE VIEWER ─── */}
          <div className={`relative bg-[#050510] ${isApp
            ? "lg:w-[50%] flex items-center justify-center py-12 px-6"
            : "md:w-[60%] aspect-video md:aspect-auto min-h-[400px]"
          } rounded-t-[2.5rem] ${isApp ? "lg:rounded-l-[2.5rem] lg:rounded-tr-none" : "md:rounded-l-[2.5rem] md:rounded-tr-none"} overflow-hidden`}>
            
            {/* Ambient background glow for images */}
            <div 
              className="absolute inset-0 opacity-20 blur-3xl"
              style={{ background: `radial-gradient(circle at 50% 50%, #a855f730, transparent 70%)` }}
            />

            {isApp ? (
              /* Mobile app: 3D phone carousel feel */
              <div className="flex items-center gap-8 overflow-x-auto pb-4 px-4 scrollbar-hide snap-x">
                {project.images.map((img, idx) => (
                  <motion.div
                    key={idx}
                    onClick={() => setImgIndex(idx)}
                    className={`relative shrink-0 rounded-[2rem] overflow-hidden cursor-pointer snap-center
                      ${imgIndex === idx ? "ring-2 ring-purple-500/50" : "opacity-40"}`}
                    style={{ 
                      width: 200, 
                      height: 400,
                      boxShadow: imgIndex === idx ? "0 20px 50px rgba(168, 85, 247, 0.3)" : "none"
                    }}
                    initial={false}
                    animate={{ 
                      scale: imgIndex === idx ? 1.05 : 0.9,
                      rotateY: imgIndex === idx ? 0 : (idx < imgIndex ? 15 : -15),
                      z: imgIndex === idx ? 50 : 0
                    }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  >
                    <Image
                      src={img as StaticImageData}
                      alt={`${project.title} ${idx}`}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              /* Website: cinematic slider */
              <div className="relative w-full h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={imgIndex}
                    className="absolute inset-0"
                    initial={{ opacity: 0, filter: "blur(10px)", scale: 1.1 }}
                    animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                    exit={{ opacity: 0, filter: "blur(10px)", scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Image
                      src={project.images[imgIndex] as StaticImageData}
                      alt={project.title}
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </motion.div>
                </AnimatePresence>

                {/* Navigation arrows with glass effect */}
                {project.images.length > 1 && (
                  <>
                    <button onClick={prev} className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-2xl bg-black/20 backdrop-blur-xl border border-white/10 text-white/50 hover:text-white transition-all hover:scale-110">
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button onClick={next} className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center rounded-2xl bg-black/20 backdrop-blur-xl border border-white/10 text-white/50 hover:text-white transition-all hover:scale-110">
                      <ChevronRight className="w-6 h-6" />
                    </button>
                    
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 p-2 rounded-full bg-black/20 backdrop-blur-xl border border-white/5">
                      {project.images.map((_, i) => (
                        <button key={i} onClick={() => setImgIndex(i)} 
                          className={`h-1.5 rounded-full transition-all duration-300 ${i === imgIndex ? "w-8 bg-purple-500" : "w-1.5 bg-white/20"}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </div>

          {/* ─── INFO PANEL ─── */}
          <div className={`flex flex-col gap-8 p-10 ${isApp ? "lg:flex-1" : "md:flex-1"}`}>
            <div className="flex flex-col gap-4">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="self-start px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em]"
                style={{ background: "rgba(168, 85, 247, 0.1)", border: "1px solid rgba(168, 85, 247, 0.2)", color: "#c084fc" }}
              >
                {project.category}
              </motion.span>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl font-extrabold text-white leading-tight"
              >
                {project.title}
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-base text-white/50 leading-relaxed"
              >
                {project.fullDescription}
              </motion.p>
            </div>

            {/* Tech stack with animated pills */}
            <div className="flex flex-col gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-white/30">Technology Stack</span>
              <div className="flex flex-wrap gap-2.5">
                {project.tech.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white/70"
                    style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                  >
                    {t}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Bottom CTA */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-auto pt-8 flex items-center justify-between"
            >
              {project.link && project.link !== "#" && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white text-sm transition-all hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] hover:scale-105"
                  style={{ background: "linear-gradient(135deg, #a855f7, #22d3ee)" }}
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
              
              <div className="hidden sm:flex flex-col items-end">
                <span className="text-[10px] uppercase tracking-widest text-white/20">Client Success</span>
                <span className="text-sm font-bold text-[#a3e635]">Verified Growth</span>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   PROJECT CARD
───────────────────────────────────────── */
function ProjectCard({
  project,
  index,
  onClick,
}: {
  project: Project
  index: number
  onClick: () => void
}) {
  const isApp = (project as { isApplication?: boolean }).isApplication === true
  const firstImg = project.images[0] as StaticImageData

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 44, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ delay: index * 0.05, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -12 }}
      onClick={onClick}
      className="group flex flex-col rounded-3xl overflow-hidden cursor-pointer transition-all duration-500"
      style={{
        background: "oklch(0.14 0.020 262)",
        border: "1px solid oklch(0.22 0.025 262)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
      }}
    >
      <div className={`relative overflow-hidden bg-[#050510] ${isApp
        ? "h-64 flex items-end justify-center gap-3 pt-6 px-6"
        : "h-56"
      }`}>

        {isApp ? (
          /* App: Dynamic stacked screen effect */
          <>
            {project.images.slice(0, 3).map((img, i) => (
              <motion.div
                key={i}
                className={`relative rounded-2xl overflow-hidden shrink-0 shadow-2xl transition-all duration-500
                  ${i === 1 ? "h-56 w-28 z-20 scale-100" : "h-48 w-24 opacity-60 group-hover:opacity-80 " + (i === 0 ? "-rotate-6 -translateX-2" : "rotate-6 translateX-2")}`}
                style={{ transformOrigin: "bottom center" }}
              >
                <Image src={img as StaticImageData} alt={project.title} fill className="object-cover" />
              </motion.div>
            ))}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050510] to-transparent pointer-events-none" />
          </>
        ) : (
          /* Website: clean preview */
          <>
            <Image
              src={firstImg}
              alt={project.title}
              fill
              className="object-cover object-top transition-transform duration-1000 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all duration-500" />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050510]/90 to-transparent" />
          </>
        )}

        {/* Floating action indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
          <div className="px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-2xl border border-white/20 text-white font-bold text-sm flex items-center gap-2 shadow-2xl">
            Explore Project <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/40 backdrop-blur-xl border border-white/10 text-[10px] font-bold text-white/90">
          {isApp ? <Smartphone className="w-3 h-3 text-cyan-400" /> : <Globe className="w-3 h-3 text-purple-400" />}
          {project.category}
        </div>
      </div>

      <div className="flex flex-col gap-4 p-7 flex-1">
        <h3 className="text-lg font-bold text-white/90 group-hover:text-white transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-xs text-white/30 leading-relaxed flex-1 line-clamp-2">{project.description}</p>

        <div className="flex flex-wrap gap-2 pt-2">
          {project.tech.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] px-3 py-1 rounded-lg font-bold text-white/40 border border-white/5 bg-white/[0.02]">
              {tag}
            </span>
          ))}
          {project.tech.length > 3 && (
            <span className="text-[10px] px-2 py-1 text-white/20">+{project.tech.length - 3}</span>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────
   SECTION
───────────────────────────────────────── */
export default function ProjectsSection() {
  const [active, setActive] = useState("All")
  const [selected, setSelected] = useState<Project | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active)

  return (
    <>
      <section id="projects" className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />

        <div className="mx-auto max-w-7xl px-4 md:px-8">
          {/* Header */}
          <div ref={ref} className="flex flex-col items-center text-center gap-6 mb-12">
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              className="px-5 py-2 rounded-full text-[11px] font-black uppercase tracking-[0.3em] text-purple-400 bg-purple-500/10 border border-purple-500/20"
            >
              Our Masterpieces
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-none tracking-tight"
            >
              Case Studies of{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
                Success
              </span>
            </motion.h2>
          </div>

          {/* Filtering with luxury feel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex gap-2.5 mb-14 overflow-x-auto pb-4 justify-start md:justify-center scrollbar-hide"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all duration-500 whitespace-nowrap
                  ${active === cat 
                    ? "bg-white text-black shadow-[0_10px_25px_rgba(255,255,255,0.2)]" 
                    : "bg-white/5 text-white/40 border border-white/10 hover:border-white/20 hover:text-white/70"}`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <ProjectCard
                  key={p.id}
                  project={p}
                  index={i}
                  onClick={() => setSelected(p)}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-20 flex flex-col items-center gap-6"
          >
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-sm font-bold text-white/50 hover:text-white transition-colors flex items-center gap-2"
            >
              Want to see more? <span className="text-purple-400 underline underline-offset-4">Get in touch</span>
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Improved Modal */}
      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  )
}

