import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'

const certifications = [
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    date: 'March 2024',
    category: 'Cybersecurity',
    categoryColor: 'from-cyan-400 to-blue-500',
    image: '/Introduction_to_Cybersecurity_certificate_rajeswari-bm23-bitsathy-ac-in_2ea57e5f-b759-49b7-bc5c-29586024c574 (1)_page-0001 (1).jpg',
  },
  {
    title: 'Certificate of Participation — Finance Quiz',
    issuer: 'Unstop',
    date: 'January 2024',
    category: 'Finance',
    categoryColor: 'from-amber-400 to-orange-500',
    image: '/unstop jerry.jpeg',
  },
  {
    title: 'Java Basic Certificate',
    issuer: 'HackerRank',
    date: '2024',
    category: 'Programming',
    categoryColor: 'from-green-400 to-emerald-500',
    image: '/java_basic certificate (1)_page-0001.jpg',
  },
  {
    title: 'AI Ascend 2026 — Learning Track',
    issuer: 'Rajeswari G',
    date: '2026',
    category: 'Artificial Intelligence',
    categoryColor: 'from-violet-400 to-purple-500',
    image: '/Certificate for RAJESWARI G for _AI Ascend 2026 _ Learning T..._.png',
  },
  {
    title: 'Code for Bharat',
    issuer: 'Code for Bharat Initiative',
    date: '2024',
    category: 'Hackathon',
    categoryColor: 'from-orange-400 to-red-500',
    image: '/code for bharatrh_page-0001.jpg',
  },
  {
    title: 'Hacksagon',
    issuer: 'Hacksagon',
    date: '2024',
    category: 'Hackathon',
    categoryColor: 'from-pink-400 to-fuchsia-500',
    image: '/hacksagon_page-0001.jpg',
  },
]

export default function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const openCertificate = (cert) => {
    setSelectedCertificate(cert)
    document.body.style.overflow = 'hidden'
  }

  const closeCertificate = () => {
    setSelectedCertificate(null)
    document.body.style.overflow = ''
  }

  return (
    <section id="certifications" className="relative flex min-h-screen items-center px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.2 }}
          className="mb-14 text-center"
        >
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-300">Achievements</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">My Certifications</h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certificate, index) => (
            <motion.button
              key={certificate.title}
              type="button"
              initial={{ opacity: 0, y: 34 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
              viewport={{ once: true, amount: 0.25 }}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => openCertificate(certificate)}
              className="overflow-hidden rounded-[1.75rem] border border-cyan-300/20 bg-white/[0.07] text-left shadow-lg backdrop-blur-xl transition hover:border-cyan-300/50 hover:bg-white/[0.12]"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={certificate.image}
                  alt={certificate.title}
                  className="h-full w-full object-cover transition duration-500 hover:scale-[1.05]"
                />
              </div>
              <div className="flex items-start justify-between border-t border-white/10 bg-white/[0.04] px-6 py-4">
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-white">{certificate.title}</h3>
                  <p className="text-xs text-slate-400">{certificate.issuer}</p>
                </div>
                <div className="ml-4 flex shrink-0 flex-col items-end gap-2">
                  <span className={`rounded-full bg-gradient-to-r ${certificate.categoryColor} px-3 py-1 text-xs font-medium text-white`}>{certificate.category}</span>
                  <span className="rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">View</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedCertificate ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-6 backdrop-blur-md"
            onClick={closeCertificate}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 40 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <p className="text-sm font-medium text-slate-200">{selectedCertificate.title}</p>
                <button
                  type="button"
                  onClick={closeCertificate}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
              {/* Certificate Image */}
              <div className="flex items-center justify-center bg-slate-950 p-4">
                <img
                  src={selectedCertificate.image}
                  alt={selectedCertificate.title}
                  className="max-h-[55vh] w-auto rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
