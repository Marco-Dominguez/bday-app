import { Link } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar'
import Footer from '../components/Footer'

export default function VinylPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <TopAppBar />
      <main className="flex-1 grid grid-cols-1 md:grid-cols-2 p-8 md:p-16 bg-surface">
        <div className="flex flex-col items-center justify-center border-r border-outline-variant/20">
          <h1 className="font-headline text-[8rem] font-black italic uppercase leading-none mb-12">El<br />Disco</h1>
          <div className="w-64 h-64 rounded-full bg-[#1a1a14] shadow-2xl flex items-center justify-center animate-[spin_4s_linear_infinite]">
            <div className="w-24 h-24 rounded-full bg-white border-4 border-[#1a1a14]"></div>
          </div>
        </div>
        <div className="p-16 bg-surface-container-low/30">
          <h2 className="font-headline text-5xl font-black uppercase mb-12">Tracklist</h2>
          <ul className="space-y-6">
            <li className="font-body text-2xl p-4 hover:bg-white cursor-pointer transition-colors border-b border-outline/10">01. A Night in Barcelona</li>
            <li className="font-body text-2xl p-4 hover:bg-white cursor-pointer transition-colors border-b border-outline/10">02. Whispers in Silk</li>
            <li className="font-body text-2xl p-4 bg-on-background text-background font-bold italic shadow-lg">03. Petrichor Melodies</li>
            <li className="font-body text-2xl p-4 hover:bg-white cursor-pointer transition-colors border-b border-outline/10">04. Gold Leaf Afternoon</li>
          </ul>
        </div>
      </main>
      <Footer />
    </div>
  )
}
