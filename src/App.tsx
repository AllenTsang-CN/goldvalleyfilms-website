import { Navbar } from "@/sections/Navbar"
import { Hero } from "@/sections/Hero"
import { FeaturedFilms } from "@/sections/FeaturedFilms"
import { About } from "@/sections/About"
import { Stats } from "@/sections/Stats"
import { Services } from "@/sections/Services"
import { Process } from "@/sections/Process"
import { News } from "@/sections/News"
import { Contact } from "@/sections/Contact"
import { Footer } from "@/sections/Footer"
import { useScrollReveal } from "@/hooks/useReveal"

function App() {
  useScrollReveal()

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <FeaturedFilms />
        <About />
        <Stats />
        <Services />
        <Process />
        <News />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
