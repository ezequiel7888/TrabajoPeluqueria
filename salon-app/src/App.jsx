import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Men from './pages/Men';
import Women from './pages/Women';
import Catalog from './pages/Catalog';
import Products from './pages/Products';
import Booking from './pages/Booking';
import Cart from './pages/Cart';
import Gallery from './pages/Gallery';
import Team from './pages/Team';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [pathname]);
  return null;
}

function Layout() {
  return (
    <div className="app">
      <Navbar />
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hombres" element={<Men />} />
          <Route path="/mujeres" element={<Women />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/productos" element={<Products />} />
          <Route path="/turnos" element={<Booking />} />
          <Route path="/carrito" element={<Cart />} />
          <Route path="/galeria" element={<Gallery />} />
          <Route path="/equipo" element={<Team />} />
          <Route path="/contacto" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout />
      </BrowserRouter>
    </CartProvider>
  );
}
