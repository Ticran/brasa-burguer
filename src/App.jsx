import Navbar from './components/sections/Navbar'
import Hero from './components/sections/Hero'
import PromoStrip from './components/sections/PromoStrip'
import Featured from './components/sections/Featured'
import MenuSection from './components/sections/MenuSection'
import Story from './components/sections/Story'
import Smokehouse from './components/sections/Smokehouse'
import Reviews from './components/sections/Reviews'
import Visit from './components/sections/Visit'
import Footer from './components/sections/Footer'
import OrderDrawer from './components/sections/OrderDrawer'
import Toast from './components/ui/Toast'

export default function App() {
  return (
    <>
      <a
        href="#destacadas"
        className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-full bg-crema px-4 py-2 font-semibold text-hollin focus:translate-y-0"
      >
        Saltar al contenido
      </a>
      <Navbar />
      <main className="overflow-x-clip">
        <Hero />
        <PromoStrip />
        <Featured />
        <MenuSection />
        <div className="py-6">
          <Story />
        </div>
        <Smokehouse />
        <Reviews />
        <Visit />
      </main>
      <Footer />
      <OrderDrawer />
      <Toast />
    </>
  )
}
