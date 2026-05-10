import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

const experiences = [
  {
    date: 'Jun 2024 – Aug 2024',
    role: 'Frontend Developer Intern',
    company: 'TechCorp Solutions',
    desc: 'Built responsive React dashboards and improved performance by 40% through code optimization.',
    side: 'left',
  },
  {
    date: 'Jan 2024 – Apr 2024',
    role: 'Web Development Intern',
    company: 'StartupXYZ',
    desc: 'Developed RESTful APIs using Node.js and Express, integrated with MongoDB database.',
    side: 'right',
  },
  {
    date: 'Aug 2022 – Present',
    role: 'B.Tech Computer Science',
    company: 'XYZ Engineering College',
    desc: 'Pursuing a degree in Computer Science with a focus on software engineering and web technologies.',
    side: 'left',
  },
]

export default function Experience() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.1 })

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <section
      id="experience"
      style={{
        position: 'relative',
        padding: isMobile ? '90px 20px' : '112px 80px',
        backgroundColor: '#F0EDE8',
        overflow: 'hidden',
      }}
    >
      {/* Watermark */}
      <span
        style={{
          position: 'absolute',
          top: '40px',
          right: isMobile ? '20px' : '40px',
          fontFamily: '"Playfair Display", serif',
          fontWeight: 900,
          fontSize: 'clamp(70px, 20vw, 160px)',
          color: '#1A1A2E',
          opacity: 0.03,
          userSelect: 'none',
          lineHeight: 1,
          pointerEvents: 'none',
        }}
      >
        04
      </span>

      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* Heading */}
        <motion.div
          ref={ref}
          style={{
            textAlign: 'center',
            marginBottom: isMobile ? '50px' : '64px',
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p
            style={{
              fontFamily: 'Manrope, sans-serif',
              color: '#D97706',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            Journey
          </p>

          <h2
            style={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 900,
              fontSize: 'clamp(32px, 4vw, 48px)',
              color: '#1A1A2E',
              lineHeight: 1.2,
            }}
          >
            Experience & Education
          </h2>
        </motion.div>

        <div style={{ position: 'relative' }}>
          {/* Timeline Line */}
          <div
            style={{
              position: 'absolute',
              left: isMobile ? '10px' : '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background:
                'linear-gradient(to bottom, #F59E0B, #D97706, transparent)',
              transform: isMobile ? 'none' : 'translateX(-50%)',
            }}
          />

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: isMobile ? '40px' : '64px',
            }}
          >
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                style={{
                  display: 'flex',
                  flexDirection: isMobile
                    ? 'row'
                    : exp.side === 'right'
                    ? 'row-reverse'
                    : 'row',
                  alignItems: isMobile ? 'flex-start' : 'center',
                  gap: isMobile ? '18px' : '32px',
                }}
                initial={{
                  opacity: 0,
                  x: exp.side === 'left' ? -60 : 60,
                }}
                animate={
                  inView
                    ? { opacity: 1, x: 0 }
                    : {
                        opacity: 0,
                        x: exp.side === 'left' ? -60 : 60,
                      }
                }
                transition={{
                  duration: 0.7,
                  delay: i * 0.15,
                }}
              >
                {/* Card */}
                <div style={{ width: isMobile ? '100%' : '45%' }}>
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.7)',
                      backdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255,255,255,0.5)',
                      borderRadius: '20px',
                      padding: isMobile ? '20px' : '28px',
                      boxShadow: '0 8px 32px rgba(245,158,11,0.1)',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '11px',
                        color: '#D97706',
                        fontWeight: 600,
                        letterSpacing: '0.15em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {exp.date}
                    </span>

                    <h3
                      style={{
                        fontFamily: '"Playfair Display", serif',
                        fontWeight: 700,
                        fontSize: isMobile ? '18px' : '20px',
                        color: '#1A1A2E',
                        marginTop: '8px',
                        marginBottom: '4px',
                      }}
                    >
                      {exp.role}
                    </h3>

                    <p
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '13px',
                        color: '#F59E0B',
                        fontWeight: 500,
                        marginBottom: '12px',
                      }}
                    >
                      {exp.company}
                    </p>

                    <p
                      style={{
                        fontFamily: 'Lato, sans-serif',
                        fontSize: isMobile ? '13px' : '14px',
                        color: '#6B7280',
                        lineHeight: 1.7,
                      }}
                    >
                      {exp.desc}
                    </p>
                  </div>
                </div>

                {/* Node */}
                {!isMobile && (
                  <div
                    style={{
                      width: '10%',
                      display: 'flex',
                      justifyContent: 'center',
                    }}
                  >
                    <motion.div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: '#F59E0B',
                        border: '4px solid #F0EDE8',
                        zIndex: 10,
                        boxShadow: '0 0 0 0 rgba(245,158,11,0.4)',
                      }}
                      animate={{
                        boxShadow: [
                          '0 0 0 0 rgba(245,158,11,0.4)',
                          '0 0 0 12px rgba(245,158,11,0)',
                          '0 0 0 0 rgba(245,158,11,0)',
                        ],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.4,
                      }}
                    />
                  </div>
                )}

                {!isMobile && <div style={{ width: '45%' }} />}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}