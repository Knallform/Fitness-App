import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from 'recharts'
import { Footprints, Flame, MapPin, Timer } from 'lucide-react'
import StatCard from './StatCard'
import { generateData, TODAY } from '../data/mockData'

const RANGES = ['1D', '1W', '1M', '6M', '1Y'] as const
type Range = typeof RANGES[number]
type Metric = 'steps' | 'calories'

const STEPS_COLOR    = '#00d4ff'
const CALORIES_COLOR = '#ff6b35'

function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  const p = payload[0]
  const isSteps = p.dataKey === 'steps'
  return (
    <div className="chart-tooltip">
      <span className="tt-label">{label || p.payload.fullLabel}</span>
      <span className="tt-value" style={{ color: p.color }}>
        {p.value.toLocaleString()} {isSteps ? 'steps' : 'kcal'}
      </span>
    </div>
  )
}

export default function Dashboard() {
  const [range, setRange] = useState<Range>('1W')
  const [metric, setMetric] = useState<Metric>('steps')
  const data = generateData(range)
  const color = metric === 'steps' ? STEPS_COLOR : CALORIES_COLOR
  const gradId = metric === 'steps' ? 'gradSteps' : 'gradCals'

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

  return (
    <div className="dashboard">
      <div className="dash-header">
        <div>
          <h1 className="dash-title">Good morning, Athlete</h1>
          <p className="dash-date">{dateStr}</p>
        </div>
      </div>

      <div className="stat-grid">
        <StatCard
          title="Steps Today" value={TODAY.steps.toLocaleString()} unit="/ 10,000 goal"
          change="12% vs yesterday" positive accent="steps" icon={<Footprints size={18} />}
        />
        <StatCard
          title="Calories Burned" value={TODAY.calories.toLocaleString()} unit="kcal"
          change="3% vs yesterday" positive accent="calories" icon={<Flame size={18} />}
        />
        <StatCard
          title="Distance" value={String(TODAY.distanceKm)} unit="km"
          change="8% vs yesterday" positive accent="green" icon={<MapPin size={18} />}
        />
        <StatCard
          title="Active Minutes" value={String(TODAY.activeMinutes)} unit="min"
          change="5% vs yesterday" positive={false} accent="purple" icon={<Timer size={18} />}
        />
      </div>

      <div className="chart-card glass">
        <div className="chart-header">
          <div className="metric-tabs">
            <button
              className={`metric-tab ${metric === 'steps' ? 'active steps' : ''}`}
              onClick={() => setMetric('steps')}
            >
              Steps
            </button>
            <button
              className={`metric-tab ${metric === 'calories' ? 'active calories' : ''}`}
              onClick={() => setMetric('calories')}
            >
              Calories
            </button>
          </div>
          <div className="range-tabs">
            {RANGES.map(r => (
              <button
                key={r}
                className={`range-tab ${range === r ? 'active' : ''}`}
                onClick={() => setRange(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="chart-summary">
          <span className="chart-big" style={{ color }}>
            {metric === 'steps'
              ? data.reduce((s, d) => s + d.steps, 0).toLocaleString()
              : data.reduce((s, d) => s + d.calories, 0).toLocaleString()}
          </span>
          <span className="chart-big-unit">{metric === 'steps' ? 'total steps' : 'kcal burned'}</span>
        </div>

        <ResponsiveContainer width="100%" height={260}>
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%"   stopColor={color} stopOpacity={0.35} />
                <stop offset="100%" stopColor={color} stopOpacity={0}    />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: '#475569', fontSize: 11 }}
              axisLine={false} tickLine={false}
            />
            <YAxis
              tick={{ fill: '#475569', fontSize: 11 }}
              axisLine={false} tickLine={false}
              tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(0)}k` : String(v)}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 1 }} />
            <Area
              type="monotone"
              dataKey={metric}
              stroke={color}
              strokeWidth={2}
              fill={`url(#${gradId})`}
              dot={false}
              activeDot={{ r: 4, fill: color, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
