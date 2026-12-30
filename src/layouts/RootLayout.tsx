import { Outlet } from 'react-router-dom'
import { Header } from './Header'
import { Footer } from './Footer'
import { WelcomeModal } from '@/components/WelcomeModal'
import { useScrollToTop } from '@/hooks/useScrollToTop'
import { useReveal } from '@/hooks/useReveal'

export function RootLayout() {
  useScrollToTop()
  useReveal()
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WelcomeModal />
    </div>
  )
}
