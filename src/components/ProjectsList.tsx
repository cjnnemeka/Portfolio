'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { projects } from '@/data/projects'

/**
 * Work index as a ledger rather than a card gallery.
 * Dense rows, left aligned, evidence in the row itself: scale and status
 * sit next to the name so the list argues for itself before anyone clicks.
 */
export default function ProjectsList() {
  return (
    <section id="work" className="responsive-padding" style={{
      padding: '92px 48px 80px 48px',
      maxWidth: '1280px',
      margin: '0 auto',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          paddingBottom: '14px',
          borderBottom: '1px solid var(--text-primary)',
        }}
      >
        <h2 style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.625rem',
          fontWeight: 500,
          color: 'var(--text-primary)',
          letterSpacing: '0.16em',
          textTransform: 'uppercase',
          margin: 0,
        }}>
          Work
        </h2>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.625rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.1em',
        }}>
          {String(projects.length).padStart(2, '0')} / Shipped first
        </span>
      </motion.div>

      <div>
        {projects.map((project, i) => (
          <Row key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}

function Row({ project, index }: { project: typeof projects[number]; index: number }) {
  const [hovered, setHovered] = useState(false)
  const concept = project.status === 'Concept'

  return (
    <Link href={`/work/${project.slug}`} style={{ textDecoration: 'none' }}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="work-row"
        style={{
          display: 'grid',
          gridTemplateColumns: '34px minmax(0, 1.5fr) minmax(0, 1.25fr) 68px 86px',
          gap: '20px',
          alignItems: 'baseline',
          padding: '22px 0',
          borderBottom: '1px solid var(--border)',
          cursor: 'pointer',
          backgroundColor: hovered ? 'var(--bg-card)' : 'transparent',
          boxShadow: hovered ? '0 0 0 14px var(--bg-card)' : 'none',
          transition: 'background-color .22s ease, box-shadow .22s ease',
        }}
      >
        {/* index */}
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.625rem',
          color: hovered ? project.color : 'var(--text-muted)',
          letterSpacing: '0.08em',
          transition: 'color .22s ease',
        }}>
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* name + subtitle */}
        <div style={{ minWidth: 0 }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.3125rem',
            fontWeight: 700,
            letterSpacing: '-0.028em',
            lineHeight: 1.15,
            color: hovered ? project.color : 'var(--text-primary)',
            transition: 'color .22s ease',
            margin: '0 0 5px',
          }}>
            {project.title}
          </p>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8125rem',
            fontWeight: 300,
            lineHeight: 1.45,
            color: 'var(--text-secondary)',
            margin: 0,
          }}>
            {project.subtitle}
          </p>
        </div>

        {/* scale */}
        <p className="work-scale" style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.625rem',
          lineHeight: 1.6,
          color: 'var(--text-muted)',
          letterSpacing: '0.04em',
          margin: 0,
          minWidth: 0,
        }}>
          {project.scale}
        </p>

        {/* year */}
        <span className="work-year" style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.625rem',
          color: 'var(--text-muted)',
          letterSpacing: '0.06em',
        }}>
          {project.year}
        </span>

        {/* status */}
        <span style={{
          justifySelf: 'start',
          fontFamily: 'var(--font-mono)',
          fontSize: '0.5625rem',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          padding: '4px 9px',
          borderRadius: '3px',
          whiteSpace: 'nowrap',
          color: concept ? 'var(--text-muted)' : project.color,
          border: `1px solid ${concept ? 'var(--border)' : project.color + '55'}`,
          backgroundColor: concept ? 'transparent' : project.color + '12',
        }}>
          {project.status}
        </span>
      </motion.div>
    </Link>
  )
}
