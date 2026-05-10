import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'
import { useTypewriter } from '../hooks/useTypewriter'

const categories = {
  Languages: [
    { name: 'JavaScript', emoji: '🟨' },
    { name: 'Python', emoji: '🐍' },
    { name: 'TypeScript', emoji: '🔷' },
    { name: 'Java', emoji: '☕' },
    { name: 'C++', emoji: '⚙️' },
    { name: 'HTML/CSS', emoji: '🎨' },
  ],
  Frameworks: [
    { name: 'React', emoji: '⚛️' },
    { name: 'Node.js', emoji: '🟢' },
    { name: 'Express', emoji: '🚂' },
    { name: 'Tailwind', emoji: '💨' },
    { name: 'Next.js', emoji: '▲' },
    { name: 'MongoDB', emoji: '🍃' },
  ],
  Tools: [
    { name: 'Git', emoji: '🔀' },
    { name: 'VS Code', emoji: '💻' },
    { name: 'Figma', emoji: '🎭' },
    { name: 'Docker', emoji: '🐳' },
    { name: 'Postman', emoji: '📮' },
    { name: 'Linux', emoji: '🐧' },
  ],
}

export default function Skills() {
  const [tab, setTab] = useState('Languages')
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const typeText = useTypewriter(
    "const developer = { passionate: true, available: true, skills: 'full-stack' };",
    55,
    inView ? 600 : 99999
  )

  return (
    <section
      id="skills"
      style={{ position: 'relative', padding: '80px 7%', backgroundColor: '#F0EDE8', overflow: 'hidden' }}
    >
      <style>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-bottom: 56px;
        }
        @media (max-width: 600px) {
          .skills-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 380px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <span style={{
        position: 'absolute', top: 40, right: 40,
        fontFamily: '"Playfair Display", serif', fontWeight: 900,
        fontSize: 160, color: '#1A1A2E', opacity: 0.03,
        userSelect: 'none', lineHeight: 1, pointerEvents: 'none',
      }}>02</span>

      <div ref={ref} style={{ maxWidth: 900, margin: '0 auto' }}>

        <motion.div
          style={{ textAlign: 'center', marginBottom: 56 }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.7 }}
        >
          <p style={{ fontFamily: 'Manrope, sans-serif', color: '#D97706', fontSize: 11, fontWeight: 600, letterSpacing: '0.3em', textTransform: 'uppercase', marginBottom: 16 }}>
            Expertise
          </p>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontWeight: 900, fontSize: 'clamp(28px, 5vw, 48px)', color: '#1A1A2E' }}>
            What I Work With
          </h2>
        </motion.div>

        {/* Tabs */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginBottom: 40, flexWrap: 'wrap' }}>
          {Object.keys(categories).map((cat) => (
            <motion.button
              key={cat}
              onClick={() => setTab(cat)}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: '10px 22px', borderRadius: 50, border: 'none', cursor: 'pointer',
                fontFamily: 'Manrope, sans-serif', fontSize: 14, fontWeight: 600,
                backgroundColor: tab === cat ? '#F59E0B' : 'transparent',
                color: tab === cat ? 'white' : '#6B7280',
                transition: 'all 0.2s ease',
                boxShadow: tab === cat ? '0 4px 15px rgba(245,158,11,0.3)' : 'none',
              }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Skills grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="skills-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {categories[tab].map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(245,158,11,0.25)' }}
                style={{
                  background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.5)', borderRadius: 16,
                  padding: '18px 16px', display: 'flex', alignItems: 'center', gap: 14,
                  cursor: 'default', boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
                }}
              >
                <span style={{ fontSize: 26 }}>{skill.emoji}</span>
                <span style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 600, color: '#1A1A2E', fontSize: 14 }}>
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Terminal */}
        <motion.div
          style={{ borderRadius: 16, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div style={{ backgroundColor: '#1F2937', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#EF4444' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#F59E0B' }} />
            <div style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#22C55E' }} />
            <span style={{ marginLeft: 16, fontFamily: 'Manrope, sans-serif', fontSize: 12, color: '#9CA3AF' }}>terminal</span>
          </div>
          <div style={{ backgroundColor: '#030712', padding: '20px', minHeight: 80, overflowX: 'auto' }}>
            <span style={{ color: '#22C55E', fontFamily: 'Manrope, sans-serif', fontSize: 13 }}>❯ </span>
            <span style={{ fontFamily: 'monospace', fontSize: 13, color: '#F59E0B' }}>{typeText}</span>
            <motion.span
              style={{ display: 'inline-block', width: 2, height: 15, backgroundColor: '#F59E0B', marginLeft: 2, verticalAlign: 'middle' }}
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 0.8, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}