import { useState, useEffect } from 'react'

const DESKTOP_MIN = 1024

export default function useBreakpoint() {
  const [width, setWidth] = useState(window.innerWidth)

  useEffect(() => {
    const handle = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handle)
    screen.orientation?.addEventListener('change', handle)
    return () => {
      window.removeEventListener('resize', handle)
      screen.orientation?.removeEventListener('change', handle)
    }
  }, [])

  return {
    isMobile: width < DESKTOP_MIN,
    isDesktop: width >= DESKTOP_MIN,
  }
}
