import Header from './components/Header'
import Intro from './components/Intro'
import Gallery from './components/Gallery'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <div
        className="fixed inset-0 -z-10 scale-105 animate-bgdrift bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(11,10,20,0.55), rgba(11,10,20,0.92)), url(' + import.meta.env.BASE_URL + 'images/IMG_20210204_173523-01-01-01.jpeg)',
        }}
      />
      <Header />
      <main>
        <Intro />
        <Gallery />
      </main>
      <Footer />
    </>
  )
}
