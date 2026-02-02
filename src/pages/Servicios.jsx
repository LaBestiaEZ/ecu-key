import ServiciosHero from '../components/servicios/ServiciosHero';
import CerrajeriaTecnica from '../components/servicios/CerrajeriaTecnica';
import PerformanceTuning from '../components/servicios/PerformanceTuning';
import SistemasAnticontaminacion from '../components/servicios/SistemasAnticontaminacion';
import ServiciosCTA from '../components/servicios/ServiciosCTA';
import SEO from '../components/common/SEO';

const Servicios = () => {
  return (
    <>
      <SEO 
        title="Servicios de Reprogramación ECU y Llaves | Ecu Key Murcia"
        description="Descubre nuestros servicios: duplicado y programación de llaves, apertura de vehículos sin daños, chip tuning, remapeo ECU y optimización de motor. Profesionales certificados en Murcia."
        keywords="duplicado llaves coche Murcia, programación llaves, chip tuning, remapeo ECU, apertura coches, cerrajería técnica automotriz, optimización motor Murcia"
        canonical="https://ecu-key.es/servicios"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <main className="flex-1">
          <ServiciosHero />
          <CerrajeriaTecnica />
          <PerformanceTuning />
          <SistemasAnticontaminacion />
          <ServiciosCTA />
        </main>
      </div>
    </>
  );
};

export default Servicios;
