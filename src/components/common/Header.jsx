import { Link, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import logo from '../../assets/logo.svg';
import UserMenu from '../auth/UserMenu';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleHomeClick = (e) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    closeMenu();
  };

  useEffect(() => {
    const handleOutside = (event) => {
      if (!isMenuOpen) return;
      const target = event.target;
      if (menuRef.current && menuRef.current.contains(target)) return;
      if (buttonRef.current && buttonRef.current.contains(target)) return;
      setIsMenuOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('touchstart', handleOutside);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('touchstart', handleOutside);
    };
  }, [isMenuOpen]);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-white/10 bg-background-dark/80 backdrop-blur-md px-6 md:px-20 py-4"
      style={{ paddingTop: 'env(safe-area-inset-top)', WebkitPaddingTop: 'env(safe-area-inset-top)' }}
    >
      <div className="max-w-[1200px] mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="size-12 text-primary">
            <img src={logo} alt="Ecu Key Murcia Logo" className="w-full h-full" />
          </div>
          <p className="text-xl font-black uppercase tracking-tighter italic" aria-label="Ecu Key Murcia">
            Ecu Key <span className="text-primary">Murcia</span>
          </p>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link
            className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
            to="/"
            onClick={handleHomeClick}
          >
            Inicio
          </Link>
          <Link className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" to="/servicios">
            Servicios
          </Link>
          <Link className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" to="/citas">
            Citas
          </Link>
          <Link className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors" to="/contacto">
            Contacto
          </Link>
          <UserMenu />
        </nav>

        <button
          className="md:hidden"
          onClick={toggleMenu}
          aria-label="Toggle menu"
          ref={buttonRef}
        >
          <span className="material-symbols-outlined text-3xl">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {/* Mobile Menu */}
      <nav ref={menuRef} className={`
        md:hidden 
        absolute left-0 right-0 top-full
        bg-background-dark/95 backdrop-blur-md
        border-b border-white/10
        transition-all duration-300 ease-in-out
        ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}
      `}>
        <div className="flex flex-col gap-4 px-6 py-6">
          <Link
            className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
            to="/"
            onClick={handleHomeClick}
          >
            Inicio
          </Link>
          <Link
            className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
            to="/servicios"
            onClick={closeMenu}
          >
            Servicios
          </Link>
          <Link
            className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
            to="/citas"
            onClick={closeMenu}
          >
            Citas
          </Link>
          <Link
            className="text-sm font-bold uppercase tracking-widest hover:text-primary transition-colors"
            to="/contacto"
            onClick={closeMenu}
          >
            Contacto
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
