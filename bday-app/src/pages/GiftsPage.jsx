import { useState } from 'react'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import { useRequireDiscovery } from '../context/DiscoveryContext'

// ─── Mini Calendar ────────────────────────────────────────────────────────────
function MiniCalendar({ onSelect, selected, dark = false }) {
  const today = new Date()
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1))
  const year = viewDate.getFullYear()
  const month = viewDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const monthName = viewDate.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })

  const days = []
  for (let i = 0; i < firstDay; i++) days.push(null)
  for (let d = 1; d <= daysInMonth; d++) days.push(d)

  const isSelected = (d) => selected && d &&
    selected.getFullYear() === year && selected.getMonth() === month && selected.getDate() === d

  const isPast = (d) => {
    if (!d) return false
    return new Date(year, month, d) < new Date(today.getFullYear(), today.getMonth(), today.getDate())
  }

  const text = dark ? 'text-surface-container' : 'text-on-background'
  const muted = dark ? 'text-surface-container/25' : 'text-outline/30'
  const hover = dark ? 'hover:bg-white/10' : 'hover:bg-outline/10'

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <button onClick={() => setViewDate(new Date(year, month - 1, 1))} className={`w-8 h-8 flex items-center justify-center ${hover} transition-colors`}>
          <span className={`material-symbols-outlined text-base ${text}`}>chevron_left</span>
        </button>
        <span className={`font-label text-[10px] uppercase tracking-widest capitalize ${text}`}>{monthName}</span>
        <button onClick={() => setViewDate(new Date(year, month + 1, 1))} className={`w-8 h-8 flex items-center justify-center ${hover} transition-colors`}>
          <span className={`material-symbols-outlined text-base ${text}`}>chevron_right</span>
        </button>
      </div>
      <div className="grid grid-cols-7 text-center">
        {['D','L','M','M','J','V','S'].map((d, i) => (
          <div key={i} className={`font-label text-[9px] uppercase ${muted} py-1`}>{d}</div>
        ))}
        {days.map((d, i) => (
          <button
            key={i}
            disabled={!d || isPast(d)}
            onClick={() => d && !isPast(d) && onSelect(new Date(year, month, d))}
            className={`aspect-square text-[11px] font-label transition-all ${
              !d ? '' :
              isSelected(d) ? 'bg-primary text-on-primary font-bold' :
              isPast(d) ? `${muted} cursor-not-allowed` :
              `${hover} ${text} cursor-pointer`
            }`}
          >
            {d || ''}
          </button>
        ))}
      </div>
    </div>
  )
}

const formatDate = (date) => {
  if (!date) return null
  return date.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })
}

// ─── Gift Wrap Overlay ────────────────────────────────────────────────────────
function GiftWrap({ number, children, span }) {
  const [wrapped, setWrapped] = useState(true)

  if (!wrapped) return children

  return (
    <div
      className={`${span} relative cursor-pointer group`}
      onClick={() => setWrapped(false)}
      role="button"
      tabIndex={0}
      aria-label={`Abrir regalo ${number}`}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setWrapped(false) } }}
    >
      <div className="relative overflow-hidden shadow-xl min-h-[320px] flex items-center justify-center bg-[#c9a420] group-hover:scale-[0.99] transition-transform duration-300">
        {/* Wrapping paper pattern */}
        <div className="absolute inset-0 opacity-[0.08]" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 12px, #fff 12px, #fff 13px), repeating-linear-gradient(-45deg, transparent, transparent 12px, #fff 12px, #fff 13px)',
        }}></div>
        {/* Horizontal ribbon */}
        <div className="absolute top-1/2 left-0 w-full h-6 -translate-y-1/2 gold-leaf-gradient opacity-60"></div>
        {/* Vertical ribbon */}
        <div className="absolute left-1/2 top-0 h-full w-6 -translate-x-1/2 gold-leaf-gradient opacity-60"></div>
        {/* Center seal */}
        <div className="relative z-10 w-20 h-20 rounded-full bg-on-background/80 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <span className="font-headline text-2xl font-black text-primary-container">{number}</span>
        </div>
        {/* Tap hint */}
        <div className="absolute bottom-4 inset-x-0 text-center">
          <span className="font-label text-[10px] uppercase tracking-widest text-white/60">Toca para abrir</span>
        </div>
      </div>
    </div>
  )
}

// ─── 1. Cine ──────────────────────────────────────────────────────────────────
// face: 'front' | 'cartelera' | 'calendar'
function CineCard() {
  const [face, setFace] = useState('front')
  const [flipped, setFlipped] = useState(false)
  const [date, setDate] = useState(null)

  const goToCartelera = () => {
    setFace('cartelera')
    setFlipped(true)
  }
  const goToCalendar = () => {
    setFace('calendar')
    // no extra flip — swap content on the same back face
  }
  const handleDatePick = (d) => {
    setDate(d)
    setFace('front')
    setFlipped(false)
  }
  const reset = () => {
    setDate(null)
    setFace('front')
    setFlipped(false)
  }

  const IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLO745YsSGgtnaQCZZAFa4Ad6jhQ-iodAfWUAoFtXFFejr0bUguLB0DAClztg8EGW_msSB911hR88DML3-VioWqIecPo7XKzPmGU77lGhai8H7DNhnbUBVnHz3OAju-3jUtsLiOM6nI-DDf-pl8cXQ9A7QRSwvic894VcEPbW5Hp1Kb2bBkxfUqABd48s9weAPGhwdbrV9G7CQzR8GzudNz5bnRENqM5VvNoO7yTJiXzMR899yGPPFKfXaEadBGvws_rqvhfEJwv46'

  return (
    <div className="lg:col-span-7 shadow-xl" style={{ perspective: '1200px' }}>
      <div
        className="relative w-full transition-all duration-700"
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)', minHeight: '480px' }}
      >

        {/* ── FRONT ── */}
        <div className="absolute inset-0 bg-surface-container-lowest flex flex-col" style={{ backfaceVisibility: 'hidden' }}>
          <div className="relative overflow-hidden">
            <div className="absolute -top-4 left-1/4 w-40 h-8 tape-overlay z-10"></div>
            <img src={IMAGE} alt="Cine" loading="lazy" className="w-full aspect-[16/10] object-cover" />
            <div className="absolute top-4 right-4 bg-on-background/70 px-3 py-1">
              <span className="font-label text-[10px] uppercase tracking-widest text-surface-container">Regalo 02</span>
            </div>
          </div>
          <div className="p-6 md:p-8 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-3">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline">Experiencia</span>
              <span className="material-symbols-outlined text-xl text-primary">movie</span>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight mb-2">Una Ida al Cine</h2>
            <p className="font-body text-base italic text-on-surface-variant leading-relaxed">
              La película que quieras, el día que elijas. Tú decides cuándo y qué ver.
            </p>

            <div className="mt-auto pt-6 border-t border-outline-variant/20">
              {!date ? (
                <button
                  onClick={goToCartelera}
                  className="w-full bg-on-background text-background font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:bg-primary transition-colors"
                >
                  Elegir fecha →
                </button>
              ) : (
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-0.5">Fecha confirmada</p>
                    <p className="font-headline text-base font-black capitalize text-primary">{formatDate(date)}</p>
                  </div>
                  <button onClick={() => { setDate(null); setFace('calendar'); setFlipped(true) }} className="font-label text-[9px] uppercase tracking-widest text-outline hover:text-on-background underline underline-offset-2 transition-colors shrink-0">
                    Cambiar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          className="absolute inset-0 bg-surface-container-lowest flex flex-col p-6 md:p-8"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {face === 'cartelera' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">Paso 1 de 2</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">Ver Cartelera</h3>
                </div>
                <span className="material-symbols-outlined text-2xl text-primary">local_movies</span>
              </div>
              <p className="font-body text-sm italic text-on-surface-variant mb-8 leading-relaxed">
                Revisa qué hay en cartelera antes de elegir tu fecha. Cuando estés lista, continúa.
              </p>
              <div className="flex flex-col gap-3 mt-auto">
                <a
                  href="cinepolis://"
                  onClick={e => {
                    e.preventDefault()
                    // Intenta abrir la app; si falla, abre web
                    const app = window.open('cinepolis://', '_blank')
                    setTimeout(() => {
                      if (!app || app.closed) window.open('https://cinepolis.com/cines/misiones', '_blank', 'noopener')
                    }, 500)
                  }}
                  className="flex items-center justify-between bg-surface-container px-5 py-4 min-h-[44px] border border-outline-variant/20 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <div>
                    <span className="font-label text-[11px] uppercase tracking-widest font-bold text-on-background block">Cinépolis Misiones</span>
                    <span className="font-body text-[11px] italic text-outline">Ver cartelera →</span>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-base">open_in_new</span>
                </a>
                <a
                  href="cinepolis://"
                  onClick={e => {
                    e.preventDefault()
                    const app = window.open('cinepolis://', '_blank')
                    setTimeout(() => {
                      if (!app || app.closed) window.open('https://cinepolis.com/cines/cine-2', '_blank', 'noopener')
                    }, 500)
                  }}
                  className="flex items-center justify-between bg-surface-container px-5 py-4 min-h-[44px] border border-outline-variant/20 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <div>
                    <span className="font-label text-[11px] uppercase tracking-widest font-bold text-on-background block">Cinépolis Cine 2</span>
                    <span className="font-body text-[11px] italic text-outline">Ver cartelera →</span>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-base">open_in_new</span>
                </a>
                <button
                  onClick={goToCalendar}
                  className="w-full bg-on-background text-background font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:bg-primary transition-colors mt-2"
                >
                  Continuar — elegir fecha →
                </button>
              </div>
            </div>
          )}

          {face === 'calendar' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">Paso 2 de 2</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">Elige tu Fecha</h3>
                </div>
                <button
                  onClick={() => setFace('cartelera')}
                  className="font-label text-[10px] uppercase tracking-widest text-outline hover:text-on-background transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span> Volver
                </button>
              </div>
              <div className="max-w-sm mx-auto w-full">
                <MiniCalendar onSelect={handleDatePick} selected={date} />
              </div>
              <p className="font-body text-[11px] italic text-outline/50 text-center mt-4">
                Al elegir una fecha se confirma automáticamente
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

// ─── 2. Cena ──────────────────────────────────────────────────────────────────
function CenaCard() {
  const [face, setFace] = useState('front') // 'front' | 'restaurant' | 'calendar'
  const [flipped, setFlipped] = useState(false)
  const [date, setDate] = useState(null)
  const [restaurant, setRestaurant] = useState('')

  const goToRestaurant = () => { setFace('restaurant'); setFlipped(true) }
  const goToCalendar = () => { if (restaurant.trim()) setFace('calendar') }
  const handleDatePick = (d) => { setDate(d); setFace('front'); setFlipped(false) }
  const reset = () => { setDate(null); setRestaurant(''); setFace('restaurant'); setFlipped(true) }

  const IMAGE = 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcLwO6AdXgw94Homy5uNIzToae1WSkO6iCxLmqmqVcHZVMrMzyrMHnpknDhAnnSCkQXSPrRGi5nUGUUOYVmk-cuXVvGr1t-Jyh3fRSohnrf5c6L1XW-53SlCJ8PyrtpcjNK6OoPQI9toCGeBDB7CnCsq1k0DsEDx0zDv1t0QgoG21PLCB2NC3oXfeu4jVAms3KMwKJ0RtYGdqEAddBxgpDIvWqGKUpHyu-jMQMddANZ_S1k8qV43-aE-qtmHKfT-bUQhZXvpp_DBWu'

  return (
    <div className="lg:col-span-7 shadow-xl" style={{ perspective: '1200px' }}>
      <div
        className="relative w-full transition-all duration-700"
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)', minHeight: '580px' }}
      >

        {/* ── FRONT ── */}
        <div className="absolute inset-0 bg-surface-container-lowest flex flex-col" style={{ backfaceVisibility: 'hidden' }}>
          <div className="relative overflow-hidden">
            <img src={IMAGE} alt="Restaurante" loading="lazy" className="w-full aspect-[16/10] object-cover" />
            <div className="absolute top-4 right-4 bg-on-background/70 px-3 py-1">
              <span className="font-label text-[10px] uppercase tracking-widest text-surface-container">Regalo 03</span>
            </div>
          </div>
          <div className="p-6 md:p-8 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-3">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline">Experiencia</span>
              <span className="material-symbols-outlined text-xl text-primary">restaurant</span>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight mb-2">Una Cena Especial</h2>
            <p className="font-body text-base italic text-on-surface-variant leading-relaxed">
              Elige el restaurante y la fecha. La noche es completamente tuya.
            </p>

            <div className="mt-auto pt-6 border-t border-outline-variant/20">
              {!date ? (
                <button
                  onClick={goToRestaurant}
                  className="w-full bg-on-background text-background font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:bg-primary transition-colors"
                >
                  Reservar cena →
                </button>
              ) : (
                <div className="p-5 bg-primary text-on-primary -mx-6 md:-mx-8 -mb-6 md:-mb-8">
                  <span className="material-symbols-outlined text-2xl mb-2 block">dinner_dining</span>
                  <p className="font-label text-[10px] uppercase tracking-widest opacity-80 mb-1">¡Reserva confirmada!</p>
                  <p className="font-headline text-xl font-black">{restaurant}</p>
                  <p className="font-label text-[11px] mt-1 opacity-80 capitalize">{formatDate(date)}</p>
                  <button onClick={reset} className="mt-3 font-label text-[9px] uppercase tracking-widest opacity-50 hover:opacity-100 underline underline-offset-2 transition-opacity">
                    Cambiar
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── BACK ── */}
        <div
          className="absolute inset-0 bg-surface-container-lowest flex flex-col p-6 md:p-8"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          {face === 'restaurant' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">Paso 1 de 2</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">¿A dónde quieres ir?</h3>
                </div>
                <span className="material-symbols-outlined text-2xl text-primary">restaurant_menu</span>
              </div>
              <p className="font-body text-sm italic text-on-surface-variant mb-6 leading-relaxed">
                Escribe el nombre del restaurante que prefieras. El lugar que elijas, la noche es tuya.
              </p>
              <input
                type="text"
                value={restaurant}
                onChange={e => setRestaurant(e.target.value)}
                placeholder="Nombre del restaurante..."
                className="w-full bg-surface-container border border-outline-variant px-4 py-3 font-body text-base text-on-background placeholder:text-outline/40 focus:outline-none focus:border-primary transition-colors mb-4"
              />
              <div className="mt-auto">
                <button
                  onClick={goToCalendar}
                  disabled={!restaurant.trim()}
                  className={`w-full font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold transition-colors ${
                    restaurant.trim()
                      ? 'bg-on-background text-background hover:bg-primary'
                      : 'bg-outline/20 text-outline/40 cursor-not-allowed'
                  }`}
                >
                  Continuar — elegir fecha →
                </button>
              </div>
            </div>
          )}

          {face === 'calendar' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">Paso 2 de 2</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">Elige tu Fecha</h3>
                </div>
                <button
                  onClick={() => setFace('restaurant')}
                  className="font-label text-[10px] uppercase tracking-widest text-outline hover:text-on-background transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span> Volver
                </button>
              </div>
              <p className="font-body text-sm italic text-on-surface-variant mb-4">
                Restaurante: <span className="font-bold text-on-background">{restaurant}</span>
              </p>
              <div className="max-w-sm mx-auto w-full">
                <MiniCalendar onSelect={handleDatePick} selected={date} />
              </div>
              <p className="font-body text-[11px] italic text-outline/50 text-center mt-4">
                Al elegir una fecha se confirma automáticamente
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

// ─── 3. Peluche ───────────────────────────────────────────────────────────────
function PelucheCard() {
  const [flipped, setFlipped] = useState(false)

  return (
    <div className="lg:col-span-5 shadow-xl overflow-hidden h-full" style={{ perspective: '1000px' }}>
      <div
        className="relative w-full h-full min-h-[420px] cursor-pointer transition-all duration-700"
        style={{ transformStyle: 'preserve-3d', transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        onClick={() => setFlipped(f => !f)}
        role="button"
        tabIndex={0}
        aria-label={flipped ? 'Ver foto del peluche' : 'Ver descripción del peluche'}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(f => !f) } }}
      >
        {/* Front — foto */}
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}>
          <div className="w-full h-full bg-surface-container-high flex items-center justify-center relative overflow-hidden">
            {/* Placeholder warm bg — swap con tu imagen */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#f5ce53]/20 to-[#7b6100]/10"></div>
            <div className="relative z-10 text-center p-12">
              <div className="text-8xl mb-6">🧸</div>
              <span className="font-label text-[10px] uppercase tracking-widest text-outline block">Regalo 01</span>
            </div>
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-on-background/80 to-transparent p-6">
              <h2 className="font-headline text-2xl font-black uppercase text-surface-container mb-1">Tu Peluche</h2>
              <span className="font-label text-[10px] uppercase tracking-widest text-surface-container/60 flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">touch_app</span> Toca para ver más
              </span>
            </div>
          </div>
        </div>

        {/* Back — descripción */}
        <div
          className="absolute inset-0 bg-surface-container-high p-8 md:p-12 flex flex-col justify-center"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-4">Regalo 01</span>
          <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight mb-6">Tu Peluche</h2>
          <p className="font-body text-lg italic text-on-surface-variant leading-relaxed">
            [Aquí va la descripción del peluche — por qué lo elegiste, qué significa, algo especial sobre él.]
          </p>
          <span className="font-label text-[10px] uppercase tracking-widest text-outline mt-8 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">touch_app</span> Toca para voltear
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── 4. Suegra ────────────────────────────────────────────────────────────────
const SUEGRA_STEPS = [
  {
    q: '¿Segura que quieres ver el regalo ahora?',
    sub: 'Podrías recibirlo en persona... la sorpresa es parte del momento.',
    yes: 'Sí, quiero verlo',
    no: '🎁 Mejor lo espero',
  },
  {
    q: '¿De verdad, de verdad segura?',
    sub: 'Recibirlo en mano tiene algo que una pantalla no puede dar. 🤔',
    yes: '¡Sí! Muero de curiosidad',
    no: 'Mmm, mejor espero...',
  },
  {
    q: '¡Última oportunidad! ¿Muuuy segura?',
    sub: 'No hay vuelta atrás. Una vez que lo veas, ya no habrá sorpresa. 👀',
    yes: '¡SÍ, revélalo ya!',
    no: 'No... prefiero la sorpresa',
  },
]

function SuegraCard() {
  const [step, setStep] = useState(0) // 0=sellado, 1-3=confirmaciones, 4=revelado, -1=esperar

  const sealed = (
    <div className="relative overflow-hidden flex flex-col items-center justify-center p-10 text-center min-h-[420px] h-full bg-on-background">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, #f5ce53 20px, #f5ce53 21px)' }}></div>
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-20 h-20 border-2 border-primary/50 rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(245,206,83,0.12)]">
          <span className="material-symbols-outlined text-3xl text-primary">lock</span>
        </div>
        <span className="font-label text-[10px] uppercase tracking-widest text-outline mb-2 block">Regalo 04 — Secreto</span>
        <p className="font-headline text-2xl font-black italic text-surface-container mb-2 leading-tight">De: Tu Suegra</p>
        <p className="font-body text-sm italic text-outline-variant mb-8 max-w-xs leading-relaxed">
          Hay un regalo esperándote. ¿Quieres verlo ahora... o guardarlo para el momento?
        </p>
        <button
          onClick={() => setStep(1)}
          className="gold-leaf-gradient text-on-primary font-label text-[11px] uppercase tracking-widest px-8 py-3 min-h-[44px] font-bold hover:scale-[0.98] transition-transform"
        >
          Descubrir regalo
        </button>
      </div>
    </div>
  )

  const waiting = (
    <div className="flex flex-col items-center justify-center p-10 text-center min-h-[420px] h-full bg-on-background animate-[fadeUp_0.5s_ease-out]">
      <span className="material-symbols-outlined text-5xl text-primary mb-4">favorite</span>
      <p className="font-headline text-2xl font-black italic text-surface-container mb-3">Sabia decisión 🎁</p>
      <p className="font-body text-sm italic text-outline-variant leading-relaxed max-w-xs">
        La sorpresa llegará en el momento perfecto. Valdrá la pena esperar.
      </p>
      <button onClick={() => setStep(0)} className="mt-6 font-label text-[10px] uppercase tracking-widest text-outline hover:text-surface-container transition-colors underline underline-offset-4">
        Cambié de opinión...
      </button>
    </div>
  )

  const revealed = (
    <div className="flex flex-col items-center justify-center p-10 text-center min-h-[420px] h-full bg-on-background animate-[fadeUp_0.6s_ease-out]">
      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-3xl text-on-primary">card_giftcard</span>
      </div>
      <span className="font-label text-[10px] uppercase tracking-widest text-outline mb-2 block">De: Tu Suegra 💛</span>
      <p className="font-headline text-2xl font-black italic text-surface-container mb-4">Un regalo especial</p>
      <p className="font-body text-sm italic text-outline-variant leading-relaxed max-w-xs">
        [Aquí va la descripción del regalo de tu suegra]
      </p>
    </div>
  )

  const confirmation = (s) => (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[420px] h-full bg-on-background animate-[fadeUp_0.4s_ease-out]">
      <div className="flex gap-1.5 mb-6">
        {[1, 2, 3].map(i => (
          <div key={i} className={`w-2 h-2 rounded-full transition-all duration-300 ${i <= step ? 'bg-primary scale-110' : 'bg-outline/25'}`}></div>
        ))}
      </div>
      <p className="font-headline text-xl md:text-2xl font-black italic text-surface-container mb-3 leading-tight px-2">{s.q}</p>
      <p className="font-body text-sm italic text-outline-variant mb-8 max-w-xs leading-relaxed">{s.sub}</p>
      <div className="flex flex-col gap-3 w-full max-w-xs">
        <button
          onClick={() => step < 3 ? setStep(prev => prev + 1) : setStep(4)}
          className="bg-primary text-on-primary font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:opacity-90 transition-opacity"
        >
          {s.yes}
        </button>
        <button
          onClick={() => setStep(-1)}
          className="border border-outline/25 text-outline font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] hover:bg-white/5 transition-colors"
        >
          {s.no}
        </button>
      </div>
    </div>
  )

  return (
    <div className="lg:col-span-5 h-full shadow-xl">
      {step === 0 && sealed}
      {step >= 1 && step <= 3 && confirmation(SUEGRA_STEPS[step - 1])}
      {step === 4 && revealed}
      {step === -1 && waiting}
    </div>
  )
}

// ─── 5. Dairy Queen ───────────────────────────────────────────────────────────
const DQ_FLAVORS = [
  { name: 'Oreo Blizzard', emoji: '🖤', desc: 'El clásico irresistible' },
  { name: "Reese's Peanut Butter", emoji: '🥜', desc: 'Chocolate y mantequilla de maní' },
  { name: 'Strawberry Cheesecake', emoji: '🍓', desc: 'Fresco y cremoso' },
  { name: 'Chocolate Xtreme', emoji: '🍫', desc: 'Para los amantes del chocolate' },
]

function DairyQueenCard() {
  const [selected, setSelected] = useState(null)
  const [confirmed, setConfirmed] = useState(false)

  return (
    <div className="lg:col-span-12 bg-on-background relative overflow-hidden shadow-xl">
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/8 pointer-events-none"></div>
      <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full bg-primary/8 pointer-events-none"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
        {/* Left */}
        <div className="p-8 md:p-10 lg:border-r border-outline/10 flex flex-col justify-center">
          <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-3">Regalo 05</span>
          <h2 className="font-headline text-5xl md:text-6xl lg:text-7xl font-black italic uppercase leading-[0.85] text-surface-container mb-4">
            Dairy<br />Queen
          </h2>
          {!confirmed ? (
            <p className="font-body text-base italic text-outline-variant leading-relaxed max-w-sm">
              Un Blizzard esperándote. Elige tu sabor y muéstrame la pantalla.
            </p>
          ) : (
            <div className="animate-[fadeUp_0.5s_ease-out]">
              <p className="font-body text-sm italic text-outline-variant mb-2">Tu pedido está listo:</p>
              <p className="font-headline text-2xl font-black text-primary">
                {DQ_FLAVORS.find(f => f.name === selected)?.emoji} {selected}
              </p>
              <p className="font-body text-sm italic text-outline-variant/70 mt-2">Muéstrame esto y te lo consigo 😊</p>
            </div>
          )}
        </div>

        {/* Right */}
        <div className="p-8 md:p-10">
          {!confirmed ? (
            <>
              <p className="font-label text-[11px] uppercase tracking-widest text-outline mb-4">Elige tu sabor</p>
              <div className="grid grid-cols-2 gap-3">
                {DQ_FLAVORS.map(flavor => (
                  <button
                    key={flavor.name}
                    onClick={() => setSelected(flavor.name)}
                    className={`p-4 text-left transition-all border ${
                      selected === flavor.name
                        ? 'bg-primary border-primary text-on-primary'
                        : 'border-outline/15 hover:border-primary/40 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-2xl block mb-2">{flavor.emoji}</span>
                    <span className={`font-label text-[11px] uppercase tracking-wider font-bold block ${selected === flavor.name ? 'text-on-primary' : 'text-surface-container'}`}>{flavor.name}</span>
                    <span className={`font-body text-[11px] italic mt-0.5 block ${selected === flavor.name ? 'text-on-primary/70' : 'text-outline-variant'}`}>{flavor.desc}</span>
                  </button>
                ))}
              </div>
              {selected && (
                <button
                  onClick={() => setConfirmed(true)}
                  className="mt-4 w-full gold-leaf-gradient text-on-primary font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:scale-[0.99] transition-transform animate-[fadeUp_0.4s_ease-out]"
                >
                  ¡Ese quiero! ✓
                </button>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center animate-[fadeUp_0.5s_ease-out] py-8">
              <span className="text-6xl mb-4">🍦</span>
              <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-2">Pedido confirmado</p>
              <p className="font-headline text-xl font-black text-primary mb-1">{selected}</p>
              <button onClick={() => { setConfirmed(false); setSelected(null) }} className="mt-4 font-label text-[9px] uppercase tracking-widest text-outline hover:text-surface-container underline underline-offset-2 transition-colors">
                Cambiar sabor
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function GiftsPage() {
  useRequireDiscovery()

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <SideNavBar />
      <main className="flex-1 px-6 md:px-12 lg:px-16 py-10 md:py-16">
        {/* Header */}
        <div className="w-full">
          <div className="flex justify-between items-start mb-2">
            <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline font-bold">Colección especial</span>
            <div className="text-right hidden md:block">
              <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline block">Con amor</span>
              <span className="font-headline text-sm font-bold tracking-tight">Birthday Edition 2026</span>
            </div>
          </div>
          <h1 className="font-headline text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-6">Mis Regalos</h1>
          <p className="font-body text-xl md:text-2xl italic text-on-surface-variant max-w-2xl leading-relaxed">
            Cinco experiencias y sorpresas curadas especialmente para ti.
          </p>
          <div className="h-[1px] w-full bg-outline-variant/30 mt-10 mb-12"></div>
        </div>

        {/* Gift Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 w-full">
          <GiftWrap number="01" span="lg:col-span-5"><PelucheCard /></GiftWrap>
          <GiftWrap number="02" span="lg:col-span-7"><CineCard /></GiftWrap>
          <GiftWrap number="03" span="lg:col-span-7"><CenaCard /></GiftWrap>
          <GiftWrap number="04" span="lg:col-span-5"><SuegraCard /></GiftWrap>
          <GiftWrap number="05" span="lg:col-span-12"><DairyQueenCard /></GiftWrap>
        </div>
      </main>
      <Footer />
    </div>
  )
}
