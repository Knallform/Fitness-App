import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

type Exercise = {
  name: string
  sets: string
  reps: string
  description: string
}

type Category = {
  label: string
  emoji: string
  exercise: Exercise
}

const CATEGORIES: Category[] = [
  {
    label: 'Chest',
    emoji: '💪',
    exercise: {
      name: 'Barbell Bench Press',
      sets: '4 sets',
      reps: '8–10 reps',
      description:
        'Lie flat on a bench with feet planted on the floor. Grip the bar slightly wider than shoulder-width, unrack it above your chest. Lower the bar in a controlled arc to your mid-chest, then press it back up explosively. Keep your shoulder blades pinched together throughout. Targets the pectoralis major, anterior deltoid, and triceps.',
    },
  },
  {
    label: 'Back',
    emoji: '🏋️',
    exercise: {
      name: 'Pull-Up',
      sets: '4 sets',
      reps: '6–10 reps',
      description:
        'Hang from a pull-up bar with an overhand grip slightly wider than shoulder-width, arms fully extended. Drive your elbows toward your hips as you pull your chin above the bar, then lower with control over 2–3 seconds. Avoid swinging — keep the movement strict. Primarily trains the latissimus dorsi, teres major, rhomboids, and biceps.',
    },
  },
  {
    label: 'Arms',
    emoji: '🦾',
    exercise: {
      name: 'Barbell Curl',
      sets: '3 sets',
      reps: '10–12 reps',
      description:
        'Stand holding a barbell at arm\'s length with a supinated (underhand) grip, feet hip-width apart. Keeping your elbows pinned to your sides, curl the bar toward your shoulders in a smooth arc, then lower slowly back to full extension. Do not swing the torso. Isolates the biceps brachii, brachialis, and brachioradialis.',
    },
  },
  {
    label: 'Legs',
    emoji: '🦵',
    exercise: {
      name: 'Back Squat',
      sets: '4 sets',
      reps: '6–8 reps',
      description:
        'Set the bar across your upper traps and step back with feet shoulder-width apart, toes slightly out. Brace your core, take a deep breath, and descend until your thighs are at least parallel to the floor — keeping your chest tall and knees tracking over your toes. Drive through your heels to stand. Works the quadriceps, glutes, hamstrings, and spinal erectors.',
    },
  },
  {
    label: 'Glutes',
    emoji: '🍑',
    exercise: {
      name: 'Barbell Hip Thrust',
      sets: '4 sets',
      reps: '10–15 reps',
      description:
        'Sit on the floor with your upper back resting against a bench edge and a barbell padded across your hips. Plant your feet flat, hip-width apart. Drive through your heels to thrust your hips upward until your torso is horizontal, squeezing hard at the top for a beat. Lower under control. One of the most effective exercises for isolating the gluteus maximus.',
    },
  },
]

export default function WorkoutsPage() {
  const [open, setOpen] = useState<Set<string>>(new Set(['Chest']))

  const toggle = (label: string) =>
    setOpen(prev => {
      const next = new Set(prev)
      next.has(label) ? next.delete(label) : next.add(label)
      return next
    })

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="dash-title">Workouts</h1>
        <p className="dash-date">Select a muscle group to explore exercises</p>
      </div>

      <div className="accordion-list">
        {CATEGORIES.map(({ label, emoji, exercise }) => {
          const isOpen = open.has(label)
          return (
            <div key={label} className={`accordion glass ${isOpen ? 'open' : ''}`}>
              <button className="accordion-header" onClick={() => toggle(label)}>
                <span className="accordion-title">
                  <span className="accordion-emoji">{emoji}</span>
                  {label}
                </span>
                {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>

              {isOpen && (
                <div className="accordion-body">
                  <div className="exercise-card">
                    <div className="exercise-meta">
                      <span className="exercise-name">{exercise.name}</span>
                      <div className="exercise-tags">
                        <span className="tag">{exercise.sets}</span>
                        <span className="tag">{exercise.reps}</span>
                      </div>
                    </div>
                    <p className="exercise-desc">{exercise.description}</p>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
