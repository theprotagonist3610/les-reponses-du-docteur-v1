import Cookies from 'js-cookie'

const VISITOR_COOKIE = 'lrd_visitor'
const COOKIE_EXPIRY = 365

export function getVisitorProfile() {
  const raw = Cookies.get(VISITOR_COOKIE)
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function saveVisitorProfile(profile) {
  Cookies.set(VISITOR_COOKIE, JSON.stringify(profile), {
    expires: COOKIE_EXPIRY,
    sameSite: 'Lax',
  })
}

export function clearVisitorProfile() {
  Cookies.remove(VISITOR_COOKIE)
}

export function getCookieId() {
  const profile = getVisitorProfile()
  return profile?.cookieId || null
}
