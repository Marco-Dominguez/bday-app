import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'
import { useRequireDiscovery } from '../context/DiscoveryContext'
import t from '../locales/es.json'

export default function LetterPage() {
  useRequireDiscovery()
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <SideNavBar />
      <main className="flex-1 px-8 pt-20 pb-8 md:p-12 lg:p-24 max-w-[1400px] mx-auto w-full">
        <article className="bg-white p-8 md:p-12 lg:p-24 shadow-2xl border-l-8 border-primary relative">
          <h1 className="font-headline text-5xl md:text-6xl lg:text-8xl font-black italic mb-8 md:mb-12">{t.letterPage.title}</h1>
          <div className="space-y-8 font-body text-xl md:text-2xl leading-relaxed max-w-3xl">
            {t.letterPage.body.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <div className="pt-8 md:pt-12">
              <span className="font-label text-[11px] uppercase tracking-[0.4em] text-outline block mb-4">{t.letterPage.withLove}</span>
              <p className="font-headline text-4xl md:text-5xl font-bold tracking-tighter italic text-primary">{t.letterPage.from}</p>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  )
}
