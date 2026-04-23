import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import GoogleLoginButton from '../components/auth/GoogleLoginButton';
import SEO from '../components/common/SEO';

const MiPanel = () => {
    const { user, isAuthenticated, loading } = useAuth();
    const [appointments, setAppointments] = useState([]);
    const [loadingAppointments, setLoadingAppointments] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (!loading && isAuthenticated && user?.email) {
            fetchAppointments();
        } else if (!loading && !isAuthenticated) {
            setLoadingAppointments(false);
        }
    }, [loading, isAuthenticated, user]);

    const fetchAppointments = async () => {
        try {
            const response = await fetch(`/api/get-appointments?email=${encodeURIComponent(user.email)}`);
            if (response.ok) {
                const data = await response.json();
                setAppointments(data.appointments || []);
            } else {
                setError('Error al cargar las citas');
            }
        } catch (err) {
            setError('Error de conexión');
        } finally {
            setLoadingAppointments(false);
        }
    };

    const generateCalendarLink = (appointment) => {
        const startDate = new Date(`${appointment.fecha}T${appointment.hora}:00`);
        const endDate = new Date(startDate.getTime() + 60 * 60 * 1000); // 1 hora después

        const formatDate = (date) =>
            date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

        const params = new URLSearchParams({
            action: 'TEMPLATE',
            text: `Cita ECU Key: ${appointment.servicio}`,
            dates: `${formatDate(startDate)}/${formatDate(endDate)}`,
            details: `Vehículo: ${appointment.vehiculo}\nServicio: ${appointment.servicio}`,
            location: 'ECU Key Murcia',
        });

        return `https://calendar.google.com/calendar/render?${params.toString()}`;
    };

    const formatDate = (fecha) => {
        return new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };

    const isPastAppointment = (fecha, hora) => {
        const appointmentDate = new Date(`${fecha}T${hora}:00`);
        return appointmentDate < new Date();
    };

    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center carbon-pattern">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    // Not authenticated
    if (!isAuthenticated) {
        return (
            <>
                <SEO
                    title="Mi Panel - Iniciar Sesión | Ecu Key Murcia"
                    description="Accede a tu panel personal para gestionar tus citas en ECU Key Murcia"
                    noIndex
                />
                <div className="min-h-screen flex items-center justify-center carbon-pattern px-4">
                    <div className="bg-card-dark border border-border-dark rounded-3xl p-8 max-w-md w-full text-center">
                        <span className="material-symbols-outlined text-6xl text-primary mb-4">account_circle</span>
                        <h1 className="text-2xl font-black mb-2">Accede a tu Panel</h1>
                        <p className="text-zinc-400 mb-6">
                            Inicia sesión con Google para ver y gestionar tus citas
                        </p>
                        <div className="flex justify-center">
                            <GoogleLoginButton
                                onSuccess={() => navigate('/mi-panel')}
                            />
                        </div>
                        <p className="text-xs text-zinc-500 mt-6">
                            Al iniciar sesión podrás ver tu historial de citas y añadirlas a tu calendario personal
                        </p>
                    </div>
                </div>
            </>
        );
    }

    // Separate past and upcoming appointments
    const upcomingAppointments = appointments.filter(a => !isPastAppointment(a.fecha, a.hora));
    const pastAppointments = appointments.filter(a => isPastAppointment(a.fecha, a.hora));

    return (
        <>
            <SEO
                title="Mi Panel - Mis Citas | Ecu Key Murcia"
                description="Gestiona tus citas en ECU Key Murcia"
                noIndex
            />
            <div className="min-h-screen carbon-pattern">
                <main className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <img
                                src={user.picture}
                                alt={user.name}
                                className="w-14 h-14 rounded-full border-2 border-primary"
                                referrerPolicy="no-referrer"
                            />
                            <div>
                                <h1 className="text-2xl font-black">Hola, {user.givenName || user.name}</h1>
                                <p className="text-zinc-400 text-sm">{user.email}</p>
                            </div>
                        </div>
                        <Link
                            to="/citas"
                            className="bg-primary text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-[1.02] transition-all shadow-lg shadow-primary/30"
                        >
                            <span className="material-symbols-outlined">add</span>
                            Nueva Cita
                        </Link>
                    </div>

                    {loadingAppointments ? (
                        <div className="flex justify-center py-12">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                        </div>
                    ) : error ? (
                        <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6 text-center">
                            <span className="material-symbols-outlined text-red-400 text-4xl mb-2">error</span>
                            <p className="text-red-400">{error}</p>
                        </div>
                    ) : appointments.length === 0 ? (
                        <div className="bg-card-dark border border-border-dark rounded-3xl p-12 text-center">
                            <span className="material-symbols-outlined text-6xl text-zinc-600 mb-4">event_busy</span>
                            <h2 className="text-xl font-bold mb-2">No tienes citas aún</h2>
                            <p className="text-zinc-400 mb-6">
                                Reserva tu primera cita y aparecerá aquí
                            </p>
                            <Link
                                to="/citas"
                                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:scale-[1.02] transition-all"
                            >
                                <span className="material-symbols-outlined">calendar_add_on</span>
                                Reservar Cita
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {/* Upcoming appointments */}
                            {upcomingAppointments.length > 0 && (
                                <section>
                                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
                                        <span className="material-symbols-outlined text-primary">upcoming</span>
                                        Próximas Citas ({upcomingAppointments.length})
                                    </h2>
                                    <div className="space-y-4">
                                        {upcomingAppointments.map((appointment) => (
                                            <div
                                                key={appointment.id}
                                                className="bg-card-dark border-2 border-border-dark rounded-2xl p-6 hover:border-primary/50 transition-colors"
                                            >
                                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                    <div className="flex-1">
                                                        <div className="flex items-center gap-3 mb-2">
                                                            <span className="material-symbols-outlined text-primary">build</span>
                                                            <h3 className="font-bold text-lg">{appointment.servicio}</h3>
                                                        </div>
                                                        <div className="grid grid-cols-2 gap-4 text-sm">
                                                            <div className="flex items-center gap-2 text-zinc-400">
                                                                <span className="material-symbols-outlined text-sm">event</span>
                                                                <span className="capitalize">{formatDate(appointment.fecha)}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2 text-zinc-400">
                                                                <span className="material-symbols-outlined text-sm">schedule</span>
                                                                <span>{appointment.hora}</span>
                                                            </div>
                                                            <div className="flex items-center gap-2 text-zinc-400 col-span-2">
                                                                <span className="material-symbols-outlined text-sm">directions_car</span>
                                                                <span>{appointment.vehiculo}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <a
                                                        href={generateCalendarLink(appointment)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-2 px-4 py-2 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-xl transition-all font-bold text-sm"
                                                    >
                                                        <span className="material-symbols-outlined text-lg">calendar_add_on</span>
                                                        Añadir a Calendario
                                                    </a>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}

                            {/* Past appointments */}
                            {pastAppointments.length > 0 && (
                                <section>
                                    <h2 className="text-lg font-bold mb-4 flex items-center gap-2 text-zinc-500">
                                        <span className="material-symbols-outlined">history</span>
                                        Historial ({pastAppointments.length})
                                    </h2>
                                    <div className="space-y-3">
                                        {pastAppointments.map((appointment) => (
                                            <div
                                                key={appointment.id}
                                                className="bg-card-dark/50 border border-border-dark rounded-xl p-4 opacity-70"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <h3 className="font-bold">{appointment.servicio}</h3>
                                                        <p className="text-sm text-zinc-500">
                                                            {formatDate(appointment.fecha)} a las {appointment.hora} · {appointment.vehiculo}
                                                        </p>
                                                    </div>
                                                    <span className="material-symbols-outlined text-green-500">check_circle</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            )}
                        </div>
                    )}
                </main>
            </div>
        </>
    );
};

export default MiPanel;
