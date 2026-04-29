import { motion } from 'framer-motion'

const contactItems = [
  {
    label: 'Email',
    value: 'rajeswari8400@gmail.com',
    href: 'https://mail.google.com/mail/?view=cm&to=rajeswari8400@gmail.com',
    gradient: 'from-cyan-400 to-blue-500',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
        d="M4 7.5 10.2 12a3 3 0 0 0 3.6 0L20 7.5M5.5 19h13A2.5 2.5 0 0 0 21 16.5v-9A2.5 2.5 0 0 0 18.5 5h-13A2.5 2.5 0 0 0 3 7.5v9A2.5 2.5 0 0 0 5.5 19Z"
      />
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/Raji1818',
    href: 'https://github.com/Raji1818',
    gradient: 'from-violet-400 to-fuchsia-500',
    icon: (
      <path
        fill="currentColor"
        d="M12 .7a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.1c-3.4.7-4.1-1.4-4.1-1.4-.6-1.4-1.3-1.7-1.3-1.7-1.1-.8.1-.8.1-.8 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 6 0C17.1 5.5 18 5.8 18 5.8c.7 1.7.3 2.9.2 3.2.8.8 1.2 1.9 1.2 3.2 0 4.7-2.9 5.7-5.6 6 .4.4.8 1.1.8 2.2v3.1c0 .3.2.7.8.6A12 12 0 0 0 12 .7Z"
      />
    ),
  },
  {
    label: 'LinkedIn',
    value: 'https://www.linkedin.com/in/rajeswari-g-541bbb321/',
    href: 'https://www.linkedin.com/in/rajeswari-g-541bbb321/',
    gradient: 'from-blue-500 to-cyan-400',
    icon: (
      <path
        fill="currentColor"
        d="M4.98 3.5a1.74 1.74 0 1 1 0 3.48 1.74 1.74 0 0 1 0-3.48ZM3.5 8h3v12h-3V8Zm5 0h2.9v1.64h.04c.4-.76 1.4-1.96 3.86-1.96 4.12 0 4.88 2.7 4.88 6.22V20h-3v-5.38c0-1.28-.02-2.94-1.8-2.94-1.8 0-2.08 1.4-2.08 2.84V20h-3V8Z"
      />
    ),
  },
]

export default function Contact() {

  return (
    <section id="contact" className="relative flex min-h-screen flex-col justify-center px-4 pb-0 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Contact</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Get In Touch</h2>
        </motion.div>

        <div className="flex justify-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true, amount: 0.2 }}
            className="w-full rounded-[2rem] border border-white/10 bg-white/[0.05] p-6 shadow-card backdrop-blur-xl sm:p-8"
          >
            <h3 className="text-2xl font-semibold text-white sm:text-3xl">Let&apos;s Connect</h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              I&apos;m open to projects, collaborations, and new ideas around digital products, healthcare
              innovation, and impactful engineering work.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-4">
              {contactItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={item.label === 'Email' ? (e) => { e.preventDefault(); window.open(item.href, 'mailPopup', 'width=600,height=400,left=100,top=600') } : undefined}
                  target={item.label === 'Email' ? undefined : '_self'}
                  rel="noreferrer noopener"
                  className="flex flex-col items-center gap-3 rounded-3xl border border-white/5 bg-slate-950/40 p-4 transition hover:border-cyan-300/30"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-r ${item.gradient} text-white shadow-glow`}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6"
                      fill="none"
                      stroke="currentColor"
                    >
                      {item.icon}
                    </svg>
                  </div>
                  <p className="text-sm uppercase tracking-[0.26em] text-slate-500">{item.label}</p>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
        <footer className="mt-6 border-t border-white/10 py-3 text-center text-xs text-slate-500">
          © 2024 Rajeswari. All rights reserved.
        </footer>
      </div>
    </section>
  )
}
