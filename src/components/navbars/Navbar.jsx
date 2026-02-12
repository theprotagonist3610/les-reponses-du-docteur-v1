import useBreakpoint from '@/hooks/useBreakpoint'
import DesktopNavBar from './DesktopNavBar'
import MobileNavBar from './MobileNavBar'

export default function Navbar() {
  const { isDesktop } = useBreakpoint()
  return isDesktop ? <DesktopNavBar /> : <MobileNavBar />
}
