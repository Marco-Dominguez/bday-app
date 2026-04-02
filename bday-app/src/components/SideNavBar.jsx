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
]

export default function SideNavBar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <>
      {/* Toggle button — always visible */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed top-6 left-6 z-50 w-11 h-11 flex items-center justify-center bg-[#f6f4ea] dark:bg-[#252520] border border-outline-variant/20 shadow-lg hover:shadow-xl transition-all hover:scale-105 ${
          open ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        aria-label="Open menu"
      >
        <span className="material-symbols-outlined text-xl text-on-background dark:text-[#eae8dd]">menu</span>
      </button>

      {/* Backdrop */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/30 z-[55] transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Sidebar panel */}
      <aside
        className={`fixed left-0 top-0 h-full flex flex-col py-8 px-8 w-72 bg-[#f6f4ea] dark:bg-[#252520] border-r border-outline-variant/10 z-[60] transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Header with close button */}
        <div className="flex items-start justify-between mb-10">
          <div>
            <Link to="/" onClick={() => setOpen(false)} className="font-headline text-2xl font-black tracking-tighter italic text-on-background dark:text-[#eae8dd] block mb-1">
              THE CURATOR
            </Link>
            <p className="text-[11px] uppercase tracking-[0.4em] text-outline opacity-60">Birthday Edition</p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="w-9 h-9 flex items-center justify-center hover:bg-[#eae8dd] dark:hover:bg-[#383830] transition-colors mt-1 -mr-2"
            aria-label="Close menu"
          >
            <span className="material-symbols-outlined text-xl text-outline">close</span>
          </button>
        </div>

        <nav className="flex-grow space-y-1 overflow-y-auto">
          <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline/60 px-4 mb-2 block">Explore</span>
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`w-full text-left flex items-center space-x-4 px-4 py-4 font-label text-[12px] font-bold uppercase tracking-widest transition-all group ${
                isActive(item.path)
                  ? 'text-on-background dark:text-white bg-[#eae8dd] dark:bg-[#383830] shadow-sm'
                  : 'text-outline dark:text-[#a09f93] hover:bg-[#eae8dd] hover:text-on-background'
              }`}
            >
              <span className={`material-symbols-outlined text-lg transition-transform ${!isActive(item.path) ? 'group-hover:scale-110' : ''}`}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}

          <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline/60 px-4 mt-6 mb-2 block pt-4">Celebrate</span>
          {experienceItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className={`w-full text-left flex items-center space-x-4 px-4 py-4 font-label text-[12px] font-bold uppercase tracking-widest transition-all group ${
                isActive(item.path)
                  ? 'text-on-background dark:text-white bg-[#eae8dd] dark:bg-[#383830] shadow-sm'
                  : 'text-outline dark:text-[#a09f93] hover:bg-[#eae8dd] hover:text-on-background'
              }`}
            >
              <span className={`material-symbols-outlined text-lg transition-transform ${!isActive(item.path) ? 'group-hover:scale-110' : ''}`}>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <Link
          to="/gift-reveal"
          onClick={() => setOpen(false)}
          className="gold-leaf-gradient text-on-primary font-label text-[11px] uppercase tracking-[0.2em] py-5 px-6 mt-auto transition-transform hover:scale-[0.98] font-bold text-center block"
        >
          Open Gift
        </Link>
      </aside>
    </>
  )
}
