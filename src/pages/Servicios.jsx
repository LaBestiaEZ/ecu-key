import ServiciosHero from '../components/servicios/ServiciosHero';
import CerrajeriaTecnica from '../components/servicios/CerrajeriaTecnica';
import PerformanceTuning from '../components/servicios/PerformanceTuning';
import ServiciosCTA from '../components/servicios/ServiciosCTA';

const Servicios = () => {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden">
      <main className="flex-1">
        <ServiciosHero />
        <CerrajeriaTecnica />
        <PerformanceTuning />
        <ServiciosCTA />
      </main>
    </div>
  );
};

export default Servicios;
