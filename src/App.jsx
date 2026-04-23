import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SubscribePopup from './components/SubscribePopup'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import ProductPage from './pages/ProductPage'
import PortfolioPage from './pages/PortfolioPage'
import ContactPage from './pages/ContactPage'
import CartPage from './pages/CartPage'
import './App.css'

export default function App() {
  const [popupOpen, setPopupOpen] = useState(false)

  return (
    <CartProvider>
      <BrowserRouter>
        <div className="app">
          <TopBar onSubscribe={() => setPopupOpen(true)} />
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage onSubscribe={() => setPopupOpen(true)} />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/shop/:slug" element={<ProductPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/cart" element={<CartPage />} />
            </Routes>
          </main>
          <Footer onSubscribe={() => setPopupOpen(true)} />
          <SubscribePopup open={popupOpen} onClose={() => setPopupOpen(false)} />
          <a href="#top" className="back-to-top" aria-label="Back to top">↑</a>
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}
