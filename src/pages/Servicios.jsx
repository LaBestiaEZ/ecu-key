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
        description="Servicios de reprogramacion ECU y llaves en Murcia: duplicado, apertura sin danos y optimizacion de motor con soporte profesional."
        keywords="duplicado llaves coche Murcia, programación llaves, chip tuning, remapeo ECU, apertura coches, cerrajería técnica automotriz, optimización motor Murcia"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <main className="flex-1">
          <ServiciosHero />

          <section className="px-6 py-12">
            <div className="max-w-[1200px] mx-auto">
              <h2 className="text-3xl md:text-4xl font-black uppercase italic tracking-tighter mb-4">
                Servicios especializados en Murcia
              </h2>
              <p className="max-w-3xl text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-4">
                Trabajamos sobre diagnostico, programacion y optimizacion para ofrecer soluciones claras en reprogramacion ECU,
                cerrajeria tecnica y sistemas de rendimiento. Cada servicio parte de una revision previa para definir el mejor
                enfoque segun el estado del vehiculo, el uso previsto y el resultado que buscas.
              </p>
              <p className="max-w-3xl text-slate-600 dark:text-slate-300 text-lg leading-relaxed">
                Si necesitas una llave nueva, un mando duplicado o una mejora de respuesta del motor, aqui tienes una ruta de servicio
                pensada para convertir la consulta en una cita rapida y bien cualificada.
              </p>
            </div>
          </section>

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
