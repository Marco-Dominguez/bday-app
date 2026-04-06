import { useNavigate } from 'react-router-dom'
import SideNavBar from '../components/SideNavBar'
import { useDiscovery } from '../context/DiscoveryContext'

const sections = [
  {
    key: 'gifts',
    path: '/gifts',
    number: '01',
    verb: 'Explora',
    title: 'Los Regalos',
    description: 'Una colección curada de experiencias y sorpresas.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBIkib_9CMDrogdpr16O5yBCXkuiq3MSSaICsPhZiMkt7fhkZZsypGwCMEB1AuL2rikr3W0bECU6Aa31gLiPINF8zBwUq7R6q5dgSL1Ya1LdOfKNKb07p_RiQKmtOa7hy6s1POQRZoOX2y-4qT0si_dei-a7_bBhAy6lG2G40hvuoeYiuvIYzgtqGhRWPGx_hNjBPR74Ird_EIFWPmw86qYQQkESC6CL685gHfKip97ReA_v7NyWf56ox80zTWg-C5epNefWoy_p60O',
    span: 'md:col-span-7',
    rotation: 'rotate-1',
    style: 'photo',
  },
  {
    key: 'letter',
    path: '/letter',
    number: '02',
    verb: 'Lee',
    title: 'La Carta',
    description: 'Querido/a, hay palabras que solo se dicen una vez al año...',
    span: 'md:col-span-5',
    rotation: '-rotate-1',
    style: 'letter',
  },
  {
    key: 'vinyl',
    path: '/vinyl',
    number: '03',
    verb: 'Escucha',
    title: 'Las Canciones',
    description: 'Un playlist curado para este día especial.',
    span: 'md:col-span-5',
    rotation: '-rotate-1',
    style: 'vinyl',
  },
  {
    key: 'cake',
    path: '/cake',
    number: '04',
    verb: 'Celebra',
    title: 'El Pastel',
    description: 'Sopla las velas y pide un deseo.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBcLwO6AdXgw94Homy5uNIzToae1WSkO6iCxLmqmqVcHZVMrMzyrMHnpknDhAnnSCkQXSPrRGi5nUGUUOYVmk-cuXVvGr1t-Jyh3fRSohnrf5c6L1XW-53SlCJ8PyrtpcjNK6OoPQI9toCGeBDB7CnCsq1k0DsEDx0zDv1t0QgoG21PLCB2NC3oXfeu4jVAms3KMwKJ0RtYGdqEAddBxgpDIvWqGKUpHyu-jMQMddANZ_S1k8qV43-aE-qtmHKfT-bUQhZXvpp_DBWu',
    span: 'md:col-span-7',
    rotation: 'rotate-2',
    style: 'photo',
  },
  {
    key: 'pijamada',
    path: '/pijamada',
    number: '05',
    verb: 'Planea',
    title: 'La Pijamada',
    description: 'Diseña la noche perfecta, elige cada detalle.',
    span: 'md:col-span-12',
    rotation: 'rotate-0',
    style: 'pijamada',
  },
]

function SealedCard({ section, onReveal, index }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onReveal()
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onReveal}
      onKeyDown={handleKeyDown}
      aria-label={`Descubrir sección ${section.number}: ${section.verb}`}
      className={`${section.span} cursor-pointer group animate-[fadeUp_0.6s_ease-out_${0.6 + index * 0.15}s_both] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
      style={{ animationDelay: `${0.6 + index * 0.15}s`, animationFillMode: 'both' }}
    >
      <div className={`relative bg-surface-variant shadow-lg transform ${section.rotation} group-hover:rotate-0 transition-all duration-500 overflow-hidden group-hover:shadow-xl`}>
        {/* Sealed pattern */}
        <div className="aspect-[16/10] flex flex-col items-center justify-center relative">
          {/* Cross pattern like wrapping paper */}
          <div className="absolute inset-0 opacity-[0.06]" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 20px, #7b6100 20px, #7b6100 21px)',
          }}></div>
          {/* Seal ribbon */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-10 h-full gold-leaf-gradient opacity-30"></div>
          <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full h-10 gold-leaf-gradient opacity-30"></div>
          {/* Center seal */}
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-surface-dim dark:bg-surface-container-high border-4 border-outline-variant flex items-center justify-center z-10 group-hover:scale-110 transition-transform duration-300">
            <span className="font-headline text-2xl md:text-3xl font-black text-outline/60">{section.number}</span>
          </div>
          {/* Tape strips */}
          <div className="absolute -top-2 left-[20%] w-24 h-6 tape-overlay rotate-[-3deg]"></div>
          <div className="absolute -bottom-2 right-[15%] w-20 h-6 tape-overlay rotate-[2deg]"></div>
        </div>
        <div className="p-6 md:p-8 bg-surface-variant">
          <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline/50 mb-2 block">{section.number} — {section.verb}</span>
          <h2 className="font-headline text-2xl md:text-3xl font-black italic tracking-tight text-on-surface/40">???</h2>
          <p className="font-body text-sm italic text-on-surface-variant/40 mt-2">Toca para descubrir</p>
        </div>
        {/* Hover glow */}
        <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/5 transition-colors duration-300"></div>
      </div>
    </div>
  )
}

function RevealedCard({ section }) {
  const navigate = useNavigate()

  const handleClick = () => navigate(section.path)
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleClick()
    }
  }

  if (section.style === 'letter') {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label={`Ir a ${section.title}`}
        className={`${section.span} cursor-pointer group animate-[revealPop_0.6s_ease-out] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
      >
        <div className={`bg-white p-10 md:p-14 shadow-[20px_20px_60px_rgba(0,0,0,0.06)] border-l-[10px] border-primary transform ${section.rotation} group-hover:rotate-0 transition-transform duration-500`}>
          <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline mb-4 block">{section.number} — {section.verb}</span>
          <h2 className="font-headline text-4xl md:text-5xl mb-6 italic font-bold leading-[0.95]">{section.title}</h2>
          <p className="font-body text-lg leading-relaxed text-on-surface/70">{section.description}</p>
          <span className="inline-flex items-center gap-2 text-primary font-bold text-sm mt-4 group-hover:gap-3 transition-all">
            Leer carta completa <span className="text-lg">→</span>
          </span>
        </div>
      </div>
    )
  }

  if (section.style === 'vinyl') {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label={`Ir a ${section.title}`}
        className={`${section.span} cursor-pointer group animate-[revealPop_0.6s_ease-out] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
      >
        <div className={`bg-on-background p-8 md:p-10 shadow-[0_40px_80px_rgba(0,0,0,0.2)] transform ${section.rotation} group-hover:rotate-0 transition-transform duration-500 flex flex-col lg:flex-row items-center gap-6 lg:gap-8 overflow-hidden`}>
          <div className="w-24 h-24 md:w-28 md:h-28 lg:w-36 lg:h-36 rounded-full bg-inverse-surface shadow-xl flex items-center justify-center flex-shrink-0 group-hover:rotate-[60deg] transition-transform duration-1000">
            <div className="w-full h-full rounded-full border-[6px] border-white/5 flex items-center justify-center">
              <div className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 bg-primary-container rounded-full shadow-inner"></div>
            </div>
          </div>
          <div className="text-center lg:text-left">
            <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline mb-2 block">{section.number} — {section.verb}</span>
            <h2 className="font-headline text-2xl md:text-3xl lg:text-4xl font-black italic text-surface-container tracking-tight leading-[0.95]">{section.title}</h2>
            <p className="font-body text-sm italic text-outline-variant mt-3">{section.description}</p>
          </div>
        </div>
      </div>
    )
  }

  if (section.style === 'pijamada') {
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        aria-label={`Ir a ${section.title}`}
        className={`${section.span} cursor-pointer group animate-[revealPop_0.6s_ease-out] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
      >
        <div className="bg-primary-container p-8 md:p-10 shadow-[0_30px_60px_rgba(56,56,48,0.1)] transition-transform duration-500 flex items-center gap-8 overflow-hidden relative">
          <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: 'radial-gradient(circle, #7b6100 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="relative z-10 flex items-center gap-6 md:gap-10 w-full">
            <div className="text-5xl md:text-6xl shrink-0">🌙</div>
            <div className="flex-1">
              <span className="font-label text-[11px] uppercase tracking-[0.3em] text-on-primary-container/60 mb-2 block">{section.number} — {section.verb}</span>
              <h2 className="font-headline text-3xl md:text-4xl lg:text-5xl font-black italic tracking-tight text-on-primary-container">{section.title}</h2>
              <p className="font-body text-base italic text-on-primary-container/70 mt-2">{section.description}</p>
            </div>
            <span className="material-symbols-outlined text-3xl text-on-primary-container/40 group-hover:translate-x-2 transition-transform hidden md:block">arrow_forward</span>
          </div>
        </div>
      </div>
    )
  }

  // photo style (gifts + cake)
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={`Ir a ${section.title}`}
      className={`${section.span} cursor-pointer group animate-[revealPop_0.6s_ease-out] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`}
    >
      <div className={`bg-white shadow-[0_30px_60px_rgba(56,56,48,0.1)] transform ${section.rotation} group-hover:rotate-0 transition-transform duration-500 overflow-hidden`}>
        {section.key === 'gifts' && <div className="absolute -top-5 left-1/4 w-40 h-8 tape-overlay z-10"></div>}
        <img
          alt={section.title}
          className={`w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition-transform duration-700 ${
            section.key === 'cake' ? 'grayscale group-hover:grayscale-0 transition-all duration-1000' : ''
          }`}
          src={section.image}
        />
        <div className="p-6 md:p-8">
          <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline mb-2 block">{section.number} — {section.verb}</span>
          <h2 className="font-headline text-3xl md:text-4xl font-black italic tracking-tight">{section.title}</h2>
          <p className="font-body text-base italic text-on-surface-variant mt-2">{section.description}</p>
        </div>
      </div>
    </div>
  )
}

export default function HomePage() {
  const { isDiscovered, discover, discoveredCount, allDiscovered } = useDiscovery()

  const handleReveal = (key) => {
    discover(key)
  }

  return (
    <div className="min-h-screen mural-gradient relative overflow-hidden">
      <SideNavBar />

      <main>
      {/* Hero */}
      <section className="px-6 md:px-16 pt-14 md:pt-24 pb-6 md:pb-12 max-w-7xl mx-auto">
        <p className="font-label text-[11px] uppercase tracking-[0.5em] text-outline mb-3 md:mb-4 animate-[fadeUp_0.6s_ease-out_0.2s_both]">Birthday Edition — 2026</p>
        <h1 className="font-headline text-5xl sm:text-6xl md:text-[9rem] lg:text-[11rem] font-black uppercase tracking-tighter leading-[0.85] mb-6 md:mb-8 animate-[fadeUp_0.6s_ease-out_0.3s_both]">
          El Mural <br /> <span className="italic text-primary">de Regalos</span>
        </h1>
        <div className="flex items-center space-x-6 md:space-x-12 animate-[fadeUp_0.6s_ease-out_0.5s_both]">
          <div className="h-[1px] w-12 md:w-32 bg-primary flex-shrink-0"></div>
          <p className="font-body text-base md:text-2xl italic text-on-surface-variant max-w-xl leading-relaxed">
            Toca cada sección para descubrir lo que hay dentro.
          </p>
        </div>
        {/* Progress */}
        <div className="flex items-center gap-3 mt-8 animate-[fadeUp_0.6s_ease-out_0.55s_both]">
          {sections.map(s => (
            <div
              key={s.key}
              className={`w-3 h-3 transition-all duration-500 ${
                isDiscovered(s.key)
                  ? 'bg-primary scale-100'
                  : 'bg-outline-variant/30 scale-75'
              }`}
            ></div>
          ))}
          <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline ml-2">
            {discoveredCount}/5
          </span>
        </div>
      </section>

      {/* 4 Sections */}
      <section className="px-4 sm:px-8 md:px-16 pb-16 md:pb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
          {sections.map((section, i) =>
            isDiscovered(section.key) ? (
              <RevealedCard key={section.key} section={section} index={i} />
            ) : (
              <SealedCard key={section.key} section={section} onReveal={() => handleReveal(section.key)} index={i} />
            )
          )}
        </div>
      </section>
      </main>

      {/* Bottom */}
      <footer className="px-8 md:px-16 py-12 md:py-16 text-center border-t border-outline-variant/20">
        {allDiscovered ? (
          <div className="animate-[fadeUp_0.6s_ease-out]">
            <p className="font-script text-3xl md:text-4xl text-primary mb-4">Todo descubierto!</p>
            <p className="font-body text-lg italic text-on-surface-variant">Ahora explora cada sección a tu ritmo.</p>
          </div>
        ) : (
          <p className="font-body text-base italic text-on-surface-variant/60">
            {discoveredCount === 0 && 'Toca cualquier sección para empezar...'}
            {discoveredCount === 1 && 'Sigue descubriendo...'}
            {discoveredCount === 2 && 'Vas a la mitad...'}
            {discoveredCount === 3 && 'Ya casi...'}
            {discoveredCount === 4 && 'Falta una más!'}
          </p>
        )}
      </footer>

    </div>
  )
}
