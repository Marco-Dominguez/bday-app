import TopAppBar from '../components/TopAppBar'
import SideNavBar from '../components/SideNavBar'
import Footer from '../components/Footer'

export default function PortfolioPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <TopAppBar />
      <div className="flex flex-1 w-full max-w-[1920px] mx-auto">
        <SideNavBar />
        <main className="flex-1 xl:ml-72 px-12 py-12">
          <div className="max-w-7xl mx-auto">
            <header className="mb-16 border-b border-outline-variant/30 pb-12">
              <h1 className="font-headline text-8xl font-black text-on-background uppercase leading-[0.85] tracking-tighter">The Archive</h1>
            </header>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-surface-container-highest p-0.5 shadow-xl">
                <div className="aspect-[16/9] overflow-hidden">
                  <img
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLO745YsSGgtnaQCZZAFa4Ad6jhQ-iodAfWUAoFtXFFejr0bUguLB0DAClztg8EGW_msSB911hR88DML3-VioWqIecPo7XKzPmGU77lGhai8H7DNhnbUBVnHz3OAju-3jUtsLiOM6nI-DDf-pl8cXQ9A7QRSwvic894VcEPbW5Hp1Kb2bBkxfUqABd48s9weAPGhwdbrV9G7CQzR8GzudNz5bnRENqM5VvNoO7yTJiXzMR899yGPPFKfXaEadBGvws_rqvhfEJwv46"
                    alt="Portfolio"
                  />
                </div>
                <div className="p-10">
                  <h3 className="font-headline text-5xl font-black uppercase tracking-tight">Cine de Verano Club</h3>
                </div>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-8">
                <div className="bg-surface-container-low p-8 shadow-lg">
                  <h4 className="font-headline text-2xl font-bold uppercase tracking-tight">The Curated Closet</h4>
                  <div className="text-5xl font-black text-primary mt-4">$250.00</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  )
}
