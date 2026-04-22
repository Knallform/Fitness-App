import { Users, Trophy, Flame } from 'lucide-react'

type Friend = {
  name: string
  avatar: string
  online: boolean
  activity: string
  steps: number
  stepsGoal: number
}

const FRIENDS: Friend[] = [
  {
    name: 'Josh',
    avatar: 'J',
    online: true,
    activity: 'Running • 3.2 km',
    steps: 11240,
    stepsGoal: 10000,
  },
]

function FriendCard({ friend }: { friend: Friend }) {
  const progress = Math.min(friend.steps / friend.stepsGoal, 1)
  const goalMet = progress >= 1

  return (
    <div className="friend-card">
      <div className="friend-top">
        <div className="friend-avatar-wrap">
          <div className="friend-avatar">{friend.avatar}</div>
          {friend.online && <span className="online-dot" />}
        </div>
        <div className="friend-info">
          <span className="friend-name">{friend.name}</span>
          <span className="friend-activity">{friend.activity}</span>
        </div>
      </div>

      <div className="friend-stats">
        <div className="friend-steps-row">
          <span className="friend-steps-val">{friend.steps.toLocaleString()}</span>
          <span className="friend-steps-lbl">steps</span>
          {goalMet && <Flame size={12} className="goal-flame" />}
        </div>
        <div className="friend-progress-bar">
          <div
            className="friend-progress-fill"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      <button className="challenge-btn">
        <Trophy size={12} />
        Challenge
      </button>
    </div>
  )
}

export default function FriendsSidebar() {
  return (
    <aside className="friends-sidebar glass">
      <div className="friends-header">
        <Users size={15} />
        <span>Friends</span>
        <span className="friends-count">{FRIENDS.length}</span>
      </div>

      <div className="friends-list">
        {FRIENDS.map(f => <FriendCard key={f.name} friend={f} />)}
      </div>

      <div className="friends-bottom">
        <button className="add-friend-btn">+ Add friend</button>
      </div>
    </aside>
  )
}
