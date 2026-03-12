import './style/global.css'
import Navbar from './Component/Navbar'
import Banner from './pages/Banner'
import Home from './pages/Home'
import Cart from './pages/Cart'
import Wishlist from './pages/Wishlist'
import Footer from './Component/Footer'


function App() {

  return (
    <>

      <Navbar />
      <Banner />
      <Home />
      <Cart />
      <Footer />
      <Wishlist/>
    </>
  )
}

export default App
