import { create } from 'zustand'
import { supabase } from '@/lib/supabase'

export const useStoryStore = create((set) => ({
  stories: [],
  currentStory: null,
  panels: [],
  loading: false,

  fetchStories: async (status = 'published') => {
    set({ loading: true })
    const { data, error } = await supabase
      .from('stories')
      .select('*')
      .eq('status', status)
      .order('published_at', { ascending: false })

    if (!error) set({ stories: data })
    set({ loading: false })
  },

  fetchStoryBySlug: async (slug) => {
    set({ loading: true })
    const { data: story } = await supabase
      .from('stories')
      .select('*')
      .eq('slug', slug)
      .single()

    if (story) {
      const { data: panels } = await supabase
        .from('story_panels')
        .select('*')
        .eq('story_id', story.id)
        .order('episode', { ascending: true })
        .order('order', { ascending: true })

      set({ currentStory: story, panels: panels || [] })
    }
    set({ loading: false })
  },

  createStory: async (storyData) => {
    const { data, error } = await supabase.from('stories').insert(storyData).select().single()
    if (error) throw error
    set((state) => ({ stories: [data, ...state.stories] }))
    return data
  },

  updateStory: async (id, updates) => {
    const { data, error } = await supabase
      .from('stories')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    set((state) => ({
      stories: state.stories.map((s) => (s.id === id ? data : s)),
      currentStory: state.currentStory?.id === id ? data : state.currentStory,
    }))
    return data
  },

  deleteStory: async (id) => {
    const { error } = await supabase.from('stories').delete().eq('id', id)
    if (error) throw error
    set((state) => ({ stories: state.stories.filter((s) => s.id !== id) }))
  },
}))
