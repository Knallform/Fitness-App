import { useState } from 'react'
import Sidebar from './components/Sidebar'
import FriendsSidebar from './components/FriendsSidebar'
import Dashboard from './components/Dashboard'
import WorkoutsPage from './components/WorkoutsPage'
import NutritionPage from './components/NutritionPage'
import './App.css'

export default function App() {
  const [page, setPage] = useState('Dashboard')

  return (
    <div className="layout">
      <Sidebar active={page} onSelect={setPage} />

      <main className="main-content">
        {page === 'Dashboard'  && <Dashboard />}
        {page === 'Workouts'   && <WorkoutsPage />}
        {page === 'Nutrition'  && <NutritionPage />}
        {!['Dashboard', 'Workouts', 'Nutrition'].includes(page) && (
          <div className="empty-page">
            <h2>{page}</h2>
            <p>Coming soon</p>
          </div>
        )}
      </main>

      <FriendsSidebar />
    </div>
  )
}
