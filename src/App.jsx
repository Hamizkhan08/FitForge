import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Onboarding from './pages/Onboarding'
import WorkoutPlan from './pages/WorkoutPlan'
import WorkoutPlans from './pages/WorkoutPlans'
import WorkoutSession from './pages/WorkoutSession'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/workout-plan" element={<WorkoutPlan />} />
        <Route path="/workout-plans" element={<WorkoutPlans />} />
        <Route path="/workout-session" element={<WorkoutSession />} />
        {/* Legacy redirects */}
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/signup" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}

export default App


