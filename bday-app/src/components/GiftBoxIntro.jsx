import { useState, useEffect } from 'react'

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
      className={`fixed inset-0 z-[200] flex flex-col items-center justify-center transition-opacity duration-700 ${
        opening ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ background: '#1a1a14' }}
    >
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(circle, #f5ce53 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }}></div>

      {/* Title above box */}
      <p className={`font-label text-[11px] uppercase tracking-[0.5em] text-[#828177] mb-8 transition-all duration-700 ${
        opening ? 'opacity-0 -translate-y-4' : 'opacity-100'
      }`}>
        A Gift for You
      </p>

      {/* Box lid — top-down view */}
      <div className={`relative w-72 h-72 md:w-[22rem] md:h-[22rem] transition-all duration-1000 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        opening ? 'scale-[1.8] opacity-0 rotate-6' : 'scale-100 opacity-100 rotate-0'
      }`}>
        {/* Lid surface */}
        <div className="absolute inset-0 bg-[#f6f4ea] shadow-[0_0_80px_rgba(245,206,83,0.15)]">
          {/* Inner border detail */}
          <div className="absolute inset-5 md:inset-6 border border-[#e0ddd0]"></div>
          {/* Center text */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
            <span className="font-body text-lg italic text-[#c5c2b5] select-none">para ti</span>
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
            <div className="relative w-20 h-20 md:w-24 md:h-24 transition-transform duration-200 group-hover:scale-110 group-active:scale-90">
              {/* Left loop */}
              <div className="absolute top-1 left-0 w-10 md:w-12 h-8 md:h-10 rounded-[50%] border-[3px] border-[#d4a917] bg-gradient-to-br from-[#f5ce53] to-[#c9a420] rotate-[-30deg] origin-right"></div>
              {/* Right loop */}
              <div className="absolute top-1 right-0 w-10 md:w-12 h-8 md:h-10 rounded-[50%] border-[3px] border-[#d4a917] bg-gradient-to-bl from-[#f5ce53] to-[#c9a420] rotate-[30deg] origin-left"></div>
              {/* Center knot */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 rounded-full bg-gradient-to-br from-[#f5ce53] to-[#b89518] shadow-lg z-10 border-2 border-[#d4a917]"></div>
              {/* Tail left */}
              <div className="absolute bottom-0 left-2 md:left-3 w-3 h-6 md:h-7 bg-gradient-to-b from-[#e6bc3f] to-[#c9a420] rotate-[-15deg] origin-top" style={{ clipPath: 'polygon(30% 0, 70% 0, 100% 100%, 0 80%)' }}></div>
              {/* Tail right */}
              <div className="absolute bottom-0 right-2 md:right-3 w-3 h-6 md:h-7 bg-gradient-to-b from-[#e6bc3f] to-[#c9a420] rotate-[15deg] origin-top" style={{ clipPath: 'polygon(30% 0, 70% 0, 100% 80%, 0 100%)' }}></div>
            </div>
          </div>
        )}
        {!ribbons.bow && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
            <div className="w-20 h-20 md:w-24 md:h-24 animate-[popAway_0.4s_ease-in_forwards]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 md:w-7 md:h-7 rounded-full bg-gradient-to-br from-[#f5ce53] to-[#b89518]"></div>
            </div>
          </div>
        )}
      </div>

      {/* Instruction */}
      <p className={`font-body text-base italic text-[#6b6a60] mt-10 transition-all duration-700 ${
        opening ? 'opacity-0 translate-y-4' : 'opacity-100'
      }`}>
        {remaining === 3 && 'Tap each ribbon to unwrap...'}
        {remaining === 2 && 'Keep going...'}
        {remaining === 1 && 'One more...'}
        {remaining === 0 && ''}
      </p>

      {/* Remaining counter */}
      <div className={`flex gap-2 mt-6 transition-all duration-500 ${
        opening ? 'opacity-0' : 'opacity-100'
      }`}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              i < remaining ? 'bg-[#f5ce53]' : 'bg-[#383830]'
            }`}
          ></div>
        ))}
      </div>

      <style>{`
        @keyframes slideRight {
          to { transform: translateX(110%) translateY(-50%); opacity: 0; }
        }
        @keyframes slideDown {
          to { transform: translateY(110%) translateX(-50%); opacity: 0; }
        }
        @keyframes popAway {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.3); opacity: 0.5; }
          100% { transform: scale(0); opacity: 0; }
        }
        @keyframes ribbonAppearH {
          from { transform: translateY(-50%) scaleX(0); opacity: 0; }
          to { transform: translateY(-50%) scaleX(1); opacity: 1; }
        }
        @keyframes ribbonAppearV {
          from { transform: translateX(-50%) scaleY(0); opacity: 0; }
          to { transform: translateX(-50%) scaleY(1); opacity: 1; }
        }
        @keyframes bowAppear {
          from { transform: translate(-50%, -50%) scale(0) rotate(-90deg); opacity: 0; }
          to { transform: translate(-50%, -50%) scale(1) rotate(0deg); opacity: 1; }
        }
      `}</style>
    </div>
  )
}
