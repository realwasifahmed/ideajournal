import { create } from 'zustand'
import api from '../lib/api'

function filterIdeas(ideas, filters) {
  return ideas.filter((idea) => {
    if (filters.status && filters.status !== 'all' && idea.status !== filters.status) {
      return false
    }
    if (filters.category && filters.category !== 'all' && idea.category !== filters.category) {
      return false
    }
    if (filters.search) {
      const term = filters.search.toLowerCase()
      if (!idea.title.toLowerCase().includes(term)) {
        return false
      }
    }
    return true
  })
}

function calculateStats(ideas) {
  return {
    total: ideas.length,
    active: ideas.filter((i) => i.status === 'active').length,
    researching: ideas.filter((i) => i.status === 'researching').length,
    dropped: ideas.filter((i) => i.status === 'dropped').length,
    paused: ideas.filter((i) => i.status === 'paused').length,
  }
}

const useIdeaStore = create((set, get) => ({
  ideas: [],
  currentIdea: null,
  updates: [],
  stats: { total: 0, active: 0, researching: 0, dropped: 0, paused: 0 },
  filters: { status: 'all', category: 'all', search: '' },
  isLoading: false,
  error: null,

  fetchIdeas: async () => {
    set({ isLoading: true, error: null })
    try {
      const { filters } = get()
      const params = new URLSearchParams()
      if (filters.status && filters.status !== 'all') params.append('status', filters.status)
      if (filters.category && filters.category !== 'all') params.append('category', filters.category)
      if (filters.search) params.append('search', filters.search)

      const { data } = await api.get(`/ideas?${params.toString()}`)
      set({ ideas: data.ideas, isLoading: false })
      get().recalculateStats(data.ideas)
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to fetch ideas',
        isLoading: false,
      })
    }
  },

  fetchIdea: async (slug) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.get(`/ideas/${slug}`)
      set({ currentIdea: data.idea, isLoading: false })
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to fetch idea',
        isLoading: false,
      })
    }
  },

  createIdea: async (formData) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post('/ideas', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      set((state) => ({
        ideas: [data.idea, ...state.ideas],
        isLoading: false,
      }))
      get().recalculateStats()
      return data.idea
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to create idea',
        isLoading: false,
      })
      throw err
    }
  },

  updateIdea: async (id, formData) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.put(`/ideas/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      set((state) => ({
        ideas: state.ideas.map((i) => (i._id === id ? data.idea : i)),
        currentIdea: state.currentIdea?._id === id ? data.idea : state.currentIdea,
        isLoading: false,
      }))
      get().recalculateStats()
      return data.idea
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to update idea',
        isLoading: false,
      })
      throw err
    }
  },

  dropIdea: async (id, dropReason) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post(`/ideas/${id}/drop`, { dropReason })
      set((state) => ({
        ideas: state.ideas.map((i) => (i._id === id ? data.idea : i)),
        currentIdea: state.currentIdea?._id === id ? data.idea : state.currentIdea,
        isLoading: false,
      }))
      get().recalculateStats()
      // Also add the system update to local updates array
      if (data.systemUpdate) {
        set((state) => ({
          updates: [data.systemUpdate, ...state.updates],
        }))
      }
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to archive idea',
        isLoading: false,
      })
    }
  },

  undropIdea: async (id, reviveReason) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post(`/ideas/${id}/undrop`, { reviveReason })
      set((state) => ({
        ideas: state.ideas.map((i) => (i._id === id ? data.idea : i)),
        currentIdea: state.currentIdea?._id === id ? data.idea : state.currentIdea,
        isLoading: false,
      }))
      get().recalculateStats()
      // Also add the system update to local updates array
      if (data.systemUpdate) {
        set((state) => ({
          updates: [data.systemUpdate, ...state.updates],
        }))
      }
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to revive idea',
        isLoading: false,
      })
    }
  },

  deleteIdea: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await api.delete(`/ideas/${id}`)
      set((state) => ({
        ideas: state.ideas.filter((i) => i._id !== id),
        currentIdea: state.currentIdea?._id === id ? null : state.currentIdea,
        isLoading: false,
      }))
      get().recalculateStats()
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to delete idea',
        isLoading: false,
      })
    }
  },

  fetchUpdates: async (ideaId) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.get(`/ideas/${ideaId}/updates`)
      set({ updates: data.updates, isLoading: false })
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to fetch updates',
        isLoading: false,
      })
    }
  },

  createUpdate: async (ideaId, formData) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.post(`/ideas/${ideaId}/updates`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      set((state) => ({
        updates: [data.update, ...state.updates],
        isLoading: false,
      }))
      return data.update
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to create update',
        isLoading: false,
      })
      throw err
    }
  },

  updateUpdate: async (id, formData) => {
    set({ isLoading: true, error: null })
    try {
      const { data } = await api.put(`/updates/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      set((state) => ({
        updates: state.updates.map((u) => (u._id === id ? data.update : u)),
        isLoading: false,
      }))
      return data.update
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to update',
        isLoading: false,
      })
      throw err
    }
  },

  deleteUpdate: async (id) => {
    set({ isLoading: true, error: null })
    try {
      await api.delete(`/updates/${id}`)
      set((state) => ({
        updates: state.updates.filter((u) => u._id !== id),
        isLoading: false,
      }))
    } catch (err) {
      set({
        error: err.response?.data?.error || err.message || 'Failed to delete update',
        isLoading: false,
      })
    }
  },

  setFilters: (newFilters) => {
    set((state) => ({ filters: { ...state.filters, ...newFilters } }))
    get().fetchIdeas()
  },

  recalculateStats: (ideasOverride) => {
    const ideas = ideasOverride || get().ideas
    set({
      stats: {
        total: ideas.length,
        active: ideas.filter((i) => i.status === 'active').length,
        researching: ideas.filter((i) => i.status === 'researching').length,
        dropped: ideas.filter((i) => i.status === 'dropped').length,
        paused: ideas.filter((i) => i.status === 'paused').length,
      },
    })
  },

  clearError: () => set({ error: null }),
}))

export default useIdeaStore
