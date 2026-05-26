import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ScrollToTop from './components/common/ScrollToTop';
import ContactFloating from './components/common/ContactFloating';
import Home from './pages/Home';
import Citas from './pages/Citas';
import MiPanel from './pages/MiPanel';
import Contacto from './pages/Contacto';
import Servicios from './pages/Servicios';
import Reprogramacion from './pages/Reprogramacion';
import AumentoPotencia from './pages/AumentoPotencia';
import SistemasContaminacion from './pages/SistemasContaminacion';

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-300 dark">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/servicios/reprogramacion-llaves" element={<Reprogramacion />} />
            <Route path="/servicios/aumento-potencia" element={<AumentoPotencia />} />
            <Route path="/servicios/sistemas-contaminacion" element={<SistemasContaminacion />} />
            <Route path="/citas" element={<Citas />} />
            <Route path="/mi-panel" element={<MiPanel />} />
            <Route path="/contacto" element={<Contacto />} />
          </Routes>
          <Footer />
          <ContactFloating />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;

