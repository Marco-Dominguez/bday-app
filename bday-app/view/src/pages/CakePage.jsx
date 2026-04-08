import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import { useRequireDiscovery, useDiscovery } from '../context/DiscoveryContext'
import { useSession } from '../context/SessionContext'
import t from '../locales/es.json'

export default function CakePage() {
  useRequireDiscovery()
  const [litCandles, setLitCandles] = useState([true, true, true])
  const allBlown = litCandles.every(c => !c)

  const blowCandle = (index) => {
    if (!litCandles[index]) return
    setLitCandles(prev => {
      const next = [...prev]
      next[index] = false
      return next
    })
  }

  const relightAll = () => setLitCandles([true, true, true])
  const navigate = useNavigate()
  const { buildPath } = useSession()
  const { isDiscovered } = useDiscovery()
  const pijamadaDiscovered = isDiscovered('pijamada')

  return (
    <div className="flex flex-col min-h-screen">
      <SideNavBar />
      <main className="flex-1 w-full min-h-screen bg-surface px-4 pt-20 pb-8 md:p-12 lg:p-24">
        <div className="max-w-[900px] mx-auto text-center">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-7xl lg:text-9xl uppercase tracking-tighter text-on-surface mb-6 md:mb-12">{t.cakePage.title}</h1>

          <div className="bg-surface-container p-4 sm:p-6 md:p-8 lg:p-16 shadow-lg w-full max-w-[90vw] md:max-w-[50vw] mx-auto relative">
            {!allBlown && (
              <p className="font-script text-xl sm:text-2xl md:text-4xl text-secondary opacity-80 mb-6 md:mb-8">
                {t.cakePage.wish}
              </p>
            )}

            {allBlown && (
              <div className="mb-6 md:mb-8 animate-[fadeUp_0.6s_ease-out]">
                <p className="font-script text-2xl sm:text-3xl md:text-5xl text-primary mb-4">{t.cakePage.happy}</p>
                <p className="font-body text-sm md:text-lg text-on-surface-variant italic">{t.cakePage.wishesSent}</p>
              </div>
            )}

            {/* Cake */}
            <div className="flex flex-col items-center">
              {/* Candles */}
              <div className="flex justify-center items-end gap-6 sm:gap-8 md:gap-16 mb-0 relative z-10">
                {litCandles.map((lit, i) => (
                  <button
                    key={i}
                    onClick={() => blowCandle(i)}
                    className={`flex flex-col items-center group ${lit ? 'cursor-pointer' : 'cursor-default'}`}
                    aria-label={lit ? `${t.cakePage.candleAriaLit} ${i + 1}` : `${t.cakePage.candleAriaOut} ${i + 1}`}
                  >
                    {/* Flame */}
                    <div className={`w-3 h-5 sm:w-4 sm:h-7 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] mb-1 transition-all duration-500 ${
                      lit
                        ? 'bg-gradient-to-t from-primary via-[#f5ce53] to-[#fff3c4] shadow-[0_0_12px_4px_rgba(245,206,83,0.4)] scale-100 opacity-100 animate-[flicker_1.5s_ease-in-out_infinite]'
                        : 'scale-0 opacity-0'
                    }`}></div>
                    {/* Wick */}
                    <div className="w-[2px] h-2 sm:h-3 bg-on-surface/40"></div>
                    {/* Candle stick */}
                    <div className={`w-4 sm:w-5 h-14 sm:h-20 md:h-24 transition-colors duration-300 ${
                      ['bg-primary', 'bg-secondary', 'bg-tertiary'][i]
                    }`}></div>
                  </button>
                ))}
              </div>

              {/* Cake layers */}
              <div className="flex flex-col items-center -mt-1 w-full max-w-xs sm:max-w-sm md:max-w-none">
                <div className="w-48 sm:w-56 md:w-80 h-5 sm:h-6 bg-[#fff3c4] border-b-2 border-primary/20"></div>
                <div className="w-48 sm:w-56 md:w-80 h-12 sm:h-16 bg-surface-container-high border-x-2 border-b-2 border-outline-variant/20"></div>
                <div className="w-56 sm:w-64 md:w-[22rem] h-3 sm:h-4 bg-[#fff3c4] border-b-2 border-primary/20"></div>
                <div className="w-56 sm:w-64 md:w-[22rem] h-16 sm:h-20 bg-surface-container-highest border-x-2 border-b-2 border-outline-variant/20"></div>
                <div className="w-60 sm:w-72 md:w-[26rem] h-3 bg-surface-container-lowest shadow-md border border-outline-variant/10"></div>
              </div>
            </div>

            {allBlown && (
              <div className="mt-8 md:mt-10 space-y-4 animate-[fadeUp_0.6s_ease-out_0.3s_both]">
                <button
                  onClick={relightAll}
                  className="font-label text-[12px] uppercase tracking-[0.2em] text-outline hover:text-on-background transition-colors underline underline-offset-4"
                >
                  {t.cakePage.relight}
                </button>
                <div className="block">
                  <button
                    onClick={() => {
                      if (pijamadaDiscovered) {
                        navigate(buildPath('/pijamada'), { state: { openStepper: true, startStep: 0 } })
                      } else {
                        navigate(buildPath('/'), { state: { discoverPijamada: true } })
                      }
                    }}
                    className="inline-block gold-leaf-gradient text-on-primary font-label text-[11px] sm:text-[12px] uppercase tracking-[0.2em] py-3 px-6 sm:py-4 sm:px-8 mt-4 font-bold hover:scale-[0.98] transition-transform"
                  >
                    {pijamadaDiscovered ? t.cakePage.chooseFlavor : t.cakePage.chooseCake}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
