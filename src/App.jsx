import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ScrollToTop from './components/ScrollToTop';
import RateProduct from './pages/RateProduct';
import ProductDetail from './pages/ProductDetail';
import Favorites from './pages/Favorites';
import About from './pages/About';
import FAQ from './pages/FAQ';
import Auth from './pages/Auth';
import Admin from './pages/Admin';
import Professionals from './pages/Professionals';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/calificar" element={<RateProduct />} />
            <Route path="/producto/:id" element={<ProductDetail />} />
            <Route path="/mis-favoritos" element={<Favorites />} />
            <Route path="/sobre-nosotros" element={<About />} />
            <Route path="/preguntas-frecuentes" element={<FAQ />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/administrativa" element={<Admin />} />
            <Route path="/profesionales" element={<Professionals />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  )
}

export default App
