'use client'

import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import VisitWiseArchitecture from '@/components/VisitWiseArchitecture'

const ACCENT = '#0E7C66'

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
}

function StaggerContainer({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
    >
      {children}
    </motion.div>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const width = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  return (
    <motion.div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        height: '2px',
        width,
        backgroundColor: ACCENT,
        zIndex: 100,
        transformOrigin: 'left',
      }}
    />
  )
}

function SectionLabel({ text }: { text: string }) {
  return (
    <p style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.625rem',
      fontWeight: 500,
      color: ACCENT,
      textTransform: 'uppercase',
      letterSpacing: '0.14em',
      marginBottom: '16px',
    }}>
      {text}
    </p>
  )
}

function SectionTitle({ text }: { text: string }) {
  return (
    <h2 style={{
      fontFamily: 'var(--font-display)',
      fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)',
      fontWeight: 700,
      letterSpacing: '-0.03em',
      lineHeight: 1.12,
      color: 'var(--text-primary)',
      marginBottom: '28px',
      maxWidth: '22ch',
    }}>
      {text}
    </h2>
  )
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: 'var(--font-body)',
      fontSize: '1.0625rem',
      fontWeight: 300,
      lineHeight: 1.75,
      color: 'var(--text-secondary)',
      maxWidth: '68ch',
    }}>
      {children}
    </p>
  )
}

function Divider() {
  return <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '96px 0' }} />
}

function AnimatedMetric({ value }: { value: string }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [display, setDisplay] = useState(value)

  useEffect(() => {
    if (!isInView) return
    const numericPart = value.replace(/[^0-9.]/g, '')
    const prefix = value.match(/^[^0-9]*/)?.[0] || ''
    const suffixPart = value.match(/[^0-9.]*$/)?.[0] || ''
    const target = parseFloat(numericPart)
    if (isNaN(target)) { setDisplay(value); return }

    const duration = 1500
    const startTime = Date.now()
    const animate = () => {
      const elapsed = Date.now() - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(eased * target)
      setDisplay(`${prefix}${current.toLocaleString()}${suffixPart}`)
      if (progress < 1) requestAnimationFrame(animate)
      else setDisplay(value)
    }
    requestAnimationFrame(animate)
  }, [isInView, value])

  return <span ref={ref}>{display}</span>
}

function DecisionCard({ number, title, challenge, decision, result }: {
  number: string; title: string; challenge: string; decision: string; result: string
}) {
  return (
    <motion.div variants={fadeUp} style={{
      padding: 'clamp(28px, 4vw, 44px)',
      backgroundColor: 'var(--bg-card)',
      borderRadius: '14px',
      border: '1px solid var(--border)',
      marginBottom: '20px',
    }}>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'baseline', marginBottom: '20px' }}>
        <span style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.75rem',
          color: ACCENT,
          flexShrink: 0,
        }}>{number}</span>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontSize: '1.25rem',
          fontWeight: 700,
          letterSpacing: '-0.015em',
          color: 'var(--text-primary)',
          lineHeight: 1.3,
        }}>{title}</h3>
      </div>
      {[
        { k: 'Challenge', v: challenge },
        { k: 'Decision', v: decision },
        { k: 'Result', v: result },
      ].map((row) => (
        <div key={row.k} style={{ marginBottom: '18px' }}>
          <p style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.5625rem',
            fontWeight: 500,
            color: 'var(--text-muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            marginBottom: '8px',
          }}>{row.k}</p>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.9375rem',
            fontWeight: 300,
            lineHeight: 1.7,
            color: 'var(--text-secondary)',
          }}>{row.v}</p>
        </div>
      ))}
    </motion.div>
  )
}

export default function VisitWise() {
  return (
    <>
      <ScrollProgress />
      <Header />
      <main style={{ paddingTop: '120px' }}>

        {/* HERO */}
        <section className="responsive-padding" style={{ padding: '0 48px 72px 48px' }}>
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.625rem',
              color: ACCENT,
              textTransform: 'uppercase',
              letterSpacing: '0.14em',
              marginBottom: '20px',
            }}>
              VisitWise
            </p>
            <h1 style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6.5vw, 5rem)',
              fontWeight: 700,
              letterSpacing: '-0.04em',
              lineHeight: 1.05,
              color: 'var(--text-primary)',
              maxWidth: '18ch',
              marginBottom: '28px',
            }}>
              Prior authorization for independent clinics.
            </h1>
            <BodyText>
              A production SaaS that tracks every insurance authorization a small clinic holds, warns staff before one expires or runs out of visits, fills payer forms from chart data, and keeps an audit trail of everything that leaves the building. Designed, architected and written end to end by one person.
            </BodyText>
          </motion.div>

          {/* META ROW */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="responsive-grid-4"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '28px',
              marginTop: '56px',
              paddingTop: '32px',
              borderTop: '1px solid var(--border)',
            }}
          >
            {[
              { label: 'Role', value: 'Design, architecture, full stack' },
              { label: 'Built with', value: 'A revenue cycle specialist' },
              { label: 'Type', value: 'Healthcare SaaS, HIPAA' },
              { label: 'Status', value: 'In build, launching 2027' },
            ].map((item) => (
              <div key={item.label}>
                <p style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.5625rem',
                  fontWeight: 500,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: '8px',
                }}>{item.label}</p>
                <p style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '0.875rem',
                  color: 'var(--text-primary)',
                  lineHeight: 1.45,
                }}>{item.value}</p>
              </div>
            ))}
          </motion.div>
        </section>

        <Divider />

        {/* 01 PROBLEM */}
        <section className="responsive-padding" style={{ padding: '0 48px' }}>
          <StaggerContainer>
            <motion.div variants={fadeUp}><SectionLabel text="01 / The Problem" /></motion.div>
            <motion.div variants={fadeUp}><SectionTitle text="Care stalls and nobody owns it" /></motion.div>
            <motion.div variants={fadeUp} style={{ marginBottom: '24px' }}>
              <BodyText>
                A prior authorization is permission from an insurer to deliver care. A chiropractic or physical therapy clinic may hold dozens at once, each with its own visit count, start date and expiry. The work of tracking them is almost always done on paper, in a spreadsheet, or in the head of one person at the front desk.
              </BodyText>
            </motion.div>
            <motion.div variants={fadeUp} style={{ marginBottom: '24px' }}>
              <BodyText>
                Three failures follow from that, and they are the three the product is built around. Forms differ by payer and by plan, so there is no single process to learn. Re-authorizations carry no reminder, so the first signal is usually a denied claim. And when an authorization lapses, the patient stops being scheduled, which nobody notices until the revenue is already gone.
              </BodyText>
            </motion.div>
            <motion.div variants={fadeUp}>
              <BodyText>
                Tools that solve this properly exist. They are built for hospital systems and priced for them. A four-provider clinic running on Jane App has no option at all.
              </BodyText>
            </motion.div>
          </StaggerContainer>
        </section>

        <Divider />

        {/* 02 DECISIONS */}
        <section className="responsive-padding" style={{ padding: '0 48px' }}>
          <StaggerContainer>
            <motion.div variants={fadeUp}><SectionLabel text="02 / Key Decisions" /></motion.div>
            <motion.div variants={fadeUp}><SectionTitle text="Four decisions that shaped the build" /></motion.div>

            <DecisionCard
              number="01"
              title="Build around the three failures, not around a dashboard"
              challenge="The obvious shape for this product is a table of authorizations with filters. Every competitor in the adjacent space is that, and it is the shape a designer reaches for first."
              decision="Structure the product around expiry, re-auth timing and stalled care instead. The home screen answers what needs attention today, not what exists in the database."
              result="A clinic opening the app sees the three authorizations about to lapse, not four hundred rows to sort. The table still exists, one level down, for the times someone genuinely needs to search."
            />
            <DecisionCard
              number="02"
              title="The assistant prepares, a person approves"
              challenge="Drafting medical necessity narratives is the slowest part of a submission and the most obvious thing to automate. It is also the part where an AI mistake reaches a payer with a clinic's name on it."
              decision="Tally, the in-app assistant, prepares and never sends. Every narrative, form and follow-up is drafted into a review state. Nothing leaves the clinic without a person reading it first. The assistant is presented as AI throughout: no avatar, no human persona, no implication of a person."
              result="Staff get the time back without the clinic carrying the risk. The approval step is also where the audit trail starts, so the compliance requirement and the safety requirement turned out to be the same requirement."
            />
            <DecisionCard
              number="03"
              title="Deterministic where it matters, AI only in narrow steps"
              challenge="It would be simpler to route everything through a model. Field extraction, form mapping, eligibility rules, all of it."
              decision="Use code for anything with a right answer. Payer rules, visit arithmetic, date logic and form field mapping are all deterministic. The model handles language: drafting narratives, summarising a letter, answering a question about the clinic's own data."
              result="The parts that must be correct are testable, and they are tested. 161 test files cover them. The model is confined to the places where being 90 percent right is genuinely useful and being wrong is visible to a human before it matters."
            />
            <DecisionCard
              number="04"
              title="Compliance designed before the first screen"
              challenge="Most products bolt HIPAA on near launch. For a product whose entire job is handling patient data for insurers, that order produces a rebuild."
              decision="Design the access model, the encryption scheme and the audit trail first, then build features inside them. Every database query goes through a data layer that scopes to a single clinic and cannot be bypassed from outside that layer."
              result="A HIPAA gap review in October found the technical safeguards strong for the stage, with a specific list of items to close before real patient data. An independent code review and a penetration test are scheduled before launch. The review is honest about what is not ready, which is the only kind worth having."
            />
          </StaggerContainer>
        </section>

        <Divider />

        {/* 03 WHAT IS BUILT */}
        <section className="responsive-padding" style={{ padding: '0 48px' }}>
          <StaggerContainer>
            <motion.div variants={fadeUp}><SectionLabel text="03 / What Is Built" /></motion.div>
            <motion.div variants={fadeUp}><SectionTitle text="The system as it stands" /></motion.div>

            <motion.div variants={fadeUp} className="responsive-grid-4" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '20px',
              margin: '8px 0 40px',
            }}>
              {[
                { metric: '67,499', label: 'Lines of source' },
                { metric: '161', label: 'Test files' },
                { metric: '57', label: 'Database migrations' },
                { metric: '59', label: 'Screens' },
              ].map((item) => (
                <div key={item.label} style={{
                  padding: '32px 24px',
                  backgroundColor: 'var(--bg-card)',
                  borderRadius: '12px',
                  border: '1px solid var(--border)',
                  textAlign: 'center',
                }}>
                  <p style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.25rem',
                    fontWeight: 700,
                    letterSpacing: '-0.03em',
                    color: ACCENT,
                    marginBottom: '8px',
                  }}>
                    <AnimatedMetric value={item.metric} />
                  </p>
                  <p style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.5625rem',
                    fontWeight: 500,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                  }}>{item.label}</p>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} style={{ marginBottom: '28px' }}>
              <BodyText>
                Built in ten phases, in order, with 72 of 103 planned tasks complete. The hard parts are not the screens. Payer letters arrive as scanned PDFs, so the system reads them with OCR. Authorization forms have to come back out as filled, valid PDFs, so it generates them field by field. Overnight preparation of upcoming re-authorizations runs on a Postgres-backed job queue, chosen specifically so that no additional vendor ever touches patient data.
              </BodyText>
            </motion.div>

            <motion.div variants={fadeUp} style={{ margin: '8px 0 44px' }}>
              <VisitWiseArchitecture />
            </motion.div>

            <motion.div variants={fadeUp}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
                gap: '14px',
              }}>
                {[
                  ['Next.js, TypeScript strict', 'Application'],
                  ['PostgreSQL + Drizzle', 'Data, migrations in repo'],
                  ['Zod at every boundary', 'API, imports, AI output'],
                  ['pg-boss', 'Background jobs, no third party'],
                  ['pdf-lib, pdfjs, Tesseract', 'Form fill, parse, OCR'],
                  ['Anthropic API', 'Single wrapper module'],
                  ['Vitest + Playwright', 'Unit, integration, end to end'],
                  ['HIPAA fax behind an interface', 'Submission'],
                ].map(([a, b]) => (
                  <div key={a} style={{
                    padding: '16px 18px',
                    border: '1px solid var(--border)',
                    borderRadius: '10px',
                  }}>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.875rem',
                      fontWeight: 500,
                      color: 'var(--text-primary)',
                      marginBottom: '4px',
                    }}>{a}</p>
                    <p style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.5625rem',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                    }}>{b}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </StaggerContainer>
        </section>

        <Divider />

        {/* 04 SECURITY */}
        <section className="responsive-padding" style={{ padding: '0 48px' }}>
          <StaggerContainer>
            <motion.div variants={fadeUp}><SectionLabel text="04 / Security Posture" /></motion.div>
            <motion.div variants={fadeUp}><SectionTitle text="What protecting patient data actually took" /></motion.div>
            <motion.div variants={fadeUp} style={{ marginBottom: '32px' }}>
              <BodyText>
                This is the part of the product nobody sees and the part that decides whether it can exist. Everything below is implemented, not planned.
              </BodyText>
            </motion.div>
            <motion.div variants={fadeUp} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              maxWidth: '72ch',
            }}>
              {[
                'MFA required for every user, with idle logout enforced on the server rather than the client, an absolute session lifetime, and session tokens stored hashed.',
                'Every query routed through a data layer that scopes to one clinic, using contexts that cannot be forged from outside that layer. Cross-clinic access has its own tests.',
                'Field-level AES-256-GCM encryption with key rotation. Files encrypted before storage.',
                'Audit log records every read of patient data and every write, storing identifiers only and never the values themselves.',
                'File links signed, tied to the requesting user, expired after five minutes and checked against the clinic on every access.',
                'scrypt password hashing with a twelve character minimum, account lockout and rate limiting, and sign-in, MFA, lockout and reset events all recorded.',
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                  <span style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.5625rem',
                    color: ACCENT,
                    marginTop: '7px',
                    flexShrink: 0,
                  }}>{String(i + 1).padStart(2, '0')}</span>
                  <p style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9375rem',
                    fontWeight: 300,
                    lineHeight: 1.7,
                    color: 'var(--text-secondary)',
                  }}>{item}</p>
                </div>
              ))}
            </motion.div>
          </StaggerContainer>
        </section>

        <Divider />

        {/* 05 EVALS */}
        <section className="responsive-padding" style={{ padding: '0 48px' }}>
          <StaggerContainer>
            <motion.div variants={fadeUp}><SectionLabel text="05 / Guardrails On My Own Process" /></motion.div>
            <motion.div variants={fadeUp}><SectionTitle text="A test set I am not allowed to edit" /></motion.div>
            <motion.div variants={fadeUp} style={{ marginBottom: '24px' }}>
              <BodyText>
                Most of this codebase was written with AI assistance, which creates a specific failure mode. When a test fails, the cheapest fix is to change the test. Over a long build that quietly converts a quality bar into a formality.
              </BodyText>
            </motion.div>
            <motion.div variants={fadeUp} style={{ marginBottom: '24px' }}>
              <BodyText>
                So Tally has a frozen evaluation set, written by hand, that the build process is forbidden to touch. The project rules state it plainly: never add, edit, rename or delete anything in the frozen evals, and never loosen a grading threshold to make a case pass. If an eval fails, fix the product.
              </BodyText>
            </motion.div>
            <motion.div variants={fadeUp}>
              <div style={{
                padding: '32px',
                backgroundColor: 'var(--bg-card)',
                border: `1px solid ${ACCENT}33`,
                borderRadius: '12px',
                maxWidth: '68ch',
              }}>
                <p style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.125rem',
                  fontWeight: 600,
                  lineHeight: 1.5,
                  color: 'var(--text-primary)',
                }}>
                  Building fast with AI is not the hard part. Building fast without letting the quality bar drift is the hard part, and it is a design problem, not a tooling problem.
                </p>
              </div>
            </motion.div>
          </StaggerContainer>
        </section>

        <Divider />

        {/* 06 OUTCOME */}
        <section className="responsive-padding" style={{ padding: '0 48px 96px 48px' }}>
          <StaggerContainer>
            <motion.div variants={fadeUp}><SectionLabel text="06 / Outcome &amp; Reflection" /></motion.div>
            <motion.div variants={fadeUp}><SectionTitle text="Where it stands" /></motion.div>
            <motion.div variants={fadeUp} style={{ marginBottom: '32px' }}>
              <BodyText>
                72 of 103 planned tasks are complete across ten phases. A practising billing specialist has run two rounds of structured feedback against the build, and both produced changes that are now in the product. The remaining work is security hardening and launch readiness. Launch is 2027, after an independent code review and a penetration test, because a product that touches authorizations does not get to ship on optimism.
              </BodyText>
            </motion.div>

            <motion.div variants={fadeUp} style={{
              padding: '40px',
              backgroundColor: 'var(--bg-card)',
              borderRadius: '12px',
              border: '1px solid var(--border)',
              maxWidth: '72ch',
            }}>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.125rem',
                fontWeight: 700,
                letterSpacing: '-0.01em',
                color: 'var(--text-primary)',
                marginBottom: '18px',
              }}>
                What I&rsquo;d do differently
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {[
                  'Get the billing specialist into the build earlier. The first structured feedback round landed after Phase 7 and changed things that were settled in Phase 2. Domain review is cheapest before the schema hardens.',
                  'Write the help article alongside the feature from Phase 0 rather than adopting that rule partway through. Retrofitting documentation for features built months earlier is slower than writing it while the decision is fresh.',
                  'Treat OCR accuracy as a product constraint from the start. Payer letters vary enormously in scan quality, and the design assumes cleaner input than the real world supplies.',
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.5625rem',
                      color: 'var(--text-muted)',
                      marginTop: '7px',
                      flexShrink: 0,
                    }}>{String(i + 1).padStart(2, '0')}</span>
                    <p style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.9375rem',
                      fontWeight: 300,
                      lineHeight: 1.7,
                      color: 'var(--text-secondary)',
                    }}>{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} style={{ marginTop: '56px' }}>
              <Link href="/work" style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: ACCENT,
                textDecoration: 'none',
                letterSpacing: '0.06em',
              }}>
                ← All work
              </Link>
            </motion.div>
          </StaggerContainer>
        </section>

      </main>
      <Footer />
    </>
  )
}
