import type { ScoreRecord } from '../../lib/history'

interface Props {
  history: ScoreRecord[]
  onClear: () => void
}

function gradeStyle(grade: string): string {
  if (grade === 'A' || grade === 'A-') return 'text-accent-green border-accent-green/40 bg-accent-green/10'
  if (grade === 'B+' || grade === 'B')  return 'text-accent border-accent/40 bg-accent/10'
  if (grade === 'B-' || grade === 'C')  return 'text-accent-amber border-accent-amber/40 bg-accent-amber/10'
  return 'text-red-400 border-red-400/40 bg-red-400/10'
}

function recommendationLabel(rec: string): string {
  if (rec === 'APPROVED')      return 'Aprobado'
  if (rec === 'CONDITIONAL')   return 'Condicional'
  if (rec === 'MANUAL_REVIEW') return 'Revisión manual'
  return 'Rechazado'
}

export default function ScoreHistory({ history, onClear }: Props) {
  return (
    <div className="mt-5 bg-surface border border-border rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-surface-2">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-semibold text-slate-600 uppercase tracking-[0.12em]">
            Historial de Scores
          </span>
          <span className="px-1.5 py-0.5 text-[10px] font-mono rounded bg-border text-slate-500">
            {history.length}
          </span>
        </div>
        <button
          onClick={onClear}
          className="text-[11px] text-slate-600 hover:text-red-400 transition-colors"
        >
          Limpiar historial
        </button>
      </div>

      {/* Records */}
      <div className="divide-y divide-border">
        {history.map(record => (
          <div key={record.id} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Grade + score */}
            <div className="flex items-center gap-3 shrink-0">
              <span className={`px-2 py-0.5 text-[11px] font-bold rounded border font-mono ${gradeStyle(record.score.riskGrade)}`}>
                {record.score.riskGrade}
              </span>
              <span className="text-2xl font-mono font-semibold text-slate-100 tabular-nums">
                {record.score.totalCrediScore}
              </span>
              <span className="text-xs text-slate-600">/ 850</span>
            </div>

            {/* Metadata */}
            <div className="flex-1 min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-slate-500">
                <span>{recommendationLabel(record.score.recommendation)}</span>
                <span className="text-slate-700">·</span>
                <span>{Math.round(record.score.confidence * 100)}% confianza</span>
                <span className="text-slate-700">·</span>
                <span className="font-mono">{record.address.slice(0, 6)}...{record.address.slice(-4)}</span>
                {record.isDemoMode && (
                  <span className="px-1.5 py-0.5 text-[9px] font-bold rounded bg-accent-amber/10 border border-accent-amber/30 text-accent-amber tracking-wider">
                    DEMO
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-3 text-[11px] text-slate-600 font-mono">
                <span>{new Date(record.timestamp).toLocaleString('es')}</span>
                <span className="text-slate-700">·</span>
                <span>ZK: {record.proofHash.slice(0, 14)}...</span>
                {record.ipfsCid && (
                  <>
                    <span className="text-slate-700">·</span>
                    <a
                      href={`https://gateway.pinata.cloud/ipfs/${record.ipfsCid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-green transition-colors"
                    >
                      IPFS ↗
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
