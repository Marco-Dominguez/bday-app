import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Outlet, useLocation } from 'react-router-dom'
import { SessionProvider } from './context/SessionContext'
import { DiscoveryProvider, useDiscovery } from './context/DiscoveryContext'
import GiftBoxIntro from './components/GiftBoxIntro'
import HomePage from './pages/HomePage'
import PortfolioPage from './pages/PortfolioPage'
import CakePage from './pages/CakePage'
import VinylPage from './pages/VinylPage'
import LetterPage from './pages/LetterPage'
import GiftsPage from './pages/GiftsPage'
import GiftRevealPage from './pages/GiftRevealPage'
import PijamadaPage from './pages/PijamadaPage'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

function SessionLayout() {
  return (
    <SessionProvider>
      <DiscoveryProvider>
        <AppShell />
      </DiscoveryProvider>
    </SessionProvider>
  )
}

function AppShell() {
  const { unwrapped, handleUnwrap, loading } = useDiscovery()

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent animate-spin"></div>
      </div>
    )
  }

  return (
    <>
      {!unwrapped && <GiftBoxIntro onComplete={handleUnwrap} />}
      <ScrollToTop />
      <Outlet />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/:sessionId/*" element={<SessionLayout />}>
          <Route index element={<HomePage />} />
          <Route path="portfolio" element={<PortfolioPage />} />
          <Route path="cake" element={<CakePage />} />
          <Route path="vinyl" element={<VinylPage />} />
          <Route path="letter" element={<LetterPage />} />
          <Route path="gifts" element={<GiftsPage />} />
          <Route path="gift-reveal" element={<GiftRevealPage />} />
          <Route path="pijamada" element={<PijamadaPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
