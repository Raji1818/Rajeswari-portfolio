import { OrbitControls, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { useRef } from 'react'

const floatingBoxes = [
  { position: [-3.2, 1.8, -0.8], scale: 0.72, color: '#60a5fa', speed: 0.5 },
  { position: [3.4, -1.4, -0.4], scale: 0.92, color: '#c084fc', speed: 0.78 },
  { position: [2.1, 2.5, -1.7], scale: 0.6, color: '#22d3ee', speed: 0.66 },
]

function AnimatedSphere() {
  return (
    <Sphere args={[1.35, 128, 128]} scale={2.05} position={[0, 0.1, -0.9]}>
      <MeshDistortMaterial
        color="#7c3aed"
        distort={0.38}
        speed={2.1}
        roughness={0.1}
        metalness={0.35}
      />
    </Sphere>
  )
}

function FloatingBox({ position, scale, color, speed }) {
  const meshRef = useRef(null)

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    if (!meshRef.current) return
    meshRef.current.rotation.x = time * speed * 0.7
    meshRef.current.rotation.y = time * speed
    meshRef.current.position.y = position[1] + Math.sin(time * speed) * 0.35
  })

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={color} wireframe />
    </mesh>
  )
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#020617']} />
      <fog attach="fog" args={['#020617', 10, 18]} />
      <Stars radius={90} depth={55} count={4000} factor={4} saturation={0} fade speed={0.8} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 6, 3]} intensity={1.2} color="#93c5fd" />
      <pointLight position={[-4, -2, 3]} intensity={1.8} color="#22d3ee" />
      <AnimatedSphere />
      {floatingBoxes.map((box) => (
        <FloatingBox key={box.position.join('-')} {...box} />
      ))}
      <OrbitControls
        enableRotate={false}
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.35}
      />
    </>
  )
}

const scrollToId = (id) => {
  const section = document.getElementById(id)
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-4 pb-10 pt-20 sm:px-6 sm:pt-24 lg:px-8"
    >
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
          <Scene />
        </Canvas>
      </div>

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.16),transparent_30%),linear-gradient(180deg,rgba(2,6,23,0.4),rgba(2,6,23,0.85))]" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center">
        <div className="w-full max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.05, type: 'spring', stiffness: 110 }}
            className="mb-5 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-200 sm:text-sm"
          >
            Futuristic Portfolio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 42 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.15, type: 'spring', stiffness: 90 }}
            className="text-3xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Hi, I&apos;m{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-500 bg-clip-text text-transparent">
              Rajeswari G
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 2.28, type: 'spring', stiffness: 85 }}
            className="mt-4 max-w-2xl text-lg text-slate-300 sm:mt-6 sm:text-2xl"
          >
            Biomedical Engineering Student
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2.4 }}
            className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:mt-6 sm:text-lg sm:leading-8"
          >
            Building immersive interfaces and health-tech ideas with modern web technologies, biomedical
            insight, and a bias for polished interaction design.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 2.55 }}
            className="mt-8 flex flex-col gap-4 sm:flex-row"
          >
            <button
              type="button"
              onClick={() => scrollToId('projects')}
              className="rounded-full bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 px-8 py-3 font-medium text-white shadow-glow transition hover:-translate-y-0.5"
            >
              View Projects
            </button>
            <button
              type="button"
              onClick={() => scrollToId('contact')}
              className="rounded-full border border-cyan-300/25 bg-slate-950/35 px-8 py-3 font-medium text-cyan-100 transition hover:border-cyan-200/45 hover:bg-cyan-400/10"
            >
              Contact Me
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
