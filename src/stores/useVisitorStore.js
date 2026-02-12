import { create } from 'zustand'
import { supabase } from '@/lib/supabase'
import { getVisitorProfile, saveVisitorProfile } from '@/lib/cookies'

export const useVisitorStore = create((set, get) => ({
  visitor: null,
  showProfileModal: false,

  initialize: () => {
    const profile = getVisitorProfile()
    if (profile) {
      set({ visitor: profile, showProfileModal: false })
    } else {
      set({ showProfileModal: true })
    }
  },

  saveProfile: async ({ pseudo, whatsapp, age, city }) => {
    let visitor = get().visitor
    let cookieId = visitor?.cookieId

    if (!cookieId) {
      cookieId = crypto.randomUUID()
      const { data } = await supabase
        .from('visitors')
        .insert({ cookie_id: cookieId, pseudo, whatsapp, age, city })
        .select()
        .single()
      visitor = { ...data, cookieId }
    } else {
      await supabase
        .from('visitors')
        .update({ pseudo, whatsapp, age, city, updated_at: new Date().toISOString() })
        .eq('cookie_id', cookieId)
      visitor = { ...visitor, pseudo, whatsapp, age, city }
    }

    saveVisitorProfile(visitor)
    set({ visitor, showProfileModal: false })
  },

  skipProfile: () => {
    const cookieId = crypto.randomUUID()
    const visitor = { cookieId }
    saveVisitorProfile(visitor)
    set({ visitor, showProfileModal: false })
  },
}))
