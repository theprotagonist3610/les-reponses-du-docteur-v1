import { Outlet } from 'react-router-dom'
import Navbar from '@/components/navbars/Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pt-20 max-lg:pt-18">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
