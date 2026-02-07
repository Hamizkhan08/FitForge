import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Calendar, Dumbbell, Clock, Zap, Target, TrendingUp } from 'lucide-react'

export default function WorkoutPlan() {
  const navigate = useNavigate()
  const [userProfile, setUserProfile] = useState(null)
  const [workoutPlan, setWorkoutPlan] = useState(null)
  
  useEffect(() => {
    // Get user profile from localStorage
    const profile = localStorage.getItem('userProfile')
    if (!profile) {
      navigate('/')
      return
    }
    
    const parsedProfile = JSON.parse(profile)
    setUserProfile(parsedProfile)
    
    // Generate workout plan based on profile
    generateWorkoutPlan(parsedProfile)
  },  [navigate])
  
  const generateWorkoutPlan = (profile) => {
    // Simple workout plan generation logic
    const exercises = {
      'Full Body': ['Push-ups', 'Squats', 'Plank', 'Lunges', 'Mountain Climbers'],
      'Abs': ['Crunches', 'Plank', 'Russian Twists', 'Leg Raises', 'Bicycle Crunches'],
      'Chest': ['Push-ups', 'Wide Push-ups', 'Diamond Push-ups', 'Decline Push-ups', 'Chest Dips'],
      'Arms': ['Push-ups', 'Tricep Dips', 'Arm Circles', 'Plank to Down Dog', 'Diamond Push-ups'],
      'Legs': ['Squats', 'Lunges', 'Bulgarian Split Squats', 'Calf Raises', 'Jump Squats'],
      'Shoulders': ['Pike Push-ups', 'Arm Raises', 'Shoulder Taps', 'Wall Walks', 'Plank to Down Dog']
    }
    
    const repsMap = {
      'Beginner': { sets: 2, reps: 10, rest: 60 },
      'Intermediate': { sets: 3, reps: 15, rest: 45 },
      'Advanced': { sets: 4, reps: 20, rest: 30 }
    }
    
    const targetExercises = exercises[profile.targetMuscle] || exercises['Full Body']
    const reps = repsMap[profile.fitnessLevel] || repsMap['Beginner']
    
    const plan = {
      name: `${profile.targetMuscle} - ${profile.fitnessLevel} Plan`,
      duration: `${profile.timePerSession} minutes`,
      frequency: `${profile.daysPerWeek} days/week`,
      exercises: targetExercises.slice(0, 5).map((exercise, index) => ({
        id: index + 1,
        name: exercise,
        sets: reps.sets,
        reps: reps.reps,
        rest: reps.rest
      }))
    }
    
    setWorkoutPlan(plan)
  }
  
  if (!userProfile || !workoutPlan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your personalized plan...</p>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="gradient-primary py-8 px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl font-heading font-bold mb-2">🎉 Your Personalized Plan is Ready!</h1>
          <p className="text-white/90 text-lg">Let's crush your fitness goals together</p>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Summary */}
        <div className="card mb-8">
          <h2 className="text-2xl font-heading font-bold mb-4">Your Profile</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8 text-primary-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Target</p>
                <p className="font-semibold">{userProfile.targetMuscle}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-orange-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Level</p>
                <p className="font-semibold">{userProfile.fitnessLevel}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-purple-600" />
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Time</p>
                <p className="font-semibold">{userProfile.timePerSession} min/session</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Workout Plan */}
        <div className="card mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-heading font-bold">{workoutPlan.name}</h2>
            <div className="badge bg-primary-100 text-primary-700">
              {workoutPlan.frequency}
            </div>
          </div>
          
          <div className="space-y-4">
            {workoutPlan.exercises.map((exercise) => (
              <div key={exercise.id} className="card-compact border-l-4 border-primary-600">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/20 flex items-center justify-center font-bold text-primary-600">
                      {exercise.id}
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">{exercise.name}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {exercise.sets} sets × {exercise.reps} reps
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 dark:text-gray-400">Rest</p>
                    <p className="font-semibold">{exercise.rest}s</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            to="/workout-session"
            className="btn-primary flex-1 py-4 text-lg text-center"
          >
            🚀 Start Workout Now
          </Link>
          <button 
            onClick={() => navigate('/')}
            className="btn-secondary flex-1 py-4 text-lg"
          >
            ⚙️ Modify Plan
          </button>
        </div>
        
        {/* Tips */}
        <div className="card mt-8 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 border-2 border-primary-200">
          <h3 className="font-semibold mb-2 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            Pro Tips
          </h3>
          <ul className="text-sm space-y-2 text-gray-700 dark:text-gray-300">
            <li>• Warm up for 5 minutes before starting</li>
            <li>• Focus on proper form over speed</li>
            <li>• Stay hydrated throughout your workout</li>
            <li>• Rest for {workoutPlan.exercises[0].rest} seconds between sets</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
