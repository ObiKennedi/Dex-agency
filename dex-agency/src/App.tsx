import Features from "./components/features/index.tsx"
import NavBar from "./components/header/index.tsx"
import Testimonials from "./components/testimonials/index.tsx"
import AboutSection from "./sections/about/index.tsx"
import Contact from "./sections/contact/index.tsx"
import Hero from "./sections/hero/index.tsx"
import ModelsSection from "./sections/models/index.tsx"
import Footer from "./components/footer/index.tsx"

function App() {

  return (
    <>
      <NavBar/>
      <main>
        <Hero/>
        <Features/>
        <ModelsSection/>
        <AboutSection/>
        <Testimonials/>
        <Contact/>
      </main>
      <Footer/>
    </>
  )
}

export default App
