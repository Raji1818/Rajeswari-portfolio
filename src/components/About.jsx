import { motion } from 'framer-motion'

const stats = [
  { value: '2+', label: 'Years Coding', glow: 'from-cyan-400 to-blue-500' },
  { value: '3', label: 'Projects', glow: 'from-violet-400 to-fuchsia-500' },
  { value: 'CGPA 7.92', label: 'Academic Score', glow: 'from-amber-300 to-orange-500' },
]

export default function About() {
  return (
    <section id="about" className="relative flex min-h-screen items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.25 }}
        >
          <div className="mb-14 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Profile</p>
            <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              About <span className="bg-gradient-to-r from-cyan-300 to-fuchsia-400 bg-clip-text text-transparent">Me</span>
            </h2>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="space-y-7 text-slate-300">
              <p className="text-lg leading-8 text-slate-300">
                I am a passionate Biomedical Engineering student building healthcare technology and web apps
                that blend technical precision with intuitive user experiences.
              </p>
              <p className="text-lg leading-8 text-slate-400">
                My interests span React, medical imaging, healthcare data systems, and solving meaningful
                health tech challenges with thoughtful, modern interfaces.
              </p>

              <div className="grid gap-4 grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-3xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-xl"
                  >
                    <div className={`bg-gradient-to-r ${stat.glow} bg-clip-text text-2xl font-semibold text-transparent`}>
                      {stat.value}
                    </div>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              viewport={{ once: true, amount: 0.25 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-card backdrop-blur-2xl"
            >
              <div className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-400/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-cyan-200">
                Education
              </div>

              <div className="mt-6 space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">Bachelor of Biomedical Engineering</h3>
                  <p className="text-sm text-slate-300">Bannari Amman Institute of Technology</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">2023 - 2027</p>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">Higher Secondary Certificate (HSC)</h3>
                  <p className="text-sm text-slate-300">Forest Hill Academy Matric Hr. Sec. School, Pollachi</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">2022 - 2023</p>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">Secondary School Leaving Certificate (SSLC)</h3>
                  <p className="text-sm text-slate-300">Forest Hill Academy Matric Hr. Sec. School, Pollachi</p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">2020 - 2021</p>
                </div>
              </div>

            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
