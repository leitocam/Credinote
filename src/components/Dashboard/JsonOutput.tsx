import { useState } from 'react'
import faviconImg from '../../assets/Favicon.png'

interface Props {
  json: object
}

function highlight(jsonStr: string): string {
  return jsonStr
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      match => {
        if (/^"/.test(match)) {
          return /:$/.test(match)
            ? `<span style="color:#7dd3fc">${match}</span>`    // key → sky blue
            : `<span style="color:#cbd5e1">${match}</span>`    // string → slate
        }
        if (/true|false/.test(match)) return `<span style="color:#6EE7B7">${match}</span>` // bool → green
        if (/null/.test(match))       return `<span style="color:#64748b">${match}</span>` // null → slate
        return `<span style="color:#fb923c">${match}</span>`                               // number → orange
      }
    )
}

export default function JsonOutput({ json }: Props) {
  const [copied, setCopied] = useState(false)
  const jsonStr = JSON.stringify(json, null, 2)

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonStr).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <div className="relative">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface-2 rounded-t-xl">
        <div className="flex items-center gap-2">
          <img src={faviconImg} alt="" className="w-5 h-5 rounded-md opacity-70" />
          <div className="w-1.5 h-1.5 rounded-full bg-accent-green animate-pulse" />
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">
            API Response — application/json
          </span>
        </div>
        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono transition-colors ${
            copied
              ? 'text-accent-green bg-accent-green/10'
              : 'text-slate-400 hover:text-slate-200 bg-border/50 hover:bg-border'
          }`}
        >
          {copied ? (
            <>
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current"><path d="M6.5 12L2 7.5l1.4-1.4 3.1 3.1 6.1-6.1L14 4.5z"/></svg>
              Copiado
            </>
          ) : (
            <>
              <svg viewBox="0 0 16 16" className="w-3 h-3 fill-current"><path d="M10 2H2v10h2V4h6V2zm4 2H6v10h8V4z"/></svg>
              Copiar JSON
            </>
          )}
        </button>
      </div>

      <pre
        className="rounded-b-xl bg-[#06090F] border border-t-0 border-border p-4 text-[11.5px] leading-relaxed font-mono overflow-auto max-h-[480px] text-slate-300"
        dangerouslySetInnerHTML={{ __html: highlight(jsonStr) }}
      />
    </div>
  )
}
