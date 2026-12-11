import Header from './components/Header'
import Intro from './components/Intro'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div id="background" />
      <Header />
      <main>
        <Intro />
        <Gallery />
      </main>
      <Footer />
    </>
  )
}
