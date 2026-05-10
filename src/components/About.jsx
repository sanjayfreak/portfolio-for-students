import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

function Counter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0)
  const ref = useRef()
  const inView = useInView(ref, { once: true })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(target / 40)
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 40)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function About() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.2, margin: '0px 0px -100px 0px' })

  return (
    <section id="about" style={{ position: 'relative', padding: '80px 7%', backgroundColor: 'var(--bg-primary, #FAFAF8)', overflow: 'hidden' }}>
      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          align-items: center;
          max-width: 1152px;
          margin: 0 auto;
        }
        .about-photo-wrap { display: flex; justify-content: center; }
        .about-photo-circle {
          width: 288px; height: 288px;
          border-radius: 50%; overflow: hidden;
          box-shadow: 0 0 0 6px #F59E0B, 0 0 40px rgba(245,158,11,0.4);
        }
        @media (max-width: 768px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .about-photo-circle {
            width: 220px; height: 220px;
          }
        }
      `}</style>

      <span style={{
        position: 'absolute', top: 40, right: 40,
        fontFamily: '"Playfair Display", serif', fontWeight: 900,
        fontSize: 160, color: 'currentColor', opacity: 0.03,
        userSelect: 'none', lineHeight: 1, pointerEvents: 'none',
      }}>01</span>

      <div ref={ref} className="about-grid">

        {/* Photo */}
        <motion.div
          className="about-photo-wrap"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div style={{ position: 'relative' }}>
            <div className="about-photo-circle">
              <div style={{
                width: '100%', height: '100%',
                background: 'linear-gradient(135deg, #FEF3C7, #FDE68A)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontFamily: '"Playfair Display", serif', fontSize: 80, fontWeight: 900, color: '#F59E0B', opacity: 0.3 }}>S</span>
              </div>
            </div>

            <motion.div
              style={{
                position: 'absolute', bottom: -16, right: -16,
                background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255,255,255,0.5)',
                padding: '10px 16px', borderRadius: 50,
                display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              }}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#22C55E', display: 'inline-block' }} />
              <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: 12, fontWeight: 600, color: '#1A1A2E', whiteSpace: 'nowrap' }}>
                Available for Internship
              </span>
            </motion.div>

            <motion.div
              style={{ position: 'absolute', top: -24, left: -24, width: 60, height: 60, borderRadius: 16, backgroundColor: '#F59E0B', opacity: 0.2 }}
              animate={{ rotate: [0, 15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              style={{ position: 'absolute', bottom: -32, left: 40, width: 36, height: 36, borderRadius: '50%', backgroundColor: '#22C55E', opacity: 0.2 }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            />
          </div>
        </motion.div>

        {/* Content — fade+y only, no x-slide on mobile */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
        >
          <p style={{ fontFamily: 'Manrope, sans-serif', color: '#F59E0B', fontSize: 11, fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 16 }}>
            About Me
          </p>

          <h2 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 'clamp(28px, 5vw, 48px)', color: '#1A1A2E', lineHeight: 1.2, marginBottom: 24 }}>
            Developer by day,<br />designer by instinct.
          </h2>

          <p style={{ fontFamily: 'Lato, sans-serif', color: '#6B7280', fontSize: 'clamp(14px, 2.5vw, 17px)', lineHeight: 1.8, marginBottom: 32 }}>
            I'm a B.Tech CSE student passionate about building digital products
            that are both beautiful and functional. I love the intersection of
            design and engineering — where clean code meets thoughtful user
            experience. When I'm not coding, I'm exploring new frameworks,
            contributing to open source, or sketching UI ideas.
          </p>

          <div style={{ display: 'flex', gap: 32, marginBottom: 36, flexWrap: 'wrap' }}>
            {[
              { value: 5, suffix: '+', label: 'Projects' },
              { value: 2, suffix: '', label: 'Internships' },
              { value: 26, suffix: "'", label: "B.Tech CSE" },
            ].map((stat, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontFamily: '"Playfair Display", serif', fontSize: 28, fontWeight: 900, color: '#F59E0B' }}>
                  <Counter target={stat.value} suffix={stat.suffix} />
                </span>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: 12, color: '#6B7280', marginTop: 4 }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          <motion.button
            style={{ fontFamily: 'Manrope, sans-serif', color: '#1A1A2E', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8, background: 'none', border: 'none', cursor: 'pointer', fontSize: 15, padding: 0 }}
            whileHover={{ x: 5 }}
            transition={{ type: 'spring', stiffness: 400 }}
          >
            <span>My Story</span>
            <span style={{ color: '#F59E0B', transition: 'transform 0.2s' }}>→</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}