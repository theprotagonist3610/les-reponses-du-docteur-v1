import { create } from 'zustand'
import { supabase } from '@/lib/supabase'
import { detectReferrerSource, getSessionId } from '@/lib/analytics'

export const useQuestionStore = create((set, get) => ({
  question: null,
  options: [],
  responses: [],
  hasAnswered: false,
  loading: false,

  fetchQuestionByStory: async (storyId) => {
    set({ loading: true })
    const { data: question } = await supabase
      .from('questions')
      .select('*')
      .eq('story_id', storyId)
      .eq('is_active', true)
      .single()

    if (question) {
      const { data: options } = await supabase
        .from('question_options')
        .select('*')
        .eq('question_id', question.id)
        .order('order', { ascending: true })

      set({ question, options: options || [] })

      const sessionId = getSessionId()
      const { data: existing } = await supabase
        .from('responses')
        .select('id')
        .eq('question_id', question.id)
        .eq('session_id', sessionId)
        .limit(1)

      if (existing?.length) set({ hasAnswered: true })
    }
    set({ loading: false })
  },

  submitResponse: async ({ questionId, selectedOptionId = null, openAnswer = null, visitorId = null }) => {
    const sessionId = getSessionId()
    const source = detectReferrerSource()

    const { error } = await supabase.from('responses').insert({
      question_id: questionId,
      visitor_id: visitorId,
      selected_option_id: selectedOptionId,
      open_answer: openAnswer,
      session_id: sessionId,
      referrer_source: source,
      user_agent: navigator.userAgent,
    })

    if (error) throw error
    set({ hasAnswered: true })
  },

  fetchResponses: async (questionId) => {
    const { data } = await supabase
      .from('responses')
      .select('*, question_options(option_text)')
      .eq('question_id', questionId)

    set({ responses: data || [] })
  },
}))
