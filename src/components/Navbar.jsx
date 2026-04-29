import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
]

const scrollToId = (id) => {
  const section = document.getElementById(id)
  if (section) {
    section.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [showName, setShowName] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById('home')
      if (!hero) return
      const heroBottom = hero.offsetTop + hero.offsetHeight
      setShowName(window.scrollY > heroBottom - 120)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/55 backdrop-blur-xl">
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => scrollToId('home')}
          className="group relative overflow-hidden text-left text-xl font-semibold tracking-[0.18em] text-white"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={showName ? 'name' : 'portfolio'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="block bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent"
            >
              {showName ? 'Rajeswari G' : 'Portfolio'}
            </motion.span>
          </AnimatePresence>
        </button>

        <div className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToId(item.id)}
              className="group relative text-sm font-medium text-slate-300 transition-colors hover:text-cyan-200"
            >
              <span className="transition duration-300 group-hover:drop-shadow-[0_0_8px_rgba(103,232,249,0.85)]">
                {item.label}
              </span>
              <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 transition-transform duration-300 group-hover:scale-x-100" />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-100 md:hidden"
          aria-label="Toggle navigation"
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition ${isOpen ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span className={`block h-0.5 w-5 rounded-full bg-current transition ${isOpen ? 'opacity-0' : ''}`} />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition ${isOpen ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.2 }}
            className="border-t border-white/10 bg-slate-950/90 px-4 pb-5 pt-2 backdrop-blur-xl md:hidden"
          >
            <div className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    scrollToId(item.id)
                    setIsOpen(false)
                  }}
                  className="w-full rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 text-left text-slate-200 transition hover:border-cyan-400/30 hover:bg-cyan-400/10"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </nav>
  )
}
