import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import { useRequireDiscovery } from '../context/DiscoveryContext'
import t from '../locales/es.json'

const YT_BASE = 'https://music.youtube.com/search?q='

export default function VinylPage() {
  useRequireDiscovery()

  return (
    <div className="flex flex-col min-h-screen">
      <SideNavBar />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 p-6 md:p-16 bg-surface">
        <div className="flex flex-col items-center justify-center py-12 md:py-0 md:border-r border-outline-variant/20">
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-[8rem] font-black italic uppercase leading-none mb-8 md:mb-12 text-center">
            {t.vinylPage.title}<br />{t.vinylPage.titleLine2}
          </h1>
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full bg-inverse-surface shadow-2xl flex items-center justify-center animate-[spin_4s_linear_infinite]">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white border-4 border-inverse-surface"></div>
          </div>
        </div>
        <div className="p-6 md:p-16 bg-surface-container-low/30">
          <h2 className="font-headline text-3xl md:text-5xl font-black uppercase mb-8 md:mb-12">{t.vinylPage.tracklist}</h2>
          <ul className="space-y-2 md:space-y-3">
            {t.vinylPage.tracks.map((track, i) => (
              <li
                key={i}
                className={`group flex items-center gap-4 p-3 md:p-4 transition-colors border-b border-outline/10 ${
                  track.featured
                    ? 'bg-on-background text-background font-bold italic shadow-lg'
                    : 'hover:bg-white cursor-pointer'
                }`}
              >
                <span className="font-body text-sm text-outline/60 w-8 shrink-0">{track.number}</span>
                <span className="font-body text-base md:text-2xl flex-1">{track.title}</span>
                <a
                  href={`${YT_BASE}${encodeURIComponent(track.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`shrink-0 flex items-center gap-1.5 font-label text-[10px] uppercase tracking-widest px-4 py-2.5 min-h-[44px] transition-all ${
                    track.featured
                      ? 'text-background/70 hover:text-background border border-background/30 hover:border-background/60'
                      : 'text-outline/50 hover:text-primary border border-outline/20 hover:border-primary/40'
                  }`}
                  title={`${t.vinylPage.listenLabel} "${track.title}" en YouTube Music`}
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                  </svg>
                  <span className="hidden sm:inline">{t.vinylPage.listenLabel}</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="font-body text-xs text-outline/40 mt-8 italic">
            {t.vinylPage.listenHint}
          </p>
        </div>
      </main>
      <Footer />
    </div>
  )
}
