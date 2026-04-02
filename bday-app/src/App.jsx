import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { DiscoveryProvider } from './context/DiscoveryContext'
import GiftBoxIntro from './components/GiftBoxIntro'
import HomePage from './pages/HomePage'
import PortfolioPage from './pages/PortfolioPage'
import CakePage from './pages/CakePage'
import VinylPage from './pages/VinylPage'
import LetterPage from './pages/LetterPage'
import GiftsPage from './pages/GiftsPage'
import GiftRevealPage from './pages/GiftRevealPage'

export default function App() {
  const [unwrapped, setUnwrapped] = useState(() => {
    try {
      return localStorage.getItem('curator-unwrapped') === 'true'
    } catch {
      return false
    }
  })

  const handleUnwrap = () => {
    localStorage.setItem('curator-unwrapped', 'true')
    setUnwrapped(true)
  }

  return (
    <DiscoveryProvider>
      <BrowserRouter>
        {!unwrapped && <GiftBoxIntro onComplete={handleUnwrap} />}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/cake" element={<CakePage />} />
          <Route path="/vinyl" element={<VinylPage />} />
          <Route path="/letter" element={<LetterPage />} />
          <Route path="/gifts" element={<GiftsPage />} />
          <Route path="/gift-reveal" element={<GiftRevealPage />} />
        </Routes>
      </BrowserRouter>
    </DiscoveryProvider>
  )
}
