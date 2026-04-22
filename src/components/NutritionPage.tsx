import { Upload, Clock } from 'lucide-react'

type Meal = {
  time: string
  name: string
  items: string[]
  kcal: number
  protein: number
  carbs: number
  fat: number
}

const MEALS: Meal[] = [
  {
    time: '7:30 AM',
    name: 'Breakfast',
    items: ['Rolled oats', 'Blueberries', 'Whey protein', 'Almond milk'],
    kcal: 480, protein: 32, carbs: 58, fat: 10,
  },
  {
    time: '10:00 AM',
    name: 'Mid-Morning',
    items: ['Greek yogurt', 'Honey', 'Mixed nuts'],
    kcal: 220, protein: 18, carbs: 22, fat: 8,
  },
  {
    time: '1:00 PM',
    name: 'Lunch',
    items: ['Grilled chicken breast', 'Brown rice', 'Steamed broccoli', 'Olive oil'],
    kcal: 620, protein: 48, carbs: 64, fat: 11,
  },
  {
    time: '4:00 PM',
    name: 'Pre-Workout',
    items: ['Protein shake', 'Banana', 'Peanut butter'],
    kcal: 360, protein: 30, carbs: 40, fat: 9,
  },
  {
    time: '7:30 PM',
    name: 'Dinner',
    items: ['Atlantic salmon', 'Quinoa', 'Asparagus', 'Lemon'],
    kcal: 580, protein: 44, carbs: 42, fat: 18,
  },
]

const TOTAL = MEALS.reduce(
  (acc, m) => ({
    kcal: acc.kcal + m.kcal,
    protein: acc.protein + m.protein,
    carbs: acc.carbs + m.carbs,
    fat: acc.fat + m.fat,
  }),
  { kcal: 0, protein: 0, carbs: 0, fat: 0 }
)

export default function NutritionPage() {
  return (
    <div className="page-content">
      <div className="page-header nutrition-header">
        <div>
          <h1 className="dash-title">Nutrition</h1>
          <p className="dash-date">Today's meal plan</p>
        </div>
        <button className="import-btn glass">
          <Upload size={15} />
          Import your meal plan
        </button>
      </div>

      <div className="nutrition-summary glass">
        <div className="macro-item">
          <span className="macro-value" style={{ color: '#fb923c' }}>{TOTAL.kcal}</span>
          <span className="macro-label">kcal</span>
        </div>
        <div className="macro-divider" />
        <div className="macro-item">
          <span className="macro-value" style={{ color: '#22d3ee' }}>{TOTAL.protein}g</span>
          <span className="macro-label">protein</span>
        </div>
        <div className="macro-divider" />
        <div className="macro-item">
          <span className="macro-value" style={{ color: '#a3e635' }}>{TOTAL.carbs}g</span>
          <span className="macro-label">carbs</span>
        </div>
        <div className="macro-divider" />
        <div className="macro-item">
          <span className="macro-value" style={{ color: '#f472b6' }}>{TOTAL.fat}g</span>
          <span className="macro-label">fat</span>
        </div>
      </div>

      <div className="meal-list">
        {MEALS.map(meal => (
          <div key={meal.name} className="meal-card glass">
            <div className="meal-header">
              <div className="meal-title-group">
                <Clock size={13} className="meal-clock" />
                <span className="meal-time">{meal.time}</span>
                <span className="meal-name">{meal.name}</span>
              </div>
              <span className="meal-kcal">{meal.kcal} kcal</span>
            </div>
            <div className="meal-items">
              {meal.items.map(item => (
                <span key={item} className="meal-item-chip">{item}</span>
              ))}
            </div>
            <div className="meal-macros">
              <span className="meal-macro protein">{meal.protein}g protein</span>
              <span className="meal-macro carbs">{meal.carbs}g carbs</span>
              <span className="meal-macro fat">{meal.fat}g fat</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
