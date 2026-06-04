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
        description="Servicios de reprogramación ECU y llaves en Murcia: duplicado, apertura sin daños y optimización de motor con soporte profesional."
        keywords="duplicado llaves coche Murcia, programación llaves, chip tuning, remapeo ECU, apertura coches, cerrajería técnica automotriz, optimización motor Murcia"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <main className="flex-1">
          <ServiciosHero />

          

          <section aria-labelledby="servicios-performance-heading">
            <h2 id="servicios-performance-heading" className="sr-only">Servicios de rendimiento y reprogramación</h2>
            <PerformanceTuning />
          </section>

          <section aria-labelledby="servicios-anticontaminacion-heading">
            <h2 id="servicios-anticontaminacion-heading" className="sr-only">Servicios de sistemas anticontaminación</h2>
            <SistemasAnticontaminacion />
          </section>

          <section aria-labelledby="servicios-cerrajeria-heading">
            <h2 id="servicios-cerrajeria-heading" className="sr-only">Servicios de cerrajería técnica automotriz</h2>
            <CerrajeriaTecnica />
          </section>
          
          <ServiciosCTA />
        </main>
      </div>
    </>
  );
};

export default Servicios;
