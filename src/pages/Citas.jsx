import PageHero from '../components/common/PageHero';
import CitasGarantia from '../components/citas/CitasGarantia';
import CitasOpiniones from '../components/citas/CitasOpiniones';
import { CalendarioCitas } from '../components/citas/CitasComponents';
import SEO from '../components/common/SEO';

const Citas = () => {
  return (
    <>
      <SEO 
        title="Reserva tu Cita Online - Reprogramación ECU y Llaves | Ecu Key Murcia"
        description="Reserva tu cita online para reprogramación ECU y llaves en Murcia con confirmación rápida y horarios disponibles."
        keywords="cita repro ECU Murcia, reserva online chip tuning, agendar cita programación llaves, booking reprogramación"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden carbon-pattern">
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        <PageHero
          badge="Sistema de Reservas Online"
          title="RESERVA TU"
          titleHighlight="CITA ONLINE"
          description="Gestiona tu servicio de cerrajería de automoción o reprogramación en tres sencillos pasos."
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Columna izquierda en desktop */}
          <div className="lg:col-span-4 space-y-8 order-1 lg:order-none">
            <CitasGarantia />
            {/* Opiniones solo visible en desktop */}
            <div className="hidden lg:block">
              <CitasOpiniones />
            </div>
          </div>
          
          {/* Calendario */}
          <div className="lg:col-span-8 order-2 lg:order-none">
            <CalendarioCitas />
          </div>

          {/* Opiniones solo visible en móvil (después del calendario) */}
          <div className="lg:hidden order-3">
            <CitasOpiniones />
          </div>
        </div>
      </main>
    </div>
    </>
  );
};

export default Citas;
