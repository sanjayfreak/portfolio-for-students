import { motion } from 'framer-motion'
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconChevronDown,
} from '@tabler/icons-react'

import heroVideo from '../assest/grn.mp4'

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

const item = {
  hidden: {
    opacity: 0,
    y: 40,
  },

  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: 'easeOut',
    },
  },
}

export default function Hero() {
  const isMobile = window.innerWidth < 768

  return (
    <section
      id="home"
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        overflow: 'hidden',
        backgroundColor: '#111827',
        display: 'flex',
        alignItems: 'center',
        margin: 0,
        padding: 0,
      }}
    >
      {/* GLOBAL FIX */}
      <style>{`
        html,
        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
          scroll-behavior: smooth;
        }

        * {
          box-sizing: border-box;
        }

        @media (max-width: 768px) {
          .hero-buttons {
            flex-direction: column;
            width: 100%;
          }

          .hero-buttons button {
            width: 100%;
          }

          .hero-socials {
            justify-content: center;
          }
        }
      `}</style>

      {/* FULLSCREEN VIDEO */}
      <video
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: isMobile
            ? 'center center'
            : 'center center',
          zIndex: 0,
          transform: isMobile
            ? 'scale(1.1)'
            : 'scale(1.03)',
        }}
      />

      {/* OVERLAY */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: isMobile
            ? 'linear-gradient(to bottom, rgba(250,250,248,0.88) 0%, rgba(250,250,248,0.82) 35%, rgba(250,250,248,0.55) 70%, rgba(250,250,248,0.35) 100%)'
            : 'linear-gradient(to right, rgba(250,250,248,0.88) 0%, rgba(250,250,248,0.74) 35%, rgba(250,250,248,0.30) 68%, rgba(250,250,248,0.08) 100%)',
          zIndex: 1,
        }}
      />

      {/* CONTENT */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          position: 'relative',
          zIndex: 2,
          width: '100%',
          padding: isMobile
            ? '120px 24px 80px'
            : '0 80px',
        }}
      >
        <div
          style={{
            maxWidth: isMobile ? '100%' : '560px',
          }}
        >
          {/* LABEL */}
          <motion.p
            variants={item}
            style={{
              fontFamily: 'Manrope, sans-serif',
              color: '#D97706',
              letterSpacing: '0.3em',
              fontSize: isMobile ? '11px' : '12px',
              textTransform: 'uppercase',
              fontWeight: 600,
              marginBottom: '24px',
            }}
          >
            Portfolio · 2025
          </motion.p>

          {/* HEADING */}
          <motion.h1
            variants={item}
            style={{
              fontFamily:
                '"Playfair Display", serif',
              fontWeight: 900,
              color: '#1A1A2E',
              lineHeight: isMobile ? 1.05 : 1.1,
              fontSize:
                'clamp(42px, 8vw, 88px)',
              marginBottom: '24px',
            }}
          >
            Crafting Code
            <br />

            <span
              style={{
                background:
                  'linear-gradient(135deg, #D97706, #F59E0B)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor:
                  'transparent',
                backgroundClip: 'text',
              }}
            >
              That Matters.
            </span>
          </motion.h1>

          {/* SUBTEXT */}
          <motion.p
            variants={item}
            style={{
              fontFamily: 'Lato, sans-serif',
              color: '#6B7280',
              fontSize: isMobile
                ? '15px'
                : '18px',
              lineHeight: 1.7,
              marginBottom: '40px',
              maxWidth: '420px',
            }}
          >
            Hi, I'm{' '}
            <strong
              style={{
                color: '#1A1A2E',
              }}
            >
              Sanjay
            </strong>{' '}
            — a developer who builds clean,
            purposeful digital experiences that
            leave a lasting impression.
          </motion.p>

          {/* BUTTONS */}
          <motion.div
            variants={item}
            className="hero-buttons"
            style={{
              display: 'flex',
              gap: '16px',
              flexWrap: 'wrap',
              marginBottom: '40px',
            }}
          >
            <motion.button
              style={{
                padding: '14px 28px',
                background: '#F59E0B',
                color: 'white',
                fontFamily:
                  'Manrope, sans-serif',
                fontWeight: 600,
                borderRadius: '50px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '14px',
              }}
              whileHover={{
                scale: 1.05,
                boxShadow:
                  '0 10px 30px rgba(245,158,11,0.4)',
              }}
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                document
                  .getElementById('projects')
                  ?.scrollIntoView({
                    behavior: 'smooth',
                  })
              }
            >
              View Projects
            </motion.button>

            <motion.button
              style={{
                padding: '14px 28px',
                background: 'transparent',
                color: '#D97706',
                fontFamily:
                  'Manrope, sans-serif',
                fontWeight: 600,
                borderRadius: '50px',
                border:
                  '2px solid #D97706',
                cursor: 'pointer',
                fontSize: '14px',
              }}
              whileHover={{
                scale: 1.05,
                backgroundColor:
                  'rgba(217,119,6,0.08)',
              }}
              whileTap={{ scale: 0.97 }}
            >
              Download CV
            </motion.button>
          </motion.div>

          {/* SOCIALS */}
          <motion.div
            variants={item}
            className="hero-socials"
            style={{
              display: 'flex',
              gap: '16px',
            }}
          >
            {[
              {
                icon: IconBrandGithub,
                href: 'https://github.com',
              },
              {
                icon: IconBrandLinkedin,
                href: 'https://linkedin.com',
              },
              {
                icon: IconBrandTwitter,
                href: 'https://twitter.com',
              },
            ].map(({ icon: Icon, href }) => (
              <motion.a
                key={href}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  background:
                    'rgba(255,255,255,0.6)',
                  backdropFilter:
                    'blur(20px)',
                  border:
                    '1px solid rgba(255,255,255,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#6B7280',
                  textDecoration: 'none',
                }}
                whileHover={{
                  scale: 1.15,
                  boxShadow:
                    '0 0 20px rgba(245,158,11,0.3)',
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '32px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
        }}
        animate={{
          y: [0, 8, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        onClick={() =>
          document
            .getElementById('about')
            ?.scrollIntoView({
              behavior: 'smooth',
            })
        }
      >
        <span
          style={{
            fontFamily: 'Manrope',
            fontSize: '11px',
            color: '#6B7280',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          Scroll
        </span>

        <IconChevronDown
          size={20}
          color="#F59E0B"
        />
      </motion.div>
    </section>
  )
}