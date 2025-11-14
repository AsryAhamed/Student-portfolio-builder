import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const useAuthStore = create((set) => ({
  user: null,
  profile: null,
  loading: true,

  // Initialize auth state
  initialize: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single()
        
        set({ user: session.user, profile, loading: false })
      } else {
        set({ user: null, profile: null, loading: false })
      }
    } catch (error) {
      console.error('Error initializing auth:', error)
      set({ loading: false })
    }
  },

// Sign up
signUp: async (email, password, username, fullName) => {
  try {
    // Check if username already exists
    const { data: existingUser } = await supabase
      .from('profiles')
      .select('username')
      .eq('username', username)
      .single()

    if (existingUser) {
      throw new Error('Username already taken')
    }

    // Sign up user
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username: username,
          full_name: fullName,
        },
        emailRedirectTo: window.location.origin,
      }
    })

    if (error) throw error

    // Wait a bit for trigger to complete
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Check if profile was created
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single()

    // If profile doesn't exist, create it manually
    if (profileError || !profile) {
      const { error: insertError } = await supabase
        .from('profiles')
        .insert({
          id: data.user.id,
          username: username,
          full_name: fullName,
          bio: '',
          avatar: ''
        })

      if (insertError) throw insertError
    }

    return data
  } catch (error) {
    console.error('Signup error:', error)
    throw error
  }
},

  // Sign in
  signIn: async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single()

    set({ user: data.user, profile })
    return data
  },

  // Sign out
  signOut: async () => {
    await supabase.auth.signOut()
    set({ user: null, profile: null })
  },

  // Update profile
  updateProfile: async (updates) => {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', useAuthStore.getState().user.id)
      .select()
      .single()

    if (error) throw error
    set({ profile: data })
    return data
  },
}))