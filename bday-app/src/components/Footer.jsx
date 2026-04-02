import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="bg-[#383830] dark:bg-[#12120f] w-full mt-0 px-8 md:px-12 py-16 md:py-24 flex flex-col items-center gap-8 md:gap-12 relative z-50 border-t border-outline/10">
      <div className="text-[#fdffda] font-black text-3xl md:text-4xl tracking-tighter italic">THE CURATOR</div>
      <div className="flex flex-wrap justify-center gap-8 md:gap-16">
        <Link to="/" className="font-label text-[12px] tracking-[0.3em] uppercase text-[#828177] hover:text-white transition-colors font-bold">Scrapbook</Link>
        <Link to="/letter" className="font-label text-[12px] tracking-[0.3em] uppercase text-[#828177] hover:text-white transition-colors font-bold">The Letter</Link>
        <Link to="/gifts" className="font-label text-[12px] tracking-[0.3em] uppercase text-[#828177] hover:text-white transition-colors font-bold">Gift Ideas</Link>
        <Link to="/gift-reveal" className="font-label text-[12px] tracking-[0.3em] uppercase text-[#828177] hover:text-white transition-colors font-bold">Open Gift</Link>
      </div>
      <div className="h-[1px] w-full max-w-lg bg-outline/20"></div>
      <p className="font-label text-[11px] tracking-[0.5em] uppercase text-[#828177] opacity-60 text-center">
        Made with love — Birthday Edition 2026
      </p>
    </footer>
  )
}
