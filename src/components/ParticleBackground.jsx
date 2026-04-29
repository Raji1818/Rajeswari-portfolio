import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 80
const CONNECTION_DISTANCE = 140

export default function ParticleBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas.getContext('2d')
    let animationFrameId = 0
    let particles = []

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        window.innerHeight,
      )
    }

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      radius: 1.5 + Math.random() * 1.6,
    })

    const resetParticles = () => {
      particles = Array.from({ length: PARTICLE_COUNT }, createParticle)
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance <= CONNECTION_DISTANCE) {
            context.strokeStyle = `rgba(96, 165, 250, ${0.18 - distance / 900})`
            context.lineWidth = 1
            context.beginPath()
            context.moveTo(particles[i].x, particles[i].y)
            context.lineTo(particles[j].x, particles[j].y)
            context.stroke()
          }
        }
      }
    }

    const animate = () => {
      context.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x <= 0 || particle.x >= canvas.width) particle.vx *= -1
        if (particle.y <= 0 || particle.y >= canvas.height) particle.vy *= -1

        context.beginPath()
        context.fillStyle = 'rgba(168, 85, 247, 0.55)'
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      })

      drawConnections()
      animationFrameId = window.requestAnimationFrame(animate)
    }

    const handleResize = () => {
      resizeCanvas()
      resetParticles()
    }

    const handleLayout = () => {
      resizeCanvas()
    }

    resizeCanvas()
    resetParticles()
    animate()

    window.addEventListener('resize', handleResize)
    window.addEventListener('scroll', handleLayout)

    return () => {
      window.cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('scroll', handleLayout)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-20 h-full w-full"
      style={{ opacity: 0.3 }}
    />
  )
}
