import { motion } from 'framer-motion'

const categories = [
  {
    label: 'Web & Programming',
    icon: '⚙️',
    gradient: 'from-cyan-400 to-blue-500',
    skills: ['HTML / CSS', 'JavaScript', 'React', 'Python', 'C', 'C++'],
  },
  {
    label: 'Design & Soft Skills',
    icon: '🎨',
    gradient: 'from-fuchsia-400 to-pink-500',
    skills: ['UI/UX Design', 'Figma', 'Prototyping', 'Aptitude', 'Problem Solving'],
  },
  {
    label: 'Biomedical & Healthcare',
    icon: '🩺',
    gradient: 'from-emerald-400 to-teal-500',
    skills: ['Medical Imaging', 'MATLAB', 'Healthcare IT', 'Biosignal Processing', 'Medical Instrumentation'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative flex min-h-screen items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">

        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-16 text-center"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Capabilities</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
            My{' '}
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-fuchsia-400 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: ci * 0.12 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -6 }}
              className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition hover:border-cyan-300/20 hover:bg-white/[0.07]"
            >
              {/* Header */}
              <div className="mb-4 flex items-center gap-2">
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${cat.gradient} text-base shadow-lg`}>
                  {cat.icon}
                </div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">{cat.label}</p>
              </div>

              {/* Divider */}
              <div className={`mb-4 h-px w-full bg-gradient-to-r ${cat.gradient} opacity-30`} />

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, si) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.35, delay: ci * 0.1 + si * 0.06 }}
                    viewport={{ once: true }}
                    className="rounded-full border border-white/10 bg-slate-900/70 px-4 py-1.5 text-sm text-slate-200 transition hover:border-cyan-300/40 hover:text-white"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
