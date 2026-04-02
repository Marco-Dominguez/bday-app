import TopAppBar from '../components/TopAppBar'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'

export default function LetterPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#fdffda]">
      <TopAppBar />
      <div className="flex flex-1 w-full max-w-[2400px] mx-auto">
        <SideNavBar />
        <main className="flex-1 xl:ml-72 p-8 md:p-12 lg:p-24 max-w-[1400px]">
          <article className="bg-white p-8 md:p-12 lg:p-24 shadow-2xl border-l-8 border-primary relative">
            <h1 className="font-headline text-5xl md:text-6xl lg:text-8xl font-black italic mb-8 md:mb-12">La Carta.</h1>
            <div className="space-y-8 font-body text-xl md:text-2xl leading-relaxed max-w-3xl">
              <p>Dearest friend, there is a certain magic in the way we curate our lives...</p>
              <p>When we first began &ldquo;The Curator,&rdquo; the intention was simple: capture the ephemeral.</p>
              <div className="pt-8 md:pt-12">
                <span className="font-label text-[11px] uppercase tracking-[0.4em] text-outline block mb-4">With love,</span>
                <p className="font-headline text-4xl md:text-5xl font-bold tracking-tighter italic text-primary">The Curator Team</p>
              </div>
            </div>
          </article>
        </main>
      </div>
      <Footer />
    </div>
  )
}
