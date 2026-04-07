import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useDiscovery } from '../context/DiscoveryContext'
import { useSession } from '../context/SessionContext'
import t from '../locales/es.json'

const navItems = [
  { label: t.sideNav.items.scrapbook, path: '/', icon: 'auto_stories', alwaysVisible: true },
  { label: t.sideNav.items.gifts, path: '/gifts', icon: 'redeem', discoveryKey: 'gifts' },
  { label: t.sideNav.items.letter, path: '/letter', icon: 'mail', discoveryKey: 'letter' },
  { label: t.sideNav.items.vinyl, path: '/vinyl', icon: 'album', discoveryKey: 'vinyl' },
  { label: t.sideNav.items.cake, path: '/cake', icon: 'cake', discoveryKey: 'cake' },
  { label: t.sideNav.items.pijamada, path: '/pijamada', icon: 'bedtime', discoveryKey: 'pijamada' },
]

export default function SideNavBar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const { isDiscovered, discoveredCount, isVisited } = useDiscovery()
  const { buildPath } = useSession()
  const isActive = (path) => location.pathname === (path === '/' ? '/' : path)

  const visibleItems = navItems.filter(
    item => item.alwaysVisible || isDiscovered(item.discoveryKey)
  )

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed top-6 left-6 z-50 w-11 h-11 flex items-center justify-center bg-surface-container border border-outline-variant/20 shadow-lg hover:shadow-xl transition-all hover:scale-105 ${
          open ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        aria-label="Open menu"
      >
        <span className="material-symbols-outlined text-xl text-on-background">menu</span>
        {/* Discovery badge */}
        {discoveredCount > 0 && discoveredCount < 5 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-on-primary font-label text-[9px] font-bold flex items-center justify-center">
            {discoveredCount}
          </span>
        )}
      </button>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/30 z-[55] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Panel */}
      <aside
        className={`fixed left-0 top-0 h-full flex flex-col py-8 px-8 w-72 bg-surface-container border-r border-outline-variant/10 z-[60] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <Link to={buildPath('/')} onClick={() => setOpen(false)} className="font-headline text-2xl font-black tracking-tighter italic text-on-background block mb-1">
              {t.sideNav.title}
            </Link>
            <p className="text-[11px] uppercase tracking-[0.4em] text-outline opacity-60">{t.sideNav.subtitle}</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 flex items-center justify-center hover:bg-surface-container-highest transition-colors mt-1 -mr-2"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined text-xl text-outline">close</span>
          </button>
        </div>

        {/* Nav items — only discovered ones */}
        <nav className="flex-grow space-y-1 overflow-y-auto">
          {visibleItems.map((item, i) => (
            <Link
              key={item.path}
              to={buildPath(item.path)}
              onClick={() => setOpen(false)}
              className={`w-full text-left flex items-center space-x-4 px-4 py-4 font-label text-[12px] font-bold uppercase tracking-widest transition-all group ${
                isActive(item.path)
                  ? 'text-on-background bg-surface-container-highest shadow-sm'
                  : 'text-outline hover:bg-surface-container-highest hover:text-on-background'
              } ${!item.alwaysVisible ? 'animate-[slideIn_0.4s_ease-out]' : ''}`}
            >
              <span className={`material-symbols-outlined text-lg transition-transform ${!isActive(item.path) ? 'group-hover:scale-110' : ''}`}>{item.icon}</span>
              <span>{item.label}</span>
              {!item.alwaysVisible && !isVisited(item.discoveryKey) && (
                <span className="ml-auto font-label text-[9px] text-primary opacity-60">NEW</span>
              )}
            </Link>
          ))}

          {/* Locked placeholders */}
          {navItems
            .filter(item => !item.alwaysVisible && !isDiscovered(item.discoveryKey))
            .map(item => (
              <div
                key={item.path}
                className="w-full flex items-center space-x-4 px-4 py-4 font-label text-[12px] font-bold uppercase tracking-widest text-outline/25"
              >
                <span className="material-symbols-outlined text-lg">lock</span>
                <span>???</span>
              </div>
            ))}
        </nav>

        {/* Progress */}
        <div className="pt-6 border-t border-outline-variant/20 mt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline">{t.sideNav.discoveredLabel}</span>
            <span className="font-headline text-sm font-bold">{discoveredCount}/5</span>
          </div>
          <div className="flex gap-1">
            {[0, 1, 2, 3, 4].map(i => (
              <div
                key={i}
                className={`h-1.5 flex-1 transition-all duration-500 ${
                  i < discoveredCount ? 'gold-leaf-gradient' : 'bg-outline-variant/20'
                }`}
              ></div>
            ))}
          </div>
        </div>
      </aside>

    </>
  )
}
