import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Scrapbook', path: '/', icon: 'auto_stories' },
  { label: 'The Letter', path: '/letter', icon: 'mail' },
  { label: 'Gift Ideas', path: '/gifts', icon: 'redeem' },
  { label: 'Our Archive', path: '/portfolio', icon: 'inventory_2' },
]

const experienceItems = [
  { label: 'The Vinyl', path: '/vinyl', icon: 'album' },
  { label: 'The Cake', path: '/cake', icon: 'cake' },
  { label: 'Open Gift', path: '/gift-reveal', icon: 'featured_play_list' },
]

export default function TopAppBar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <header className="bg-[#fdffda]/90 backdrop-blur-md dark:bg-[#1a1a14]/90 flex justify-between items-center w-full px-8 md:px-12 py-6 max-w-[2400px] mx-auto sticky top-0 z-[60] border-b border-outline-variant/20">
      <Link to="/" className="text-3xl font-black tracking-tighter text-on-background dark:text-[#eae8dd] italic font-headline">THE CURATOR</Link>

      {/* Desktop nav */}
      <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`font-label uppercase text-[11px] tracking-[0.3em] font-bold transition-colors ${
              isActive(item.path)
                ? 'text-primary dark:text-[#f5ce53] border-b-2 border-primary dark:border-[#f5ce53] pb-1'
                : 'text-outline dark:text-[#a09f93] hover:text-on-background dark:hover:text-white'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      {/* Mobile hamburger */}
      <button
        className="md:hidden p-2 -mr-2"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        <span className="material-symbols-outlined text-primary text-2xl">
          {menuOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Mobile overlay */}
      {menuOpen && (
        <div className="fixed inset-0 top-[65px] bg-surface/98 z-50 md:hidden overflow-y-auto">
          <nav className="flex flex-col p-8">
            <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline mb-4 font-bold">Explore</span>
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center space-x-4 px-4 py-4 font-label text-[13px] font-bold uppercase tracking-widest transition-colors ${
                  isActive(item.path)
                    ? 'text-on-background bg-surface-variant'
                    : 'text-outline hover:text-on-background hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}

            <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline mb-4 mt-8 font-bold">Celebrate</span>
            {experienceItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center space-x-4 px-4 py-4 font-label text-[13px] font-bold uppercase tracking-widest transition-colors ${
                  isActive(item.path)
                    ? 'text-on-background bg-surface-variant'
                    : 'text-outline hover:text-on-background hover:bg-surface-container'
                }`}
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
