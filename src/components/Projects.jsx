import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const projects = [
  {
    num: '01',
    title: 'AnalyticsIQ Dashboard',
    description: 'A real-time analytics platform with interactive charts and user insights.',
    tags: ['React', 'Node.js', 'MongoDB', 'Recharts'],
    bgColor: 'linear-gradient(135deg, #FEF3C7, #FDE68A)',
  },
  {
    num: '02',
    title: 'DevConnect Platform',
    description: 'A developer community app with project collaboration and live chat features.',
    tags: ['Next.js', 'Socket.io', 'PostgreSQL', 'Tailwind'],
    bgColor: 'linear-gradient(135deg, #DCFCE7, #BBF7D0)',
  },
  {
    num: '03',
    title: 'ShopSmart E-Commerce',
    description: 'A full-stack shopping experience with payment integration and admin dashboard.',
    tags: ['React', 'Express', 'Stripe', 'Redux'],
    bgColor: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
  },
]

function ProjectCard({ project, i }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.15 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: 'easeOut', delay: i * 0.1 }}
    >
      <style>{`
        .project-card-inner {
          display: flex;
          flex-direction: row;
          gap: 48px;
          align-items: center;
        }
        .project-card-inner.reverse { flex-direction: row-reverse; }
        .project-img { width: 58%; }
        .project-info { width: 42%; }
        @media (max-width: 768px) {
          .project-card-inner,
          .project-card-inner.reverse {
            flex-direction: column;
            gap: 24px;
          }
          .project-img { width: 100%; }
          .project-info { width: 100%; }
        }
      `}</style>

      <div className={`project-card-inner${i % 2 !== 0 ? ' reverse' : ''}`}>
        {/* Image */}
        <div className="project-img">
          <motion.div
            style={{
              borderRadius: 20, overflow: 'hidden',
              background: project.bgColor, aspectRatio: '16/9',
              display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
            }}
            whileHover={{ scale: 1.02, boxShadow: '0 20px 60px rgba(245,158,11,0.2)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <span style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 100, color: '#1A1A2E', opacity: 0.08, userSelect: 'none' }}>
              {project.num}
            </span>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ background: 'rgba(255,255,255,0.6)', backdropFilter: 'blur(20px)', border: '1px solid rgba(255,255,255,0.4)', borderRadius: 12, padding: '10px 20px' }}>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: 13, color: '#6B7280' }}>Project Preview</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Info */}
        <div className="project-info">
          <span style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 64, color: '#1A1A2E', opacity: 0.06, display: 'block', lineHeight: 1 }}>
            {project.num}
          </span>
          <h3 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 700, fontSize: 'clamp(20px, 4vw, 28px)', color: '#1A1A2E', marginBottom: 14 }}>
            {project.title}
          </h3>
          <p style={{ fontFamily: 'Lato, sans-serif', color: '#6B7280', lineHeight: 1.7, marginBottom: 20, fontSize: 15 }}>
            {project.description}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 28 }}>
            {project.tags.map(tag => (
              <span key={tag} style={{
                padding: '6px 14px',
                background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(10px)',
                border: '1px solid rgba(245,158,11,0.2)', borderRadius: 50,
                fontFamily: 'Manrope, sans-serif', fontSize: 12, fontWeight: 500, color: '#1A1A2E',
              }}>{tag}</span>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <motion.button
              style={{ padding: '10px 20px', backgroundColor: '#F59E0B', color: 'white', fontFamily: 'Manrope, sans-serif', fontSize: 13, fontWeight: 600, borderRadius: 50, border: 'none', cursor: 'pointer' }}
              whileHover={{ scale: 1.05, boxShadow: '0 8px 25px rgba(245,158,11,0.35)' }}
              whileTap={{ scale: 0.97 }}
            >Case Study →</motion.button>
            <motion.button
              style={{ padding: '10px 20px', backgroundColor: 'transparent', color: '#D97706', fontFamily: 'Manrope, sans-serif', fontSize: 13, fontWeight: 600, borderRadius: 50, border: '2px solid #D97706', cursor: 'pointer' }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(217,119,6,0.06)' }}
              whileTap={{ scale: 0.97 }}
            >Live Demo →</motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="projects" style={{ position: 'relative', padding: '80px 7%', backgroundColor: '#FAFAF8', overflow: 'hidden' }}>
      <span style={{ position: 'absolute', top: 40, right: 40, fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 160, color: '#1A1A2E', opacity: 0.03, userSelect: 'none', lineHeight: 1, pointerEvents: 'none' }}>03</span>

      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <motion.div
          ref={ref}
          style={{ textAlign: 'center', marginBottom: 72 }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p style={{ fontFamily: 'Manrope, sans-serif', color: '#D97706', fontSize: 11, fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 16 }}>My Work</p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 'clamp(28px, 5vw, 48px)', color: '#1A1A2E' }}>Featured Work</h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.num} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}