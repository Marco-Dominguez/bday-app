import { useState, useEffect, useRef } from 'react'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import MiniCalendar, { formatDate } from '../components/MiniCalendar'
import { useRequireDiscovery } from '../context/DiscoveryContext'
import { useSession } from '../context/SessionContext'
import { getGifts, updateGifts } from '../service/giftsService'
import t from '../locales/es.json'

const { cine, cena, peluche, suegra, dq, wrap, header } = t.giftsPage

function formatTime(timeStr) {
  if (!timeStr) return null
  const [h, m] = timeStr.split(':').map(Number)
  const period = h >= 12 ? 'PM' : 'AM'
  const hour = h % 12 || 12
  return `${hour}:${m.toString().padStart(2, '0')} ${period}`
}

// ─── Gift Wrap Overlay ────────────────────────────────────────────────────────
function GiftWrap({ number, children, span, isWrapped, onUnwrap }) {
  if (!isWrapped) return children

  return (
    <div
      className={`${span} relative cursor-pointer group`}
      onClick={onUnwrap}
      role="button"
      tabIndex={0}
      aria-label={`${wrap.ariaLabel} ${number}`}
      onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onUnwrap() } }}
    >
      <div className="relative overflow-hidden shadow-xl min-h-[320px] flex items-center justify-center bg-[#c9a420] group-hover:scale-[0.99] transition-transform duration-300">
        <div className="absolute inset-0 opacity-[0.08]" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 12px, #fff 12px, #fff 13px), repeating-linear-gradient(-45deg, transparent, transparent 12px, #fff 12px, #fff 13px)',
        }}></div>
        <div className="absolute top-1/2 left-0 w-full h-6 -translate-y-1/2 gold-leaf-gradient opacity-60"></div>
        <div className="absolute left-1/2 top-0 h-full w-6 -translate-x-1/2 gold-leaf-gradient opacity-60"></div>
        <div className="relative z-10 w-20 h-20 rounded-full bg-on-background/80 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
          <span className="font-headline text-2xl font-black text-primary-container">{number}</span>
        </div>
        <div className="absolute bottom-4 inset-x-0 text-center">
          <span className="font-label text-[10px] uppercase tracking-widest text-white/60">{wrap.tapToOpen}</span>
        </div>
      </div>
    </div>
  )
}

// ─── 1. Cine ──────────────────────────────────────────────────────────────────
function CineCard({ date, movie, showtime, onDateChange, onMovieChange, onShowtimeChange }) {
  const [face, setFace] = useState('front')
  const [flipped, setFlipped] = useState(false)
  const [movieDraft, setMovieDraft] = useState(movie || '')
  const [showtimeDraft, setShowtimeDraft] = useState(showtime || '')

  const goToCartelera = () => { setFace('cartelera'); setFlipped(true) }
  const goToMovieInfo = () => { setFace('movieInfo') }
  const goToCalendar = () => {
    if (movieDraft.trim()) onMovieChange(movieDraft.trim())
    if (showtimeDraft.trim()) onShowtimeChange(showtimeDraft.trim())
    if (date) { setFace('front'); setFlipped(false) } else { setFace('calendar') }
  }
  const handleDatePick = (d) => { onDateChange(d); setFace('front'); setFlipped(false) }
  const IMAGE = `${import.meta.env.BASE_URL}img/Cine.webp`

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
              <span className="font-label text-[10px] uppercase tracking-widest text-surface-container">{cine.giftLabel}</span>
            </div>
          </div>
          <div className="p-6 md:p-8 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-3">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline">{cine.tag}</span>
              <span className="material-symbols-outlined text-xl text-primary">movie</span>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight mb-2">{cine.title}</h2>
            <p className="font-body text-base italic text-on-surface-variant leading-relaxed">{cine.description}</p>
            <div className="mt-auto pt-6 border-t border-outline-variant/20">
              {!date ? (
                <button onClick={goToCartelera} className="w-full bg-on-background text-background font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:bg-primary transition-colors">
                  {cine.cta}
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4 pb-3 border-b border-outline-variant/20">
                    <div>
                      <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-0.5">{cine.confirmedLabel}</p>
                      <p className="font-headline text-base font-black capitalize text-primary">{formatDate(date)}</p>
                    </div>
                    <button onClick={() => { setFace('calendar'); setFlipped(true) }} className="font-label text-[9px] uppercase tracking-widest text-outline hover:text-on-background underline underline-offset-2 transition-colors shrink-0">
                      {cine.change}
                    </button>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-0.5">{cine.movieLabel}</p>
                      {(movie || showtime) ? (
                        <div className="flex items-center gap-2 flex-wrap">
                          {movie && <p className="font-body text-sm italic text-on-surface-variant truncate">{movie}</p>}
                          {showtime && <span className="font-label text-[11px] text-outline shrink-0">{formatTime(showtime)}</span>}
                        </div>
                      ) : (
                        <p className="font-body text-sm italic text-outline/50">—</p>
                      )}
                    </div>
                    <button onClick={() => { setFace('movieInfo'); setFlipped(true) }} className="font-label text-[9px] uppercase tracking-widest text-outline hover:text-on-background underline underline-offset-2 transition-colors shrink-0">
                      {cine.change}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── BACK ── */}
        <div className="absolute inset-0 bg-surface-container-lowest flex flex-col p-6 md:p-8" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          {face === 'cartelera' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">{cine.step1label}</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">{cine.step1title}</h3>
                </div>
                <span className="material-symbols-outlined text-2xl text-primary">local_movies</span>
              </div>
              <p className="font-body text-sm italic text-on-surface-variant mb-8 leading-relaxed">{cine.step1desc}</p>
              <div className="flex flex-col gap-3 mt-auto">
                <a
                  href="cinepolis://"
                  onClick={e => {
                    e.preventDefault()
                    const app = window.open('cinepolis://', '_blank')
                    setTimeout(() => {
                      if (app) app.location.href = 'https://cinepolis.com/mx?cinema=cinepolis-vip-las-misiones-cd-juarez'
                    }, 500)
                  }}
                  className="flex items-center justify-between bg-surface-container px-5 py-4 min-h-[44px] border border-outline-variant/20 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <div>
                    <span className="font-label text-[11px] uppercase tracking-widest font-bold text-on-background block">{cine.misiones}</span>
                    <span className="font-body text-[11px] italic text-outline">{cine.verCartelera}</span>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-base">open_in_new</span>
                </a>
                <a
                  href="cinepolis://"
                  onClick={e => {
                    e.preventDefault()
                    const app = window.open('cinepolis://', '_blank')
                    setTimeout(() => {
                      if (app) app.location.href = 'https://cinepolis.com/mx?cinema=cinepolis-gran-patio-zaragoza-cd-juarez%2Ccinepolis-juarez-centro-mall-cd-juarez%2Ccinepolis-la-monumental-cd-juarez%2Ccinepolis-las-americas-juarez-cd-juarez%2Ccinepolis-las-misiones-cd-juarez%2Ccinepolis-pinocelli-cd-juarez%2Ccinepolis-plaza-areno-cd-juarez%2Ccinepolis-plaza-sendero-las-torres-cd-juarez%2Ccinepolis-sendero-ciudad-juarez-cd-juarez'
                    }, 500)
                  }}
                  className="flex items-center justify-between bg-surface-container px-5 py-4 min-h-[44px] border border-outline-variant/20 hover:border-primary/40 hover:bg-primary/5 transition-all group"
                >
                  <div>
                    <span className="font-label text-[11px] uppercase tracking-widest font-bold text-on-background block">{cine.cine2}</span>
                    <span className="font-body text-[11px] italic text-outline">{cine.verCartelera}</span>
                  </div>
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-base">open_in_new</span>
                </a>
                <button onClick={goToMovieInfo} className="w-full bg-on-background text-background font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:bg-primary transition-colors mt-2">
                  {cine.continuarPelicula}
                </button>
              </div>
            </div>
          )}
          {face === 'movieInfo' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">{cine.step2label}</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">{cine.step2title}</h3>
                </div>
                <button onClick={() => setFace('cartelera')} className="font-label text-[10px] uppercase tracking-widest text-outline hover:text-on-background transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span> {cine.back}
                </button>
              </div>
              <p className="font-body text-sm italic text-on-surface-variant mb-6 leading-relaxed">{cine.step2desc}</p>
              <div className="space-y-4">
                <div>
                  <label className="font-label text-[10px] uppercase tracking-widest text-outline block mb-2">{cine.movieLabel}</label>
                  <input
                    type="text"
                    value={movieDraft}
                    onChange={e => setMovieDraft(e.target.value)}
                    placeholder={cine.moviePlaceholder}
                    className="w-full bg-surface-container border border-outline-variant/30 px-4 py-3 font-body text-sm text-on-background placeholder:text-outline/40 focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <label className="font-label text-[10px] uppercase tracking-widest text-outline block mb-2">{cine.showtimeLabel}</label>
                  <input
                    type="time"
                    value={showtimeDraft}
                    onChange={e => setShowtimeDraft(e.target.value || '')}
                    className="w-full bg-surface-container border-2 border-outline-variant/30 px-4 py-3 font-headline text-2xl font-black tracking-tight text-on-background text-center focus:outline-none focus:border-primary transition-colors min-h-[56px] appearance-none cursor-pointer"
                  />
                  {showtimeDraft && (
                    <p className="mt-2 font-body text-sm italic text-primary text-center animate-[fadeUp_0.3s_ease-out]">
                      {formatTime(showtimeDraft)}
                    </p>
                  )}
                </div>
              </div>
              <button onClick={goToCalendar} className="w-full bg-on-background text-background font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:bg-primary transition-colors mt-auto">
                {cine.continuarFecha}
              </button>
            </div>
          )}
          {face === 'calendar' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">{cine.step3label}</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">{cine.step3title}</h3>
                </div>
                <button onClick={() => setFace('movieInfo')} className="font-label text-[10px] uppercase tracking-widest text-outline hover:text-on-background transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span> {cine.back}
                </button>
              </div>
              <div className="max-w-sm mx-auto w-full">
                <MiniCalendar onSelect={handleDatePick} selected={date} />
              </div>
              <p className="font-body text-[11px] italic text-outline/50 text-center mt-4">{cine.autoConfirm}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── 2. Cena ──────────────────────────────────────────────────────────────────
function CenaCard({ date, restaurant, onDateChange, onRestaurantChange }) {
  const [face, setFace] = useState('front')
  const [flipped, setFlipped] = useState(false)

  const goToRestaurant = () => { setFace('restaurant'); setFlipped(true) }
  const goToCalendar = () => { if (restaurant.trim()) setFace('calendar') }
  const handleDatePick = (d) => { onDateChange(d); setFace('front'); setFlipped(false) }
  const reset = () => { onDateChange(null); onRestaurantChange(''); setFace('restaurant'); setFlipped(true) }
  const IMAGE = `${import.meta.env.BASE_URL}img/Pastel.webp`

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
              <span className="font-label text-[10px] uppercase tracking-widest text-surface-container">{cena.giftLabel}</span>
            </div>
          </div>
          <div className="p-6 md:p-8 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-3">
              <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline">{cena.tag}</span>
              <span className="material-symbols-outlined text-xl text-primary">restaurant</span>
            </div>
            <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight mb-2">{cena.title}</h2>
            <p className="font-body text-base italic text-on-surface-variant leading-relaxed">{cena.description}</p>
            <div className="mt-auto pt-6 border-t border-outline-variant/20">
              {!date ? (
                <button onClick={goToRestaurant} className="w-full bg-on-background text-background font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:bg-primary transition-colors">
                  {cena.cta}
                </button>
              ) : (
                <div className="p-5 bg-primary text-on-primary -mx-6 md:-mx-8 -mb-6 md:-mb-8">
                  <span className="material-symbols-outlined text-2xl mb-2 block">dinner_dining</span>
                  <p className="font-label text-[10px] uppercase tracking-widest opacity-80 mb-1">{cena.reservaConfirmada}</p>
                  <p className="font-headline text-xl font-black">{restaurant}</p>
                  <p className="font-label text-[11px] mt-1 opacity-80 capitalize">{formatDate(date)}</p>
                  <button onClick={reset} className="mt-3 font-label text-[9px] uppercase tracking-widest opacity-50 hover:opacity-100 underline underline-offset-2 transition-opacity">
                    {cena.change}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── BACK ── */}
        <div className="absolute inset-0 bg-surface-container-lowest flex flex-col p-6 md:p-8" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          {face === 'restaurant' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">{cena.step1label}</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">{cena.step1title}</h3>
                </div>
                <span className="material-symbols-outlined text-2xl text-primary">restaurant_menu</span>
              </div>
              <p className="font-body text-sm italic text-on-surface-variant mb-6 leading-relaxed">{cena.step1desc}</p>
              <input
                type="text"
                value={restaurant}
                onChange={e => onRestaurantChange(e.target.value)}
                placeholder={cena.placeholder}
                className="w-full bg-surface-container border border-outline-variant px-4 py-3 font-body text-base text-on-background placeholder:text-outline/40 focus:outline-none focus:border-primary transition-colors mb-4"
              />
              <div className="mt-auto">
                <button
                  onClick={goToCalendar}
                  disabled={!restaurant.trim()}
                  className={`w-full font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold transition-colors ${restaurant.trim()
                    ? 'bg-on-background text-background hover:bg-primary'
                    : 'bg-outline/20 text-outline/40 cursor-not-allowed'
                    }`}
                >
                  {cena.continuar}
                </button>
              </div>
            </div>
          )}
          {face === 'calendar' && (
            <div className="flex flex-col h-full animate-[fadeUp_0.3s_ease-out]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-1">{cena.step2label}</span>
                  <h3 className="font-headline text-2xl font-black uppercase tracking-tight">{cena.step2title}</h3>
                </div>
                <button onClick={() => setFace('restaurant')} className="font-label text-[10px] uppercase tracking-widest text-outline hover:text-on-background transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">arrow_back</span> {cena.back}
                </button>
              </div>
              <p className="font-body text-sm italic text-on-surface-variant mb-4">
                {cena.restauranteLabel} <span className="font-bold text-on-background">{restaurant}</span>
              </p>
              <div className="max-w-sm mx-auto w-full">
                <MiniCalendar onSelect={handleDatePick} selected={date} />
              </div>
              <p className="font-body text-[11px] italic text-outline/50 text-center mt-4">{cena.autoConfirm}</p>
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
        aria-label={flipped ? peluche.ariaFront : peluche.ariaBack}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setFlipped(f => !f) } }}
      >
        <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}>
          <img src={`${import.meta.env.BASE_URL}img/Peluche_Red.webp`} alt="Peluche" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-surface-container-high/60 via-transparent to-on-background/90"></div>
          <div className="absolute top-0 left-0 right-0 p-6 z-10">
            <span className="font-label text-[10px] uppercase tracking-widest text-outline block">{peluche.giftLabel}</span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
            <h2 className="font-headline text-2xl font-black uppercase text-surface-container mb-1">{peluche.title}</h2>
            <span className="font-label text-[10px] uppercase tracking-widest text-surface-container/80 flex items-center gap-1">
              <span className="material-symbols-outlined text-sm">touch_app</span> {peluche.tapMore}
            </span>
          </div>
        </div>
        <div className="absolute inset-0 bg-surface-container-high p-8 md:p-12 flex flex-col justify-center" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-4">{peluche.giftLabel}</span>
          <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight mb-6">{peluche.title}</h2>
          <p className="font-body text-lg italic text-on-surface-variant leading-relaxed">{peluche.description}</p>
          <span className="font-label text-[10px] uppercase tracking-widest text-outline mt-8 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">touch_app</span> {peluche.tapFlip}
          </span>
        </div>
      </div>
    </div>
  )
}

// ─── 4. Suegra ────────────────────────────────────────────────────────────────
const SUEGRA_STEPS = t.giftsPage.suegra.steps

function SuegraCard({ step, onStepChange }) {
  const sealed = (
    <div className="relative overflow-hidden flex flex-col items-center justify-center p-10 text-center min-h-[420px] h-full bg-on-background">
      <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, #f5ce53 20px, #f5ce53 21px)' }}></div>
      <div className="relative z-10 flex flex-col items-center">
        <div className="w-20 h-20 border-2 border-primary/50 rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(245,206,83,0.12)]">
          <span className="material-symbols-outlined text-3xl text-primary">lock</span>
        </div>
        <span className="font-label text-[10px] uppercase tracking-widest text-outline mb-2 block">{suegra.giftLabel}</span>
        <p className="font-headline text-2xl font-black italic text-surface-container mb-2 leading-tight">{suegra.from}</p>
        <p className="font-body text-sm italic text-outline-variant mb-8 max-w-xs leading-relaxed">{suegra.sealedDesc}</p>
        <button onClick={() => onStepChange(1)} className="gold-leaf-gradient text-on-primary font-label text-[11px] uppercase tracking-widest px-8 py-3 min-h-[44px] font-bold hover:scale-[0.98] transition-transform">
          {suegra.discover}
        </button>
      </div>
    </div>
  )

  const waiting = (
    <div className="flex flex-col items-center justify-center p-10 text-center min-h-[420px] h-full bg-on-background animate-[fadeUp_0.5s_ease-out]">
      <span className="material-symbols-outlined text-5xl text-primary mb-4">favorite</span>
      <p className="font-headline text-2xl font-black italic text-surface-container mb-3">{suegra.wiseName}</p>
      <p className="font-body text-sm italic text-outline-variant leading-relaxed max-w-xs">{suegra.wiseSub}</p>
      <button onClick={() => onStepChange(0)} className="mt-6 font-label text-[10px] uppercase tracking-widest text-outline hover:text-surface-container transition-colors underline underline-offset-4">
        {suegra.changed}
      </button>
    </div>
  )

  const revealed = (
    <div className="relative overflow-hidden flex flex-col justify-end min-h-[420px] h-full animate-[fadeUp_0.6s_ease-out]"
      style={{ backgroundImage: `url(${import.meta.env.BASE_URL}img/Regalo_Suegra.webp)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
      <div className="relative z-10 p-8 text-center">
        <span className="font-label text-[10px] uppercase tracking-widest text-white/60 mb-2 block">{suegra.revealedFrom}</span>
        <p className="font-headline text-2xl font-black italic text-white mb-3 leading-tight">{suegra.revealedTitle}</p>
        <p className="font-body text-sm italic text-white/70 leading-relaxed max-w-xs mx-auto">{suegra.revealedDesc}</p>
      </div>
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
          onClick={() => step < 3 ? onStepChange(step + 1) : onStepChange(4)}
          className="bg-primary text-on-primary font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:opacity-90 transition-opacity"
        >
          {s.yes}
        </button>
        <button
          onClick={() => onStepChange(-1)}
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
const DQ_FLAVORS = t.giftsPage.dq.flavors

const OTRO_NAME = 'Otroooo'

function DairyQueenCard({ selected, confirmed, onSelectFlavor, onConfirm, onReset }) {
  const isKnownFlavor = DQ_FLAVORS.some(f => f.name === selected)
  const [customText, setCustomText] = useState(!isKnownFlavor && selected ? selected : '')
  const [customSaved, setCustomSaved] = useState(!isKnownFlavor && !!selected)

  const isOtroActive = selected === OTRO_NAME || customSaved

  const handleCustomConfirm = () => {
    if (!customText.trim()) return
    setCustomSaved(true)
    onSelectFlavor(customText.trim())
  }

  const handleCustomReset = () => {
    setCustomSaved(false)
    setCustomText('')
    onSelectFlavor(OTRO_NAME)
  }

  const displayedEmoji = DQ_FLAVORS.find(f => f.name === selected)?.emoji ?? '🍦'

  return (
    <div className="lg:col-span-12 bg-on-background relative overflow-hidden shadow-xl">
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-primary/8 pointer-events-none"></div>
      <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full bg-primary/8 pointer-events-none"></div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
        <div className="p-8 md:p-10 lg:border-r border-outline/10 flex flex-col justify-center">
          <span className="font-label text-[10px] uppercase tracking-widest text-outline block mb-3">{dq.giftLabel}</span>
          <h2 className="font-headline text-5xl md:text-6xl lg:text-7xl font-black italic uppercase leading-[0.85] text-surface-container mb-4">
            {dq.title}<br />{dq.titleLine2}
          </h2>
          {!confirmed ? (
            <p className="font-body text-base italic text-outline-variant leading-relaxed max-w-sm">{dq.desc}</p>
          ) : (
            <div className="animate-[fadeUp_0.5s_ease-out]">
              <p className="font-body text-sm italic text-outline-variant mb-2">{dq.orderReady}</p>
              <p className="font-headline text-2xl font-black text-primary">
                {displayedEmoji} {selected}
              </p>
              <p className="font-body text-sm italic text-outline-variant/70 mt-2">{dq.showScreen}</p>
            </div>
          )}
        </div>

        <div className="p-8 md:p-10">
          {!confirmed ? (
            <>
              <p className="font-label text-[11px] uppercase tracking-widest text-outline mb-4">{dq.chooseLabel}</p>
              <div className="grid grid-cols-2 gap-3">
                {DQ_FLAVORS.map(flavor => {
                  const isOtro = flavor.name === OTRO_NAME
                  const isSelected = isOtro ? isOtroActive : selected === flavor.name
                  return (
                    <button
                      key={flavor.name}
                      onClick={() => {
                        if (isOtro) {
                          onSelectFlavor(OTRO_NAME)
                          setCustomSaved(false)
                          setCustomText('')
                        } else {
                          onSelectFlavor(flavor.name)
                          setCustomSaved(false)
                          setCustomText('')
                        }
                      }}
                      className={`p-4 text-left transition-all border ${isSelected
                        ? 'bg-primary border-primary text-on-primary'
                        : 'border-outline/15 hover:border-primary/40 hover:bg-white/5'
                        }`}
                    >
                      <span className="text-2xl block mb-2">{flavor.emoji}</span>
                      <span className={`font-label text-[11px] uppercase tracking-wider font-bold block ${isSelected ? 'text-on-primary' : 'text-surface-container'}`}>{flavor.name}</span>
                      {isOtro && isOtroActive ? (
                        customSaved ? (
                          <span className={`font-body text-[11px] italic mt-0.5 block text-on-primary/90`}>"{customText}"</span>
                        ) : (
                          <span className={`font-body text-[11px] italic mt-0.5 block text-on-primary/70`}>{flavor.desc}</span>
                        )
                      ) : (
                        <span className={`font-body text-[11px] italic mt-0.5 block ${isSelected ? 'text-on-primary/70' : 'text-outline-variant'}`}>{flavor.desc}</span>
                      )}
                    </button>
                  )
                })}
              </div>

              {/* Input para sabor personalizado */}
              {selected === OTRO_NAME && !customSaved && (
                <div className="mt-3 flex gap-2 animate-[fadeUp_0.3s_ease-out]">
                  <input
                    type="text"
                    value={customText}
                    onChange={e => setCustomText(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleCustomConfirm()}
                    placeholder="Escribe tu sabor..."
                    autoFocus
                    className="flex-1 bg-white/10 border border-outline/20 px-3 py-2 font-body text-sm text-surface-container placeholder:text-outline/40 focus:outline-none focus:border-primary min-h-[44px]"
                  />
                  <button
                    onClick={handleCustomConfirm}
                    disabled={!customText.trim()}
                    className="px-4 min-h-[44px] bg-primary text-on-primary font-label text-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-primary/90 transition-colors flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-xl">check</span>
                  </button>
                </div>
              )}
              {isOtroActive && customSaved && (
                <div className="mt-3 animate-[fadeUp_0.3s_ease-out]">
                  <button onClick={handleCustomReset} className="font-label text-[10px] uppercase tracking-widest text-outline hover:text-surface-container underline underline-offset-2 transition-colors">
                    {dq.changeFlav}
                  </button>
                </div>
              )}
              {selected && (selected !== OTRO_NAME || customSaved) && (
                <button onClick={onConfirm} className="mt-4 w-full gold-leaf-gradient text-on-primary font-label text-[11px] uppercase tracking-widest py-3 min-h-[44px] font-bold hover:scale-[0.99] transition-transform animate-[fadeUp_0.4s_ease-out]">
                  {dq.confirm}
                </button>
              )}
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center animate-[fadeUp_0.5s_ease-out] py-8">
              <span className="text-6xl mb-4">🍦</span>
              <p className="font-label text-[10px] uppercase tracking-widest text-outline mb-2">{dq.confirmedLabel}</p>
              <p className="font-headline text-xl font-black text-primary mb-1">{selected}</p>
              <button onClick={onReset} className="mt-4 font-label text-[9px] uppercase tracking-widest text-outline hover:text-surface-container underline underline-offset-2 transition-colors">
                {dq.changeFlav}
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
  const { sessionId } = useSession()
  const loaded = useRef(false)

  const [unwrappedGifts, setUnwrappedGifts] = useState([])
  const [cineDate, setCineDate] = useState(null)
  const [cineMovie, setCineMovie] = useState('')
  const [cineShowtime, setCineShowtime] = useState('')
  const [cenaDate, setCenaDate] = useState(null)
  const [cenaRestaurant, setCenaRestaurant] = useState('')
  const [dqFlavor, setDqFlavor] = useState(null)
  const [dqConfirmed, setDqConfirmed] = useState(false)
  const [suegraStep, setSuegraStep] = useState(0)
  const [loading, setLoading] = useState(true)

  // Fetch initial state
  useEffect(() => {
    getGifts(sessionId).then(data => {
      setUnwrappedGifts(data.unwrapped_gifts || [])
      setCineDate(data.cine_date ? new Date(data.cine_date) : null)
      setCineMovie(data.cine_movie || '')
      setCineShowtime(data.cine_showtime || '')
      setCenaDate(data.cena_date ? new Date(data.cena_date) : null)
      setCenaRestaurant(data.cena_restaurant || '')
      setDqFlavor(data.dq_flavor || null)
      setDqConfirmed(data.dq_confirmed || false)
      setSuegraStep(data.suegra_step ?? 0)
      loaded.current = true
      setLoading(false)
    }).catch(err => {
      console.error('Failed to load gifts:', err)
      loaded.current = true
      setLoading(false)
    })
  }, [sessionId])

  // Persist helpers
  const save = (patch) => {
    if (!loaded.current) return
    updateGifts(sessionId, patch).catch(console.error)
  }

  const handleUnwrapGift = (number) => {
    setUnwrappedGifts(prev => {
      const next = [...prev, number]
      save({ unwrapped_gifts: next })
      return next
    })
  }

  const handleCineDateChange = (d) => {
    setCineDate(d)
    save({ cine_date: d ? d.toISOString().split('T')[0] : null })
  }

  const handleCineMovieChange = (val) => {
    setCineMovie(val)
    save({ cine_movie: val || null })
  }

  const handleCineShowtimeChange = (val) => {
    setCineShowtime(val)
    save({ cine_showtime: val || null })
  }

  const handleCenaDateChange = (d) => {
    setCenaDate(d)
    save({ cena_date: d ? d.toISOString().split('T')[0] : null })
  }

  const handleCenaRestaurantChange = (val) => {
    setCenaRestaurant(val)
    // Debounce-ish: save on blur would be better, but for simplicity save on each keystroke
    // The API call is fire-and-forget so it's fine
    save({ cena_restaurant: val })
  }

  const handleDqSelect = (flavor) => {
    setDqFlavor(flavor)
    save({ dq_flavor: flavor })
  }

  const handleDqConfirm = () => {
    setDqConfirmed(true)
    save({ dq_confirmed: true })
  }

  const handleDqReset = () => {
    setDqConfirmed(false)
    setDqFlavor(null)
    save({ dq_confirmed: false, dq_flavor: null })
  }

  const handleSuegraStep = (step) => {
    setSuegraStep(step)
    save({ suegra_step: step })
  }

  const isGiftWrapped = (number) => !unwrappedGifts.includes(number)

  if (loading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-primary border-t-transparent animate-spin"></div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <SideNavBar />
      <main className="flex-1 px-6 md:px-12 lg:px-16 pt-20 pb-10 md:py-16">
        {/* Header */}
        <div className="w-full">
          <div className="flex justify-between items-start mb-2">
            <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline font-bold">{header.eyebrow}</span>
            <div className="text-right hidden md:block">
              <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline block">{header.meta}</span>
              <span className="font-headline text-sm font-bold tracking-tight">{header.metaSub}</span>
            </div>
          </div>
          <h1 className="font-headline text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-6">{header.title}</h1>
          <p className="font-body text-xl md:text-2xl italic text-on-surface-variant max-w-2xl leading-relaxed">{header.subtitle}</p>
          <div className="h-[1px] w-full bg-outline-variant/30 mt-10 mb-12"></div>
        </div>

        {/* Gift Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 w-full">
          <GiftWrap number="01" span="lg:col-span-5" isWrapped={isGiftWrapped('01')} onUnwrap={() => handleUnwrapGift('01')}><PelucheCard /></GiftWrap>
          <GiftWrap number="02" span="lg:col-span-7" isWrapped={isGiftWrapped('02')} onUnwrap={() => handleUnwrapGift('02')}><CineCard date={cineDate} movie={cineMovie} showtime={cineShowtime} onDateChange={handleCineDateChange} onMovieChange={handleCineMovieChange} onShowtimeChange={handleCineShowtimeChange} /></GiftWrap>
          <GiftWrap number="03" span="lg:col-span-7" isWrapped={isGiftWrapped('03')} onUnwrap={() => handleUnwrapGift('03')}><CenaCard date={cenaDate} restaurant={cenaRestaurant} onDateChange={handleCenaDateChange} onRestaurantChange={handleCenaRestaurantChange} /></GiftWrap>
          <GiftWrap number="04" span="lg:col-span-5" isWrapped={isGiftWrapped('04')} onUnwrap={() => handleUnwrapGift('04')}><SuegraCard step={suegraStep} onStepChange={handleSuegraStep} /></GiftWrap>
          <GiftWrap number="05" span="lg:col-span-12" isWrapped={isGiftWrapped('05')} onUnwrap={() => handleUnwrapGift('05')}><DairyQueenCard selected={dqFlavor} confirmed={dqConfirmed} onSelectFlavor={handleDqSelect} onConfirm={handleDqConfirm} onReset={handleDqReset} /></GiftWrap>
        </div>
      </main>
      <Footer />
    </div>
  )
}
