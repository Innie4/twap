import Header from "./components/layout/Header"
import Hero from "./components/sections/Hero"
import About from "./components/sections/About"
import Programs from "./components/sections/Programs"
import Impact from "./components/sections/Impact"
import Partnerships from "./components/sections/Partnerships"
import GetInvolved from "./components/sections/GetInvolved"
import Footer from "./components/layout/Footer"
import LoadingSpinner from "./components/ui/LoadingSpinner"
import CursorTrail from "./components/ui/CursorTrail"
import InteractiveBackground from "./components/ui/InteractiveBackground"
import SmoothScroll from "./components/ui/SmoothScroll"

function App() {
  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <LoadingSpinner />
      <CursorTrail />
      <InteractiveBackground />
      <SmoothScroll />

      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Impact />
        <Partnerships />
        <GetInvolved />
      </main>
      <Footer />
    </div>
  )
}

export default App
