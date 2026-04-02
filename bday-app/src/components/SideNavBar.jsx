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
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <aside className="fixed left-0 top-0 h-full flex-col py-32 px-8 w-72 bg-[#f6f4ea] dark:bg-[#252520] border-r border-outline-variant/10 z-40 hidden xl:flex">
      <div className="mb-12">
        <h3 className="font-label text-[11px] font-bold uppercase tracking-[0.2em] text-primary mb-1">The Curator</h3>
        <p className="text-[11px] uppercase tracking-[0.4em] text-outline opacity-60">Birthday Edition</p>
      </div>

      <nav className="flex-grow space-y-1">
        <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline/60 px-4 mb-2 block">Explore</span>
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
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
        className="gold-leaf-gradient text-on-primary font-label text-[11px] uppercase tracking-[0.2em] py-5 px-6 mt-auto transition-transform hover:scale-[0.98] font-bold text-center block"
      >
        Open Gift
      </Link>
    </aside>
  )
}
