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
import { FilmDetail } from "@/sections/FilmDetail"
import { useScrollReveal } from "@/hooks/useReveal"
import { useHashRoute } from "@/hooks/useHashRoute"
import { getFilmBySlug, films } from "@/lib/content"

function HomePage() {
  useScrollReveal()
  return (
    <>
      <Hero />
      <FeaturedFilms />
      <About />
      <Stats />
      <Services />
      <Process />
      <News />
      <Contact />
    </>
  )
}

function App() {
  const route = useHashRoute()
  const film = route.name === "film" ? (getFilmBySlug(route.slug) ?? films[0]) : null

  return (
    <div className="relative min-h-screen bg-background">
      <Navbar />
      <main>
        {film ? <FilmDetail film={film} /> : <HomePage />}
      </main>
      <Footer />
    </div>
  )
}

export default App
