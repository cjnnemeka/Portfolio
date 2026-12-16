'use client'

import { motion } from 'framer-motion'

const rise = {
  hidden: { opacity: 0, y: 14 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const, delay: 0.08 + i * 0.07 },
  }),
}

const PROOF = [
  { n: '67,499', l: 'lines in VisitWise, written solo' },
  { n: '161', l: 'test files in it' },
  { n: '2 mo', l: 'NoelX, blank repo to live' },
  { n: '0', l: 'engineers hired' },
]

export default function Hero() {
  return (
    <section className="responsive-padding" style={{
      padding: '88px 48px 0 48px',
      maxWidth: '1280px',
      margin: '0 auto',
    }}>
      {/* eyebrow */}
      <motion.p
        custom={0} initial="hidden" animate="visible" variants={rise}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.625rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          marginBottom: '28px',
        }}
      >
        Cj Nnemeka · Product designer and developer · Houston
      </motion.p>

      {/* headline */}
      <motion.h1
        custom={1} initial="hidden" animate="visible" variants={rise}
        style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(2.25rem, 5.4vw, 4.25rem)',
          fontWeight: 700,
          letterSpacing: '-0.042em',
          lineHeight: 1.03,
          color: 'var(--text-primary)',
          maxWidth: '15ch',
          margin: '0 0 24px',
        }}
      >
        I build complete products alone.
      </motion.h1>

      {/* lede */}
      <motion.p
        custom={2} initial="hidden" animate="visible" variants={rise}
        style={{
          fontFamily: 'var(--font-body)',
          fontSize: '1.0625rem',
          fontWeight: 300,
          lineHeight: 1.6,
          color: 'var(--text-secondary)',
          maxWidth: '54ch',
          margin: '0 0 44px',
        }}
      >
        Design, architecture and production code, end to end. No team to staff and
        no handoff, which is why it ships in weeks instead of quarters.
      </motion.p>

      {/* proof strip */}
      <motion.div
        custom={3} initial="hidden" animate="visible" variants={rise}
        className="hero-proof"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
          gap: '28px',
          paddingTop: '26px',
          borderTop: '1px solid var(--border)',
        }}
      >
        {PROOF.map((p) => (
          <div key={p.l} style={{ minWidth: 0 }}>
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.35rem, 2.3vw, 1.85rem)',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1,
              color: 'var(--text-primary)',
              margin: '0 0 7px',
            }}>
              {p.n}
            </p>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.5625rem',
              lineHeight: 1.5,
              color: 'var(--text-muted)',
              letterSpacing: '0.07em',
              textTransform: 'uppercase',
              margin: 0,
            }}>
              {p.l}
            </p>
          </div>
        ))}
      </motion.div>

      {/* availability */}
      <motion.p
        custom={4} initial="hidden" animate="visible" variants={rise}
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.625rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.08em',
          marginTop: '26px',
        }}
      >
        Booking builds for Q1 2027 ·{' '}
        <a href="mailto:cjnnemeka@gmail.com" style={{ color: 'var(--text-primary)' }}>
          cjnnemeka@gmail.com
        </a>
      </motion.p>
    </section>
  )
}
