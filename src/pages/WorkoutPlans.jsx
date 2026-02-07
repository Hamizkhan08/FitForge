import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Calendar, Dumbbell, Clock, Zap, Target, TrendingUp, PlayCircle } from 'lucide-react'

export default function WorkoutPlans() {
  const navigate = useNavigate()
  const [workoutPlans, setWorkoutPlans] = useState([])
  
  useEffect(() => {
    loadPlans()
  }, [])
  
  const loadPlans = () => {
    const plans = JSON.parse(localStorage.getItem('workoutPlans') || '[]')
    setWorkoutPlans(plans)
  }
  
  const handleStartWorkout = (planIndex) => {
    localStorage.setItem('activePlanIndex', planIndex.toString())
    navigate('/workout-session')
  }
  
  const handleDeletePlan = (planIndex) => {
    const plans = JSON.parse(localStorage.getItem('workoutPlans') || '[]')
    plans.splice(planIndex, 1)
    localStorage.setItem('workoutPlans', JSON.stringify(plans))
    loadPlans()
  }
  
  return (
    <div className="min-h-screen bg-black">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-black to-red-900/10"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="gradient-hero py-12 px-4">
          <div className="max-w-6xl mx-auto text-center text-white">
            <div className="text-6xl mb-4">💪</div>
            <h1 className="text-5xl font-heading font-bold mb-3">Your Workout Plans</h1>
            <p className="text-white/90 text-xl">You have {workoutPlans.length} workout plan{workoutPlans.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 py-8">
          {workoutPlans.length === 0 ? (
            <div className="card text-center">
              <div className="text-7xl mb-6">🏋️</div>
              <h2 className="text-3xl font-heading font-bold text-white mb-4">No Workout Plans Yet</h2>
              <p className="text-gray-400 mb-8 text-lg">
                Create your first personalized workout plan!
              </p>
              <Link to="/" className="btn-primary inline-flex items-center gap-2">
                Create Workout Plan
              </Link>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {workoutPlans.map((plan, index) => (
                  <div key={index} className="card hover-glow-red relative">
                    <button
                      onClick={() => handleDeletePlan(index)}
                      className="absolute top-6 right-6 text-red-500 hover:text-red-400 text-2xl font-bold z-10 hover:scale-110 transition-transform"
                      title="Delete plan"
                    >
                      ×
                    </button>
                    
                    <div className="flex flex-col items-center mb-6 pr-8">
                      <div className="text-8xl mb-4">{plan.emoji}</div>
                      <h3 className="text-3xl font-heading font-bold text-white">{plan.targetMuscle}</h3>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex justify-between bg-red-900/10 rounded-lg p-3">
                        <span className="text-gray-400 flex items-center gap-2">
                          <span>📊</span> Level
                        </span>
                        <span className="font-semibold text-white">{plan.fitnessLevel}</span>
                      </div>
                      <div className="flex justify-between bg-red-900/10 rounded-lg p-3">
                        <span className="text-gray-400 flex items-center gap-2">
                          <span>⏱️</span> Exercise Time
                        </span>
                        <span className="font-semibold text-red-400">{plan.actualWorkoutTime} min</span>
                      </div>
                      <div className="flex justify-between bg-red-900/10 rounded-lg p-3">
                        <span className="text-gray-400 flex items-center gap-2">
                          <span>💤</span> With Rest
                        </span>
                        <span className="font-semibold text-gray-400">~{plan.totalTimeWithRest} min</span>
                      </div>
                      <div className="flex justify-between bg-red-900/10 rounded-lg p-3">
                        <span className="text-gray-400 flex items-center gap-2">
                          <span>🎯</span> Exercises
                        </span>
                        <span className="font-semibold text-white">{plan.exercises.length}</span>
                      </div>
                      {plan.targetMuscle === 'Full Body' && (
                        <div className="text-sm text-gray-500 bg-red-900/5 rounded-lg p-3">
                          💪 Covers: Abs, Chest, Arms, Legs, Shoulders
                        </div>
                      )}
                    </div>
                    
                    <div className="bg-red-900/20 border border-red-800/30 rounded-xl p-4 mb-6">
                      <p className="text-sm text-gray-400 text-center">
                        💡 {plan.exercises.length} exercises × {plan.exercises[0]?.sets} sets × {plan.exercises[0]?.duration}s
                      </p>
                    </div>
                    
                    <button 
                      onClick={() => handleStartWorkout(index)}
                      className="btn-primary w-full flex items-center justify-center gap-2 text-lg"
                    >
                      <PlayCircle className="w-6 h-6" />
                      Start Workout
                    </button>
                  </div>
                ))}
              </div>
              
              <div className="mt-12 flex gap-6 justify-center">
                <Link to="/" className="btn-secondary inline-flex items-center gap-2">
                  Create Another Plan
                </Link>
                <button 
                  onClick={() => {
                    if (confirm('Delete all workout plans? This cannot be undone.')) {
                      localStorage.setItem('workoutPlans', '[]')
                      loadPlans()
                    }
                  }}
                  className="btn-ghost text-red-500 hover:bg-red-900/20 inline-flex items-center gap-2"
                >
                  🗑️ Clear All Plans
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
