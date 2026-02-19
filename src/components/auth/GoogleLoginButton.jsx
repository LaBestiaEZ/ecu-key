import { useEffect, useRef } from 'react';
import { useAuth } from '../../context/AuthContext';

const GoogleLoginButton = ({ onSuccess, onError, text = 'signin_with' }) => {
    const { login } = useAuth();
    const buttonRef = useRef(null);
    const initialized = useRef(false);

    useEffect(() => {
        const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;

        if (!clientId) {
            console.error('VITE_GOOGLE_CLIENT_ID no está configurado');
            return;
        }

        // Cargar script de Google Identity Services
        const loadGoogleScript = () => {
            if (document.getElementById('google-identity-script')) {
                initializeGoogle();
                return;
            }

            const script = document.createElement('script');
            script.id = 'google-identity-script';
            script.src = 'https://accounts.google.com/gsi/client';
            script.async = true;
            script.defer = true;
            script.onload = initializeGoogle;
            document.body.appendChild(script);
        };

        const initializeGoogle = () => {
            if (initialized.current || !window.google?.accounts?.id) return;

            window.google.accounts.id.initialize({
                client_id: clientId,
                callback: handleCredentialResponse,
                auto_select: false,
                cancel_on_tap_outside: true,
            });

            if (buttonRef.current) {
                window.google.accounts.id.renderButton(buttonRef.current, {
                    theme: 'filled_black',
                    size: 'large',
                    text: text,
                    shape: 'rectangular',
                    logo_alignment: 'left',
                    width: 220,
                });
            }

            initialized.current = true;
        };

        const handleCredentialResponse = (response) => {
            try {
                // Decodificar JWT para obtener info del usuario
                const payload = JSON.parse(atob(response.credential.split('.')[1]));
                login(payload);
                onSuccess?.(payload);
            } catch (error) {
                console.error('Error al procesar credencial de Google:', error);
                onError?.(error);
            }
        };

        loadGoogleScript();

        return () => {
            initialized.current = false;
        };
    }, [login, onSuccess, onError, text]);

    return <div ref={buttonRef} className="google-login-button" />;
};

export default GoogleLoginButton;
