import { Routes, Route } from 'react-router-dom'
import Header from './components/Header.tsx'
import NotificationBanner from './components/NotificationBanner.tsx'
import Home from './pages/Home.tsx'
import Cart from './pages/Cart.tsx'
import Checkout from './pages/Checkout.tsx'
import ProductDetail from './pages/ProductDetail.tsx'
import Login from './pages/Login.tsx'
import Register from './pages/Register.tsx'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <NotificationBanner />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
