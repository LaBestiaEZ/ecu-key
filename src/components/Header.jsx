import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-6 md:px-20 py-4">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-12 text-primary">
            <img src={logo} alt="Ecu Key Murcia Logo" className="w-full h-full" />
          </div>
          <h1 className="text-xl font-black uppercase tracking-tighter italic">
            Ecu Key <span className="text-primary">Murcia</span>
          </h1>
        </Link>
        
        <nav className="hidden md:flex items-center gap-10">
          <Link className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" to="/">
            Inicio
          </Link>
          <Link className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" to="/citas">
            Citas
          </Link>
          <a className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" href="#contacto">
            Contacto
          </a>
          
        </nav>
        
        <div className="md:hidden">
          <span className="material-symbols-outlined text-3xl">menu</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
