import {
  LayoutDashboard, Activity, Apple, Moon, Dumbbell,
  User, Settings, Zap,
} from 'lucide-react'

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard' },
  { icon: Activity,        label: 'Activity'  },
  { icon: Dumbbell,        label: 'Workouts'  },
  { icon: Apple,           label: 'Nutrition' },
  { icon: Moon,            label: 'Sleep'     },
]

const BOTTOM_ITEMS = [
  { icon: User,     label: 'Profile'  },
  { icon: Settings, label: 'Settings' },
]

type Props = { active: string; onSelect: (label: string) => void }

export default function Sidebar({ active, onSelect }: Props) {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-logo">
        <Zap size={20} className="logo-icon" />
        <span>FitTrack</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className={`nav-item ${active === label ? 'active' : ''}`}
            onClick={() => onSelect(label)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        {BOTTOM_ITEMS.map(({ icon: Icon, label }) => (
          <button
            key={label}
            className={`nav-item ${active === label ? 'active' : ''}`}
            onClick={() => onSelect(label)}
          >
            <Icon size={18} />
            <span>{label}</span>
          </button>
        ))}
        <div className="sidebar-user">
          <div className="avatar">A</div>
          <div className="user-info">
            <span className="user-name">Athlete</span>
            <span className="user-sub">Pro plan</span>
          </div>
        </div>
      </div>
    </aside>
  )
}
