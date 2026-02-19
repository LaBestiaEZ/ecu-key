import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import GoogleLoginButton from './GoogleLoginButton';

const UserMenu = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef(null);

    // Cerrar menú al hacer click fuera
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    if (!isAuthenticated) {
        return <GoogleLoginButton />;
    }

    return (
        <div className="relative" ref={menuRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
                <img
                    src={user.picture}
                    alt={user.name}
                    className="w-9 h-9 rounded-full border-2 border-primary"
                    referrerPolicy="no-referrer"
                />
                <span className="hidden lg:block text-sm font-bold max-w-[120px] truncate">
                    {user.givenName || user.name}
                </span>
                <span className="material-symbols-outlined text-sm">
                    {isOpen ? 'expand_less' : 'expand_more'}
                </span>
            </button>

            {isOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-card-dark border border-border-dark rounded-xl shadow-xl overflow-hidden z-50">
                    <div className="px-4 py-3 border-b border-border-dark">
                        <p className="text-sm font-bold truncate">{user.name}</p>
                        <p className="text-xs text-zinc-400 truncate">{user.email}</p>
                    </div>

                    <div className="py-2">
                        <Link
                            to="/mi-panel"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-zinc-800 transition-colors"
                        >
                            <span className="material-symbols-outlined text-primary">dashboard</span>
                            Mis Citas
                        </Link>
                    </div>

                    <div className="border-t border-border-dark py-2">
                        <button
                            onClick={() => {
                                logout();
                                setIsOpen(false);
                            }}
                            className="flex items-center gap-3 w-full px-4 py-2 text-sm text-red-400 hover:bg-zinc-800 transition-colors"
                        >
                            <span className="material-symbols-outlined">logout</span>
                            Cerrar Sesión
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserMenu;
