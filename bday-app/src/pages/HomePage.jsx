import { Link } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen paper-texture">
      <TopAppBar />
      <div className="flex flex-1 w-full max-w-[2400px] mx-auto">
        <SideNavBar />
        <main className="xl:ml-72 w-full p-8 md:p-20 mural-gradient min-h-screen">
          <section className="mb-32 max-w-6xl">
            <h1 className="font-headline text-8xl md:text-[11rem] font-black uppercase tracking-tighter leading-[0.85] mb-12">
              El Mural <br /> <span className="italic text-primary">de Regalos</span>
            </h1>
            <div className="flex items-center space-x-12">
              <div className="h-[1px] w-32 bg-primary"></div>
              <p className="font-body text-2xl italic text-on-surface-variant max-w-2xl leading-relaxed">
                A curated collection of artifacts, desires, and celebrations. <br className="hidden lg:block" /> A physical memory in a digital space.
              </p>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-x-16 relative items-start">
            {/* Balloons */}
            <div className="md:col-span-8 relative z-10 transform rotate-1 shadow-[0_40px_80px_rgba(56,56,48,0.12)] bg-white p-6 md:p-8">
              <div className="absolute -top-6 left-1/4 w-48 h-10 tape-overlay z-20"></div>
              <Link to="/gift-reveal">
                <img
                  alt="Balloons"
                  className="w-full aspect-[16/10] object-cover cursor-pointer hover:opacity-90 transition-opacity"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIkib_9CMDrogdpr16O5yBCXkuiq3MSSaICsPhZiMkt7fhkZZsypGwCMEB1AuL2rikr3W0bECU6Aa31gLiPINF8zBwUq7R6q5dgSL1Ya1LdOfKNKb07p_RiQKmtOa7hy6s1POQRZoOX2y-4qT0si_dei-a7_bBhAy6lG2G40hvuoeYiuvIYzgtqGhRWPGx_hNjBPR74Ird_EIFWPmw86qYQQkESC6CL685gHfKip97ReA_v7NyWf56ox80zTWg-C5epNefWoy_p60O"
                />
              </Link>
              <div className="mt-8 flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline mb-2">Registry Ref: 001 / Edition 24</span>
                  <span className="font-headline text-4xl font-black italic tracking-tight">THE GOLDEN ERA</span>
                </div>
              </div>
            </div>

            {/* Letter */}
            <div className="md:col-span-4 md:sticky md:top-40 bg-white p-12 md:p-16 shadow-[20px_20px_60px_rgba(0,0,0,0.05)] border-l-[12px] border-primary relative transform -rotate-1">
              <h2 className="font-headline text-5xl mb-8 italic font-bold">Dearest <br />Curator,</h2>
              <div className="space-y-6 font-body text-xl leading-relaxed text-on-surface/80">
                <p>This collection represents the tactile moments we cherish...</p>
                <Link to="/letter" className="text-primary hover:underline font-bold text-sm">Read Full Letter</Link>
              </div>
            </div>

            {/* Vinyl */}
            <div className="md:col-span-5 md:ml-20 md:-mt-20 relative z-30 group">
              <Link to="/vinyl">
                <div className="bg-on-background rounded-full aspect-square p-12 shadow-[0_50px_100px_rgba(0,0,0,0.3)] flex items-center justify-center cursor-pointer hover:rotate-[30deg] transition-transform duration-1000">
                  <div className="w-full h-full rounded-full border-[10px] border-white/5 flex items-center justify-center">
                    <div className="w-40 h-40 bg-primary-container rounded-full flex flex-col items-center justify-center text-center p-6 shadow-inner">
                      <span className="font-label text-[11px] uppercase tracking-tighter mb-2 font-bold">Curator Records</span>
                      <span className="font-headline text-[12px] font-black leading-none uppercase">SIDE A: <br />MEMORIES</span>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            {/* Cake */}
            <div className="md:col-span-4 md:col-start-8 bg-surface-container-highest p-4 shadow-2xl relative rotate-3">
              <Link to="/cake">
                <img
                  alt="Cake"
                  className="w-full grayscale hover:grayscale-0 transition-all duration-1000 scale-105 hover:scale-100 cursor-pointer"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcLwO6AdXgw94Homy5uNIzToae1WSkO6iCxLmqmqVcHZVMrMzyrMHnpknDhAnnSCkQXSPrRGi5nUGUUOYVmk-cuXVvGr1t-Jyh3fRSohnrf5c6L1XW-53SlCJ8PyrtpcjNK6OoPQI9toCGeBDB7CnCsq1k0DsEDx0zDv1t0QgoG21PLCB2NC3oXfeu4jVAms3KMwKJ0RtYGdqEAddBxgpDIvWqGKUpHyu-jMQMddANZ_S1k8qV43-aE-qtmHKfT-bUQhZXvpp_DBWu"
                />
              </Link>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
