import TopAppBar from '../components/TopAppBar'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'

export default function GiftsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-surface">
      <TopAppBar />
      <div className="flex flex-1 w-full max-w-[2400px] mx-auto">
        <SideNavBar />
        <main className="flex-1 xl:ml-72 px-6 md:px-12 lg:px-16 py-10 md:py-16">
          {/* Header */}
          <div className="max-w-5xl">
            <div className="flex justify-between items-start mb-2">
              <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline font-bold">Portfolio Exhibition // Autumn 2024</span>
              <div className="text-right hidden md:block">
                <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline block">Coordinates</span>
                <span className="font-headline text-sm font-bold tracking-tight">40.4168° N, 3.7038° W</span>
              </div>
            </div>
            <h1 className="font-headline text-7xl md:text-8xl lg:text-9xl font-black uppercase tracking-tighter leading-[0.85] mb-6">Mis Regalos</h1>
            <p className="font-body text-xl md:text-2xl italic text-on-surface-variant max-w-2xl leading-relaxed">
              A curated assembly of digital tokens and physical ephemera intended for the distinguished collector and the modern romantic.
            </p>
            <div className="h-[1px] w-full bg-outline-variant/30 mt-10 mb-12"></div>
          </div>

          {/* Gift Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 max-w-5xl">

            {/* Cine de Verano Club — Large Card */}
            <div className="lg:col-span-7 bg-surface-container-lowest shadow-xl">
              <div className="relative">
                <div className="absolute -top-4 left-1/4 w-40 h-8 tape-overlay z-10"></div>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLO745YsSGgtnaQCZZAFa4Ad6jhQ-iodAfWUAoFtXFFejr0bUguLB0DAClztg8EGW_msSB911hR88DML3-VioWqIecPo7XKzPmGU77lGhai8H7DNhnbUBVnHz3OAju-3jUtsLiOM6nI-DDf-pl8cXQ9A7QRSwvic894VcEPbW5Hp1Kb2bBkxfUqABd48s9weAPGhwdbrV9G7CQzR8GzudNz5bnRENqM5VvNoO7yTJiXzMR899yGPPFKfXaEadBGvws_rqvhfEJwv46"
                  alt="Cine de Verano Club"
                  className="w-full aspect-[16/10] object-cover"
                />
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline">Series 001 — Token 04</span>
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-primary border border-primary px-3 py-1 font-bold">Experience</span>
                </div>
                <h2 className="font-headline text-3xl md:text-4xl font-black uppercase tracking-tight mb-4">Cine de Verano Club</h2>
                <p className="font-body text-base md:text-lg italic text-on-surface-variant leading-relaxed mb-8">
                  Two premium passes for an open-air screening of vintage classics under the Mediterranean stars. Curated wine pairing and hand-woven linen blankets included.
                </p>
                <div className="flex flex-wrap items-end justify-between gap-4 pt-6 border-t border-outline-variant/20">
                  <div className="flex gap-8">
                    <div>
                      <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline block mb-1">Validity</span>
                      <span className="font-headline text-sm font-bold uppercase">Dec 31 2024</span>
                    </div>
                    <div>
                      <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline block mb-1">Location</span>
                      <span className="font-headline text-sm font-bold uppercase">Palacio Real</span>
                    </div>
                  </div>
                  <button className="bg-on-background text-background font-label text-[11px] uppercase tracking-[0.2em] px-6 py-3 font-bold hover:bg-on-background/90 transition-colors">
                    Claim Invitation
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 flex flex-col gap-8 lg:gap-10">

              {/* The Curated Closet */}
              <div className="bg-surface-container-lowest p-6 md:p-8 shadow-lg border border-outline-variant/15">
                <div className="flex items-start justify-between mb-4">
                  <span className="material-symbols-outlined text-2xl text-primary bg-primary-container p-2">storefront</span>
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-outline">Issue No. 1238</span>
                </div>
                <h3 className="font-headline text-2xl font-black uppercase tracking-tight mb-3">The Curated Closet</h3>
                <p className="font-body italic text-sm text-on-surface-variant mb-4">&ldquo;For the next piece in your personal gallery.&rdquo;</p>
                <div className="mb-4">
                  <span className="font-headline text-4xl font-black text-primary">$250</span>
                  <span className="font-headline text-lg font-black text-primary align-top">.00</span>
                </div>
                <div className="flex gap-3">
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-outline border border-outline-variant px-3 py-1">Store Credit</span>
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-outline border border-outline-variant px-3 py-1">Transferable</span>
                </div>
              </div>

              {/* Atelier Pottery Workshop */}
              <div className="bg-surface-container-lowest p-6 md:p-8 shadow-lg border border-outline-variant/15">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] text-outline">Voucher #882</span>
                  <span className="material-symbols-outlined text-xl text-outline">palette</span>
                </div>
                <h3 className="font-headline text-2xl font-black uppercase tracking-tight mb-3">Atelier Pottery Workshop</h3>
                <p className="font-body italic text-sm text-on-surface-variant mb-6">
                  Private masterclass for two at the historic Barrio de las Letras studio. All materials and kiln firing included.
                </p>
                <div className="flex items-center gap-2 text-outline">
                  <span className="material-symbols-outlined text-lg text-primary">verified</span>
                  <span className="font-label text-[11px] uppercase tracking-[0.15em] font-bold">Verified Merchant</span>
                </div>
              </div>
            </div>

            {/* Bottom Row */}

            {/* Rare Book Subscription */}
            <div className="lg:col-span-5 bg-surface-container-lowest p-6 md:p-8 shadow-lg border border-outline-variant/15 flex gap-6 relative">
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-primary text-on-primary font-label text-[12px] font-bold flex items-center justify-center">03</div>
              <div className="w-24 md:w-28 flex-shrink-0">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcLwO6AdXgw94Homy5uNIzToae1WSkO6iCxLmqmqVcHZVMrMzyrMHnpknDhAnnSCkQXSPrRGi5nUGUUOYVmk-cuXVvGr1t-Jyh3fRSohnrf5c6L1XW-53SlCJ8PyrtpcjNK6OoPQI9toCGeBDB7CnCsq1k0DsEDx0zDv1t0QgoG21PLCB2NC3oXfeu4jVAms3KMwKJ0RtYGdqEAddBxgpDIvWqGKUpHyu-jMQMddANZ_S1k8qV43-aE-qtmHKfT-bUQhZXvpp_DBWu"
                  alt="Rare Book Subscription"
                  className="w-full aspect-[3/4] object-cover grayscale"
                />
              </div>
              <div className="flex flex-col justify-between">
                <div>
                  <span className="font-label text-[11px] uppercase tracking-[0.2em] text-outline block mb-1">Annual Service</span>
                  <h3 className="font-headline text-xl md:text-2xl font-black uppercase tracking-tight mb-2">Rare Book Subscription</h3>
                  <p className="font-body italic text-sm text-on-surface-variant leading-relaxed">
                    Twelve months of meticulously selected first-editions and rare finds delivered to your study.
                  </p>
                </div>
                <span className="font-label text-[11px] uppercase tracking-[0.15em] text-on-background font-bold mt-4 inline-flex items-center gap-1 cursor-pointer hover:text-primary transition-colors">
                  Discover the Library <span className="text-base">→</span>
                </span>
              </div>
            </div>

            {/* The Collector's Archive */}
            <div className="lg:col-span-7 bg-on-background text-background p-8 md:p-10 shadow-xl relative overflow-hidden">
              <span className="font-label text-[11px] uppercase tracking-[0.3em] text-outline block mb-4">Membership Portal</span>
              <h3 className="font-headline text-4xl md:text-5xl lg:text-6xl font-black italic uppercase leading-[0.9] mb-6">The Collector&rsquo;s Archive</h3>
              <p className="font-body text-base md:text-lg italic text-[#a09f93] leading-relaxed max-w-md mb-8">
                Synchronize your physical collection with our digital vault. Every token becomes a permanent memory in your editorial workspace.
              </p>
              <button className="gold-leaf-gradient text-on-primary font-label text-[11px] uppercase tracking-[0.2em] px-8 py-4 font-bold hover:scale-[0.98] transition-transform">
                Enter Private Vault
              </button>
              {/* Decorative image peek */}
              <div className="absolute -right-4 -bottom-4 w-40 h-48 opacity-60 rotate-6 hidden md:block">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIkib_9CMDrogdpr16O5yBCXkuiq3MSSaICsPhZiMkt7fhkZZsypGwCMEB1AuL2rikr3W0bECU6Aa31gLiPINF8zBwUq7R6q5dgSL1Ya1LdOfKNKb07p_RiQKmtOa7hy6s1POQRZoOX2y-4qT0si_dei-a7_bBhAy6lG2G40hvuoeYiuvIYzgtqGhRWPGx_hNjBPR74Ird_EIFWPmw86qYQQkESC6CL685gHfKip97ReA_v7NyWf56ox80zTWg-C5epNefWoy_p60O"
                  alt=""
                  className="w-full h-full object-cover shadow-lg"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
