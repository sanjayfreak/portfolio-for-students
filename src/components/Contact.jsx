import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { IconBrandGithub, IconBrandLinkedin, IconMail } from '@tabler/icons-react'

export default function Contact() {
  const ref = useRef()
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true)
      setTimeout(() => setSent(false), 3000)
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <section
      id="contact"
      className="relative py-28 px-8 md:px-20 overflow-hidden"
      style={{ background: '#1A1A2E' }}
    >
      {/* Watermark */}
      <span className="absolute top-10 right-10 font-playfair font-black text-[160px] text-white opacity-[0.03] select-none leading-none">
        05
      </span>

      {/* Ambient Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>

        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p
            className="font-manrope text-xs font-semibold tracking-[0.3em] uppercase mb-4"
            style={{ color: '#F59E0B' }}
          >
            Get In Touch
          </p>
          <h2 className="font-playfair font-black text-4xl md:text-5xl text-white leading-tight">
            Let's Build Something<br />
            <span style={{
              background: 'linear-gradient(135deg, #D97706, #F59E0B)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Great Together.
            </span>
          </h2>
          <p className="font-lato text-lg mt-6" style={{ color: '#9CA3AF' }}>
            Open to internships, freelance work, and collaborations.
          </p>
        </motion.div>

        {/* Two Columns */}
        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* LEFT — Form */}
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <input
              placeholder="Your Name"
              value={form.name}
              onChange={e => setForm({ ...form, name: e.target.value })}
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white',
                fontFamily: 'Lato, sans-serif',
                fontSize: '14px',
                outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = '#F59E0B'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            />
            <input
              placeholder="Your Email"
              type="email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white',
                fontFamily: 'Lato, sans-serif',
                fontSize: '14px',
                outline: 'none',
              }}
              onFocus={e => e.target.style.borderColor = '#F59E0B'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            />
            <textarea
              placeholder="Your Message..."
              value={form.message}
              onChange={e => setForm({ ...form, message: e.target.value })}
              rows={5}
              style={{
                width: '100%',
                padding: '16px 20px',
                borderRadius: '12px',
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white',
                fontFamily: 'Lato, sans-serif',
                fontSize: '14px',
                outline: 'none',
                resize: 'none',
              }}
              onFocus={e => e.target.style.borderColor = '#F59E0B'}
              onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.15)'}
            />

            {/* Submit Button */}
            <motion.button
              onClick={handleSubmit}
              style={{
                width: '100%',
                padding: '16px',
                borderRadius: '12px',
                background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                color: 'white',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
              whileHover={{ scale: 1.02, boxShadow: '0 12px 30px rgba(245,158,11,0.4)' }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Shimmer */}
              <motion.div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
                }}
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              />
              {sent ? '✓ Message Sent!' : 'Send Message →'}
            </motion.button>
          </motion.div>

          {/* RIGHT — Contact Info */}
          <motion.div
            className="flex flex-col gap-8"
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {[
              {
                icon: IconMail,
                label: 'Email',
                value: 'sanjay@example.com',
                href: 'mailto:sanjay@example.com',
              },
              {
                icon: IconBrandLinkedin,
                label: 'LinkedIn',
                value: '/in/sanjay',
                href: 'https://linkedin.com',
              },
              {
                icon: IconBrandGithub,
                label: 'GitHub',
                value: 'github.com/sanjay',
                href: 'https://github.com',
              },
            ].map(({ icon: Icon, label, value, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-5 group"
                style={{ textDecoration: 'none' }}
                whileHover={{ x: 6 }}
              >
                <div
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    background: 'rgba(245,158,11,0.15)',
                    border: '1px solid rgba(245,158,11,0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={24} color="#F59E0B" />
                </div>
                <div>
                  <p style={{ fontFamily: 'Manrope', fontSize: '11px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    {label}
                  </p>
                  <p style={{ fontFamily: 'Manrope', fontSize: '14px', color: 'white', fontWeight: 500, marginTop: '4px' }}
                    className="group-hover:text-accent-gold transition-colors">
                    {value}
                  </p>
                </div>
              </motion.a>
            ))}

            {/* Footer */}
            <div style={{ marginTop: '32px', paddingTop: '32px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <p style={{ fontFamily: 'Lato', fontSize: '13px', color: '#6B7280', textAlign: 'center' }}>
                © 2025 Sanjay. Crafted with ❤️ and React.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}