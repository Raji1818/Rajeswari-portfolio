import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Student Development App',
    description:
      'A mobile application designed to support student growth by tracking academic progress, managing tasks, and providing personalized learning resources to enhance productivity and performance.',
    tech: ['React Native', 'Node.js', 'MongoDB', 'Express'],
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'UI/UX Design for Food Delivery',
    description:
      'A user-centered UI/UX design for a food delivery platform featuring intuitive navigation, seamless ordering flow, real-time tracking, and visually appealing interfaces for an enhanced user experience.',
    tech: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    gradient: 'from-orange-500 to-red-500',
  },
  {
    title: 'Advanced Skin Analyzer & Severity Grading',
    description:
      'An AI-powered skin analysis system that detects skin conditions, evaluates severity levels, and provides grading reports to assist dermatologists and users in early diagnosis and treatment planning.',
    tech: ['Python', 'TensorFlow', 'OpenCV', 'Flask', 'Deep Learning'],
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Responsive Portfolio Website',
    description:
      'A fully responsive and interactive personal portfolio built with React and Tailwind CSS, featuring smooth animations, 3D visuals, dark theme, and sections for skills, projects, certifications, and contact.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
    gradient: 'from-cyan-500 to-fuchsia-500',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative flex min-h-screen items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Selected Work</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">My Projects</h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ y: -8 }}
              className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.05] shadow-card backdrop-blur-xl transition hover:border-cyan-300/30"
            >
              <div className={`h-2 w-full bg-gradient-to-r ${project.gradient}`} />
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2 py-1 text-xs uppercase tracking-[0.2em] text-slate-400">
                    Concept
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-slate-900/80 px-3 py-1.5 text-sm text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
