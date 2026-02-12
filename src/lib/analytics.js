import { supabase } from './supabase'

export function detectReferrerSource() {
  const params = new URLSearchParams(window.location.search)
  const utm = params.get('utm_source')?.toLowerCase()
  if (utm) {
    if (utm.includes('tiktok')) return 'tiktok'
    if (utm.includes('facebook') || utm.includes('fb')) return 'facebook'
    if (utm.includes('whatsapp') || utm.includes('wa')) return 'whatsapp'
    return 'other'
  }

  const ref = document.referrer.toLowerCase()
  if (ref.includes('tiktok')) return 'tiktok'
  if (ref.includes('facebook') || ref.includes('fb.com')) return 'facebook'
  if (ref.includes('whatsapp')) return 'whatsapp'
  if (!ref) return 'direct'
  return 'other'
}

export function getSessionId() {
  let sessionId = sessionStorage.getItem('lrd_session')
  if (!sessionId) {
    sessionId = crypto.randomUUID()
    sessionStorage.setItem('lrd_session', sessionId)
  }
  return sessionId
}

export async function trackPageView({ pageType, storyId = null, questionId = null }) {
  const sessionId = getSessionId()
  const source = detectReferrerSource()
  const today = new Date().toISOString().split('T')[0]

  await supabase.from('page_views').insert({
    page_type: pageType,
    story_id: storyId,
    question_id: questionId,
    session_id: sessionId,
    referrer_source: source,
    date: today,
  })
}
