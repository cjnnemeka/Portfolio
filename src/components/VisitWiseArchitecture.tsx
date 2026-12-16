'use client'

/**
 * System architecture for VisitWise, drawn from the actual repository layout:
 * src/lib/import, src/lib/payer-response, src/server/services, src/lib/ai,
 * src/server/data, src/server/jobs, src/lib/pdf, src/lib/fax, src/lib/crypto.
 * Theme-aware: every colour comes from the site's CSS variables.
 */

const ACCENT = '#0E7C66'

function Box({
  x, y, w, h, title, sub, accent = false,
}: { x: number; y: number; w: number; h: number; title: string; sub?: string; accent?: boolean }) {
  return (
    <g>
      <rect
        x={x} y={y} width={w} height={h} rx="7"
        fill="var(--bg-card)"
        stroke={accent ? ACCENT : 'var(--border)'}
        strokeWidth={accent ? 1.5 : 1}
      />
      <text
        x={x + w / 2} y={sub ? y + h / 2 - 5 : y + h / 2 + 4}
        textAnchor="middle"
        style={{ fontFamily: 'var(--font-body)', fontSize: '12.5px', fontWeight: 500 }}
        fill="var(--text-primary)"
      >
        {title}
      </text>
      {sub && (
        <text
          x={x + w / 2} y={y + h / 2 + 12}
          textAnchor="middle"
          style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.04em' }}
          fill="var(--text-muted)"
        >
          {sub}
        </text>
      )}
    </g>
  )
}

function Arrow({ d }: { d: string }) {
  return <path d={d} fill="none" stroke="var(--border-hover)" strokeWidth="1.25" markerEnd="url(#vw-arrow)" />
}

function ColLabel({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text
      x={x} y={y}
      style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.14em' }}
      fill="var(--text-muted)"
    >
      {text.toUpperCase()}
    </text>
  )
}

export default function VisitWiseArchitecture() {
  return (
    <div style={{ width: '100%', overflowX: 'auto' }}>
      <svg
        viewBox="0 0 1000 620"
        style={{ width: '100%', minWidth: '720px', height: 'auto', display: 'block' }}
        role="img"
        aria-label="VisitWise system architecture: inputs flow through core services, the AI layer produces drafts that a human approves, and every read and write passes through an organisation-scoped, audited data access layer into encrypted Postgres."
      >
        <defs>
          <marker id="vw-arrow" viewBox="0 0 10 10" refX="9" refY="5"
                  markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--border-hover)" />
          </marker>
        </defs>

        {/* ---------- INPUTS ---------- */}
        <ColLabel x={24} y={30} text="Inputs" />
        <Box x={24} y={46} w={200} h={54} title="Jane App export" sub="src/lib/import" />
        <Box x={24} y={116} w={200} h={54} title="Payer letters, scanned" sub="OCR, src/lib/payer-response" />
        <Box x={24} y={186} w={200} h={54} title="Clinic staff" sub="59 screens" />

        {/* ---------- CORE ---------- */}
        <ColLabel x={288} y={30} text="Core services  ·  src/server/services" />
        <rect x={288} y={46} width={400} height={194} rx="9"
              fill="none" stroke="var(--border)" strokeDasharray="3 3" />

        <Box x={304} y={62} w={178} h={44} title="Authorizations" sub="visits, dates, status" />
        <Box x={494} y={62} w={178} h={44} title="Alert engine" sub="expiry and visit limits" />
        <Box x={304} y={118} w={178} h={44} title="Auto-prep" sub="overnight re-auth" />
        <Box x={494} y={118} w={178} h={44} title="At risk, stalled" sub="uncovered care" />
        <Box x={304} y={174} w={178} h={44} title="Forms" sub="src/lib/pdf, fill and build" />
        <Box x={494} y={174} w={178} h={44} title="Tally" sub="assistant, drafts only" />

        {/* ---------- AI + APPROVAL ---------- */}
        <ColLabel x={752} y={30} text="AI and output" />
        <Box x={752} y={46} w={224} h={54} title="Anthropic API" sub="src/lib/ai, single wrapper" accent />
        <Box x={752} y={116} w={224} h={54} title="Human approval" sub="nothing sends unreviewed" accent />
        <Box x={752} y={186} w={224} h={54} title="HIPAA fax or portal" sub="src/lib/fax" />

        {/* arrows: inputs -> core */}
        <Arrow d="M 224 73 L 300 78" />
        <Arrow d="M 224 143 L 300 136" />
        <Arrow d="M 224 213 L 300 196" />

        {/* core -> ai -> approval -> out */}
        <Arrow d="M 672 190 C 716 190, 716 80, 748 75" />
        <Arrow d="M 864 100 L 864 112" />
        <Arrow d="M 864 170 L 864 182" />

        {/* ---------- DATA LAYER ---------- */}
        <rect x={24} y={296} width={952} height={62} rx="9"
              fill="var(--bg-card)" stroke={ACCENT} strokeWidth="1.5" />
        <rect x={24} y={296} width={952} height={62} rx="9"
              fill={ACCENT} opacity="0.07" />
        <text x={500} y={322} textAnchor="middle"
              style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600 }}
              fill="var(--text-primary)">
          Data access layer
        </text>
        <text x={500} y={340} textAnchor="middle"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '9.5px', letterSpacing: '0.04em' }}
              fill="var(--text-muted)">
          src/server/data  ·  scoped to one clinic, cannot be bypassed  ·  every read and write audited
        </text>

        {/* core/out -> data layer */}
        <Arrow d="M 488 240 L 488 292" />
        <Arrow d="M 864 240 L 864 292" />
        <Arrow d="M 124 240 L 124 292" />

        {/* ---------- STORAGE ---------- */}
        <Box x={24} y={398} w={460} h={60} title="PostgreSQL" sub="field-level AES-256-GCM, key rotation, 57 migrations" />
        <Box x={516} y={398} w={460} h={60} title="Encrypted file storage" sub="signed links, user-bound, 5 minute expiry" />
        <Arrow d="M 254 358 L 254 394" />
        <Arrow d="M 746 358 L 746 394" />

        {/* ---------- JOBS + CROSS-CUTTING ---------- */}
        <ColLabel x={24} y={498} text="Always on" />
        <Box x={24} y={514} w={300} h={54} title="pg-boss worker" sub="hourly alerts, nightly auto-prep" />
        <Box x={350} y={514} w={300} h={54} title="Audit log" sub="identifiers only, never PHI values" />
        <Box x={676} y={514} w={300} h={54} title="Zod + phi-scan" sub="validated at every boundary" />

        <text x={500} y={600} textAnchor="middle"
              style={{ fontFamily: 'var(--font-mono)', fontSize: '9px', letterSpacing: '0.08em' }}
              fill="var(--text-muted)">
          NO THIRD PARTY TOUCHES PATIENT DATA. THE JOB QUEUE RUNS ON THE SAME POSTGRES.
        </text>
      </svg>
    </div>
  )
}
