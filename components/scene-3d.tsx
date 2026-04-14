"use client"

import { useRef, useMemo, Suspense, useEffect } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { MeshDistortMaterial, Sphere, Float, Stars } from "@react-three/drei"
import * as THREE from "three"

/* ─── Distorted glowing orb ─── */
function HoloOrb({
  position, color, size, speed, distort,
}: {
  position: [number, number, number]
  color: string
  size: number
  speed: number
  distort: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={2}>
      <Sphere ref={ref} position={position} args={[size, 80, 80]}>
        <MeshDistortMaterial
          color={color}
          distort={distort}
          speed={speed * 2}
          roughness={0.0}
          metalness={1.0}
          envMapIntensity={4}
          transparent
          opacity={0.88}
        />
      </Sphere>
    </Float>
  )
}

/* ─── Wireframe torus ring ─── */
function WireRing({
  position, color, radius, tube, speed,
}: {
  position: [number, number, number]
  color: string
  radius: number
  tube: number
  speed: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.x = s.clock.elapsedTime * speed * 0.4
    ref.current.rotation.y = s.clock.elapsedTime * speed * 0.65
    ref.current.rotation.z = s.clock.elapsedTime * speed * 0.2
  })
  return (
    <Float speed={speed * 0.7} rotationIntensity={0.8} floatIntensity={1.5}>
      <mesh ref={ref} position={position}>
        <torusGeometry args={[radius, tube, 18, 72]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.50} />
      </mesh>
    </Float>
  )
}

/* ─── Crystal icosahedron ─── */
function CrystalPoly({
  position, color, size, speed,
}: {
  position: [number, number, number]
  color: string
  size: number
  speed: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.x = s.clock.elapsedTime * speed * 0.35
    ref.current.rotation.y = s.clock.elapsedTime * speed * 0.55
  })
  return (
    <Float speed={speed} rotationIntensity={0.6} floatIntensity={2}>
      <group position={position}>
        <mesh ref={ref}>
          <icosahedronGeometry args={[size, 0]} />
          <meshStandardMaterial color={color} roughness={0.0} metalness={1.0} envMapIntensity={4} />
        </mesh>
        {/* Outer wire shell */}
        <mesh>
          <icosahedronGeometry args={[size * 1.1, 0]} />
          <meshBasicMaterial color={color} wireframe transparent opacity={0.22} />
        </mesh>
      </group>
    </Float>
  )
}

/* ─── Toroidal knot ─── */
function TorusKnot({
  position, color, speed,
}: {
  position: [number, number, number]
  color: string
  speed: number
}) {
  const ref = useRef<THREE.Mesh>(null)
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.x = s.clock.elapsedTime * speed * 0.3
    ref.current.rotation.y = s.clock.elapsedTime * speed * 0.5
  })
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={1.8}>
      <mesh ref={ref} position={position}>
        <torusKnotGeometry args={[0.55, 0.18, 128, 16]} />
        <meshStandardMaterial color={color} roughness={0.05} metalness={0.95} envMapIntensity={4} />
      </mesh>
    </Float>
  )
}

/* ─── Dense color particle field ─── */
function ParticleField() {
  const count = 600
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const col = new Float32Array(count * 3)
    const palette = [
      new THREE.Color("#a855f7"),
      new THREE.Color("#22d3ee"),
      new THREE.Color("#fb923c"),
      new THREE.Color("#a3e635"),
      new THREE.Color("#f472b6"),
    ]
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 28
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 16
      const c = palette[Math.floor(Math.random() * palette.length)]
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b
    }
    return { positions: pos, colors: col }
  }, [])

  const ref = useRef<THREE.Points>(null)
  useFrame((s) => {
    if (!ref.current) return
    ref.current.rotation.y = s.clock.elapsedTime * 0.022
    ref.current.rotation.x = Math.sin(s.clock.elapsedTime * 0.012) * 0.04
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color"    args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.045} vertexColors transparent opacity={0.70} sizeAttenuation />
    </points>
  )
}

/* ─── Scroll-reactive camera rig ─── */
function CameraRig() {
  const { camera, gl } = useThree()
  const mouse  = useRef({ x: 0, y: 0 })
  const target = useRef({ x: 0, y: 0 })

  // Store scroll progress (0→1) as a ref so R3F can read it each frame
  const scrollRef = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const el  = document.documentElement
      const max = el.scrollHeight - el.clientHeight
      scrollRef.current = max > 0 ? window.scrollY / max : 0
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useFrame(() => {
    // Mouse parallax
    const dom = gl.domElement
    const handleMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / dom.offsetWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / dom.offsetHeight - 0.5) * 2
    }
    dom.addEventListener("mousemove", handleMove, { passive: true, once: true })

    target.current.x += (mouse.current.x * 1.1 - target.current.x) * 0.04
    target.current.y += (mouse.current.y * 0.65 - target.current.y) * 0.04

    // Camera X/Y drift from mouse
    camera.position.x += (target.current.x - camera.position.x) * 0.06
    camera.position.y += (target.current.y - camera.position.y) * 0.06

    // 3D scroll: camera drifts forward+down as page scrolls (z from 8.5→4.5, y from 0→-4)
    const scroll = scrollRef.current
    const targetZ = 8.5 - scroll * 4.0   // zoom in
    const targetY = camera.position.y - scroll * 0.6 // slight downward drift
    camera.position.z += (targetZ - camera.position.z) * 0.05

    camera.lookAt(0, 0, 0)
  })
  return null
}

/* ─── Scene lighting ─── */
function Lights() {
  return (
    <>
      <ambientLight intensity={0.20} />
      <pointLight position={[-6,  5,  2]} color="#a855f7" intensity={8}  distance={20} />
      <pointLight position={[ 6, -4,  1]} color="#22d3ee" intensity={6}  distance={18} />
      <pointLight position={[ 0,  7, -5]} color="#fb923c" intensity={5}  distance={16} />
      <pointLight position={[-5, -5,  5]} color="#f472b6" intensity={5}  distance={15} />
      <pointLight position={[ 5,  5, -3]} color="#a3e635" intensity={4}  distance={14} />
    </>
  )
}

function SceneContents() {
  return (
    <>
      <color attach="background" args={["#090916"]} />
      <fog attach="fog" args={["#090916", 18, 34]} />
      <Lights />
      <CameraRig />
      <Stars radius={80} depth={50} count={1200} factor={3.5} saturation={1} fade speed={0.35} />
      <ParticleField />

      {/* Large orbs */}
      <HoloOrb position={[-3.8,  1.8, -1]} color="#a855f7" size={1.55} speed={0.45} distort={0.58} />
      <HoloOrb position={[ 4.0, -1.4, -2]} color="#22d3ee" size={1.15} speed={0.38} distort={0.48} />
      <HoloOrb position={[ 0.6,  3.0, -3]} color="#fb923c" size={0.80} speed={0.65} distort={0.68} />
      <HoloOrb position={[-5.5, -2.8, -1]} color="#f472b6" size={0.65} speed={0.85} distort={0.52} />
      <HoloOrb position={[ 6.0,  2.8, -5]} color="#a3e635" size={0.55} speed={0.55} distort={0.42} />

      {/* Wire rings */}
      <WireRing position={[ 2.0,  1.2, -3]} color="#a855f7" radius={1.8} tube={0.028} speed={0.32} />
      <WireRing position={[-2.8, -1.8, -2]} color="#22d3ee" radius={1.3} tube={0.022} speed={0.48} />
      <WireRing position={[ 0.0, -3.5, -6]} color="#fb923c" radius={2.4} tube={0.032} speed={0.22} />

      {/* Crystal polys */}
      <CrystalPoly position={[-6.5,  3.0, -2]} color="#f472b6" size={0.60} speed={0.55} />
      <CrystalPoly position={[ 6.5, -2.0, -3]} color="#a3e635" size={0.50} speed={0.75} />
      <CrystalPoly position={[ 1.5, -4.5, -1]} color="#a855f7" size={0.38} speed={0.95} />

      {/* Torus knots */}
      <TorusKnot position={[-1.5,  4.5, -4]} color="#22d3ee" speed={0.40} />
      <TorusKnot position={[ 3.5, -3.5, -3]} color="#f472b6" speed={0.55} />
    </>
  )
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 58 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  )
}
