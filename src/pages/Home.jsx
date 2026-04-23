import Hero from '../components/home/Hero';
import ServiciosLlaves from '../components/home/ServiciosLlaves';
import Reprogramacion from '../components/home/Reprogramacion';
import PorQueElegir from '../components/home/PorQueElegir';
import ServiciosDestacados from '../components/home/ServiciosDestacados';
import SEO from '../components/common/SEO';

const Home = () => {
  return (
    <>
      <SEO 
        title="Ecu Key Murcia | Reprogramacion ECU y Llaves de Coche"
        description="Reprogramacion ECU y llaves de coche en Murcia. Servicio rapido, diagnostico experto y atencion profesional."
        keywords="repro ECU Murcia, repro coche, chip tuning Murcia, programación llaves coche, aumento de potencia, repro competición, stage 1 stage 2, duplicado llaves, codificación mandos coche"
      />
      <div className="relative flex min-h-screen flex-col overflow-x-hidden">
        <main className="flex-1">
          <Hero />
          <ServiciosLlaves />
          <Reprogramacion />
          <ServiciosDestacados />
          <PorQueElegir />
          <section className="py-24 px-6 bg-[#0a0a0a] relative overflow-hidden section-fade" aria-labelledby="seo-home-faq-title">
            <div className="max-w-[1200px] mx-auto bg-white dark:bg-card-dark border border-zinc-200 dark:border-border-dark rounded-3xl p-8 md:p-12">
              <h2 id="seo-home-faq-title" className="text-2xl md:text-3xl font-black mb-6">
                Reprogramacion ECU y Llaves en Murcia: Preguntas Frecuentes
              </h2>
              <p className="text-slate-600 dark:text-zinc-300 mb-5 leading-relaxed">
                En Ecu Key Murcia trabajamos con turismos, furgonetas y vehiculos comerciales de marcas europeas y nacionales. Nuestro servicio combina
                diagnostico electronico, software especializado y procedimientos seguros para evitar errores en centralitas, inmovilizadores y mandos.
                Antes de intervenir, revisamos el estado del vehiculo y te explicamos el alcance del trabajo para que sepas exactamente que se va a hacer,
                cuanto tiempo tardara y que resultado puedes esperar.
              </p>
              <h3 className="text-xl font-bold mb-3">Que incluye una cita de reprogramacion o duplicado</h3>
              <p className="text-slate-600 dark:text-zinc-300 mb-5 leading-relaxed">
                La cita incluye verificacion inicial, comprobacion de compatibilidad y pruebas finales para confirmar que todo funciona correctamente.
                Si necesitas duplicado de llave, codificacion de mando, programacion de transponder o recuperacion por perdida total, planificamos el
                proceso para minimizar tiempos de espera. En trabajos de optimizacion ECU, aplicamos configuraciones adaptadas al uso real del vehiculo,
                priorizando fiabilidad mecanica y respuesta progresiva del motor.
              </p>
              <h3 className="text-xl font-bold mb-3">Cobertura local y atencion profesional</h3>
              <p className="text-slate-600 dark:text-zinc-300 leading-relaxed">
                Damos servicio en Murcia y alrededores con enfoque local, comunicacion clara y seguimiento post-servicio. Puedes reservar online para
                elegir fecha y hora, y recibir confirmacion inmediata. Si tienes dudas tecnicas antes de reservar, nuestro equipo te orienta para elegir
                el servicio correcto desde la primera visita. Asi evitamos desplazamientos innecesarios y aceleramos la solucion de averias relacionadas
                con llaves, arranque y rendimiento del motor.
              </p>
            </div>
          </section>
          <script type="application/ld+json">
            {`{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "¿Qué incluye una cita de reprogramación o duplicado?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Incluye verificación inicial, comprobación de compatibilidad y pruebas finales para confirmar que todo funciona correctamente."
                  }
                },
                {
                  "@type": "Question",
                  "name": "¿Trabajáis solo en Murcia?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Damos servicio en Murcia y alrededores con enfoque local, comunicación clara y seguimiento post-servicio."
                  }
                },
                {
                  "@type": "Question",
                  "name": "¿Puedo reservar online?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Sí, puedes reservar online para elegir fecha y hora, y recibir confirmación inmediata."
                  }
                }
              ]
            }`}
          </script>
        </main>
      </div>
    </>
  );
};

export default Home;
