import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import { useRequireDiscovery } from '../context/DiscoveryContext'

export default function VinylPage() {
  useRequireDiscovery()
  return (
    <div className="flex flex-col min-h-screen">
      <SideNavBar />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 p-6 md:p-16 bg-surface">
        <div className="flex flex-col items-center justify-center py-12 md:py-0 md:border-r border-outline-variant/20">
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl lg:text-[8rem] font-black italic uppercase leading-none mb-8 md:mb-12 text-center">El<br />Disco</h1>
          <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 rounded-full bg-[#1a1a14] shadow-2xl flex items-center justify-center animate-[spin_4s_linear_infinite]">
            <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-white border-4 border-[#1a1a14]"></div>
          </div>
        </div>
        <div className="p-6 md:p-16 bg-surface-container-low/30">
          <h2 className="font-headline text-3xl md:text-5xl font-black uppercase mb-8 md:mb-12">Tracklist</h2>
          <ul className="space-y-4 md:space-y-6">
            <li className="font-body text-base md:text-2xl p-3 md:p-4 hover:bg-white cursor-pointer transition-colors border-b border-outline/10">01. A Night in Barcelona</li>
            <li className="font-body text-base md:text-2xl p-3 md:p-4 hover:bg-white cursor-pointer transition-colors border-b border-outline/10">02. Whispers in Silk</li>
            <li className="font-body text-base md:text-2xl p-3 md:p-4 bg-on-background text-background font-bold italic shadow-lg">03. Petrichor Melodies</li>
            <li className="font-body text-base md:text-2xl p-3 md:p-4 hover:bg-white cursor-pointer transition-colors border-b border-outline/10">04. Gold Leaf Afternoon</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  )
}
