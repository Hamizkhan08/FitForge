import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useAuthStore = create((set, get) => ({
  user: null,
  session: null,
  loading: true,
  
  // Initialize auth state
  initialize: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      set({ session, user: session?.user ?? null, loading: false })
      
      // Listen for auth changes
      supabase.auth.onAuthStateChange((_event, session) => {
        set({ session, user: session?.user ?? null })
      })
    } catch (error) {
      console.error('Error initializing auth:', error)
      set({ loading: false })
    }
  },
  
  // Sign up
  signUp: async (email, password, userData = {}) => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: userData
        }
      })
      
      if (error) throw error
      
      // Create user profile
      if (data.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            username: userData.username || email.split('@')[0],
            weight_kg: userData.weight_kg || null,
            height_cm: userData.height_cm || null,
            age: userData.age || null,
            gender: userData.gender || null
          })
        
        if (profileError) throw profileError
      }
      
      set({ session: data.session, user: data.user })
      return { data, error: null }
    } catch (error) {
      return { data: null, error: error.message }
    }
  },
  
  // Sign in
  signIn: async (email, password) => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })
      
      if (error) throw error
      set({ session: data.session, user: data.user })
      return { data, error: null }
    } catch (error) {
      return { data: null, error: error.message }
    }
  },
  
  // Sign out
  signOut: async () => {
    try {
      const { error } = await supabase.auth.signOut()
      if (error) throw error
      set({ session: null, user: null })
      return { error: null }
    } catch (error) {
      return { error: error.message }
    }
  },
  
  // Update profile
  updateProfile: async (updates) => {
    try {
      const user = get().user
      if (!user) throw new Error('No user logged in')
      
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', user.id)
      
      if (error) throw error
      return { error: null }
    } catch (error) {
      return { error: error.message }
    }
  }
}))
