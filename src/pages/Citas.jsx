import CitasHero from '../components/citas/CitasHero';
import CitasGarantia from '../components/citas/CitasGarantia';
import CitasOpiniones from '../components/citas/CitasOpiniones';
import { CalendarioCitas } from '../components/citas/CitasComponents';

const Citas = () => {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden carbon-pattern">
      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 w-full">
        <CitasHero />
        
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
  );
};

export default Citas;
