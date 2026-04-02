import { useState, useRef, useEffect } from 'react'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import { useRequireDiscovery } from '../context/DiscoveryContext'

const tracks = [
  {
    number: '01',
    title: 'A Night in Barcelona',
    ytMusic: 'https://music.youtube.com/search?q=A+Night+in+Barcelona',
  },
  {
    number: '02',
    title: 'Whispers in Silk',
    ytMusic: 'https://music.youtube.com/search?q=Whispers+in+Silk',
  },
  {
    number: '03',
    title: 'Petrichor Melodies',
    ytMusic: 'https://music.youtube.com/search?q=Petrichor+Melodies',
    featured: true,
  },
  {
    number: '04',
    title: 'Gold Leaf Afternoon',
    ytMusic: 'https://music.youtube.com/search?q=Gold+Leaf+Afternoon',
  },
]

export default function VinylPage() {
  useRequireDiscovery()
  const [playing, setPlaying] = useState(null)
  const [progress, setProgress] = useState({})
  const audioRef = useRef(null)
  const animRef = useRef(null)

  const togglePlay = (index) => {
    if (playing === index) {
      audioRef.current?.pause()
      setPlaying(null)
      cancelAnimationFrame(animRef.current)
    } else {
      if (audioRef.current) {
        audioRef.current.pause()
        cancelAnimationFrame(animRef.current)
      }
      // Open in YT Music since we don't have local audio files
      window.open(tracks[index].ytMusic, '_blank', 'noopener')
    }
  }

  useEffect(() => {
    return () => cancelAnimationFrame(animRef.current)
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      <SideNavBar />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 p-6 md:p-16 bg-surface">
        <div className="flex flex-col items-center justify-center py-12 md:py-0 md:border-r border-outline-variant/20">
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-[8rem] font-black italic uppercase leading-none mb-8 md:mb-12 text-center">El<br />Disco</h1>
          <div className={`w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full bg-[#1a1a14] shadow-2xl flex items-center justify-center ${playing !== null ? 'animate-[spin_4s_linear_infinite]' : ''}`}>
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white border-4 border-[#1a1a14]"></div>
          </div>
          {playing !== null && (
            <p className="font-body text-sm text-on-surface-variant italic mt-6 animate-[fadeUp_0.4s_ease-out]">
              ♪ {tracks[playing].title}
            </p>
          )}
        </div>
        <div className="p-6 md:p-16 bg-surface-container-low/30">
          <h2 className="font-headline text-3xl md:text-5xl font-black uppercase mb-8 md:mb-12">Tracklist</h2>
          <ul className="space-y-2 md:space-y-3">
            {tracks.map((track, i) => (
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
                  href={track.ytMusic}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`shrink-0 flex items-center gap-1 font-label text-[10px] uppercase tracking-widest px-3 py-1.5 transition-all ${
                    track.featured
                      ? 'text-background/70 hover:text-background border border-background/30 hover:border-background/60'
                      : 'text-outline/50 hover:text-primary border border-outline/20 hover:border-primary/40'
                  }`}
                  title={`Escuchar "${track.title}" en YouTube Music`}
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
                  </svg>
                  <span className="hidden sm:inline">Escuchar</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="font-body text-xs text-outline/40 mt-8 italic">
            Toca "Escuchar" para abrir en YouTube Music
          </p>
        </div>
      </main>
      <Footer />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
