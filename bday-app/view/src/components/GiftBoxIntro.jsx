import { useState, useEffect } from 'react'
import t from '../locales/es.json'

export default function GiftBoxIntro({ onComplete }) {
  // 3 elements: horizontal ribbon, vertical ribbon, bow
  const [ribbons, setRibbons] = useState({ horizontal: true, vertical: true, bow: true })
  const [opening, setOpening] = useState(false)
  const [done, setDone] = useState(false)

  const remaining = Object.values(ribbons).filter(Boolean).length

  useEffect(() => {
    if (remaining === 0 && !opening) {
      // Small pause before the lid opens
      const t1 = setTimeout(() => setOpening(true), 400)
      const t2 = setTimeout(() => {
        setDone(true)
        onComplete()
      }, 1600)
      return () => { clearTimeout(t1); clearTimeout(t2) }
    }
  }, [remaining, opening, onComplete])

  const remove = (key) => {
    setRibbons(prev => ({ ...prev, [key]: false }))
  }

  if (done) return null

  return (
    <div
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#1a1a14] transition-opacity duration-700 ${opening ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #f5ce53 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }}></div>

      {/* Title above box */}
      <p className={`font-label text-[11px] uppercase tracking-[0.5em] text-outline mb-8 transition-all duration-700 ${opening ? 'opacity-0 -translate-y-4' : 'opacity-100'
        }`}>
        {t.giftBoxIntro.title}
      </p>

      {/* Box lid — top-down view */}
      <div className={`relative w-72 h-72 md:w-[22rem] md:h-[22rem] transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] ${opening ? 'scale-[1.8] opacity-0 rotate-6' : 'scale-100 opacity-100 rotate-0'
        }`}>
        {/* Lid surface */}
        <div className="absolute inset-0 bg-surface-container shadow-[0_0_80px_rgba(245,206,83,0.15)]">
          {/* Inner border detail */}
          <div className="absolute inset-5 md:inset-6 border border-outline-variant"></div>
          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <span className="font-body text-lg italic text-outline-variant select-none">{t.giftBoxIntro.centerText}</span>
          </div>
        </div>

        {/* Horizontal ribbon — slides right when tapped */}
        {ribbons.horizontal && (
          <div
            onClick={() => remove('horizontal')}
            className="absolute top-1/2 left-0 w-full h-10 md:h-12 -translate-y-1/2 z-10 cursor-pointer group animate-[ribbonAppearH_0.6s_ease-out_0.3s_both]"
          >
            <div className="w-full h-full gold-leaf-gradient shadow-md transition-transform duration-200 group-hover:scale-y-110 group-active:scale-y-90">
              {/* Ribbon edge details */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/20"></div>
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-black/10"></div>
            </div>
          </div>
        )}
        {!ribbons.horizontal && (
          <div className="absolute top-1/2 left-0 w-full h-10 md:h-12 -translate-y-1/2 z-10 pointer-events-none">
            <div className="w-full h-full gold-leaf-gradient shadow-md animate-[slideRight_0.5s_ease-in_forwards]"></div>
          </div>
        )}

        {/* Vertical ribbon — slides down when tapped */}
        {ribbons.vertical && (
          <div
            onClick={() => remove('vertical')}
            className="absolute left-1/2 top-0 w-10 md:w-12 h-full -translate-x-1/2 z-10 cursor-pointer group animate-[ribbonAppearV_0.6s_ease-out_0.5s_both]"
          >
            <div className="w-full h-full gold-leaf-gradient shadow-md transition-transform duration-200 group-hover:scale-x-110 group-active:scale-x-90">
              <div className="absolute inset-y-0 left-0 w-[1px] bg-white/20"></div>
              <div className="absolute inset-y-0 right-0 w-[1px] bg-black/10"></div>
            </div>
          </div>
        )}
        {!ribbons.vertical && (
          <div className="absolute left-1/2 top-0 w-10 md:w-12 h-full -translate-x-1/2 z-10 pointer-events-none">
            <div className="w-full h-full gold-leaf-gradient shadow-md animate-[slideDown_0.5s_ease-in_forwards]"></div>
          </div>
        )}

        {/* Bow — center, pops away when tapped */}
        {ribbons.bow && (
          <div
            onClick={() => remove('bow')}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer group animate-[bowAppear_0.5s_ease-out_0.7s_both]"
          >
            <div className="relative w-36 h-36 md:w-44 md:h-44 transition-transform duration-200 group-hover:scale-110 group-active:scale-90">
              <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
                {/* Colas - Capa trasera, integradas y puntiagudas */}
                <path d="M 60,55 L 40,55 L 20,105 L 35,90 L 50,110 L 60,55 Z" fill="#E6B800" />
                <path d="M 60,55 L 80,55 L 100,105 L 85,90 L 70,110 L 60,55 Z" fill="#E6B800" />

                {/* Lazos - Unificados en el centro */}
                <path d="M 60 45 C 60 15, 10 15, 10 45 C 10 75, 60 75, 60 45 Z" fill="#FFE066" />
                <path d="M 60 45 C 60 15, 110 15, 110 45 C 110 75, 60 75, 60 45 Z" fill="#FFE066" />

                {/* Nudo Central - Capa frontal */}
                <rect x="46" y="28" width="28" height="34" rx="8" ry="8" fill="#FFCC00" />
              </svg>

            </div>
          </div>
        )}
        {!ribbons.bow && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <div className="w-36 h-36 md:w-44 md:h-44 animate-[popAway_0.4s_ease-in_forwards]">
              <svg viewBox="0 0 120 120" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <rect x="46" y="28" width="28" height="34" rx="8" ry="8" fill="#FFCC00" />
              </svg>
            </div>
          </div>
        )}
      </div>

      {/* Instruction */}
      <p className={`font-body text-base italic text-on-surface-variant mt-10 transition-all duration-700 ${opening ? 'opacity-0 translate-y-4' : 'opacity-100'
        }`}>
        {remaining === 3 && t.giftBoxIntro.instructions['3']}
        {remaining === 2 && t.giftBoxIntro.instructions['2']}
        {remaining === 1 && t.giftBoxIntro.instructions['1']}
        {remaining === 0 && ''}
      </p>

      {/* Remaining counter */}
      <div className={`flex gap-2 mt-6 transition-all duration-500 ${opening ? 'opacity-0' : 'opacity-100'
        }`}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${i < remaining ? 'bg-primary-container' : 'bg-on-background'
              }`}
          ></div>
        ))}
      </div>

    </div>
  )
}
