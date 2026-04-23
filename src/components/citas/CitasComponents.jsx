import { useState, useContext } from 'react';
import { useAuth } from '../../context/AuthContext';

const ServicioCard = ({ icon, titulo, descripcion, logos, variant = 'default', onClick }) => {
  return (
    <div className="group relative bg-white dark:bg-card-dark border-2 border-zinc-200 dark:border-border-dark p-6 rounded-2xl hover:border-primary transition-all cursor-pointer overflow-hidden shadow-sm">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 -mr-10 -mt-10 rounded-full group-hover:bg-primary/10 transition-colors"></div>
      <div className="relative">
        <div className="flex justify-between items-start mb-4">
          <span className="material-symbols-outlined text-primary text-4xl">{icon}</span>
          {logos && (
            <div className="flex gap-1 opacity-60">
              {logos.map((logo, index) => (
                <img
                  key={index}
                  alt="Brand logo"
                  className="w-5 h-5 grayscale group-hover:grayscale-0 transition-all"
                  src={logo}
                />
              ))}
            </div>
          )}
        </div>
        <h4 className="text-xl font-black mb-2">{titulo}</h4>
        <p className="text-sm text-slate-500 dark:text-zinc-400 mb-6">{descripcion}</p>
        {variant === 'primary' ? (
          <button onClick={onClick} className="w-full bg-primary text-white py-3 rounded-xl text-sm font-bold transition-all shadow-md">
            Seleccionar Servicio
          </button>
        ) : (
          <button onClick={onClick} className="w-full bg-slate-100 dark:bg-zinc-800 hover:bg-primary hover:text-white dark:hover:bg-primary py-3 rounded-xl text-sm font-bold transition-all">
            Seleccionar Servicio
          </button>
        )}
      </div>
    </div>
  );
};

const ServicioMiniCard = ({ icon, titulo, descripcion, onClick }) => {
  return (
    <div className="bg-white dark:bg-card-dark border border-zinc-200 dark:border-border-dark p-5 rounded-xl hover:border-primary/50 transition-all cursor-pointer">
      <span className="material-symbols-outlined text-primary text-3xl mb-3">{icon}</span>
      <h4 className="text-lg font-bold mb-1">{titulo}</h4>
      <p className="text-sm text-slate-500 dark:text-zinc-400 mb-4">{descripcion}</p>
      <button onClick={onClick} className="w-full border border-zinc-200 dark:border-border-dark hover:bg-zinc-100 dark:hover:bg-zinc-800 py-2 rounded-lg text-xs font-semibold">
        Configurar Cita
      </button>
    </div>
  );
};

const Opinion = ({ texto, nombre, vehiculo, avatar }) => {
  return (
    <div className="bg-white dark:bg-card-dark p-4 rounded-xl border border-zinc-200 dark:border-border-dark italic text-sm">
      <p className="mb-3">"{texto}"</p>
      <div className="flex items-center gap-3 not-italic">
        <div
          className="w-8 h-8 rounded-full bg-slate-300"
          style={{ backgroundImage: `url('${avatar}')`, backgroundSize: 'cover' }}
        />
        <div>
          <p className="font-bold text-xs">{nombre}</p>
          <p className="text-[10px] text-zinc-500">{vehiculo}</p>
        </div>
      </div>
    </div>
  );
};

const CalendarioCitas = () => {
  const { user, isAuthenticated } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [selectedService, setSelectedService] = useState('Duplicado de Llaves');
  const [vehiculo, setVehiculo] = useState('');
  const [nombre, setNombre] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [telefono, setTelefono] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [horariosDisponibles, setHorariosDisponibles] = useState([]);

  const horarios = ['09:00', '10:30', '12:00', '16:00', '17:30', '19:00'];

  const formatDate = (date) => {
    return date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
  };

  const formatDateForAPI = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];

    // Días del mes anterior (grises)
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    const prevMonthDays = startingDayOfWeek === 0 ? 6 : startingDayOfWeek - 1;
    for (let i = prevMonthDays; i > 0; i--) {
      days.push({
        day: prevMonthLastDay - i + 1,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevMonthLastDay - i + 1)
      });
    }

    // Días del mes actual
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        isCurrentMonth: true,
        date: new Date(year, month, i)
      });
    }

    // Días del mes siguiente (grises)
    const remainingDays = 42 - days.length; // 6 semanas * 7 días
    for (let i = 1; i <= remainingDays; i++) {
      days.push({
        day: i,
        isCurrentMonth: false,
        date: new Date(year, month + 1, i)
      });
    }

    return days;
  };

  const isSameDay = (date1, date2) => {
    return date1.getDate() === date2.getDate() &&
      date1.getMonth() === date2.getMonth() &&
      date1.getFullYear() === date2.getFullYear();
  };

  const isPastDate = (date) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const checkDate = new Date(date);
    checkDate.setHours(0, 0, 0, 0);
    return checkDate < today;
  };

  const isTimeSlotTooSoon = (date, timeStr) => {
    // Crear fecha/hora combinada del slot seleccionado
    const [hours, minutes] = timeStr.split(':').map(Number);
    const slotDateTime = new Date(date);
    slotDateTime.setHours(hours, minutes, 0, 0);

    // Calcular 6 horas desde ahora
    const now = new Date();
    const minimumDateTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);

    return slotDateTime < minimumDateTime;
  };

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const handleDateClick = (date) => {
    if (!isPastDate(date)) {
      setSelectedDate(date);
      checkAvailability(date);
    }
  };

  const checkAvailability = async (date) => {
    setLoadingAvailability(true);
    try {
      const response = await fetch('/api/check-availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fecha: formatDateForAPI(date),
          horarios
        })
      });

      if (response.ok) {
        const data = await response.json();
        setHorariosDisponibles(data.availability);
      } else {
        // Si falla la comprobación, asumimos que todas las horas están disponibles
        setHorariosDisponibles(horarios.map(h => ({ hora: h, available: true })));
      }
    } catch (error) {
      console.error('Error checking availability:', error);
      // Si falla la comprobación, asumimos que todas las horas están disponibles
      setHorariosDisponibles(horarios.map(h => ({ hora: h, available: true })));
    } finally {
      setLoadingAvailability(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!vehiculo || !nombre || !telefono || !email) {
      setMessage({ type: 'error', text: 'Por favor completa todos los campos' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/api/create-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fecha: formatDateForAPI(selectedDate),
          hora: selectedTime,
          vehiculo,
          nombre,
          email,
          telefono,
          servicio: selectedService
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: '¡Cita confirmada con éxito!',
          eventLink: data.eventLink
        });
        // No reiniciar automáticamente, mostrar mensaje de éxito
      } else {
        // Si la API devuelve 409 => franja ocupada
        if (response.status === 409) {
          setMessage({ type: 'error', text: data.error || 'La franja seleccionada ya está ocupada. Elige otra.' });
          // Volver al paso de hora para que el usuario elija otra franja
          setCurrentStep(3);
        } else {
          setMessage({ type: 'error', text: data.error || 'Error al crear la cita' });
        }
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error de conexión. Inténtalo de nuevo.' });
    } finally {
      setLoading(false);
    }
  };

  const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
  const calendarDays = getDaysInMonth(currentMonth);

  return (
    <div className="w-full max-w-full">
      <div className="bg-white dark:bg-card-dark border-2 border-zinc-200 dark:border-border-dark rounded-3xl overflow-hidden shadow-2xl shadow-primary/5 flex flex-col w-full h-[700px] md:h-[700px] lg:h-[750px]">
        {/* Step Indicator */}
        <div className="bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-border-dark p-6">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {[
              { number: 1, label: 'Servicio' },
              { number: 2, label: 'Fecha' },
              { number: 3, label: 'Hora' },
              { number: 4, label: 'Confirmar' }
            ].map((step, index) => (
              <div key={step.number} className="flex flex-col items-center gap-2 relative flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold z-10 ${currentStep >= step.number
                  ? 'bg-primary text-white'
                  : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'
                  }`}>
                  {step.number}
                </div>
                <span className={`text-xs font-bold uppercase tracking-wider ${currentStep >= step.number ? 'text-primary' : 'text-zinc-500'
                  }`}>
                  {step.label}
                </span>
                {index < 3 && (
                  <div className={`absolute top-5 left-[60%] w-full h-[2px] hidden sm:block ${currentStep > step.number ? 'bg-primary' : 'bg-zinc-200 dark:bg-zinc-800'
                    }`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Success Message Screen */}
        {message.type === 'success' && message.eventLink && (
          <div className="p-6 md:p-8 flex-1 flex flex-col items-center justify-center text-center">
            <div className="mb-6">
              <svg className="mx-auto h-20 w-20 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white mb-4">
              ¡Cita Confirmada!
            </h2>
            <p className="text-lg text-gray-600 dark:text-zinc-400 mb-8 max-w-md">
              Tu cita ha sido agendada correctamente. Recibirás un correo de confirmación con los detalles.
            </p>
            <div className="bg-zinc-50 dark:bg-zinc-900 rounded-2xl p-6 mb-8 max-w-lg w-full border-2 border-zinc-200 dark:border-border-dark">
              <div className="text-left space-y-3">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">build</span>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-zinc-500 uppercase tracking-wider font-bold">Servicio</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedService}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">event</span>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-zinc-500 uppercase tracking-wider font-bold">Fecha</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">
                      {selectedDate?.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">schedule</span>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-zinc-500 uppercase tracking-wider font-bold">Hora</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">{selectedTime}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-primary mt-0.5">directions_car</span>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-zinc-500 uppercase tracking-wider font-bold">Vehículo</p>
                    <p className="text-base font-semibold text-gray-900 dark:text-white">{vehiculo}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={message.eventLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-xl transition-colors font-bold"
              >
                <span className="material-symbols-outlined">event</span>
                Ver en Google Calendar
              </a>
              <button
                onClick={() => {
                  setCurrentStep(1);
                  setSelectedService(null);
                  setSelectedDate(new Date());
                  setSelectedTime('09:00');
                  setVehiculo('');
                  setNombre('');
                  setTelefono('');
                  setMessage({ type: '', text: '' });
                }}
                className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-red-700 transition-colors font-bold"
              >
                Agendar Otra Cita
              </button>
            </div>
          </div>
        )}

        {/* Step 1: Selección de servicio */}
        {currentStep === 1 && !message.eventLink && (
          <div className="p-6 md:p-8 flex-1 flex flex-col">
            <div className="mb-4">
              <h4 className="text-xl md:text-2xl font-black mb-1">Paso 1: Selecciona un Servicio</h4>
              <p className="text-slate-500 dark:text-zinc-400 text-sm">Elige el trabajo que necesitas.</p>
            </div>
            <div className="grid grid-cols-2 gap-3 flex-1 content-start">
              {[
                { id: 'duplicado', icon: 'vpn_key', titulo: 'Duplicado de Llaves', desc: 'Copia de mandos' },
                { id: 'perdida', icon: 'lock_reset', titulo: 'Pérdida Total', desc: 'Sin original' },
                { id: 'reprogramacion', icon: 'speed', titulo: 'Reprogramación', desc: 'Stage 1/2' },
                { id: 'diagnostico', icon: 'settings_suggest', titulo: 'Diagnóstico', desc: 'Fallos OBD' }
              ].map((servicio) => (
                <button
                  key={servicio.id}
                  onClick={() => setSelectedService(servicio.titulo)}
                  className={`text-left p-3 rounded-2xl transition-all relative ${selectedService === servicio.titulo
                    ? 'bg-zinc-50 dark:bg-background-dark border-2 border-primary'
                    : 'bg-white dark:bg-card-dark border-2 border-zinc-100 dark:border-border-dark hover:border-primary/50'
                    }`}
                >
                  <span className={`material-symbols-outlined text-3xl mb-2 block ${selectedService === servicio.titulo ? 'text-primary' : 'text-zinc-400'
                    }`}>
                    {servicio.icon}
                  </span>
                  <h5 className="text-sm font-bold mb-1">{servicio.titulo}</h5>
                  <p className="text-xs text-slate-500 dark:text-zinc-400">{servicio.desc}</p>
                  {selectedService === servicio.titulo && (
                    <div className="absolute top-4 right-4 text-primary">
                      <span className="material-symbols-outlined">check_circle</span>
                    </div>
                  )}
                </button>
              ))}
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setCurrentStep(2)}
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary/30 text-sm"
              >
                Siguiente Paso
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Fecha */}
        {currentStep === 2 && !message.eventLink && (
          <div className="p-3 md:p-6 flex-1 flex flex-col">
            <div className="mb-2 flex items-center justify-between">
              <div>
                <h4 className="text-lg md:text-xl font-black mb-1">Paso 2: Selecciona la Fecha</h4>
                <p className="text-slate-500 dark:text-zinc-400 text-xs">Elige el día para tu cita.</p>
              </div>
              <button onClick={() => setCurrentStep(1)} className="text-xs font-bold text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">arrow_back</span> Volver
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center">
              {/* Calendario */}
              <div className="space-y-2 w-full max-w-md">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm capitalize">{monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded"
                      aria-label="Mes anterior"
                    >
                      <span className="material-symbols-outlined">chevron_left</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded"
                      aria-label="Mes siguiente"
                    >
                      <span className="material-symbols-outlined">chevron_right</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold text-zinc-500 mb-1">
                  <span>L</span><span>M</span><span>X</span><span>J</span><span>V</span><span>S</span><span>D</span>
                </div>

                <div className="grid grid-cols-7 gap-1">
                  {calendarDays.map((dayInfo, index) => {
                    const isSelected = isSameDay(dayInfo.date, selectedDate);
                    const isPast = isPastDate(dayInfo.date);
                    const isToday = isSameDay(dayInfo.date, new Date());

                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleDateClick(dayInfo.date)}
                        disabled={isPast}
                        aria-label={`Seleccionar ${dayInfo.date.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}`}
                        className={`aspect-square text-xs flex items-center justify-center rounded-lg transition-all ${!dayInfo.isCurrentMonth
                          ? 'text-zinc-400 opacity-30'
                          : isPast
                            ? 'text-zinc-400 opacity-50 cursor-not-allowed'
                            : isSelected
                              ? 'bg-primary text-white font-bold ring-2 ring-primary/20'
                              : isToday
                                ? 'bg-slate-100 dark:bg-zinc-800 font-bold'
                                : 'hover:bg-slate-100 dark:hover:bg-zinc-800'
                          }`}
                      >
                        {dayInfo.day}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => setCurrentStep(3)}
                disabled={!selectedDate}
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-[1.02] transition-all shadow-xl shadow-primary/30 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continuar
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Hora */}
        {currentStep === 3 && !message.eventLink && (
          <div className="p-4 md:p-6 flex-1 flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h4 className="text-lg md:text-xl font-black mb-1">Paso 3: Selecciona la Hora</h4>
                <p className="text-slate-500 dark:text-zinc-400 text-xs">Elige el horario disponible.</p>
              </div>
              <button onClick={() => setCurrentStep(2)} className="text-xs font-bold text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">arrow_back</span> Volver
              </button>
            </div>
            <div className="flex-1 flex items-center justify-center">
              {/* Horas */}
              <div className="space-y-3 w-full max-w-md">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 text-center">
                  {loadingAvailability ? 'Comprobando disponibilidad...' : `Horas Disponibles para ${selectedDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}`}
                </p>
                {loadingAvailability ? (
                  <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {(horariosDisponibles.length > 0 ? horariosDisponibles : horarios.map(h => ({ hora: h, available: true }))).map(({ hora, available }) => {
                      const isTooSoon = isTimeSlotTooSoon(selectedDate, hora);
                      const isDisabled = !available || isTooSoon;

                      return (
                        <button
                          key={hora}
                          type="button"
                          onClick={() => !isDisabled && setSelectedTime(hora)}
                          disabled={isDisabled}
                          className={`py-3 text-sm border rounded-lg font-bold transition-all relative ${isDisabled
                            ? 'border-zinc-200 dark:border-border-dark bg-zinc-100 dark:bg-zinc-900 text-zinc-400 cursor-not-allowed opacity-50'
                            : selectedTime === hora
                              ? 'border-primary text-primary bg-primary/5'
                              : 'border-zinc-200 dark:border-border-dark hover:border-primary'
                            }`}
                        >
                          {hora}
                          {!available && (
                            <span className="absolute top-1 right-1 text-xs text-red-500" title="Hora ocupada">
                              <span className="material-symbols-outlined text-sm">event_busy</span>
                            </span>
                          )}
                          {available && isTooSoon && (
                            <span className="absolute top-1 right-1 text-xs text-orange-500" title="Menos de 6h de antelación">
                              <span className="material-symbols-outlined text-sm">schedule</span>
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <button
                onClick={() => setCurrentStep(4)}
                disabled={!selectedTime}
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-[1.02] transition-all shadow-xl shadow-primary/30 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Continuar
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Confirmar */}
        {currentStep === 4 && !message.eventLink && (
          <div className="p-4 md:p-6 flex-1 flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h4 className="text-lg md:text-xl font-black mb-1">Paso 4: Confirmar Datos</h4>
                <p className="text-slate-500 dark:text-zinc-400 text-xs">Últimos detalles.</p>
              </div>
              <button onClick={() => setCurrentStep(3)} className="text-xs font-bold text-primary flex items-center gap-1">
                <span className="material-symbols-outlined text-sm">arrow_back</span> Volver
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3 flex-1 flex flex-col" aria-busy={loading}>
              <div className="grid grid-cols-1 gap-2">
                <div className="space-y-1">
                  <label htmlFor="cita-vehiculo" className="text-xs font-bold text-slate-700 dark:text-zinc-300">Vehículo (Marca y Modelo)</label>
                  <input
                    id="cita-vehiculo"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-border-dark rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary/60 focus:ring-offset-1 focus:ring-offset-zinc-900 focus:border-primary transition-all"
                    placeholder="Ej: Audi A4 2021"
                    type="text"
                    value={vehiculo}
                    onChange={(e) => setVehiculo(e.target.value)}
                    autoComplete="organization-title"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="cita-nombre" className="text-xs font-bold text-slate-700 dark:text-zinc-300">Nombre Completo</label>
                  <input
                    id="cita-nombre"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-border-dark rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary/60 focus:ring-offset-1 focus:ring-offset-zinc-900 focus:border-primary transition-all"
                    placeholder="Tu nombre"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="cita-email" className="text-xs font-bold text-slate-700 dark:text-zinc-300">Email (para confirmación)</label>
                  <input
                    id="cita-email"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-border-dark rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary/60 focus:ring-offset-1 focus:ring-offset-zinc-900 focus:border-primary transition-all"
                    placeholder="tu@email.com"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="cita-telefono" className="text-xs font-bold text-slate-700 dark:text-zinc-300">Teléfono de Contacto</label>
                  <input
                    id="cita-telefono"
                    className="w-full bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-border-dark rounded-xl px-3 py-2 text-sm focus:ring-2 focus:ring-primary/60 focus:ring-offset-1 focus:ring-offset-zinc-900 focus:border-primary transition-all"
                    placeholder="+34 600 000 000"
                    type="tel"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    autoComplete="tel"
                    required
                  />
                </div>
              </div>

              <div className="bg-zinc-50 dark:bg-zinc-900 p-3 rounded-2xl border border-zinc-200 dark:border-border-dark">
                <h5 className="font-bold mb-2 uppercase text-[10px] tracking-widest text-zinc-500">Resumen de Cita</h5>
                <div className="space-y-2">
                  <div className="flex justify-between items-center pb-1 border-b border-zinc-200 dark:border-border-dark">
                    <span className="text-xs text-zinc-500">Servicio</span>
                    <span className="text-xs font-bold">{selectedService}</span>
                  </div>
                  <div className="flex justify-between items-center pb-1 border-b border-zinc-200 dark:border-border-dark">
                    <span className="text-xs text-zinc-500">Fecha</span>
                    <span className="text-xs font-bold">
                      {selectedDate.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pb-1 border-b border-zinc-200 dark:border-border-dark">
                    <span className="text-xs text-zinc-500">Hora</span>
                    <span className="text-xs font-bold">{selectedTime}</span>
                  </div>
                  <div className="pt-2">
                    <p className="text-[10px] text-zinc-500 text-center">
                      Recibirás un SMS de confirmación 24h antes.
                    </p>
                  </div>
                </div>
              </div>

              {message.text && (
                <div className={`p-3 rounded-lg text-sm ${message.type === 'success'
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
                  : 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
                  }`}>
                  {message.text}
                </div>
              )}

              <div className="flex justify-end mt-auto">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-primary text-white px-8 py-3 rounded-xl font-black text-sm shadow-xl shadow-primary/40 hover:scale-[1.01] active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'CONFIRMANDO...' : 'CONFIRMAR RESERVA'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Progress bar */}
        <div className="h-1 w-full bg-zinc-100 dark:bg-zinc-800">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${(currentStep / 4) * 100}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export { ServicioCard, ServicioMiniCard, Opinion, CalendarioCitas };
