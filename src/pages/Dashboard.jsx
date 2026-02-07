import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Dumbbell, Flame, Calendar, TrendingUp, PlayCircle, User } from 'lucide-react'

export default function Dashboard() {
  const [userProfile, setUserProfile] = useState(null)
  const [stats, setStats] = useState({
    totalWorkouts: 0,
    caloriesBurned: 0,
    streak: 0,
    totalMinutes: 0
  })
  
  useEffect(() => {
    const profile = localStorage.getItem('userProfile')
    if (profile) {
      setUserProfile(JSON.parse(profile))
    }
    
    // Load workout history from localStorage
    const history = JSON.parse(localStorage.getItem('workoutHistory') || '[]')
    setStats({
      totalWorkouts: history.length,
      caloriesBurned: history.reduce((acc, w) => acc + (w.calories || 0), 0),
      streak: calculateStreak(history),
      totalMinutes: history.reduce((acc, w) => acc + (w.duration || 0), 0)
    })
  }, [])
  
  const calculateStreak = (history) => {
    if (history.length === 0) return 0
    
    const today = new Date().toDateString()
    const workoutDates = history.map(w => new Date(w.date).toDateString())
    
    let streak = 0
    let currentDate = new Date()
    
    while (workoutDates.includes(currentDate.toDateString())) {
      streak++
      currentDate.setDate(currentDate.getDate() - 1)
    }
    
    return streak
  }
  
  return (
    <div className="min-h-screen bg-black">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-black to-red-900/10"></div>
        <div className="absolute top-0 -left-4 w-72 h-72 bg-red-900/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-pink-900/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-red-800/30 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-pulse-slow animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="gradient-hero py-12 px-4">
          <div className="max-w-6xl mx-auto text-center text-white">
            <div className="text-6xl mb-4">💪</div>
            <h1 className="text-5xl font-heading font-bold mb-3">
              Welcome back!
            </h1>
            <p className="text-white/90 text-xl">Ready to crush your workout?</p>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Quick Action */}
          {userProfile ? (
            <div className="card mb-8 text-center hover-glow-red">
              <div className="text-7xl mb-6">💪</div>
              <h2 className="text-3xl font-heading font-bold text-white mb-6">
                Your Workout Plans are Ready!
              </h2>
              <Link to="/workout-plans" className="btn-primary inline-flex items-center gap-3 text-xl">
                <PlayCircle className="w-7 h-7" />
                View My Workout Plans
              </Link>
            </div>
          ) : (
            <div className="card mb-8 text-center">
              <div className="text-6xl mb-4">🏋️</div>
              <h2 className="text-3xl font-heading font-bold text-white mb-6">
                Let's Get Started!
              </h2>
              <Link to="/" className="btn-primary inline-flex items-center gap-2 text-lg">
                Create Your Workout Plan
              </Link>
            </div>
          )}
          
          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-8">
            <div className="card-compact hover-glow-red">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-400">Total Workouts</span>
                <div className="text-3xl">🏋️</div>
              </div>
              <p className="text-4xl font-bold text-white">{stats.totalWorkouts}</p>
            </div>
            
            <div className="card-compact hover-glow-red">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-400">Calories Burned</span>
                <div className="text-3xl">🔥</div>
              </div>
              <p className="text-4xl font-bold text-white">{stats.caloriesBurned}</p>
            </div>
            
            <div className="card-compact hover-glow-red">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-400">Current Streak</span>
                <div className="text-3xl">📅</div>
              </div>
              <p className="text-4xl font-bold text-white">
                {stats.streak} <span className="text-lg text-gray-400">days</span>
              </p>
            </div>
            
            <div className="card-compact hover-glow-red">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-400">Total Minutes</span>
                <div className="text-3xl">⏱️</div>
              </div>
              <p className="text-4xl font-bold text-white">{stats.totalMinutes}</p>
            </div>
          </div>
          
          {/* Profile Summary */}
          {userProfile && (
            <div className="card">
              <h2 className="text-3xl font-heading font-bold text-white mb-6 flex items-center gap-3">
                <span className="text-4xl">👤</span>
                Your Profile
              </h2>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="bg-red-900/20 rounded-xl p-4 border border-red-800/30">
                  <p className="text-sm text-gray-400 mb-2">Target</p>
                  <p className="font-semibold text-xl text-white">
                    {userProfile.targetMuscles?.join(', ') || 'Full Body'}
                  </p>
                </div>
                <div className="bg-red-900/20 rounded-xl p-4 border border-red-800/30">
                  <p className="text-sm text-gray-400 mb-2">Level</p>
                  <p className="font-semibold text-xl text-white">{userProfile.fitnessLevel}</p>
                </div>
                <div className="bg-red-900/20 rounded-xl p-4 border border-red-800/30">
                  <p className="text-sm text-gray-400 mb-2">Commitment</p>
                  <p className="font-semibold text-xl text-white">{userProfile.daysPerWeek} days/week</p>
                </div>
              </div>
              <Link to="/workout-plans" className="btn-secondary w-full sm:w-auto">
                View All Plans
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
