import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Play, Pause, SkipForward, X, Check } from 'lucide-react'

export default function WorkoutSession() {
  const navigate = useNavigate()
  const [workoutPlan, setWorkoutPlan] = useState(null)
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [currentSet, setCurrentSet] = useState(1)
  const [isResting, setIsResting] = useState(false)
  const [timer, setTimer] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [completedExercises, setCompletedExercises] = useState([])
  const [exerciseTimer, setExerciseTimer] = useState(30) // 30 seconds per set
  const [isExercising, setIsExercising] = useState(false)
  
  useEffect(() => {
    console.log('=== WorkoutSession useEffect START ===')
    
    // Try to load from workoutPlans array first (new way)
    const planIndex = parseInt(localStorage.getItem('activePlanIndex') || '0')
    const plans = JSON.parse(localStorage.getItem('workoutPlans') || '[]')
    
    console.log('Active Plan Index:', planIndex)
    console.log('Workout Plans:', plans)
    console.log('Plans Length:', plans.length)
    
    if (plans.length > 0 && plans[planIndex]) {
      // New way: load from workoutPlans array
      const plan = plans[planIndex]
      console.log('✅ Loading from workoutPlans array:', plan)
      console.log('Plan exercises:', plan.exercises)
      setWorkoutPlan({ exercises: plan.exercises })
      setTimer(plan.exercises[0]?.rest || 60)
      console.log('✅ Workout plan set successfully')
      return
    }
    
    console.log('⚠️ No plans found in workoutPlans array, trying userProfile fallback...')
    
    // Fallback to old way: generate from userProfile
    const profile = localStorage.getItem('userProfile')
    console.log('User Profile:', profile)
    
    if (!profile) {
      console.log('❌ No userProfile found, redirecting to /')
      navigate('/')
      return
    }
    
    const parsedProfile = JSON.parse(profile)
    console.log('Parsed Profile:', parsedProfile)
    console.log('Generating workout plan from profile...')
    generateWorkoutPlan(parsedProfile)
    console.log('=== WorkoutSession useEffect END ===')
  }, [navigate])
  
  const generateWorkoutPlan = (profile) => {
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
    
    // Handle both old (string) and new (array) targetMuscle format
    const targetMuscle = Array.isArray(profile.targetMuscles) 
      ? profile.targetMuscles[0] 
      : profile.targetMuscle || 'Full Body'
    
    const targetExercises = exercises[targetMuscle] || exercises['Full Body']
    const reps = repsMap[profile.fitnessLevel] || repsMap['Beginner']
    
    const plan = {
      exercises: targetExercises.slice(0, 5).map((exercise, index) => ({
        id: index + 1,
        name: exercise,
        sets: reps.sets,
        reps: reps.reps,
        rest: reps.rest
      }))
    }
    
    setWorkoutPlan(plan)
    setTimer(reps.rest)
  }
  
  
  // Rest timer countdown
  useEffect(() => {
    if (isPaused || !workoutPlan) return
    
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    } else if (isResting) {
      // Rest period ended
      const currentExercise = workoutPlan.exercises[currentExerciseIndex]
      
      if (currentSet < currentExercise.sets) {
        // More sets remaining, start next set
        setIsResting(false)
        setCurrentSet(prev => prev + 1)
        setExerciseTimer(30)
        setIsExercising(false)
      } else {
        // All sets complete, move to next exercise
        setIsResting(false)
        setCurrentExerciseIndex(prev => prev + 1)
        setCurrentSet(1)
        setExerciseTimer(30)
        setIsExercising(false)
      }
    }
  }, [timer, isPaused, isResting, workoutPlan, currentExerciseIndex, currentSet])
  
  
  // Exercise timer countdown
  useEffect(() => {
    if (isPaused || !isExercising) return
    
    if (exerciseTimer > 0) {
      const interval = setInterval(() => {
        setExerciseTimer(prev => prev - 1)
      }, 1000)
      return () => clearInterval(interval)
    } else {
      // Exercise time ended, auto-complete
      handleCompleteExercise()
    }
  }, [exerciseTimer, isPaused, isExercising])
  
  const handleStartExercise = () => {
    setIsExercising(true)
    setExerciseTimer(30) // 30 seconds per exercise
  }
  
  const handleCompleteExercise = () => {
    const currentExercise = workoutPlan.exercises[currentExerciseIndex]
    setIsExercising(false)
    
    if (currentSet < currentExercise.sets) {
      // More sets remaining, start rest period for next set
      setIsResting(true)
      setTimer(currentExercise.rest)
    } else {
      // All sets complete
      setCompletedExercises([...completedExercises, currentExercise.id])
      
      if (currentExerciseIndex < workoutPlan.exercises.length - 1) {
        // Move to next exercise
        setIsResting(true)
        setTimer(currentExercise.rest)
      } else {
        // Workout complete
        navigate('/dashboard')
      }
    }
  }
  
  const handleSkip = () => {
    setIsExercising(false)
    const currentExercise = workoutPlan.exercises[currentExerciseIndex]
    
    if (currentSet < currentExercise.sets) {
      // Skip to next set
      setCurrentSet(prev => prev + 1)
      setExerciseTimer(30)
      setIsResting(false)
    } else if (currentExerciseIndex < workoutPlan.exercises.length - 1) {
      // Skip to next exercise
      setIsResting(false)
      setCurrentExerciseIndex(prev => prev + 1)
      setCurrentSet(1)
      setTimer(0)
      setExerciseTimer(30)
    } else {
      navigate('/dashboard')
    }
  }
  
  if (!workoutPlan || !workoutPlan.exercises || workoutPlan.exercises.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading workout...</p>
        </div>
      </div>
    )
  }
  
  // Ensure currentExerciseIndex is within bounds
  const safeIndex = Math.min(currentExerciseIndex, workoutPlan.exercises.length - 1)
  const currentExercise = workoutPlan.exercises[safeIndex]
  
  // If still no exercise, something is very wrong - redirect
  if (!currentExercise) {
    navigate('/workout-plans')
    return null
  }
  
  const progress = ((safeIndex + 1) / workoutPlan.exercises.length) * 100
  
  if (isResting) {
    const currentExercise = workoutPlan.exercises[currentExerciseIndex]
    const isNextSet = currentSet < currentExercise.sets
    
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
        <div className="card max-w-md w-full text-center">
          <h2 className="text-3xl font-heading font-bold mb-4">Rest Time! 😌</h2>
          <div className="mb-6">
            <div className="text-8xl font-bold text-primary-600 mb-2">{timer}</div>
            <p className="text-gray-600 dark:text-gray-400">seconds remaining</p>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
            {isNextSet 
              ? `Next: ${currentExercise.name} - Set ${currentSet + 1}/${currentExercise.sets}`
              : `Next: ${workoutPlan.exercises[currentExerciseIndex + 1]?.name || 'Workout Complete!'}`
            }
          </p>
          <button onClick={() => setTimer(0)} className="btn-secondary w-full">
            Skip Rest
          </button>
        </div>
      </div>
    )
  }
  
  return (
    <div className="min-h-screen bg-black">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/20 via-black to-red-900/10"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-900/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse-slow"></div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Progress Bar */}
        <div className="bg-gradient-to-r from-red-600 to-pink-600 h-3">
          <div 
            className="bg-gradient-to-r from-pink-400 to-white h-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-heading font-bold">
              Exercise {currentExerciseIndex + 1} of {workoutPlan.exercises.length}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              {completedExercises.length} completed
            </p>
          </div>
          <Link to="/dashboard" className="btn-ghost text-red-600">
            <X className="w-6 h-6" />
          </Link>
        </div>
        
        {/* Exercise Card */}
        <div className="card mb-6">
          <div className="text-center mb-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
              {currentExercise.id || (safeIndex + 1)}
            </div>
            <h2 className="text-4xl font-heading font-bold mb-2">{currentExercise.name}</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Set {currentSet} of {currentExercise.sets} • {currentExercise.reps} reps
            </p>
          </div>
          
          {/* Exercise Animation Placeholder */}
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 dark:from-primary-900/20 dark:to-accent-900/20 rounded-xl h-64 flex flex-col items-center justify-center mb-6">
            {isExercising ? (
              <>
                <div className="text-8xl font-bold text-primary-600 mb-2">{exerciseTimer}</div>
                <p className="text-xl text-gray-600 dark:text-gray-400">seconds remaining</p>
              </>
            ) : (
              <>
                <p className="text-6xl mb-4">💪</p>
                <button onClick={handleStartExercise} className="btn-primary px-8 py-3 text-lg">
                  ▶️ Start Exercise
                </button>
              </>
            )}
          </div>
          
          {/* Instructions */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 mb-6">
            <h3 className="font-semibold mb-2">Instructions:</h3>
            <ul className="text-sm space-y-1 text-gray-700 dark:text-gray-300">
              <li>• Maintain proper form throughout the exercise</li>
              <li>• Breathe steadily - exhale on exertion</li>
              <li>• Rest {currentExercise.rest} seconds between sets</li>
              <li>• Stop if you feel any pain</li>
            </ul>
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={handleSkip}
            className="btn-secondary py-4 flex items-center justify-center gap-2"
          >
            <SkipForward className="w-5 h-5" />
            Skip
          </button>
          <button 
            onClick={handleCompleteExercise}
            disabled={!isExercising}
            className={`py-4 flex items-center justify-center gap-2 ${
              isExercising 
                ? 'btn-primary' 
                : 'bg-gray-300 text-gray-500 cursor-not-allowed rounded-lg'
            }`}
          >
            <Check className="w-5 h-5" />
            Complete
          </button>
        </div>
      </div>
    </div>
  )
}
