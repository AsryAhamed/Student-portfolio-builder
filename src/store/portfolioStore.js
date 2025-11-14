import { create } from 'zustand'
import { supabase } from '../lib/supabase'

export const usePortfolioStore = create((set, get) => ({
  portfolio: null,
  loading: false,
  template: 'modern',

  // Fetch user's portfolio
  fetchPortfolio: async (userId) => {
    set({ loading: true })
    try {
      const { data, error } = await supabase
        .from('portfolios')
        .select('*')
        .eq('user_id', userId)
        .single()

      if (error && error.code !== 'PGRST116') throw error

      // If no portfolio exists, create default one
      if (!data) {
        const { data: newPortfolio } = await supabase
          .from('portfolios')
          .insert({
            user_id: userId,
            template: 'modern',
            about: '',
            education: [],
            skills: [],
            projects: [],
            achievements: [],
            contact: {}
          })
          .select()
          .single()

        set({ portfolio: newPortfolio, loading: false })
      } else {
        set({ portfolio: data, loading: false })
      }
    } catch (error) {
      console.error('Error fetching portfolio:', error)
      set({ loading: false })
    }
  },

// Fetch portfolio by username (for public view)
fetchPortfolioByUsername: async (username) => {
  set({ loading: true })
  try {
    // Get profile
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('username', username)
      .single()

    if (profileError) throw profileError

    // Get portfolio
    const { data: portfolio, error: portfolioError } = await supabase
      .from('portfolios')
      .select('*')
      .eq('user_id', profile.id)
      .single()

    // Portfolio might not exist, that's OK
    if (portfolioError && portfolioError.code !== 'PGRST116') {
      console.error('Portfolio error:', portfolioError)
    }

    set({ 
      portfolio: portfolio || null, 
      loading: false 
    })

    return {
      ...profile,
      portfolios: portfolio ? [portfolio] : []
    }
  } catch (error) {
    console.error('Error:', error)
    set({ loading: false })
    throw error
  }
},

  // Update portfolio
  updatePortfolio: async (updates) => {
    const portfolio = get().portfolio
    
    const { data, error } = await supabase
      .from('portfolios')
      .update(updates)
      .eq('id', portfolio.id)
      .select()
      .single()

    if (error) throw error
    set({ portfolio: data })
    return data
  },

  // Update specific field
  updateField: async (field, value) => {
    return get().updatePortfolio({ [field]: value })
  },

  // Change template
  changeTemplate: async (template) => {
    await get().updatePortfolio({ template })
    set({ template })
  },

  // Local state updates (for real-time preview)
  setLocalPortfolio: (updates) => {
    set((state) => ({
      portfolio: { ...state.portfolio, ...updates }
    }))
  },
}))