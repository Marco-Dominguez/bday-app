import { useState } from 'react'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import { useRequireDiscovery } from '../context/DiscoveryContext'

export default function GiftRevealPage() {
  useRequireDiscovery()
  const [revealed, setRevealed] = useState(false)
  const [shaking, setShaking] = useState(false)

  const handleReveal = () => {
    if (revealed) return
    setShaking(true)
    setTimeout(() => {
      setShaking(false)
      setRevealed(true)
    }, 600)
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SideNavBar />
      <main className="flex-1 flex items-center justify-center p-8 md:p-12">
        <div className="text-center max-w-2xl w-full">
          <h1 className="font-headline text-6xl md:text-7xl lg:text-9xl italic mb-8 md:mb-12">Abrir Regalo</h1>

          {!revealed ? (
            <div
              onClick={handleReveal}
              className={`bg-surface-container-lowest w-72 md:w-80 h-80 md:h-96 shadow-2xl border-[6px] border-double border-surface-container-high flex flex-col items-center justify-center p-10 cursor-pointer hover:-translate-y-2 transition-transform mx-auto ${
                shaking ? 'animate-[shake_0.6s_ease-in-out]' : ''
              }`}
            >
              <span className="material-symbols-outlined text-5xl mb-6 text-primary">redeem</span>
              <p className="font-headline text-2xl md:text-3xl italic">Tap to Reveal</p>
              <p className="font-body text-sm text-outline mt-3">Something special awaits...</p>
            </div>
          ) : (
            <div className="space-y-8 animate-[fadeUp_0.8s_ease-out]">
              <p className="font-script text-4xl md:text-5xl text-primary mb-12">Felicidades!</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-xl mx-auto">
                <div className="bg-surface-container-lowest p-8 shadow-xl animate-[fadeUp_0.6s_ease-out_0.2s_both]">
                  <span className="material-symbols-outlined text-3xl text-primary mb-4 block">movie</span>
                  <h2 className="font-headline text-2xl font-black mb-2">CINEPHILE PASS</h2>
                  <p className="font-body italic text-sm text-on-surface-variant">Válido para cualquier función en el Cine Orpheum.</p>
                </div>
                <div className="bg-primary-container p-8 shadow-xl animate-[fadeUp_0.6s_ease-out_0.4s_both]">
                  <div className="font-headline text-5xl font-black text-primary leading-none">$50</div>
                  <div className="font-body text-base font-bold text-on-primary-container italic mt-2">Digital Credit</div>
                  <p className="font-body text-sm text-on-primary-container/70 mt-2">Para lo que quieras.</p>
                </div>
              </div>

              <p className="font-body text-lg text-on-surface-variant italic mt-8 animate-[fadeUp_0.6s_ease-out_0.6s_both]">
                Con todo el cariño del mundo.
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          15% { transform: translateX(-8px) rotate(-2deg); }
          30% { transform: translateX(8px) rotate(2deg); }
          45% { transform: translateX(-6px) rotate(-1deg); }
          60% { transform: translateX(6px) rotate(1deg); }
          75% { transform: translateX(-3px) rotate(-0.5deg); }
          90% { transform: translateX(3px) rotate(0.5deg); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
