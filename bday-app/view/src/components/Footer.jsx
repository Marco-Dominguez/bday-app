import { Link } from 'react-router-dom'
import { useDiscovery } from '../context/DiscoveryContext'
import { useSession } from '../context/SessionContext'
import t from '../locales/es.json'

export default function Footer() {
  const { isDiscovered } = useDiscovery()
  const { buildPath } = useSession()

  const links = [
    { label: t.footer.links.scrapbook, path: '/', alwaysVisible: true },
    { label: t.footer.links.letter, path: '/letter', discoveryKey: 'letter' },
    { label: t.footer.links.gifts, path: '/gifts', discoveryKey: 'gifts' },
    { label: t.footer.links.openGift, path: '/gift-reveal', discoveryKey: 'gifts' },
    { label: t.footer.links.pijamada, path: '/pijamada', discoveryKey: 'pijamada' },
  ]

  const visibleLinks = links.filter(
    l => l.alwaysVisible || isDiscovered(l.discoveryKey)
  )

  return (
    <footer className="bg-on-background w-full mt-0 px-8 md:px-12 py-16 md:py-24 flex flex-col items-center gap-8 md:gap-12 relative z-50 border-t border-outline/10">
      <div className="text-surface font-black text-3xl md:text-4xl tracking-tighter italic">{t.footer.title}</div>
      <nav className="flex flex-wrap justify-center gap-8 md:gap-16" aria-label="Footer navigation">
        {visibleLinks.map(l => (
          <Link key={l.path} to={buildPath(l.path)} className="font-label text-[12px] tracking-[0.3em] uppercase text-outline hover:text-surface-container-lowest transition-colors font-bold">
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="h-[1px] w-full max-w-lg bg-outline/20"></div>
      <p className="font-label text-[11px] tracking-[0.5em] uppercase text-outline opacity-60 text-center">
        {t.footer.tagline}
      </p>
    </footer>
  )
}
