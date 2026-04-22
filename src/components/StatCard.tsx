import type { ReactNode } from 'react'

type Accent = 'steps' | 'calories' | 'green' | 'purple'

type Props = {
  title: string
  value: string
  unit: string
  change: string
  positive: boolean
  icon: ReactNode
  accent: Accent
}

const COLORS: Record<Accent, string> = {
  steps:    '#00d4ff',
  calories: '#ff6b35',
  green:    '#10b981',
  purple:   '#a855f7',
}

export default function StatCard({ title, value, unit, change, positive, icon, accent }: Props) {
  const color = COLORS[accent]
  return (
    <div
      className="stat-card glass"
      style={{ '--accent-color': color } as React.CSSProperties}
    >
      <div className="stat-header">
        <span className="stat-title">{title}</span>
        <div className="stat-icon-wrap" style={{ background: `${color}18`, color }}>
          {icon}
        </div>
      </div>
      <div className="stat-value" style={{ color }}>{value}</div>
      <div className="stat-footer">
        <span className="stat-unit">{unit}</span>
        <span className={`stat-change ${positive ? 'pos' : 'neg'}`}>
          {positive ? '↑' : '↓'} {change}
        </span>
      </div>
    </div>
  )
}
