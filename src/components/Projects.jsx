import { motion, useInView, useMotionValue, useTransform } from 'framer-motion'
import { useRef } from 'react'

const projects = [
  {
    num: '01',
    title: 'AnalyticsIQ Dashboard',
    description: 'A real-time analytics platform with interactive charts and user insights.',
    tags: ['React', 'Node.js', 'MongoDB', 'Recharts'],
    bgColor: 'linear-gradient(135deg, #FEF3C7, #FDE68A)',
    align: 'left',
  },
  {
    num: '02',
    title: 'DevConnect Platform',
    description: 'A developer community app with project collaboration and live chat features.',
    tags: ['Next.js', 'Socket.io', 'PostgreSQL', 'Tailwind'],
    bgColor: 'linear-gradient(135deg, #DCFCE7, #BBF7D0)',
    align: 'right',
  },
  {
    num: '03',
    title: 'ShopSmart E-Commerce',
    description: 'A full-stack shopping experience with payment integration and admin dashboard.',
    tags: ['React', 'Express', 'Stripe', 'Redux'],
    bgColor: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)',
    align: 'left',
  },
]

function ProjectCard({ project }) {
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useTransform(y, [-50, 50], [3, -3])
  const rotateY = useTransform(x, [-50, 50], [-3, 3])

  return (
    <motion.div
      ref={ref}
      style={{
        display: 'flex',
        flexDirection: project.align === 'right' ? 'row-reverse' : 'row',
        gap: '60px',
        alignItems: 'center',
      }}
      initial={{ opacity: 0, x: project.align === 'left' ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: project.align === 'left' ? -60 : 60 }}
      transition={{ duration: 0.9, ease: 'easeOut' }}
    >
      {/* Image */}
      <motion.div
        style={{ width: '58%', perspective: '1000px' }}
        onMouseMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          x.set(e.clientX - rect.left - rect.width / 2)
          y.set(e.clientY - rect.top - rect.height / 2)
        }}
        onMouseLeave={() => { x.set(0); y.set(0) }}
      >
        <motion.div
          style={{
            borderRadius: '20px',
            overflow: 'hidden',
            background: project.bgColor,
            aspectRatio: '16/9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            rotateX, rotateY,
            transformStyle: 'preserve-3d',
          }}
          whileHover={{ scale: 1.02, boxShadow: '0 20px 60px rgba(245,158,11,0.2)' }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <span style={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 900, fontSize: '120px',
            color: '#1A1A2E', opacity: 0.08,
            userSelect: 'none',
          }}>{project.num}</span>
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.6)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.4)',
              borderRadius: '12px',
              padding: '12px 24px',
            }}>
              <span style={{
                fontFamily: 'Manrope, sans-serif',
                fontSize: '13px', color: '#6B7280',
              }}>Project Preview</span>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Info */}
      <div style={{ width: '42%' }}>
        <span style={{
          fontFamily: '"Playfair Display", serif',
          fontWeight: 900, fontSize: '80px',
          color: '#1A1A2E', opacity: 0.06,
          display: 'block', lineHeight: 1,
        }}>{project.num}</span>
        <h3 style={{
          fontFamily: '"Playfair Display", serif',
          fontWeight: 700, fontSize: '28px',
          color: '#1A1A2E', marginBottom: '16px',
        }}>{project.title}</h3>
        <p style={{
          fontFamily: 'Lato, sans-serif',
          color: '#6B7280', lineHeight: 1.7,
          marginBottom: '24px', fontSize: '15px',
        }}>{project.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '32px' }}>
          {project.tags.map(tag => (
            <span key={tag} style={{
              padding: '6px 14px',
              background: 'rgba(255,255,255,0.7)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(245,158,11,0.2)',
              borderRadius: '50px',
              fontFamily: 'Manrope, sans-serif',
              fontSize: '12px', fontWeight: 500,
              color: '#1A1A2E',
            }}>{tag}</span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <motion.button
            style={{
              padding: '10px 20px',
              backgroundColor: '#F59E0B', color: 'white',
              fontFamily: 'Manrope, sans-serif', fontSize: '13px',
              fontWeight: 600, borderRadius: '50px', border: 'none', cursor: 'pointer',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 8px 25px rgba(245,158,11,0.35)' }}
            whileTap={{ scale: 0.97 }}
          >Case Study →</motion.button>
          <motion.button
            style={{
              padding: '10px 20px',
              backgroundColor: 'transparent',
              color: '#D97706', fontFamily: 'Manrope, sans-serif',
              fontSize: '13px', fontWeight: 600,
              borderRadius: '50px', border: '2px solid #D97706', cursor: 'pointer',
            }}
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(217,119,6,0.06)' }}
            whileTap={{ scale: 0.97 }}
          >Live Demo →</motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section
      id="projects"
      style={{
        position: 'relative',
        padding: '112px 80px',
        backgroundColor: '#FAFAF8',
        overflow: 'hidden',
      }}
    >
      <span style={{
        position: 'absolute', top: '40px', right: '40px',
        fontFamily: '"Playfair Display", serif', fontWeight: 900,
        fontSize: '160px', color: '#1A1A2E', opacity: 0.03,
        userSelect: 'none', lineHeight: 1, pointerEvents: 'none',
      }}>03</span>

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <motion.div
          ref={ref}
          style={{ textAlign: 'center', marginBottom: '80px' }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p style={{
            fontFamily: 'Manrope, sans-serif', color: '#D97706',
            fontSize: '11px', fontWeight: 600, letterSpacing: '0.3em',
            textTransform: 'uppercase', marginBottom: '16px',
          }}>My Work</p>
          <h2 style={{
            fontFamily: '"Playfair Display", serif',
            fontWeight: 900, fontSize: 'clamp(32px, 4vw, 48px)', color: '#1A1A2E',
          }}>Featured Work</h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '100px' }}>
          {projects.map((project, i) => (
            <ProjectCard key={project.num} project={project} i={i} />
          ))}
        </div>
      </div>
    </section>
  )
}