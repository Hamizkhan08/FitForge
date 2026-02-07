import { supabase } from '../lib/supabase'

// Get all workout programs
export const getWorkoutPrograms = async () => {
  try {
    const { data, error } = await supabase
      .from('workout_programs')
      .select('*')
      .order('target_muscle')
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get programs by muscle group
export const getProgramsByMuscle = async (targetMuscle) => {
  try {
    const { data, error } = await supabase
      .from('workout_programs')
      .select('*')
      .eq('target_muscle', targetMuscle)
      .order('difficulty')
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get program details with all exercises
export const getProgramDetails = async (programId) => {
  try {
    // Get program
    const { data: program, error: programError } = await supabase
      .from('workout_programs')
      .select('*')
      .eq('id', programId)
      .single()
    
    if (programError) throw programError
    
    // Get program days with exercises
    const { data: days, error: daysError } = await supabase
      .from('workout_program_days')
      .select(`
        *,
        workout_exercises (
          *,
          exercises (*)
        )
      `)
      .eq('program_id', programId)
      .order('day_number')
    
    if (daysError) throw daysError
    
    return { data: { ...program, days }, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Log workout completion
export const logWorkout = async (workoutData) => {
  try {
    const { data, error } = await supabase
      .from('user_workouts')
      .insert(workoutData)
      .select()
      .single()
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Log individual exercises in a workout
export const logWorkoutExercises = async (exercises) => {
  try {
    const { data, error } = await supabase
      .from('user_workout_exercises')
      .insert(exercises)
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get user's workout history
export const getUserWorkouts = async (userId, limit = 10) => {
  try {
    const { data, error } = await supabase
      .from('user_workouts')
      .select(`
        *,
        workout_programs (name)
      `)
      .eq('user_id', userId)
      .order('workout_date', { ascending: false })
      .limit(limit)
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Create custom workout
export const createCustomWorkout = async (userId, exercises, name = 'Custom Workout') => {
  try {
    // Create workout entry
    const { data: workout, error: workoutError } = await supabase
      .from('user_workouts')
      .insert({
        user_id: userId,
        workout_date: new Date().toISOString().split('T')[0],
        duration_minutes: 0,
        calories_burned: 0,
        completed: false
      })
      .select()
      .single()
    
    if (workoutError) throw workoutError
    
    // Add exercises to workout
    const workoutExercises = exercises.map((exercise, index) => ({
      user_workout_id: workout.id,
      exercise_id: exercise.id,
      reps_completed: null,
      duration_completed_seconds: null,
      completed: false
    }))
    
    const { error: exercisesError } = await supabase
      .from('user_workout_exercises')
      .insert(workoutExercises)
    
    if (exercisesError) throw exercisesError
    
    return { data: workout, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}
