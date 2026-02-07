import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Edit2, Dumbbell, Target, Calendar, Clock, Zap } from 'lucide-react'

export default function Profile() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [workoutPlans, setWorkoutPlans] = useState([])

  useEffect(() => {
    const userProfile = localStorage.getItem('userProfile')
    if (!userProfile) {
      navigate('/')
      return
    }
    
    setProfile(JSON.parse(userProfile))
    
    const plans = JSON.parse(localStorage.getItem('workoutPlans') || '[]')
    setWorkoutPlans(plans)
  }, [navigate])

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  const getAvatarEmoji = () => {
    if (profile.gender === 'Male') return '👨'
    if (profile.gender === 'Female') return '👩'
    return '🧑'
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-black to-red-900/10"></div>
        <div className="absolute top-0 -left-4 w-96 h-96 bg-red-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-pink-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <div className="gradient-hero text-white py-16">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-red-600/40 backdrop-blur-sm flex items-center justify-center text-8xl shadow-2xl shadow-red-900/50 glow-red">
                {getAvatarEmoji()}
              </div>
              <h1 className="text-5xl font-heading font-bold mb-3">{profile.name}</h1>
              <p className="text-white/80 text-xl">
                {profile.age} years old •{profile.gender}
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 -mt-12">
          {/* Quick Stats */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="card text-center hover-glow-red">
              <div className="text-5xl mb-3">💪</div>
              <p className="text-sm text-gray-400 mb-2">Weight</p>
              <p className="text-3xl font-bold text-white">{profile.weight} kg</p>
            </div>
            <div className="card text-center hover-glow-red">
              <div className="text-5xl mb-3">📏</div>
              <p className="text-sm text-gray-400 mb-2">Height</p>
              <p className="text-3xl font-bold text-white">{profile.height} cm</p>
            </div>
            <div className="card text-center hover-glow-red">
              <div className="text-5xl mb-3">🎯</div>
              <p className="text-sm text-gray-400 mb-2">Workout Plans</p>
              <p className="text-3xl font-bold text-white">{workoutPlans.length}</p>
            </div>
          </div>

          {/* Fitness Goals */}
          <div className="card mb-6">
             <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <h2 className="text-3xl font-heading font-bold text-white flex items-center gap-3">
                <span className="text-4xl">🎯</span>
                Fitness Goals
              </h2>
              <div className="flex gap-3">
                <Link to="/" className="btn-secondary py-3 px-6 flex items-center gap-2">
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </Link>
                <button 
                  onClick={() => {
                    if (confirm('Delete your profile? This will remove all your data including workout plans and history.')) {
                      localStorage.removeItem('userProfile')
                      localStorage.removeItem('workoutPlans')
                      localStorage.removeItem('workoutHistory')
                      localStorage.removeItem('activePlanIndex')
                      window.location.href = '/'
                    }
                  }}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 active:scale-95 shadow-md shadow-red-900/30 flex items-center gap-2"
                >
                  <span>🗑️</span>
                  Delete Profile
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-900/20 rounded-xl p-6 border border-red-800/30">
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-white text-lg">
                  <span className="text-2xl">🎯</span>
                  Target Muscles
                </h3>
                <div className="flex flex-wrap gap-2">
                  {profile.targetMuscles?.map((muscle, index) => (
                    <span key={index} className="badge badge-primary px-4 py-2 text-sm">
                      {muscle}
                    </span>
                  ))}
                </div>
              </div>

              <div className="bg-red-900/20 rounded-xl p-6 border border-red-800/30">
                <h3 className="font-semibold mb-3 flex items-center gap-2 text-white text-lg">
                  <span className="text-2xl">⚡</span>
                  Fitness Level
                </h3>
                <p className="text-2xl text-white font-semibold">{profile.fitnessLevel}</p>
              </div>
            </div>
          </div>

          {/* Workout Schedule */}
          <div className="card mb-6">
            <h2 className="text-3xl font-heading font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-4xl">📅</span>
              Workout Schedule
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-red-900/20 rounded-xl p-6 border border-red-800/30 hover-glow-red">
                <div className="text-4xl mb-3">⏱️</div>
                <p className="text-sm text-gray-400 mb-2">Time Per Session</p>
                <p className="text-3xl font-bold text-white">{profile.timePerSession} min</p>
              </div>

              <div className="bg-red-900/20 rounded-xl p-6 border border-red-800/30 hover-glow-red">
                <div className="text-4xl mb-3">📅</div>
                <p className="text-sm text-gray-400 mb-2">Days Per Week</p>
                <p className="text-3xl font-bold text-white">{profile.daysPerWeek} days</p>
              </div>

              <div className="bg-red-900/20 rounded-xl p-6 border border-red-800/30 hover-glow-red">
                <div className="text-4xl mb-3">🔥</div>
                <p className="text-sm text-gray-400 mb-2">Intensity</p>
                <p className="text-3xl font-bold text-white">{profile.intensity}</p>
              </div>
            </div>
          </div>

          {/* Body Metrics */}
          <div className="card">
            <h2 className="text-3xl font-heading font-bold text-white mb-6 flex items-center gap-3">
              <span className="text-4xl">📊</span>
              Body Metrics
            </h2>

            <div className="space-y-1">
              <div className="flex justify-between items-center py-4 px-4 bg-red-900/10 rounded-lg hover:bg-red-900/20 transition-colors">
                <span className="text-gray-400 flex items-center gap-2">
                  <span>👤</span> Age
                </span>
                <span className="font-semibold text-white text-lg">{profile.age} years</span>
              </div>
              <div className="flex justify-between items-center py-4 px-4 bg-red-900/10 rounded-lg hover:bg-red-900/20 transition-colors">
                <span className="text-gray-400 flex items-center gap-2">
                  <span>⚧️</span>  Gender
                </span>
                <span className="font-semibold text-white text-lg">{profile.gender}</span>
              </div>
              <div className="flex justify-between items-center py-4 px-4 bg-red-900/10 rounded-lg hover:bg-red-900/20 transition-colors">
                <span className="text-gray-400 flex items-center gap-2">
                  <span>⚖️</span> Weight
                </span>
                <span className="font-semibold text-white text-lg">{profile.weight} kg</span>
              </div>
              <div className="flex justify-between items-center py-4 px-4 bg-red-900/10 rounded-lg hover:bg-red-900/20 transition-colors">
                <span className="text-gray-400 flex items-center gap-2">
                  <span>📏</span> Height
                </span>
                <span className="font-semibold text-white text-lg">{profile.height} cm</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
