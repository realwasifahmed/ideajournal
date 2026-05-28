import { create } from 'zustand'
import api from '../lib/api'

const useAuthStore = create((set, get) => ({
  user: null,
  token: localStorage.getItem('token') || null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('token', data.token)
      set({
        token: data.token,
        user: data.user,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Login failed',
        isLoading: false,
      })
    }
  },

  register: async (email, password) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post('/auth/register', { email, password })
      localStorage.setItem('token', data.token)
      set({
        token: data.token,
        user: data.user,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Registration failed',
        isLoading: false,
      })
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    })
  },

  fetchMe: async () => {
    const token = get().token
    if (!token) {
      set({ isLoading: false })
      return
    }

    set({ isLoading: true })
    try {
      const { data } = await api.get('/auth/me')
      set({
        user: data.user,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch {
      localStorage.removeItem('token')
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      })
    }
  },

  updateProfile: async (formData) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.put('/auth/me', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      set({
        user: data.user,
        isLoading: false,
      })
      return data.user
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to update profile',
        isLoading: false,
      })
      throw err
    }
  },

  // Onboarding — get last seen step for a tour (-1 means not started)
  getOnboardingStep: (tourId) => {
    const user = get().user
    if (!user || !user.onboarding) return -1
    return user.onboarding[tourId] ?? -1
  },

  // Check if tour is fully completed (last step index equals total steps - 1)
  isTourCompleted: (tourId, totalSteps) => {
    const step = get().getOnboardingStep(tourId)
    return step >= totalSteps - 1
  },

  // Save onboarding step progress to backend (background sync, no optimistic update)
  saveOnboardingStep: async (tourId, stepIndex) => {
    try {
      await api.post('/auth/onboarding', { tourId, stepIndex })
    } catch {
      // Silently fail — localStorage is the source of truth
    }
  },

  clearError: () => set({ error: null }),
}))

export default useAuthStore
