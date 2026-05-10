import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from '@tabler/icons-react'

export default function Contact() {
  const ref = useRef()

  const inView = useInView(ref, {
    once: true,
    amount: 0.2,
  })

  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  })

  const [sent, setSent] = useState(false)

  const [isMobile, setIsMobile] = useState(
    window.innerWidth < 768
  )

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768)
    }

    window.addEventListener('resize', handleResize)

    return () =>
      window.removeEventListener('resize', handleResize)
  }, [])

  const handleSubmit = () => {
    if (form.name && form.email && form.message) {
      setSent(true)

      setTimeout(() => setSent(false), 3000)

      setForm({
        name: '',
        email: '',
        message: '',
      })
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden"
      style={{
        background: '#1A1A2E',
        padding: isMobile ? '90px 20px' : '112px 80px',
      }}
    >
      {/* Watermark */}
      <span
        style={{
          position: 'absolute',
          top: '30px',
          right: isMobile ? '20px' : '40px',
          fontFamily: '"Playfair Display", serif',
          fontWeight: 900,
          fontSize: 'clamp(70px, 20vw, 160px)',
          color: 'white',
          opacity: 0.03,
          userSelect: 'none',
          lineHeight: 1,
          pointerEvents: 'none',
        }}
      >
        05
      </span>

      {/* Ambient Glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: isMobile ? '250px' : '400px',
          height: isMobile ? '250px' : '400px',
          borderRadius: '50%',
          pointerEvents: 'none',
          background:
            'radial-gradient(circle, rgba(245,158,11,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
      />

      <div
        className="max-w-6xl mx-auto relative z-10"
        ref={ref}
      >
        {/* Heading */}
        <motion.div
          style={{
            textAlign: 'center',
            marginBottom: isMobile ? '50px' : '64px',
          }}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p
            style={{
              fontFamily: 'Manrope, sans-serif',
              color: '#F59E0B',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              marginBottom: '16px',
            }}
          >
            Get In Touch
          </p>

          <h2
            style={{
              fontFamily: '"Playfair Display", serif',
              fontWeight: 900,
              fontSize: 'clamp(32px, 6vw, 56px)',
              color: 'white',
              lineHeight: 1.2,
            }}
          >
            Let's Build Something
            <br />

            <span
              style={{
                background:
                  'linear-gradient(135deg, #D97706, #F59E0B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Great Together.
            </span>
          </h2>

          <p
            style={{
              fontFamily: 'Lato, sans-serif',
              fontSize: isMobile ? '15px' : '18px',
              marginTop: '24px',
              color: '#9CA3AF',
              lineHeight: 1.7,
            }}
          >
            Open to internships, freelance work,
            and collaborations.
          </p>
        </motion.div>

        {/* Content */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile
              ? '1fr'
              : '1fr 1fr',
            gap: isMobile ? '50px' : '64px',
            alignItems: 'start',
          }}
        >
          {/* LEFT — Form */}
          <motion.div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
          >
            {[
              {
                placeholder: 'Your Name',
                value: form.name,
                type: 'text',
                onChange: e =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  }),
              },
              {
                placeholder: 'Your Email',
                value: form.email,
                type: 'email',
                onChange: e =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  }),
              },
            ].map((input, i) => (
              <input
                key={i}
                placeholder={input.placeholder}
                type={input.type}
                value={input.value}
                onChange={input.onChange}
                style={{
                  width: '100%',
                  padding: isMobile
                    ? '14px 16px'
                    : '16px 20px',
                  borderRadius: '12px',
                  background:
                    'rgba(255,255,255,0.08)',
                  border:
                    '1px solid rgba(255,255,255,0.15)',
                  color: 'white',
                  fontFamily: 'Lato, sans-serif',
                  fontSize: '14px',
                  outline: 'none',
                }}
              />
            ))}

            <textarea
              placeholder="Your Message..."
              value={form.message}
              onChange={e =>
                setForm({
                  ...form,
                  message: e.target.value,
                })
              }
              rows={5}
              style={{
                width: '100%',
                padding: isMobile
                  ? '14px 16px'
                  : '16px 20px',
                borderRadius: '12px',
                background:
                  'rgba(255,255,255,0.08)',
                border:
                  '1px solid rgba(255,255,255,0.15)',
                color: 'white',
                fontFamily: 'Lato, sans-serif',
                fontSize: '14px',
                outline: 'none',
                resize: 'none',
              }}
            />

            <motion.button
              onClick={handleSubmit}
              style={{
                width: '100%',
                padding: isMobile
                  ? '14px'
                  : '16px',
                borderRadius: '12px',
                background:
                  'linear-gradient(135deg, #F59E0B, #D97706)',
                color: 'white',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                fontSize: '14px',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden',
              }}
              whileHover={{
                scale: 1.02,
                boxShadow:
                  '0 12px 30px rgba(245,158,11,0.4)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              {sent
                ? '✓ Message Sent!'
                : 'Send Message →'}
            </motion.button>
          </motion.div>

          {/* RIGHT — Contact Info */}
          <motion.div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '28px',
            }}
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{
              duration: 0.8,
              delay: 0.3,
            }}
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
            ].map(
              ({ icon: Icon, label, value, href }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '18px',
                    textDecoration: 'none',
                  }}
                  whileHover={{ x: 6 }}
                >
                  <div
                    style={{
                      width: isMobile
                        ? '52px'
                        : '56px',
                      height: isMobile
                        ? '52px'
                        : '56px',
                      borderRadius: '16px',
                      background:
                        'rgba(245,158,11,0.15)',
                      border:
                        '1px solid rgba(245,158,11,0.3)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon
                      size={22}
                      color="#F59E0B"
                    />
                  </div>

                  <div>
                    <p
                      style={{
                        fontFamily: 'Manrope',
                        fontSize: '11px',
                        color: '#9CA3AF',
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                      }}
                    >
                      {label}
                    </p>

                    <p
                      style={{
                        fontFamily: 'Manrope',
                        fontSize: isMobile
                          ? '13px'
                          : '14px',
                        color: 'white',
                        fontWeight: 500,
                        marginTop: '4px',
                        wordBreak: 'break-word',
                      }}
                    >
                      {value}
                    </p>
                  </div>
                </motion.a>
              )
            )}

            {/* Footer */}
            <div
              style={{
                marginTop: '20px',
                paddingTop: '24px',
                borderTop:
                  '1px solid rgba(255,255,255,0.1)',
              }}
            >
              <p
                style={{
                  fontFamily: 'Lato',
                  fontSize: '13px',
                  color: '#6B7280',
                  textAlign: 'center',
                  lineHeight: 1.7,
                }}
              >
                © 2025 Sanjay. Crafted with ❤️ and
                React.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}