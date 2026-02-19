import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de un AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Recuperar sesión de localStorage al cargar
    useEffect(() => {
        const savedUser = localStorage.getItem('ecukey_user');
        if (savedUser) {
            try {
                setUser(JSON.parse(savedUser));
            } catch (e) {
                localStorage.removeItem('ecukey_user');
            }
        }
        setLoading(false);
    }, []);

    const login = (userData) => {
        const userInfo = {
            id: userData.sub,
            email: userData.email,
            name: userData.name,
            picture: userData.picture,
            givenName: userData.given_name,
        };
        setUser(userInfo);
        localStorage.setItem('ecukey_user', JSON.stringify(userInfo));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('ecukey_user');
        // Revocar token de Google si está disponible
        if (window.google?.accounts?.id) {
            window.google.accounts.id.disableAutoSelect();
        }
    };

    const value = {
        user,
        loading,
        isAuthenticated: !!user,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthContext;
