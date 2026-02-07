import { supabase } from '../lib/supabase'

// Get user's progress on a program
export const getUserProgress = async (userId, programId) => {
  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('program_id', programId)
      .eq('is_active', true)
      .single()
    
    if (error && error.code !== 'PGRST116') throw error // PGRST116 = no rows
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Start a new program
export const startProgram = async (userId, programId) => {
  try {
    // Deactivate any existing active programs
    await supabase
      .from('user_progress')
      .update({ is_active: false })
      .eq('user_id', userId)
      .eq('is_active', true)
    
    // Create new progress entry
    const { data, error } = await supabase
      .from('user_progress')
      .insert({
        user_id: userId,
        program_id: programId,
        current_day: 1,
        started_at: new Date().toISOString().split('T')[0],
        is_active: true
      })
      .select()
      .single()
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Update progress day
export const updateProgressDay = async (progressId, newDay) => {
  try {
    const { data, error } = await supabase
      .from('user_progress')
      .update({ current_day: newDay })
      .eq('id', progressId)
      .select()
      .single()
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Complete a program
export const completeProgram = async (progressId) => {
  try {
    const { data, error } = await supabase
      .from('user_progress')
      .update({
        completed_at: new Date().toISOString().split('T')[0],
        is_active: false
      })
      .eq('id', progressId)
      .select()
      .single()
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get workout calendar data (last 30 days)
export const getWorkoutCalendar = async (userId, days = 30) => {
  try {
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)
    
    const { data, error } = await supabase
      .from('user_workouts')
      .select('workout_date, completed, calories_burned')
      .eq('user_id', userId)
      .gte('workout_date', startDate.toISOString().split('T')[0])
      .order('workout_date', { ascending: false })
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Calculate workout streak
export const calculateStreak = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('user_workouts')
      .select('workout_date')
      .eq('user_id', userId)
      .eq('completed', true)
      .order('workout_date', { ascending: false })
    
    if (error) throw error
    
    if (!data || data.length === 0) return { data: 0, error: null }
    
    let streak = 0
    let currentDate = new Date()
    currentDate.setHours(0, 0, 0, 0)
    
    for (let workout of data) {
      const workoutDate = new Date(workout.workout_date)
      workoutDate.setHours(0, 0, 0, 0)
      
      const dayDiff = Math.floor((currentDate - workoutDate) / (1000 * 60 * 60 * 24))
      
      if (dayDiff === streak) {
        streak++
      } else if (dayDiff > streak) {
        break
      }
    }
    
    return { data: streak, error: null }
  } catch (error) {
    return { data: 0, error: error.message }
  }
}

// Get workout statistics
export const getWorkoutStats = async (userId) => {
  try {
    const { data, error } = await supabase
      .from('user_workouts')
      .select('duration_minutes, calories_burned')
      .eq('user_id', userId)
      .eq('completed', true)
    
    if (error) throw error
    
    const stats = {
      totalWorkouts: data.length,
      totalMinutes: data.reduce((sum, w) => sum + (w.duration_minutes || 0), 0),
      totalCalories: data.reduce((sum, w) => sum + (w.calories_burned || 0), 0)
    }
    
    return { data: stats, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Log weight entry
export const logWeight = async (userId, weightKg) => {
  try {
    const { data, error } = await supabase
      .from('weight_logs')
      .insert({
        user_id: userId,
        weight_kg: weightKg,
        log_date: new Date().toISOString().split('T')[0]
      })
      .select()
      .single()
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get weight history
export const getWeightHistory = async (userId, limit = 30) => {
  try {
    const { data, error } = await supabase
      .from('weight_logs')
      .select('*')
      .eq('user_id', userId)
      .order('log_date', { ascending: false })
      .limit(limit)
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}
