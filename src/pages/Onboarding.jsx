import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Weight, Ruler, Target, Zap, Clock, Calendar } from 'lucide-react'

export default function Onboarding() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    name: '',
    age: '',
    gender: '',
    
    // Step 2: Body Metrics
    weight: '',
    height: '',
    
    // Step 3: Target & Goals
    targetMuscles: [], // Changed to array for multiple selections
    fitnessLevel: '',
    
    // Step 4: Commitment
    intensity: '',
    timePerSession: '',
    daysPerWeek: ''
  })
  
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value })
  }
  
  const handleMuscleToggle = (muscle) => {
    if (muscle === 'Full Body') {
      // If Full Body is selected, ONLY store 'Full Body' (not individual parts)
      if (formData.targetMuscles.includes('Full Body')) {
        setFormData({ ...formData, targetMuscles: [] })
      } else {
        setFormData({ 
          ...formData, 
          targetMuscles: ['Full Body'] // Only Full Body, not individual parts
        })
      }
    } else {
      // Toggle individual muscle
      if (formData.targetMuscles.includes(muscle)) {
        setFormData({ 
          ...formData, 
          targetMuscles: formData.targetMuscles.filter(m => m !== muscle && m !== 'Full Body')
        })
      } else {
        // Deselect Full Body if selecting individual parts
        const newMuscles = formData.targetMuscles.filter(m => m !== 'Full Body')
        newMuscles.push(muscle)
        setFormData({ ...formData, targetMuscles: newMuscles })
      }
    }
  }
  
  const canProceedStep1 = () => {
    return formData.name && formData.age && formData.gender
  }
  
  const canProceedStep2 = () => {
    return formData.weight && formData.height
  }
  
  const canProceedStep3 = () => {
    return formData.targetMuscles.length > 0 && formData.fitnessLevel
  }
  
  const canProceedStep4 = () => {
    return formData.intensity && formData.timePerSession && formData.daysPerWeek
  }
  
  const nextStep = () => {
    if (step < 4) {
      // Validate current step
      if (step === 1 && !canProceedStep1()) {
        alert('Please fill in all fields (Name, Age, and Gender)')
        return
      }
      if (step === 2 && !canProceedStep2()) {
        alert('Please fill in all fields (Weight and Height)')
        return
      }
      if (step === 3 && !canProceedStep3()) {
        alert('Please select at least one muscle group and your fitness level')
        return
      }
      setStep(step + 1)
    }
  }
  
  const prevStep = () => {
    if (step > 1) setStep(step - 1)
  }
  
  const handleSubmit = () => {
    console.log('Form Data:', formData)
    console.log('Target Muscles:', formData.targetMuscles)
    
    const exercises = {
      'Abs': ['Crunches', 'Plank', 'Russian Twists', 'Leg Raises', 'Bicycle Crunches', 'Mountain Climbers', 'Flutter Kicks', 'Sit-ups'],
      'Chest': ['Push-ups', 'Wide Push-ups', 'Diamond Push-ups', 'Decline Push-ups', 'Chest Dips', 'Pike Push-ups', 'Archer Push-ups'],
      'Arms': ['Tricep Dips', 'Arm Circles', 'Diamond Push-ups', 'Plank to Down Dog', 'Bicep Curls (bodyweight)', 'Tricep Push-ups'],
      'Legs': ['Squats', 'Lunges', 'Bulgarian Split Squats', 'Calf Raises', 'Jump Squats', 'Wall Sit', 'Side Lunges', 'Glute Bridges'],
      'Shoulders': ['Pike Push-ups', 'Arm Raises', 'Shoulder Taps', 'Wall Walks', 'Plank to Down Dog', 'Rotator Cuff Exercises']
    }
    
    const repsMap = {
      'Beginner': { sets: 2, reps: 10, rest: 60, timePerSet: 30 },
      'Intermediate': { sets: 3, reps: 15, rest: 45, timePerSet: 45 },
      'Advanced': { sets: 4, reps: 20, rest: 30, timePerSet: 60 }
    }
    
    const emojiMap = {
      'Abs': '🔥',
      'Chest': '🦾',
      'Arms': '💪',
      'Legs': '🦵',
      'Shoulders': '🏋️'
    }
    
    const reps = repsMap[formData.fitnessLevel] || repsMap['Beginner']
    const totalWorkoutTime = parseInt(formData.timePerSession) * 60
    
    console.log('Total Workout Time (seconds):', totalWorkoutTime)
    console.log('Reps Config:', reps)
    
    const calculateExercises = (muscleGroup, availableTime) => {
      const timePerExercise = reps.timePerSet * reps.sets
      const maxExercises = Math.floor(availableTime / timePerExercise)
      
      // Don't force minimum - respect the time constraint
      // But ensure at least 1 exercise
      const numExercises = Math.max(1, Math.min(maxExercises, exercises[muscleGroup]?.length || 5))
      
      console.log(`${muscleGroup}: ${availableTime}s available, ${timePerExercise}s per exercise = ${numExercises} exercises`)
      
      return (exercises[muscleGroup] || []).slice(0, numExercises).map((exercise, index) => ({
        id: index + 1,
        name: exercise,
        muscleGroup: muscleGroup,
        sets: reps.sets,
        reps: reps.reps,
        rest: reps.rest,
        duration: reps.timePerSet
      }))
    }
    
    let plans = []
    
    // Check if Full Body is selected
    if (formData.targetMuscles.includes('Full Body')) {
      console.log('Creating Full Body plan...')
      // Create ONE combined plan with exercises from all body parts
      const bodyParts = ['Abs', 'Chest', 'Arms', 'Legs', 'Shoulders']
      const timePerPart = totalWorkoutTime / bodyParts.length
      
      let allExercises = []
      bodyParts.forEach(part => {
        const partExercises = calculateExercises(part, timePerPart)
        allExercises = allExercises.concat(partExercises)
      })
      
      // Re-index exercises
      allExercises = allExercises.map((ex, idx) => ({ ...ex, id: idx + 1 }))
      
      const actualDuration = allExercises.length * reps.timePerSet * reps.sets
      const totalDurationWithRest = actualDuration + (allExercises.length * reps.sets - 1) * reps.rest
      
      plans.push({
        targetMuscle: 'Full Body',
        fitnessLevel: formData.fitnessLevel,
        timePerSession: parseInt(formData.timePerSession),
        actualWorkoutTime: Math.ceil(actualDuration / 60),
        totalTimeWithRest: Math.ceil(totalDurationWithRest / 60),
        daysPerWeek: formData.daysPerWeek,
        emoji: '💪',
        exercises: allExercises
      })
      
      console.log('Full Body plan created:', plans[0])
    } else {
      console.log('Creating individual muscle plans...')
      // Create separate plans for each selected muscle group
      const muscleGroups = formData.targetMuscles
      
      plans = muscleGroups.map(muscle => {
        const workoutExercises = calculateExercises(muscle, totalWorkoutTime)
        const actualDuration = workoutExercises.length * reps.timePerSet * reps.sets
        const totalDurationWithRest = actualDuration + (workoutExercises.length * reps.sets - 1) * reps.rest
        
        return {
          targetMuscle: muscle,
          fitnessLevel: formData.fitnessLevel,
          timePerSession: parseInt(formData.timePerSession),
          actualWorkoutTime: Math.ceil(actualDuration / 60),
          totalTimeWithRest: Math.ceil(totalDurationWithRest / 60),
          daysPerWeek: formData.daysPerWeek,
          emoji: emojiMap[muscle] || '💪',
          exercises: workoutExercises
        }
      })
      
      console.log(`Created ${plans.length} individual plans`)
    }
    
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(formData))
    
    // REPLACE existing plans with new ones (don't append)
    localStorage.setItem('workoutPlans', JSON.stringify(plans))
    
    console.log('Plans saved to localStorage:', plans)
    
    // Navigate to workout plans page
    navigate('/workout-plans')
  }
  
  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white font-medium">Step {step} of 4</span>
            <span className="text-white/80 text-sm">{Math.round((step / 4) * 100)}% Complete</span>
          </div>
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <div 
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>
        
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="card animate-slide-up">
            <div className="text-center mb-6">
              <User className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h2 className="text-3xl font-heading font-bold mb-2">Let's Get Started!</h2>
              <p className="text-gray-600 dark:text-gray-400">Tell us a bit about yourself</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="input"
                  placeholder="Enter your name"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Age *</label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  className="input"
                  placeholder="Enter your age"
                  min="13"
                  max="100"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Gender *</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Male', 'Female'].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => handleChange('gender', gender)}
                      className={`py-3 px-4 rounded-lg border-2 transition-all ${
                        formData.gender === gender
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Step 2: Body Metrics */}
        {step === 2 && (
          <div className="card animate-slide-up">
            <div className="text-center mb-6">
              <Weight className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h2 className="text-3xl font-heading font-bold mb-2">Body Metrics</h2>
              <p className="text-gray-600 dark:text-gray-400">Help us personalize your workouts</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Weight (kg) *</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={formData.weight}
                  onChange={(e) => {
                    const value = e.target.value
                    if (value === '' || /^\d*\.?\d*$/.test(value)) {
                      handleChange('weight', value)
                    }
                  }}
                  className="input"
                  placeholder="Enter your weight (e.g., 70 or 70.5)"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Height (cm) *</label>
                <input
                  type="text"
                  inputMode="decimal"
                  value={formData.height}
                  onChange={(e) => {
                    const value = e.target.value
                    if (value === '' || /^\d*\.?\d*$/.test(value)) {
                      handleChange('height', value)
                    }
                  }}
                  className="input"
                  placeholder="Enter your height (e.g., 170 or 170.5)"
                />
              </div>
            </div>
          </div>
        )}
        
        {/* Step 3: Target & Goals */}
        {step === 3 && (
          <div className="card animate-slide-up">
            <div className="text-center mb-6">
              <Target className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h2 className="text-3xl font-heading font-bold mb-2">Your Fitness Goals</h2>
              <p className="text-gray-600 dark:text-gray-400">Select body parts to train (multiple allowed)</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Target Muscle Groups *</label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { value: 'Full Body', emoji: '💪' },
                    { value: 'Abs', emoji: '🔥' },
                    { value: 'Chest', emoji: '🦾' },
                    { value: 'Arms', emoji: '💪' },
                    { value: 'Legs', emoji: '🦵' },
                    { value: 'Shoulders', emoji: '🏋️' }
                  ].map((muscle) => (
                    <button
                      key={muscle.value}
                      onClick={() => handleMuscleToggle(muscle.value)}
                      className={`py-4 px-4 rounded-lg border-2 transition-all font-medium relative ${
                        formData.targetMuscles.includes(muscle.value)
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      {formData.targetMuscles.includes(muscle.value) && (
                        <span className="absolute top-2 right-2 text-primary-600">✓</span>
                      )}
                      <span className="text-2xl mr-2">{muscle.emoji}</span>
                      {muscle.value}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  💡 Select "Full Body" to auto-select all body parts
                </p>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-3">Fitness Level *</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                    <button
                      key={level}
                      onClick={() => handleChange('fitnessLevel', level)}
                      className={`py-3 px-4 rounded-lg border-2 transition-all ${
                        formData.fitnessLevel === level
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Step 4: Commitment */}
        {step === 4 && (
          <div className="card animate-slide-up">
            <div className="text-center mb-6">
              <Clock className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h2 className="text-3xl font-heading font-bold mb-2">Your Commitment</h2>
              <p className="text-gray-600 dark:text-gray-400">How much time can you dedicate?</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-3">Workout Intensity *</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Light', 'Moderate', 'Intense'].map((intensity) => (
                    <button
                      key={intensity}
                      onClick={() => handleChange('intensity', intensity)}
                      className={`py-3 px-4 rounded-lg border-2 transition-all ${
                        formData.intensity === intensity
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      {intensity}
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-3">Time Per Session *</label>
                <div className="grid grid-cols-4 gap-3">
                  {['10', '15', '20', '30'].map((time) => (
                    <button
                      key={time}
                      onClick={() => handleChange('timePerSession', time)}
                      className={`py-3 px-4 rounded-lg border-2 transition-all ${
                        formData.timePerSession === time
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      {time} min
                    </button>
                  ))}
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-3">Days Per Week *</label>
                <div className="grid grid-cols-4 gap-3">
                  {['3', '4', '5', '7'].map((days) => (
                    <button
                      key={days}
                      onClick={() => handleChange('daysPerWeek', days)}
                      className={`py-3 px-4 rounded-lg border-2 transition-all ${
                        formData.daysPerWeek === days
                          ? 'border-primary-600 bg-primary-50 dark:bg-primary-900/20 text-primary-600'
                          : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
                      }`}
                    >
                      {days} days
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Navigation Buttons */}
        <div className="flex gap-4 mt-6">
          {step > 1 && (
            <button onClick={prevStep} className="btn-secondary flex-1">
              Back
            </button>
          )}
          {step < 4 ? (
            <button onClick={nextStep} className="btn-primary flex-1">
              Next
            </button>
          ) : (
            <button 
              onClick={handleSubmit} 
              disabled={!canProceedStep4()}
              className={`flex-1 py-4 rounded-lg font-semibold transition-all ${
                canProceedStep4()
                  ? 'btn-primary'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Generate My Plan 🚀
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
