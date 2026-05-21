interface Props {
  score: number
  grade: string
  approved: boolean
}

export default function ScoreGauge({ score, grade, approved }: Props) {
  const color = approved ? '#6EE7B7' : '#F59E0B'
  const r = 88
  const circumference = 2 * Math.PI * r          // ≈ 552.9
  const halfCirc = Math.PI * r                    // ≈ 276.5  (full arc = half circle)
  const visibleLength = (score / 850) * halfCirc  // portion of arc to show

  const gradeColor = approved ? 'text-accent-green' : 'text-accent-amber'
  const gradeBg = approved ? 'bg-accent-green/10 border-accent-green/30' : 'bg-accent-amber/10 border-accent-amber/30'

  const recommendation = score >= 700 ? 'APROBADO' : score >= 600 ? 'CONDICIONAL' : score >= 400 ? 'REVISIÓN' : 'RECHAZADO'
  const recColor = score >= 700 ? '#6EE7B7' : score >= 600 ? '#F59E0B' : '#f87171'

  return (
    <div className="flex flex-col items-center gap-4 py-2">
      <div className="relative">
        <svg viewBox="0 0 240 145" className="w-56 sm:w-64">
          {/* Background track (top semicircle) */}
          <circle
            cx="120" cy="120" r={r}
            fill="none"
            stroke="#111C2E"
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={`${halfCirc} ${circumference}`}
            transform="rotate(180 120 120)"
          />
          {/* Active arc */}
          <circle
            cx="120" cy="120" r={r}
            fill="none"
            stroke={color}
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={`${visibleLength} ${circumference}`}
            transform="rotate(180 120 120)"
            style={{
              transition: 'stroke-dasharray 0.45s cubic-bezier(0.4,0,0.2,1), stroke 0.3s ease',
              filter: `drop-shadow(0 0 8px ${color}80)`,
            }}
          />
          {/* Score value */}
          <text
            x="120" y="108"
            textAnchor="middle"
            fill="white"
            fontSize="40"
            fontWeight="700"
            fontFamily="DM Mono, ui-monospace, monospace"
            letterSpacing="-1"
          >
            {score}
          </text>
          {/* /850 label */}
          <text
            x="120" y="126"
            textAnchor="middle"
            fill="#475569"
            fontSize="11"
            fontFamily="DM Sans, sans-serif"
          >
            / 850 CrediScore
          </text>

          {/* Tick marks at 0%, 50%, 100% */}
          <line x1="32" y1="120" x2="20" y2="120" stroke="#1e293b" strokeWidth="2" />
          <line x1="120" y1="32" x2="120" y2="20" stroke="#1e293b" strokeWidth="2" />
          <line x1="208" y1="120" x2="220" y2="120" stroke="#1e293b" strokeWidth="2" />
        </svg>
      </div>

      {/* Grade badge */}
      <div className="flex items-center gap-3">
        <div className={`px-4 py-1.5 rounded-full border font-mono font-semibold text-sm ${gradeColor} ${gradeBg}`}>
          Grade {grade}
        </div>
        <div
          className="px-3 py-1.5 rounded-full text-[11px] font-semibold font-mono border"
          style={{ color: recColor, background: `${recColor}15`, borderColor: `${recColor}30` }}
        >
          {recommendation}
        </div>
      </div>
    </div>
  )
}
