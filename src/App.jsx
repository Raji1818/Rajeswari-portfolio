import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import About from './components/About'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ParticleBackground from './components/ParticleBackground'
import Projects from './components/Projects'
import Skills from './components/Skills'

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Animated background blobs */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        className="absolute h-[600px] w-[600px] rounded-full bg-[conic-gradient(from_0deg,rgba(34,211,238,0.15),rgba(168,85,247,0.15),rgba(59,130,246,0.15),rgba(34,211,238,0.15))] blur-3xl"
      />

      <div className="relative flex flex-col items-center gap-6">
        {/* Name letters animation */}
        <div className="flex gap-1">
          {'RAJESWARI'.split('').map((letter, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: 'easeOut' }}
              className="text-4xl font-bold tracking-widest text-white sm:text-5xl"
              style={{
                background: `linear-gradient(135deg, #22d3ee, #a855f7, #3b82f6)`,
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {letter}
            </motion.span>
          ))}
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="text-xs uppercase tracking-[0.5em] text-slate-400"
        >
          Biomedical Engineer · Developer
        </motion.p>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="w-48"
        >
          <div className="h-[2px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.2, delay: 1, ease: 'easeInOut' }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-500 to-fuchsia-500"
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    window.scrollTo(0, 0)
    const timeoutId = window.setTimeout(() => setLoading(false), 2000)
    return () => window.clearTimeout(timeoutId)
  }, [])

  return (
    <>
      <AnimatePresence mode="wait">{loading ? <Loader key="loader" /> : null}</AnimatePresence>

      <div className="relative overflow-x-hidden bg-slate-950 text-slate-100">
        <ParticleBackground />
        <div className="absolute inset-0 -z-10 bg-grid-fade" />
        <Navbar />
        <main className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Certifications />
          <Projects />
          <Contact />
        </main>
      </div>
    </>
  )
}
