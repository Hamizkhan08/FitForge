import { supabase } from '../lib/supabase'

// Get all exercises
export const getAllExercises = async () => {
  try {
    const { data, error } = await supabase
      .from('exercises')
      .select('*')
      .order('name')
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get exercises by muscle group
export const getExercisesByMuscle = async (targetMuscle) => {
  try {
    const { data, error } = await supabase
      .from('exercises')
      .select('*')
      .eq('target_muscle', targetMuscle)
      .order('difficulty', { ascending: true })
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get exercises by difficulty
export const getExercisesByDifficulty = async (difficulty) => {
  try {
    const { data, error} = await supabase
      .from('exercises')
      .select('*')
      .eq('difficulty', difficulty)
      .order('target_muscle')
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Search exercises
export const searchExercises = async (query) => {
  try {
    const { data, error } = await supabase
      .from('exercises')
      .select('*')
      .or(`name.ilike.%${query}%,description.ilike.%${query}%`)
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}

// Get single exercise
export const getExercise = async (id) => {
  try {
    const { data, error } = await supabase
      .from('exercises')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return { data, error: null }
  } catch (error) {
    return { data: null, error: error.message }
  }
}
